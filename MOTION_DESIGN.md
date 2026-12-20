# MOTION_DESIGN.md — The Growth Lab Interactive Motion Specification

**Owner:** Agent 01 — Creative Director & Motion Researcher  
**Target Repository:** `growth-portfolio` (**The Growth Lab** — Omprakash Rahangdale)  
**Status:** Design Specification (ready for implementation in `src/` — no source files modified yet)  
**Design Tokens Baseline:** `src/index.css` & `src/components/MotionPrimitives.tsx`

---

## 1. Creative North Star & Physics Tokens

**Archetype:** *Drafting-table precision meets editorial warmth.*  
The Growth Lab behaves like an architect's product-teardown desk—warm cream coordinate paper (`#F5F2E9` / `#FAF8F2`), charcoal ink (`#20231F`), forest instrument green (`#173F35`), lime active indicators (`#D7ED91`), cobalt analysis blue (`#1D56B8`), terracotta friction flags (`#C85A32` / `#9E3E26`), brass/amber annotations (`#F5D66E` / `#4A3500`), mint (`#DCECE2`), lavender (`#DCD5F3`), and coral (`#F1A58C`).

**Motion Golden Rule:** Every animation must clarify a *causal relationship*, confirm a *user state change*, or reward *genuine exploration*. Zero ambient visual noise, zero scroll-jacking, zero splash screens, zero rubbery mascot bounce.

### Shared Physics & Timing Tokens

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `EDITORIAL_EASE` | `[0.22, 1, 0.36, 1]` | Existing baseline in `MotionPrimitives.tsx`; panel swaps, drawers, card settles, route fades. |
| `TACTILE_SPRING` | `{ stiffness: 420, damping: 32, mass: 0.7 }` | Shared-element `layoutId` pills, A/B switches, Pip articulated joint snaps. |
| `DIAL_SPRING` | `{ stiffness: 280, damping: 28 }` | Simulator bars, pricing caliper slides, gauge ticks. |
| `MICRO_MS` | `140ms – 200ms` | Hover states, icon nudges, copy confirmations, focus rings. |
| `TRANSITION_MS` | `220ms – 360ms` | Accordions, tab content swaps, modal/lightbox entry, filter reflows. |
| `CHOREO_MS` | `450ms – 700ms` | SVG path draws (`stroke-dashoffset`), Case Study header morphs. Never exceed `750ms`. |

### Engineering Guardrails
- **GPU-only hot path:** Animate `transform`, `opacity`, `clip-path`, and SVG `stroke-dashoffset`. Replace width-animated bars (e.g., LinkedIn reading progress bar and Playground funnel bars) with `transform: scaleX(...)` anchored at `transform-origin: left`.
- **Existing Motion stack:** Keep `<LazyMotion features={domAnimation} strict>` and `<MotionConfig reducedMotion="user">` in `src/App.tsx`. Do **not** upgrade to `domMax` or add `lottie-web`.
- **LCP safety:** Primary hero `<h1>`, supporting paragraph, and CTA buttons remain synchronously painted at `opacity: 1` on initial frame—zero IntersectionObserver opacity-0 gates above the fold.
- **Pointer & motion guards:** Guard magnetic shifts, spotlight radials, and tilt micro-physics behind `(hover: hover) and (pointer: fine)` and `!reducedMotion`.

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

## 4. Behavior Matrix (Desktop vs. Mobile vs. Reduced Motion vs. Recruiter Mode)

