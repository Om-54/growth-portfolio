import { useEffect, useRef, useState } from 'react';
import { m, useReducedMotion } from 'motion/react';
import { useRecruiterMode } from '../../utils/recruiterMode';
import { TACTILE_SPRING } from '../MotionPrimitives';

export type PipPose =
  | 'welcome'
  | 'observing'
  | 'thinking'
  | 'researching'
  | 'pointing'
  | 'experimenting'
  | 'aha'
  | 'celebrating'
  | 'signoff';

export type PipState =
  | 'idle'
  | 'curious'
  | 'thinking'
  | 'researching'
  | 'analyzing'
  | 'experimenting'
  | 'discovering'
  | 'celebrating'
  | 'reacting';

export const PIP_STATE_MAP: Record<PipState, PipPose> = {
  idle: 'welcome',
  curious: 'observing',
  thinking: 'thinking',
  researching: 'researching',
  analyzing: 'pointing',
  experimenting: 'experimenting',
  discovering: 'aha',
  celebrating: 'celebrating',
  reacting: 'signoff',
};

const POSE_LABELS: Record<PipPose, string> = {
  welcome: 'welcoming you to The Growth Lab',
  observing: 'observing funnel metrics',
  thinking: 'formulating a testable hypothesis',
  researching: 'reviewing user friction notes',
  pointing: 'pointing toward flagship case studies',
  experimenting: 'running a hypothetical A/B test',
  aha: 'spotting a growth insight',
  celebrating: 'celebrating a clean hypothesis test',
  signoff: 'wrapping up in the lab colophon',
};

const POSE_META: Record<PipPose, { dx: number; dy: number; antenna: string }> = {
  welcome: { dx: 0, dy: 0, antenna: '#D7ED91' },
  observing: { dx: 2, dy: 1, antenna: '#F5D66E' },
  thinking: { dx: 1, dy: -2, antenna: '#F5D66E' },
  researching: { dx: 2, dy: 1, antenna: '#1D56B8' },
  pointing: { dx: 3, dy: 0, antenna: '#1D56B8' },
  experimenting: { dx: 2, dy: 0, antenna: '#D7ED91' },
  aha: { dx: 1, dy: -2, antenna: '#F5D66E' },
  celebrating: { dx: 0, dy: -2, antenna: '#D7ED91' },
  signoff: { dx: -1, dy: 0, antenna: '#F1A58C' },
};

const EASTER_EGG_NOTE = "p < 0.05 or it's just vibes. Still validate margin before shipping.";

/**
 * Lightweight inline React SVG version of Pip so `[data-in-view="false"]`
 * and Recruiter Mode (`html[data-recruiter-mode="true"]`) immediately freeze
 * every eye blink, antenna nod, magnifier sweep, and flask bubble on the GPU.
 */
