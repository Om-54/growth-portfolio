import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PROJECT_META } from '../../data/meta';
import { EDITORIAL_EASE } from '../MotionPrimitives';
import { DrawnUnderline } from '../illustrations/StickerSystem';
import { HeroDeskCanvas } from '../illustrations/HeroDeskCanvas';

export function ParadoxHero({ importedCount }: { importedCount: number }) {
  const reduced = useReducedMotion();
  const [pct2023, setPct2023] = useState(reduced ? 44 : 0);
  const [pct2025, setPct2025] = useState(reduced ? 84 : 44);
  const sectionRef = useRef<HTMLElement>(null);

  // Subtle desktop cursor parallax restricted strictly to decorative illustration backdrop
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 20 });
  const parallaxX = useTransform(smoothX, [-1, 1], [-7, 7]);
  const parallaxY = useTransform(smoothY, [-1, 1], [-5, 5]);

  useEffect(() => {
    if (reduced) {
      setPct2023(44);
      setPct2025(84);
      return;
    }
    const timer = window.setTimeout(() => {
      const duration = 680;
      const start = performance.now();
      let raf = 0;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setPct2023(Math.round(44 * eased));
        setPct2025(Math.round(44 + 40 * eased));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }, 320);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || !sectionRef.current) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(nx);
    rawY.set(ny);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="the-paradox"
      aria-label="01 — The Paradox"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="scroll-mt-20 pt-4 pb-6 sm:pt-6 sm:pb-8 overflow-x-clip"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center">
        {/* Left (5 cols): Oversized Mixed-Weight Display Typography & Narrative Hook */}
        <div className="lg:col-span-5 relative z-10 pr-1">
          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.4, ease: EDITORIAL_EASE }}
            className="text-xs font-bold tracking-[0.06em] uppercase text-[#173F35] mb-3"
          >
            Independent Growth Case Study
          </motion.p>

          <h1 className="hero-display font-extrabold text-[#20231F]">
            <span className="block overflow-y-clip">
              <motion.span
                className="block"
                initial={reduced ? { y: 0 } : { y: '105%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: reduced ? 0 : 0.55, delay: 0.12, ease: EDITORIAL_EASE }}
              >
                The AI{' '}
              </motion.span>
            </span>
            <span className="block overflow-y-clip">
              <motion.span
                className="block pr-2"
                initial={reduced ? { y: 0 } : { y: '105%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: reduced ? 0 : 0.55, delay: 0.2, ease: EDITORIAL_EASE }}
              >
                Subscription{' '}
              </motion.span>
            </span>
            <span className="block relative pb-2">
              <motion.span
                className="relative inline-block font-editorial italic font-normal text-[#173F35] pr-2"
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.6, delay: 0.28, ease: EDITORIAL_EASE }}
              >
                Paradox.
                <DrawnUnderline
                  color="#F5D66D"
                  delay={0.55}
                  className="absolute left-0 right-1 -bottom-1 w-[96%] h-3.5 -z-10"
                />
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.45, delay: 0.38, ease: EDITORIAL_EASE }}
            className="mt-4 text-lg sm:text-[22px] font-semibold text-[#20231F] leading-snug"
          >
            Students are using AI.{' '}
            <span className="inline-block font-editorial italic font-normal text-[1.12em] bg-[#D7ED91] px-2 py-0.5 rounded-[5px] mt-1 sm:mt-0">
              But what would make them pay?
            </span>
          </motion.p>

          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.45, delay: 0.46, ease: EDITORIAL_EASE }}
            className="mt-3 text-[15.5px] leading-[1.6] text-[#565A52] max-w-[44ch]"
          >
            An investigation into Indian college AI adoption, pricing barriers, and product experiments designed to earn paid conversion.
          </motion.p>

          {/* Compact Metadata Strip */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduced ? 0 : 0.4, delay: 0.55 }}
            className="mt-5 py-2.5 border-y border-[#DAD4C4] flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs text-[#565A52]"
          >
            <span>
              By <strong className="font-semibold text-[#20231F]">{PROJECT_META.author}</strong>
            </span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#20231F]">
              <span className="w-2 h-2 rounded-full bg-[#F5D66D] border border-[#20231F]/40" />
              {importedCount > 0 ? `Primary data: n=${importedCount}` : 'Fieldwork pending'}
            </span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span>{PROJECT_META.readingTime}</span>
          </motion.div>

          {/* Immediate Clear CTAs */}
          <div className="mt-5 grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 no-print">
            <a
              href="#insights"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('insights')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
              }}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-[9px] bg-[#173F35] text-[#F5F2E9] text-[13.5px] font-semibold hover:bg-[#112F27] transition-colors shadow-[0_6px_18px_-8px_rgba(23,63,53,0.45)] whitespace-nowrap"
            >
              <span>Explore the case study</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#D7ED91] transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#experiments"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('experiments')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
              }}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-[9px] border border-[#20231F]/20 bg-[#F5F2E9] text-[#20231F] text-[13.5px] font-semibold hover:border-[#20231F] transition-colors whitespace-nowrap"
            >
              <span>Jump to growth experiments</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        {/* Right (7 cols): Signature Study Desk Visual Composition (No Card Trap) */}
        <div className="lg:col-span-7">
          <HeroDeskCanvas
            pct2023={pct2023}
            pct2025={pct2025}
            parallaxX={parallaxX}
            parallaxY={parallaxY}
          />
        </div>
      </div>

      {/* 30-Second Executive Brief aligned cleanly across 1 / 2 / 4 columns */}
      <motion.div
        aria-label="30-second executive summary"
        initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.45, delay: 0.55, ease: EDITORIAL_EASE }}
        className="mt-5 pt-3.5 pb-3.5 border-y border-[#20231F]/14 bg-[#EAE5D7]/45 px-4 sm:px-6 rounded-[10px]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="font-data text-[10.5px] uppercase tracking-[0.06em] font-bold text-[#173F35]">
            30-Second Executive Brief
          </span>
          <span className="text-[11px] font-medium text-[#565A52]">
            Secondary research · Provisional hypotheses · Illustrative economics
          </span>
        </div>
        <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 text-xs leading-snug lg:divide-x lg:divide-[#20231F]/12">
          <div className="lg:pr-4">
            <dt className="font-bold text-[#173F35] mb-1">01 Problem</dt>
            <dd className="text-[#20231F]">
              High student AI usage (44%→84% in India [R1]) does not show willingness to pay monthly.
            </dd>
          </div>
          <div className="lg:px-4">
            <dt className="font-bold text-[#173F35] mb-1">02 Approach</dt>
            <dd className="text-[#20231F]">
              Secondary synthesis, 5 provisional student segments, pricing audit, and margin model.
            </dd>
          </div>
          <div className="lg:px-4">
            <dt className="font-bold text-[#173F35] mb-1">03 Proposed Solutions</dt>
            <dd className="text-[#20231F]">
              Three unexecuted concepts: Exam Pass, Student Flex Plan, and AI Value Receipt.
            </dd>
          </div>
          <div className="lg:pl-4">
            <dt className="font-bold text-[#173F35] mb-1">04 Business Implications</dt>
            <dd className="text-[#20231F]">
              Base illustration (+24.69% MRR at ₹199) requires 4.62% conversion to preserve margin.
            </dd>
          </div>
        </dl>
      </motion.div>
    </section>
  );
}
