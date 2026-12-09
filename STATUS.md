# Portfolio — status

Updated 9 Dec 2026. Repo: https://github.com/mayanksharma7804/Portfolio · Site (after Pages is enabled):
https://mayanksharma7804.github.io/Portfolio/

Stack: Astro 7.4 (static), hand-written CSS, TypeScript, no UI framework.
Run: `npm install` → `npm run dev` (http://localhost:4321/Portfolio/) → `npm run build` (output in `dist/`).

## Done
- **Home** (`src/pages/index.astro`): hero with the policy-gate canvas, proof band, 4 work cards (transcript,
  screenshot, two charts), How I work, Field log, About (timeline, certifications, stack), Contact.
- **Case studies** (`src/pages/work/agentgate.astro`, `greenwave.astro`, `ezbi.astro`, `fedguard.astro`) on
  `src/layouts/CaseStudy.astro`: facts header, sticky TOC, progress bar, prev/next, `case/Pipeline.astro`
  diagrams, `case/Callout.astro` "what didn't work", charts with tooltips and data tables.
- **Résumé** (`src/pages/resume.astro`): one A4 page when printed (verified by printing to PDF).
- **404** (`src/pages/404.astro`), **OG image** (`public/og.png`, 1200×630), favicon, robots.txt, sitemap.
- **Global UI**: command menu (Ctrl/⌘+K or /), light/dark toggle, view transitions, reveal on scroll, copy email.
- **Deploy**: `.github/workflows/deploy.yml` (GitHub Pages; `BASE_PATH=/Portfolio`).
- **QA done**: build passes (7 pages); link checker found 0 broken links or anchors; no horizontal overflow at
  1440 px or 390 px; no console errors; screenshots reviewed in dark/light, desktop/mobile.

## Needs Mayank
1. **Enable Pages once**: repo Settings → Pages → Build and deployment → Source: **GitHub Actions**. The deploy
   workflow then publishes on every push to `main`.
2. **Confirm these facts** (in `src/data/site.ts`) before sharing the link:
   - B.Tech start year, shown as "2023 – 27" (only "graduating 2027" was known)
   - NullClass internship year (2025) and description (inferred from the old Cyber-Security repo)
   - Public email `mayanksh784@gmail.com` (from the GitHub profile README)
   - "Hybrid athlete. Youth Officer at Pawzz Foundation…" wording
   - Project order AgentGate → GreenWave → EZBI → FedGuard (`order` in `src/data/projects.ts`)
3. Optional: a real photo or a short demo video could be added to the About section or the case studies.

## Ideas for later
- Add the 5th project (government-exam notification watcher) as a new entry in `projects.ts` plus
  `src/pages/work/<slug>.astro`; the cards, proof band, command menu and résumé pick it up automatically.
- Lighthouse run on the deployed site.
