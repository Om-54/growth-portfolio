import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { useRecruiterMode } from '../../utils/recruiterMode';
import { assetUrl } from '../../utils/routes';

export type PipPose =
  | 'welcome'
  | 'observing'
  | 'aha'
  | 'pointing'
  | 'celebrating'
  | 'signoff';

const POSE_LABELS: Record<PipPose, string> = {
  welcome: 'welcoming you to The Growth Lab',
  observing: 'observing funnel metrics',
  aha: 'spotting a growth insight',
  pointing: 'pointing toward flagship case studies',
  celebrating: 'celebrating a clean hypothesis test',
  signoff: 'wrapping up in the lab colophon',
};

const EASTER_EGG_NOTE = "p < 0.05 or it's just vibes. Still validate margin before shipping.";

export function PipCharacter({
  pose,
  size = 56,
  enableEasterEgg = true,
  className = '',
  bubbleSide = 'top',
}: {
  pose: PipPose;
  size?: number;
  enableEasterEgg?: boolean;
  className?: string;
  bubbleSide?: 'top' | 'left' | 'right';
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
  const imgSrc = assetUrl(`assets/characters/pip-${effectivePose}.svg`);
  const interactive = enableEasterEgg && !recruiterMode;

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

  if (!interactive) {
    return (
      <span
        className={`inline-flex items-center justify-center shrink-0 select-none ${
          recruiterMode ? 'opacity-80' : ''
        } ${className}`}
        style={{ width: size, height: size }}
      >
        <img
          src={imgSrc}
          alt={`Pip desk-lab assistant (${POSE_LABELS[effectivePose]})`}
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain block"
        />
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
        <img
          src={imgSrc}
          alt=""
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain block pointer-events-none"
        />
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
