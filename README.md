<div align="center">

# Chandra Kiran Malkapuram
### Cloud, DevOps & AI Engineer · London, UK

<a href="https://chandrakiran.dev">
  <img src="https://img.shields.io/badge/🌐_VISIT_MY_WEBSITE-chandrakiran.dev-a594ff?style=for-the-badge&labelColor=0b0c10" alt="Visit my website: chandrakiran.dev" height="48" />
</a>

<br/><br/>

<a href="https://chandrakiran.dev">
  <img src="docs/site-preview.jpg" alt="Screenshot of chandrakiran.dev — click to open the live website" width="100%" />
</a>

<sub>👆 Click the screenshot to open the live site</sub>

<br/><br/>

<a href="https://chandrakiran.dev"><img src="https://img.shields.io/badge/Website-chandrakiran.dev-6ee7c8?style=flat-square&labelColor=0b0c10" alt="Website" /></a>
<a href="https://www.linkedin.com/in/chandra-kiran-malkapuram/"><img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
<a href="mailto:chandrakiranmalkapuram@gmail.com"><img src="https://img.shields.io/badge/Email-Say_hello-a594ff?style=flat-square&logo=gmail&logoColor=white&labelColor=0b0c10" alt="Email" /></a>
<img src="https://img.shields.io/badge/React_19-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="React 19 and TypeScript" />
<img src="https://img.shields.io/badge/Hosted_on-Cloudflare_Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white" alt="Cloudflare Workers" />

</div>

---

## 👋 About

This repository is the source code of my personal website, **[chandrakiran.dev](https://chandrakiran.dev)**.

I'm a DevOps engineer with 2+ years of experience running production apps on Microsoft Azure, now studying for an MSc in Cloud Computing at the University of East London. I take software from "it works on my laptop" to running reliably in the cloud, and I build practical AI tools for everyday problems in retail and warehouse work.

**➡️ The quickest way to see my work is the website: [chandrakiran.dev](https://chandrakiran.dev)**

---

## 💼 Featured projects

| Project | What it does | Links |
| :--- | :--- | :--- |
| **Check Character** | Helps warehouse staff confirm they're at the right shelf when picking with voice headsets. | [**Try it live**](https://chandrakiran.dev/checkcharacter/) · [Code](https://github.com/chandrakiranmalkapuram/Argos-check-character) |
| **CommitFlow AI** | Turns a developer's code changes into ready-to-publish LinkedIn posts, with human approval. | [Code](https://github.com/chandrakiranmalkapuram/commitflow-ai) |
| **Create Rota** | Builds staff shift rotas automatically, keeping each organisation's data separate. | [Code](https://github.com/chandrakiranmalkapuram/create-rota) |
| **ORBIT** | A private, offline Mac app that converts, compresses and unpacks files, with automated GitHub Actions releases. | [Code](https://github.com/chandrakiranmalkapuram/orbit) |
| **Retail AI Assistant** | A chat assistant that answers shop-floor product questions from a checked catalogue. | [Code](https://github.com/chandrakiranmalkapuram/retail-ai-assistant) |
| **Diabetic Retinopathy Detection** | Combines three ML models to spot eye disease in retinal photos more reliably. | [Code](https://github.com/chandrakiranmalkapuram/A-Novel-Fused-Machine-Learning-Framework-For-Prediction-of-Diabetic-Retinopathy) |
| **Digital Wedding Invitation** | A hand-built, framework-free invitation with a scratch-to-reveal card. | [Live](https://chandrakiranmalkapuram.github.io/Wedding-invitation-in-2-min/) · [Code](https://github.com/chandrakiranmalkapuram/Wedding-invitation-in-2-min) |

Full write-ups, with the problem each one solves, are on **[chandrakiran.dev](https://chandrakiran.dev/#projects)**.

---

## ✨ What's inside this website

- **Dark, two-column design:** a sticky profile card beside big two-tone headings, expandable project rows, and technical articles.
- **Scroll animations:** smooth scrolling with [Lenis](https://github.com/darkroomengineering/lenis), blur-in reveals, and a statement that "writes itself" word by word as you scroll. All of it switches off for visitors who prefer reduced motion.
- **A contact form that sends directly:** visitors sign in with **Google** or **GitHub**, and their message arrives in my inbox with their verified address as reply-to. It's served by a Cloudflare Worker and Cloudflare Email Routing; there's no database and nothing is stored.
- **Fast and searchable:** every page is pre-rendered for search engines and readable without JavaScript.

### Built with

React 19 · TypeScript · Vite · Cloudflare Workers (static assets + API) · Cloudflare Email Routing · Lenis · Poppins

---

## 🧭 How it works

```mermaid
flowchart LR
    V[Visitor] --> W[Cloudflare Worker<br/>chandrakiran.dev]
    W -->|pages| A[Static site<br/>React + pre-rendered HTML]
    W -->|/checkcharacter/| C[Check Character app]
    W -->|/api/auth| O[Google / GitHub sign-in]
    W -->|/api/contact| E[Email Routing → my inbox]
```

---

## 🚀 Run it locally

```bash
git clone https://github.com/chandrakiranmalkapuram/chandra-kiran-portfolio.git
cd chandra-kiran-portfolio
npm install
npm run dev          # http://localhost:5173 (site only)
```

To try the contact form and API locally, run the Worker instead:

```bash
npm run build && npx wrangler dev   # http://localhost:8787
```

| Command | What it does |
| :--- | :--- |
| `npm run build` | Type-checks, builds, and pre-renders every page into `dist/` |
| `npm run lint` | Runs Oxlint |
| `npm run deploy` | Publishes to Cloudflare |

All the text on the homepage lives in one file: [`src/data/portfolioData.ts`](src/data/portfolioData.ts).

Deployment, custom domain, and contact-form setup (Google/GitHub sign-in apps, Email Routing, secrets) are covered step by step in [`DEPLOYMENT.md`](DEPLOYMENT.md).

---

## 📂 Project layout

```
src/
├── components/        UI sections (Hero, Projects, Experience, Tools, Writing, Contact…)
│   └── motion/        Scroll "writing" text, count-up stats, reveal timing
├── data/              Portfolio content and articles
├── server/            Contact form API: sign-in, session, email (runs in the Worker)
├── styles/            Design tokens and page styles
├── motion.ts          Smooth scrolling and blur-in reveals
└── worker.ts          Cloudflare Worker entry: API, Check Character proxy, static assets
scripts/               Pre-rendering and route checks
public/                Static files (photo, headers, sitemap)
```

---

<div align="center">

### 📬 Get in touch

**[chandrakiran.dev](https://chandrakiran.dev)** · [LinkedIn](https://www.linkedin.com/in/chandra-kiran-malkapuram/) · [chandrakiranmalkapuram@gmail.com](mailto:chandrakiranmalkapuram@gmail.com)

<sub>MIT License · © 2026 Chandra Kiran Malkapuram</sub>

</div>
