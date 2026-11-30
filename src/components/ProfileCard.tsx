import React from 'react';
import { Download, Mail, MapPin, Zap } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

/** Sticky profile card shown beside the homepage content. */
export const ProfileCard: React.FC = () => {
  return (
    <aside className="profile-card" aria-label="Profile" data-reveal="card">
      {/* Decorative dashed arcs */}
      <svg className="profile-arc profile-arc-top" viewBox="0 0 120 60" aria-hidden="true">
        <path d="M2 2 C 20 58, 100 58, 118 2" />
      </svg>
      <svg className="profile-arc profile-arc-mid" viewBox="0 0 120 60" aria-hidden="true">
        <path d="M2 58 C 30 58, 100 50, 118 2" />
      </svg>

      <div className="profile-photo">
        <img
          src={personalInfo.photo}
          alt={`Portrait of ${personalInfo.name}`}
          width={675}
          height={900}
          fetchPriority="high"
        />
      </div>

      <p className="profile-name">{personalInfo.preferredName}</p>
      <span className="profile-badge" aria-hidden="true">
        <Zap size={16} />
      </span>
      <p className="profile-bio">{personalInfo.cardBio}</p>

      <p className="profile-meta">
        <MapPin size={14} aria-hidden="true" />
        {personalInfo.location}
        <span className="profile-dot" aria-hidden="true">·</span>
        <span className="profile-available">Open to work</span>
      </p>

      <div className="profile-socials">
        <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in new tab)">
          <GithubIcon size={19} />
        </a>
        <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in new tab)">
          <LinkedinIcon size={19} />
        </a>
        <a href={`mailto:${personalInfo.email}`} aria-label="Email me">
          <Mail size={19} aria-hidden="true" />
        </a>
      </div>

      <a className="profile-cv" href={personalInfo.cv} download>
        <Download size={16} aria-hidden="true" />
        Download CV
        <span className="profile-cv-meta">PDF</span>
      </a>
    </aside>
  );
};
