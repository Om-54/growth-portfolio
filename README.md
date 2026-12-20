# The Growth Lab — Omprakash Rahangdale

A standalone personal growth portfolio designed as an interactive experimentation laboratory. Built separately from any prior social media portfolio, with zero fabricated metrics, explicit epistemic boundaries, and two integrated interactive case studies.

- **Live Portfolio:** https://om-54.github.io/growth-portfolio/
- **Case Study 01 — The AI Subscription Paradox:** https://om-54.github.io/growth-portfolio/case-studies/ai-subscription-paradox/
- **Case Study 02 — LinkedIn: A User Growth Case Study:** https://om-54.github.io/growth-portfolio/case-studies/linkedin-user-growth/
- **Downloadable Animation Pack (MIT, 28 SVGs):** `/assets/growth-lab-animation-pack.zip`

## Architecture & Highlights
- **Stack:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Motion (`LazyMotion` + `domAnimation`), Lucide Icons, and custom SVG/CSS visualizations.
- **Interactive Modules:**
  - Hero Growth Loop Specimen Bench with desktop-only coordinate highlight, **Pip** Desk-Lab Assistant (`6` poses + 3-click Easter Egg), and clickable Growth Rocket note.
  - **Recruiter Mode** (`localStorage` persisted): pauses ambient motion and surfaces a 60-second Fast-Track Brief with direct Resume PDF and one-click Copy Email.
  - 6-stage keyboard-accessible **Growth Mindset Lab** (`Discover → Iterate`).
  - 8-card **Growth Toolkit Bento Grid** with 8 distinct content-matched micro-widgets (including a live mini A/B switcher).
  - Dark Forest **Growth Playground** (`1-Cycle` vs `2-Cycle Loop`, 5 funnel sliders, 3 presets, dynamic `+5 pp` bottleneck sensitivity diagnostic, Pip celebration reaction, and Goodhart's Law note).
  - Filterable **Applied Experience, Builds & Verified Credentials** timeline with focus-trapped Certificate Lightbox.
  - Native **LinkedIn Case Study** with 60-second executive summary, interactive cobalt 5-node network effect graph, AARRR switcher, and Control vs. Goal-Based Onboarding prototype.
  - Nested **AI Subscription Paradox** build integrated via `VITE_BASE_PATH=./ VITE_PORTFOLIO_URL=../../` with cross-case navigation and Performance/A11y optimizations.

## Documentation & Licensing
- [`MOTION_DESIGN.md`](./MOTION_DESIGN.md) — Reference synthesis, motion choreography, Pip character spec, Easter eggs, and shipped pack reconciliation.
- [`ASSET_LICENSES.md`](./ASSET_LICENSES.md) — Full dependency, font, original SVG pack, and rejected-library license audit.

## Local Development & Verification

```bash
npm ci
npm --prefix apps/ai-subscription-paradox ci
npm run typecheck
npm run test:math
npm --prefix apps/ai-subscription-paradox run test:math
npm run build:all
npm run preview
```

## Deployment
Pushes to `main` trigger [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml), building Case Study 01, the root Vite portfolio, and HTTP-200 static route entrypoints for GitHub Pages.
