import { useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { TOOLKIT_BENTO, type ToolkitCard } from '../data/portfolioData';
import { useRecruiterMode } from '../utils/recruiterMode';
import { AssetPackBanner, useOffscreenPause } from './growth-pack/GrowthPackWidgets';
import { EDITORIAL_EASE, LabSectionHeader, SectionReveal } from './MotionPrimitives';
import { assetUrl, navigateToRoute } from '../utils/routes';

function MiniAbSwitcher() {
  const reduced = useReducedMotion();
  const [variant, setVariant] = useState<'A' | 'B'>('A');
  return (
    <div className="mb-3 py-2.5 border-y border-[#DAD4C4]">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="font-data text-[10px] font-bold uppercase tracking-[0.04em] text-[#565A52]">
          Interactive A/B Split
        </span>
        <div
          role="group"
          aria-label="Preview mini experiment variant"
          className="inline-flex rounded-[6px] border border-[#20231F]/20 bg-[#EBE6D7] p-0.5 gap-0.5"
        >
          {(['A', 'B'] as const).map((key) => {
            const active = variant === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setVariant(key)}
                aria-pressed={active}
                className={`relative min-w-[28px] h-[24px] px-2 rounded-[4px] font-data text-[10.5px] font-bold cursor-pointer transition-colors ${
                  active ? 'text-[#F5F2E9]' : 'text-[#565A52] hover:text-[#20231F]'
                }`}
              >
                {active && (
                  <m.span
                    layoutId="bento-ab-thumb"
                    transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-[4px] ${key === 'A' ? 'bg-[#20231F]' : 'bg-[#1D56B8]'}`}
                  />
                )}
                <span className="relative z-10">{key}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="font-data text-[11px] leading-snug text-[#20231F]">
        {variant === 'A' ? (
          <span>
            <strong className="text-[#565A52]">Control A:</strong> Generic feed after signup (high choice overload).
          </span>
        ) : (
          <span>
            <strong className="text-[#1D56B8]">Variant B:</strong> 1-question goal prompt → tailored 4-step path.
          </span>
        )}
      </div>
    </div>
  );
}

function ToolkitMicroWidget({ cardId }: { cardId: string }) {
  const { recruiterMode } = useRecruiterMode();

  if (cardId === 'experiment-design') {
    return <MiniAbSwitcher />;
  }

  return (
    <div
      aria-hidden="true"
      className="mb-3 h-[50px] border-y border-[#DAD4C4]/75 py-1 flex items-center justify-between overflow-hidden"
    >
      {cardId === 'growth-strategy' && (
        <>
          <span className="font-data text-[10px] font-bold uppercase text-[#173F35]">
            Compounding Loop
          </span>
          <div className="flex items-end gap-1.5 h-8">
            {[0.32, 0.52, 0.74, 1].map((h, i) => (
              <span
                key={i}
                className={`w-2.5 rounded-t-[3px] ${
                  i === 3 ? 'bg-[#173F35]' : 'bg-[#D7ED91] border border-[#173F35]/35'
                } ${!recruiterMode ? 'ambient-anim gl-bars-wave' : ''}`}
                style={{
                  height: `${Math.round(h * 100)}%`,
                  animationDelay: `${i * 0.24}s`,
                }}
              />
            ))}
          </div>
        </>
      )}

      {cardId === 'user-research' && (
        <div className="w-full flex items-center justify-between gap-3">
          <div className="space-y-1.5 flex-1">
            <div className="h-1.5 w-3/4 rounded-full bg-[#DAD4C4]" />
            <div className="h-1.5 w-1/2 rounded-full bg-[#1D56B8]/40" />
            <div className="h-1.5 w-2/3 rounded-full bg-[#DAD4C4]" />
          </div>
          <img
            src={assetUrl('assets/icons/analytics-magnifier.svg')}
            alt=""
            width={34}
            height={34}
            loading="lazy"
            decoding="async"
            className={`w-[34px] h-[34px] object-contain shrink-0 ${
              !recruiterMode ? 'ambient-anim gl-scan-sweep' : ''
            }`}
          />
        </div>
      )}

      {cardId === 'product-analytics' && (
        <div className="w-full flex items-center justify-between gap-2">
          <span className="font-data text-[10px] font-bold uppercase text-[#173F35]">
            KPI Tree
          </span>
          <img
            src={assetUrl('assets/animations/animated-bar-chart.svg')}
            alt=""
            width={56}
            height={42}
            loading="lazy"
            decoding="async"
            className="w-14 h-[42px] object-contain shrink-0"
          />
        </div>
      )}

      {cardId === 'content-strategy' && (
        <div className="w-full space-y-1.5">
          <div className="flex items-center justify-between font-data text-[9.5px] font-bold text-[#565A52]">
            <span>HOOK</span>
            <span>IG · YT · LI</span>
            <span>CTA</span>
          </div>
          <div className="relative h-2 rounded-full bg-[#EBE6D7] border border-[#DAD4C4] overflow-hidden">
            <span
              className={`block h-full w-6 rounded-full bg-[#173F35] ${
                !recruiterMode ? 'ambient-anim gl-flow-scrub' : 'translate-x-8'
              }`}
            />
          </div>
        </div>
      )}

      {cardId === 'product-thinking' && (
        <div className="w-full flex items-center justify-between gap-2">
          <span className="font-data text-[10px] font-bold uppercase text-[#173F35]">
            Ship &amp; Iterate
          </span>
          <img
            src={assetUrl('assets/animations/floating-growth-arrow.svg')}
            alt=""
            width={38}
            height={38}
            loading="lazy"
            decoding="async"
            className={`w-[38px] h-[38px] object-contain shrink-0 ${
              !recruiterMode ? 'ambient-anim gl-float-soft' : ''
            }`}
          />
        </div>
      )}

      {cardId === 'market-research' && (
        <div className="w-full flex items-center justify-between gap-2">
          <span className="font-data text-[10px] font-bold uppercase text-[#173F35]">
            Pricing &amp; Benchmark Curve
          </span>
          <img
            src={assetUrl('assets/animations/animated-line-graph.svg')}
            alt=""
            width={68}
            height={44}
            loading="lazy"
            decoding="async"
            className="w-[68px] h-[44px] object-contain shrink-0"
          />
        </div>
      )}

      {cardId === 'data-interpretation' && (
        <div className="w-full flex items-center justify-between gap-2">
          <span className="font-data text-[10px] font-bold uppercase text-[#173F35]">
            Signal vs. Noise Audit
          </span>
          <img
            src={assetUrl('assets/animations/data-particles.svg')}
            alt=""
            width={78}
            height={42}
            loading="lazy"
            decoding="async"
            className={`w-[78px] h-[42px] object-contain shrink-0 ${
              !recruiterMode ? 'ambient-anim gl-particles-drift' : ''
            }`}
          />
        </div>
      )}
    </div>
  );
}

export function GrowthToolkitBento() {
  const reduced = useReducedMotion();
  const { ref: sectionRef, inView } = useOffscreenPause<HTMLElement>();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(1)}px`);
    e.currentTarget.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(1)}px`);
  };

  const handleArtifactClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: ToolkitCard['artifactLinks'][number],
  ) => {
    if (link.kind === 'linkedin') {
      e.preventDefault();
      const [, hash] = link.href.split('#');
      navigateToRoute('linkedin', {
        hash: hash ? `#${hash}` : undefined,
        reducedMotion: Boolean(reduced),
      });
    } else if (link.kind === 'anchor') {
      e.preventDefault();
      const id = link.href.replace('#', '');
      document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  const resolveLinkHref = (link: ToolkitCard['artifactLinks'][number]): string => {
    if (link.kind === 'linkedin') {
      const [, hash] = link.href.split('#');
      return assetUrl(`case-studies/linkedin-user-growth/${hash ? `#${hash}` : ''}`);
    }
    if (link.kind === 'paradox') {
      return assetUrl(link.href);
    }
    return link.href;
  };

  return (
    <section
      ref={sectionRef}
      id="toolkit"
      data-in-view={inView ? 'true' : 'false'}
      className="scroll-mt-24 py-14 sm:py-18 border-b border-[#DAD4C4]"
    >
      <div className="lab-container px-4 sm:px-6 lg:px-10">
        <SectionReveal>
          <LabSectionHeader
            eyebrow="02 / CAPABILITIES"
            title="The Growth Toolkit"
            intro="Skills mapped directly to real artifacts and tools I have used—with zero arbitrary percentage bars."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-start">
            {TOOLKIT_BENTO.map((card) => {
              const isOpen = Boolean(expandedIds[card.id]);
              const isFeatured = card.id === 'growth-strategy' || card.id === 'content-strategy';
              return (
                <article
                  key={card.id}
                  onMouseMove={handleCardMove}
                  className={`editorial-card bento-spotlight ${card.spanClass} ${
                    card.accentTint ?? 'bg-[#FAF8F2]'
                  } ${
                    isFeatured
                      ? 'border-t-2 border-t-[#173F35]'
                      : card.id === 'experiment-design'
                      ? 'border-t-2 border-t-[#1D56B8]'
                      : ''
                  } p-5 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-data text-[11px] font-bold text-[#173F35]">
                        {card.number}
                      </span>
                      <span className="font-data text-[10.5px] text-[#565A52]">
                        {card.artifactLinks.length} artifact{card.artifactLinks.length > 1 ? 's' : ''}
                      </span>
                    </div>

                    <ToolkitMicroWidget cardId={card.id} />

                    <h3 className="text-[18px] font-extrabold text-[#20231F] leading-snug mb-2.5">
                      {card.title}
                    </h3>

                    <ul className="space-y-1.5 text-[13.5px] text-[#565A52] mb-3.5">
                      {card.methods.map((method) => (
                        <li key={method} className="flex items-start gap-2">
                          <span
                            className="inline-block w-1.5 h-1.5 rounded-full bg-[#173F35] mt-2 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{method}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="font-data text-[11px] text-[#565A52] mb-3">
                      {card.tools.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#DAD4C4]">
                    <button
                      type="button"
                      onClick={() => toggleCard(card.id)}
                      aria-expanded={isOpen}
                      className="w-full min-h-[44px] flex items-center justify-between gap-2 text-left text-[12.5px] font-bold text-[#173F35] hover:text-[#112F27] cursor-pointer"
                    >
                      <span>{isOpen ? 'Hide Proof Artifact' : 'Inspect Proof Artifact'}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <m.div
                          initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: reduced ? 0 : 0.2, ease: EDITORIAL_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pt-2 pb-1 space-y-2.5">
                            <p className="text-[12.5px] leading-relaxed text-[#20231F]">
                              {card.proofSummary}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {card.artifactLinks.map((link) => {
                                const isExternal = link.kind === 'external';
                                return (
                                  <a
                                    key={link.label}
                                    href={resolveLinkHref(link)}
                                    target={isExternal ? '_blank' : undefined}
                                    rel={isExternal ? 'noopener noreferrer' : undefined}
                                    onClick={(e) => handleArtifactClick(e, link)}
                                    className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-[6px] bg-[#E6EEF9] border border-[#1D56B8]/30 font-data text-[11px] font-bold text-[#1D56B8] hover:border-[#1D56B8]"
                                  >
                                    <span>{link.label}</span>
                                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  </a>
                                );
                              })}
                            </div>
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                </article>
              );
            })}
          </div>

          <AssetPackBanner className="mt-6" />
        </SectionReveal>
      </div>
    </section>
  );
}
