# Portfolio — status

Last checkpoint: commit `16da370` (8 Dec 2026). Nothing pushed; no GitHub remote yet.

Stack: Astro 7.4 (static), hand-written CSS, TypeScript, no UI framework.
Run: `npm install` → `npm run dev` (http://localhost:4321) → `npm run build` (output in `dist/`).

---

## Done

**Foundation**
- `package.json`, `astro.config.mjs` (site/base via `SITE_URL` / `BASE_PATH` env, sitemap, prefetch), `tsconfig.json`, `.gitignore`
- `src/styles/global.css`: design tokens (dark + light, OS preference + manual toggle), fluid type scale, layout, buttons/chips, reveal-on-scroll, native cross-document view transitions, reduced-motion handling
- `src/data/site.ts`: all personal content (bio, roles, principles, field log, timeline, credentials, skills)
- `src/data/projects.ts`: the 4 projects (AgentGate, GreenWave, EZBI, FedGuard). Order is the `order` field. Every number is taken from the project repos.
- `src/data/url.ts`: base-path helper for internal links

**Layout and global UI**
- `src/layouts/Base.astro`: meta, Open Graph/Twitter, JSON-LD Person, flash-free theme init, skip link, toast
- `src/components/Nav.astro` (sticky, active-section dot; on mobile the command menu is the menu)
- `src/components/Footer.astro`
- `src/components/CommandPalette.astro`: Ctrl/⌘+K or `/`, keyboard navigation, combobox roles
- `src/components/Icon.astro`: inline SVG icons
- `src/scripts/global.ts` (reveal, copy email, card spotlight, theme toggle, nav state), `src/scripts/tips.ts` (chart tooltips)

**Home page** (`src/pages/index.astro`)
- `Hero.astro` + `src/scripts/gate.ts`: the "policy gate" canvas. It pauses off-screen and shows a static frame under reduced motion.
- `ProofBand.astro`: 4 headline numbers, each linking to its case study
- Work section: `WorkCard.astro` with `case/Transcript.astro` (AgentGate), `Shot.astro` (GreenWave screenshot), `charts/HBar.astro` (EZBI), `charts/Weights.astro` (FedGuard)
- `Principles.astro` (#approach), `BugLog.astro` (#log), `About.astro` (#about, timeline, credentials, stack), `Contact.astro` (#contact)
- Charts: `charts/HBar.astro`, `charts/Weights.astro`, `charts/Tradeoff.astro` (built but not used on the home page yet), `charts/viz.css`. Chart colours were checked with the dataviz palette validator: dark `#66a020`/`#6b7080` on `#121418`, light `#4a7a12`/`#868a92` on `#ffffff`.

**Assets**: `src/assets/work/*.png` (GreenWave, AgentGate, EZBI screenshots), `public/media/greenwave-demo.gif`, `public/favicon.svg`, `public/robots.txt`

**Verified**
- `npm run build` passes (1 page, images optimised to AVIF/WebP).
- Screenshots of the home page were taken (dark desktop, light desktop, dark mobile). No horizontal overflow (scrollWidth = viewport). **The screenshots have not been reviewed yet.** They are in the session scratchpad, which may be cleared, so retake them if needed.

## Known broken right now
- Links to `/work/<slug>/` (cards, proof band, palette, principles, stack chips) return **404**: those pages don't exist yet.
- Links to `/resume/` (nav, hero, footer, contact, palette) return **404**.
- `public/og.png` is referenced in `Base.astro` but **missing** (social previews will be blank).
- `principles` in `site.ts` link to anchors that must exist on the case-study pages: `work/ezbi/#threat-model`, `work/agentgate/#results`, `work/agentgate/#limits`, `work/ezbi/#ci`.

## To do, in order
1. **Review the home-page screenshots** (desktop + mobile, both themes) and fix any layout issues.
2. **Case-study pages**
   - `src/layouts/CaseStudy.astro`: header (title with `view-transition-name: title-<slug>`, kicker, tagline, facts, links, team/year/status), sticky table of contents, reading progress bar, prev/next project
   - `src/pages/work/[slug].astro`: `getStaticPaths()` over `projects`, renders the matching component below
   - `src/components/case/Pipeline.astro`: architecture-flow diagram (responsive boxes + arrows)
   - `src/components/case/Callout.astro`: "What didn't work" / note blocks
   - `src/case-studies/AgentGate.astro`, `GreenWave.astro`, `EZBI.astro`, `FedGuard.astro`. Sections: problem, what I built, how it works, results (charts + tables), what didn't work, next steps.
     - AgentGate: use `case/Transcript.astro` (full), `HBar` for vs-Cisco/mcpwall, `agentgate-splunk.png`. Must contain `id="results"` and `id="limits"`.
     - GreenWave: `charts/Tradeoff.astro`, `greenwave-time-distance.png`, `greenwave-attack.png`, `/media/greenwave-demo.gif`
     - EZBI: escape-suite table, `HBar`, `ezbi-viewer.png`, `ezbi-download.png`. Must contain `id="threat-model"` and `id="ci"`.
     - FedGuard: `charts/Weights.astro` (full), HRR stat tiles, the data-cleaning story (95.5% duplicates). Credit the team of five by name.
3. **`src/pages/resume.astro`**: one-page, print-optimised résumé from the same data, with a "Print / Save as PDF" button
4. **`src/pages/404.astro`**: on-brand ("this page was destroyed with its sandbox")
5. **`public/og.png`** (1200×630): render a card and screenshot it with Playwright
6. **QA**: build, screenshot every page, check for 404s, keyboard-only pass (palette, tooltips, cards), reduced-motion pass, Lighthouse
7. **Deploy**: `.github/workflows/deploy.yml` (GitHub Pages via `withastro/action`). Decide the repo name: `mayanksharma7804.github.io` (site at the root, `BASE_PATH=/`) or `portfolio` (`BASE_PATH=/portfolio`). Mayank creates the repo; then push.

## Facts to confirm with Mayank before publishing
- B.Tech start year: shown as "2023 – 27" in `site.ts` (`timeline`). Only "graduating 2027" is known.
- NullClass internship: year "2025" and the description ("reconnaissance, enumeration and web-content discovery labs") were inferred from the old Cyber-Security repo.
- Public email: `mayanksh784@gmail.com` (from his GitHub profile README).
- Off-screen line: "Hybrid athlete. Youth Officer at Pawzz Foundation…"
- Project order: AgentGate → GreenWave → EZBI → FedGuard (change `order` in `projects.ts`).
- Certification names come from the certificate PDFs, not "Certified Ethical Hacker" (that reads as EC-Council's CEH).

## Update — 9 Dec 2026 (checkpoint 2)
- GitHub repo: https://github.com/mayanksharma7804/Portfolio.git (empty, nothing pushed yet). Site will be a project site → set `BASE_PATH=/Portfolio` (astro.config.mjs default still `/`, robots.txt sitemap URL still root — both to update).
- Home screenshots reviewed and fixed: gate pre-simulates 10 s and draws a frame even off-screen; hero title on 2 lines; mobile status pill/roles; proof-band spacing; FedGuard fair-share label moved to the legend; EZBI card got probe chips.
- Still to verify: GreenWave screenshot looked blank in full-page captures (lazy image, no scroll) — make `shots.py` scroll the page before capturing.
- Decision change: case studies will be **one page file per project** (`src/pages/work/agentgate.astro`, `greenwave.astro`, `ezbi.astro`, `fedguard.astro`) using `src/layouts/CaseStudy.astro`, instead of `[slug].astro`.
- **Done:** `src/layouts/CaseStudy.astro` (header with facts + links, sticky TOC with active state, CSS scroll progress bar, prev/next, global `.prose` styles incl. `table.data`, `.block`, `.lead`). Not used by any page yet.

## Next step, exactly
Create `src/components/case/Pipeline.astro` and `src/components/case/Callout.astro`, then `src/pages/work/agentgate.astro` (with `<CaseStudy project={bySlug("agentgate")} toc=[...]>`, sections `problem`, `design`, `results`, `limits`, `next`). Build, screenshot, then the other three the same way.
