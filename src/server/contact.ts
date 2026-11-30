/**
 * Contact form backend (runs in the Cloudflare Worker).
 *
 *   GET  /api/auth/google/start      → redirect to Google sign-in
 *   GET  /api/auth/github/start      → redirect to GitHub sign-in
 *   GET  /api/auth/:provider/callback→ finish sign-in, set session cookie, back to /#contact
 *   GET  /api/auth/me                → { name, email, provider } or 401
 *   POST /api/auth/logout            → clear session
 *   POST /api/contact                → { message } → emailed to the site owner
 *
 * Visitors must sign in so every message has a real, verified reply address
 * and spam stays out. Nothing is stored: the session lives in a signed cookie
 * and the message goes straight to email.
 */
import { EmailMessage } from 'cloudflare:email';

export interface ContactEnv {
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  GITHUB_CLIENT_ID?: string;
  GITHUB_CLIENT_SECRET?: string;
  SESSION_SECRET?: string;
  /** Sender address on the Email Routing domain, e.g. contact@chandrakiran.dev */
  CONTACT_FROM?: string;
  /** Must match the verified destination in wrangler.jsonc */
  CONTACT_TO?: string;
  CONTACT_EMAIL?: { send: (message: EmailMessage) => Promise<void> };
  CONTACT_LIMITER?: { limit: (options: { key: string }) => Promise<{ success: boolean }> };
}

type Provider = 'google' | 'github';

interface Session {
  name: string;
  email: string;
  provider: Provider;
  exp: number;
}

const SESSION_COOKIE = 'ck_session';
const STATE_COOKIE = 'ck_oauth_state';
const SESSION_SECONDS = 2 * 60 * 60;
const MAX_MESSAGE = 5000;
const MIN_MESSAGE = 5;

// ---------------------------------------------------------------------------
// Router
// ---------------------------------------------------------------------------

export async function handleContactApi(request: Request, env: ContactEnv, url: URL): Promise<Response> {
  const path = url.pathname;

  try {
    const start = path.match(/^\/api\/auth\/(google|github)\/start$/);
    if (start && request.method === 'GET') return startSignIn(start[1] as Provider, env, url);

    const callback = path.match(/^\/api\/auth\/(google|github)\/callback$/);
    if (callback && request.method === 'GET') return await finishSignIn(callback[1] as Provider, request, env, url);

    // Which sign-in options are ready (yes/no only, never the values)
    if (path === '/api/auth/status' && request.method === 'GET') {
      const session = Boolean(env.SESSION_SECRET && env.SESSION_SECRET.length >= 32);
      return json({
        google: session && Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET),
        github: session && Boolean(env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET),
        checks: {
          sessionSecret: session,
          googleClientId: Boolean(env.GOOGLE_CLIENT_ID),
          googleClientSecret: Boolean(env.GOOGLE_CLIENT_SECRET),
          githubClientId: Boolean(env.GITHUB_CLIENT_ID),
          githubClientSecret: Boolean(env.GITHUB_CLIENT_SECRET),
          email: Boolean(env.CONTACT_EMAIL && env.CONTACT_FROM && env.CONTACT_TO)
        }
      });
    }

    if (path === '/api/auth/me' && request.method === 'GET') {
      const session = await readSession(request, env);
      if (!session) return json({ error: 'Not signed in' }, 401);
      return json({ name: session.name, email: session.email, provider: session.provider });
    }

    if (path === '/api/auth/logout' && request.method === 'POST') {
      if (!sameOrigin(request, url)) return json({ error: 'Bad origin' }, 403);
      return json({ ok: true }, 200, { 'Set-Cookie': clearCookie(SESSION_COOKIE, '/') });
    }

    if (path === '/api/contact' && request.method === 'POST') return await sendMessage(request, env, url);

    return json({ error: 'Not found' }, 404);
  } catch (err) {
    console.error('contact api error', err);
    return json({ error: 'Something went wrong. Please try again, or email me directly.' }, 500);
  }
}

// ---------------------------------------------------------------------------
// Sign-in
// ---------------------------------------------------------------------------

function providerConfig(provider: Provider, env: ContactEnv) {
  if (provider === 'google') {
    return {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
      authorize: 'https://accounts.google.com/o/oauth2/v2/auth',
      token: 'https://oauth2.googleapis.com/token',
      scope: 'openid email profile'
    };
  }
  return {
    clientId: env.GITHUB_CLIENT_ID,
    clientSecret: env.GITHUB_CLIENT_SECRET,
    authorize: 'https://github.com/login/oauth/authorize',
    token: 'https://github.com/login/oauth/access_token',
    scope: 'read:user user:email'
  };
}

