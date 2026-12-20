import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Briefcase, FileText } from 'lucide-react';
import {
  CANDIDATE_PROFILE,
  HERO_CONTENT,
  HERO_LOOP_NODES,
  HERO_PROOF_ANCHORS,
} from '../data/portfolioData';
import { DIAL_SPRING, EDITORIAL_EASE, MagneticButton, TACTILE_SPRING } from './MotionPrimitives';
import { GrowthRocketEasterEgg } from './growth-pack/GrowthPackWidgets';
import { PipCharacter } from './growth-pack/PipCharacter';
import { useRecruiterMode } from '../utils/recruiterMode';
import { assetUrl, navigateToRoute } from '../utils/routes';

const LOOP_ARCS: Array<{
  from: (typeof HERO_LOOP_NODES)[number]['id'];
  to: (typeof HERO_LOOP_NODES)[number]['id'];
  d: string;
}> = [
  { from: 'acquire', to: 'activate', d: 'M 222 52 C 268 62, 294 86, 298 106' },
  { from: 'activate', to: 'retain', d: 'M 294 164 C 282 194, 250 214, 222 220' },
  { from: 'retain', to: 'compound', d: 'M 138 220 C 102 214, 72 194, 64 164' },
  { from: 'compound', to: 'acquire', d: 'M 64 106 C 72 78, 104 58, 138 50' },
];

const NODE_POSITIONS: Record<(typeof HERO_LOOP_NODES)[number]['id'], string> = {
  acquire: 'top-[4%] left-1/2 -translate-x-1/2',
  activate: 'top-1/2 right-[1%] -translate-y-1/2',
  retain: 'bottom-[4%] left-1/2 -translate-x-1/2',
  compound: 'top-1/2 left-[1%] -translate-y-1/2',
};

const NODE_ORDER: Record<(typeof HERO_LOOP_NODES)[number]['id'], number> = {
  acquire: 0,
  activate: 1,
  retain: 2,
  compound: 3,
};

