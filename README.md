# Linuxjobsupport

Fast, mobile-first static website for **Linuxjobsupport** — a real-time 1-on-1 Linux, Cloud & DevOps Job Support service.

Built with **Astro** (`output: 'static'`) and compiled **Tailwind CSS v4** (`@tailwindcss/vite`), self-hosted variable fonts (`Inter` and `JetBrains Mono`), zero heavy client-side frameworks, and zero tracking cookies. Ready for direct deployment on **Cloudflare Pages**.

## Pages

- `/` — Homepage (Hero with interactive SSH terminal preview, 6 Core Expertise cards, 3-step How It Works, Shift Coverage, Transparent Support Plans & Comparison Matrix, FAQ Accordion)
- `/services/` — Detailed breakdown of Linux, Automation, AWS, Docker/Kubernetes, Web/DB/Networking, and Incident/Migration troubleshooting tracks
- `/contact/` — Fast inquiry & callback form with dynamic click-time WhatsApp message formatting and email fallback
- `/privacy-policy/` — Client confidentiality, zero credential storage, and zero tracking cookies commitment
- `/terms/` — Ethical 1-on-1 mentoring & non-impersonation policy
- `/sitemap.xml` — Build-time generated XML sitemap

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

Outputs a static bundle to `./dist` including:

- `_headers` (strict security headers & immutable asset caching for Cloudflare Pages)
- `robots.txt`
- `sitemap.xml`
- `og-image.jpg` & `favicon.svg`

## Deploying to Cloudflare Pages

1. Connect `praveenkumaradm/Linuxjobsupport` in Cloudflare Pages.
2. Build command: `npm run build`
3. Build output directory: `dist`
4. Node version: `22` (or set `NODE_VERSION=22`)
5. Update `site` in `astro.config.mjs` and `SITE.url` / `SITE.email` in `src/data/site.ts` (plus `public/robots.txt`) if using a custom domain.
