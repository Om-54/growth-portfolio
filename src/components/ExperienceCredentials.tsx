import { lazy, Suspense, useState } from 'react';
import { ArrowUpRight, Award, Briefcase, Cpu, Eye, FileText, ShieldCheck } from 'lucide-react';
import {
  BUILDS_AND_ACHIEVEMENTS,
  CANDIDATE_PROFILE,
  EXPERIENCES,
  EXPERIENCE_ARCS,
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
  { id: 'builds', label: 'Builds & Hackathons (5)' },
  { id: 'credentials', label: 'Verified Credentials (3)' },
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
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className="font-data text-[11px] font-bold text-[#173F35]">
                                {exp.tenure}
                              </span>
                              {EXPERIENCE_ARCS[exp.id] && (
                                <span className="font-data text-[10px] font-bold px-2 py-0.5 rounded-[4px] bg-[#DCECE2] text-[#173F35] border border-[#173F35]/25">
                                  {EXPERIENCE_ARCS[exp.id].badge}
                                </span>
                              )}
                            </div>
                            <h3 className="text-[18px] sm:text-[19px] font-extrabold text-[#20231F]">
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

                        {EXPERIENCE_ARCS[exp.id] && (
                          <dl className="mt-4 pt-3 border-t border-[#DAD4C4]/70 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-[12px] leading-snug">
                            <div>
                              <dt className="font-data text-[10px] font-bold uppercase text-[#565A52]">Context</dt>
                              <dd className="text-[#20231F] mt-0.5">{EXPERIENCE_ARCS[exp.id].context}</dd>
                            </div>
                            <div>
                              <dt className="font-data text-[10px] font-bold uppercase text-[#1D56B8]">Contribution</dt>
                              <dd className="text-[#20231F] mt-0.5">{EXPERIENCE_ARCS[exp.id].contribution}</dd>
                            </div>
                            <div>
                              <dt className="font-data text-[10px] font-bold uppercase text-[#173F35]">Output</dt>
                              <dd className="text-[#20231F] mt-0.5">{EXPERIENCE_ARCS[exp.id].output}</dd>
                            </div>
                            <div>
                              <dt className="font-data text-[10px] font-bold uppercase text-[#9E3E26]">Learning</dt>
                              <dd className="text-[#20231F] mt-0.5">{EXPERIENCE_ARCS[exp.id].learning}</dd>
                            </div>
                          </dl>
                        )}
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#DAD4C4] space-y-3">
                        <p className="font-data text-[11px] leading-relaxed text-[#565A52]">
                          {exp.epistemicNote}
                        </p>

                        {exp.credentialIds && exp.credentialIds.length > 0 && (
                          <div className="flex flex-wrap items-center gap-3">
                            {exp.credentialIds.map((cid) => {
                              const cred = VERIFIED_CREDENTIALS.find((c) => c.id === cid);
                              if (!cred) return null;
                              return (
                                <button
                                  key={cid}
                                  type="button"
                                  onClick={() => openCredentialById(cid)}
                                  className="inline-flex items-center gap-2.5 min-h-[44px] pr-3.5 pl-1.5 py-1.5 rounded-[8px] bg-[#DCECE2] border border-[#173F35]/25 text-[12px] font-bold text-[#173F35] hover:bg-[#D7ED91] transition-colors cursor-pointer"
                                >
                                  <img
                                    src={assetUrl(cred.thumbPath)}
                                    alt={cred.title}
                                    width={32}
                                    height={44}
                                    className="w-8 h-11 object-contain rounded-[4px] bg-[#FAF8F2] border border-[#173F35]/20 shrink-0"
                                  />
                                  <span className="inline-flex items-center gap-1.5">
                                    <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                    <span>Inspect {cred.title}</span>
                                  </span>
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 divide-y md:divide-y-0 border-t border-[#DAD4C4]">
                  {BUILDS_AND_ACHIEVEMENTS.map((item, idx) => {
                    const arc = EXPERIENCE_ARCS[item.id];
                    return (
                      <article
                        key={item.id}
                        className="py-5 border-b border-[#DAD4C4] flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <div className="flex items-center gap-2">
                              <span className="font-data text-[12px] font-bold text-[#173F35]">
                                0{idx + 1}
                              </span>
                              <span className="inline-flex items-center gap-1 font-data text-[10.5px] font-bold uppercase text-[#565A52]">
                                <Award className="w-3 h-3 shrink-0" aria-hidden="true" />
                                <span>{item.category}</span>
                              </span>
                            </div>
                            {arc && (
                              <span className="font-data text-[10px] font-bold px-2 py-0.5 rounded-[4px] bg-[#EBE6D7] text-[#173F35] border border-[#DAD4C4]">
                                {arc.badge}
                              </span>
                            )}
                          </div>

                          <h3 className="text-[17px] font-extrabold text-[#20231F] leading-snug">
                            {item.title}
                          </h3>
                          <p className="font-data text-[11px] text-[#565A52] mt-0.5">
                            {item.subtitle}
                          </p>

                          <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#565A52]">
                            {item.summary}
                          </p>

                          {arc && (
                            <p className="mt-2 text-[12.5px] leading-snug text-[#20231F]">
                              <strong className="font-data text-[10px] uppercase text-[#9E3E26] mr-1.5">
                                Learning:
                              </strong>
                              {arc.learning}
                            </p>
                          )}
                        </div>

                        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
                          <span className="font-data text-[11px] text-[#565A52]">
                            {item.tags.join(' · ')}
                          </span>

                          {item.linkUrl && (
                            <a
                              href={item.linkUrl}
                              target={item.linkUrl.startsWith('http') ? '_blank' : undefined}
                              rel={item.linkUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                              className="inline-flex items-center gap-1 min-h-[36px] font-data text-[11.5px] font-bold text-[#1D56B8] hover:underline"
                            >
                              <span>{item.linkLabel}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </article>
                    );
                  })}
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

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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

                {/* Visible Resume PDF Preview */}
                <div className="mt-8 specimen-card p-5 bg-[#FAF8F2]">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#DAD4C4]">
                    <div className="flex items-center gap-2 font-data text-[11px] font-bold uppercase tracking-[0.05em] text-[#173F35]">
                      <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Updated Resume Preview (1-Page PDF · Apr–Oct 2025)</span>
                    </div>
                    <a
                      href={assetUrl(CANDIDATE_PROFILE.resumePath)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-[8px] bg-[#173F35] text-[#F5F2E9] text-[12px] font-bold hover:bg-[#112F27] transition-colors"
                    >
                      <span>Open / Download Full PDF</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#D7ED91]" aria-hidden="true" />
                    </a>
                  </div>
                  <div className="mt-4 hidden sm:block rounded-[10px] border border-[#DAD4C4] overflow-hidden bg-[#EBE6D7]">
                    <iframe
                      src={assetUrl(CANDIDATE_PROFILE.resumePath)}
                      title="Omprakash Rahangdale Resume PDF"
                      loading="lazy"
                      className="w-full h-[540px] block bg-white"
                    />
                  </div>
                  <p className="sm:hidden mt-3 text-[13px] text-[#565A52]">
                    Tap &ldquo;Open / Download Full PDF&rdquo; above to view the full 1-page resume on mobile.
                  </p>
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
