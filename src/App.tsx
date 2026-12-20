import { lazy, Suspense, useEffect, useState } from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import { HomePage } from './pages/HomePage';
import { RecruiterModeProvider } from './utils/recruiterMode';
import { resolveRoute, type PortfolioRoute } from './utils/routes';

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
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          {route === 'linkedin' ? (
            <Suspense
              fallback={
                <div className="min-h-screen bg-[#F5F2E9] text-[#20231F] flex items-center justify-center font-data text-xs">
                  Loading LinkedIn User Growth Case Study…
                </div>
              }
            >
              <LinkedInCaseStudyPage />
            </Suspense>
          ) : (
            <HomePage />
          )}
        </MotionConfig>
      </LazyMotion>
    </RecruiterModeProvider>
  );
}
