# MOTION_DESIGN.md — The Growth Lab Interactive Motion Specification

**Owner:** Agent 01 — Creative Director & Motion Researcher  
**Target Repository:** `growth-portfolio` (**The Growth Lab** — Omprakash Rahangdale)  
**Status:** Shipped **v2.0 — Signature Edition** (aligned with live `src/`, `PipCharacter.tsx` 9-state inline SVGs, and `34`-SVG MIT Animation Pack)  
**Design Tokens Baseline:** `src/index.css` & `src/components/MotionPrimitives.tsx`

---

## 1. Creative North Star & Physics Tokens

**Archetype:** *Drafting-table precision meets editorial warmth.*  
The Growth Lab behaves like an architect's product-teardown desk—warm cream coordinate paper (`#F5F2E9` / `#FAF8F2`), charcoal ink (`#20231F`), forest instrument green (`#173F35`), lime active indicators (`#D7ED91`), cobalt analysis blue (`#1D56B8`), terracotta friction flags (`#C85A32` / `#9E3E26`), brass/amber annotations (`#F5D66E` / `#4A3500`), mint (`#DCECE2`), lavender (`#DCD5F3`), and coral (`#F1A58C`).

**Motion Golden Rule:** Every animation must clarify a *causal relationship*, confirm a *user state change*, or reward *genuine exploration*. Zero ambient visual noise, zero scroll-jacking, zero splash screens, zero rubbery mascot bounce.

### Shared Physics & Timing Tokens

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `EDITORIAL_EASE` | `[0.22, 1, 0.36, 1]` | Panel swaps, drawers, card settles, route fades. |
| `RAIL_EASE` | `[0.33, 1, 0.68, 1]` | SVG signal beads, drafting-rail pulses, network edge flow. |
| `TACTILE_SPRING` | `{ stiffness: 420, damping: 32, mass: 0.7 }` | Shared-element `layoutId` pills, A/B switches, Pip pose snaps. |
| `DIAL_SPRING` | `{ stiffness: 280, damping: 28, mass: 0.8 }` | Simulator dual bars, funnel band `scaleY`, Vernier tick ruler. |
| `DELTA_POP_SPRING` | `{ stiffness: 460, damping: 22, mass: 0.6 }` | Playground signed baseline delta badges. |
| `MICRO_MS` / `TRANSITION_MS` / `CHOREO_MS` | `160ms` / `240ms` / `280–420ms` | Hovers, filter swaps, View Transition morphs & SVG arc pulses. |

### Engineering Guardrails (v2.0 Shipped)
- **GPU-only hot path:** Animate `transform` (`translate3d`, `scale`, `scaleX`, `scaleY`), `opacity`, `offset-distance`, and SVG `stroke-dashoffset`. All Playground dual bars, Vernier ruler, funnel schematic, and ReadingProgressBar use GPU transforms.
- **LazyMotion + `domMax`:** Both root and CS01 wrap in `<LazyMotion features={loadMotionFeatures} strict>` + `<MotionConfig reducedMotion="user">` so `layoutId` sliding pills work natively while `m.*` keeps code strict and modular.
- **Inline-pausable Pip (9 States):** `PipCharacter.tsx` renders an inline React SVG robot assistant (`welcome`, `observing`, `thinking`, `researching`, `pointing`, `experimenting`, `aha`, `celebrating`, `signoff`) so `[data-in-view="false"]` and `html[data-recruiter-mode="true"]` immediately freeze eye blinks, antenna pulses, loupe sweeps, and flask bubbles.
- **LCP safety:** Hero `<h1>` on all 3 routes paints synchronously at `opacity: 1`; `scripts/postbuild-pages.mjs` injects route-scoped `<link rel="modulepreload">` chunks and a pre-rendered static LinkedIn shell; CS01 lazy-loads Recharts sections behind `Suspense` with fixed `min-h` placeholders.
- **Pointer & motion guards:** Magnetic shifts, 3-plane hero parallax, and radial spotlight are guarded behind `(hover: hover) and (pointer: fine)` and `!reducedMotion && !recruiterMode`.

