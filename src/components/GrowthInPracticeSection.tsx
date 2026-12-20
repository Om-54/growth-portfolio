import { ShieldCheck } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { GROWTH_IN_PRACTICE_FUNNEL } from '../data/portfolioData';
import { useRecruiterMode } from '../utils/recruiterMode';
import { useOffscreenPause } from './growth-pack/GrowthPackWidgets';
import { LabSectionHeader, SectionReveal } from './MotionPrimitives';

const FLOW_DOTS = [
  { cy: 32, delay: '0s', fx: '860px', fy: '4px', color: '#D7ED91' },
  { cy: 52, delay: '0.65s', fx: '660px', fy: '-6px', color: '#FAF8F2' },
  { cy: 68, delay: '1.3s', fx: '860px', fy: '0px', color: '#F5D66E' },
  { cy: 86, delay: '1.95s', fx: '440px', fy: '-10px', color: '#DCECE2' },
  { cy: 44, delay: '2.55s', fx: '860px', fy: '10px', color: '#D7ED91' },
];

export function GrowthInPracticeSection() {
  const reduced = useReducedMotion();
  const { recruiterMode } = useRecruiterMode();
  const { ref, inView } = useOffscreenPause<HTMLElement>();
  const animateAmbient = inView && !reduced && !recruiterMode;

  return (
    <section
      ref={ref}
      data-in-view={inView ? 'true' : 'false'}
      id="growth-in-practice"
      className="scroll-mt-24 py-14 sm:py-18 border-b border-[#DAD4C4] bg-[#EBE6D7]/35"
    >
      <div className="lab-container px-4 sm:px-6 lg:px-10">
        <SectionReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
            <LabSectionHeader
              eyebrow="07 / GROWTH IN PRACTICE"
              title="Growth in Practice: Applying Funnel Thinking to This Portfolio"
              intro="Rather than pasting fake site analytics, here is how I map a recruiter's path across this static GitHub Pages portfolio—friction hypotheses, candidate signals, and why zero tracking scripts load right now."
            />
            <span className="font-data text-[10px] font-bold px-2.5 py-1 rounded-[5px] bg-[#FCECE6] text-[#9E3E26] border border-[#9E3E26]/30 self-start lg:self-auto mb-4 lg:mb-10 shrink-0">
              ILLUSTRATIVE MODEL · ZERO ACTIVE TRACKING
            </span>
          </div>

          {/* Animated Cascading Horizontal Funnel Band (GPU CSS dots, zero fake counts) */}
          <div className="mb-7 rounded-[12px] bg-[#173F35] border border-[#20231F] p-4 sm:p-5 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="font-data text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#D7ED91]">
                Illustrative Recruiter Journey Shape (Non-Measured)
              </span>
              <span className="font-data text-[10.5px] text-[#C9D6CE]">
                No real visitor counts · Pure structural model
              </span>
            </div>

            <svg
              viewBox="0 0 920 120"
              className="w-full h-auto block"
              role="img"
              aria-label="Illustrative four-stage recruiter funnel from Portfolio Visit to Case Study Exploration to Resume Review to Contact"
            >
              {/* 4 cascading bands spanning full width */}
              <polygon points="8,10 228,18 228,102 8,110" fill="#DCECE2" fillOpacity="0.22" stroke="#D7ED91" strokeWidth="1.25" />
              <polygon points="236,19 456,30 456,90 236,101" fill="#D7ED91" fillOpacity="0.2" stroke="#D7ED91" strokeWidth="1.25" />
              <polygon points="464,31 684,41 684,79 464,89" fill="#F5D66E" fillOpacity="0.22" stroke="#F5D66E" strokeWidth="1.25" />
              <polygon points="692,42 912,48 912,72 692,78" fill="#F1A58C" fillOpacity="0.28" stroke="#F1A58C" strokeWidth="1.25" />

              {/* Moving illustrative dots (paused off-screen & Recruiter Mode) */}
              {animateAmbient ? (
                FLOW_DOTS.map((dot, idx) => (
                  <circle
                    key={idx}
                    cx="20"
                    cy={dot.cy}
                    r="4"
                    fill={dot.color}
                    className="ambient-anim gl-funnel-dot"
                    style={
                      {
                        animationDelay: dot.delay,
                        '--fx': dot.fx,
                        '--fy': dot.fy,
                      } as React.CSSProperties
                    }
                  />
                ))
              ) : (
                <>
                  <circle cx="118" cy="60" r="3.5" fill="#D7ED91" />
                  <circle cx="346" cy="60" r="3.5" fill="#FAF8F2" />
                  <circle cx="574" cy="60" r="3.5" fill="#F5D66E" />
                  <circle cx="802" cy="60" r="3.5" fill="#F1A58C" />
                </>
              )}

              {/* Stage Labels */}
              <text x="118" y="56" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="700" fill="#FAF8F2">01 VISIT</text>
              <text x="118" y="74" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="#C9D6CE">&lt;10s Fit Check</text>

              <text x="346" y="56" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="700" fill="#FAF8F2">02 EXPLORE</text>
              <text x="346" y="74" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="#C9D6CE">Case Teardowns</text>

              <text x="574" y="56" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="700" fill="#FAF8F2">03 RESUME</text>
              <text x="574" y="74" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="#C9D6CE">Dates &amp; Scans</text>

              <text x="802" y="56" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="700" fill="#FAF8F2">04 CONTACT</text>
              <text x="802" y="74" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="#C9D6CE">Email / LinkedIn</text>
            </svg>
          </div>

          {/* Open Hairline Stage Breakdown */}
          <div className="divide-y divide-[#DAD4C4] border-y border-[#DAD4C4]">
            {GROWTH_IN_PRACTICE_FUNNEL.map((row) => (
              <div
                key={row.step}
                className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-5 items-start text-[13px] leading-relaxed"
              >
                <div className="md:col-span-3">
                  <span className="font-data text-[10.5px] font-bold text-[#1D56B8]">
                    STAGE {row.step}
                  </span>
                  <h3 className="text-[15.5px] font-extrabold text-[#20231F] mt-0.5">
                    {row.stage}
                  </h3>
                </div>
                <div className="md:col-span-3">
                  <span className="block font-data text-[10px] font-bold uppercase text-[#565A52] mb-0.5">
                    Goal &amp; Friction
                  </span>
                  <p className="text-[#20231F]">{row.goal}</p>
                  <p className="text-[#565A52] text-[12px] mt-0.5">{row.friction}</p>
                </div>
                <div className="md:col-span-3">
                  <span className="block font-data text-[10px] font-bold uppercase text-[#565A52] mb-0.5">
                    Candidate Signal (If Measured)
                  </span>
                  <p className="text-[#565A52]">{row.signal}</p>
                </div>
                <div className="md:col-span-3">
                  <span className="block font-data text-[10px] font-bold uppercase text-[#173F35] mb-0.5">
                    Built Design Response
                  </span>
                  <p className="text-[#173F35] font-medium">{row.builtResponse}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Honest Zero-Tracking Evaluation Strip */}
          <div className="mt-6 pt-5 flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex items-start gap-3 max-w-3xl">
              <ShieldCheck className="w-5 h-5 text-[#173F35] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-[13px] leading-relaxed text-[#20231F]">
                <strong>Verified Analytics Status: Zero scripts loaded.</strong>{' '}
                <span className="text-[#565A52]">
                  This site runs on static GitHub Pages with no cookies, consent banners, ad pixels,
                  or session replay. If aggregate measurement were ever added later, a cookieless
                  tracker (Plausible / Umami / Cloudflare Web Analytics, &lt;2 KB) would be chosen
                  over GA4 to avoid cross-site profiling on low-volume hiring traffic.
                </span>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
