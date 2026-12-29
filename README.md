# Naveen Kondayagunta — QA Tech Lead Portfolio

A cinematic, responsive portfolio for **Naveen Kondayagunta, Tech Lead – Quality Assurance**. The site combines a burgundy visual theme, a custom animated 3D backdrop, and interactive portfolio sections to present professional experience, skills, projects, and contact information.

## Features

- **Cinematic 3D background** — An animated perspective grid, floating geometric nodes, sparkles, lighting, and subtle camera movement based on scroll and pointer position.
- **Hero section** — Profile introduction, experience and location badges, navigation links, resume download, and calls to action. The photo frame tilts with pointer movement.
- **Animated QA workflow** — A five-stage release validation panel that advances through requirement analysis, test design, execution, regression/content QA, and production sign-off.
- **Performance dashboard** — Eight portfolio metrics covering experience, projects, automation/regression, defects, tools, clients, industries, and QA frameworks.
- **About section** — A typewriter-style profile terminal and cards for insurance, financial services, and customer communications.
- **Skills gallery** — Interactive skill chips grouped into Testing, Databases, Tools, Platforms, and Professional Skills.
- **Career timeline** — Experience cards with roles, employers, dates, summaries, and responsibilities.
- **Project gallery** — Project cards open a detail modal with project descriptions, responsibilities, and outcomes.
- **Why hire me** — Cards highlighting problem solving, regression, leadership, quality ownership, innovation, and continuous learning.
- **Education and credentials** — Education cards in the credentials section.
- **Contact panel** — Direct email and phone links, location, and a resume download.
- **Resume page** — `/resume` presents a print-friendly resume with print and PDF download controls.
- **Navigation and interaction styling** — A fixed chapter navigation on desktop (hidden on smaller screens), persistent brand and resume links, and cyan/blue glow hover effects on selected controls.
- **SEO support** — Page metadata, Open Graph and Twitter metadata, Person JSON-LD, `sitemap.xml`, and `robots.txt`.

## Technology

### Application

- **Next.js 15.5** with the App Router
- **React 19**
- **TypeScript 5.9**
- **Node.js 18.18 or newer**

### UI, motion, and 3D

- **Tailwind CSS 3.4** for layout and utility styling
- **Custom CSS** for the burgundy theme, glass panels, gradients, glow effects, and animation keyframes
- **Framer Motion 14** for entrance, scroll-triggered, and interactive UI animations
- **Three.js 0.187**, rendered in React with **React Three Fiber 9** and **Drei 10**
- **Lucide React** for interface icons
- Self-hosted **Inter**, **Sora**, and **JetBrains Mono** variable fonts

The background uses a WebGL canvas dynamically imported without server-side rendering. It is built from Three.js scene elements in `src/components/three/PortfolioCanvas.tsx`; it is not a third-party background video or image.

### Build and supporting packages

- **ESLint 9** for linting
- **PostCSS** and **Autoprefixer** for CSS processing
- **PDFKit** and **tsx** for generating the downloadable resume PDF
- `clsx` and `tailwind-merge` utilities are available in the project

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript without emitting files |
| `npm run resume:generate` | Generate the Site A resume PDF from portfolio data |
| `npm run resume:generate:b` | Generate the Site B resume PDF from Portfolio B data |

Set `NEXT_PUBLIC_SITE_URL` to the canonical Site A URL when deploying. It is used by Site A metadata, the sitemap, and robots configuration. If it is not set, Site A falls back to `https://naveen-kondayagunta-animated-portfolio.vercel.app`.

## Content and project layout

Site A content is defined in `src/data/portfolio.ts` and rendered through `src/components/cinematic/CinematicOverlay.tsx`. Site B content is defined independently in `src/data/portfolio-b.ts` and rendered through `src/components/portfolio-b/PortfolioBExperience.tsx`. The root page selects the experience from the request hostname.

