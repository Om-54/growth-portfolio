import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Briefcase, Check, Copy, FileText } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { CANDIDATE_PROFILE } from '../data/portfolioData';
import { useRecruiterMode } from '../utils/recruiterMode';
import { assetUrl, navigateToRoute, routeHref } from '../utils/routes';

export function RecruiterFastTrack() {
  const { setRecruiterMode: _unused } = useRecruiterMode();
  void _unused;
  const reduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    let ok = false;
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(CANDIDATE_PROFILE.email);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (!ok) {
      try {
        const el = document.createElement('textarea');
        el.value = CANDIDATE_PROFILE.email;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.left = '-9999px';
        document.body.appendChild(el);
        el.select();
        ok = document.execCommand('copy');
        document.body.removeChild(el);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section
      aria-label="60-second recruiter fast-track brief"
      className="bg-[#173F35] text-[#F5F2E9] border-b border-[#20231F]"
    >
      <div className="lab-container px-4 sm:px-6 lg:px-10 py-4">
        {/* 5s · Fit & Timeline (exit toggle lives cleanly in PortfolioHeader above) */}
        <div className="pb-3 border-b border-[#F5F2E9]/15">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 font-data text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#D7ED91] mb-1">
              <Briefcase className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Recruiter Mode · 5s → 60s Fast-Track Brief</span>
            </div>
            <p className="text-[13.5px] sm:text-[14.5px] text-[#F5F2E9] leading-snug max-w-4xl">
              <span className="font-data text-[11px] text-[#D7ED91] mr-1.5">5s</span>
              <strong>{CANDIDATE_PROFILE.name}</strong> — Early-Career Product &amp; User Growth
              (Growth Associate / Product Growth Intern / Growth Marketing). B.Tech Electronics &amp;
              CV, YCCE Nagpur (<strong>Expected July 2027</strong>) · Remote / Hybrid / Relocation.
              Ambient motion paused.
            </p>
          </div>
        </div>

        {/* 15s · Strongest Proof (open hairline strip instead of heavy boxes) */}
        <div className="py-4 border-b border-[#F5F2E9]/15">
          <div className="font-data text-[10.5px] uppercase tracking-[0.05em] text-[#D7ED91] mb-2.5">
            15s · Verified Proof Snapshot
          </div>
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-[#F5F2E9]/15">
            {[
              { metric: '2', label: 'Interactive Teardowns', sub: 'AI Pricing + LinkedIn Loop' },
              { metric: '120+', label: 'Videos · 50+ Creatives', sub: 'Lemon Ideas (reported deliverables)' },
              { metric: '1,250+', label: 'Campus Footprint', sub: 'Sole Gemini Ambassador · YCCE' },
              { metric: "SIH '25", label: '& IIT Patna Finalist', sub: 'Team builds + React / Python' },
            ].map((item, idx) => (
              <div key={item.label} className={idx > 0 ? 'lg:pl-5' : 'lg:pr-5'}>
                <dt className="font-data text-[18px] sm:text-[20px] font-bold text-[#D7ED91] tabular-nums">
                  {item.metric}
                </dt>
                <dd className="mt-0.5">
                  <span className="block text-[12.5px] font-extrabold text-[#F5F2E9]">
                    {item.label}
                  </span>
                  <span className="block font-data text-[11px] text-[#C9D6CE] mt-0.5">
                    {item.sub}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 30s · Epistemic Standard */}
        <p className="py-3 border-b border-[#F5F2E9]/15 font-data text-[11.5px] leading-relaxed text-[#C9D6CE]">
          <strong className="text-[#F5D66E] mr-2">30s · Honesty Standard:</strong>
          Zero invented lifts or site tracking. AI Paradox primary fieldwork is pending (
          <code>n = 0</code>); LinkedIn A/B specs and the 7 Mindset experiments are explicitly tagged{' '}
          <strong className="text-[#F5F2E9]">Proposed · Not Executed</strong>.
        </p>

        {/* 60s · Decision Actions */}
        <div className="pt-3.5 flex flex-wrap items-center gap-2">
          <span className="font-data text-[10.5px] uppercase tracking-[0.05em] text-[#D7ED91] mr-1">
            60s · Act:
          </span>

          <a
            href={assetUrl(CANDIDATE_PROFILE.resumePath)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-[8px] bg-[#D7ED91] text-[#20231F] text-[12.5px] font-bold hover:bg-[#F5D66E] transition-colors"
          >
            <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Resume (PDF)</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-[8px] border border-[#F5F2E9]/30 bg-[#112F27] text-[12.5px] font-bold text-[#F5F2E9] hover:border-[#D7ED91] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#D7ED91]" aria-hidden="true" />
                <span>Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#D7ED91]" aria-hidden="true" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <a
            href={assetUrl('case-studies/ai-subscription-paradox/')}
            className="inline-flex items-center gap-1 min-h-[40px] px-3 rounded-[8px] border border-[#F5F2E9]/20 bg-[#112F27]/70 text-[12px] font-bold text-[#D7ED91] hover:border-[#D7ED91]"
          >
            <span>01 AI Paradox</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <a
            href={routeHref('linkedin')}
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('linkedin', { reducedMotion: true });
            }}
            className="inline-flex items-center gap-1 min-h-[40px] px-3 rounded-[8px] border border-[#F5F2E9]/20 bg-[#112F27]/70 text-[12px] font-bold text-[#D7ED91] hover:border-[#D7ED91]"
          >
            <span>02 LinkedIn Study</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => scrollTo('experience')}
            className="inline-flex items-center gap-1 min-h-[40px] px-3 rounded-[8px] border border-[#F5F2E9]/20 text-[12px] font-bold text-[#F5F2E9] hover:border-[#D7ED91] cursor-pointer"
          >
            <span>Experience &amp; Certs</span>
            <ArrowDownRight className="w-3.5 h-3.5 text-[#D7ED91]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="inline-flex items-center gap-1 min-h-[40px] px-3 rounded-[8px] border border-[#F5F2E9]/20 text-[12px] font-bold text-[#F5F2E9] hover:border-[#D7ED91] cursor-pointer"
          >
            <span>Contact</span>
            <ArrowDownRight className="w-3.5 h-3.5 text-[#D7ED91]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
