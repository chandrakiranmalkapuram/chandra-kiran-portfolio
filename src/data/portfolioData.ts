import type { PersonalInfo, Project, Tool, ExperienceItem, EducationItem } from '../types';

/**
 * PORTFOLIO CONTENT
 *
 * Everything shown on the homepage lives here. Write for a reader who is not
 * an engineer: one idea per sentence, plain words first, tool names second.
 */

export const personalInfo: PersonalInfo = {
  name: 'Chandra Kiran Malkapuram',
  preferredName: 'Chandra Kiran',
  title: 'DevOps Engineer · Microsoft Azure · CI/CD · Docker',
  heroTitle: ['Cloud & DevOps', 'Engineer'],
  cardBio: 'A DevOps engineer in London with 2+ years running production apps on Azure.',
  statement:
    'I take software from “it works on my laptop” to running reliably in the cloud — automated builds and tests, small secure containers, separate dev, staging and production environments, and clear documentation so the next person can pick it up. Alongside that, I build practical tools for everyday problems in retail and warehouse work.',
  intro:
    'I have spent 2+ years deploying and running production web apps on Microsoft Azure — CI/CD pipelines with GitHub Actions, Docker containers, and monitoring. I also build tools used on real warehouse floors. Currently studying for an MSc in Cloud Computing at the University of East London.',
  photo: '/images/chandrakiran.jpg',
  cv: '/Chandra_Kiran_Malkapuram_CV.pdf',
  domain: 'chandrakiran.dev',
  email: 'chandrakiranmalkapuram@gmail.com',
  location: 'London, UK',
  stats: [
    { value: '2+', label: 'Years running apps on Azure' },
    { value: '23', label: 'Languages in a product I deployed' },
    { value: '300+', label: 'Automated tests in my live tool' }
  ],
  focus: [
    { title: 'Cloud & DevOps', text: 'Azure, Docker, GitHub Actions', href: '#experience', tone: 'violet' },
    { title: 'Tools people use', text: 'Live on Cloudflare Workers, tested and maintained', href: '#projects', tone: 'mint' }
  ],
  socials: {
    github: 'https://github.com/chandrakiranmalkapuram',
    linkedin: 'https://www.linkedin.com/in/chandra-kiran-malkapuram/',
    email: 'chandrakiranmalkapuram@gmail.com'
  }
};

