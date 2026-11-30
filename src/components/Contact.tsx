import React, { useEffect, useState } from 'react';
import { CheckCircle2, LogOut, Send } from 'lucide-react';
import { GithubIcon } from './Icons';
import { BigTitle } from './BigTitle';
import { delay } from './motion/delay';
import { scrollToTarget } from '../motion';
import { personalInfo } from '../data/portfolioData';

interface Visitor {
  name: string;
  email: string;
  provider: 'google' | 'github';
}

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; text: string };

const DRAFT_KEY = 'ck_contact_draft';

const AUTH_NOTICES: Record<string, string> = {
  cancelled: 'Sign-in was cancelled. Your message is still here — try again when you’re ready.',
  failed: 'Sign-in didn’t complete. Please try again.',
  'no-email': 'That account has no verified public email, so I couldn’t reply to you. Try the other option.',
  unavailable: 'Sign-in isn’t available right now. Please email me directly instead.'
};

const GoogleMark: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.2-.1-2.4-.4-3.5z" />
  </svg>
);

export const Contact: React.FC = () => {
  const [visitor, setVisitor] = useState<Visitor | null>(null);
  const [message, setMessage] = useState(() => {
    try {
      return sessionStorage.getItem(DRAFT_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const [askSignIn, setAskSignIn] = useState(false);
  const [notice, setNotice] = useState<string | null>(() => {
    const auth = new URLSearchParams(window.location.search).get('auth');
    return (auth && AUTH_NOTICES[auth]) || null;
  });
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  // Which sign-in providers are configured on the server (both assumed until we hear otherwise)
  const [providers, setProviders] = useState({ google: true, github: true });

  // Who is signed in? Also handle coming back from Google/GitHub.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const auth = params.get('auth');
    const returning = params.has('signed_in') || auth !== null;

    if (returning) {
      window.history.replaceState(null, '', '/#contact');
      setTimeout(() => scrollToTarget('#contact', true), 120);
    }

    fetch('/api/auth/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { google?: boolean; github?: boolean } | null) => {
        if (data && typeof data.google === 'boolean') setProviders({ google: data.google, github: Boolean(data.github) });
      })
      .catch(() => undefined);

    fetch('/api/auth/me', { credentials: 'same-origin' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Visitor | null) => {
        if (data && typeof data.email === 'string') setVisitor(data);
      })
      .catch(() => {
        /* not signed in, or running without the Worker (local Vite dev) */
      });
  }, []);

  // Keep the draft safe while the visitor signs in.
  useEffect(() => {
    try {
      if (message) sessionStorage.setItem(DRAFT_KEY, message);
      else sessionStorage.removeItem(DRAFT_KEY);
    } catch {
      /* storage blocked: the draft just won't survive the redirect */
    }
  }, [message]);

  const signIn = (provider: 'google' | 'github') => {
    window.location.href = `/api/auth/${provider}/start`;
  };

  const signOut = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' }).catch(() => undefined);
    setVisitor(null);
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNotice(null);

    if (!visitor) {
      setAskSignIn(true);
      return;
    }

    setStatus({ kind: 'sending' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.status === 401) {
        setVisitor(null);
        setAskSignIn(true);
        setStatus({ kind: 'idle' });
        return;
      }
      if (!res.ok) {
        setStatus({ kind: 'error', text: data.error || 'Your message could not be sent. Please try again.' });
        return;
      }
      setMessage('');
      setStatus({ kind: 'sent' });
    } catch {
      setStatus({ kind: 'error', text: 'Network problem — please check your connection and try again.' });
    }
  };

  const firstName = visitor?.name.split(' ')[0];

  return (
    <section id="contact" className="home-section" aria-labelledby="contact-title">
      <BigTitle id="contact-title" bright="Let’s work" dim="Together" />
      <p className="section-hint" data-reveal>
        Open to full-time cloud, DevOps and software roles in the UK. Send me a message here, or email{' '}
        <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>.
      </p>

      {status.kind === 'sent' ? (
        <div className="contact-sent" role="status">
          <CheckCircle2 size={28} aria-hidden="true" />
          <p className="contact-sent-title">Thanks{firstName ? `, ${firstName}` : ''} — your message is on its way.</p>
          <p className="contact-sent-text">I’ll reply to {visitor?.email}.</p>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setStatus({ kind: 'idle' })}>
            Send another message
          </button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit} data-reveal style={delay(1, 150)}>
          {visitor ? (
            <div className="contact-sender">
              <span>
                Sending as <strong>{visitor.name}</strong> <span className="contact-sender-email">· {visitor.email}</span>
              </span>
              <button type="button" className="contact-signout" onClick={signOut}>
                <LogOut size={14} aria-hidden="true" />
                Not you?
              </button>
            </div>
          ) : null}

          <label>
            Message
            <textarea
              name="message"
              rows={5}
              required
              minLength={5}
              maxLength={5000}
              placeholder="What would you like to talk about?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>

          {askSignIn && !visitor ? (
            <div className="signin-box" role="group" aria-labelledby="signin-title">
              <p id="signin-title" className="signin-title">
                Sign in to send
              </p>
              <p className="signin-text">
                So I can reply to you (and keep spam out), please confirm who you are. Your message will be waiting
                when you come back.
              </p>
              {providers.google || providers.github ? (
                <div className={`signin-buttons ${providers.google && providers.github ? '' : 'single'}`}>
                  {providers.google && (
                    <button type="button" className="btn-provider" onClick={() => signIn('google')}>
                      <GoogleMark />
                      Continue with Google
                    </button>
                  )}
                  {providers.github && (
                    <button type="button" className="btn-provider" onClick={() => signIn('github')}>
                      <GithubIcon size={18} />
                      Continue with GitHub
                    </button>
                  )}
                </div>
              ) : (
                <p className="form-error">
                  Sign-in isn’t available right now. Please email me at{' '}
                  <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>.
                </p>
              )}
            </div>
          ) : (
            <button type="submit" className="btn-submit" disabled={status.kind === 'sending'}>
              <Send size={16} aria-hidden="true" />
              {status.kind === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          )}

          {(notice || status.kind === 'error') && (
            <p className="form-error" role="alert">
              {status.kind === 'error' ? status.text : notice}
            </p>
          )}

          {!askSignIn && !visitor && (
            <p className="form-note">
              You’ll be asked to sign in
              {providers.google && providers.github
                ? ' with Google or GitHub'
                : providers.github
                  ? ' with GitHub'
                  : providers.google
                    ? ' with Google'
                    : ''}{' '}
              so I can reply.
            </p>
          )}
        </form>
      )}
    </section>
  );
};
