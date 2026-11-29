import React from 'react';
import { delay } from './motion/delay';

interface BigTitleProps {
  id?: string;
  bright: string;
  dim: string;
  as?: 'h1' | 'h2';
  /** Extra words for screen readers and search engines only */
  srPrefix?: string;
}

/**
 * Large two-tone uppercase heading: a bright first line and a dim second line.
 * Each word blurs into focus one after another when the heading scrolls into view.
 */
export const BigTitle: React.FC<BigTitleProps> = ({ id, bright, dim, as = 'h2', srPrefix }) => {
  const Tag = as;
  let n = 0;
  const words = (text: string) =>
    text.split(' ').map((w, i) => (
      <React.Fragment key={i}>
        <span className="bt-word" data-reveal="word" style={delay(n++, 110)}>
          {w}
        </span>{' '}
      </React.Fragment>
    ));

  return (
    <Tag id={id} className="big-title">
      {srPrefix && <span className="sr-only">{srPrefix} </span>}
      <span className="big-title-bright">{words(bright)}</span>
      <span className="big-title-dim">{words(dim)}</span>
    </Tag>
  );
};
