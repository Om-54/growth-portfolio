import { motion, useReducedMotion } from 'motion/react';

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Shared studio illustration library built in uniform 1.8px Charcoal (#20231F) ink
 * with expressive anatomical silhouettes matching the HeroDeskCanvas student cast.
 */

export function PersonaIllustration({ id, className = '' }: { id: string; className?: string }) {
  if (id === 'exam-focused') {
    return (
      <svg
        viewBox="0 0 280 220"
        className={className}
        fill="none"
        role="img"
        aria-label="Provisional character illustration: The Exam Sprinter studying under a midnight desk lamp beside stacked textbooks and an approaching exam countdown calendar."
      >
        <defs>
          <linearGradient id="examLampBeam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5D66E" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F5D66E" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M28 112C26 52 88 26 154 32C220 38 258 76 254 134C250 184 202 204 128 202C58 200 30 168 28 112Z"
          fill="#DCECE2"
        />
        {/* Lamp cone */}
        <polygon points="216,46 154,174 252,174" fill="url(#examLampBeam)" />
        <path d="M234 174V62L216 40" stroke="#20231F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M202 48C206 32 224 32 230 48Z" fill="#F5D66E" stroke="#20231F" strokeWidth="1.8" />

        {/* Approaching Exam Calendar */}
        <g transform="translate(22, 34) rotate(-5)">
          <rect x="0" y="0" width="54" height="54" rx="5" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.8" />
          <rect x="0" y="0" width="54" height="14" rx="4" fill="#F1A58C" stroke="#20231F" strokeWidth="1.8" />
          <text x="27" y="10.5" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 7.5, fontWeight: 700 }}>
            SEMESTER
          </text>
          <text x="27" y="38" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'Instrument Serif, serif', fontSize: 20 }}>
            D-3
          </text>
        </g>

        {/* Stacked Textbooks on left desk */}
        <rect x="26" y="156" width="58" height="13" rx="2" fill="#F5D66E" stroke="#20231F" strokeWidth="1.7" />
        <rect x="30" y="143" width="54" height="13" rx="2" fill="#DCD5F3" stroke="#20231F" strokeWidth="1.7" />
        <rect x="34" y="131" width="46" height="12" rx="2" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.7" />

        {/* Focused leaning student silhouette */}
        <path d="M98 174C102 126 122 104 152 104C182 104 202 128 204 174Z" fill="#173F35" stroke="#20231F" strokeWidth="1.9" />
        <path d="M138 104C144 116 160 116 166 104" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.6" />
        <path d="M144 86V106C150 110 156 110 160 106V86" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.7" />
        <path d="M128 60C128 36 174 36 174 64C174 84 164 96 150 96C136 96 128 84 128 60Z" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.9" />
        <path d="M126 60C125 36 144 26 164 30C178 33 182 48 176 64C168 54 154 50 140 53C133 55 129 60 126 60Z" fill="#20231F" />
        <circle cx="141" cy="65" r="7" fill="none" stroke="#20231F" strokeWidth="1.6" />
        <circle cx="159" cy="65" r="7" fill="none" stroke="#20231F" strokeWidth="1.6" />
        <path d="M148 65h4" stroke="#20231F" strokeWidth="1.6" />
        <circle cx="141" cy="65.5" r="1.7" fill="#20231F" />
        <circle cx="159" cy="65.5" r="1.7" fill="#20231F" />
        <path d="M144 81h12" stroke="#20231F" strokeWidth="1.6" strokeLinecap="round" />

        {/* Desk surface + open sheet + highlighter */}
        <path d="M18 174H262L254 190H26Z" fill="#EBE6D7" stroke="#20231F" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M104 160L178 158L192 174H112Z" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.7" />
        <path d="M124 166H164" stroke="#D7ED91" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'career-placement') {
    return (
      <svg
        viewBox="0 0 280 220"
        className={className}
        fill="none"
        role="img"
        aria-label="Provisional character illustration: The Placement Candidate preparing mock interview notes, resume sheets, and coding practice."
      >
        <path
          d="M34 114C34 56 92 26 164 32C228 38 256 80 250 136C244 184 192 200 124 198C62 196 34 168 34 114Z"
          fill="#DCD5F3"
          fillOpacity="0.6"
        />
        {/* Resume + Checklist Pinboard */}
        <g transform="translate(22, 34) rotate(-3)">
          <rect x="0" y="0" width="66" height="86" rx="5" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.8" />
          <rect x="20" y="-6" width="26" height="10" rx="2" fill="#D7ED91" stroke="#20231F" strokeWidth="1.3" />
          <path d="M12 20h42M12 31h32" stroke="#173F35" strokeWidth="2" strokeLinecap="round" />
          <rect x="12" y="42" width="10" height="10" rx="2" fill="#D7ED91" stroke="#20231F" strokeWidth="1.2" />
          <path d="M27 47h24M27 63h20" stroke="#20231F" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="12" y="58" width="10" height="10" rx="2" fill="#D7ED91" stroke="#20231F" strokeWidth="1.2" />
        </g>

        {/* Placement candidate in crisp overshirt & collared undershirt */}
        <path d="M98 176C102 128 124 106 154 106C184 106 204 128 208 176Z" fill="#20231F" stroke="#20231F" strokeWidth="1.9" />
        <path d="M138 106L154 134L170 106Z" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.6" />
        <path d="M154 114V142" stroke="#173F35" strokeWidth="2.4" />
        <path d="M146 88V108C152 112 158 112 162 108V88" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.7" />
        <path d="M130 62C130 38 176 38 176 66C176 86 166 96 152 96C138 96 130 84 130 62Z" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.9" />
        <path d="M128 58C130 34 150 26 172 34C182 38 184 52 178 64C172 52 160 48 144 49C135 50 131 54 128 58Z" fill="#20231F" />
        <circle cx="144" cy="66" r="2" fill="#20231F" />
        <circle cx="160" cy="66" r="2" fill="#20231F" />
        <path d="M146 79C150 83 157 83 161 79" stroke="#20231F" strokeWidth="1.7" strokeLinecap="round" />

        {/* Interview Prep Badge */}
        <g transform="translate(194, 52) rotate(5)">
          <rect x="0" y="0" width="66" height="44" rx="8" fill="#F5D66E" stroke="#20231F" strokeWidth="1.7" />
          <text x="33" y="20" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 8.5, fontWeight: 800 }}>
            FINAL YR
          </text>
          <text x="33" y="34" textAnchor="middle" fill="#173F35" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 8.5, fontWeight: 700 }}>
            PLACEMENT
          </text>
        </g>

        {/* Laptop + Desk */}
        <path d="M22 176H258L250 192H30Z" fill="#EBE6D7" stroke="#20231F" strokeWidth="1.9" />
        <path d="M104 176L114 126H190L180 176Z" fill="#173F35" stroke="#20231F" strokeWidth="1.8" />
        <rect x="122" y="138" width="52" height="24" rx="4" fill="#F5F2E9" />
        <path d="M128 147h38M128 154h26" stroke="#173F35" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'coding-project') {
    return (
      <svg
        viewBox="0 0 280 220"
        className={className}
        fill="none"
        role="img"
        aria-label="Provisional character illustration: The Builder wearing studio headphones while debugging multi-file code beside a token limit notice."
      >
        <path
          d="M28 108C26 52 84 26 156 30C224 34 256 78 250 138C244 184 190 202 122 200C58 198 30 164 28 108Z"
          fill="#D7ED91"
          fillOpacity="0.45"
        />
        {/* Code Terminal Popout Card */}
        <g transform="translate(22, 30)">
          <rect x="0" y="0" width="94" height="68" rx="6" fill="#20231F" stroke="#20231F" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="2.5" fill="#F1A58C" />
          <circle cx="21" cy="12" r="2.5" fill="#F5D66E" />
          <circle cx="30" cy="12" r="2.5" fill="#D7ED91" />
          <path d="M12 26h46M12 36h64M12 46h36" stroke="#D7ED91" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="10" y="54" width="74" height="10" rx="2" fill="#F1A58C" />
          <text x="47" y="61.5" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 6.5, fontWeight: 700 }}>
            CONTEXT LIMIT HIT
          </text>
        </g>

        {/* Hoodie Student with Headphones */}
        <path d="M108 176C112 126 132 106 164 106C194 106 214 128 218 176Z" fill="#173F35" stroke="#20231F" strokeWidth="1.9" />
        <path d="M148 112C154 126 172 126 178 112" stroke="#D7ED91" strokeWidth="1.7" />
        <path d="M156 88V108C162 112 168 112 172 108V88" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.7" />
        <path d="M140 60C140 36 186 36 186 64C186 84 176 96 162 96C148 96 140 84 140 60Z" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.9" />
        <path d="M138 56C140 34 162 28 184 36C190 42 190 54 184 62C176 52 162 49 148 52Z" fill="#20231F" />
        {/* Headphone arc + cans */}
        <path d="M137 64C135 32 191 32 189 64" stroke="#20231F" strokeWidth="3.2" strokeLinecap="round" />
        <rect x="131" y="57" width="8" height="17" rx="4" fill="#F5D66E" stroke="#20231F" strokeWidth="1.6" />
        <rect x="187" y="57" width="8" height="17" rx="4" fill="#F5D66E" stroke="#20231F" strokeWidth="1.6" />
        <circle cx="155" cy="65" r="1.9" fill="#20231F" />
        <circle cx="171" cy="65" r="1.9" fill="#20231F" />
        <path d="M158 78h10" stroke="#20231F" strokeWidth="1.7" strokeLinecap="round" />

        {/* Desk + Laptop + Coffee */}
        <path d="M22 176H258L250 192H30Z" fill="#EBE6D7" stroke="#20231F" strokeWidth="1.9" />
        <rect x="64" y="122" width="86" height="54" rx="5" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.8" />
        <path d="M74 134h40M74 143h58M74 152h30" stroke="#173F35" strokeWidth="1.7" strokeLinecap="round" />
        <rect x="220" y="152" width="22" height="24" rx="3" fill="#F1A58C" stroke="#20231F" strokeWidth="1.6" />
      </svg>
    );
  }

  if (id === 'multi-platform-free') {
    return (
      <svg
        viewBox="0 0 280 220"
        className={className}
        fill="none"
        role="img"
        aria-label="Provisional character illustration: The Free-Tier Switcher rotating seamlessly across three AI browser tabs to avoid paying."
      >
        <path
          d="M34 114C34 52 94 26 164 32C228 38 256 80 250 136C244 184 192 200 124 198C62 196 34 168 34 114Z"
          fill="#F5D66E"
          fillOpacity="0.45"
        />
        {/* Three fanned AI tabs floating cleanly above student */}
        <g transform="translate(24, 38) rotate(-8)">
          <rect x="0" y="0" width="56" height="36" rx="6" fill="#DCECE2" stroke="#20231F" strokeWidth="1.7" />
          <text x="28" y="21" textAnchor="middle" fill="#173F35" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 8.5, fontWeight: 700 }}>
            FREE #1
          </text>
        </g>
        <g transform="translate(110, 22)">
          <rect x="0" y="0" width="58" height="36" rx="6" fill="#DCD5F3" stroke="#20231F" strokeWidth="1.7" />
          <text x="29" y="21" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 8.5, fontWeight: 700 }}>
            FREE #2
          </text>
        </g>
        <g transform="translate(198, 42) rotate(7)">
          <rect x="0" y="0" width="58" height="36" rx="6" fill="#F1A58C" stroke="#20231F" strokeWidth="1.7" />
          <text x="29" y="21" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 8, fontWeight: 700 }}>
            RESET 4H
          </text>
        </g>

        {/* Nimble switching student */}
        <path d="M90 176C94 128 114 106 144 106C174 106 194 128 198 176Z" fill="#173F35" stroke="#20231F" strokeWidth="1.9" />
        <path d="M132 106C138 118 152 118 158 106" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.6" />
        <path d="M136 88V108C142 112 148 112 152 108V88" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.7" />
        <path d="M120 62C120 38 166 38 166 66C166 86 156 96 142 96C128 96 120 84 120 62Z" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.9" />
        <path d="M118 62C118 36 142 28 164 38C172 44 172 58 166 66C158 54 146 50 132 54Z" fill="#20231F" />
        <circle cx="136" cy="66" r="2" fill="#20231F" />
        <circle cx="152" cy="66" r="2" fill="#20231F" />
        <path d="M138 80C143 83 149 83 153 79" stroke="#20231F" strokeWidth="1.7" strokeLinecap="round" />

        {/* Desk + Open Laptop */}
        <path d="M22 176H258L250 192H30Z" fill="#EBE6D7" stroke="#20231F" strokeWidth="1.9" />
        <path d="M98 176L110 128H182L170 176Z" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.8" />
        <path d="M120 144h42M116 154h34" stroke="#173F35" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  // Default: budget-everyday (The Everyday Free User)
  return (
    <svg
      viewBox="0 0 280 220"
      className={className}
      fill="none"
      role="img"
      aria-label="Provisional character illustration: The Everyday Free User comparing ₹1,999 pro pricing against a monthly student budget."
    >
      <path
        d="M32 114C30 56 88 26 158 32C224 38 254 80 248 136C242 184 188 202 120 200C58 198 34 166 32 114Z"
        fill="#DCECE2"
      />
      {/* Pricetag vs Wallet Annotation */}
      <g transform="translate(24, 34) rotate(-5)">
        <rect x="0" y="0" width="76" height="48" rx="6" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.8" />
        <text x="38" y="21" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, fontWeight: 700 }}>
          ₹1,999/MO
        </text>
        <line x1="12" y1="18" x2="64" y2="18" stroke="#B5492B" strokeWidth="2.2" />
        <text x="38" y="37" textAnchor="middle" fill="#173F35" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 8.5, fontWeight: 700 }}>
          Use Free First
        </text>
      </g>

      {/* Budget-Conscious Everyday Student */}
      <path d="M104 176C108 128 128 106 158 106C188 106 208 128 212 176Z" fill="#D7ED91" stroke="#20231F" strokeWidth="1.9" />
      <path d="M144 106C150 118 166 118 172 106" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.6" />
      <path d="M148 88V108C154 112 160 112 164 108V88" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.7" />
      <path d="M132 62C132 38 178 38 178 66C178 86 168 96 154 96C140 96 132 84 132 62Z" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.9" />
      <path d="M130 60C130 34 156 28 176 38C184 44 184 58 178 66C170 54 156 50 142 54Z" fill="#20231F" />
      <circle cx="146" cy="65" r="7" fill="none" stroke="#20231F" strokeWidth="1.5" />
      <circle cx="164" cy="65" r="7" fill="none" stroke="#20231F" strokeWidth="1.5" />
      <path d="M153 65h4" stroke="#20231F" strokeWidth="1.5" />
      <circle cx="146" cy="65.5" r="1.7" fill="#20231F" />
      <circle cx="164" cy="65.5" r="1.7" fill="#20231F" />
      <path d="M149 80C154 83 160 83 164 79" stroke="#20231F" strokeWidth="1.6" strokeLinecap="round" />

      {/* Rupee Savings Jar on Desk */}
      <g transform="translate(202, 132)">
        <rect x="4" y="6" width="32" height="38" rx="6" fill="#F5D66E" stroke="#20231F" strokeWidth="1.8" />
        <rect x="9" y="0" width="22" height="7" rx="2" fill="#20231F" />
        <text x="20" y="30" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 13, fontWeight: 800 }}>
          ₹
        </text>
      </g>

      {/* Desk + Notebook */}
      <path d="M22 176H258L250 192H30Z" fill="#EBE6D7" stroke="#20231F" strokeWidth="1.9" />
      <path d="M72 176L84 142H144L134 176Z" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.7" />
      <path d="M90 155h34M88 163h28" stroke="#173F35" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Mini cast portrait avatar for compact persona selector pills */
