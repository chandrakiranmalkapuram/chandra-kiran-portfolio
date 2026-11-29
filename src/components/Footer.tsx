import React from 'react';
import { personalInfo } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onNavigate?: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const go = (path: string, e: React.MouseEvent) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-inner">
        <p>
          © {CURRENT_YEAR} {personalInfo.name}
        </p>
        <nav aria-label="Footer navigation" className="footer-nav-links">
          <a href="/articles/" className="footer-nav-link" onClick={(e) => go('/articles/', e)}>
            Articles
          </a>
          <a href="/privacy/" className="footer-nav-link" onClick={(e) => go('/privacy/', e)}>
            Privacy
          </a>
          <a href="/terms/" className="footer-nav-link" onClick={(e) => go('/terms/', e)}>
            Terms
          </a>
          <a href="/checkcharacter/" className="footer-nav-link" target="_blank" rel="noopener noreferrer">
            Check Character ↗
          </a>
        </nav>
      </div>
    </footer>
  );
};