```text
src/
├── app/
│   ├── page.tsx                 # Hostname-aware Site A / Site B entry point
│   ├── layout.tsx               # Root layout, fonts, metadata, JSON-LD
│   ├── globals.css              # Shared and per-site visual themes
│   ├── resume/page.tsx          # Hostname-aware print-friendly resume
│   ├── site-b/page.tsx          # No-index Site B preview route
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── cinematic/               # Site A home-page content and interactions
│   ├── portfolio/               # Site A experience wrapper
│   ├── portfolio-b/             # Site B experience, resume, and content UI
│   ├── three/                   # Site A scene and Site B neural network scene
│   ├── layout/                  # Shared layout components
│   ├── motion/                  # Motion configuration and variants
│   ├── sections/                # Reusable portfolio section components
│   └── ui/                      # Shared UI components
├── data/
│   ├── portfolio.ts             # Site A content and site configuration
│   └── portfolio-b.ts           # Site B content and theme configuration
└── lib/
    ├── site-registry.ts         # Central hostname-to-site registry (A–D)
    └── sites.ts                 # Hostname resolution and current-site helper

scripts/
├── generate-resume.ts           # Site A resume PDF generator
└── generate-resume-b.ts         # Site B resume PDF generator
```

## Multi-domain setup

The same Next.js project can serve multiple independent portfolio experiences from one Vercel project. Hostname routing is centralized in `src/lib/site-registry.ts`.

- **Site A** is the existing Naveen Kondayagunta portfolio. Every unknown or existing hostname continues to resolve to Site A, so current production aliases keep their current behavior.
- **Site B** is Rajesh Vuppula’s independent technology portfolio with its own resume, photo, content, navy/cyan theme, and neural-network 3D scene.
- **Site C** and **Site D** are reserved as disabled, empty registry entries. They do not resolve to content until explicitly configured.

### 1. Configure a site hostname

Each enabled site supports a domain environment variable and a canonical URL environment variable:

```bash
PORTFOLIO_B_DOMAIN=animated-portfolio.rajeshvuppula.dev
NEXT_PUBLIC_SITE_B_URL=https://animated-portfolio.rajeshvuppula.dev
```

`PORTFOLIO_B_DOMAIN` controls routing and accepts comma-separated hostnames. `NEXT_PUBLIC_SITE_B_URL` controls canonical URLs and metadata.

Future sites follow the same convention:

```bash
PORTFOLIO_C_DOMAIN=animated-portfolio.site-c-name.dev
NEXT_PUBLIC_SITE_C_URL=https://animated-portfolio.site-c-name.dev

PORTFOLIO_D_DOMAIN=animated-portfolio.site-d-name.dev
NEXT_PUBLIC_SITE_D_URL=https://animated-portfolio.site-d-name.dev
```

### 2. Enable a future site in the registry

Open `src/lib/site-registry.ts` and replace the empty `c` or `d` entry with a configured site definition. Then register its UI components:

```text
src/components/site/SiteExperience.tsx
src/components/site/SiteResume.tsx
```

Add the site’s content module under `src/data/` and its components under `src/components/`. No changes should be needed in the hostname resolver, home page, resume route, sitemap, robots handler, or metadata layout.

### 3. Add the domain to the existing Vercel project

Add the domain to the existing `animated-portfolio` Vercel project, link it to the appropriate Git branch, and configure its DNS as instructed by Vercel. Do not remove or replace the existing production domain.

### 4. Preview Site B before adding a domain

The branch includes a no-index preview route:

```text
/site-b
```

This renders the Site B theme and 3D scene without requiring DNS or environment changes.

### 5. Maintain portfolio content

Portfolio B content, resume data, theme tokens, and project information live in:

```text
src/data/portfolio-b.ts
src/components/portfolio-b/
src/components/three/NeuralNetworkCanvas.tsx
```

Regenerate the Portfolio B PDF after changing its data:

```bash
npm run resume:generate:b
```

> **Note:** `public/Rajesh-Vuppula-Resume.pdf` is the official resume and is maintained by
> **in-place content edits that preserve its 2-page layout**. It is deliberately ahead of
> `scripts/generate-resume-b.ts`, which still emits an older 3-page design. Running
> `npm run resume:generate:b` will overwrite the official PDF with that older design, so
> back the file up first (or update the generator to match before regenerating).

Site A content remains in `src/data/portfolio.ts` and `src/components/cinematic/`.

## Production

Build and run the production app with:

```bash
npm run build
npm start
```

The app can be deployed to a Next.js-compatible host. Configure `NEXT_PUBLIC_SITE_URL` to the public site URL before deployment so generated SEO URLs point to the correct domain.
