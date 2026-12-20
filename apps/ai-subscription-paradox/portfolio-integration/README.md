# Portfolio Integration Guide — The AI Subscription Paradox

This package contains everything needed to link **The AI Subscription Paradox** cleanly from the main portfolio without editing core case-study code.

## 1. Deployment Structure & Relative Asset Safety

- **Source project:** `ai-subscription-paradox/`
- **Production static build:** `case-studies/ai-subscription-paradox/`
- The Vite configuration uses `base: './'`, so JS chunks, CSS, SVG/PNG previews, downloadable CSV template, and static executive brief PDF resolve correctly from the nested `/case-studies/ai-subscription-paradox/` route without hardcoded localhost URLs.
- The **Back to portfolio** links inside Header & Footer target `../../index.html`.

## 2. Recommended Portfolio Card Copy

- **Title:** `The AI Subscription Paradox`
- **Category:** `Growth Strategy · Monetization · Consumer Research`
- **Status:** `Secondary research conducted; primary validation pending.`
- **Short description:** `An independent growth case study exploring student AI adoption, willingness to pay, proposed monetization experiments and illustrative revenue modelling.`
- **Skills demonstrated:** `Growth Research`, `Consumer Segmentation`, `Experiment Design`, `Monetization Strategy`, `Business Modelling`, `Data Storytelling`
- **Link URL:** `./case-studies/ai-subscription-paradox/index.html`
- **Thumbnail assets:** `project-thumbnail.png` (`800×500`) or `project-thumbnail.svg` (see `portfolio-card.json` for JSON import).

## 3. Pre-Launch Checklist Once Live Domain Is Confirmed

1. Update `<link rel="canonical" href="https://YOUR_DOMAIN/case-studies/ai-subscription-paradox/" />` in `ai-subscription-paradox/index.html`.
2. Update `og:image`, `twitter:image`, and `og:url` in `ai-subscription-paradox/index.html` to absolute production URLs (`https://YOUR_DOMAIN/case-studies/ai-subscription-paradox/og-preview.png`).
3. Re-run `npm --prefix ai-subscription-paradox run test:math && npm --prefix ai-subscription-paradox run build:portfolio` so updated metadata syncs into `case-studies/ai-subscription-paradox/`.
4. As Nagpur fieldwork (`n = 100` surveys, `8–10` interviews) completes, import anonymized CSV/JSON data into Section 02 and update Section 06 reflections accordingly.
