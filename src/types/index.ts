export type ProjectVisual = 'check-character' | 'commitflow' | 'rota' | 'retail-ai' | 'location-recovery' | 'retinopathy' | 'invitation' | 'orbit';

export type ProjectIcon = 'scan' | 'git' | 'calendar' | 'chat' | 'map' | 'eye' | 'mail' | 'orbit';

export interface Project {
  id: string;
  /** Icon shown on the project's thumbnail tile */
  icon: ProjectIcon;
  title: string;
  /** Short plain-English label, e.g. "Warehouse tool" */
  kind: string;
  /** One sentence anyone can understand */
  summary: string;
  problem?: string;
  solution?: string;
  featured: boolean;
  /** Small illustration shown on featured cards */
  visual?: ProjectVisual;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  guideUrl?: string;
  live?: boolean;
}

export type ToolIcon = 'cloud' | 'container' | 'workflow' | 'code' | 'braces' | 'atom' | 'server' | 'database' | 'bot';

export interface Tool {
  name: string;
  use: string;
  icon: ToolIcon;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  achievements: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  /** Optional one-line detail, e.g. modules or dissertation */
  note?: string;
}

export interface PersonalInfo {
  name: string;
  preferredName: string;
  title: string;
  /** Big two-tone hero heading: first line bright, second line dim */
  heroTitle: [string, string];
  cardBio: string;
  /** Short personal statement that 'writes itself' as you scroll */
  statement: string;
  intro: string;
  photo: string;
  /** Downloadable CV (PDF in /public) */
  cv: string;
  domain: string;
  email: string;
  location: string;
  stats: { value: string; label: string }[];
  focus: { title: string; text: string; href: string; tone: 'violet' | 'mint' }[];
  socials: {
    github: string;
    linkedin: string;
    email: string;
  };
}

export interface ArticleSection {
  heading: string;
  id: string;
  paragraphs: string[];
  codeBlock?: {
    language: string;
    code: string;
    caption?: string;
  };
  table?: {
    caption?: string;
    headers: string[];
    rows: string[][];
  };
  callout?: {
    type: 'note' | 'tip' | 'warning' | 'info';
    text: string;
  };
}

export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  publishedDate: string;
  lastUpdated: string;
  author: {
    name: string;
    title: string;
    bio: string;
  };
  category: 'Voice Logistics' | 'Algorithms & Verification' | 'Acoustic Reliability' | 'Systems Architecture';
  readTimeMinutes: number;
  tags: string[];
  sections: ArticleSection[];
  relatedProject?: {
    title: string;
    url: string;
    label: string;
  };
}
