import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { LINKEDIN_CASE_STUDY_META } from '../data/linkedinCaseStudy';
import { assetUrl, navigateToRoute, routeHref } from '../utils/routes';
import { PipCharacter } from './growth-pack/PipCharacter';
import { LabSectionHeader, MagneticButton, SectionReveal } from './MotionPrimitives';

export function CaseStudiesSection() {
  const reduced = useReducedMotion();

  return (
    <section id="case-studies" className="scroll-mt-24 py-14 sm:py-18 border-b border-[#DAD4C4]">
      <div className="lab-container px-4 sm:px-6 lg:px-10">
        <SectionReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-2">
            <LabSectionHeader
              eyebrow="06 / FLAGSHIP TEARDOWNS"
              title="Featured Growth Case Studies"
              intro="Deep, interactive growth work—each explicitly separating observed data, proposed experiment specs, and hypothetical simulation math."
            />
            <div className="hidden sm:flex items-center gap-2.5 pb-8 sm:pb-10 shrink-0">
              <PipCharacter pose="pointing" size={56} bubbleSide="left" />
              <span className="font-data text-[10.5px] font-bold uppercase tracking-[0.04em] text-[#173F35] max-w-[130px] leading-snug">
                Start with 01 or 02 below
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Case Study 01 — Flagship Lead Feature (7 cols asymmetric!) */}
            <article className="specimen-card specimen-card-interactive lg:col-span-7 overflow-hidden flex flex-col justify-between bg-[#FAF8F2]">
              <div>
                {/* Top Forest Header Band */}
                <div className="bg-[#173F35] text-[#F5F2E9] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#20231F]">
                  <span
                    style={{ viewTransitionName: 'cs-paradox-badge' }}
                    className="font-data text-[11px] font-bold tracking-[0.05em] uppercase text-[#D7ED91]"
                  >
                    CASE STUDY 01 · MONETIZATION &amp; PRICING RESEARCH
                  </span>
                  <span className="font-data text-[11px] px-2 py-0.5 rounded bg-[#112F27] text-[#F5D66E] border border-[#F5D66E]/35">
                    Interactive React App
                  </span>
                </div>

                {/* Custom Vector Preview Chart */}
                <div className="px-5 pt-5">
                  <div className="rounded-[10px] border border-[#DAD4C4] bg-[#F5F2E9] p-4">
                    <svg
                      viewBox="0 0 460 155"
                      className="w-full h-auto block"
                      role="img"
                      aria-label="Chart preview showing Indian student GenAI study adoption rising from 44% in 2023 to 84% in 2025 alongside INR 399 vs INR 199 break-even parity"
                    >
                      {/* Gridline */}
                      <line x1="20" y1="120" x2="250" y2="120" stroke="#DAD4C4" strokeWidth="1.5" />
                      {/* Trend line 44% -> 84% */}
                      <line
                        x1="54"
                        y1="96"
                        x2="210"
                        y2="42"
                        stroke="#173F35"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <circle cx="54" cy="96" r="6" fill="#F5F2E9" stroke="#173F35" strokeWidth="3" />
                      <text
                        x="54"
                        y="79"
                        textAnchor="middle"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="14"
                        fontWeight="700"
                        fill="#20231F"
                      >
                        44%
                      </text>
                      <text
                        x="54"
                        y="138"
                        textAnchor="middle"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="11"
                        fill="#565A52"
                      >
                        2023 [R1]
                      </text>

                      <circle cx="210" cy="42" r="7" fill="#173F35" />
                      <text
                        x="210"
                        y="25"
                        textAnchor="middle"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="15"
                        fontWeight="700"
                        fill="#173F35"
                      >
                        84%
                      </text>
                      <text
                        x="210"
                        y="138"
                        textAnchor="middle"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="11"
                        fontWeight="700"
                        fill="#20231F"
                      >
                        2025 [R1]
                      </text>

                      {/* Right Margin Parity Box */}
                      <rect
                        x="272"
                        y="16"
                        width="174"
                        height="122"
                        rx="10"
                        fill="#FAF8F2"
                        stroke="#20231F"
                        strokeWidth="1.5"
                      />
                      <text
                        x="286"
                        y="39"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="10.5"
                        fontWeight="700"
                        fill="#173F35"
                      >
                        INR 399 → INR 199
                      </text>
                      <text
                        x="286"
                        y="64"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="13"
                        fontWeight="700"
                        fill="#20231F"
                      >
                        4.01% Rev Parity
                      </text>
                      <text
                        x="286"
                        y="88"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="13"
                        fontWeight="700"
                        fill="#9E3E26"
                      >
                        4.62% Margin Parity
                      </text>
                      <rect x="286" y="102" width="146" height="22" rx="5" fill="#F5D66E" />
                      <text
                        x="359"
                        y="117"
                        textAnchor="middle"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="10.5"
                        fontWeight="700"
                        fill="#4A3500"
                      >
                        n = 0 Fieldwork Pending
                      </text>
                    </svg>
                  </div>
                </div>

                {/* Narrative Body */}
                <div className="p-5 sm:p-6">
                  <div className="inline-flex items-center px-2.5 py-1 rounded-[6px] bg-[#F5D66E] text-[#4A3500] font-data text-[11px] font-bold mb-3">
                    Secondary Research + Pricing Audit + Unit-Economics Simulator · n = 0
                  </div>

                  <h3
                    style={{ viewTransitionName: 'cs-paradox-title' }}
                    className="font-editorial text-[30px] sm:text-[34px] leading-tight text-[#20231F]"
                  >
                    The AI Subscription Paradox
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#20231F] font-medium">
                    Indian student GenAI study adoption jumped from 44% (2023) to 84% (2025), yet
                    global ₹1,950–₹2,399/mo tiers clash with ₹0 promo anchors and student budgets.
                  </p>

                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#565A52]">
                    Includes Dec 2026 India pricing audit across ChatGPT Go (₹399), Gemini (₹0
                    12-mo student promo), Claude &amp; Perplexity; 5 provisional student personas; 7
                    ICE-scored experiment specs; and an interactive INR revenue vs.
                    contribution-margin simulator.
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#DAD4C4] flex flex-wrap items-center justify-between gap-3">
                <MagneticButton
                  href={assetUrl('case-studies/ai-subscription-paradox/')}
                  className="group inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[9px] bg-[#173F35] text-[#F5F2E9] text-[13px] font-bold hover:bg-[#112F27] transition-colors"
                >
                  <span>Open Interactive Case Study</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#D7ED91] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </MagneticButton>

                <a
                  href="https://github.com/Om-54/ai-subscription-paradox"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-[44px] px-2 font-data text-[12px] font-bold text-[#173F35] hover:underline"
                >
                  <span>AI Paradox Repo</span>
                  <span className="sr-only"> — GitHub repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Case Study 02 — Native Interactive Case Study (5 cols asymmetric!) */}
            <article className="specimen-card specimen-card-interactive lg:col-span-5 overflow-hidden flex flex-col justify-between bg-[#FAF8F2]">
              <div>
                {/* Top Cobalt Header Band */}
                <div className="bg-[#1D56B8] text-[#F5F2E9] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#20231F]">
                  <span
                    style={{ viewTransitionName: 'cs-linkedin-badge' }}
                    className="font-data text-[11px] font-bold tracking-[0.05em] uppercase text-[#F5F2E9]"
                  >
                    CASE STUDY 02 · ACTIVATION &amp; GROWTH LOOPS
                  </span>
                  <span className="font-data text-[11px] px-2 py-0.5 rounded bg-[#E6EEF9] text-[#1D56B8] font-bold">
                    Native Interactive Teardown
                  </span>
                </div>

                {/* Custom Vector Loop Thumbnail */}
                <div className="px-5 pt-5">
                  <div
                    style={{ viewTransitionName: 'cs-linkedin-visual' }}
                    className="rounded-[10px] border border-[#DAD4C4] bg-[#F5F2E9] p-4"
                  >
                    <svg
                      viewBox="0 0 460 155"
                      className="w-full h-auto block"
                      role="img"
                      aria-label="LinkedIn retention loop showing Network to Content to Opportunities to Engagement feeding into a stronger network and 24-48h activation focus"
                    >
                      {/* Retention Cycle Nodes */}
                      <rect
                        x="18"
                        y="18"
                        width="112"
                        height="38"
                        rx="8"
                        fill="#E6EEF9"
                        stroke="#1D56B8"
                        strokeWidth="1.5"
                      />
                      <text
                        x="74"
                        y="41"
                        textAnchor="middle"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        fontSize="12"
                        fontWeight="800"
                        fill="#1D56B8"
                      >
                        1. Network
                      </text>

                      <path d="M 134 37 L 154 37" stroke="#20231F" strokeWidth="1.8" />
                      <rect
                        x="156"
                        y="18"
                        width="112"
                        height="38"
                        rx="8"
                        fill="#FAF8F2"
                        stroke="#20231F"
                        strokeWidth="1.4"
                      />
                      <text
                        x="212"
                        y="41"
                        textAnchor="middle"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        fontSize="12"
                        fontWeight="800"
                        fill="#20231F"
                      >
                        2. Content
                      </text>

                      <path d="M 212 58 L 212 78" stroke="#20231F" strokeWidth="1.8" />
                      <rect
                        x="156"
                        y="82"
                        width="112"
                        height="38"
                        rx="8"
                        fill="#DCECE2"
                        stroke="#173F35"
                        strokeWidth="1.5"
                      />
                      <text
                        x="212"
                        y="105"
                        textAnchor="middle"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        fontSize="12"
                        fontWeight="800"
                        fill="#173F35"
                      >
                        3. Opportunities
                      </text>

                      <path d="M 154 101 L 134 101" stroke="#20231F" strokeWidth="1.8" />
                      <rect
                        x="18"
                        y="82"
                        width="112"
                        height="38"
                        rx="8"
                        fill="#FCECE6"
                        stroke="#9E3E26"
                        strokeWidth="1.5"
                      />
                      <text
                        x="74"
                        y="105"
                        textAnchor="middle"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        fontSize="12"
                        fontWeight="800"
                        fill="#9E3E26"
                      >
                        4. Engagement
                      </text>

                      <path
                        d="M 74 80 L 74 60"
                        stroke="#1D56B8"
                        strokeWidth="1.8"
                        strokeDasharray="3 2"
                      />

                      {/* Right Experiment Highlight */}
                      <rect
                        x="284"
                        y="18"
                        width="162"
                        height="118"
                        rx="10"
                        fill="#FAF8F2"
                        stroke="#20231F"
                        strokeWidth="1.5"
                      />
                      <text
                        x="298"
                        y="40"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="10.5"
                        fontWeight="700"
                        fill="#1D56B8"
                      >
                        A/B EXPERIMENT SPEC
                      </text>
                      <text
                        x="298"
                        y="63"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        fontSize="12.5"
                        fontWeight="800"
                        fill="#20231F"
                      >
                        Goal-Based
                      </text>
                      <text
                        x="298"
                        y="79"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        fontSize="12.5"
                        fontWeight="800"
                        fill="#20231F"
                      >
                        Onboarding
                      </text>
                      <rect x="298" y="96" width="134" height="24" rx="5" fill="#E6EEF9" />
                      <text
                        x="365"
                        y="112"
                        textAnchor="middle"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="10.5"
                        fontWeight="700"
                        fill="#1D56B8"
                      >
                        24–48h Activation
                      </text>
                    </svg>
                  </div>
                </div>

                {/* Narrative Body */}
                <div className="p-5 sm:p-6">
                  <div className="inline-flex items-center px-2.5 py-1 rounded-[6px] bg-[#E6EEF9] text-[#1D56B8] font-data text-[11px] font-bold mb-3">
                    Independent Product Teardown · Proposed A/B Spec · Zero Fabricated Metrics
                  </div>

                  <h3
                    style={{ viewTransitionName: 'cs-linkedin-title' }}
                    className="font-editorial text-[28px] sm:text-[31px] leading-tight text-[#20231F]"
                  >
                    LinkedIn: A User Growth Case Study
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#20231F] font-medium">
                    Signup volume hides LinkedIn’s real leak: new users—especially students—arrive
                    with a specific career need and stall in a noisy, untailored feed before reaching
                    meaningful value.
                  </p>

                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#565A52]">
                    Includes North Star Metric tree (Meaningful Professional Connections &amp;
                    Engagement), interactive AARRR funnel + compounding loop, 7-step journey
                    friction map, 4 growth opportunities, and an interactive Goal-Based Onboarding
                    A/B prototype.
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#DAD4C4] flex flex-wrap items-center justify-between gap-3">
                <MagneticButton
                  href={routeHref('linkedin')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToRoute('linkedin', { reducedMotion: Boolean(reduced) });
                  }}
                  className="group inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[9px] bg-[#1D56B8] text-[#F5F2E9] text-[13px] font-bold hover:bg-[#174494] transition-colors"
                >
                  <span>Read Native Breakdown</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#F5F2E9] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </MagneticButton>

                <a
                  href={LINKEDIN_CASE_STUDY_META.notionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-[44px] px-2 font-data text-[12px] font-bold text-[#1D56B8] hover:underline"
                >
                  <span>Original Notion</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Case Study 03 — Compact Product & GTM Teardown */}
            <article className="editorial-card lg:col-span-12 p-5 sm:p-6 bg-[#FAF8F2]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[5px] bg-[#EBE6D7] border border-[#DAD4C4] font-data text-[11px] font-bold text-[#173F35]">
                      <Sparkles className="w-3 h-3" aria-hidden="true" />
                      <span>PRODUCT CONCEPT · HIRING-TECH</span>
                    </span>
                    <span className="font-data text-[11px] px-2.5 py-0.5 rounded-[5px] bg-[#DCD5F3] text-[#3B2B6E] font-semibold">
                      Tech Team Build · MGI Ideathon (5th) &amp; IIT Patna Finalist
                    </span>
                  </div>

                  <h3 className="font-editorial text-[26px] sm:text-[29px] leading-tight text-[#20231F]">
                    Hiring Wallah: Fixing Signal-to-Noise in Early-Career Recruitment
                  </h3>

                  <p className="mt-2 text-[14px] leading-relaxed text-[#565A52] max-w-3xl">
                    Built with my tech team as the live platform behind both our MGI Ideathon and
                    IIT Patna Startup Showdown entries. Benchmarked Naukri.com, LinkedIn, and Apna
                    around employer screening fatigue and slow hiring turnaround—packaging
                    positioning, two-sided GTM sequencing, and monetization logic into a live pitch.
                  </p>

                  <div className="mt-4">
                    <a
                      href="https://hiring-wallah-sih1632.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-[8px] bg-[#173F35] text-[#F5F2E9] text-[12.5px] font-bold hover:bg-[#112F27] transition-colors"
                    >
                      <span>Open Hiring Wallah Live</span>
                      <ArrowUpRight className="w-4 h-4 text-[#D7ED91]" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-2.5">
                  <div className="rounded-[9px] bg-[#F5F2E9] border border-[#DAD4C4] px-3.5 py-2.5 flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-1">
                    <span className="font-data text-[18px] font-bold text-[#173F35]">36 days</span>
                    <span className="font-data text-[11px] text-[#565A52]">
                      Pitch-deck benchmark*
                    </span>
                  </div>
                  <div className="rounded-[9px] bg-[#F5F2E9] border border-[#DAD4C4] px-3.5 py-2.5 flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-1">
                    <span className="font-data text-[18px] font-bold text-[#9E3E26]">75%+</span>
                    <span className="font-data text-[11px] text-[#565A52]">
                      Screening noise*
                    </span>
                  </div>
                  <div className="rounded-[9px] bg-[#F5F2E9] border border-[#DAD4C4] px-3.5 py-2.5 flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-1">
                    <span className="font-data text-[18px] font-bold text-[#1D56B8]">3 apps</span>
                    <span className="font-data text-[11px] text-[#565A52]">
                      Naukri · LI · Apna
                    </span>
                  </div>
                  <p className="col-span-3 lg:col-span-1 font-data text-[10.5px] leading-snug text-[#565A52] pt-0.5">
                    *Cited in candidate pitch concept; primary external source links are not archived in this repo.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