---

## 2. Synthesized Inspiration Principles (Original Adaptation — Never Copied)

| Reference | Principle Extracted | How The Growth Lab Applies It |
| :--- | :--- | :--- |
| **Awwwards / Godly / SiteInspire / Lapa Ninja** | Asymmetric editorial pacing with one unmistakable signature moment per band. | Each section owns a single hero interaction (System Bench, 6-Stage Stepper, 8 bespoke Bento diagrams, Dark Forest Playground) framed by calm typography. |
| **Linear** | Sub-200ms precision, hairline active tracks, keyboard-first transitions. | `layoutId` pill indicators, crisp arrow-key tab rails (`Home`/`End`/`←`/`→`), zero bouncy overshoot. |
| **Stripe** | Diagrams that explain systems by drawing causality on demand. | SVG loop arcs (`HeroLabBench`, LinkedIn Ecosystem Triangle & Growth Loop) trace directionally when a node is focused. |
| **Vercel** | Coordinate-grid rigor and tabular monospace telemetry. | Existing millimeter backdrop grid + `font-data` (`tabular-nums`) on all counters, calipers, and break-even readouts. |
| **Framer** | Interruptible springs and direct-manipulation micro-physics. | Sliders, `MagneticButton` (`±3px` clamped), and pill switches remain responsive mid-gesture. |
| **Growth.Design** | Stepwise behavioral framing ("friction vs. motivation" + aha beats). | Translated from comic panels into lab-specimen epistemic badges (`Verified`, `Secondary Research`, `Proposed Spec`, `Model`) and Pip's `aha` pose. |
| **Read.cv** | Calm recruiter scannability with direct proof verification. | Recruiter Mode toggle compresses delight and keeps Resume PDF, evidence links, and verified certificates one click away. |
| **Apple Product Storytelling** | Purposeful scroll-linked telemetry paired with sticky chapter anchors. | Sticky section spy navigation + reading progress bar (`scaleX`) + subtle experience timeline spine draw. |
| **Rauno Freiberg / Emil Kowalski / Josh Comeau** | Origin-aware popovers, tactile hover-fine guards, invisible craft, and subtle delight. | `CertificateLightbox` paper-sheet scale, spring email-copy checkmark, and calm Easter eggs that reward curiosity without clutter. |

---

## 3. Section-by-Section Motion Choreography

### 3.1 Home Page (`src/pages/HomePage.tsx`)

