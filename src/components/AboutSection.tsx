import { ABOUT_STORY, CANDIDATE_PROFILE } from '../data/portfolioData';
import { assetUrl } from '../utils/routes';
import { LabSectionHeader, SectionReveal } from './MotionPrimitives';

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-14 sm:py-18 border-b border-[#DAD4C4]">
      <div className="lab-container px-4 sm:px-6 lg:px-10">
        <SectionReveal>
          <LabSectionHeader eyebrow={ABOUT_STORY.eyebrow} title={ABOUT_STORY.heading} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Framed Editorial Portrait */}
            <div className="lg:col-span-4 max-w-sm mx-auto lg:mx-0 w-full">
              <figure className="specimen-card p-3 bg-[#FAF8F2]">
                <div className="aspect-[3/4] w-full overflow-hidden rounded-[10px] border border-[#DAD4C4] bg-[#EBE6D7]">
                  <img
                    src={assetUrl(CANDIDATE_PROFILE.portraitPath)}
                    alt="Omprakash Rahangdale portrait"
                    width={576}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="pt-3 px-1 font-data text-[11px] font-semibold tracking-[0.04em] text-[#565A52]">
                  OMPRAKASH RAHANGDALE · YCCE NAGPUR (&apos;27) · IST (UTC+5:30)
                </figcaption>
              </figure>
            </div>

            {/* Engineering-to-Distribution Narrative + 3 Identity Cards */}
            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-4 text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#20231F] reading-measure">
                {ABOUT_STORY.paragraphs.map((para, idx) => (
                  <p key={idx} className={idx === 0 ? 'font-medium' : 'text-[#565A52]'}>
                    {para}
                  </p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-[#DAD4C4] pt-5 border-t border-[#DAD4C4]">
                {ABOUT_STORY.identityCards.map((card, index) => (
                  <div
                    key={card.title}
                    className={index === 0 ? 'sm:pr-6' : index === ABOUT_STORY.identityCards.length - 1 ? 'sm:pl-6' : 'sm:px-6'}
                  >
                    <span className="font-data text-[11px] font-bold text-[#173F35]">
                      0{index + 1}
                    </span>
                    <h3 className="text-[15.5px] font-extrabold text-[#20231F] mt-1">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#565A52]">
                      {card.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