| Feature | Desktop (`≥1024px`, `hover: fine`) | Mobile / Touch (`≤767px`, `coarse`) | Reduced Motion (`reduce`) | Recruiter Mode (`ON`) |
| :--- | :--- | :--- | :--- | :--- |
| **LCP Hero Headline & CTA** | Immediate `opacity: 1` | Immediate `opacity: 1` | Immediate `opacity: 1` | Immediate `opacity: 1` |
| **Hero Pointer Spotlight & Chip Parallax** | Active (`±4px`, rAF throttled) | Disabled (no listener attached) | Disabled | Disabled |
| **`MagneticButton`** | Active (`±3px` clamped) | Disabled | Disabled | Disabled |
| **Bento 8-Card Micro-SVGs** | Plays on hover/focus/expand | Plays once when card expands | Renders final resting state | Static resting state (expand still instant) |
| **Playground Funnel Bars & Numbers** | Smooth `scaleX` (`220ms`) + `AnimatedNumber` (`240ms`) | Smooth `scaleX` (`180ms`) + `AnimatedNumber` (`180ms`) | Instant jump | Instant jump |
| **Shared `layoutId` Tab/Filter Pills** | Spring slide (`TACTILE_SPRING`) | Fast slide (`160ms` ease) | Instant color swap | Instant color swap |
| **View Transitions (`Home ↔ Case Studies`)** | Shared morph (`title` + `badge`) | Subtle `140ms` cross-fade | Instant swap | Instant swap |
| **Reading Progress Bar** | GPU `scaleX` linked to scroll | GPU `scaleX` linked to scroll | GPU `scaleX` (instant) | GPU `scaleX` (instant) |
| **Character "Pip"** | All 6 poses + subtle eye/led drift | Compact static-anchored corner pose; no idle drift | Static SVG pose (no pulse/loop) | Parked still (`welcome` / `signoff` only, minimal footprint) |
| **Easter Eggs (§6)** | All 4 enabled | Tap-Pip + Playground caption + Console only | Console + non-animated text notes only | **Muted / Disabled** (zero distractions) |
| **Sticky Utility / Contact** | Full nav + Recruiter Mode toggle | Clean drawer + `44px` tap targets | Full access | Surfaces Resume PDF + Proof jump matrix at top |

---

## 5. Signature Animated Character Specification: **"Pip"**

> **Design Rule:** Pip is **NOT** a childish cartoon mascot, robot emoji, or floating chatbot widget. Pip is a minimal, architectural **Growth Lab Desk Assistant**—think a Dieter Rams brass drafting caliper fused with an editorial magnifying lens resting on a folded lab notebook.