| Section / Component | Trigger | Exact Motion Choreography | Duration / Ease |
| :--- | :--- | :--- | :--- |
| **Header + Recruiter Mode** (`PortfolioHeader.tsx`) | Scroll, Click, Toggle | • Availability strip lime status dot: calm single subtle pulse on load (`opacity: 1 → 0.55 → 1`, paused on hover).<br>• Bar gains hairline shadow when `scrollY > 8`.<br>• Active nav anchor underline uses shared `layoutId="header-nav-rule"`.<br>• **Recruiter Mode Toggle** *(planned control in availability bar / utility row)*: flips immediately with `TACTILE_SPRING` thumb; when **ON**, halts ambient pulses, locks Pip still, collapses decorative Easter eggs, and reveals a quick-jump strip (`Resume PDF · 2 Flagship Studies · Verified Proof · Contact`).<br>• Mobile drawer reveals via `height: 0 → auto` + `opacity` (`overflow-hidden`). | `160ms` bar shadow · `220ms` drawer (`EDITORIAL_EASE`) · `TACTILE_SPRING` toggle |
| **Hero Lab Bench** (`HeroLabBench.tsx`) | Load, Pointer, Node Click | • Headline, subtitle, and CTAs paint at **`opacity: 1`** immediately (LCP protected).<br>• Eyebrow badge & Specimen 00 outer card settle softly (`y: 6 → 0`, no opacity hide on headline).<br>• Desktop radial lime spotlight (`--bench-x`, `--bench-y`) + 3 concept chips subtle parallax (`±4px`).<br>• Clicking any of the 4 nodes (`01 ACQUIRE`, `02 ACTIVATE`, `03 RETAIN`, `04 COMPOUND`) draws its active SVG connecting arcs via `stroke-dashoffset` with one directional pulse bead traveling `from → to`.<br>• Readout strip swaps smoothly via `AnimatePresence mode="wait"` (`y: 4 → 0`).<br>• Primary CTA uses `MagneticButton` (`±3px` clamped).<br>• **Pip (`welcome`)** perches cleanly at the top-right corner rim of Specimen 00. | `320ms` arc trace (`EDITORIAL_EASE`) · `160ms` readout swap · `160ms` magnetic follow |
| **Mindset Lab** (`GrowthMindsetLab.tsx`) | Tab Click / Arrow Keys / Chip Click | • 6-stage stepper rail (`01 Discover` → `06 Iterate`) slides active forest `#173F35` fill using `layoutId="mindset-active-tab"`.<br>• Inspector panel content transitions via `AnimatePresence mode="wait"` (`opacity: 0 → 1`, `y: 6 → 0`).<br>• Framework lens buttons apply spring press (`scale: 0.97 → 1`) + cobalt active fill.<br>• Epistemic status badge (`Secondary Research`, `Proposed Spec`, etc.) does one quiet settle (`scale: 0.96 → 1`).<br>• **Pip** updates pose inline in the card corner margin: `observing` (`01–02`) → `aha` (`03–04`) → `pointing` (`05–06`, aimed at `Inspect in...`). | `200ms` panel (`EDITORIAL_EASE`) · `TACTILE_SPRING` tab indicator |
| **Growth Toolkit Bento** (`GrowthToolkitBento.tsx`) | Hover / Focus / Expand | **8 DISTINCT content-matched micro-animations** (detailed in §3.2 below). Proof Artifact drawers expand/collapse with `AnimatePresence initial={false}` (`height: auto`, `opacity: 1`) and smooth `180°` chevron rotation. | `200ms` drawer (`EDITORIAL_EASE`) · `350–600ms` SVG micro-scenes |
| **Growth Playground** (`GrowthPlayground.tsx`) | Slider Drag, Preset Click, Drawer | • Dark Forest (`#173F35`) instrument grid stays static for legibility.<br>• Preset selector (`Leaky` / `Balanced` / `Strong` / `Custom`) moves a lime `layoutId="playground-preset"` pill.<br>• Sliders scale thumb `1 → 1.14` and shift lime → amber (`#F5D66E`) on hover/drag.<br>• **All 5 funnel bars** animate via GPU `transform: scaleX(...)` (`transform-origin: left`) rather than `width`.<br>• KPI readouts animate through `AnimatedNumber` (`240ms`, tabular-nums).<br>• Bottleneck sensitivity card briefly flashes a `1.5px` lime hairline outline once when the dominant lever changes.<br>• `Reset Baseline` icon rotates `-180deg` on click.<br>• **Pip (`aha`)** appears beside the sensitivity insight or when `Show the Math` opens. | `220ms` bar `scaleX` · `240ms` number tween · `TACTILE_SPRING` preset pill |
| **About** (`AboutSection.tsx`) | In-View / Hover | • Framed portrait Specimen Card lifts gently (`y: -2px`, `0.5° → 0°` desk settle) on desktop `hover-fine`; inner portrait photo zooms subtly (`scale: 1 → 1.02`, `overflow-hidden`).<br>• 3 Identity Cards (`01 Systems Thinking`, `02 Distribution Velocity`, `03 Methodological Honesty`) stagger lightly once (`45ms` apart, `y: 8 → 0`, safe fallback to `opacity: 1`). | `260ms` hover (`EDITORIAL_EASE`) · `45ms` stagger |
| **Experience, Builds & Credentials** (`ExperienceCredentials.tsx` + `CertificateLightbox.tsx`) | Filter, Scroll, Modal Open | • Filter tabs (`All Evidence`, `Applied Experience (2)`, `Builds & Hackathons (6)`, `Verified Credentials (4)`) share `layoutId="evidence-filter-pill"`.<br>• Filtered blocks transition via `AnimatePresence` (`opacity` + `y: 8 → 0`, never jarring jump).<br>• Vertical hairline timeline spine beside Experience cards draws progressively (`scaleY: 0 → 1`, `transform-origin: top`).<br>• Certificate cards lift `2px` on hover exposing `#173F35` border.<br>• `CertificateLightbox` opens as a calm paper sheet (`scale: 0.96 → 1`, backdrop fade `180ms`), closes smoothly on `Escape` or outside click. | `200ms` filter/lightbox · `TACTILE_SPRING` filter pill |
| **Case Studies** (`CaseStudiesSection.tsx`) | Hover / Click | • **Card 01 (`AI Subscription Paradox`)** preview SVG draws `44% → 84%` trendline (`stroke-dashoffset`) on hover/in-view and highlights `4.62% Margin Parity` in terracotta.<br>• **Card 02 (`LinkedIn: A User Growth Case Study`)** preview SVG traces its triangle connector edge and illuminates the `24–48h Activation` cobalt pill.<br>• **Card 03 (`Hiring Wallah`)** 3 stat pills (`36 days`, `75%+`, `3 apps`) shift border tint in a `35ms` ripple on hover.<br>• Both `MagneticButton` CTAs tag their title/badge with `view-transition-name` for Case Study opening morphs (§3.3). | `450ms` SVG preview draw · `180ms` hover tints |
| **Contact & Footer** (`ContactFooter.tsx`) | Copy Click, Hover | • Copy Email button cross-swaps `Copy` icon → lime/forest `Check` (`Copied!`) with a spring micro-pop (`scale: 0.8 → 1`) and existing `aria-live="polite"` screen-reader announcement.<br>• Contact card arrows nudge diagonally `translate(2px, -2px)`.<br>• `Top ↑` link nudges arrow `-2px`.<br>• **Pip (`signoff`)** rests beside the Epistemic Colophon; switches momentarily to **`celebrating`** (`1.4s`) when the visitor copies the email address! | `160ms` micro-nudges · `1.4s` celebration return to `signoff` |

