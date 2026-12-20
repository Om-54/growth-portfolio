import { AboutSection } from '../components/AboutSection';
import { CaseStudiesSection } from '../components/CaseStudiesSection';
import { ContactFooter } from '../components/ContactFooter';
import { ExperienceCredentials } from '../components/ExperienceCredentials';
import { GrowthInPracticeSection } from '../components/GrowthInPracticeSection';
import { GrowthMindsetLab } from '../components/GrowthMindsetLab';
import { GrowthPlayground } from '../components/GrowthPlayground';
import { GrowthToolkitBento } from '../components/GrowthToolkitBento';
import { HeroLabBench } from '../components/HeroLabBench';
import { PortfolioHeader } from '../components/PortfolioHeader';
import { RecruiterFastTrack } from '../components/RecruiterFastTrack';
import { useRecruiterMode } from '../utils/recruiterMode';

export function HomePage() {
  const { recruiterMode } = useRecruiterMode();

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F5F2E9] text-[#20231F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-[8px] focus:bg-[#173F35] focus:text-[#F5F2E9] font-data text-xs font-bold"
      >
        Skip to portfolio content
      </a>

      <PortfolioHeader currentRoute="home" />

      <main id="main-content" className="flex-1">
        {recruiterMode && <RecruiterFastTrack />}
        <HeroLabBench />
        <GrowthMindsetLab />
        <GrowthToolkitBento />
        <GrowthPlayground />
        <AboutSection />
        <ExperienceCredentials />
        <CaseStudiesSection />
        <GrowthInPracticeSection />
      </main>

      <ContactFooter currentRoute="home" />
    </div>
  );
}
