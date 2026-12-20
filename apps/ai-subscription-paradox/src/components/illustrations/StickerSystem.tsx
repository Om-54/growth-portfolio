import { motion, useReducedMotion } from 'motion/react';

const EASE = [0.22, 1, 0.36, 1] as const;

type StickerTone = 'yellow' | 'lime' | 'coral' | 'lavender' | 'mint';

const TONE_MAP: Record<StickerTone, string> = {
  yellow: 'bg-[#F5D66E] text-[#20231F] border-[#20231F]',
  lime: 'bg-[#D7ED91] text-[#173F35] border-[#20231F]',
  coral: 'bg-[#F1A58C] text-[#20231F] border-[#20231F]',
  lavender: 'bg-[#DCD5F3] text-[#20231F] border-[#20231F]',
  mint: 'bg-[#DCECE2] text-[#173F35] border-[#173F35]',
};

/**
 * Editorial callout sticker annotation with restrained tilt, natural micro-hover, and tactile offset shadow.
 */
export function StorySticker({
  text,
  tone = 'yellow',
  rotate = -2,
  delay = 0,
  className = '',
}: {
  text: string;
  tone?: StickerTone;
  rotate?: number;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.span
      initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.88, rotate: rotate - 3 }}
      whileInView={{ opacity: 1, scale: 1, rotate }}
      viewport={{ once: true, amount: 'some' }}
      whileHover={reduced ? undefined : { rotate: 0, scale: 1.04, y: -1 }}
      transition={{ duration: reduced ? 0 : 0.38, delay: reduced ? 0 : delay, ease: EASE }}
      className={`inline-flex items-center px-3 py-1 rounded-[7px] border-[1.5px] text-xs font-bold leading-none shadow-[2px_3px_0_rgba(32,35,31,0.18)] select-none ${TONE_MAP[tone]} ${className}`}
    >
      <span className="font-editorial italic text-[15px] font-normal tracking-tight">{text}</span>
    </motion.span>
  );
}

/**
 * Hand-drawn SVG directional stroke arrow connecting ideas, charts, and characters.
 */
export function DrawnArrow({
  variant = 'curve-right',
  color = '#173F35',
  delay = 0.2,
  className = 'w-9 h-8',
}: {
  variant?: 'curve-right' | 'curve-down' | 'loop-left';
  color?: string;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const d =
    variant === 'curve-down'
      ? 'M6 5 C 19 6, 28 14, 29 29 M 22 24 L 29 31 L 34 23'
      : variant === 'loop-left'
      ? 'M32 6 C 28 18, 17 24, 7 25 M 14 20 L 6 25 L 13 31'
      : 'M4 18 C 14 9, 25 11, 34 18 M 28 12 L 35 18 L 28 24';

  return (
    <svg viewBox="0 0 38 35" className={className} fill="none" aria-hidden="true">
      <motion.path
        d={d}
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : delay, ease: EASE }}
      />
    </svg>
  );
}

/**
 * Hand-drawn expressive underline swash drawn under focal hero words (like "Paradox.").
 */
export function DrawnUnderline({
  color = '#F5D66D',
  delay = 0.55,
  className = 'w-full h-3.5',
}: {
  color?: string;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <svg viewBox="0 0 260 16" preserveAspectRatio="none" className={className} fill="none" aria-hidden="true">
      <motion.path
        d="M3 10.5 C 68 4, 176 3.5, 256 9.5"
        stroke={color}
        strokeWidth="5.5"
        strokeLinecap="round"
        initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : delay, ease: EASE }}
      />
      <motion.path
        d="M14 13.5 C 88 11, 188 11, 246 13"
        stroke="#20231F"
        strokeOpacity="0.35"
        strokeWidth="1.3"
        strokeLinecap="round"
        initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: reduced ? 0 : 0.55, delay: reduced ? 0 : delay + 0.12, ease: EASE }}
      />
    </svg>
  );
}