### Visual Construction Spec
- **Canvas:** `viewBox="0 0 80 80"` (rendered `44px–72px` inline/margin-anchored — never covering text or obstructing mobile scrolling).
- **Stroke System:** Uniform `1.8px` Charcoal `#20231F`, `stroke-linecap="round"`, `stroke-linejoin="round"` (matches Case Study 01's `EditorialCharacters.tsx` ink grammar).
- **Anatomy & Palette:**
  1. **Notebook Base Slab:** Compact perspective folio in Paper `#FAF8F2` with Forest `#173F35` spine strip.
  2. **Pivot Arm & Brass Hinge:** Articulated two-link drafting arm joined by an Amber/Brass `#F5D66E` circular rivet (`r=4`).
  3. **Optical Sensor Head:** Geometric cylindrical bezel in Forest `#173F35` housing a crisp Cream glass lens ring and a single **Lime `#D7ED91` optical LED pupil dot** (subtle angle travel `±2.5px` max — never human cartoon eyes or mouths).
  4. **Bookmark / Signal Tab:** Tiny chamfered metal flag in Cobalt `#1D56B8` (analysis), Lime `#D7ED91` (verified/ok), or Terracotta `#C85A32` (friction alert).

### The 6 Expressive Poses

| Pose Key | Filename | Mechanical Geometry | Animation Behavior | Trigger & Placement |
| :--- | :--- | :--- | :--- | :--- |
| `welcome` | `pip-welcome.svg` | Head tilted `+8°` toward headline, aperture open, notebook spine upright. | Single calm lime LED double-blink (`0.6s`) on mount; static thereafter. | Hero `SPECIMEN 00` outer top-right rim (inline chip on mobile). |
| `observing` | `pip-observing.svg` | Arm extended `+12°` forward, optical ring narrowed (`r` −15%), Cobalt tab level. | Slow `±4°` single scan sweep on hover/stage change (max 1 cycle). | Mindset Stages `01–02`; LinkedIn Case Study `01–04`. |
| `aha` | `pip-aha.svg` | Head rises `y: -4px` at `-10°`, notebook leaf cracks slightly open, 3 geometric `#F5D66E` aperture tick rays flare outward (no cartoon bulb!). | `350ms` one-shot scale/opacity flare (`EDITORIAL_EASE`). | Mindset Stages `03–04`; Growth Playground sensitivity insight & `Show the Math`. |
| `pointing` | `pip-pointing.svg` | Articulated arm pivots horizontal pointing toward adjacent CTA / active specimen with a `1.5px` reticle tick. | Crisp `200ms` spring settle (`TACTILE_SPRING`); single reticle pulse. | Mindset Stages `05–06` (`Inspect in...`); LinkedIn Section `05` A/B switcher. |
| `celebrating` | `pip-celebrating.svg` | Signal flag lifts `+15°`, twin architectural `+` spark ticks flare in `#D7ED91` & `#F5D66E` (`400ms`), wide aperture. | Plays once cleanly (`1.4s` hold), then returns smoothly to resting pose. Zero confetti rain. | Email copied in `ContactFooter.tsx`; triple-click Pip Easter egg. |
| `signoff` | `pip-signoff.svg` | Arm folds flat onto closed notebook folio like a stowed brass compass; amber rivet warm. | Optional calm lime heartbeat blink every `6s` (off in reduced motion & Recruiter Mode). | Footer Epistemic Colophon (`ContactFooter.tsx`). |

**Viewport Rule:** Maximum **1 Pip visible per scroll band**. Never overlaps body copy, hero `<h1>`, portrait crop, or modal chrome.

---

## 6. 18-Element Custom Growth Animation Pack Manifest

Every asset below is **100% original handcrafted SVG/CSS** authored by **The Growth Lab / Omprakash Rahangdale** under the **MIT License** (see [`ASSET_LICENSES.md`](./ASSET_LICENSES.md)) — safe for standalone redistribution inside the downloadable `growth-lab-animation-pack.zip`.

**Global Asset Specs:** `1.8px` Charcoal `#20231F` stroke · `round` caps/joins · Growth Lab palette (`#F5F2E9`, `#FAF8F2`, `#173F35`, `#D7ED91`, `#1D56B8`, `#C85A32`, `#F5D66E`, `#DCECE2`, `#DCD5F3`, `#F1A58C`) · Pure inline SVG + CSS keyframes · Zero JS/Lottie dependencies.

| # | Filename | Group | ViewBox | Animation Mechanic | Primary CSS Keyframe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 01 | `pip-welcome.svg` | Character Pip | `80×80` | Lime optical LED double-blink on mount | `gl-led-greet` |
| 02 | `pip-observing.svg` | Character Pip | `80×80` | Single-axis ±4° lens head scan | `gl-lens-scan` |
| 03 | `pip-aha.svg` | Character Pip | `80×80` | −4px lift + 3 brass aperture tick rays | `gl-aperture-flare` |
| 04 | `pip-pointing.svg` | Character Pip | `80×80` | Articulated arm extend + reticle ping | `gl-reticle-ping` |
| 05 | `pip-celebrating.svg` | Character Pip | `80×80` | Flag +15° lift + twin `+` spark ticks | `gl-salute-ticks` |
| 06 | `pip-signoff.svg` | Character Pip | `80×80` | Folded compass rest + calm 6s blink | `gl-rest-pulse` |
| 07 | `toolkit-growth-loop.svg` | Bento 01 | `120×64` | Closed compounding arc `stroke-dashoffset` draw | `gl-arc-trace` |
| 08 | `toolkit-research-lens.svg` | Bento 02 | `120×64` | Loupe sweep across 5 persona dot clusters | `gl-loupe-sweep` |
| 09 | `toolkit-metric-tree.svg` | Bento 03 | `120×64` | North Star root lighting + 3-branch cascade | `gl-tree-cascade` |
| 10 | `toolkit-ab-splitter.svg` | Bento 04 | `120×64` | 50/50 beam pivot Control ↔ Variant + flag | `gl-split-flip` |
| 11 | `toolkit-retention-scrub.svg` | Bento 05 | `120×64` | Playhead sweep lifting `IG · YT · LI` beats | `gl-beat-scrub` |
| 12 | `toolkit-wireframe-snap.svg` | Bento 06 | `120×64` | Blueprint dashes snapping to card + crosshair | `gl-layer-snap` |
| 13 | `toolkit-pricing-caliper.svg` | Bento 07 | `120×64` | Horizontal caliper sliding `₹399 → ₹199` | `gl-caliper-slide` |
| 14 | `toolkit-evidence-stamp.svg` | Bento 08 | `120×64` | 4 evidence chips settling on ledger lines | `gl-ledger-stamp` |
| 15 | `stamp-epistemic-badge.svg` | Editorial Mark | `96×48` | Circular specimen seal ink-press settle | `gl-seal-press` |
| 16 | `mark-funnel-flow.svg` | Editorial Mark | `64×64` | 4 descending bars scaling cleanly along X | `gl-funnel-scale` |
| 17 | `mark-network-triangle.svg` | Editorial Mark | `64×64` | 3-node triangle edge trace + center lock | `gl-graph-trace` |
| 18 | `sticker-aha-callout.svg` | Editorial Mark | `96×48` | Brass-corner callout ribbon −2° → 0° settle | `gl-sticker-settle` |

**Planned ZIP Bundle Structure (`public/downloads/growth-lab-animation-pack.zip`):**
```text
growth-lab-animation-pack/
├── LICENSE-MIT.txt
├── README.md
├── tokens.json
├── css/
│   └── growth-lab-keyframes.css   # Includes @media (prefers-reduced-motion: reduce)
└── svg/
    ├── pip-welcome.svg ... pip-signoff.svg
    ├── toolkit-growth-loop.svg ... toolkit-evidence-stamp.svg
    └── stamp-epistemic-badge.svg ... sticker-aha-callout.svg
```

---

## 7. Easter Eggs Design Specification

**Strict Professional & Epistemic Rules:**
1. **Never** hide resume data, contact details, case studies, or certificate verification behind an Easter egg.
2. **Never** claim fake stats or fake telemetry inside jokes.
3. Mute/disable all interactive Easter eggs when **Recruiter Mode is ON**.
4. Zero full-screen overlays, sound effects, or flashing elements.

| # | Trigger | Behavior | Copy / Growth Humor |
| :--- | :--- | :--- | :--- |
| 01 | Typing **`aarrr`** anywhere outside an input/textarea | Dismissible dark-forest toast (`max-w-sm`, bottom-left, `44px` close target). | *"Vanity spike detected: Signups +10,000%. Revenue: ₹0. Margin: negative."* + CTA `Inspect Real Guardrails →` (jumps to Playground or Case Study 01). |
| 02 | **Triple-click Pip** (any rendered pose) | Pip cycles `observing → aha → celebrating` (`900ms`) and displays a tiny inline paper-slip caption. | *"Calibration OK · Primary Nagpur fieldwork still transparently marked n = 0."* |
| 03 | **Growth Playground extreme state**: dragging `Activation = 100%` **and** `Retention = 100%` | Subtle brass hairline note fades in beneath the funnel bars (does not alter math!). | *"Congrats—zero churn and 100% activation. You've modeled a mythical unicorn. Slide Retention back to earth to test real leverage."* |
| 04 | **Browser DevTools Console** (`src/main.tsx` startup) | Clean styled monospace specimen card (prints once, zero errors/warnings). | ASCII coordinate mark + *"The Growth Lab — curious how this works? Source: github.com/Om-54 · Animation Pack is MIT-licensed."* |

---

## 8. Implementation QA & Accessibility Sign-Off Checklist (for Agent 02 / Agent 03)

- [ ] Hero `<h1>`, supporting line, and CTAs render synchronously at `opacity: 1` (zero LCP regression).
- [ ] All bar animations (`GrowthPlayground`, LinkedIn reading progress bar) use `transform: scaleX(...)`, not `width`.
- [ ] Zero `domMax`, `lottie-web`, or third-party illustration imports introduced.
- [ ] Every Pip and Bento SVG defines explicit `viewBox` + intrinsic container dimensions (CLS = `0.00`).
- [ ] Every keyboard interactive element retains `2px` focus rings (`#173F35` light / `#D7ED91` dark) and `>= 44×44px` mobile hit targets.
- [ ] Recruiter Mode disables ambient motion, mutes Easter eggs, and surfaces Resume PDF + Case Study links directly.
- [ ] Full pass with OS `prefers-reduced-motion: reduce` confirms zero looping motion, instant state updates, and readable resting SVG states.

---

## Shipped Implementation Reconciliation (Pass 3 Final)

- **Signature Character (`Pip`):** Shipped across 6 poses at `public/assets/characters/pip-{welcome,observing,aha,pointing,celebrating,signoff}.svg` (`112×112` viewBox) as a minimal geometric desk-lab assistant with forest visor, lime optical lens eyes (subtle CSS blink disabled under `prefers-reduced-motion`), brass side dials, and pose-specific props. Wired via `src/components/growth-pack/PipCharacter.tsx` with the 3-click Easter egg quip.
- **Custom Growth Animation Pack (28 Original SVGs):** Generated deterministically by `scripts/generate_growth_pack.py` into `public/assets/{animations,stickers,icons,illustrations,characters}/` (9 animations, 4 stickers, 6 icons, 3 illustrations, 6 Pip character poses) and packaged with `README.md` and `LICENSE.md` into `public/assets/growth-lab-animation-pack.zip` (`20,188 bytes`, MIT License).
