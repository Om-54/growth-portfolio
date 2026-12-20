import { lazy, Suspense, useEffect, useState } from 'react';
import { LazyMotion, MotionConfig } from 'motion/react';
const loadMotionFeatures = () => import('./utils/motionFeatures').then((mod) => mod.default);
import { RecruiterModeProvider } from './utils/recruiterMode';
import { resolveRoute, type PortfolioRoute } from './utils/routes';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage })),
);
const LinkedInCaseStudyPage = lazy(() =>
  import('./pages/LinkedInCaseStudyPage').then((m) => ({ default: m.LinkedInCaseStudyPage })),
);

const ROUTE_TITLES: Record<PortfolioRoute, string> = {
  home: 'The Growth Lab — Omprakash Rahangdale | Product & User Growth Portfolio',
  linkedin: 'LinkedIn: A User Growth Case Study — Omprakash Rahangdale | The Growth Lab',
};

export default function App() {
  const [route, setRoute] = useState<PortfolioRoute>(() => resolveRoute());

  useEffect(() => {
    const syncRoute = () => setRoute(resolveRoute());
    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
    const hash = window.location.hash;
    if (hash) {
      const id = hash.slice(1);
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'auto' });
      }, 80);
    }
  }, [route]);

  return (
    <RecruiterModeProvider>
      <LazyMotion features={loadMotionFeatures} strict>
        <MotionConfig reducedMotion="user">
          {route === 'linkedin' ? (
            <Suspense
              fallback={
                <div className="min-h-screen bg-[#F5F2E9] text-[#20231F] px-6 py-20 max-w-4xl mx-auto">
                  <div className="font-data text-[11px] font-bold uppercase tracking-[0.05em] text-[#1D56B8] mb-3">
                    Independent Product Teardown · Conceptual / Proposed Spec
                  </div>
                  <div className="font-editorial text-[42px] sm:text-[56px] leading-[0.98] text-[#20231F]">
                    LinkedIn: A User Growth Case Study
                  </div>
                </div>
              }
            >
              <LinkedInCaseStudyPage />
            </Suspense>
          ) : (
            <Suspense
              fallback={
                <div className="min-h-screen bg-[#F5F2E9] text-[#20231F] px-6 py-20 max-w-6xl mx-auto">
                  <div className="font-data text-[11px] font-bold uppercase tracking-[0.06em] text-[#173F35] mb-3">
                    The Growth Lab · Omprakash Rahangdale
                  </div>
                  <div className="font-editorial text-[44px] sm:text-[64px] leading-[0.97] text-[#20231F] max-w-3xl">
                    Reverse-engineering how products grow—from onboarding friction to unit economics.
                  </div>
                </div>
              }
            >
              <HomePage />
            </Suspense>
          )}
        </MotionConfig>
      </LazyMotion>
    </RecruiterModeProvider>
  );
}