### 3.2 Growth Toolkit Bento — 8 Distinct Content-Matched Animations

Every card inside `GrowthToolkitBento.tsx` (`TOOLKIT_BENTO`) carries its own bespoke `120×64` inline SVG micro-diagram (matching the 18-element Animation Pack, §5). Each plays once gently on hover/focus or card expand—never continuously spinning.

| Card | ID | Signature Animation | Mechanism & Growth Meaning |
| :--- | :--- | :--- | :--- |
| **01 Growth Strategy** | `growth-strategy` | **Loop Path Trace** | Closed compounding loop arc draws via `stroke-dashoffset` while 4 miniature nodes light sequentially (`A → A → R → C`) — illustrating compounding vs. linear funnels. |
| **02 User Research** | `user-research` | **Lens Sweep & Cohort Dots** | Hairline optical loupe glides smoothly along `x` across 5 provisional student persona dot clusters, shifting the active cluster stroke from muted gray to cobalt `#1D56B8`. |
| **03 Product Analytics** | `product-analytics` | **Metric Tree Branch Cascade** | Root North Star node illuminates forest green, then 3 orthogonal hairline branches draw downward (`scaleY` / `stroke-dashoffset`) into guardrail tick marks. |
| **04 Experiment Design** | `experiment-design` | **A/B Split Gate Flip** | Miniature `50/50` traffic splitter beam pivots cleanly from Control (charcoal) to Variant (cobalt), raising a tiny amber hypothesis flag. |
| **05 Content & Distribution** | `content-strategy` | **Hook-to-CTA Retention Scrubber** | Horizontal miniature playhead sweeps smoothly across 3 storyboard beats (`IG` · `YT` · `LI`), lifting each pill `y: -2px` like pacing through a retention curve. |
| **06 Product Prototyping** | `product-thinking` | **Wireframe-to-UI Layer Snap** | Dashed blueprint rectangles slide `3px` inward and snap solid onto crisp cream card geometry with a tight registration crosshair (`+`) fade. |
| **07 Market & Pricing Audits** | `market-research` | **Price Ladder Caliper** | Calibrated horizontal caliper slides from `₹399` down to `₹199`, revealing a subtle amber margin-compression band between the two ticks. |
| **08 Epistemic Data Discipline** | `data-interpretation` | **4-Bucket Evidence Stamp Filter** | Four miniature ledger chips (`Verified`, `Research`, `Proposed`, `Model`) settle onto parallel horizontal rule lines with a restrained mechanical stamp press (`scaleY: 0.94 → 1`). |

