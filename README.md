# Portfolio Template

> A modern personal portfolio with **built-in AI assistant**, blog system, and stunning animations.

[![CI](https://github.com/your-username/portfolio-template/actions/workflows/ci.yml/badge.svg)](https://github.com/your-username/portfolio-template/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18-brightgreen)](https://nodejs.org/)

![Hero Section](./screenshots/hero.png)
![Capabilities](./screenshots/capabilities.png)
![Projects & AI Assistant](./screenshots/projects.png)
![Blog](./screenshots/blog.png)

## Features

- **AI Assistant** — Ask anything about the portfolio. Multi-provider support (MiMo, DeepSeek, Doubao) with real-time streaming. Works offline without API key.
- **Blog System** — Markdown-based articles with syntax highlighting. AI assistant can reference your posts when answering questions.
- **Dark Glassmorphism UI** — Custom OKLCH color tokens, glass effects, and gradient overlays.
- **Smooth Animations** — Scroll-triggered reveals, staggered entrances, magnetic buttons, spotlight cards.
- **Certificate Carousel** — Auto-playing, touch-swipeable credential showcase.
- **Mini Terminal** — Typing animation displaying live system status.
- **Responsive** — Looks great on desktop, tablet, and mobile.
- **Accessible** — ARIA labels, keyboard navigation, reduced motion support.

## AI Assistant

The built-in AI assistant is the key differentiator. It can answer questions about your skills, projects, and experience.

```bash
# Works offline — no API key required
npm run dev
# Open http://localhost:3200 and click the chat button
```

**Supported Providers:**

| Provider | Model | Cost | Setup |
|----------|-------|------|-------|
| MiMo | mimo-v2.5-pro | Free tier available | Get key from [MiMo](https://mimo.ai) |
| DeepSeek | deepseek-chat | Pay-per-use | Get key from [DeepSeek](https://platform.deepseek.com) |
| Doubao | doubao-pro | Pay-per-use | Get key from [Volcengine](https://console.volcengine.com) |

**How it works:**

1. Visitor asks a question via the chat panel
2. Server proxies the request to your configured AI provider
3. Response streams back in real-time via SSE
4. If API is unavailable, falls back to built-in offline responses

## Quick Start

### Prerequisites

- Node.js >= 18
- npm >= 9

### Install

```bash
git clone https://github.com/your-username/portfolio-template.git
cd portfolio-template
npm install
```

### Configure

```bash
cp .env.example .env
```

Edit `.env` with your AI provider key (or leave empty for offline mode):

```bash
# Choose one: mimo | deepseek | doubao
AI_PROVIDER=mimo

# API key for your chosen provider
MIMO_API_KEY=your_key_here
```

### Run

```bash
npm run dev
```

Open [http://localhost:3200](http://localhost:3200)

## Customization

### 1. Personal Info

Edit `src/data.ts`:

```typescript
// Stats displayed in hero section
export const heroStats: Stat[] = [
  { id: 'count-years', label: 'Years of R&D', value: 17, suffix: '+' },
  // ...
];

// Your skills and categories
export const skillCategories: SkillCategory[] = [ ... ];

// Your projects
export const projectsData: Project[] = [ ... ];

// Your certificates
export const certificatesData = [ ... ];
```

### 2. AI Assistant Personality

Edit the system prompt in `server.ts`:

```typescript
const SYSTEM_INSTRUCTION = `You are the AI Co-Pilot for this portfolio owner...
- Identity: Your title here
- Tech Stack: Your skills here
- Projects: Your key projects here`;
```

### 3. Blog Articles

Add markdown files to `public/articles/`:

```markdown
---
slug: my-article
title: My Article Title
description: Short description
date: 2026-01-15
tags: Architecture, React
category: Engineering
readTime: 8
---

Your content here...
```

### 4. Colors & Theme

Edit `src/index.css` to customize the color palette:

```css
@theme {
  --color-primary: #c0c1ff;    /* Main accent */
  --color-secondary: #4cd7f6;  /* Highlights */
  --color-surface: #13131b;    /* Background */
}
```

### 5. Contact Info

Edit `src/i18n/locales/en/contact.json`:

```json
{
  "email": { "desc": "you@example.com" },
  "phone": { "desc": "+1 xxx-xxx-xxxx" }
}
```

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY frontend/ .
RUN npm ci && npm run build
EXPOSE 3200
CMD ["npm", "start"]
```

### Traditional VPS

```bash
# Build
npm run build

# Start with PM2
pm2 start dist/server.cjs --name portfolio
```

See [DEPLOYMENT.md](./frontend/DEPLOYMENT.md) for detailed server setup guide.

## Project Structure

```
portfolio-template/
├── frontend/
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── ui/            # Reusable UI (SpotlightCard, MagneticButton, etc.)
│   │   │   └── project-details/  # Project detail modals
│   │   ├── i18n/              # Translations (add your languages here)
│   │   ├── hooks/             # Custom React hooks
│   │   ├── data.ts            # All portfolio data (edit this)
│   │   └── types.ts           # TypeScript types
│   ├── public/
│   │   ├── articles/          # Blog markdown files
│   │   ├── certificates/      # Certificate images
│   │   └── assets/            # Static assets
│   ├── server.ts              # Express server with AI chat API
│   └── package.json
├── .github/workflows/ci.yml   # CI pipeline
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 19 + TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion 12 |
| Build | Vite 6 |
| Server | Express 4 |
| AI | MiMo / DeepSeek / Doubao |
| Testing | Vitest + React Testing Library |

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[MIT](./LICENSE)
