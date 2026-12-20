# ASSET_LICENSES.md — Asset, Icon, Font & Dependency License Verification

**Audit Date:** 2026-12-20  
**Scope:** **The Growth Lab** (`growth-portfolio`), embedded **Case Study 01** (`apps/ai-subscription-paradox`), **Case Study 02** (`LinkedInCaseStudyPage.tsx`), and the planned downloadable **`growth-lab-animation-pack.zip`**.  
**Owner:** Agent 01 — Creative Director & Motion Researcher

> **Summary:** 100% of custom illustrations, character poses (**"Pip"**), toolkit micro-animations, editorial stickers, and CSS keyframes bundled inside the downloadable Growth Lab Animation Pack are **original handcrafted works under the MIT License**. No unDraw, Storyset, Open Doodles, Open Peeps, or LottieFiles third-party assets are included in the site or the ZIP pack.

---

## 1. Software, Fonts & Original Asset License Matrix

Versions below are verified directly against `package.json` and installed `node_modules/*/package.json` inside this repository as of 2026-12-20.

| Asset / Package | Role / Location | Declared / Installed Version | License | Attribution Required? | Redistributable in Animation Pack ZIP? | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Original Growth Lab Vector Art, "Pip" Character (9 poses), 34-SVG Custom Animation Pack, Flow Diagrams, Stickers & CSS Keyframes** | Handcrafted SVGs & CSS across root portfolio, `PipCharacter.tsx`, and `public/assets/growth-lab-animation-pack.zip` | `2.0.0` (Signature Edition) | **MIT License** | Retain `LICENSE.md` copyright notice on redistribution | **YES (100% original & owned)** | Copyright © 2026 Omprakash Rahangdale / The Growth Lab. Authored in uniform `1.75–2px #20231F` ink. |
| **Case Study 01 Bespoke Illustrations** (`EditorialCharacters.tsx`, `HeroDeskCanvas.tsx`, `StickerSystem.tsx`, `favicon.svg`, `og-preview.svg`) | Handcrafted React/SVG studio illustrations for *The AI Subscription Paradox* & portfolio meta assets | Original | **MIT License** | Retain copyright notice if reused standalone | **Optional** (exclude personal brand OG cards; keep reusable vector marks only) | Uniform `1.8px #20231F` stroke system. |
| **`lucide-react`** | Standard UI icons (arrows, mail, menu, chevrons, lock/checkmarks) across root & Case Study 01 | `^0.511.0` / installed `0.511.0` | **ISC License** *(contains Feather Icons heritage under MIT)* | No visible badge required; keep license file in source/dependency notices | **NO** (application UI dependency only) | Do not copy Lucide SVGs into `growth-lab-animation-pack.zip` to avoid mixing license types. |
| **`motion`** *(successor to `framer-motion`)* | Declarative React animations (`LazyMotion`, `AnimatePresence`, `layoutId`) | Root: `^12.16.0` / `12.43.0` · Case Study 01: `^15.0.3` / `15.0.3` | **MIT License** | No visible badge required; retain standard dependency license | **NO** (npm runtime package) | Loaded with `LazyMotion` + async `domMax` (`src/utils/motionFeatures.ts`) to support `layoutId` spring transitions. |
| **`react` & `react-dom`** | UI rendering framework (root & Case Study 01) | `^19.1.0` / installed `19.3.1` | **MIT License** | No visible badge required | **NO** (npm runtime package) | Standard web framework dependency. |
| **`tailwindcss` & `@tailwindcss/vite`** | Utility-first CSS styling & Vite plugin | `^4.1.7` / installed `4.3.5` | **MIT License** | No visible badge required | **NO** (build tooling) | Generates static CSS bundle. |
| **`vite`** | Build tool & dev server | `^6.3.5` / installed `6.4.6` | **MIT License** | No visible badge required | **NO** (build tooling) | Static site bundler. |
| **`recharts`** | Interactive charts in *Case Study 01* (`apps/ai-subscription-paradox` only) | `^2.15.3` / installed `2.15.4` | **MIT License** | No visible badge required | **NO** (npm runtime package) | Not loaded on root portfolio or Case Study 02. |
| **`typescript`** *(devDependency)* | Static type-checking | `^5.8.3` / installed `5.9.3` | **Apache-2.0 License** | No visible badge required | **NO** (dev tooling) | Listed for full software audit completeness. |
| **`@vitejs/plugin-react`, `@types/react`, `@types/react-dom`** *(devDependencies)* | React Vite transform & TS definitions | `^4.4.1`, `^19.1.5` | **MIT License** | No visible badge required | **NO** (dev tooling) | Build/type tooling only. |
| **Google Fonts: `Instrument Serif`** | Display editorial serif (`--font-serif`) | Google Fonts CDN | **SIL Open Font License 1.1 (OFL-1.1)** | No visible badge required; keep OFL text if font files are ever self-hosted | **NO** (link only — do not bundle `.woff2` binaries in ZIP) | Loaded non-blocking via Google Fonts stylesheet in `index.html`. |
| **Google Fonts: `Plus Jakarta Sans`** | Primary body/UI grotesque (`--font-sans`) | Google Fonts CDN | **SIL Open Font License 1.1 (OFL-1.1)** | Same as above | **NO** (link only) | Loaded non-blocking via Google Fonts stylesheet. |
| **Google Fonts: `JetBrains Mono`** | Data/tabular monospace (`--font-mono`) | Google Fonts CDN | **SIL Open Font License 1.1 (OFL-1.1)** | Same as above | **NO** (link only) | Loaded non-blocking via Google Fonts stylesheet. |