function startSignIn(provider: Provider, env: ContactEnv, url: URL): Response {
  const cfg = providerConfig(provider, env);
  if (!cfg.clientId || !env.SESSION_SECRET) {
    return backToContact(url, 'unavailable');
  }

  const state = randomToken();
  const authUrl = new URL(cfg.authorize);
  authUrl.searchParams.set('client_id', cfg.clientId);
  authUrl.searchParams.set('redirect_uri', `${url.origin}/api/auth/${provider}/callback`);
  authUrl.searchParams.set('scope', cfg.scope);
  authUrl.searchParams.set('state', state);
  if (provider === 'google') {
    authUrl.searchParams.set('response_type', 'code');
    authUrl.searchParams.set('prompt', 'select_account');
  } else {
    authUrl.searchParams.set('allow_signup', 'false');
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: authUrl.toString(),
      'Set-Cookie': cookie(STATE_COOKIE, `${provider}.${state}`, '/api/auth', 600),
      'Cache-Control': 'no-store'
    }
  });
}

async function finishSignIn(provider: Provider, request: Request, env: ContactEnv, url: URL): Promise<Response> {
  const cfg = providerConfig(provider, env);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const expected = getCookie(request, STATE_COOKIE);

  // The visitor cancelled, or the request did not start on this site.
  if (!code || !state || !expected || expected !== `${provider}.${state}`) {
    return backToContact(url, 'cancelled');
  }
  if (!cfg.clientId || !cfg.clientSecret || !env.SESSION_SECRET) return backToContact(url, 'unavailable');

  const tokenRes = await fetch(cfg.token, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
    body: new URLSearchParams({
      client_id: cfg.clientId,
      client_secret: cfg.clientSecret,
      code,
      redirect_uri: `${url.origin}/api/auth/${provider}/callback`,
      grant_type: 'authorization_code'
    })
  });
  const token = (await tokenRes.json()) as { access_token?: string };
  if (!token.access_token) return backToContact(url, 'failed');

  const profile = provider === 'google' ? await googleProfile(token.access_token) : await githubProfile(token.access_token);
  if (!profile) return backToContact(url, 'no-email');

  const session: Session = {
    name: cleanLine(profile.name || profile.email.split('@')[0]).slice(0, 80),
    email: profile.email,
    provider,
    exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS
  };

  const headers = new Headers({ Location: `${url.origin}/?signed_in=1#contact`, 'Cache-Control': 'no-store' });
  headers.append('Set-Cookie', cookie(SESSION_COOKIE, await signSession(session, env.SESSION_SECRET), '/', SESSION_SECONDS));
  headers.append('Set-Cookie', clearCookie(STATE_COOKIE, '/api/auth'));
  return new Response(null, { status: 302, headers });
}

async function googleProfile(accessToken: string): Promise<{ name: string; email: string } | null> {
  const res = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  if (!res.ok) return null;
  const u = (await res.json()) as { name?: string; email?: string; email_verified?: boolean };
  if (!u.email || u.email_verified !== true) return null;
  return { name: u.name || '', email: u.email };
}

async function githubProfile(accessToken: string): Promise<{ name: string; email: string } | null> {
  const headers = {
    Authorization: `Bearer ${accessToken}`,
    Accept: 'application/vnd.github+json',
    'User-Agent': 'chandrakiran.dev-contact'
  };
  const [userRes, emailsRes] = await Promise.all([
    fetch('https://api.github.com/user', { headers }),
    fetch('https://api.github.com/user/emails', { headers })
  ]);
  if (!userRes.ok || !emailsRes.ok) return null;
  const user = (await userRes.json()) as { name?: string | null; login?: string };
  const emails = (await emailsRes.json()) as { email: string; primary: boolean; verified: boolean }[];
  const primary = emails.find((e) => e.primary && e.verified) || emails.find((e) => e.verified);
  if (!primary || primary.email.endsWith('@users.noreply.github.com')) return null;
  return { name: user.name || user.login || '', email: primary.email };
}

// ---------------------------------------------------------------------------
// Sending
// ---------------------------------------------------------------------------

