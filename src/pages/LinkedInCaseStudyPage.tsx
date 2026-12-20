import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  Compass,
  Layers,
  Menu,
  ShieldAlert,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { ContactFooter } from '../components/ContactFooter';
import { LightbulbPrinciple, ReadingProgressBar } from '../components/growth-pack/GrowthPackWidgets';
import { NetworkEffectGraph } from '../components/linkedin/NetworkEffectGraph';
import { EDITORIAL_EASE, SectionReveal } from '../components/MotionPrimitives';
import { useRecruiterMode } from '../utils/recruiterMode';
import {
  AARRR_STAGES,
  ECOSYSTEM_PARTICIPANTS,
  EXPERIMENT_SPEC_DETAILS,
  GOAL_ONBOARDING_PRESETS,
  GROWTH_OPPORTUNITIES,
  LINKEDIN_CASE_STUDY_META,
  LINKEDIN_CONCLUSION,
  LINKEDIN_HERO_SNAPSHOT,
  MEASUREMENT_FLOW_CHAIN,
  MEASUREMENT_METRICS,
  NORTH_STAR_SPEC,
  OVERALL_GROWTH_LOOP,
  USER_JOURNEY_STEPS,
} from '../data/linkedinCaseStudy';
import { assetUrl, navigateToRoute, routeHref } from '../utils/routes';

const CASE_SECTIONS = [
  { id: 'overview', number: '01', label: 'Overview' },
  { id: 'north-star', number: '02', label: 'North Star' },
  { id: 'aarrr', number: '03', label: 'AARRR' },
  { id: 'journey', number: '04', label: 'Journey' },
  { id: 'experiment', number: '05', label: 'A/B Spec' },
  { id: 'metrics', number: '06', label: 'Metrics' },
] as const;

const PARTICIPANT_TONES = {
  cobalt: 'bg-[#E6EEF9]/65 border-[#1D56B8]/30 text-[#1D56B8]',
  mint: 'bg-[#DCECE2]/70 border-[#173F35]/25 text-[#173F35]',
  amber: 'bg-[#F5D66E]/45 border-[#4A3500]/20 text-[#4A3500]',
} as const;