---

## 2. Personal Media & Third-Party Proof Artifacts (Strictly Excluded from ZIP)

The files below live in `public/assets/` solely to verify Omprakash Rahangdale's identity and credentials on the portfolio website. They are **not** covered by the MIT License and must **never** be bundled into `growth-lab-animation-pack.zip`.

| File(s) | Ownership / Rights | Redistribution Status |
| :--- | :--- | :--- |
| `public/assets/omprakash-portrait.jpg`, `.webp` · `omprakash-logo-avatar.jpg` · `omprakash-avatar-sm.webp` | © Omprakash Rahangdale (All Rights Reserved) | **Excluded** — Personal likeness & identity assets. |
| `public/assets/Omprakash_Rahangdale_Resume.pdf` | © Omprakash Rahangdale (All Rights Reserved) | **Excluded** — Resume document for hiring review only. |
| `public/assets/certificates/hubspot-certificate.png` & `thumb-*` | HubSpot Academy (issued credential) | **Excluded** — Displayed solely as proof of certification. |
| `public/assets/certificates/udemy-certificate.jpg` & `thumb-*` | Udemy (issued credential) | **Excluded** — Displayed solely as proof of completion. |
| `public/assets/certificates/lemon-experience-certificate.jpg`, `lemon-appreciation-letter.jpg` & `thumb-*` | Lemon Ideas Innovations Pvt. Ltd. | **Excluded** — Official employer/event verification documents. |
| `public/assets/lemon-ideas/lemon-ideas-logo.png`, `-sm.webp` | Lemon Ideas Innovations Pvt. Ltd. | **Excluded** — Third-party corporate trademark/logo. |

---

## 3. Explicitly Rejected / Excluded Third-Party Illustration Libraries

The following popular free illustration libraries were evaluated during creative direction and **deliberately excluded** from both the codebase and the downloadable **Growth Lab Animation Pack ZIP**:

| Rejected Library | License Type | Why Excluded from Codebase & ZIP Pack |
| :--- | :--- | :--- |
| **unDraw** (Katerina Limpitsouni) | Custom unDraw License | **Strict redistribution prohibition.** unDraw's license explicitly forbids compiling assets *"to replicate a similar or competing service, in any form or distribute the assets in packs or otherwise"*—even inside a free downloadable ZIP kit. Also clashes visually with our warm cream + `1.8px` charcoal drafting aesthetic. |
| **Storyset** (Freepik Company — Free Tier) | Freepik Free License | **Mandatory visible attribution + strict no-pack clause.** Free-tier use legally requires visible attribution links back to Storyset/Freepik (removing credit requires a paid subscription), and raw/modified vectors **cannot** be bundled into standalone downloadable asset packs or extractable sticker kits. |
| **Open Doodles** (Pablo Stanley) | CC0 1.0 Universal | **Community guidelines + brand cohesion.** Although CC0 legally permits public-domain reuse, the creator explicitly discourages repackaging the set as a standalone competing illustration pack. Hand-drawn doodle silhouettes also dilute The Growth Lab's bespoke architectural drafting-desk tone. |
| **Open Peeps** (Pablo Stanley) | CC0 1.0 Universal | **Community guidelines + brand cohesion.** Same standalone-pack norm as Open Doodles; comic character torsos also conflict with the minimal optical-instrument aesthetic established by **Pip**. |
| **LottieFiles Community / `lottie-web`** | Mixed per-upload licenses (custom / CC-BY) | **License heterogeneity + bundle bloat.** Individual community JSON animations carry inconsistent attribution rules, and shipping `lottie-web` adds unnecessary runtime weight when pure inline SVG + CSS/Motion delivers crisper `1.8px` ink control at a fraction of the bytes. |