export const projects: Project[] = [
  {
    id: 'check-character',
    icon: 'scan',
    title: 'Check Character',
    kind: 'Warehouse tool',
    live: true,
    featured: true,
    visual: 'check-character',
    summary:
      'A web tool that helps warehouse staff confirm they are at the right shelf when picking with voice headsets.',
    problem:
      'In noisy stockrooms, similar-sounding letters get misheard, so items are picked from the wrong shelf.',
    solution:
      'Type any of 67,600 shelf locations to get its check letter instantly, spoken aloud in the NATO alphabet. Staff can also report letters that sound too alike.',
    tags: ['React', 'TypeScript', 'Cloudflare Workers', 'Supabase', '300+ tests'],
    liveUrl: 'https://chandrakiran.dev/checkcharacter/',
    guideUrl: '/articles/check-character-calculation-algorithms/',
    githubUrl: 'https://github.com/chandrakiranmalkapuram/Argos-check-character'
  },
  {
    id: 'commitflow-ai',
    icon: 'git',
    title: 'CommitFlow AI',
    kind: 'AI automation',
    featured: true,
    visual: 'commitflow',
    summary: 'Turns a developer’s code changes into ready-to-publish LinkedIn posts.',
    problem: 'Engineers rarely find the time to write up what they have shipped.',
    solution:
      'It reads new Git commits, drafts a post with an AI model, waits for a person to approve it, then publishes to LinkedIn.',
    tags: ['TypeScript', 'Node.js', 'Redis queue', 'PostgreSQL', 'xAI Grok'],
    githubUrl: 'https://github.com/chandrakiranmalkapuram/commitflow-ai'
  },
  {
    id: 'create-rota',
    icon: 'calendar',
    title: 'Create Rota',
    kind: 'Scheduling app',
    featured: true,
    visual: 'rota',
    summary: 'Builds staff shift rotas automatically, for many organisations at once.',
    problem:
      'Making rotas by hand is slow and error-prone, and each organisation’s staff data must stay private.',
    solution:
      'A scheduling solver fills shifts while respecting rules like rest hours. Each organisation’s data is kept fully separate, behind secure sign-up and login.',
    tags: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'Google OR-Tools'],
    githubUrl: 'https://github.com/chandrakiranmalkapuram/create-rota'
  },
  {
    id: 'orbit',
    icon: 'orbit',
    title: 'ORBIT',
    kind: 'Mac app',
    featured: true,
    visual: 'orbit',
    summary: 'A private, offline Mac app that converts, compresses and unpacks files with a simple drag and drop.',
    problem: 'Most quick file converters upload your photos and documents to someone else’s server.',
    solution:
      'Drop files onto a floating orb and pick an action — change image formats, combine photos into a PDF, or unzip safely. Everything runs on your Mac. GitHub Actions tests every change and publishes each release automatically.',
    tags: ['Rust', 'Tauri', 'React', 'TypeScript', 'GitHub Actions'],
    githubUrl: 'https://github.com/chandrakiranmalkapuram/orbit'
  },
  {
    id: 'retail-ai-assistant',
    icon: 'chat',
    title: 'Retail AI Assistant',
    kind: 'AI chat assistant',
    featured: true,
    visual: 'retail-ai',
    summary: 'A chat assistant that answers shop-floor questions like “which toner fits this printer?”',
    problem: 'Store staff lose time searching several systems for product and stock answers.',
    solution:
      'An AI chat built on Google Gemini that answers only from a checked product catalogue, so replies stay accurate instead of made up.',
    tags: ['React', 'TypeScript', 'Node.js', 'Google Gemini'],
    githubUrl: 'https://github.com/chandrakiranmalkapuram/retail-ai-assistant'
  },
  {
    id: 'location-recovery-assistant',
    icon: 'map',
    title: 'Location Recovery Assistant',
    kind: 'System design',
    featured: false,
    visual: 'location-recovery',
    summary:
      'A design for a tool that suggests where misplaced warehouse stock most likely is, based on which location codes sound alike.',
    problem:
      'When a shelf code is mistyped or misheard, stock ends up in the wrong place and picks get cancelled.',
    solution:
      'A read-only design that ranks the most likely real locations by how alike the codes look and sound, so staff can find stock without touching live inventory.',
    tags: ['System design', 'FastAPI', 'PostgreSQL'],
    githubUrl: 'https://github.com/chandrakiranmalkapuram/Argos-check-character'
  },
  {
    id: 'diabetic-retinopathy',
    icon: 'eye',
    title: 'Diabetic Retinopathy Detection',
    kind: 'Machine learning research',
    featured: false,
    visual: 'retinopathy',
    summary:
      'Combines three machine-learning models to spot signs of eye disease in retinal photos more reliably than any one model alone.',
    problem:
      'A single machine-learning model can be unreliable at spotting the small signs of eye disease across different retinal photos.',
    solution:
      'Extracted texture features from the APTOS 2019 retinal images, then combined CNN, SVM and neural-network predictions with fuzzy fusion for steadier results.',
    tags: ['Python', 'CNN', 'SVM', 'scikit-learn'],
    githubUrl:
      'https://github.com/chandrakiranmalkapuram/A-Novel-Fused-Machine-Learning-Framework-For-Prediction-of-Diabetic-Retinopathy'
  },
  {
    id: 'wedding-invitation',
    icon: 'mail',
    title: 'Digital Wedding Invitation',
    kind: 'Front-end craft',
    featured: false,
    visual: 'invitation',
    summary:
      'A hand-built, mobile-first invitation in a South Indian temple style, with a scratch-to-reveal card. No frameworks.',
    problem:
      'Digital invitations are often heavy, full of tracking scripts, and awkward to use on phones.',
    solution:
      'Hand-built in plain HTML, CSS and JavaScript: a temple-style design, a scratch-to-reveal card, and background music that follows mobile browser rules.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Canvas'],
    githubUrl: 'https://github.com/chandrakiranmalkapuram/Wedding-invitation-in-2-min'
  }
];