async function sendMessage(request: Request, env: ContactEnv, url: URL): Promise<Response> {
  if (!sameOrigin(request, url)) return json({ error: 'Bad origin' }, 403);

  const session = await readSession(request, env);
  if (!session) return json({ error: 'Please sign in to send a message.' }, 401);

  if (!env.CONTACT_EMAIL || !env.CONTACT_FROM || !env.CONTACT_TO) {
    return json({ error: 'Messaging is not set up yet. Please email me directly.' }, 503);
  }

  if (env.CONTACT_LIMITER) {
    const { success } = await env.CONTACT_LIMITER.limit({ key: session.email });
    if (!success) return json({ error: 'You’ve sent a few messages already. Please wait a minute.' }, 429);
  }

  let body: { message?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }
  const message = typeof body.message === 'string' ? body.message.replace(/\r\n/g, '\n').trim() : '';
  if (message.length < MIN_MESSAGE) return json({ error: 'Please write a little more.' }, 400);
  if (message.length > MAX_MESSAGE) return json({ error: `Please keep it under ${MAX_MESSAGE} characters.` }, 400);

  const providerName = session.provider === 'google' ? 'Google' : 'GitHub';
  const text = [
    message,
    '',
    '—',
    `From: ${cleanLine(session.name)} <${session.email}>`,
    `Verified with: ${providerName}`,
    `Sent from: ${url.origin}`,
    '',
    'Reply to this email to answer them directly.'
  ].join('\n');

  const raw = buildMime({
    from: `Portfolio contact <${env.CONTACT_FROM}>`,
    to: env.CONTACT_TO,
    replyTo: `${encodeWord(session.name)} <${session.email}>`,
    subject: `New message from ${session.name}`,
    text,
    domain: env.CONTACT_FROM.split('@')[1]
  });

  await env.CONTACT_EMAIL.send(new EmailMessage(env.CONTACT_FROM, env.CONTACT_TO, raw));
  return json({ ok: true });
}

function buildMime(m: { from: string; to: string; replyTo: string; subject: string; text: string; domain: string }): string {
  const body = base64(new TextEncoder().encode(m.text)).replace(/.{1,76}/g, '$&\r\n');
  return [
    `From: ${m.from}`,
    `To: ${m.to}`,
    `Reply-To: ${m.replyTo}`,
    `Subject: ${encodeWord(m.subject)}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@${m.domain}>`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    body
  ].join('\r\n');
}

/** RFC 2047 encoded-word, so names and subjects with any characters are safe in headers. */
function encodeWord(value: string): string {
  const clean = cleanLine(value);
  return /^[\x20-\x7e]*$/.test(clean) && !/[<>"(),;:@[\]\\]/.test(clean)
    ? clean
    : `=?UTF-8?B?${base64(new TextEncoder().encode(clean))}?=`;
}

/** Strip anything that could break out of an email header line. */
function cleanLine(value: string): string {
  return value.replace(/[\r\n\t\0]+/g, ' ').trim();
}

// ---------------------------------------------------------------------------
// Session cookie (HMAC-signed, no server storage)
// ---------------------------------------------------------------------------

async function hmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, [
    'sign',
    'verify'
  ]);
}

export async function signSession(session: Session, secret: string): Promise<string> {
  const payload = base64url(new TextEncoder().encode(JSON.stringify(session)));
  const sig = await crypto.subtle.sign('HMAC', await hmacKey(secret), new TextEncoder().encode(payload));
  return `${payload}.${base64url(new Uint8Array(sig))}`;
}

async function readSession(request: Request, env: ContactEnv): Promise<Session | null> {
  const value = getCookie(request, SESSION_COOKIE);
  if (!value || !env.SESSION_SECRET) return null;
  const [payload, sig] = value.split('.');
  if (!payload || !sig) return null;
  const ok = await crypto.subtle.verify(
    'HMAC',
    await hmacKey(env.SESSION_SECRET),
    fromBase64url(sig),
    new TextEncoder().encode(payload)
  );
  if (!ok) return null;
  try {
    const session = JSON.parse(new TextDecoder().decode(fromBase64url(payload))) as Session;
    return session.exp > Date.now() / 1000 ? session : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function json(data: unknown, status = 200, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra }
  });
}

function backToContact(url: URL, auth: string): Response {
  return new Response(null, {
    status: 302,
    headers: { Location: `${url.origin}/?auth=${auth}#contact`, 'Cache-Control': 'no-store' }
  });
}

/** Blocks cross-site form posts (on top of SameSite cookies). */
function sameOrigin(request: Request, url: URL): boolean {
  const origin = request.headers.get('Origin');
  return origin === url.origin;
}

function cookie(name: string, value: string, path: string, maxAge: number): string {
  return `${name}=${value}; Path=${path}; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;
}

function clearCookie(name: string, path: string): string {
  return `${name}=; Path=${path}; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;
}

function getCookie(request: Request, name: string): string | null {
  const header = request.headers.get('Cookie') || '';
  for (const part of header.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return v.join('=');
  }
  return null;
}

function randomToken(): string {
  return base64url(crypto.getRandomValues(new Uint8Array(24)));
}

function base64(bytes: Uint8Array): string {
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

function base64url(bytes: Uint8Array): string {
  return base64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64url(value: string): Uint8Array<ArrayBuffer> {
  const b64 = value.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(value.length / 4) * 4, '=');
  const bin = atob(b64);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}