function PipSvg({ pose, animate }: { pose: PipPose; animate: boolean }) {
  const { dx, dy, antenna } = POSE_META[pose];
  const animCls = animate ? 'ambient-anim' : '';

  return (
    <svg
      viewBox="0 0 112 112"
      fill="none"
      className="w-full h-full block pointer-events-none"
      aria-hidden="true"
    >
      <g className={animate ? `${animCls} gl-pip-nod` : ''}>
        <line x1="56" y1="22" x2="56" y2="12" stroke="#20231F" strokeWidth="2" strokeLinecap="round" />
        <circle
          cx="56"
          cy="10"
          r="5"
          fill={antenna}
          stroke="#20231F"
          strokeWidth="1.75"
          className={animate ? `${animCls} gl-pip-antenna` : ''}
        />
        <rect x="24" y="24" width="64" height="50" rx="14" fill="#FAF8F2" stroke="#20231F" strokeWidth="2" />
        <rect x="31" y="31" width="50" height="28" rx="8" fill="#173F35" stroke="#20231F" strokeWidth="1.5" />
        <circle
          cx={45 + dx}
          cy={45 + dy}
          r="4.5"
          fill="#D7ED91"
          className={animate ? `${animCls} gl-pip-blink` : ''}
        />
        <circle
          cx={67 + dx}
          cy={45 + dy}
          r="5.5"
          fill="#D7ED91"
          stroke="#F5F2E9"
          strokeWidth="1.5"
          className={animate ? `${animCls} gl-pip-blink` : ''}
        />
        <rect x="44" y="64" width="24" height="4" rx="2" fill="#DAD4C4" />
        <rect x="18" y="42" width="6" height="14" rx="3" fill="#F5D66E" stroke="#20231F" strokeWidth="1.5" />
        <rect x="88" y="42" width="6" height="14" rx="3" fill="#F5D66E" stroke="#20231F" strokeWidth="1.5" />
      </g>

      <path
        d="M38 74H74L79 98H33L38 74Z"
        fill="#EBE6D7"
        stroke="#20231F"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="56" cy="86" r="4.5" fill="#173F35" />

      {pose === 'welcome' && (
        <g className={animate ? `${animCls} gl-pip-wave` : ''}>
          <path d="M84 72L98 58" stroke="#20231F" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="100" cy="56" r="4" fill="#D7ED91" stroke="#20231F" strokeWidth="1.5" />
        </g>
      )}

      {pose === 'observing' && (
        <g className={animate ? `${animCls} gl-pip-loupe` : ''}>
          <circle cx="88" cy="70" r="8" fill="#DCECE2" stroke="#20231F" strokeWidth="1.75" />
          <path d="M94 76L102 84" stroke="#20231F" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {pose === 'thinking' && (
        <g>
          <path d="M26 78L38 68" stroke="#20231F" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="88" cy="26" r="2.5" fill="#1D56B8" className={animate ? `${animCls} gl-pip-dot-1` : ''} />
          <circle cx="95" cy="19" r="3.5" fill="#1D56B8" className={animate ? `${animCls} gl-pip-dot-2` : ''} />
          <circle
            cx="102"
            cy="11"
            r="4.5"
            fill="#F5D66E"
            stroke="#20231F"
            strokeWidth="1.25"
            className={animate ? `${animCls} gl-pip-dot-3` : ''}
          />
        </g>
      )}

      {pose === 'researching' && (
        <g>
          <rect x="14" y="76" width="20" height="22" rx="3" fill="#FAF8F2" stroke="#20231F" strokeWidth="1.5" />
          <path d="M18 83H30M18 89H27" stroke="#1D56B8" strokeWidth="1.5" strokeLinecap="round" />
          <g className={animate ? `${animCls} gl-pip-loupe` : ''}>
            <circle cx="90" cy="68" r="9" fill="#E6EEF9" stroke="#1D56B8" strokeWidth="2" />
            <path d="M96 75L104 83" stroke="#20231F" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </g>
      )}

      {pose === 'pointing' && (
        <g className={animate ? `${animCls} gl-pip-point` : ''}>
          <path
            d="M80 82H101M95 76L101 82L95 88"
            stroke="#1D56B8"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {pose === 'experimenting' && (
        <g>
          <path
            d="M84 64H96L102 88C103 91 101 94 98 94H82C79 94 77 91 78 88L84 64Z"
            fill="#FAF8F2"
            stroke="#20231F"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M81 82H99L100 88C101 90 99 92 97 92H83C81 92 79 90 80 88L81 82Z"
            fill="#D7ED91"
          />
          <path d="M86 58V64M94 58V64" stroke="#20231F" strokeWidth="1.75" strokeLinecap="round" />
          <circle
            cx="88"
            cy="55"
            r="2.2"
            fill="#D7ED91"
            stroke="#173F35"
            strokeWidth="1"
            className={animate ? `${animCls} gl-pip-bubble-1` : ''}
          />
          <circle
            cx="94"
            cy="52"
            r="1.8"
            fill="#F5D66E"
            stroke="#20231F"
            strokeWidth="1"
            className={animate ? `${animCls} gl-pip-bubble-2` : ''}
          />
        </g>
      )}

      {pose === 'aha' && (
        <g className={animate ? `${animCls} gl-pip-spark` : ''}>
          <circle cx="91" cy="24" r="7" fill="#F5D66E" stroke="#20231F" strokeWidth="1.5" />
          <path d="M91 12V15M101 24H104M98 16L100 14" stroke="#C85A32" strokeWidth="1.75" strokeLinecap="round" />
        </g>
      )}

      {pose === 'celebrating' && (
        <g className={animate ? `${animCls} gl-pip-spark` : ''}>
          <path d="M22 22L28 30M90 22L84 30" stroke="#C85A32" strokeWidth="2" strokeLinecap="round" />
          <circle cx="18" cy="18" r="3" fill="#D7ED91" stroke="#20231F" strokeWidth="1" />
          <circle cx="94" cy="18" r="3" fill="#F5D66E" stroke="#20231F" strokeWidth="1" />
        </g>
      )}

      {pose === 'signoff' && (
        <g>
          <rect x="14" y="76" width="22" height="18" rx="3" fill="#FAF8F2" stroke="#20231F" strokeWidth="1.5" />
          <path d="M18 82H32M18 87H28" stroke="#173F35" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

export function PipCharacter({
  pose,
  size = 56,
  enableEasterEgg = true,
  className = '',
  bubbleSide = 'top',
  inView = true,
}: {
  pose: PipPose;
  size?: number;
  enableEasterEgg?: boolean;
  className?: string;
  bubbleSide?: 'top' | 'left' | 'right';
  inView?: boolean;
}) {
  const reduced = useReducedMotion();
  const { recruiterMode } = useRecruiterMode();
  const [clickCount, setClickCount] = useState(0);
  const [eggOpen, setEggOpen] = useState(false);
  const [tempCelebrate, setTempCelebrate] = useState(false);
  const resetTimerRef = useRef<number | null>(null);
  const hideEggTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
      if (hideEggTimerRef.current !== null) window.clearTimeout(hideEggTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (recruiterMode) {
      setEggOpen(false);
      setTempCelebrate(false);
      setClickCount(0);
    }
  }, [recruiterMode]);

  const effectivePose: PipPose = tempCelebrate && !recruiterMode ? 'celebrating' : pose;
  const interactive = enableEasterEgg && !recruiterMode;
  const animate = inView && !reduced && !recruiterMode;

  const handleClick = () => {
    if (!interactive) return;
    if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);

    const next = clickCount + 1;
    if (next >= 3) {
      setClickCount(0);
      setEggOpen(true);
      setTempCelebrate(true);
      if (hideEggTimerRef.current !== null) window.clearTimeout(hideEggTimerRef.current);
      hideEggTimerRef.current = window.setTimeout(() => {
        setTempCelebrate(false);
        setEggOpen(false);
      }, 4800);
    } else {
      setClickCount(next);
      resetTimerRef.current = window.setTimeout(() => setClickCount(0), 1800);
    }
  };

  const bubblePosClass =
    bubbleSide === 'left'
      ? 'right-full mr-2.5 top-1/2 -translate-y-1/2'
      : bubbleSide === 'right'
      ? 'left-full ml-2.5 top-1/2 -translate-y-1/2'
      : 'bottom-full mb-2 right-0';

  const animatedPip = (
    <m.span
      key={effectivePose}
      initial={animate ? { scale: 0.92, rotate: -3 } : false}
      animate={{ scale: 1, rotate: 0 }}
      transition={animate ? TACTILE_SPRING : { duration: 0 }}
      className="w-full h-full block"
    >
      <PipSvg pose={effectivePose} animate={animate} />
    </m.span>
  );

  if (!interactive) {
    return (
      <span
        role="img"
        aria-label={`Pip desk-lab assistant (${POSE_LABELS[effectivePose]})`}
        className={`inline-flex items-center justify-center shrink-0 select-none ${
          recruiterMode ? 'opacity-80' : ''
        } ${className}`}
        style={{ width: size, height: size }}
      >
        {animatedPip}
      </span>
    );
  }

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        title="Pip · Desk-Lab Assistant (click 3× for a growth note)"
        aria-label={`Pip desk-lab assistant ${POSE_LABELS[effectivePose]}`}
        className={`inline-flex items-center justify-center rounded-[10px] p-0.5 cursor-pointer transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-[#173F35] focus-visible:outline-offset-2 ${
          reduced ? '' : 'hover:scale-105 active:scale-95'
        }`}
        style={{ width: size, height: size }}
      >
        {animatedPip}
      </button>

      {eggOpen && (
        <div
          role="status"
          aria-live="polite"
          className={`absolute ${bubblePosClass} z-30 w-[228px] max-w-[70vw] rounded-[10px] bg-[#173F35] text-[#F5F2E9] border border-[#20231F] px-3 py-2 shadow-[3px_3px_0_rgba(32,35,31,0.18)] text-left`}
        >
          <div className="font-data text-[10px] font-bold uppercase tracking-[0.05em] text-[#D7ED91] mb-0.5">
            Pip Lab Note
          </div>
          <p className="text-[11.5px] leading-snug">{EASTER_EGG_NOTE}</p>
        </div>
      )}
    </div>
  );
}
