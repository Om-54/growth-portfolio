# The AI Subscription Paradox

[![Interactive Case Study Thumbnail](./portfolio-integration/project-thumbnail.png)](https://om-54.github.io/ai-subscription-paradox/)

**Exploring AI adoption, student willingness to pay and sustainable monetization strategies.**

- **Live Case Study:** [https://om-54.github.io/ai-subscription-paradox/](https://om-54.github.io/ai-subscription-paradox/)
- **Author:** [Omprakash Rahangdale](https://om-54.github.io/)
- **Project Category:** Independent Growth Strategy & Monetization Case Study
- **Research Status:** Secondary Research Conducted · Primary Validation Pending (`n = 0` local primary survey responses imported yet)

---

## Research Objective

Generative AI usage among Indian university students grew from **44% (2023) to 84% (2025)** (`+40` percentage points, Chegg Global Student Survey via Stanford AI Index 2026 `[R1]`), yet whether frequent free usage translates into self-funded subscription conversion remains empirically open. This case study synthesizes published secondary data, audits Indian pricing tiers, maps student conversion friction, designs testable product experiments, and models contribution-margin trade-offs.

---

## Six-Section Case Study Scope

1. **01 — The Paradox:** Full-width Study Desk hero integrating the `44% → 84%` `[R1]` trend against unknown paid conversion, followed by a 30-second executive brief.
2. **02 — Market & User Insights:** FICCI/EY frequency distribution (`[R3]`, `[R4]`), separated global (`[R2]`), Maharashtra (`[R6]`), and Spanish (`[R5]`) benchmarks, India pricing snapshot (`[R9]–[R13]`), interactive five-persona explorer, local CSV/JSON research importer, and Van Westendorp Price Sensitivity Meter drawer.
3. **03 — Growth Opportunities:** Conceptual discovery-to-payment journey (without invented funnel rates) and three expandable friction hypotheses (Affordability, Perceived Value, Exam-Cycle Timing).
4. **04 — Growth Experiments:** Interactive product concepts for **EXP-01 AI Exam Pass**, **EXP-02 Student Flex Plan**, and **EXP-03 AI Value Receipt**, plus a sortable 7-experiment ICE drawer explaining general-funnel vs. student-specific prioritization.
5. **05 — Revenue Simulator:** High-contrast financial model separating **revenue parity (`4.01%`)** from **contribution-margin parity (`4.62%`)** after inference compute, processing fees, churn, and CAC across Conservative, Base, and Optimistic presets.
6. **06 — Recommendations & Research:** Conditional launch decision (*"If I were leading this growth initiative…"*), clear *"My contribution"* attribution, Validate → Experiment → Evaluate roadmap, searchable 20-source Reference Library, and downloadable Markdown / one-page PDF executive brief.

---

## Growth Skills Demonstrated

`Growth Research` · `Consumer Segmentation` · `Product Strategy` · `Experiment Design` · `Monetization Strategy` · `Business Modelling` · `Data Storytelling`

---

## Technology Stack

- React 19 + TypeScript 5.8 + Vite 6
- Tailwind CSS v4 (`Plus Jakarta Sans`, `Instrument Serif`, `JetBrains Mono`)
- Motion for React (with `prefers-reduced-motion` compliance)
- Lazy-loaded Recharts (`PrimaryResearchCharts`, `VanWestendorpChart`)
- Python 3 + Pillow asset generator (`scripts/generate_assets.py`) for `og-preview.png`, `project-thumbnail.png`, and `ai-subscription-paradox-brief.pdf`

---

## Local Development, Verification & Asset Generation

```bash
npm ci
npm run dev           # Start local dev server
npm run typecheck     # Strict TypeScript check
npm run test:math     # Financial model unit assertions
npm run build         # Standalone GitHub Pages bundle (base: /ai-subscription-paradox/)
npm run generate:assets  # Regenerate PNG previews & 1-page A4 executive PDF
```

---

## GitHub Pages Deployment

Pushes to `main` automatically run `.github/workflows/deploy.yml`, which executes `npm ci`, `npm run typecheck`, `npm run test:math`, and `npm run build` before deploying `dist/` to GitHub Pages at `https://om-54.github.io/ai-subscription-paradox/`.

---

## Research Integrity, Limitations & AI Assistance

- **No fabricated data:** Primary Nagpur fieldwork (`n = 100` surveys, `8–10` interviews targeted) has zero imported responses (`n = 0`). Proposed experiments are unexecuted prototypes, and simulator outputs use hypothetical assumptions.
- **No corporate affiliation:** Independent academic/portfolio research with no endorsement from OpenAI, Google, Anthropic, or Perplexity and zero access to internal company telemetry.
- **Partially verified items:** Academic sources `[R5]` and `[R8]` remain transparently marked `Partially Verified` pending full-text review.
- **AI disclosure:** LLMs assisted with drafting, synthesis structure, React/TypeScript UI implementation, and iterative QA under direct human strategy and factual review.

---

## Attaching to Main Portfolio

See [`PORTFOLIO_INTEGRATION.md`](./PORTFOLIO_INTEGRATION.md) and [`portfolio-integration/portfolio-card.json`](./portfolio-integration/portfolio-card.json) for ready-to-paste card metadata, thumbnail paths, and HTML/React snippets linking to `https://om-54.github.io/ai-subscription-paradox/`.
