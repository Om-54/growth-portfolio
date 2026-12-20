import { lazy, Suspense, useEffect, useState } from 'react';
import { LazyMotion, MotionConfig } from 'motion/react';
const loadMotionFeatures = () => import('./utils/motionFeatures').then((mod) => mod.default);
import { SECTIONS } from './data/meta';
import type { PrimarySurveyRow } from './types/research';
import { Header } from './components/Header';
import { OnePagerPrintSheet } from './components/OnePagerPrintSheet';
import { ParadoxHero } from './components/sections/ParadoxHero';

const SummaryModal = lazy(() =>
  import('./components/SummaryModal').then((m) => ({ default: m.SummaryModal }))
);
const MarketInsightsSection = lazy(() =>
  import('./components/sections/MarketInsightsSection').then((m) => ({
    default: m.MarketInsightsSection,
  }))
);
const GrowthOpportunitiesSection = lazy(() =>
  import('./components/sections/GrowthOpportunitiesSection').then((m) => ({
    default: m.GrowthOpportunitiesSection,
  }))
);
const GrowthExperimentsSection = lazy(() =>
  import('./components/sections/GrowthExperimentsSection').then((m) => ({
    default: m.GrowthExperimentsSection,
  }))
);
const RevenueSimulatorSection = lazy(() =>
  import('./components/sections/RevenueSimulatorSection').then((m) => ({
    default: m.RevenueSimulatorSection,
  }))
);
const RecommendationsSection = lazy(() =>
  import('./components/sections/RecommendationsSection').then((m) => ({
    default: m.RecommendationsSection,
  }))
);

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('the-paradox');
  const [progress, setProgress] = useState<number>(0);
  const [summaryOpen, setSummaryOpen] = useState<boolean>(false);
  const [surveyRows, setSurveyRows] = useState<PrimarySurveyRow[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);

      const anchorY = Math.max(220, Math.round(window.innerHeight * 0.32));
      let current = SECTIONS[0].id;
      if (docHeight > 0 && scrollTop >= docHeight - 24) {
        current = SECTIONS[SECTIONS.length - 1].id;
      } else {
        for (const sec of SECTIONS) {
          const el = document.getElementById(sec.id);
          if (el && el.getBoundingClientRect().top <= anchorY) {
            current = sec.id;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen text-[#20231F] flex flex-col">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-3 focus:py-2 focus:bg-[#173F35] focus:text-[#F5F2E9] font-data text-xs"
          >
            Skip to research content
          </a>

          <Header
            activeSection={activeSection}
            progress={progress}
            onOpenSummary={() => setSummaryOpen(true)}
            importedCount={surveyRows.length}
          />

          <main id="main-content" className="w-full flex-1">
            <div className="editorial-container px-4 sm:px-6 lg:px-8">
              <ParadoxHero importedCount={surveyRows.length} />
              <Suspense fallback={<div className="min-h-[640px]" aria-hidden="true" />}>
                <MarketInsightsSection
                  rows={surveyRows}
                  onImportRows={(rows) => setSurveyRows(rows)}
                  onClearRows={() => setSurveyRows([])}
                />
              </Suspense>
              <Suspense fallback={<div className="min-h-[420px]" aria-hidden="true" />}>
                <GrowthOpportunitiesSection />
              </Suspense>
            </div>

            <Suspense fallback={<div className="min-h-[520px]" aria-hidden="true" />}>
              <GrowthExperimentsSection />
            </Suspense>
            <Suspense fallback={<div className="min-h-[620px]" aria-hidden="true" />}>
              <RevenueSimulatorSection />
            </Suspense>

            <div className="editorial-container px-4 sm:px-6 lg:px-8">
              <Suspense fallback={<div className="min-h-[380px]" aria-hidden="true" />}>
                <RecommendationsSection
                  onOpenSummary={() => setSummaryOpen(true)}
                  importedCount={surveyRows.length}
                />
              </Suspense>
            </div>
          </main>

          {summaryOpen && (
            <Suspense fallback={null}>
              <SummaryModal
                open={summaryOpen}
                onClose={() => setSummaryOpen(false)}
                importedCount={surveyRows.length}
              />
            </Suspense>
          )}

          <OnePagerPrintSheet importedCount={surveyRows.length} />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