### 3.3 Both Case Studies — Opening Transitions & Distinct Identities

#### Opening Transition Choreography (`navigateToRoute` + MPA CSS)
- **Home ↔ LinkedIn (`src/utils/routes.ts`)**: Progressive enhancement using `document.startViewTransition()` inside `navigateToRoute()`. Wrap the `popstate` DOM swap cleanly inside the view transition callback when supported and `!reducedMotion`. Shared morph targets:
  - `view-transition-name: cs-title-linkedin` (card title → case study `<h1>`)
  - `view-transition-name: cs-badge-linkedin` (status pill → epistemic status badge)
- **Home ↔ AI Subscription Paradox (`case-studies/ai-subscription-paradox/`)**: Cross-document CSS opt-in `@view-transition { navigation: auto; }` with matching `::view-transition-old(root)` / `::view-transition-new(root)` subtle cream cross-fade (`220ms`, `EDITORIAL_EASE`) so the static subpath transition feels seamless in Chromium/Safari browsers that support MPA View Transitions.
- **Fallback:** Instant route swap with a `140ms` opacity fade when `startViewTransition` is unavailable or `prefers-reduced-motion: reduce` is active. Navigation is never delayed or blocked.

#### Case Study 01 Identity — *The AI Subscription Paradox* (`apps/ai-subscription-paradox/`)
- **Mood:** *Financial-research desk & pricing laboratory.*
- **Accent Lead:** Forest Green `#173F35` + Lime `#D7ED91` + Amber `#F5D66E` + Terracotta margin warnings `#9E3E26`.
- **Signature Choreography:**
  - `HeroDeskCanvas` & `PersonaIllustration` (`EditorialCharacters.tsx`) use calm, low-amplitude breathing/lamp-glow (`<= 1.5px`, stroke-safe) — never frantic bounce.
  - `StorySticker` (`StickerSystem.tsx`) lifts with restrained tilt settle (`-2° → 0°`, `180ms`).
  - Recharts charts draw crisp lines/bars once on view; tooltip crosshairs follow pointer with zero lag.
  - INR Simulator sliders run `DIAL_SPRING` feedback with instant tabular-nums break-even parity updates (`4.01% Rev` vs `4.62% Margin`).
  - `SummaryModal` opens as a crisp research brief sheet (`scale: 0.96 → 1`).

