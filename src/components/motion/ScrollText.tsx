import React, { useEffect, useRef } from 'react';
import { motionEnabled } from '../../motion';

interface ScrollTextProps {
  text: string;
  className?: string;
}

/**
 * "Writes" a paragraph as you scroll: each word brightens in turn while the
 * paragraph moves up through the screen. The full text is always in the DOM,
 * so screen readers and search engines read it normally.
 */
export const ScrollText: React.FC<ScrollTextProps> = ({ text, className = '' }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionEnabled()) {
      el?.classList.add('scroll-text-done');
      return;
    }

    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>('.st-word'));
    let lit = -1;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts when the paragraph's top reaches 90% of the screen and
      // finishes when its middle reaches 40%, so you read it as it "writes".
      const start = vh * 0.9;
      const distance = vh * 0.5 + rect.height / 2;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / distance));
      const next = Math.round(progress * spans.length);
      if (next === lit) return;
      lit = next;
      spans.forEach((span, i) => span.classList.toggle('lit', i < lit));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [text]);

  return (
    <p ref={ref} className={`scroll-text ${className}`}>
      {words.map((word, i) => (
        <React.Fragment key={i}>
          <span className="st-word">{word}</span>{' '}
        </React.Fragment>
      ))}
    </p>
  );
};