export function PersonaAvatarMini({ id }: { id: string }) {
  const accent =
    id === 'exam-focused'
      ? '#F5D66E'
      : id === 'career-placement'
        ? '#DCD5F3'
        : id === 'coding-project'
          ? '#D7ED91'
          : id === 'multi-platform-free'
            ? '#F1A58C'
            : '#DCECE2';

  return (
    <svg viewBox="0 0 44 44" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
      <circle cx="22" cy="22" r="20" fill={accent} stroke="#20231F" strokeWidth="1.5" />
      <path d="M12 37C14 29 30 29 32 37" fill="#173F35" stroke="#20231F" strokeWidth="1.5" />
      <circle cx="22" cy="19" r="7.5" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.5" />
      <path d="M14.5 18C15 12 29 12 29.5 18C26 16 18 16 14.5 18Z" fill="#20231F" />
      <circle cx="19.5" cy="19.5" r="1.1" fill="#20231F" />
      <circle cx="24.5" cy="19.5" r="1.1" fill="#20231F" />
    </svg>
  );
}

/** Horizontal Illustrated Progression Bar for Section 03 — The Payment Barrier */
export function JourneyPathSVG() {
  const reduced = useReducedMotion();
  const stages = [
    { x: 64, label: 'Discover', fill: '#DCECE2', num: '01' },
    { x: 256, label: 'Use', fill: '#DCECE2', num: '02' },
    { x: 448, label: 'Build Habit', fill: '#D7ED91', num: '03' },
    { x: 640, label: 'Find Value', fill: '#F5D66E', num: '04' },
  ];

  return (
    <>
      {/* Desktop & Tablet Horizontal Narrative Arc */}
      <div className="hidden md:block w-full">
        <svg
          viewBox="0 0 960 156"
          className="w-full h-auto block"
          fill="none"
          role="img"
          aria-label="Student AI journey from Discovery through Usage, Habit, and Value, pausing at an open question mark paywall barrier before Payment."
        >
          {/* Solid learned progression stopping cleanly at Value node */}
          <motion.path
            d="M 64 76 C 144 48, 178 102, 256 76 C 334 50, 370 100, 448 76 C 526 52, 566 100, 640 76"
            stroke="#173F35"
            strokeWidth="3"
            strokeLinecap="round"
            initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reduced ? 0 : 0.65, ease: EASE }}
          />

          {/* Dotted gap segments strictly BEFORE and AFTER the ? Research Gap box */}
          <motion.line
            x1="668"
            y1="76"
            x2="740"
            y2="76"
            stroke="#B5492B"
            strokeWidth="2.4"
            strokeDasharray="6 5"
            strokeLinecap="round"
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reduced ? 0 : 0.4, delay: 0.35, ease: EASE }}
          />
          <motion.line
            x1="808"
            y1="76"
            x2="870"
            y2="76"
            stroke="#B5492B"
            strokeWidth="2.4"
            strokeDasharray="6 5"
            strokeLinecap="round"
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reduced ? 0 : 0.4, delay: 0.45, ease: EASE }}
          />

          {/* Known 4 Student Nodes */}
          {stages.map((s) => (
            <g key={s.num}>
              <circle cx={s.x} cy="76" r="24" fill={s.fill} stroke="#20231F" strokeWidth="2" />
              <text
                x={s.x}
                y="81"
                textAnchor="middle"
                fill="#20231F"
                style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 700 }}
              >
                {s.num}
              </text>
              <text
                x={s.x}
                y="124"
                textAnchor="middle"
                fill="#20231F"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 13.5, fontWeight: 700 }}
              >
                {s.label}
              </text>
            </g>
          ))}

          {/* The Open Question Paywall Barrier */}
          <motion.g
            initial={reduced ? { scale: 1, opacity: 1 } : { scale: 0.88, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reduced ? 0 : 0.4, delay: 0.3, ease: EASE }}
            style={{ transformOrigin: '774px 76px' }}
          >
            <rect x="744" y="42" width="60" height="68" rx="10" fill="#F1A58C" stroke="#20231F" strokeWidth="2" />
            <text
              x="774"
              y="84"
              textAnchor="middle"
              fill="#20231F"
              style={{ fontFamily: 'Instrument Serif, serif', fontSize: 38, fontStyle: 'italic' }}
            >
              ?
            </text>
            <text
              x="774"
              y="28"
              textAnchor="middle"
              fill="#7A2B16"
              style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 700 }}
            >
              RESEARCH GAP
            </text>
            <text
              x="774"
              y="130"
              textAnchor="middle"
              fill="#7A2B16"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 12, fontWeight: 700 }}
            >
              Why hesitation?
            </text>
          </motion.g>

          {/* Unvalidated Payment Destination */}
          <circle cx="898" cy="76" r="24" fill="#F5F2E9" stroke="#20231F" strokeWidth="2" strokeDasharray="4 3" />
          <text
            x="898"
            y="82"
            textAnchor="middle"
            fill="#20231F"
            style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 16, fontWeight: 700 }}
          >
            ₹
          </text>
          <text
            x="898"
            y="124"
            textAnchor="middle"
            fill="#565A52"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 13.5, fontWeight: 700 }}
          >
            Pay
          </text>
        </svg>
      </div>

      {/* Mobile Compact Connected Flow (No Horizontal Scroll Trap) */}
      <div className="grid grid-cols-3 gap-2 md:hidden" aria-hidden="true">
        {[
          { code: '01', label: 'Discover', tone: 'bg-[#DCECE2]' },
          { code: '02', label: 'Use', tone: 'bg-[#DCECE2]' },
          { code: '03', label: 'Build Habit', tone: 'bg-[#D7ED91]' },
          { code: '04', label: 'Find Value', tone: 'bg-[#F5D66E]' },
          { code: '?', label: 'Hesitation', tone: 'bg-[#F1A58C]' },
          { code: '₹', label: 'Pay', tone: 'bg-[#F5F2E9] border-dashed' },
        ].map((step) => (
          <div
            key={step.code}
            className={`${step.tone} border border-[#20231F]/30 rounded-[8px] px-2.5 py-2 flex items-center gap-2`}
          >
            <span className="font-data text-xs font-bold text-[#20231F]">{step.code}</span>
            <span className="text-[11px] font-bold text-[#20231F] leading-tight">{step.label}</span>
          </div>
        ))}
      </div>
    </>
  );
}