#### Case Study 02 Identity — *LinkedIn: A User Growth Case Study* (`src/pages/LinkedInCaseStudyPage.tsx`)
- **Mood:** *Network graph & activation blueprint.*
- **Accent Lead:** Analytical Cobalt `#1D56B8` + Soft Cobalt `#E6EEF9` + Forest `#173F35` + Terracotta Friction Leaks `#9E3E26`.
- **Signature Choreography:**
  - **Sticky Sub-Nav & Reading Progress:** Active section link swaps underline via `layoutId="linkedin-sec-nav"`; progress bar upgrades to GPU `transform: scaleX(...)` (`transform-origin: left`).
  - **01 Overview (Ecosystem Triangle SVG):** Hovering any of the 3 participant cards (`Students & Professionals`, `Recruiters & Firms`, `Knowledge & Feed`) traces its matching dashed SVG edge and gently locks the center `GLOBAL GRAPH` reticle (`stroke-width: 1.4 → 2.2`).
  - **02 North Star:** Anchor card anchors top at rest; 6 Input Metric cards highlight causal hairline border tint cleanly on hover.
  - **03 AARRR & 8-Step Growth Loop:** 5 AARRR tabs move a cobalt `layoutId="aarrr-tab-bg"` pill; panel content swaps with `AnimatePresence mode="wait"`. Clicking any step `i` in the 8-step loop sends a clean directional highlight pulse from `LOOP 0(i+1)` → downstream `NEXT` card `(i+1)%8`.
  - **04 Journey & Friction Gaps:** 7-step rail marks `Leak` steps (`03`, `04`) with a single restrained terracotta border pulse upon selection (never infinite strobing). Active step detail cross-fades cleanly.
  - **05 A/B Spec Wireframe Switcher:** `Control (Existing)` ↔ `Variant (Goal-Based)` toggle moves a sliding `layoutId="proto-mode-thumb"` indicator. Switching to Variant cross-fades into the guided prompt; selecting any goal preset staggers its 4 tailored checklist cards (`35ms` apart, `y: 5 → 0`).
  - **06 Metrics & Synthesis:** Causal Measurement Flow chips (`Intervention → Activation → ...`) highlight left-to-right once on reveal (`60ms` cadence). **Pip** appears calmly as `observing` in Section `04` and `pointing` beside the `05` wireframe toggle.

---

## 4. Shipped Behavior Matrix (v2.0 — Signature Edition)

| Feature | Desktop (`≥1024px`, `hover: fine`) | Mobile / Touch (`≤767px`, `coarse`) | Reduced Motion (`reduce`) | Recruiter Mode (`ON`) |
| :--- | :--- | :--- | :--- | :--- |
| **LCP Hero Headline & CTA (all 3 routes)** | Immediate `opacity: 1` | Immediate `opacity: 1` | Immediate `opacity: 1` | Immediate `opacity: 1` |
| **Hero Loop Arcs, Signal Bead & 3-Plane Parallax** | Active dashed pulse + `offset-path` bead + `±4px` parallax + Vernier ruler | Tap node swaps active arc; **zero** parallax listener | Static highlighted arc | Static highlighted arc; ambient dots hidden |
| **Growth Journey Rail (`OBSERVE → LEARN`)** | Horizontal rail, `scaleX` fill, `layoutId` underline, ping halo | Compact vertical rail, `44px+` taps | Instant station highlight | Instant station highlight |
| **Experiment Library (7 Specs)** | `layoutId="exp-lib-pill"` + `AnimatePresence` (`mode="popLayout"`) | Instant pill swap + fade | Instant swap | Instant swap |
| **Growth in Practice Funnel** | Wide cascading SVG (`920×120`) + staggered GPU flow dots | Compact scaled SVG, paused off-screen | Static resting dots | Static resting dots |
| **Playground Dual Bars & Funnel Schematic** | Ghost baseline tick + `DIAL_SPRING` live `scaleX` + delta pop + `layoutId` pills | Smooth `scaleX` + instant readable delta | Instant jump | Instant jump |
| **LinkedIn `NetworkEffectGraph`** | CSS `--dx/--dy` directional edge dots (active edges only, paused off-screen) | Tap node highlights edges | Static active edges | Static active edges |
| **View Transitions (`Home ↔ Case Studies`)** | Named morph (`cs-linkedin-*`, `cs-paradox-*`, `280ms`) | Fast cross-fade / instant | Instant (`0.01ms`) | Instant (`0.01ms`) |
| **Character "Pip" (9 Inline States)** | Inline-pausable subtle nod/blink/loupe/bubble + `TACTILE_SPRING` pose change | Compact resting pose; tap Easter egg | Static SVG pose | Calm static (`opacity-80`), Easter egg muted |
| **Easter Eggs** | Triple-click Pip + Growth Rocket + Console card | Tap-enabled | Non-animated text note only | **Hidden / Disabled** |