export const experience: ExperienceItem[] = [
  {
    id: 'cerevyn',
    role: 'DevOps Engineer Intern',
    company: 'Cerevyn Solutions',
    location: 'Hyderabad, India',
    period: 'Jun – Jul 2026',
    summary:
      'Global Internships Programme, T-Hub Hyderabad. Moved CerevakyaNet — a text-to-speech platform covering 22 Indian languages and English — from manual deployments to automated releases on Microsoft Azure.',
    achievements: [
      'Built a seven-job GitHub Actions pipeline that tests, builds Docker images and deploys every change automatically.',
      'Ran the services on Azure Container Apps (images in Azure Container Registry) and the frontend on Azure Static Web Apps, with a custom domain and HTTPS.',
      'Packaged the Flask backend and React frontend with Docker and Docker Compose, using small multi-stage builds, non-root containers and no secrets in the code.',
      'Fixed database restore problems on Azure PostgreSQL and wrote the architecture and handover documentation.'
    ],
    technologies: ['Microsoft Azure', 'Docker', 'GitHub Actions', 'PostgreSQL', 'Linux']
  },
  {
    id: 'argos',
    role: 'Customer Advisor & Stockroom Team Lead (part-time)',
    company: 'Argos',
    location: 'UK',
    period: 'Jun 2025 – Present',
    summary: 'Leading stockroom tasks, stock checks and customer service alongside my MSc.',
    achievements: [
      'Noticed colleagues were picking from the wrong shelves when similar check letters were misheard on voice headsets.',
      'Built and launched Check Character so they can confirm the right location in seconds.'
    ],
    technologies: []
  },
  {
    id: 'retouch',
    role: 'DevOps Engineer',
    company: 'Retouch IT Services',
    location: 'Hyderabad, India',
    period: 'Feb 2023 – Mar 2025',
    summary:
      'Deployed and ran InfluMatch on Microsoft Azure — a platform that matches small local businesses with niche influencers, covering campaigns, messaging, analytics and payments.',
    achievements: [
      'Set up and maintained CI/CD pipelines that build, test and deploy the frontend and backend to Azure.',
      'Managed separate development, staging and production environments, plus configuration, secrets and access control, so features shipped safely.',
      'Supported the production rollout of sign-in, dashboards, campaigns, payments and subscriptions, and ran the real-time messaging and media upload infrastructure.',
      'Looked after database setup and backups, and monitored performance and logs to fix production issues quickly.'
    ],
    technologies: ['Microsoft Azure', 'Docker', 'Git', 'CI/CD']
  }
];

export const tools: Tool[] = [
  { name: 'Microsoft Azure', use: 'Cloud platform', icon: 'cloud' },
  { name: 'Docker', use: 'Containers', icon: 'container' },
  { name: 'GitHub Actions', use: 'Automated CI/CD', icon: 'workflow' },
  { name: 'TypeScript', use: 'Main language', icon: 'code' },
  { name: 'Python', use: 'Backend & ML', icon: 'braces' },
  { name: 'React', use: 'Web interfaces', icon: 'atom' },
  { name: 'Node.js & FastAPI', use: 'APIs & services', icon: 'server' },
  { name: 'PostgreSQL', use: 'Databases', icon: 'database' },
  { name: 'Gemini & Grok', use: 'AI models', icon: 'bot' },
  { name: 'Cloudflare', use: 'Hosting this site', icon: 'cloud' }
];

export const education: EducationItem[] = [
  {
    id: 'uel',
    degree: 'MSc Cloud Computing',
    institution: 'University of East London',
    location: 'London, UK',
    period: 'Expected Jan 2027',
    note: 'Modules: Cloud Computing, AI and Machine Learning, Big Data Analysis, Computer Security. Dissertation: a fused machine-learning framework for diabetic retinopathy.'
  },
  {
    id: 'jntu',
    degree: 'BTech Computer Science',
    institution: 'Jawaharlal Nehru Technological University',
    location: 'India',
    period: 'Graduated 2024'
  }
];
