import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Briefcase, Check, Copy, FileText, X } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { CANDIDATE_PROFILE } from '../data/portfolioData';
import { useRecruiterMode } from '../utils/recruiterMode';
import { assetUrl, navigateToRoute, routeHref } from '../utils/routes';

export function RecruiterFastTrack() {
  const { setRecruiterMode } = useRecruiterMode();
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
      <div className="lab-container px-4 sm:px-6 lg:px-10 py-5 sm:py-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#F5F2E9]/15">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 font-data text-[11px] font-bold uppercase tracking-[0.06em] text-[#D7ED91] mb-1">
              <Briefcase className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Recruiter Mode · 60-Second Fast-Track Brief</span>
            </div>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#F5F2E9] leading-snug max-w-3xl">
              <strong>{CANDIDATE_PROFILE.name}</strong> — Early-career Product &amp; User Growth
              (Growth Associate / Product Growth Intern / Generalist). B.Tech Electronics &amp; CV
              (&apos;27), Nagpur · Remote / Hybrid / Relocation · Ambient motion paused.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setRecruiterMode(false)}
            className="self-start lg:self-auto inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-[8px] border border-[#F5F2E9]/30 bg-[#112F27] text-[12px] font-bold text-[#F5F2E9] hover:border-[#D7ED91] cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5 text-[#D7ED91]" aria-hidden="true" />
            <span>Exit Fast-Track</span>
          </button>
        </div>

        {/* 4 Verified Proof Chips */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-4">
          {[
            { metric: '2', label: 'Interactive Case Studies', sub: 'AI Pricing + LinkedIn Loop' },
            { metric: '120+', label: 'Videos Shipped', sub: '50+ creatives · Lemon Ideas' },
            { metric: '1,250+', label: 'Campus Reach', sub: 'Sole Gemini Ambassador · YCCE' },
            { metric: "SIH '25", label: 'National Finalist', sub: 'IIT Patna Finalist · React/Py' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-[9px] bg-[#112F27] border border-[#F5F2E9]/15 px-3.5 py-2.5"
            >
              <div className="font-data text-[20px] font-bold text-[#D7ED91] leading-tight">
                {item.metric}
              </div>
              <div className="text-[12.5px] font-bold text-[#F5F2E9]">{item.label}</div>
              <div className="font-data text-[10.5px] text-[#C9D6CE]">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Instant Actions & Jumps */}
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={assetUrl(CANDIDATE_PROFILE.resumePath)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-[8px] bg-[#D7ED91] text-[#20231F] text-[12.5px] font-bold hover:bg-[#F5D66E] transition-colors"
          >
            <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Resume (PDF)</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-[8px] border border-[#F5F2E9]/30 bg-[#112F27] text-[#F5F2E9] text-[12.5px] font-bold hover:border-[#D7ED91] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#D7ED91]" aria-hidden="true" />
                <span>Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#D7ED91]" aria-hidden="true" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => scrollTo('case-studies')}
            className="inline-flex items-center gap-1 min-h-[42px] px-3 rounded-[8px] border border-[#F5F2E9]/20 text-[12px] font-bold text-[#F5F2E9] hover:border-[#D7ED91] cursor-pointer"
          >
            <span>Jump: Case Studies</span>
            <ArrowDownRight className="w-3.5 h-3.5 text-[#D7ED91]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollTo('experience')}
            className="inline-flex items-center gap-1 min-h-[42px] px-3 rounded-[8px] border border-[#F5F2E9]/20 text-[12px] font-bold text-[#F5F2E9] hover:border-[#D7ED91] cursor-pointer"
          >
            <span>Jump: Experience &amp; Certs</span>
            <ArrowDownRight className="w-3.5 h-3.5 text-[#D7ED91]" aria-hidden="true" />
          </button>

          <a
            href={assetUrl('case-studies/ai-subscription-paradox/')}
            className="inline-flex items-center gap-1 min-h-[42px] px-3 rounded-[8px] bg-[#FAF8F2]/10 border border-[#D7ED91]/35 text-[12px] font-bold text-[#D7ED91] hover:bg-[#FAF8F2]/20"
          >
            <span>01 AI Paradox</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <a
            href={routeHref('linkedin')}
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('linkedin', { reducedMotion: Boolean(reduced) });
            }}
            className="inline-flex items-center gap-1 min-h-[42px] px-3 rounded-[8px] bg-[#FAF8F2]/10 border border-[#F5F2E9]/30 text-[12px] font-bold text-[#F5F2E9] hover:bg-[#FAF8F2]/20"
          >
            <span>02 LinkedIn Study</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <span aria-live="polite" className="sr-only">
          {copied ? `Copied ${CANDIDATE_PROFILE.email} to clipboard.` : ''}
        </span>
      </div>
    </section>
  );
}
