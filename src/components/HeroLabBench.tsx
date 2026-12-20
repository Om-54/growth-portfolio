import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import {
  CANDIDATE_PROFILE,
  HERO_CONTENT,
  HERO_LOOP_NODES,
  HERO_PROOF_ANCHORS,
} from '../data/portfolioData';
import { MagneticButton } from './MotionPrimitives';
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

export function HeroLabBench() {
  const reduced = useReducedMotion();
  const { recruiterMode } = useRecruiterMode();
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedNodeId, setSelectedNodeId] =
    useState<(typeof HERO_LOOP_NODES)[number]['id']>('activate');
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [desktopInteractive, setDesktopInteractive] = useState(false);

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
    if (!el || !desktopInteractive) return;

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
  }, [desktopInteractive]);

  const activeNode =
    HERO_LOOP_NODES.find((n) => n.id === selectedNodeId) ?? HERO_LOOP_NODES[1];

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
      className="lab-grid-surface relative overflow-hidden border-b border-[#DAD4C4]"
      style={
        {
          '--bench-x': '64%',
          '--bench-y': '42%',
        } as React.CSSProperties
      }
    >
      {/* Coordinate grid + pointer radial spotlight (desktop hover-fine only) */}
      <div className="lab-grid-backdrop absolute inset-0 pointer-events-none" aria-hidden="true" />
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

      {/* Desktop-only subtle ambient data dots (hidden on mobile & Recruiter Mode) */}
      {!recruiterMode && (
        <div
          className="lab-decorative-ambient hidden sm:block absolute inset-0 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <span
            className="ambient-anim gl-dot-drift absolute left-[8%] top-[18%] w-2 h-2 rounded-full bg-[#173F35]/20"
            style={{
              transform: desktopInteractive
                ? `translate3d(${(parallax.x * -0.9).toFixed(1)}px, ${(parallax.y * -0.9).toFixed(1)}px, 0)`
                : undefined,
            }}
          />
          <span
            className="ambient-anim gl-dot-drift absolute left-[44%] top-[11%] w-1.5 h-1.5 rounded-full bg-[#1D56B8]/30"
            style={{ animationDelay: '1.1s' }}
          />
          <span
            className="ambient-anim gl-dot-drift absolute right-[6%] bottom-[22%] w-2.5 h-2.5 rounded-full bg-[#C85A32]/20"
            style={{ animationDelay: '2.2s' }}
          />
          <img
            src={assetUrl('assets/stickers/floating-sticky-note.svg')}
            alt=""
            width={128}
            height={84}
            loading="lazy"
            decoding="async"
            className="ambient-anim gl-float-soft hidden xl:block absolute right-6 top-6 w-[108px] h-[71px] object-contain opacity-90 rotate-[2deg]"
          />
        </div>
      )}

      <div className="lab-container relative px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12 lg:pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[7px] bg-[#173F35] text-[#D7ED91] font-data text-[11px] font-semibold tracking-[0.06em] uppercase mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D7ED91]" aria-hidden="true" />
              <span>{HERO_CONTENT.eyebrow}</span>
            </div>

            <h1 className="font-editorial hero-display text-[#20231F]">
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17.5px] leading-[1.6] text-[#565A52] max-w-[58ch]">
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

          {/* Right Specimen Box: Interactive Growth System Bench */}
          <div className="lg:col-span-5 min-w-0">
            {/* 3 Concept Chips */}
            <div
              style={
                desktopInteractive
                  ? {
                      transform: `translate3d(${parallax.x.toFixed(2)}px, ${parallax.y.toFixed(2)}px, 0)`,
                      transition: 'transform 180ms ease-out',
                    }
                  : undefined
              }
              className="flex flex-wrap gap-1.5 sm:gap-2 mb-3"
            >
              <span className="inline-flex items-center px-2.5 py-1 rounded-[6px] bg-[#E6EEF9] border border-[#1D56B8]/30 font-data text-[11px] font-semibold text-[#1D56B8]">
                PSYCH = Motivation − Friction
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-[6px] bg-[#DCECE2] border border-[#173F35]/25 font-data text-[11px] font-semibold text-[#173F35]">
                Contribution Margin &gt; Vanity Lift
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-[6px] bg-[#FCECE6] border border-[#9E3E26]/30 font-data text-[11px] font-semibold text-[#9E3E26]">
                Falsifiable A/B Specs
              </span>
            </div>

            <div className="specimen-card relative p-4 sm:p-5 bg-[#FAF8F2]">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DAD4C4]">
                <span className="font-data text-[11px] font-bold tracking-[0.05em] uppercase text-[#173F35]">
                  SPECIMEN 00 // GROWTH SYSTEM BENCH
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="hidden sm:inline font-data text-[11px] text-[#565A52]">
                    Select node
                  </span>
                  <GrowthRocketEasterEgg />
                  <PipCharacter pose="welcome" size={44} bubbleSide="left" />
                </div>
              </div>

              {/* Interactive 4-Node Loop: Decorative SVG Arcs + Semantic HTML Buttons */}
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
                    r="38"
                    fill="#DCECE2"
                    fillOpacity="0.45"
                    stroke="#DAD4C4"
                    strokeDasharray="3 3"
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
                      <path
                        key={`${arc.from}-${arc.to}`}
                        d={arc.d}
                        fill="none"
                        stroke={isActiveArc ? '#173F35' : '#9AA094'}
                        strokeWidth={isActiveArc ? 2.6 : 1.7}
                        strokeLinecap="round"
                        markerEnd="url(#loop-arrow-ink)"
                      />
                    );
                  })}
                </svg>

                {HERO_LOOP_NODES.map((node) => {
                  const isSelected = node.id === selectedNodeId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      aria-pressed={isSelected}
                      className={`absolute ${NODE_POSITIONS[node.id]} min-w-[96px] sm:min-w-[106px] min-h-[46px] px-2.5 py-1.5 rounded-[10px] border transition-colors cursor-pointer flex flex-col items-center justify-center leading-tight focus-visible:outline-2 focus-visible:outline-[#1D56B8] focus-visible:outline-offset-2 ${
                        isSelected
                          ? 'bg-[#173F35] text-[#F5F2E9] border-[#20231F] shadow-[2px_2px_0_rgba(32,35,31,0.2)]'
                          : 'bg-[#F5F2E9] text-[#20231F] border-[#20231F]/80 hover:border-[#173F35] hover:bg-[#EBE6D7]'
                      }`}
                    >
                      <span
                        className={`font-data text-[10.5px] font-bold ${
                          isSelected ? 'text-[#D7ED91]' : 'text-[#173F35]'
                        }`}
                      >
                        {node.code}
                      </span>{' '}
                      <span className="text-[11.5px] sm:text-[12px] font-extrabold tracking-tight">
                        {node.label}
                      </span>
                      <span className="sr-only"> — {node.shortDesc}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Node Readout Strip */}
              <div className="mt-1 rounded-[10px] bg-[#EBE6D7]/70 border border-[#DAD4C4] p-3.5">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-data text-[11px] font-bold text-[#173F35]">
                    {activeNode.code} · {activeNode.label}
                  </span>
                  <span className="font-data text-[11px] text-[#565A52]">
                    {activeNode.shortDesc}
                  </span>
                </div>
                <p className="text-[13px] font-semibold text-[#20231F] leading-snug">
                  {activeNode.question}
                </p>
                <div className="mt-2.5 pt-2 border-t border-[#DAD4C4] flex flex-wrap items-center justify-between gap-2">
                  <span className="font-data text-[11px] text-[#565A52]">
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
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Anchor Verified Proof Strip */}
        <div className="mt-10 pt-6 border-t border-[#DAD4C4] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HERO_PROOF_ANCHORS.map((anchor) => (
            <a
              key={anchor.id}
              href={anchor.href ?? '#case-studies'}
              onClick={(e) => anchor.href && handleScrollTo(e, anchor.href.replace('#', ''))}
              className="group rounded-[10px] bg-[#FAF8F2]/85 border border-[#DAD4C4] p-4 hover:border-[#173F35] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-data text-[24px] font-bold text-[#173F35] tracking-tight">
                    {anchor.metric}
                  </span>
                  <span className="text-[14px] font-extrabold text-[#20231F] group-hover:text-[#173F35] transition-colors">
                    {anchor.title}
                  </span>
                </div>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#565A52]">
                  {anchor.detail}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
