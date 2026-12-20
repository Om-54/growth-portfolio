import { motion, type MotionValue, useReducedMotion } from 'motion/react';
import { CitationPopover } from '../CitationPopover';
import { DrawnArrow, StorySticker } from './StickerSystem';

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroDeskCanvas({
  pct2023,
  pct2025,
  parallaxX,
  parallaxY,
}: {
  pct2023: number;
  pct2025: number;
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
}) {
  const reduced = useReducedMotion();

  const x1 = 92;
  const y1 = 198 - (pct2023 / 100) * 86;
  const x2 = 256;
  const y2 = 198 - (pct2025 / 100) * 86;

  return (
    <div className="relative w-full max-w-[740px] lg:ml-auto select-none">
      {/* Main Open-Canvas Layered Studio Illustration */}
      <svg
        viewBox="0 0 660 500"
        className="w-full h-auto block overflow-visible"
        role="img"
        aria-label="Original editorial illustration of an Indian college student studying at a laptop desk surrounded by notes, chai cup, exam calendar, rising 44% to 84% GenAI adoption graph, and a trailing subscription receipt asking whether paying is worth it."
      >
        <defs>
          <linearGradient id="studioLampGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5D66E" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F5D66E" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="heroSlopeArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#173F35" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#173F35" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* LAYER 1: Architectural Organic Studio Backdrop Shapes (0-300ms + subtle parallax) */}
        <motion.g
          style={reduced ? undefined : { x: parallaxX, y: parallaxY }}
          initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
        >
          <path
            d="M 48 122 C 42 54, 152 24, 294 34 C 440 44, 596 58, 616 184 C 636 312, 566 432, 396 442 C 216 452, 54 398, 48 122 Z"
            fill="#DCECE2"
          />
          <path
            d="M 332 70 C 442 48, 568 88, 592 204 C 610 296, 548 398, 412 414 C 312 426, 250 374, 272 244 C 288 148, 256 86, 332 70 Z"
            fill="#D7ED91"
            fillOpacity="0.58"
          />
          {/* Subtle architectural notebook grid ticks */}
          <path
            d="M 76 218 H 286 M 76 144 H 286 M 76 74 H 286"
            stroke="#173F35"
            strokeOpacity="0.12"
            strokeDasharray="3 4"
            strokeWidth="1"
          />
        </motion.g>

        {/* LAYER 2: Integrated Data Annotation Board — Rising 44% -> 84% Trajectory (500-1100ms) */}
        <motion.g
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.55, delay: 0.35, ease: EASE }}
        >
          {/* Pinned editorial paper sheet */}
          <rect
            x="56"
            y="40"
            width="242"
            height="178"
            rx="4"
            fill="#F5F2E9"
            stroke="#20231F"
            strokeWidth="1.8"
          />
          {/* Corner editorial tape accent */}
          <rect
            x="48"
            y="34"
            width="34"
            height="11"
            rx="2"
            transform="rotate(-14 65 40)"
            fill="#D7ED91"
            stroke="#20231F"
            strokeWidth="1.1"
          />
          <text
            x="72"
            y="64"
            fill="#173F35"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 10, fontWeight: 800, letterSpacing: '0.03em' }}
          >
            INDIA STUDENT GEN-AI USE
          </text>
          <rect x="234" y="49" width="48" height="19" rx="4" fill="#D7ED91" stroke="#20231F" strokeWidth="1.2" />
          <text
            x="258"
            y="62"
            textAnchor="middle"
            fill="#20231F"
            style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 700 }}
          >
            +40pp
          </text>

          {/* Baseline & area wash */}
          <line x1="74" y1="198" x2="280" y2="198" stroke="#20231F" strokeOpacity="0.2" strokeWidth="1" />
          <path d={`M ${x1} ${y1} L ${x2} ${y2} L ${x2} 198 L ${x1} 198 Z`} fill="url(#heroSlopeArea)" />

          {/* Drawn adoption trajectory */}
          <motion.line
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#173F35"
            strokeWidth="3.2"
            strokeLinecap="round"
            initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduced ? 0 : 0.75, delay: 0.48, ease: EASE }}
          />

          {/* 2023 & 2025 Markers */}
          <circle cx={x1} cy={y1} r="5.5" fill="#F5F2E9" stroke="#173F35" strokeWidth="2.5" />
          <text
            x={x1}
            y={y1 - 12}
            textAnchor="middle"
            fill="#20231F"
            style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 16.5, fontWeight: 700 }}
          >
            {pct2023}%
          </text>
          <text
            x={x1}
            y="211"
            textAnchor="middle"
            fill="#565A52"
            style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10 }}
          >
            2023
          </text>

          <circle cx={x2} cy={y2} r="6.5" fill="#173F35" stroke="#F5F2E9" strokeWidth="2.2" />
          <text
            x={x2 - 8}
            y={y2 - 14}
            textAnchor="middle"
            fill="#173F35"
            style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 19, fontWeight: 700 }}
          >
            {pct2025}%
          </text>
          <text
            x={x2}
            y="211"
            textAnchor="middle"
            fill="#20231F"
            style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 700 }}
          >
            2025
          </text>
        </motion.g>

        {/* LAYER 3: Student at Study Desk, Lamp Cone, Props & Receipt (300-850ms) */}
        <motion.g
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.65, delay: 0.25, ease: EASE }}
        >
          {/* Desk lamp + warm illumination cone */}
          <polygon points="566,134 480,350 618,350" fill="url(#studioLampGlow)" />
          <path d="M 594 352 V 162 L 566 126" stroke="#20231F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 548 134 C 554 114, 578 112, 586 132 Z" fill="#F5D66E" stroke="#20231F" strokeWidth="1.9" />
          <ellipse cx="594" cy="353" rx="18" ry="4.5" fill="#20231F" />

          {/* Wall / Desk Calendar ("EXAM WEEK") */}
          <g transform="translate(502, 56) rotate(4)">
            <rect x="0" y="0" width="66" height="68" rx="6" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.8" />
            <rect x="0" y="0" width="66" height="17" rx="4" fill="#F1A58C" stroke="#20231F" strokeWidth="1.8" />
            <path d="M16 -5v9M50 -5v9" stroke="#20231F" strokeWidth="2" strokeLinecap="round" />
            <text x="33" y="12" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 8.5, fontWeight: 700 }}>
              EXAMS
            </text>
            <text x="33" y="45" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'Instrument Serif, serif', fontSize: 23, fontWeight: 400 }}>
              D-4
            </text>
            <path d="M14 55h38" stroke="#20231F" strokeOpacity="0.25" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* Wooden Desk Surface (perspective plane) */}
          <path
            d="M 58 352 L 620 352 L 638 380 L 42 380 Z"
            fill="#EBE6D7"
            stroke="#20231F"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1="88" y1="380" x2="88" y2="472" stroke="#20231F" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="590" y1="380" x2="590" y2="472" stroke="#20231F" strokeWidth="2.2" strokeLinecap="round" />

          {/* Illustrated Indian College Student — Natural 3/4 Seated Pose Behind Desk */}
          {/* Shoulders & olive/forest overshirt torso */}
          <path
            d="M 312 352 C 314 274, 344 234, 412 232 C 474 230, 514 268, 520 352 Z"
            fill="#173F35"
            stroke="#20231F"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Inner cream tee collar & folds */}
          <path
            d="M 384 233 C 394 252, 424 252, 434 232"
            fill="#F5F2E9"
            stroke="#20231F"
            strokeWidth="1.8"
          />
          <path d="M 378 268 L 368 336 M 446 274 L 462 332" stroke="#20231F" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />

          {/* Neck */}
          <path d="M 396 208 L 396 236 C 406 241, 416 241, 424 236 L 422 208" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.8" />

          {/* Anatomical Head Silhouette (jawline, cheekbone, ear, expressive profile) */}
          <path
            d="M 378 164 C 378 130, 444 128, 444 170 C 444 198, 430 218, 408 218 C 388 218, 378 202, 378 164 Z"
            fill="#F5F2E9"
            stroke="#20231F"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Ear */}
          <path d="M 442 172 C 449 172, 449 188, 441 188" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.8" strokeLinecap="round" />
          {/* Expressive sculpted hair */}
          <path
            d="M 374 166 C 372 132, 396 114, 426 120 C 448 124, 456 146, 448 170 C 440 158, 426 150, 408 152 C 392 154, 384 164, 374 166 Z"
            fill="#20231F"
          />
          {/* Brows, glasses, nose bridge, subtle pondering expression */}
          <path d="M 384 162 C 390 159, 395 159, 399 162 M 412 162 C 417 159, 423 159, 427 162" stroke="#20231F" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="392" cy="174" r="9.5" fill="#F5F2E9" fillOpacity="0.45" stroke="#20231F" strokeWidth="1.6" />
          <circle cx="419" cy="174" r="9.5" fill="#F5F2E9" fillOpacity="0.45" stroke="#20231F" strokeWidth="1.6" />
          <line x1="401.5" y1="173" x2="409.5" y2="173" stroke="#20231F" strokeWidth="1.6" />
          <circle cx="390.5" cy="174.5" r="2" fill="#20231F" />
          <circle cx="417.5" cy="174.5" r="2" fill="#20231F" />
          <path d="M 402 178 C 399 185, 399 189, 404 190" stroke="#20231F" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 398 201 C 404 203, 412 202, 416 199" stroke="#20231F" strokeWidth="1.6" strokeLinecap="round" />

          {/* Left Arm bent thinking, holding a ₹ coin between fingers */}
          <path
            d="M 468 274 C 492 292, 504 316, 488 338 L 456 306"
            fill="#173F35"
            stroke="#20231F"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Hand holding glowing yellow Rupee coin */}
          <path d="M 456 306 C 446 294, 444 278, 456 274 C 464 271, 470 282, 466 294" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.8" strokeLinejoin="round" />
          <motion.g
            animate={reduced ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="478" cy="256" r="17" fill="#F5D66E" stroke="#20231F" strokeWidth="1.9" />
            <text
              x="478"
              y="262"
              textAnchor="middle"
              fill="#20231F"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 16, fontWeight: 800 }}
            >
              ₹?
            </text>
          </motion.g>

          {/* Right Arm resting naturally beside keyboard */}
          <path
            d="M 332 284 C 312 312, 294 334, 276 348 L 310 352"
            fill="#173F35"
            stroke="#20231F"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <ellipse cx="276" cy="350" rx="11" ry="6" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.7" />

          {/* Open Laptop on Desk Showing AI Study Prompt Interface */}
          <g transform="translate(152, 242)">
            {/* Screen Back + Display Frame */}
            <path
              d="M 8 108 L 28 6 C 29 2, 33 0, 38 0 H 168 C 173 0, 176 3, 175 8 L 154 108 Z"
              fill="#20231F"
              stroke="#20231F"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Inner glowing cream/mint AI interface */}
            <path d="M 18 100 L 35 10 H 164 L 146 100 Z" fill="#F5F2E9" />
            {/* Prompt bubble */}
            <rect x="44" y="22" width="84" height="19" rx="5" fill="#DCD5F3" stroke="#20231F" strokeWidth="1.2" />
            <path d="M 52 31 H 112" stroke="#20231F" strokeWidth="1.6" strokeLinecap="round" />
            {/* Response lines */}
            <rect x="38" y="49" width="102" height="28" rx="5" fill="#DCECE2" stroke="#173F35" strokeWidth="1.2" />
            <path d="M 48 59 H 124 M 48 67 H 104" stroke="#173F35" strokeWidth="1.6" strokeLinecap="round" />
            {/* Upgrade limit modal hint inside laptop */}
            <rect x="64" y="81" width="76" height="13" rx="3" fill="#F5D66E" stroke="#20231F" strokeWidth="1.1" />
            <text x="102" y="90.5" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 6.5, fontWeight: 700 }}>
              UPGRADE · ₹399?
            </text>
            {/* Keyboard base */}
            <path d="M 6 108 H 158 L 176 122 H -10 Z" fill="#F5F2E9" stroke="#20231F" strokeWidth="2" strokeLinejoin="round" />
          </g>

          {/* Study Notes Notebook + Pen */}
          <g transform="translate(88, 362)">
            <path d="M 0 0 L 72 -4 L 84 12 L 10 16 Z" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.7" />
            <path d="M 14 4 H 56 M 16 9 H 46" stroke="#173F35" strokeWidth="1.3" strokeLinecap="round" />
          </g>

          {/* Ceramic Coffee/Chai Cup + Animated Steam Wisps */}
          <g transform="translate(534, 326)">
            <rect x="0" y="0" width="26" height="25" rx="4" fill="#F1A58C" stroke="#20231F" strokeWidth="1.8" />
            <path d="M 26 6 C 34 6, 34 18, 26 18" stroke="#20231F" strokeWidth="1.8" strokeLinecap="round" />
            {!reduced && (
              <motion.path
                d="M 8 -5 C 4 -12, 13 -16, 9 -24 M 18 -4 C 14 -11, 22 -16, 18 -23"
                stroke="#565A52"
                strokeOpacity="0.6"
                strokeWidth="1.5"
                strokeLinecap="round"
                animate={{ y: [0, -3, 0], opacity: [0.4, 0.85, 0.4] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
          </g>

          {/* Curled Subscription Receipt Trailing Off Desk Edge */}
          <g transform="translate(466, 372)">
            <path
              d="M 0 0 H 86 C 88 26, 96 52, 82 78 L 70 72 L 58 79 L 44 72 L 30 79 L 16 72 L 4 78 C 12 52, 2 24, 0 0 Z"
              fill="#FFFFFF"
              stroke="#20231F"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <text x="44" y="20" textAnchor="middle" fill="#565A52" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 7.5, fontWeight: 600 }}>
              AI PRO PLAN
            </text>
            <line x1="14" y1="26" x2="72" y2="26" stroke="#DAD4C4" strokeDasharray="2 2" strokeWidth="1" />
            <text x="44" y="42" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, fontWeight: 700 }}>
              ₹399–₹1,999
            </text>
            <text x="44" y="57" textAnchor="middle" fill="#B5492B" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 8.5, fontWeight: 700 }}>
              AUTO-RENEW?
            </text>
          </g>
        </motion.g>
      </svg>

      {/* LAYER 4: Editorial Floating Annotations & Unresolved Conversion Callout (800-1300ms) */}
      <motion.div
        style={reduced ? undefined : { x: parallaxX, y: parallaxY }}
        className="hidden sm:flex items-center gap-1.5 absolute top-2 left-2 sm:left-6 pointer-events-auto"
      >
        <StorySticker text="Usage ≠ Revenue" tone="yellow" rotate={-3} delay={0.65} />
        <DrawnArrow variant="curve-down" color="#173F35" delay={0.8} className="w-7 h-7" />
      </motion.div>

      <div className="hidden sm:block absolute bottom-20 left-1 pointer-events-auto">
        <StorySticker text="Free vs. Premium" tone="lavender" rotate={-2} delay={0.85} />
      </div>

      {/* Inline Interactive Citation + Separated Paid Question Bar */}
      <div className="mt-2 sm:-mt-5 relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2">
        <div className="flex items-center gap-2 text-xs text-[#565A52]">
          <span>
            <strong className="text-[#173F35]">44% → 84%</strong> academic GenAI adoption (India, 2023–2025)
          </span>
          <CitationPopover id="R1" />
        </div>

        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.45, delay: 0.95, ease: EASE }}
          className="inline-flex flex-wrap items-center gap-2.5 bg-[#F1A58C]/45 border-[1.5px] border-[#20231F] rounded-[10px] px-3.5 py-2 shadow-[3px_3px_0_rgba(32,35,31,0.14)]"
        >
          <span className="font-editorial italic text-base text-[#20231F]">Worth paying for?</span>
          <span className="text-xs text-[#20231F]/40" aria-hidden="true">→</span>
          <span className="text-xs font-bold text-[#7A2B16]">
            Paid rate: Unknown — under investigation
          </span>
        </motion.div>
      </div>
    </div>
  );
}