---

## 4. Downloadable Animation Pack ZIP — Shipped Contents (`public/assets/growth-lab-animation-pack.zip`)

Verified archive (`v2.0 — Signature Edition`, **`24.5 KiB`**, **36 files**: `34` original MIT SVGs + `README.md` + `LICENSE.md`):

**Included (Allowlist):**
- [x] `characters/pip-*.svg` (**9** poses: `welcome`, `observing`, `thinking`, `researching`, `pointing`, `experimenting`, `aha`, `celebrating`, `signoff`)
- [x] `animations/*.svg` (**12** SVGs: growth arrow, bar chart, line graph, rocket, retention loop, conversion funnel, orbiting data points, checkmark, data particles, `drafting-rail-pulse`, `funnel-cascade-flow`, `network-signal-edge`)
- [x] `icons/*.svg` (**6** SVGs: experiment flask, analytics magnifier, floating lightbulb, user acquisition, target, cursor indicator)
- [x] `illustrations/*.svg` (**3** SVGs: research desk scene, network effect map, A/B experiment bench)
- [x] `stickers/*.svg` (**4** SVGs: floating sticky note, idea bubble, hypothesis stamp, margin check badge)
- [x] `LICENSE.md` (MIT License) & `README.md` (usage & accessibility guide)

**Strictly Excluded (Denylist — Verified Zero Hits):**
- [x] Any `lucide-react` SVG icons
- [x] Any Google Fonts `.woff2` / `.ttf` files
- [x] Any personal photos, resume PDF, certificate scans, or third-party logos (`Lemon Ideas`, `HubSpot`, `Udemy`)
- [x] Any unDraw, Storyset, Open Doodles, Open Peeps, or LottieFiles assets

---

## 5. Standard MIT Notice for `LICENSE-MIT.txt` Inside the ZIP

```text
MIT License

Copyright (c) 2026 Omprakash Rahangdale — The Growth Lab

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated SVG/CSS animation asset files (the "Asset Pack"),
to deal in the Asset Pack without restriction, including without limitation the
rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Asset Pack, and to permit persons to whom the Asset Pack is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Asset Pack.

THE ASSET PACK IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE ASSET PACK OR THE USE OR OTHER DEALINGS IN THE
ASSET PACK.
```

---

## Shipped Archive Verification (v2.0 — Signature Edition)

- **Downloadable Archive Path:** `public/assets/growth-lab-animation-pack.zip` (`25,120 bytes` / `24.5 KiB`, `Content-Type: application/zip`).
- **Contents:** `36` files total — `README.md`, `LICENSE.md` (MIT), and `34` original CSS-animated SVGs across `animations/` (12), `stickers/` (4), `icons/` (6), `illustrations/` (3), and `characters/` (9 Pip poses: `welcome`, `observing`, `thinking`, `researching`, `pointing`, `experimenting`, `aha`, `celebrating`, `signoff`). Zero external URLs, zero `<script>` tags, zero restricted third-party assets.
- **Note on Source Images:** Unoptimized original photos/logo (`omprakash-logo-avatar.jpg`, `omprakash-portrait.jpg`, `lemon-ideas-logo.png`) are stored under `scripts/source-images/` (outside `dist/`), while the live site serves optimized WebP assets (`omprakash-avatar-sm.webp`, `omprakash-portrait.webp`, `lemon-ideas-logo-sm.webp`, and `certificates/thumb-*.webp`). Full-resolution certificate scans remain in `public/assets/certificates/` for the inspection lightbox.