export function HeroLabBench() {
  const reduced = useReducedMotion();
  const { recruiterMode, toggleRecruiterMode } = useRecruiterMode();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [selectedNodeId, setSelectedNodeId] =
    useState<(typeof HERO_LOOP_NODES)[number]['id']>('activate');
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [desktopInteractive, setDesktopInteractive] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setInView(entries[0].isIntersecting);
      },
      { threshold: 0.05, rootMargin: '80px 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mqPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const mqWidth = window.matchMedia('(min-width: 1024px)');
    const update = () => {
      setDesktopInteractive(mqPointer.matches && mqWidth.matches && !reduced);
    };
    update();
    mqPointer.addEventListener('change', update);
    mqWidth.addEventListener('change', update);
    return () => {
      mqPointer.removeEventListener('change', update);
      mqWidth.removeEventListener('change', update);
    };
  }, [reduced]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !desktopInteractive || recruiterMode) return;

    let rafId = 0;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      const dx = (0.5 - (e.clientX - rect.left) / rect.width) * 7;
      const dy = (0.5 - (e.clientY - rect.top) / rect.height) * 7;

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.setProperty('--bench-x', `${px.toFixed(1)}%`);
        el.style.setProperty('--bench-y', `${py.toFixed(1)}%`);
        setParallax({
          x: Math.max(-4, Math.min(4, dx)),
          y: Math.max(-4, Math.min(4, dy)),
        });
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(rafId);
      setParallax({ x: 0, y: 0 });
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [desktopInteractive, recruiterMode]);

  const activeNode =
    HERO_LOOP_NODES.find((n) => n.id === selectedNodeId) ?? HERO_LOOP_NODES[1];
  const outboundArc = LOOP_ARCS.find((a) => a.from === selectedNodeId) ?? LOOP_ARCS[1];
  const activeIdx = NODE_ORDER[selectedNodeId];
  const animateAmbient = inView && !reduced && !recruiterMode;

  const handleScrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    window.history.replaceState(null, '', `#${id}`);
  };

  const handleTargetClick = (e: React.MouseEvent, target: string) => {
    if (target === 'route:linkedin') {
      e.preventDefault();
      navigateToRoute('linkedin', { reducedMotion: Boolean(reduced) });
    } else if (target.startsWith('#')) {
      handleScrollTo(e, target.slice(1));
    }
  };

  return (
    <section
      ref={sectionRef}
      data-in-view={inView ? 'true' : 'false'}
      className="lab-grid-surface relative overflow-hidden border-b border-[#DAD4C4]"
      style={
        {
          '--bench-x': '64%',
          '--bench-y': '42%',
        } as React.CSSProperties
      }
    >
      {/* Plane 1: Coordinate grid with subtle pointer shift */}
      <div
        className="lab-grid-backdrop absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={
          desktopInteractive && !recruiterMode
            ? {
                transform: `translate3d(${(parallax.x * 0.35).toFixed(1)}px, ${(parallax.y * 0.35).toFixed(1)}px, 0)`,
                transition: 'transform 220ms ease-out',
              }
            : undefined
        }
      />

      {desktopInteractive && !recruiterMode && (
        <div
          className="lab-decorative-ambient absolute inset-0 pointer-events-none transition-opacity duration-300"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(460px circle at var(--bench-x) var(--bench-y), rgba(215, 237, 145, 0.22), transparent 68%)',
          }}
        />
      )}

      {/* Plane 0: Calm drafting reference dots (zero sticky-note clutter near headline) */}
      {!recruiterMode && (
        <div
          className="lab-decorative-ambient hidden sm:block absolute inset-0 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <span
            className="ambient-anim gl-dot-drift absolute left-[7%] top-[18%] w-2 h-2 rounded-full bg-[#173F35]/20"
            style={{
              transform: desktopInteractive
                ? `translate3d(${(parallax.x * -0.9).toFixed(1)}px, ${(parallax.y * -0.9).toFixed(1)}px, 0)`
                : undefined,
            }}
          />
          <span
            className="ambient-anim gl-dot-drift absolute left-[45%] top-[12%] w-1.5 h-1.5 rounded-full bg-[#1D56B8]/30"
            style={{ animationDelay: '1.1s' }}
          />
          <span
            className="ambient-anim gl-dot-drift absolute right-[5%] bottom-[26%] w-2.5 h-2.5 rounded-full bg-[#C85A32]/20"
            style={{ animationDelay: '2.2s' }}
          />
        </div>
      )}

      <div className="lab-container relative px-4 sm:px-6 lg:px-10 pt-7 sm:pt-9 lg:pt-10 pb-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Narrative Column — pinned at opacity: 1, 0px parallax for instant LCP */}
          <div className="lg:col-span-7 min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] bg-[#173F35] text-[#D7ED91] font-data text-[10.5px] sm:text-[11px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D7ED91] shrink-0" aria-hidden="true" />
                <span className="sm:hidden">THE GROWTH LAB · B.TECH &apos;27</span>
                <span className="hidden sm:inline">{HERO_CONTENT.eyebrow}</span>
              </div>

              <button
                type="button"
                onClick={toggleRecruiterMode}
                aria-pressed={recruiterMode}
                className="sm:hidden inline-flex items-center gap-1.5 min-h-[34px] px-2.5 rounded-[6px] border border-[#20231F]/25 bg-[#FAF8F2] font-data text-[10.5px] font-bold text-[#173F35] cursor-pointer"
              >
                <Briefcase className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{recruiterMode ? 'Exit Fast-Track' : 'Scanning fast?'}</span>
              </button>
            </div>

            <h1 className="font-editorial hero-display text-[#20231F]">
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.62] text-[#565A52] max-w-[58ch]">
              {HERO_CONTENT.supporting}
            </p>

            {/* Primary & Secondary Action Row */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticButton
                href="#case-studies"
                onClick={(e) => handleScrollTo(e, 'case-studies')}
                className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[10px] bg-[#173F35] text-[#F5F2E9] text-[14px] font-bold hover:bg-[#112F27] transition-colors shadow-[3px_3px_0_rgba(32,35,31,0.12)]"
              >
                <span>Explore Case Studies</span>
                <ArrowRight
                  className="w-4 h-4 text-[#D7ED91] transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </MagneticButton>

              <a
                href="#playground"
                onClick={(e) => handleScrollTo(e, 'playground')}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[10px] border-[1.5px] border-[#20231F] bg-[#FAF8F2] text-[#20231F] text-[14px] font-bold hover:bg-[#EBE6D7] transition-colors"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
              </a>

              <a
                href={assetUrl(CANDIDATE_PROFILE.resumePath)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 text-[13.5px] font-bold text-[#173F35] hover:underline"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{HERO_CONTENT.tertiaryCta}</span>
              </a>
            </div>
          </div>

          {/* Right Specimen Box: Interactive Kinetic Growth System Bench */}
          <div className="lg:col-span-5 min-w-0">
            {/* Editorial hairline formula ledger (replaces pill soup) */}
            <div
              style={
                desktopInteractive && !recruiterMode
                  ? {
                      transform: `translate3d(${(parallax.x * 0.65).toFixed(2)}px, ${(parallax.y * 0.65).toFixed(2)}px, 0)`,
                      transition: 'transform 180ms ease-out',
                    }
                  : undefined
              }
              className="flex flex-wrap items-center gap-x-2 gap-y-1 pb-2 mb-2.5 border-b border-[#DAD4C4] font-data text-[10px] xl:text-[10.5px] font-semibold"
            >
              <span className="text-[#1D56B8] whitespace-nowrap">PSYCH = Motivation − Friction</span>
              <span className="text-[#DAD4C4]" aria-hidden="true">·</span>
              <span className="text-[#173F35] whitespace-nowrap">Margin &gt; Vanity</span>
              <span className="text-[#DAD4C4]" aria-hidden="true">·</span>
              <span className="text-[#9E3E26] whitespace-nowrap">Falsifiable A/B</span>
            </div>

            <div className="specimen-card relative p-4 sm:p-5 bg-[#FAF8F2]">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DAD4C4]">
                <span className="font-data text-[10.5px] sm:text-[11px] font-bold tracking-[0.05em] uppercase text-[#173F35]">
                  SPECIMEN 00 // GROWTH SYSTEM BENCH
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="hidden sm:inline font-data text-[11px] text-[#565A52]">
                    Select node
                  </span>
                  <GrowthRocketEasterEgg />
                  <PipCharacter
                    pose={activeIdx === 3 ? 'aha' : activeIdx === 2 ? 'observing' : 'welcome'}
                    size={44}
                    bubbleSide="left"
                    inView={inView}
                  />
                </div>
              </div>

              {/* Interactive 4-Node Loop with Animated Connector Pulses + Signal Bead */}
              <div
                className="relative w-full max-w-[380px] aspect-[360/270] mx-auto my-2"
                role="group"
                aria-label="Interactive compounding growth loop nodes"
              >
                <svg
                  viewBox="0 0 360 270"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <defs>
                    <marker
                      id="loop-arrow-ink"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="5"
                      markerHeight="5"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1 L 8 5 L 0 9 z" fill="#173F35" />
                    </marker>
                  </defs>

                  <circle
                    cx="180"
                    cy="135"
                    r="42"
                    fill="none"
                    stroke="#173F35"
                    strokeOpacity="0.14"
                    strokeDasharray="2 5"
                    className={animateAmbient ? 'ambient-anim gl-orbit-slow' : ''}
                    style={{ transformOrigin: '180px 135px' }}
                  />
                  <circle
                    cx="180"
                    cy="135"
                    r="36"
                    fill="#DCECE2"
                    fillOpacity="0.52"
                    stroke="#DAD4C4"
                  />
                  <text
                    x="180"
                    y="131"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="10"
                    fontWeight="700"
                    fill="#173F35"
                  >
                    SYSTEM
                  </text>
                  <text
                    x="180"
                    y="145"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="10"
                    fontWeight="700"
                    fill="#565A52"
                  >
                    LOOP
                  </text>

                  {LOOP_ARCS.map((arc) => {
                    const isActiveArc = arc.from === selectedNodeId || arc.to === selectedNodeId;
                    return (
                      <g key={`${arc.from}-${arc.to}`}>
                        <path
                          d={arc.d}
                          fill="none"
                          stroke={isActiveArc ? '#173F35' : '#A9AFA3'}
                          strokeWidth={isActiveArc ? 2.6 : 1.5}
                          strokeLinecap="round"
                          markerEnd="url(#loop-arrow-ink)"
                        />
                        {isActiveArc && animateAmbient && (
                          <path
                            d={arc.d}
                            fill="none"
                            stroke="#D7ED91"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            className="ambient-anim gl-arc-pulse"
                          />
                        )}
                      </g>
                    );
                  })}

                  {/* Traveling signal bead along active outbound path (CSS offset-path GPU) */}
                  {animateAmbient && (
                    <circle
                      key={outboundArc.from}
                      r="4.2"
                      fill="#D7ED91"
                      stroke="#173F35"
                      strokeWidth="1.6"
                      className="ambient-anim gl-bead-travel"
                      style={{
                        offsetPath: `path("${outboundArc.d}")`,
                        offsetRotate: '0deg',
                      }}
                    />
                  )}
                </svg>

                {HERO_LOOP_NODES.map((node) => {
                  const isSelected = node.id === selectedNodeId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      aria-pressed={isSelected}
                      className={`absolute ${NODE_POSITIONS[node.id]} min-w-[94px] sm:min-w-[106px] min-h-[46px] px-2.5 py-1.5 rounded-[10px] border transition-colors cursor-pointer flex flex-col items-center justify-center leading-tight focus-visible:outline-2 focus-visible:outline-[#1D56B8] focus-visible:outline-offset-2 ${
                        isSelected
                          ? 'bg-[#173F35] text-[#F5F2E9] border-[#20231F] shadow-[2px_2px_0_rgba(32,35,31,0.2)]'
                          : 'bg-[#F5F2E9] text-[#20231F] border-[#20231F]/70 hover:border-[#173F35] hover:bg-[#EBE6D7]'
                      }`}
                    >
                      {isSelected && !reduced && (
                        <m.span
                          layoutId="hero-node-ring"
                          transition={TACTILE_SPRING}
                          aria-hidden="true"
                          className="absolute -inset-1 rounded-[12px] border border-[#173F35]/40 pointer-events-none"
                        />
                      )}
                      <span
                        className={`font-data text-[10.5px] font-bold ${
                          isSelected ? 'text-[#D7ED91]' : 'text-[#173F35]'
                        }`}
                      >
                        {node.code}
                      </span>{' '}
                      <span className="text-[11px] sm:text-[12px] font-extrabold tracking-tight">
                        {node.label}
                      </span>
                      <span className="sr-only"> — {node.shortDesc}</span>
                    </button>
                  );
                })}
              </div>

              {/* Calibrated Vernier Tick Ruler sliding to active loop stage */}
              <div className="my-2 px-1" aria-hidden="true">
                <div className="relative h-3 w-full border-t border-[#DAD4C4] flex justify-between">
                  {Array.from({ length: 13 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`block w-px ${idx % 4 === 0 ? 'h-2.5 bg-[#173F35]/60' : 'h-1.5 bg-[#DAD4C4]'}`}
                    />
                  ))}
                  <m.span
                    className="absolute -top-[3px] left-0 w-2.5 h-2.5 rounded-full bg-[#D7ED91] border-[1.5px] border-[#173F35]"
                    animate={{ left: `calc(${(activeIdx / 3) * 100}% - ${activeIdx === 3 ? 10 : activeIdx === 0 ? 0 : 5}px)` }}
                    transition={reduced ? { duration: 0 } : DIAL_SPRING}
                  />
                </div>
              </div>

              {/* Active Node Readout Strip (flat hairline surface, no nested card box) */}
              <div className="pt-3 border-t border-[#DAD4C4] min-h-[104px]">
                <AnimatePresence mode="wait">
                  <m.div
                    key={activeNode.id}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: reduced ? 0 : 0.18, ease: EDITORIAL_EASE }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="font-data text-[11px] font-bold text-[#173F35]">
                        {activeNode.code} · {activeNode.label}
                      </span>
                      <span className="font-data text-[10.5px] text-[#565A52]">
                        {activeNode.shortDesc}
                      </span>
                    </div>
                    <p className="text-[13px] font-semibold text-[#20231F] leading-snug">
                      {activeNode.question}
                    </p>
                    <div className="mt-2.5 pt-2 border-t border-[#DAD4C4]/70 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-data text-[10.5px] text-[#565A52]">
                        Proof: <strong className="text-[#20231F]">{activeNode.artifactLabel}</strong>
                      </span>
                      <a
                        href={
                          activeNode.target === 'route:linkedin'
                            ? assetUrl('case-studies/linkedin-user-growth/')
                            : activeNode.target === 'external:paradox'
                            ? assetUrl('case-studies/ai-subscription-paradox/')
                            : activeNode.target
                        }
                        onClick={(e) => handleTargetClick(e, activeNode.target)}
                        className="inline-flex items-center gap-1 font-data text-[11px] font-bold text-[#1D56B8] hover:underline min-h-[28px]"
                      >
                        <span>{activeNode.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Open Drafting-Table Proof Strip (replaces 4 repetitive rounded cards) */}
        <div className="mt-7 pt-5 border-t border-[#DAD4C4] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-[#DAD4C4]">
          {HERO_PROOF_ANCHORS.map((anchor, idx) => (
            <a
              key={anchor.id}
              href={anchor.href ?? '#case-studies'}
              onClick={(e) => anchor.href && handleScrollTo(e, anchor.href.replace('#', ''))}
              className={`group block transition-colors ${
                idx === 0 ? 'lg:pr-6' : idx === HERO_PROOF_ANCHORS.length - 1 ? 'lg:pl-6' : 'lg:px-6'
              }`}
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-editorial text-[34px] leading-none text-[#173F35] tracking-tight tabular-nums">
                  {anchor.metric}
                </span>
                <span className="text-[13.5px] font-extrabold text-[#20231F] group-hover:text-[#1D56B8] transition-colors">
                  {anchor.title}
                </span>
              </div>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#565A52]">
                {anchor.detail}
              </p>
              <span className="block mt-2 h-[1.5px] w-8 bg-[#DAD4C4] group-hover:w-16 group-hover:bg-[#173F35] transition-all duration-200" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
