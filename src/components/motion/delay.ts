import type React from 'react';

/** Inline style that staggers a `data-reveal` element by `index × step` milliseconds. */
export const delay = (index: number, step = 90, base = 0): React.CSSProperties =>
  ({ '--d': `${base + index * step}ms` }) as React.CSSProperties;