---

## 5. Shipped Signature Character ("Pip" — 9 Inline-Pausable States)

- **Anatomy:** Minimal geometric desk-lab assistant (`viewBox="0 0 112 112"`) with `#173F35` visor, `#FAF8F2` chassis, `#F5D66E` brass side dials, `#D7ED91` optical LED eyes (calm CSS blink disabled under `prefers-reduced-motion` / off-screen / Recruiter Mode), and pose-specific props.
- **Rendered Inline (`src/components/growth-pack/PipCharacter.tsx`):** So `[data-in-view="false"]` and `html[data-recruiter-mode="true"]` immediately pause compositor animations.
- **9 Semantic States (`PIP_STATE_MAP`):** `idle` (`welcome`), `curious` (`observing`), `thinking` (`thinking`), `researching` (`researching`), `analyzing` (`pointing`), `experimenting` (`experimenting`), `discovering` (`aha`), `celebrating` (`celebrating`), `reacting` (`signoff`).
- **Easter Egg:** Triple-clicking Pip shows `"p < 0.05 or it's just vibes. Still validate margin before shipping."` (disabled in Recruiter Mode).

---

## 6. Shipped Custom Growth Animation Pack (v2.0 — 34 Original SVGs)

Generated deterministically by `scripts/generate_growth_pack.py` and packaged into **`public/assets/growth-lab-animation-pack.zip`** (`25,120 bytes` / `24.5 KiB`, `36` files: `README.md`, `LICENSE.md` [MIT], and `34` pure CSS-animated SVGs with embedded `@media (prefers-reduced-motion: reduce)`):

- `animations/` (**12**): `floating-growth-arrow`, `animated-bar-chart`, `animated-line-graph`, `growth-rocket`, `retention-loop`, `conversion-funnel`, `orbiting-data-points`, `animated-checkmark`, `data-particles`, `drafting-rail-pulse`, `funnel-cascade-flow`, `network-signal-edge`
- `characters/` (**9**): `pip-welcome`, `pip-observing`, `pip-thinking`, `pip-researching`, `pip-pointing`, `pip-experimenting`, `pip-aha`, `pip-celebrating`, `pip-signoff`
- `icons/` (**6**): `experiment-flask`, `analytics-magnifier`, `floating-lightbulb`, `user-acquisition`, `animated-target`, `cursor-indicator`
- `illustrations/` (**3**): `research-desk-scene`, `network-effect-map`, `experiment-ab-bench`
- `stickers/` (**4**): `floating-sticky-note`, `animated-idea-bubble`, `hypothesis-stamp`, `margin-check-badge`

---

## 7. Implementation Sign-Off Summary (v2.0)

- [x] Hero `<h1>`, subtitle, and CTAs paint synchronously at `opacity: 1` on all 3 routes.
- [x] All bar/progress/ruler motion uses GPU `transform` (`scaleX`/`scaleY`/`translate3d`), `opacity`, `offset-distance`, or `stroke-dashoffset`.
- [x] Both root and CS01 wrap in `<LazyMotion features={loadMotionFeatures} strict>` exporting `domMax` (`src/utils/motionFeatures.ts`) for shared `layoutId` spring transitions; zero `lottie-web` or restricted 3rd-party packs.
- [x] `HeroDeskCanvas` wrapper defines explicit `aspect-[660/500]` to reserve layout height on mobile font swap (`CLS = 0`).
- [x] `RecruiterFastTrack` removes duplicate exit button, keeps `5s → 60s` scannability, pauses ambient motion, and disables Easter eggs.
- [x] Every shipped SVG passes automated `viewBox`, `<title>`, `@media (prefers-reduced-motion: reduce)`, zero `<script>`, and zero external URL checks.
