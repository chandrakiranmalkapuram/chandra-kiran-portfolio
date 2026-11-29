import React from 'react';
import { House, FolderOpen, Briefcase, Wrench, PenLine, Mail } from 'lucide-react';
import { scrollToTarget } from '../motion';

interface NavbarProps {
  currentPath?: string;
  onNavigate?: (path: string) => void;
}

/** Floating pill navigation. Icons always, text labels on wider screens. */
export const Navbar: React.FC<NavbarProps> = ({ currentPath = '/', onNavigate }) => {
  const isHome = currentPath === '/' || currentPath === '';
  const section = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  const links = [
    { label: 'Home', href: isHome ? '#top' : '/', icon: House },
    { label: 'Work', href: section('projects'), icon: FolderOpen },
    { label: 'Experience', href: section('experience'), icon: Briefcase },
    { label: 'Tools', href: section('tools'), icon: Wrench },
    { label: 'Articles', href: '/articles/', icon: PenLine },
    { label: 'Contact', href: section('contact'), icon: Mail }
  ];

  const handleClick = (href: string, e: React.MouseEvent) => {
    if (href === '#top') {
      e.preventDefault();
      scrollToTarget(0);
      return;
    }
    if (href.startsWith('#')) {
      e.preventDefault();
      history.replaceState(null, '', href);
      scrollToTarget(href);
      return;
    }
    if (onNavigate && (href.startsWith('/') || !isHome)) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <header className="pill-nav-wrap" role="banner">
      <nav className="pill-nav" aria-label="Main navigation">
        {links.map(({ label, href, icon: Icon }) => {
          const active = label === 'Articles' && currentPath.startsWith('/articles');
          return (
            <a
              key={label}
              href={href}
              className={`pill-link ${active ? 'active' : ''}`}
              aria-current={active ? 'page' : undefined}
              title={label}
              onClick={(e) => handleClick(href, e)}
            >
              <Icon size={17} aria-hidden="true" />
              <span className="pill-label">{label}</span>
            </a>
          );
        })}
      </nav>
    </header>
  );
};
