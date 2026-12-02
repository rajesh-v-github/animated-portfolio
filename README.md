# Naveen Kondayagunta — Animated Portfolio

A premium, production-ready portfolio site for **Naveen Kondayagunta — Tech Lead, Quality Assurance**
(10+ years, insurance / financial services / customer communications). Built as an
executive-grade engineering portfolio rather than a generic resume site: dark theme,
glowing gradients, scroll-driven reveals, animated counters, particle field, and a
printable one-page resume.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 3 · Framer Motion · Lucide icons

---

## Features

| Area | Details |
| --- | --- |
| Hero | CSS-only typewriter headline (word-by-word), rotating specialisation line, particle/constellation background, parallax glow, illustrative "Release validation" pipeline card |
| Metrics | Count-up on scroll: 10+ years · 5 enterprise programs · 1000+ defects · multiple insurance platforms |
| About | Animated overview with domain cards (Insurance, Financial Services, Customer Communications) and a 5-step "How I work" process rail |
| Core competencies | ARIA tablist (arrow/Home/End keys) with hover-animated skill cards across Testing, Databases, Tools, Platforms, Professional Skills |
| Experience | Vertical scroll-animated timeline: Sorano Technologies (current), Ebix Software, KL University |
| Projects | Cards with Description · Responsibilities · Technologies · Outcomes: Physicians Mutual (PMI), YGS Group, Aetna, AAA Life, Hanover |
| QA dashboard | SVG radial gauges animated with `whileInView` for functional, regression, business-rule, production and content validation plus insurance domain expertise |
| Testimonials | Elegant placeholder cards (marked as placeholders) |
| Education | M.Tech & B.Tech timeline, animated on scroll |
| Contact | Contact card (email / phone with copy buttons, LinkedIn placeholder) + client-side validated form that opens a pre-filled `mailto:` — nothing is stored |
| Resume | `/resume` printable sheet + downloadable one-page PDF in `public/` |
| Extras | Scroll progress bar, sticky nav with active-section highlighting, mobile menu, JSON-LD, sitemap, robots, generated Open Graph image, `prefers-reduced-motion` support throughout |

**Design tokens** (see `tailwind.config.ts`): background `#0B1120`, primary `#38BDF8`,
accent `#06B6D4`, success `#10B981`, text `#F8FAFC`, secondary text `#CBD5E1`.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (static prerender of all routes) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript (`tsc --noEmit`) |
| `npm run resume:generate` | Rebuild `public/Naveen-Kondayagunta-Resume.pdf` from `src/data/portfolio.ts` |

### Environment variables

Copy `.env.example` to `.env.local` (optional — sensible defaults are built in):

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

Used for canonical URLs, Open Graph tags, `sitemap.xml` and `robots.txt`.
If unset it falls back to `https://animated-portfolio.vercel.app`.

---

## Editing content

**All copy lives in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts).**
That includes the profile, summary, skills, experience, projects, education, metrics,
testimonials, FAQ-style notes and contact details. Section components only render it.

Notes:

- Items flagged with `VERIFY` in `portfolio.ts` were inferred from the brief and should be
  confirmed with the candidate before publishing.
- `profile.linkedin` is `null` on purpose — the LinkedIn card shows a "placeholder" badge
  until a real URL is added.
- The contact form opens the visitor's mail client (`mailto:`); there is no backend and no data
  is stored.

### Regenerating the resume PDF

```bash
npm run resume:generate   # writes public/Naveen-Kondayagunta-Resume.pdf (1 page)
```

---

## Project structure

```
animated-portfolio/
├── public/
│   └── Naveen-Kondayagunta-Resume.pdf     # generated one-page resume
├── scripts/
│   └── generate-resume.ts                 # pdfkit resume builder
└── src/
    ├── app/
    │   ├── layout.tsx                     # fonts, metadata, JSON-LD, MotionProvider
    │   ├── page.tsx                       # all ten sections
    │   ├── template.tsx                   # route transition (page-enter)
    │   ├── globals.css                    # theme, layers, keyframes, print styles
    │   ├── resume/page.tsx                # printable resume sheet
    │   ├── opengraph-image.tsx            # generated OG card
    │   ├── sitemap.ts · robots.ts · icon.svg
    │   └── fonts/                         # self-hosted Inter / Sora / JetBrains Mono
    ├── components/
    │   ├── layout/                        # navbar, footer, scroll progress
    │   ├── motion/                        # shared variants, MotionProvider
    │   ├── sections/                      # hero … contact (one file per section)
    │   └── ui/                            # counters, typewriter, particles, cards, icons
    ├── data/portfolio.ts                  # ← single source of content
    └── lib/utils.ts
```

---

## Deployment

The build is a fully static Next.js app (no server-only APIs), so any Node or
static-friendly host works.

### Vercel (recommended)

1. Push the repo to GitHub (see below).
2. In Vercel: **Add New → Project** → import the repository.
3. Framework preset auto-detects **Next.js** — no extra build settings required.
4. Optionally add `NEXT_PUBLIC_SITE_URL` under *Environment Variables* (Settings → Environment
   Variables) to match your production domain.
5. Deploy. Every push to `main` redeploys automatically.

> The project `animated-portfolio` already exists in the team's Vercel account
> (`prj_440NTDgIzGNEkUnIG8K7aDMxdv76`) with deployments intentionally **disabled** — import the
> repo there and enable deploy when ready.

### Anywhere else

```bash
# Node server (VPS, Railway, Render, Docker …)
npm ci && npm run build && npm start      # listens on PORT (default 3000)

# Static export (GitHub Pages, S3/CloudFront, nginx …)
#   next.config.ts → add:  output: "export"
npm run build                              # emits ./out
# copy ./out to your static host
```

Docker example:

```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
COPY --from=build /app/.next ./.next
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/public ./public
COPY --from=build /app/package.json ./
EXPOSE 3000
CMD ["npm", "start"]
```

### Post-deploy checklist

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain, then confirm `/sitemap.xml` and `/robots.txt`.
- [ ] Open `/resume` and hit **Download PDF** — verify the one-pager.
- [ ] Run Lighthouse (mobile) on `/`: target **performance ≥ 90** — the app is statically
      prerendered with self-hosted fonts, so the homepage ships ~201 kB first-load JS.
- [ ] Tab through the page: skip link, skills tablist and form fields should all be reachable.
- [ ] Check the OG card on Twitter/LinkedIn debuggers.

---

## Accessibility & performance notes

- `MotionProvider` wraps the tree with `MotionConfig reducedMotion="user"`; CSS keyframes,
  the typewriter, counters and the particle field all honour `prefers-reduced-motion`.
- Semantics: one `h1`, labelled sections, skip-to-content link, ARIA tablist for skills,
  `role="status"` form feedback, `aria-invalid` on errored inputs.
- Fonts are self-hosted (no third-party font requests); the particle canvas caps particle
  count by viewport area/DPR and pauses when off-screen.
- Verified with headless Chromium at 1440×900, 820×1180 and 390×844: zero console/page/request
  errors, no horizontal overflow, menu/tabs/form/resume flows all exercised.

## License

Private — all rights reserved by the site owner.
