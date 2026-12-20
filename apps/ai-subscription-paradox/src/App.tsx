import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { SECTIONS } from './data/meta';
import type { PrimarySurveyRow } from './types/research';
import { Header } from './components/Header';
import { OnePagerPrintSheet } from './components/OnePagerPrintSheet';
import { ParadoxHero } from './components/sections/ParadoxHero';

const SummaryModal = lazy(() =>
  import('./components/SummaryModal').then((m) => ({ default: m.SummaryModal }))
);
import { MarketInsightsSection } from './components/sections/MarketInsightsSection';
import { GrowthOpportunitiesSection } from './components/sections/GrowthOpportunitiesSection';
import { GrowthExperimentsSection } from './components/sections/GrowthExperimentsSection';
import { RevenueSimulatorSection } from './components/sections/RevenueSimulatorSection';
import { RecommendationsSection } from './components/sections/RecommendationsSection';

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
            <MarketInsightsSection
              rows={surveyRows}
              onImportRows={(rows) => setSurveyRows(rows)}
              onClearRows={() => setSurveyRows([])}
            />
            <GrowthOpportunitiesSection />
          </div>

          <GrowthExperimentsSection />
          <RevenueSimulatorSection />

          <div className="editorial-container px-4 sm:px-6 lg:px-8">
            <RecommendationsSection
              onOpenSummary={() => setSummaryOpen(true)}
              importedCount={surveyRows.length}
            />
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
  );
}
