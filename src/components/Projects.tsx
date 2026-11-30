import React from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ChevronDown,
  Eye,
  GitBranch,
  Mail,
  Map,
  MessageSquare,
  Orbit,
  ScanLine
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { BigTitle } from './BigTitle';
import { delay } from './motion/delay';
import { ProjectVisualPanel } from './ProjectVisuals';
import { projects } from '../data/portfolioData';
import type { ProjectIcon } from '../types';

const icons: Record<ProjectIcon, React.FC<{ size?: number }>> = {
  scan: ScanLine,
  git: GitBranch,
  calendar: CalendarDays,
  chat: MessageSquare,
  map: Map,
  eye: Eye,
  mail: Mail,
  orbit: Orbit
};

interface ProjectsProps {
  onNavigate?: (path: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onNavigate }) => {
  return (
    <section id="projects" className="home-section" aria-labelledby="projects-title">
      <BigTitle id="projects-title" bright="Recent" dim="Projects" />
      <p className="section-hint" data-reveal>Tap a project to see the problem it solves and how I built it.</p>

      <ul className="row-list">
        {projects.map((project, index) => {
          const Icon = icons[project.icon];
          return (
            <li key={project.id} data-reveal style={delay(index % 4, 90)}>
              <details className="project-row" open={index === 0}>
                <summary>
                  <span className={`thumb thumb-${index % 4}`} aria-hidden="true">
                    <Icon size={26} />
                  </span>
                  <span className="row-text">
                    <span className="row-title">
                      {project.title}
                      {project.live && <span className="badge-live">Live</span>}
                    </span>
                    <span className="row-sub">{project.summary}</span>
                  </span>
                  <ChevronDown className="row-chevron" size={20} aria-hidden="true" />
                </summary>

                <div className="project-detail">
                  {project.visual && <ProjectVisualPanel visual={project.visual} />}

                  {project.problem && (
                    <dl className="project-story">
                      <div>
                        <dt>Problem</dt>
                        <dd>{project.problem}</dd>
                      </div>
                      <div>
                        <dt>What I built</dt>
                        <dd>{project.solution}</dd>
                      </div>
                    </dl>
                  )}

                  <ul className="tag-list" aria-label="Built with">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <div className="project-links">
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                        Try it live
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                    {project.guideUrl && (
                      <a
                        href={project.guideUrl}
                        className="btn btn-secondary btn-sm"
                        onClick={(e) => {
                          if (onNavigate) {
                            e.preventDefault();
                            onNavigate(project.guideUrl!);
                          }
                        }}
                      >
                        <BookOpen size={14} aria-hidden="true" />
                        How it works
                      </a>
                    )}
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                        <GithubIcon size={14} />
                        View code
                      </a>
                    )}
                  </div>
                </div>
              </details>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
