# Mayank Sharma — portfolio

**Live: https://mayanksharma7804.github.io/Portfolio/**

Security engineer in the making. Four projects, each with an attack suite or benchmark attached:
[AgentGate](https://github.com/mayanksharma7804/Agent-Gate) ·
[GreenWave](https://github.com/mayanksharma7804/Smart-Traffic) ·
[EZBI](https://github.com/mayanksharma7804/EZBI) ·
[FedGuard](https://github.com/mayanksharma7804/FedGuard01)

![Social preview](public/og.png)

## How it's built

- **Astro 7**, fully static, hand-written CSS (design tokens, fluid type, light and dark themes), no UI framework.
- **Case studies** for each project: problem, design, results with charts and data tables, and what didn't work.
- **Charts** are server-rendered SVG/HTML with hover and keyboard tooltips and a table view. Colours are checked
  with a colour-vision-deficiency palette validator against both chart surfaces.
- **Command menu** (`Ctrl/⌘ + K` or `/`), the "policy gate" hero animation (canvas, paused off-screen, static under
  reduced motion), native cross-document view transitions, a CSS scroll-driven reading-progress bar.
- **One-page résumé** at `/resume/`, built from the same data and laid out for A4 printing.
- Images optimised to AVIF/WebP at build time; no trackers, no cookies.

## Edit

Everything personal is in `src/data/site.ts`; projects are in `src/data/projects.ts` (the `order` field sets their
order). Case-study pages are `src/pages/work/*.astro`.

```bash
npm install
npm run dev      # http://localhost:4321/Portfolio/
npm run build    # dist/
```

Deployed by `.github/workflows/deploy.yml` on every push to `main` (Settings → Pages → Source: GitHub Actions).