/** Distinct visual metaphors for the three Section 03 payment friction barriers */
export function BarrierScene({
  variant,
  className = '',
}: {
  variant: 'affordability' | 'free-alternatives' | 'seasonal-usage';
  className?: string;
}) {
  if (variant === 'affordability') {
    return (
      <svg viewBox="0 0 210 112" className={className} fill="none" aria-hidden="true">
        <rect x="14" y="24" width="108" height="68" rx="10" fill="#F5D66E" stroke="#20231F" strokeWidth="1.8" />
        <path d="M14 42H122" stroke="#20231F" strokeWidth="1.5" />
        <rect x="86" y="48" width="42" height="22" rx="6" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.7" />
        <circle cx="96" cy="59" r="3" fill="#20231F" />
        <text x="50" y="70" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fontWeight: 700 }}>
          BUDGET
        </text>
        <g transform="translate(136, 18) rotate(4)">
          <rect x="0" y="0" width="60" height="72" rx="6" fill="#F1A58C" stroke="#20231F" strokeWidth="1.8" />
          <text x="30" y="26" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fontWeight: 700 }}>
            ₹1,999
          </text>
          <text x="30" y="40" textAnchor="middle" fill="#7A2B16" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 8.5, fontWeight: 700 }}>
            EVERY MO
          </text>
          <path d="M10 54h40" stroke="#20231F" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (variant === 'free-alternatives') {
    return (
      <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
        {/* Side-by-side comparison cards tipping cleanly on fulcrum with wide inner padding */}
        <line x1="20" y1="86" x2="200" y2="70" stroke="#20231F" strokeWidth="2.2" strokeLinecap="round" />
        <polygon points="110,78 100,100 120,100" fill="#173F35" stroke="#20231F" strokeWidth="1.6" />
        <rect x="6" y="26" width="96" height="48" rx="7" fill="#DCECE2" stroke="#20231F" strokeWidth="1.8" />
        <text x="54" y="46" textAnchor="middle" fill="#173F35" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 10.5, fontWeight: 800 }}>
          FREE AI
        </text>
        <text x="54" y="61" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 8.2, fontWeight: 600 }}>
          Free · Daily Qs
        </text>
        <rect x="118" y="16" width="96" height="46" rx="7" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.7" strokeDasharray="3 2" />
        <text x="166" y="36" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 10, fontWeight: 800 }}>
          PAID TIER
        </text>
        <text x="166" y="51" textAnchor="middle" fill="#7A2B16" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 8, fontWeight: 700 }}>
          Value unclear?
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 210 112" className={className} fill="none" aria-hidden="true">
      {/* 12-Month Calendar showing only 3 exam burst spikes */}
      <rect x="16" y="14" width="178" height="84" rx="8" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.8" />
      <text x="28" y="31" fill="#20231F" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 8.5, fontWeight: 700 }}>
        12 MONTHS VS. EXAM BURSTS
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((idx) => {
        const col = idx % 6;
        const row = Math.floor(idx / 6);
        const isPeak = idx === 3 || idx === 4 || idx === 10;
        return (
          <rect
            key={idx}
            x={28 + col * 26}
            y={40 + row * 24}
            width="20"
            height="17"
            rx="3"
            fill={isPeak ? '#F5D66E' : '#EAE5D7'}
            stroke="#20231F"
            strokeWidth={isPeak ? '1.6' : '1'}
          />
        );
      })}
    </svg>
  );
}

