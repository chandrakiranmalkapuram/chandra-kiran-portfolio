import Lenis from 'lenis';

/**
 * Site-wide motion:
 *  - Lenis smooth scrolling (the slow, weighted scroll feel)
 *  - Blur-in reveals for any element marked with `data-reveal`
 *
 * Everything is skipped when the visitor prefers reduced motion, and nothing
 * is hidden until JavaScript has confirmed motion is allowed, so the page is
 * always readable without JS.
 */

let lenis: Lenis | null = null;
let observer: IntersectionObserver | null = null;

export const motionEnabled = (): boolean =>
  typeof window !== 'undefined' &&
  document.documentElement.classList.contains('motion-ok');

export function initMotion(): void {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.documentElement.classList.add('motion-ok');

  lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    autoRaf: true,
    anchors: { offset: -24, duration: 1.4 }
  });

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer?.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
  );
}

/** Start watching any `data-reveal` elements that have not appeared yet. Call after each page render. */
export function observeReveals(): void {
  if (!observer) return;
  document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => observer!.observe(el));
}

/** Smoothly scroll to an element selector (e.g. "#projects") or a pixel offset. */
export function scrollToTarget(target: string | number, immediate = false): void {
  if (lenis) {
    lenis.scrollTo(target, { offset: typeof target === 'string' ? -24 : 0, immediate, duration: 1.4 });
    return;
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' });
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' });
  }
}
