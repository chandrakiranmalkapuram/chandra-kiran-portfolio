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
  title: 'AI & Cloud / DevOps Engineer',
  heroTitle: ['Cloud & DevOps', 'Engineer'],
  cardBio: 'A cloud & DevOps engineer in London who builds practical tools with AI.',
  statement:
    'I take software from “it works on my laptop” to running reliably in the cloud — automated builds and tests, small secure containers, and clear documentation so the next person can pick it up. Alongside that, I build practical AI tools for everyday problems in retail and warehouse work.',
  intro:
    'I build and deploy cloud software and practical AI tools — from automated release pipelines on Microsoft Azure to web apps used on warehouse floors. Currently studying for an MSc in Cloud Computing at the University of East London.',
  photo: '/images/chandrakiran.jpg',
  domain: 'chandrakiran.dev',
  email: 'chandrakiranmalkapuram@gmail.com',
  location: 'London, UK',
  stats: [
    { value: '7', label: 'Projects built' },
    { value: '23', label: 'Languages in a product I deployed' },
    { value: '80+', label: 'Automated tests in my live tool' }
  ],
  focus: [
    { title: 'Cloud & DevOps', text: 'Azure, Docker, GitHub Actions', href: '#experience', tone: 'violet' },
    { title: 'Applied AI tools', text: 'Gemini, Grok, answers grounded in real data', href: '#projects', tone: 'mint' }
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
      'Type any shelf location to get its check letter instantly, spoken aloud in the NATO alphabet. Staff can also report letters that sound too alike.',
    tags: ['React', 'TypeScript', 'Supabase', 'Web Speech API', '80+ tests'],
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
    role: 'DevOps / Cloud Engineering Intern',
    company: 'Cerevyn Solutions',
    location: 'Remote',
    period: 'Jun – Jul 2026',
    summary:
      'Moved CerevakyaNet — a text-to-speech product covering 22 Indian languages and English — from manual deployments to automated releases on Microsoft Azure.',
    achievements: [
      'Built a GitHub Actions pipeline that tests, builds and deploys every change automatically.',
      'Packaged the Python backend into small, hardened Docker images and ran them on Azure Container Apps.',
      'Hosted the frontend on Azure Static Web Apps with a custom domain, HTTPS and secrets kept out of the code.',
      'Fixed database restore problems on Azure PostgreSQL and wrote the architecture and handover documentation.'
    ],
    technologies: ['Microsoft Azure', 'Docker', 'GitHub Actions', 'PostgreSQL', 'Linux']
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
    period: 'Expected Jan 2027'
  },
  {
    id: 'jntu',
    degree: 'BTech Computer Science',
    institution: 'Jawaharlal Nehru Technological University',
    location: 'India',
    period: 'Graduated 2024'
  }
];