/** Recurring hero student closing scene connecting back to research validation */
export function ClosingResearcherScene({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 164"
      className={className}
      fill="none"
      role="img"
      aria-label="Illustration of the researcher standing beside three hypothesis flashcards with a magnifying lens pointing toward student fieldwork."
    >
      <path
        d="M24 92C22 40 78 20 144 24C210 28 242 62 238 112C234 150 182 158 114 156C52 154 26 136 24 92Z"
        fill="#DCECE2"
      />
      {/* Pinboard of 3 concept cards */}
      <rect x="122" y="22" width="114" height="92" rx="8" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.8" />
      <rect x="134" y="34" width="40" height="22" rx="4" fill="#D7ED91" stroke="#20231F" strokeWidth="1.3" />
      <text x="154" y="48" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 7.5, fontWeight: 700 }}>
        PASS
      </text>
      <rect x="182" y="34" width="42" height="22" rx="4" fill="#DCD5F3" stroke="#20231F" strokeWidth="1.3" />
      <text x="203" y="48" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 7.5, fontWeight: 700 }}>
        FLEX
      </text>
      <rect x="134" y="64" width="90" height="28" rx="4" fill="#F5D66E" stroke="#20231F" strokeWidth="1.3" />
      <text x="179" y="81" textAnchor="middle" fill="#20231F" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 8, fontWeight: 700 }}>
        FIELDWORK n=0
      </text>

      {/* Recurring student holding magnifying glass */}
      <path d="M36 146C40 104 58 86 84 86C110 86 126 104 130 146Z" fill="#173F35" stroke="#20231F" strokeWidth="1.9" />
      <path d="M74 86C80 96 92 96 96 86" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.6" />
      <path d="M78 72V88C84 91 88 91 92 88V72" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.7" />
      <path d="M64 48C64 28 104 28 104 52C104 68 94 78 82 78C70 78 64 68 64 48Z" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.9" />
      <path d="M62 48C62 26 84 20 104 28C110 34 110 44 104 52C96 42 84 40 72 44Z" fill="#20231F" />
      <circle cx="77" cy="53" r="5.5" fill="none" stroke="#20231F" strokeWidth="1.5" />
      <circle cx="91" cy="53" r="5.5" fill="none" stroke="#20231F" strokeWidth="1.5" />
      <path d="M82.5 53h3" stroke="#20231F" strokeWidth="1.5" />
      <circle cx="77" cy="53.5" r="1.4" fill="#20231F" />
      <circle cx="91" cy="53.5" r="1.4" fill="#20231F" />

      {/* Magnifying lens */}
      <circle cx="122" cy="92" r="14" fill="#D7ED91" fillOpacity="0.6" stroke="#20231F" strokeWidth="1.9" />
      <line x1="112" y1="102" x2="100" y2="116" stroke="#20231F" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
