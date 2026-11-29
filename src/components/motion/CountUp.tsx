import React, { useEffect, useRef, useState } from 'react';
import { motionEnabled } from '../../motion';

/** Counts a stat like "80+" up from zero the first time it scrolls into view. */
export const CountUp: React.FC<{ value: string }> = ({ value }) => {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';

  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match || !motionEnabled()) return;
    setShown(0);

    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const startTime = performance.now();
        const duration = 1600;
        const tick = (now: number) => {
          const t = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - t, 4);
          setShown(Math.round(eased * target));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  if (!match) return <>{value}</>;

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {shown === null ? target : shown}
        {suffix}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
};
