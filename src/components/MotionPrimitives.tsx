import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
export const RAIL_EASE = [0.33, 1, 0.68, 1] as const;
export const TACTILE_SPRING = { type: 'spring' as const, stiffness: 420, damping: 32, mass: 0.7 };
export const DIAL_SPRING = { type: 'spring' as const, stiffness: 280, damping: 28, mass: 0.8 };
export const DELTA_POP_SPRING = { type: 'spring' as const, stiffness: 460, damping: 22, mass: 0.6 };

export const MOTION_DURATIONS = {
  micro: 0.16,
  transition: 0.24,
  arcTrace: 0.42,
  vtMorph: 0.28,
  beadCycleMs: 2800,
} as const;

/**
 * Lightweight section wrapper — renders immediately at opacity: 1 with zero
 * forced-reflow IntersectionObservers so first paint and LCP remain unblocked.
 */
export function SectionReveal({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return <div className={className}>{children}</div>;
}

export function AnimatedNumber({
  value,
  formatter,
  durationMs = 240,
  className = '',
}: {
  value: number;
  formatter: (v: number) => string;
  durationMs?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState<number>(value);
  const fromRef = useRef<number>(value);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (reduced || !Number.isFinite(value)) {
      fromRef.current = value;
      setDisplay(value);
      return;
    }

    const startVal = fromRef.current;
    const delta = value - startVal;
    if (Math.abs(delta) < 1e-6) {
      setDisplay(value);
      return;
    }

    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = startVal + delta * eased;
      fromRef.current = current;
      setDisplay(current);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        fromRef.current = value;
        setDisplay(value);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value, durationMs, reduced]);

  return <span className={className}>{formatter(display)}</span>;
}

export function MagneticButton({
  children,
  className = '',
  href,
  onClick,
  ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  ariaLabel?: string;
}) {
  const reduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || !finePointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    const ry = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    setOffset({
      x: Math.max(-3, Math.min(3, rx)),
      y: Math.max(-3, Math.min(3, ry)),
    });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const style: React.CSSProperties =
    reduced || !finePointer
      ? {}
      : {
          transform: `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0)`,
          transition: 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)',
        };

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        aria-label={ariaLabel}
        style={style}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      aria-label={ariaLabel}
      style={style}
      className={className}
    >
      {children}
    </button>
  );
}

export function LabSectionHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-3xl mb-8 sm:mb-10">
      <div className="inline-flex items-center gap-2 font-data text-[11px] font-semibold tracking-[0.06em] uppercase text-[#173F35] mb-2.5">
        <span className="inline-block w-2 h-2 rounded-full bg-[#173F35]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-editorial section-heading text-[#20231F]">{title}</h2>
      {intro && (
        <p className="mt-3 text-[15px] sm:text-[16.5px] leading-[1.6] text-[#565A52] reading-measure">
          {intro}
        </p>
      )}
    </div>
  );
}
