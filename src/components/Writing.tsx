import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BigTitle } from './BigTitle';
import { delay } from './motion/delay';
import { articles } from '../data/articlesData';

interface WritingProps {
  onNavigate?: (path: string) => void;
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export const Writing: React.FC<WritingProps> = ({ onNavigate }) => {
  const latest = [...articles].sort((a, b) => b.publishedDate.localeCompare(a.publishedDate)).slice(0, 3);

  const go = (href: string, e: React.MouseEvent) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section id="writing" className="home-section" aria-labelledby="writing-title">
      <BigTitle id="writing-title" bright="Latest" dim="Writing" />

      <ul className="row-list">
        {latest.map((a, i) => {
          const href = `/articles/${a.slug}/`;
          return (
            <li key={a.slug} data-reveal style={delay(i, 110)}>
              <a href={href} className="article-row" onClick={(e) => go(href, e)}>
                <span className="row-title">{a.title}</span>
                <span className="row-sub">{a.summary}</span>
                <span className="article-row-meta">
                  <time dateTime={a.publishedDate}>{formatDate(a.publishedDate)}</time>
                  <span>{a.readTimeMinutes} min read</span>
                </span>
                <ArrowUpRight className="row-arrow" size={20} aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>

      <a href="/articles/" className="text-link" data-reveal onClick={(e) => go('/articles/', e)}>
        See all {articles.length} articles
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </section>
  );
};
