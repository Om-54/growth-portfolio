import { lazy, Suspense, useState } from 'react';
import { ArrowUpRight, Award, Briefcase, Cpu, Eye, ShieldCheck } from 'lucide-react';
import {
  BUILDS_AND_ACHIEVEMENTS,
  EXPERIENCES,
  VERIFIED_CREDENTIALS,
  type VerifiedCredential,
} from '../data/portfolioData';
import { assetUrl } from '../utils/routes';
import { LabSectionHeader, SectionReveal } from './MotionPrimitives';

const CertificateLightbox = lazy(() =>
  import('./CertificateLightbox').then((m) => ({ default: m.CertificateLightbox })),
);

type EvidenceFilter = 'all' | 'experience' | 'builds' | 'credentials';

const FILTER_TABS: Array<{ id: EvidenceFilter; label: string }> = [
  { id: 'all', label: 'All Evidence' },
  { id: 'experience', label: 'Applied Experience (2)' },
  { id: 'builds', label: 'Builds & Hackathons (6)' },
  { id: 'credentials', label: 'Verified Credentials (4)' },
];

export function ExperienceCredentials() {
  const [filter, setFilter] = useState<EvidenceFilter>('all');
  const [activeCredential, setActiveCredential] = useState<VerifiedCredential | null>(null);

  const openCredentialById = (id: string) => {
    const found = VERIFIED_CREDENTIALS.find((c) => c.id === id);
    if (found) setActiveCredential(found);
  };

  const showExperience = filter === 'all' || filter === 'experience';
  const showBuilds = filter === 'all' || filter === 'builds';
  const showCredentials = filter === 'all' || filter === 'credentials';

  return (
    <section id="experience" className="scroll-mt-24 py-14 sm:py-18 border-b border-[#DAD4C4]">
      <div className="lab-container px-4 sm:px-6 lg:px-10">
        <SectionReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <LabSectionHeader
              eyebrow="05 / TRACK RECORD & PROOF"
              title="Applied Experience, Builds & Verified Credentials"
              intro="Every role, product build, national competition recognition, and official certificate—inspectable directly with zero inflated attributions."
            />

            <div
              role="group"
              aria-label="Filter evidence sections"
              className="flex flex-wrap gap-2 mb-4 lg:mb-10"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    aria-pressed={isActive}
                    className={`min-h-[44px] px-3.5 py-2 rounded-[9px] border text-[12.5px] font-bold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#173F35] text-[#F5F2E9] border-[#173F35]'
                        : 'bg-[#FAF8F2] text-[#565A52] border-[#DAD4C4] hover:border-[#20231F] hover:text-[#20231F]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-10">
            {/* A. Applied Experience */}
            {showExperience && (
              <div>
                <div className="flex items-center gap-2 font-data text-[11px] font-bold uppercase tracking-[0.05em] text-[#173F35] mb-4">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                  <span>A. Applied Distribution &amp; Community Experience</span>
                </div>

                <div className="relative pl-6 sm:pl-9 space-y-5">
                  {/* Progressive SVG vertical timeline connector */}
                  <svg
                    className="absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-[12px] h-[calc(100%-24px)] pointer-events-none"
                    viewBox="0 0 12 200"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <line
                      x1="6"
                      y1="0"
                      x2="6"
                      y2="200"
                      stroke="#DAD4C4"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1="6"
                      y1="0"
                      x2="6"
                      y2="200"
                      stroke="#173F35"
                      strokeWidth="2"
                      strokeOpacity="0.65"
                    />
                  </svg>

                  {EXPERIENCES.map((exp, idx) => (
                    <div key={exp.id} className="relative">
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[22px] sm:-left-[30px] top-6 w-3.5 h-3.5 rounded-full border-2 border-[#173F35] ${
                          idx === 0 ? 'bg-[#D7ED91]' : 'bg-[#FAF8F2]'
                        }`}
                      />
                      <article className="specimen-card p-5 sm:p-6 flex flex-col justify-between bg-[#FAF8F2]">
                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#DAD4C4]">
                          <div className="min-w-0">
                            <span className="font-data text-[11px] font-bold text-[#173F35] block">
                              {exp.tenure}
                            </span>
                            <h3 className="text-[18px] sm:text-[19px] font-extrabold text-[#20231F] mt-1">
                              {exp.role}
                            </h3>
                            <p className="text-[13.5px] font-semibold text-[#565A52] mt-0.5">
                              {exp.organization} · {exp.location}
                            </p>
                          </div>

                          {exp.logoPath && (
                            <div className="shrink-0 rounded-[8px] border border-[#DAD4C4] bg-[#FAF8F2] px-2.5 py-1.5">
                              <img
                                src={assetUrl(exp.logoPath)}
                                alt={`${exp.organization} logo`}
                                width={240}
                                height={110}
                                loading="lazy"
                                decoding="async"
                                className="h-7 w-auto object-contain"
                              />
                            </div>
                          )}
                        </div>

                        <p className="mt-4 text-[14px] leading-relaxed text-[#20231F] font-medium">
                          {exp.summary}
                        </p>

                        <ul className="mt-3 space-y-2 text-[13.5px] leading-relaxed text-[#565A52]">
                          {exp.highlights.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2">
                              <span
                                className="inline-block w-1.5 h-1.5 rounded-full bg-[#173F35] mt-2 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#DAD4C4] space-y-3">
                        <p className="font-data text-[11px] leading-relaxed text-[#565A52]">
                          {exp.epistemicNote}
                        </p>

                        {exp.credentialIds && exp.credentialIds.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {exp.credentialIds.map((cid) => {
                              const cred = VERIFIED_CREDENTIALS.find((c) => c.id === cid);
                              if (!cred) return null;
                              return (
                                <button
                                  key={cid}
                                  type="button"
                                  onClick={() => openCredentialById(cid)}
                                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-[8px] bg-[#DCECE2] border border-[#173F35]/25 text-[12px] font-bold text-[#173F35] hover:bg-[#D7ED91] transition-colors cursor-pointer"
                                >
                                  <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span>Inspect {cred.title}</span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </article>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* B. Product Concepts, AI Prototypes & Competitive Achievements */}
            {showBuilds && (
              <div>
                <div className="flex items-center gap-2 font-data text-[11px] font-bold uppercase tracking-[0.05em] text-[#173F35] mb-4">
                  <Cpu className="w-4 h-4" aria-hidden="true" />
                  <span>B. Product Concepts, AI Prototypes &amp; National Recognitions</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {BUILDS_AND_ACHIEVEMENTS.map((item) => (
                    <article
                      key={item.id}
                      className="editorial-card p-5 bg-[#FAF8F2] flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[5px] bg-[#EBE6D7] border border-[#DAD4C4] font-data text-[11px] font-semibold text-[#173F35]">
                            <Award className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span>{item.category}</span>
                          </span>
                          <span className="font-data text-[11px] text-[#565A52]">
                            {item.subtitle}
                          </span>
                        </div>

                        <h3 className="text-[17px] font-extrabold text-[#20231F] leading-snug">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-[13.5px] leading-relaxed text-[#565A52]">
                          {item.summary}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#DAD4C4] flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded-[5px] bg-[#F5F2E9] border border-[#DAD4C4] font-data text-[11px] text-[#20231F]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        {item.linkUrl && (
                          <a
                            href={item.linkUrl}
                            target={item.linkUrl.startsWith('http') ? '_blank' : undefined}
                            rel={item.linkUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-[6px] bg-[#E6EEF9] border border-[#1D56B8]/30 font-data text-[11px] font-bold text-[#1D56B8] hover:border-[#1D56B8]"
                          >
                            <span>{item.linkLabel}</span>
                            {item.id === 'muleguard' && (
                              <span className="sr-only"> — GitHub repository</span>
                            )}
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* C. Verified Credentials Grid */}
            {showCredentials && (
              <div>
                <div className="flex items-center gap-2 font-data text-[11px] font-bold uppercase tracking-[0.05em] text-[#173F35] mb-4">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>C. Verified Credentials (Click to Inspect Full Document)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {VERIFIED_CREDENTIALS.map((cred) => (
                    <article
                      key={cred.id}
                      className="specimen-card specimen-card-interactive p-3.5 bg-[#FAF8F2] flex flex-col justify-between"
                    >
                      <div>
                        <div className="aspect-[4/3] w-full rounded-[8px] border border-[#DAD4C4] bg-[#FAF8F2] p-2 flex items-center justify-center overflow-hidden">
                          <img
                            src={assetUrl(cred.thumbPath)}
                            alt={`${cred.title} preview`}
                            width={cred.thumbWidth}
                            height={cred.thumbHeight}
                            loading="lazy"
                            decoding="async"
                            className="max-w-full max-h-full w-auto h-auto object-contain"
                          />
                        </div>

                        <div className="mt-3">
                          <span className="font-data text-[11px] font-bold text-[#173F35] block">
                            {cred.issuer}
                          </span>
                          <h3 className="text-[15px] font-extrabold text-[#20231F] leading-snug mt-0.5">
                            {cred.title}
                          </h3>
                          <p className="mt-1 font-data text-[11px] text-[#565A52]">
                            {cred.issuedOrValid}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveCredential(cred)}
                        className="mt-4 w-full inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-[8px] border border-[#20231F] bg-[#F5F2E9] text-[12.5px] font-bold text-[#20231F] hover:bg-[#173F35] hover:text-[#F5F2E9] transition-colors cursor-pointer"
                      >
                        <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Inspect Document</span>
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </SectionReveal>
      </div>

      {activeCredential && (
        <Suspense fallback={null}>
          <CertificateLightbox
            credential={activeCredential}
            onClose={() => setActiveCredential(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