export function LinkedInCaseStudyPage() {
  const reduced = useReducedMotion();
  const { recruiterMode, toggleRecruiterMode } = useRecruiterMode();
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeAarrrId, setActiveAarrrId] =
    useState<(typeof AARRR_STAGES)[number]['id']>('activation');
  const aarrrRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeLoopIndex, setActiveLoopIndex] = useState(3);
  const [activeJourneyStep, setActiveJourneyStep] = useState(2); // Highlights step 03 friction initially
  const [protoMode, setProtoMode] = useState<'control' | 'variant'>('variant');
  const [selectedGoalId, setSelectedGoalId] =
    useState<(typeof GOAL_ONBOARDING_PRESETS)[number]['id']>('internship');

  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(200, Math.round(window.innerHeight * 0.3));
      let current: string = CASE_SECTIONS[0].id;
      for (const sec of CASE_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    window.history.replaceState(null, '', `#${id}`);
  };

  const activeAarrr = AARRR_STAGES.find((s) => s.id === activeAarrrId) ?? AARRR_STAGES[1];
  const activeGoal =
    GOAL_ONBOARDING_PRESETS.find((g) => g.id === selectedGoalId) ?? GOAL_ONBOARDING_PRESETS[0];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F5F2E9] text-[#20231F]">
      <a
        href="#case-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-[8px] focus:bg-[#173F35] focus:text-[#F5F2E9] font-data text-xs font-bold"
      >
        Skip to case study content
      </a>

      {/* Sticky Case Study Sub-Navigation + Reading Progress Bar */}
      <header className="sticky top-0 z-40 bg-[#F5F2E9]/95 backdrop-blur-md border-b border-[#DAD4C4]">
        <div className="lab-container px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Back to Portfolio + Case Title */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href={routeHref('home')}
              onClick={(e) => {
                e.preventDefault();
                navigateToRoute('home', { reducedMotion: Boolean(reduced) });
              }}
              className="group inline-flex items-center gap-1.5 min-h-[44px] px-2 text-[12.5px] font-bold text-[#173F35] hover:underline shrink-0"
            >
              <ArrowLeft
                className="w-4 h-4 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Portfolio</span>
            </a>
            <span className="text-[#DAD4C4] hidden sm:inline lg:hidden xl:inline" aria-hidden="true">
              /
            </span>
            <span className="hidden sm:inline lg:hidden xl:inline text-[13.5px] font-extrabold text-[#20231F] whitespace-nowrap">
              LinkedIn Study
            </span>
          </div>

          {/* Center Section Jump Links (Desktop) */}
          <nav aria-label="Case study sections" className="hidden lg:flex items-center gap-3.5 xl:gap-4 h-full">
            {CASE_SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(sec.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative h-full inline-flex items-center text-[12px] transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#1D56B8] font-bold'
                      : 'text-[#565A52] font-medium hover:text-[#20231F]'
                  }`}
                >
                  <span className="font-data text-[10.5px] mr-1 opacity-75">{sec.number}</span>
                  <span>{sec.label}</span>
                  {isActive && (
                    <m.span
                      layoutId="linkedin-sec-nav"
                      transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#1D56B8] rounded-t-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Recruiter Mode + Next Study Link + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleRecruiterMode}
              aria-pressed={recruiterMode}
              className={`hidden md:inline-flex items-center gap-1.5 min-h-[38px] px-2.5 rounded-[8px] font-data text-[11px] font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                recruiterMode
                  ? 'bg-[#D7ED91] text-[#20231F] border-[#20231F]'
                  : 'bg-[#FAF8F2] text-[#20231F] border-[#DAD4C4] hover:border-[#173F35]'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{recruiterMode ? 'Exit Fast-Track' : 'Recruiter Mode'}</span>
            </button>

            <a
              href={assetUrl('case-studies/ai-subscription-paradox/')}
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-[8px] bg-[#173F35] text-[#F5F2E9] text-[12px] font-bold hover:bg-[#112F27] transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#D7ED91]" aria-hidden="true" />
              <span>Prev: AI Paradox</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle case study sections"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[9px] border border-[#20231F]/20 bg-[#FAF8F2] text-[#20231F] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* GPU-accelerated Reading Progress Track */}
        <ReadingProgressBar variant="linkedin" label="Case study reading progress" />

        {/* Mobile Section Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <m.nav
              initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.2, ease: EDITORIAL_EASE }}
              aria-label="Mobile case study sections"
              className="lg:hidden overflow-hidden border-t border-[#DAD4C4] bg-[#F5F2E9]"
            >
              <div className="px-4 py-3 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    toggleRecruiterMode();
                    setMobileMenuOpen(false);
                  }}
                  aria-pressed={recruiterMode}
                  className={`w-full flex items-center justify-center gap-2 min-h-[44px] px-3.5 rounded-[8px] border text-[13px] font-bold cursor-pointer ${
                    recruiterMode
                      ? 'bg-[#D7ED91] text-[#20231F] border-[#20231F]'
                      : 'bg-[#FAF8F2] text-[#20231F] border-[#20231F]/25'
                  }`}
                >
                  <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{recruiterMode ? 'Exit Fast-Track' : 'Recruiter Mode'}</span>
                </button>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {CASE_SECTIONS.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(sec.id);
                      }}
                      className={`flex items-center gap-2 min-h-[44px] px-3 rounded-[8px] border text-[12.5px] font-bold ${
                        activeSection === sec.id
                          ? 'bg-[#E6EEF9] border-[#1D56B8] text-[#1D56B8]'
                          : 'bg-[#FAF8F2] border-[#DAD4C4] text-[#20231F]'
                      }`}
                    >
                      <span className="font-data text-[11px]">{sec.number}</span>
                      <span>{sec.label}</span>
                    </a>
                  ))}
                </div>
                <a
                  href={assetUrl('case-studies/ai-subscription-paradox/')}
                  className="flex items-center justify-between min-h-[44px] px-3.5 rounded-[8px] bg-[#173F35] text-[#F5F2E9] text-[13px] font-bold"
                >
                  <span className="inline-flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4 text-[#D7ED91]" aria-hidden="true" />
                    <span>Previous Study: The AI Subscription Paradox</span>
                  </span>
                </a>
              </div>
            </m.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="case-main" className="flex-1">
        {/* Hero & Epistemic Banner */}
        <section className="lab-grid-surface relative overflow-hidden border-b border-[#DAD4C4] py-10 sm:py-14">
          <div className="lab-grid-backdrop absolute inset-0 pointer-events-none" aria-hidden="true" />
          <div className="lab-container relative px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Narrative & Core Thesis */}
              <div className="lg:col-span-7 min-w-0">
                <div
                  style={{ viewTransitionName: 'cs-linkedin-badge' }}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[7px] bg-[#E6EEF9] border border-[#1D56B8]/30 font-data text-[11px] font-bold tracking-[0.05em] uppercase text-[#1D56B8] mb-4"
                >
                  <span>{LINKEDIN_CASE_STUDY_META.statusBadge}</span>
                </div>

                <h1
                  style={{ viewTransitionName: 'cs-linkedin-title' }}
                  className="font-editorial case-display text-[#20231F]"
                >
                  {LINKEDIN_CASE_STUDY_META.title}
                </h1>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] text-[#565A52]">
                  <span>
                    By <strong className="text-[#20231F]">{LINKEDIN_CASE_STUDY_META.author}</strong>{' '}
                    · {LINKEDIN_CASE_STUDY_META.subtitle}
                  </span>
                  <span className="inline-flex items-center gap-1 font-data text-[12px] font-semibold text-[#173F35]">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>~6 min read</span>
                  </span>
                  <a
                    href={LINKEDIN_CASE_STUDY_META.notionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-data text-[12px] font-bold text-[#1D56B8] hover:underline"
                  >
                    <span>View Original Notion Write-Up</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                {/* Epistemic Honesty Notice */}
                <div className="mt-6 rounded-[12px] bg-[#FAF8F2] border border-[#F5D66E] p-4 flex items-start gap-3">
                  <AlertTriangle
                    className="w-4 h-4 text-[#9E3E26] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-[13px] leading-relaxed text-[#20231F]">
                    <strong className="font-data text-[11px] uppercase tracking-[0.04em] text-[#4A3500] bg-[#F5D66E] px-1.5 py-0.5 rounded mr-2">
                      Epistemic Boundary
                    </strong>
                    {LINKEDIN_CASE_STUDY_META.disclaimer}
                  </p>
                </div>

                {/* Core Thesis Callout */}
                <div className="mt-6 rounded-[14px] bg-[#173F35] text-[#F5F2E9] border-[1.5px] border-[#20231F] p-5 sm:p-6 shadow-[4px_4px_0_rgba(32,35,31,0.1)]">
                  <div className="font-data text-[11px] font-bold uppercase tracking-[0.06em] text-[#D7ED91] mb-1.5">
                    Core Teardown Thesis
                  </div>
                  <p className="font-editorial text-[24px] sm:text-[28px] leading-[1.2] text-[#F5F2E9]">
                    {LINKEDIN_CASE_STUDY_META.coreThesis}
                  </p>
                </div>
              </div>

              {/* Right Column: Teardown Snapshot Specimen Card */}
              <aside
                aria-label="Case study teardown snapshot"
                style={{ viewTransitionName: 'cs-linkedin-visual' }}
                className="lg:col-span-5 specimen-card p-5 bg-[#FAF8F2]"
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DAD4C4]">
                  <span className="font-data text-[11px] font-bold tracking-[0.05em] uppercase text-[#1D56B8]">
                    {LINKEDIN_HERO_SNAPSHOT.cardCode}
                  </span>
                  <span className="font-data text-[11px] text-[#565A52]">
                    {LINKEDIN_HERO_SNAPSHOT.cardTitle}
                  </span>
                </div>

                <div className="mt-3 divide-y divide-[#DAD4C4]">
                  {LINKEDIN_HERO_SNAPSHOT.rows.map((row) => (
                    <a
                      key={row.label}
                      href={row.sectionHref}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(row.sectionHref.replace('#', ''));
                      }}
                      className="block py-2.5 group hover:bg-[#EBE6D7]/45 -mx-2 px-2 rounded-[7px] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-data text-[11px] font-bold uppercase text-[#565A52]">
                          {row.label}
                        </span>
                        <span className="font-data text-[11px] text-[#1D56B8] group-hover:underline">
                          Jump ↓
                        </span>
                      </div>
                      <div className="text-[14px] font-extrabold text-[#20231F] mt-0.5 group-hover:text-[#173F35]">
                        {row.value}
                      </div>
                      <p className="text-[12px] leading-snug text-[#565A52] mt-0.5">
                        {row.detail}
                      </p>
                    </a>
                  ))}
                </div>

                <div className="mt-3 pt-3 border-t border-[#DAD4C4]">
                  <div className="font-data text-[11px] font-bold uppercase text-[#173F35] mb-2">
                    Proposed Causal Flow
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {LINKEDIN_HERO_SNAPSHOT.measurementFlow.map((step, i) => (
                      <span key={step} className="inline-flex items-center gap-1">
                        <span className="px-2 py-0.5 rounded-[5px] bg-[#E6EEF9] border border-[#1D56B8]/25 font-data text-[11px] font-bold text-[#1D56B8]">
                          {step}
                        </span>
                        {i < LINKEDIN_HERO_SNAPSHOT.measurementFlow.length - 1 && (
                          <ArrowRight
                            className="w-3 h-3 text-[#565A52] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 60-Second Recruiter Executive Summary & Methodology Note */}
        <section
          aria-label="60-second recruiter executive summary"
          className="bg-[#EBE6D7]/55 border-b border-[#DAD4C4] py-8"
        >
          <div className="lab-container px-4 sm:px-6 lg:px-10 space-y-4">
            <div className="specimen-card p-5 sm:p-6 bg-[#FAF8F2]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DAD4C4]">
                <div className="inline-flex items-center gap-2 font-data text-[11px] font-bold uppercase tracking-[0.05em] text-[#173F35]">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                  <span>60-Second Recruiter Executive Summary</span>
                </div>
                <span className="font-data text-[11px] text-[#565A52]">
                  Independent teardown · ~6 min read
                </span>
              </div>

              <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-0 lg:divide-x lg:divide-[#DAD4C4] pt-4">
                {[
                  {
                    label: 'Problem',
                    tone: 'text-[#9E3E26]',
                    text: 'New users—especially students—arrive with career intent but stall in competing prompts and a noisy feed.',
                  },
                  {
                    label: 'North Star',
                    tone: 'text-[#173F35]',
                    text: 'Meaningful Professional Connections & Engagement (chosen over raw account signups).',
                  },
                  {
                    label: 'Key Insight',
                    tone: 'text-[#1D56B8]',
                    text: 'Acquisition is rarely the constraint; time-to-first-useful-value drives downstream retention & invites.',
                  },
                  {
                    label: 'Proposed A/B Spec',
                    tone: 'text-[#1D56B8]',
                    text: 'Goal-Based Onboarding asking “What are you here to achieve?” to tailor a 4-step first-session path.',
                  },
                  {
                    label: 'Guardrails',
                    tone: 'text-[#4A3500]',
                    text: 'Pair 24–48h Activation with Onboarding Completion, Step Abandonment & early feed relevance.',
                  },
                ].map((cell, idx) => (
                  <div
                    key={cell.label}
                    className={idx === 0 ? 'lg:pr-4' : idx === 4 ? 'lg:pl-4' : 'lg:px-4'}
                  >
                    <dt className={`font-data text-[10.5px] font-bold uppercase mb-1 ${cell.tone}`}>
                      {cell.label}
                    </dt>
                    <dd className="text-[12.5px] leading-snug text-[#20231F]">{cell.text}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-[11px] bg-[#FAF8F2] border border-[#DAD4C4] px-4 py-3 flex items-start gap-2.5 text-[12.5px] text-[#565A52]">
              <BookOpen className="w-4 h-4 text-[#173F35] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong className="text-[#20231F]">Research Methodology Note:</strong> Qualitative
                product walkthrough and structural teardown of publicly observable onboarding
                surfaces and multi-sided network dynamics. Zero proprietary LinkedIn data,
                fabricated lift claims, or unverified metrics are included.
              </p>
            </div>
          </div>
        </section>

        {/* 01 / Product Overview & Multi-Sided Ecosystem */}
        <section id="overview" className="scroll-mt-20 py-12 sm:py-16 border-b border-[#DAD4C4]">
          <div className="lab-container px-4 sm:px-6 lg:px-10">
            <SectionReveal>
              <div className="font-data text-[11px] font-bold uppercase tracking-[0.06em] text-[#1D56B8] mb-2">
                01 / PRODUCT OVERVIEW &amp; ECOSYSTEM
              </div>
              <h2 className="font-editorial section-heading text-[#20231F] mb-3">
                A Multi-Sided Career Network Powered by Professional Identity
              </h2>
              <p className="text-[15.5px] leading-[1.65] text-[#565A52] max-w-3xl mb-8">
                LinkedIn connects students, professionals, recruiters, and companies inside one
                global network—combining digital career profiles, job discovery, industry insights,
                and talent/brand solutions.
              </p>

              {/* Multi-Sided Ecosystem Cards + Visual Vector Triangle */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5 specimen-card p-5 bg-[#FAF8F2]">
                  <div className="font-data text-[11px] font-bold uppercase text-[#173F35] mb-3">
                    Ecosystem Value Exchange
                  </div>
                  <svg
                    viewBox="0 0 360 250"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Multi-sided LinkedIn ecosystem connecting Students and Professionals, Recruiters and Companies, and the Shared Knowledge Graph"
                  >
                    {/* Triangle Connectors */}
                    <line
                      x1="180"
                      y1="56"
                      x2="78"
                      y2="190"
                      stroke="#1D56B8"
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />
                    <line
                      x1="180"
                      y1="56"
                      x2="282"
                      y2="190"
                      stroke="#173F35"
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />
                    <line
                      x1="90"
                      y1="202"
                      x2="270"
                      y2="202"
                      stroke="#20231F"
                      strokeWidth="2"
                    />

                    {/* Top Node: Individuals */}
                    <rect
                      x="92"
                      y="16"
                      width="176"
                      height="44"
                      rx="10"
                      fill="#E6EEF9"
                      stroke="#1D56B8"
                      strokeWidth="1.6"
                    />
                    <text
                      x="180"
                      y="36"
                      textAnchor="middle"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontSize="12"
                      fontWeight="800"
                      fill="#1D56B8"
                    >
                      Students &amp; Professionals
                    </text>
                    <text
                      x="180"
                      y="51"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="10"
                      fill="#20231F"
                    >
                      Profiles · Skills · Career Intent
                    </text>

                    {/* Bottom Left: Companies */}
                    <rect
                      x="12"
                      y="176"
                      width="156"
                      height="48"
                      rx="10"
                      fill="#DCECE2"
                      stroke="#173F35"
                      strokeWidth="1.6"
                    />
                    <text
                      x="90"
                      y="197"
                      textAnchor="middle"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontSize="12"
                      fontWeight="800"
                      fill="#173F35"
                    >
                      Recruiters &amp; Firms
                    </text>
                    <text
                      x="90"
                      y="212"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="10"
                      fill="#20231F"
                    >
                      Hiring · Talent · Ads
                    </text>

                    {/* Bottom Right: Knowledge Graph */}
                    <rect
                      x="192"
                      y="176"
                      width="156"
                      height="48"
                      rx="10"
                      fill="#F5D66E"
                      stroke="#20231F"
                      strokeWidth="1.5"
                    />
                    <text
                      x="270"
                      y="197"
                      textAnchor="middle"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontSize="12"
                      fontWeight="800"
                      fill="#20231F"
                    >
                      Knowledge &amp; Feed
                    </text>
                    <text
                      x="270"
                      y="212"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="10"
                      fill="#4A3500"
                    >
                      Posts · Trends · Signals
                    </text>

                    {/* Center Label */}
                    <circle
                      cx="180"
                      cy="138"
                      r="34"
                      fill="#FAF8F2"
                      stroke="#20231F"
                      strokeWidth="1.4"
                    />
                    <text
                      x="180"
                      y="135"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="10"
                      fontWeight="700"
                      fill="#173F35"
                    >
                      GLOBAL
                    </text>
                    <text
                      x="180"
                      y="148"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="10"
                      fontWeight="700"
                      fill="#1D56B8"
                    >
                      GRAPH
                    </text>
                  </svg>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 gap-4">
                  {ECOSYSTEM_PARTICIPANTS.map((part) => (
                    <article
                      key={part.id}
                      className="editorial-card p-4 sm:p-5 bg-[#FAF8F2] flex flex-col gap-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-[17px] font-extrabold text-[#20231F]">{part.title}</h3>
                        <span
                          className={`px-2.5 py-0.5 rounded-[5px] border font-data text-[11px] font-bold ${PARTICIPANT_TONES[part.tone]}`}
                        >
                          {part.roleBadge}
                        </span>
                      </div>
                      <p className="text-[13.5px] leading-relaxed text-[#565A52]">
                        {part.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {part.actions.map((act) => (
                          <span
                            key={act}
                            className="px-2 py-0.5 rounded-[5px] bg-[#F5F2E9] border border-[#DAD4C4] font-data text-[11px] text-[#20231F]"
                          >
                            {act}
                          </span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* Interactive 5-Node Network Effect Graph */}
              <NetworkEffectGraph />
            </SectionReveal>
          </div>
        </section>

        {/* 02 / North Star Metric Tree */}
        <section id="north-star" className="scroll-mt-20 py-12 sm:py-16 border-b border-[#DAD4C4]">
          <div className="lab-container px-4 sm:px-6 lg:px-10">
            <SectionReveal>
              <div className="font-data text-[11px] font-bold uppercase tracking-[0.06em] text-[#1D56B8] mb-2">
                02 / NORTH STAR METRIC TREE
              </div>
              <h2 className="font-editorial section-heading text-[#20231F] mb-6">
                Why Signups Alone Are Not Growth
              </h2>

              {/* Central Anchor Node */}
              <div className="rounded-[16px] bg-[#173F35] text-[#F5F2E9] border-[1.5px] border-[#20231F] p-6 sm:p-8 mb-6 shadow-[4px_4px_0_rgba(32,35,31,0.1)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-6">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#D7ED91] text-[#20231F] font-data text-[11px] font-bold uppercase mb-3">
                      <Target className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Proposed North Star Metric</span>
                    </div>
                    <h3 className="font-editorial text-[30px] sm:text-[36px] leading-tight text-[#F5F2E9]">
                      {NORTH_STAR_SPEC.metric}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-[#C9D6CE]">
                      {NORTH_STAR_SPEC.whyItMatters}
                    </p>
                  </div>

                  <div className="lg:col-span-6 space-y-3 rounded-[12px] bg-[#112F27] border border-[#F5F2E9]/15 p-4 sm:p-5 text-[13.5px] leading-relaxed">
                    <div>
                      <div className="font-data text-[11px] font-bold uppercase text-[#F1A58C] mb-1">
                        Why not raw account creation?
                      </div>
                      <p className="text-[#F5F2E9]">{NORTH_STAR_SPEC.whyNotSignups}</p>
                    </div>
                    <div className="pt-3 border-t border-[#F5F2E9]/12">
                      <div className="font-data text-[11px] font-bold uppercase text-[#D7ED91] mb-1">
                        Analytical Reasoning
                      </div>
                      <p className="text-[#C9D6CE]">{NORTH_STAR_SPEC.reasoningQuote}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 6 Supporting Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {NORTH_STAR_SPEC.supportingMetrics.map((m, idx) => (
                  <article key={m.title} className="editorial-card p-4 sm:p-5 bg-[#FAF8F2]">
                    <span className="font-data text-[11px] font-bold text-[#1D56B8]">
                      INPUT METRIC 0{idx + 1}
                    </span>
                    <h4 className="text-[16px] font-extrabold text-[#20231F] mt-1 leading-snug">
                      {m.title}
                    </h4>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#565A52]">{m.rationale}</p>
                  </article>
                ))}
              </div>
            </SectionReveal>
          </div>
        </section>

        {/* 03 / Interactive AARRR Funnel & Overall Growth Loop */}
        <section id="aarrr" className="scroll-mt-20 py-12 sm:py-16 border-b border-[#DAD4C4]">
          <div className="lab-container px-4 sm:px-6 lg:px-10">
            <SectionReveal>
              <div className="font-data text-[11px] font-bold uppercase tracking-[0.06em] text-[#1D56B8] mb-2">
                03 / AARRR FUNNEL &amp; COMPOUNDING LOOP
              </div>
              <h2 className="font-editorial section-heading text-[#20231F] mb-6">
                Five Stages Feeding One Self-Reinforcing Network Loop
              </h2>

              {/* Interactive AARRR Stage Tabs */}
              <div
                role="tablist"
                aria-label="AARRR funnel stages"
                className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-5"
              >
                {AARRR_STAGES.map((stage, idx) => {
                  const isActive = stage.id === activeAarrrId;
                  return (
                    <button
                      key={stage.id}
                      ref={(el) => {
                        aarrrRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`aarrr-tab-${stage.id}`}
                      aria-controls={`aarrr-panel-${stage.id}`}
                      tabIndex={isActive ? 0 : -1}
                      aria-selected={isActive}
                      onClick={() => setActiveAarrrId(stage.id)}
                      onKeyDown={(e) => {
                        let nextIdx: number | null = null;
                        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % AARRR_STAGES.length;
                        else if (e.key === 'ArrowLeft')
                          nextIdx = (idx - 1 + AARRR_STAGES.length) % AARRR_STAGES.length;
                        else if (e.key === 'Home') nextIdx = 0;
                        else if (e.key === 'End') nextIdx = AARRR_STAGES.length - 1;

                        if (nextIdx !== null) {
                          e.preventDefault();
                          setActiveAarrrId(AARRR_STAGES[nextIdx].id);
                          window.requestAnimationFrame(() => {
                            aarrrRefs.current[nextIdx]?.focus();
                          });
                        }
                      }}
                      className={`min-h-[48px] px-3 py-2.5 rounded-[10px] border text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#1D56B8] text-[#F5F2E9] border-[#20231F]'
                          : 'bg-[#FAF8F2] text-[#20231F] border-[#DAD4C4] hover:border-[#1D56B8]'
                      }`}
                    >
                      <span
                        className={`font-data text-[11px] font-bold block ${
                          isActive ? 'text-[#E6EEF9]' : 'text-[#565A52]'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span className="text-[14px] font-extrabold">{stage.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active AARRR Inspector */}
              <div className="specimen-card p-5 sm:p-7 bg-[#FAF8F2] mb-8">
                <AnimatePresence mode="wait">
                  <m.div
                    key={activeAarrr.id}
                    id={`aarrr-panel-${activeAarrr.id}`}
                    role="tabpanel"
                    aria-labelledby={`aarrr-tab-${activeAarrr.id}`}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: reduced ? 0 : 0.18, ease: EDITORIAL_EASE }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                  >
                    <div className="lg:col-span-7">
                      <span className="font-data text-[11px] font-bold uppercase text-[#1D56B8]">
                        STAGE {activeAarrr.step} · {activeAarrr.label.toUpperCase()}
                      </span>
                      <h3 className="text-[20px] sm:text-[23px] font-extrabold text-[#20231F] mt-1 leading-snug">
                        {activeAarrr.headline}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-[#565A52]">
                        {activeAarrr.mechanism}
                      </p>

                      {activeAarrr.loopSequence && (
                        <div className="mt-4 pt-4 border-t border-[#DAD4C4]">
                          <div className="font-data text-[11px] font-bold uppercase text-[#173F35] mb-2">
                            Compounding Retention Cycle
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            {activeAarrr.loopSequence.map((node, i) => (
                              <span key={node} className="inline-flex items-center gap-1.5">
                                <span className="px-2.5 py-1 rounded-[6px] bg-[#DCECE2] border border-[#173F35]/20 font-data text-[11px] font-bold text-[#173F35]">
                                  {node}
                                </span>
                                {i < activeAarrr.loopSequence!.length - 1 && (
                                  <ArrowRight className="w-3.5 h-3.5 text-[#565A52]" aria-hidden="true" />
                                )}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-5 rounded-[12px] bg-[#E6EEF9]/75 border border-[#1D56B8]/30 p-4 sm:p-5">
                      <div className="font-data text-[11px] font-bold uppercase tracking-[0.05em] text-[#1D56B8] mb-2">
                        {activeAarrr.insightLabel}
                      </div>
                      <p className="text-[14px] leading-relaxed font-semibold text-[#20231F]">
                        {activeAarrr.growthInsight}
                      </p>
                    </div>
                  </m.div>
                </AnimatePresence>
              </div>

              {/* Overall 8-Step Interactive Growth Loop */}
              <div className="rounded-[14px] bg-[#EBE6D7]/65 border border-[#DAD4C4] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <div className="font-data text-[11px] font-bold uppercase text-[#173F35]">
                      Overall Platform Growth Loop (Click step to trace causal chain)
                    </div>
                    <p className="text-[13px] text-[#565A52] mt-0.5">
                      As the network expands, members access richer content and opportunities—driving
                      retention and organic invites simultaneously.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {OVERALL_GROWTH_LOOP.map((stepText, idx) => {
                    const isFocused = idx === activeLoopIndex;
                    const isDownstream =
                      idx === (activeLoopIndex + 1) % OVERALL_GROWTH_LOOP.length;
                    return (
                      <button
                        key={stepText}
                        type="button"
                        onClick={() => setActiveLoopIndex(idx)}
                        aria-pressed={isFocused}
                        className={`min-h-[56px] p-3 rounded-[9px] border text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                          isFocused
                            ? 'bg-[#173F35] text-[#F5F2E9] border-[#20231F]'
                            : isDownstream
                            ? 'bg-[#D7ED91]/55 text-[#20231F] border-[#173F35]'
                            : 'bg-[#FAF8F2] text-[#20231F] border-[#DAD4C4] hover:border-[#173F35]'
                        }`}
                      >
                        <div>
                          <span
                            className={`font-data text-[11px] font-bold block ${
                              isFocused ? 'text-[#D7ED91]' : 'text-[#565A52]'
                            }`}
                          >
                            LOOP 0{idx + 1}
                            {isDownstream ? ' · NEXT' : ''}
                          </span>
                          <span className="text-[13px] font-bold leading-snug">{stepText}</span>
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 shrink-0 ${
                            isFocused ? 'text-[#D7ED91]' : 'text-[#565A52]'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </SectionReveal>
          </div>
        </section>

        {/* 04 / 7-Step Key User Journey & 4 Growth Opportunities */}
        <section id="journey" className="scroll-mt-20 py-12 sm:py-16 border-b border-[#DAD4C4]">
          <div className="lab-container px-4 sm:px-6 lg:px-10">
            <SectionReveal>
              <div className="font-data text-[11px] font-bold uppercase tracking-[0.06em] text-[#1D56B8] mb-2">
                04 / KEY USER JOURNEY &amp; FRICTION GAPS
              </div>
              <h2 className="font-editorial section-heading text-[#20231F] mb-3">
                Tracing Where First-Time Students Stall Before Value
              </h2>
              <p className="text-[15px] leading-relaxed text-[#565A52] max-w-3xl mb-6">
                Every journey begins with a career need (internship, job, connections, or industry
                learning). Inspect steps 03 and 04 below to see where unguided onboarding creates
                friction.
              </p>

              {/* Interactive 7-Step Journey Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-4">
                {USER_JOURNEY_STEPS.map((step, idx) => {
                  const isSelected = idx === activeJourneyStep;
                  const hasFriction = Boolean(step.frictionFlag);
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => setActiveJourneyStep(idx)}
                      aria-pressed={isSelected}
                      className={`min-h-[64px] p-2.5 rounded-[9px] border text-left transition-colors cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#20231F] text-[#F5F2E9] border-[#20231F]'
                          : hasFriction
                          ? 'bg-[#FCECE6] text-[#20231F] border-[#9E3E26]/40 hover:border-[#9E3E26]'
                          : 'bg-[#FAF8F2] text-[#20231F] border-[#DAD4C4] hover:border-[#173F35]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`font-data text-[11px] font-bold ${
                            isSelected
                              ? 'text-[#D7ED91]'
                              : hasFriction
                              ? 'text-[#9E3E26]'
                              : 'text-[#565A52]'
                          }`}
                        >
                          {step.number}
                        </span>
                        {hasFriction && (
                          <span
                            className={`font-data text-[11px] font-bold ${
                              isSelected ? 'text-[#F1A58C]' : 'text-[#9E3E26]'
                            }`}
                          >
                            Leak
                          </span>
                        )}
                      </div>
                      <span className="text-[12.5px] font-extrabold leading-tight">
                        {step.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Journey Step Detail */}
              <div className="specimen-card p-5 bg-[#FAF8F2] mb-10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-data text-[11px] font-bold uppercase text-[#173F35]">
                    STEP {USER_JOURNEY_STEPS[activeJourneyStep].number} ·{' '}
                    {USER_JOURNEY_STEPS[activeJourneyStep].title.toUpperCase()}
                  </span>
                  {USER_JOURNEY_STEPS[activeJourneyStep].frictionFlag && (
                    <span className="px-2.5 py-0.5 rounded-[5px] bg-[#FCECE6] border border-[#9E3E26]/30 font-data text-[11px] font-bold text-[#9E3E26]">
                      Observed Friction Point
                    </span>
                  )}
                </div>
                <p className="text-[15px] font-semibold text-[#20231F]">
                  {USER_JOURNEY_STEPS[activeJourneyStep].summary}
                </p>
                {USER_JOURNEY_STEPS[activeJourneyStep].frictionFlag && (
                  <p className="mt-2.5 text-[13.5px] font-medium text-[#9E3E26]">
                    {USER_JOURNEY_STEPS[activeJourneyStep].frictionFlag}
                  </p>
                )}
              </div>

              {/* 4 Growth Opportunities */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="text-[19px] sm:text-[21px] font-extrabold text-[#20231F]">
                  Four Growth Opportunities Identified
                </h3>
                <LightbulbPrinciple principle="hicks" tone="light" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {GROWTH_OPPORTUNITIES.map((opp) => (
                  <article key={opp.number} className="editorial-card p-5 bg-[#FAF8F2]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span className="font-data text-[11px] font-bold text-[#1D56B8]">
                        OPPORTUNITY {opp.number}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-[5px] bg-[#E6EEF9] text-[#1D56B8] font-data text-[11px] font-semibold">
                        {opp.behavioralLens}
                      </span>
                    </div>

                    <h4 className="text-[17px] font-extrabold text-[#20231F] leading-snug mb-2">
                      {opp.title}
                    </h4>

                    <p className="text-[13.5px] leading-relaxed text-[#565A52] mb-3">
                      <strong className="text-[#20231F]">Friction:</strong> {opp.problem}
                    </p>

                    <div className="rounded-[8px] bg-[#DCECE2]/55 border border-[#173F35]/20 p-3 text-[13px] leading-relaxed text-[#173F35]">
                      <strong>Opportunity:</strong> {opp.opportunity}
                    </div>
                  </article>
                ))}
              </div>

              <div className="rounded-[12px] bg-[#E6EEF9]/70 border border-[#1D56B8]/30 p-5">
                <div className="font-data text-[11px] font-bold uppercase text-[#1D56B8] mb-1">
                  Key Observation
                </div>
                <p className="text-[14.5px] leading-relaxed text-[#20231F]">
                  The common thread across all four gaps is <strong>reaching value faster</strong>.
                  Shortening the space between “new user signs up” and “new user finds something
                  genuinely useful” via guided, personalized onboarding can improve{' '}
                  <strong>activation, engagement, and retention</strong> together.
                </p>
              </div>
            </SectionReveal>
          </div>
        </section>

        {/* 05 / Interactive Proposed Experiment Spec: Goal-Based Onboarding */}
        <section id="experiment" className="scroll-mt-20 py-12 sm:py-16 border-b border-[#DAD4C4]">
          <div className="lab-container px-4 sm:px-6 lg:px-10">
            <SectionReveal>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-data text-[11px] font-bold uppercase tracking-[0.06em] text-[#1D56B8]">
                  05 / PROPOSED GROWTH EXPERIMENT
                </span>
                <span className="px-2.5 py-1 rounded-[6px] bg-[#F5D66E] text-[#4A3500] font-data text-[11px] font-bold">
                  {EXPERIMENT_SPEC_DETAILS.status}
                </span>
              </div>

              <h2 className="font-editorial section-heading text-[#20231F] mb-6">
                {EXPERIMENT_SPEC_DETAILS.title}
              </h2>

              {/* Observation & Hypothesis */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="editorial-card p-5 bg-[#FAF8F2]">
                  <div className="font-data text-[11px] font-bold uppercase text-[#9E3E26] mb-1.5">
                    Observation
                  </div>
                  <p className="text-[14px] leading-relaxed text-[#20231F]">
                    {EXPERIMENT_SPEC_DETAILS.observation}
                  </p>
                </div>

                <div className="editorial-card p-5 bg-[#DCECE2]/45 border-[#173F35]/25">
                  <div className="font-data text-[11px] font-bold uppercase text-[#173F35] mb-1.5">
                    Falsifiable Hypothesis
                  </div>
                  <p className="text-[14px] leading-relaxed text-[#20231F]">
                    {EXPERIMENT_SPEC_DETAILS.hypothesis}
                  </p>
                </div>
              </div>

              {/* Interactive Control vs. Variant Prototype */}
              <div className="specimen-card p-5 sm:p-7 bg-[#FAF8F2] mb-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#DAD4C4]">
                  <div>
                    <div className="font-data text-[11px] font-bold uppercase text-[#173F35]">
                      Interactive First-Session Wireframe Switcher
                    </div>
                    <p className="text-[13px] text-[#565A52] mt-0.5">
                      Toggle between the generic post-signup state (Control) and Goal-Based
                      Onboarding (Variant).
                    </p>
                  </div>

                  <div
                    role="group"
                    aria-label="Experiment prototype mode"
                    className="inline-flex rounded-[9px] border border-[#20231F] bg-[#EBE6D7] p-1 gap-1 self-start"
                  >
                    <button
                      type="button"
                      onClick={() => setProtoMode('control')}
                      aria-pressed={protoMode === 'control'}
                      className={`min-h-[40px] px-3.5 rounded-[6px] text-[12.5px] font-bold cursor-pointer transition-colors ${
                        protoMode === 'control'
                          ? 'bg-[#20231F] text-[#F5F2E9]'
                          : 'text-[#565A52] hover:text-[#20231F]'
                      }`}
                    >
                      Control (Existing)
                    </button>
                    <button
                      type="button"
                      onClick={() => setProtoMode('variant')}
                      aria-pressed={protoMode === 'variant'}
                      className={`min-h-[40px] px-3.5 rounded-[6px] text-[12.5px] font-bold cursor-pointer transition-colors ${
                        protoMode === 'variant'
                          ? 'bg-[#1D56B8] text-[#F5F2E9]'
                          : 'text-[#565A52] hover:text-[#20231F]'
                      }`}
                    >
                      Variant (Goal-Based)
                    </button>
                  </div>
                </div>

                <div className="pt-5">
                  {protoMode === 'control' ? (
                    <div className="rounded-[12px] border border-[#9E3E26]/35 bg-[#FCECE6]/45 p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-data text-[11px] font-bold uppercase text-[#9E3E26]">
                          CONTROL · UNGUIDED POST-SIGNUP LANDING
                        </span>
                        <span className="font-data text-[11px] text-[#9E3E26]">
                          Risk: Paradox of Choice (Hick&apos;s Law)
                        </span>
                      </div>
                      <p className="text-[14px] text-[#20231F] font-medium">
                        After creating an account, a student sees multiple competing prompts at once
                        without prioritization around why they joined:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {[
                          {
                            title: 'Multiple Unranked Profile Prompts',
                            note: 'Competing setup sections shown without clear priority or payoff',
                          },
                          {
                            title: 'Broad People Suggestions',
                            note: 'Mixed contacts beyond target career domain',
                          },
                          {
                            title: 'Untailored Home Feed',
                            note: 'General posts mixed with ads before intent is set',
                          },
                          {
                            title: 'Generic Jobs Tab',
                            note: 'Requires manual filtering before useful matches appear',
                          },
                        ].map((box) => (
                          <div
                            key={box.title}
                            className="rounded-[9px] bg-[#FAF8F2] border border-[#DAD4C4] p-3.5"
                          >
                            <div className="text-[13.5px] font-extrabold text-[#20231F]">
                              {box.title}
                            </div>
                            <p className="mt-1 text-[12px] text-[#565A52]">{box.note}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <div className="rounded-[12px] bg-[#E6EEF9]/55 border border-[#1D56B8]/30 p-4 sm:p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <span className="font-data text-[11px] font-bold uppercase text-[#1D56B8]">
                            VARIANT · GUIDED FIRST-SESSION PROMPT
                          </span>
                          <span className="font-data text-[11px] text-[#173F35]">
                            Click any career goal to preview tailored checklist
                          </span>
                        </div>

                        <div className="font-editorial text-[24px] sm:text-[28px] text-[#20231F] mb-3">
                          {EXPERIMENT_SPEC_DETAILS.promptQuestion}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                          {GOAL_ONBOARDING_PRESETS.map((goal) => {
                            const selected = goal.id === selectedGoalId;
                            return (
                              <button
                                key={goal.id}
                                type="button"
                                onClick={() => setSelectedGoalId(goal.id)}
                                aria-pressed={selected}
                                className={`min-h-[48px] px-3.5 py-2.5 rounded-[9px] border text-left transition-colors cursor-pointer ${
                                  selected
                                    ? 'bg-[#1D56B8] text-[#F5F2E9] border-[#20231F]'
                                    : 'bg-[#FAF8F2] text-[#20231F] border-[#DAD4C4] hover:border-[#1D56B8]'
                                }`}
                              >
                                <span className="text-[13px] font-extrabold block">
                                  {goal.label}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Dynamic Tailored 4-Step Checklist */}
                      <div className="rounded-[12px] bg-[#F5F2E9] border border-[#DAD4C4] p-4 sm:p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="text-[14px] font-extrabold text-[#20231F]">
                            Tailored 4-Step Path: {activeGoal.label}
                          </span>
                          <span className="font-data text-[11px] text-[#173F35]">
                            {activeGoal.shortPrompt}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {activeGoal.checklist.map((item) => (
                            <div
                              key={item.step}
                              className="rounded-[9px] bg-[#FAF8F2] border border-[#DAD4C4] p-3.5 flex items-start gap-3"
                            >
                              <span className="font-data text-[11px] font-bold px-2 py-0.5 rounded bg-[#D7ED91] text-[#173F35] shrink-0">
                                {item.step}
                              </span>
                              <div>
                                <div className="text-[13.5px] font-bold text-[#20231F]">
                                  {item.action}
                                </div>
                                <p className="mt-1 text-[12px] text-[#565A52]">
                                  Value trigger: {item.valueMoment}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* A/B Spec Table + Strategic Rationale */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 specimen-card overflow-hidden bg-[#FAF8F2]">
                  <div className="px-5 py-3.5 bg-[#EBE6D7] border-b border-[#DAD4C4] font-data text-[11px] font-bold uppercase tracking-[0.05em] text-[#20231F]">
                    A/B Experiment Specification
                  </div>
                  <div className="divide-y divide-[#DAD4C4]">
                    {EXPERIMENT_SPEC_DETAILS.designRows.map((row) => (
                      <div
                        key={row.label}
                        className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 text-[13.5px]"
                      >
                        <div className="sm:col-span-4 font-data text-[11.5px] font-bold text-[#173F35]">
                          {row.label}
                        </div>
                        <div className="sm:col-span-8 text-[#20231F] leading-relaxed">
                          {row.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 rounded-[14px] bg-[#173F35] text-[#F5F2E9] border-[1.5px] border-[#20231F] p-5 space-y-3">
                  <div className="inline-flex items-center gap-1.5 font-data text-[11px] font-bold uppercase text-[#D7ED91]">
                    <Compass className="w-4 h-4" aria-hidden="true" />
                    <span>Why Start with Activation</span>
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[#C9D6CE]">
                    {EXPERIMENT_SPEC_DETAILS.whyStartWithActivation}
                  </p>
                </div>
              </div>
            </SectionReveal>
          </div>
        </section>

        {/* 06 / Metrics to Track & Conclusion */}
        <section id="metrics" className="scroll-mt-20 py-12 sm:py-16 border-b border-[#DAD4C4]">
          <div className="lab-container px-4 sm:px-6 lg:px-10">
            <SectionReveal>
              <div className="font-data text-[11px] font-bold uppercase tracking-[0.06em] text-[#1D56B8] mb-2">
                06 / METRICS TO TRACK &amp; SYNTHESIS
              </div>
              <h2 className="font-editorial section-heading text-[#20231F] mb-6">
                Measuring Early Value &amp; Guardrail Integrity
              </h2>

              {/* Visual Measurement Flow Chain */}
              <div className="rounded-[12px] bg-[#EBE6D7]/70 border border-[#DAD4C4] p-4 mb-8">
                <div className="font-data text-[11px] font-bold uppercase text-[#565A52] mb-2.5">
                  Causal Measurement Flow
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {MEASUREMENT_FLOW_CHAIN.map((node, idx) => (
                    <span key={node} className="inline-flex items-center gap-2">
                      <span
                        className={`px-3 py-1.5 rounded-[7px] font-data text-[12px] font-bold border ${
                          idx === 1
                            ? 'bg-[#173F35] text-[#D7ED91] border-[#20231F]'
                            : 'bg-[#FAF8F2] text-[#20231F] border-[#DAD4C4]'
                        }`}
                      >
                        {node}
                      </span>
                      {idx < MEASUREMENT_FLOW_CHAIN.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-[#565A52]" aria-hidden="true" />
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* 6-Card Diagnostic Matrix */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
                {MEASUREMENT_METRICS.map((m) => (
                  <article
                    key={m.number}
                    className={`p-5 rounded-[12px] border flex flex-col justify-between ${
                      m.isPrimary
                        ? 'bg-[#DCECE2]/60 border-[1.5px] border-[#173F35]'
                        : m.isGuardrail
                        ? 'bg-[#FCECE6]/45 border-[#9E3E26]/30'
                        : 'bg-[#FAF8F2] border-[#DAD4C4]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="font-data text-[11px] font-bold text-[#565A52]">
                          METRIC {m.number}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-data text-[11px] font-bold ${
                            m.isPrimary
                              ? 'bg-[#173F35] text-[#D7ED91]'
                              : m.isGuardrail
                              ? 'bg-[#FCECE6] text-[#9E3E26] border border-[#9E3E26]/30'
                              : 'bg-[#E6EEF9] text-[#1D56B8]'
                          }`}
                        >
                          {m.isGuardrail && <ShieldAlert className="w-3 h-3" aria-hidden="true" />}
                          {m.isPrimary && <CheckCircle2 className="w-3 h-3" aria-hidden="true" />}
                          <span>{m.tag}</span>
                        </span>
                      </div>

                      <h3 className="text-[17px] font-extrabold text-[#20231F] mb-2">{m.title}</h3>

                      <p className="text-[13px] leading-relaxed text-[#20231F] mb-3">
                        <strong>What it measures:</strong> {m.measures}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#DAD4C4] text-[12.5px] leading-relaxed text-[#565A52]">
                      <strong className="text-[#173F35]">Why I track it:</strong> {m.whyTrack}
                    </div>
                  </article>
                ))}
              </div>

              {/* Conclusion & Cross-Navigation */}
              <div className="specimen-card p-6 sm:p-8 bg-[#FAF8F2]">
                <div className="inline-flex items-center gap-1.5 font-data text-[11px] font-bold uppercase text-[#173F35] mb-3">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>Case Study Synthesis</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-8 space-y-3 text-[14.5px] leading-relaxed text-[#20231F]">
                    {LINKEDIN_CONCLUSION.paragraphs.map((p, idx) => (
                      <p key={idx} className={idx === 0 ? 'font-semibold' : 'text-[#565A52]'}>
                        {p}
                      </p>
                    ))}
                  </div>

                  <div className="lg:col-span-4 space-y-3">
                    <a
                      href={assetUrl('case-studies/ai-subscription-paradox/')}
                      className="w-full inline-flex items-center justify-between min-h-[46px] px-4 rounded-[9px] bg-[#173F35] text-[#F5F2E9] text-[13px] font-bold hover:bg-[#112F27] transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <ArrowLeft className="w-4 h-4 text-[#D7ED91]" aria-hidden="true" />
                        <span>Previous: AI Subscription Paradox</span>
                      </span>
                      <Layers className="w-4 h-4 text-[#D7ED91]" aria-hidden="true" />
                    </a>

                    <a
                      href={routeHref('home')}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToRoute('home', { reducedMotion: Boolean(reduced) });
                      }}
                      className="w-full inline-flex items-center justify-between min-h-[46px] px-4 rounded-[9px] border border-[#20231F] bg-[#F5F2E9] text-[13px] font-bold text-[#20231F] hover:bg-[#EBE6D7] transition-colors"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Back to The Growth Lab</span>
                      </span>
                    </a>
                  </div>
                </div>

                {/* Sources & Reference Note */}
                <div className="mt-6 pt-5 border-t border-[#DAD4C4] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#565A52]">
                  <p>
                    <strong className="text-[#20231F]">Sources &amp; Reference:</strong> Converted
                    natively from the original published Notion teardown — preserving 100% of the
                    metric framework, journey steps, and proposed A/B specification without adding
                    fabricated telemetry. Spotted a flaw in the hypothesis or guardrails?{' '}
                    <a
                      href="mailto:orahangdale675@gmail.com?subject=LinkedIn%20Growth%20Case%20Study%20Feedback"
                      className="text-[#173F35] font-bold hover:underline"
                    >
                      Email feedback
                    </a>
                    .
                  </p>
                  <a
                    href={LINKEDIN_CASE_STUDY_META.notionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-data text-[11.5px] font-bold text-[#1D56B8] hover:underline shrink-0"
                  >
                    <span>Original Notion Write-Up</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </SectionReveal>
          </div>
        </section>
      </main>

      <ContactFooter currentRoute="linkedin" />
    </div>
  );
}
