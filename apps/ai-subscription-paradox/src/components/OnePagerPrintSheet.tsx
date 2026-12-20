import { PROJECT_META } from '../data/meta';

/**
 * Dedicated single-page A4 editorial executive brief rendered exclusively
 * when `body.print-one-pager` is active during browser Print / PDF export.
 */
export function OnePagerPrintSheet({ importedCount }: { importedCount: number }) {
  return (
    <aside className="one-pager-sheet hidden print:hidden" aria-hidden="true">
      <div className="border-b-2 border-[#173F35] pb-2.5 mb-3 flex items-end justify-between gap-4">
        <div>
          <p className="font-data text-[8.5pt] uppercase tracking-[0.08em] text-[#173F35] font-bold">
            Independent Growth Case Study · One-Page Executive Brief
          </p>
          <p className="text-[18.5pt] font-extrabold text-[#20231F] leading-tight mt-0.5">
            {PROJECT_META.title}
          </p>
          <p className="text-[9pt] text-[#565A52] mt-0.5">{PROJECT_META.subtitle}</p>
        </div>
        <div className="text-right font-data text-[8pt] text-[#20231F] shrink-0">
          <div className="font-bold">{PROJECT_META.author}</div>
          <div>India (Nagpur focus) · Dec 2026</div>
          <div className="text-[#7A2B16] font-bold">
            {importedCount > 0 ? `Fieldwork n=${importedCount}` : 'Secondary Conducted · Primary Pending (n = 0)'}
          </div>
        </div>
      </div>

      <div className="bg-[#F5F2E9] border border-[#20231F]/25 rounded px-3 py-1.5 mb-3 text-[8.8pt] leading-snug">
        <strong className="text-[#173F35]">Core Research Question:</strong>{' '}
        {PROJECT_META.coreResearchQuestion}
      </div>

      <div className="grid grid-cols-2 gap-3.5 text-[8.5pt] leading-[1.38]">
        <div className="space-y-2.5">
          <div>
            <h2 className="font-data text-[8pt] uppercase font-bold text-[#173F35] border-b border-[#20231F]/20 pb-0.5 mb-1">
              1. Secondary Evidence &amp; Pricing Snapshot
            </h2>
            <ul className="space-y-1">
              <li>
                <strong>India Adoption [R1]:</strong> Student GenAI study use rose 44% (2023) to 84% (2025) (+40 pp; Chegg via Stanford AI Index 2026). Paid conversion remains unmeasured.
              </li>
              <li>
                <strong>Usage Cadence [R3, R4]:</strong> ~23% daily, ~43% several times/week, ~1% never (&gt;23 institutions, &gt;61 stakeholder interactions; FICCI/EY, Oct 2026).
              </li>
              <li>
                <strong>Separate Context [R2, R5, R6]:</strong> Global 86% use / 54% wkly (DEC n=3,839); Maharashtra 40% ChatGPT (n=293); Spain 70% try / 1% paid (Springer n=737 — partially verified abstract, do not extrapolate to India).
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-data text-[8pt] uppercase font-bold text-[#173F35] border-b border-[#20231F]/20 pb-0.5 mb-1">
              2. Three Core Growth Opportunities (Hypotheses)
            </h2>
            <ul className="space-y-1">
              <li><strong>01 Affordability:</strong> ₹1,950–₹2,399/mo Pro tiers strain budgets; ₹399/mo entry tiers still compete with everyday student spend.</li>
              <li><strong>02 Perceived Value:</strong> Free tiers satisfy ~80% of daily searches and summaries when upgrades only promise higher token caps.</li>
              <li><strong>03 Exam-Cycle Timing:</strong> Study usage clusters sharply around exams and placements, triggering resistance to 12-month auto-renewals.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-data text-[8pt] uppercase font-bold text-[#173F35] border-b border-[#20231F]/20 pb-0.5 mb-1">
              3. Illustrative Financial Model (Hypothetical)
            </h2>
            <p>
              <strong>Base Assumptions (1,00,000 MAU):</strong> Reducing price ₹399 → ₹199 while lifting conversion 2% → 5% (2,000 → 5,000 payers) moves MRR from <strong>₹7,98,000 to ₹9,95,000 (+₹1,97,000 / +24.69%)</strong>. Requires <strong>4.01%</strong> conversion for revenue parity, but <strong>4.62%</strong> for contribution-margin parity after ₹45 inference &amp; 2.5% processing fees. Conservative case drops MRR <strong>-20.20% (₹6,36,800)</strong>.
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          <div>
            <h2 className="font-data text-[8pt] uppercase font-bold text-[#173F35] border-b border-[#20231F]/20 pb-0.5 mb-1">
              4. Flagship Experiments &amp; ICE Logic (None Executed)
            </h2>
            <ul className="space-y-1">
              <li>
                <strong>EXP-01 AI Exam Pass (ICE 7.0 · Recommended First Student Bet):</strong> 7/14/30-day prepaid UPI access aligned to exam bursts; prioritizes seasonal WTP testing ahead of general funnel tweaks (EXP-05 7.7 / EXP-03 7.3).
              </li>
              <li>
                <strong>EXP-03 AI Value Receipt (ICE 7.3):</strong> Honest count of study documents reviewed before upgrade CTA.
              </li>
              <li>
                <strong>EXP-02 Student Flex Plan (ICE 6.0):</strong> Quota-bounded verified student plan with vacation break pause.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-data text-[8pt] uppercase font-bold text-[#173F35] border-b border-[#20231F]/20 pb-0.5 mb-1">
              5. Decision &amp; Guardrails ("If I were leading...")
            </h2>
            <p>
              Start with <strong>EXP-01</strong> only after gathering n=100 Nagpur surveys &amp; Van Westendorp bands. Evaluate on incremental contribution margin per eligible exam user; <strong>halt</strong> if recurring monthly cohort renewal declines &gt;10% relative to control or variable AI compute turns margin negative.
            </p>
          </div>

          <div>
            <h2 className="font-data text-[8pt] uppercase font-bold text-[#7A2B16] border-b border-[#20231F]/20 pb-0.5 mb-1">
              6. Limitations, Authorship &amp; Case Study Reference
            </h2>
            <p>
              No internal company telemetry, fabricated responses, or live A/B test outcomes exist (n = {importedCount} imported). Research direction, pricing audit (Dec 19, 2026), personas, experiment framework, and financial formulas created by Omprakash Rahangdale; React/SVG execution accelerated with AI coding assistance.
            </p>
            <p className="font-data text-[7.5pt] text-[#173F35] mt-1">
              Interactive Case Study: {PROJECT_META.liveCaseStudyUrl}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
