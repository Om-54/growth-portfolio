import { PROJECT_META } from '../data/meta';
import { EXPERIMENTS } from '../data/experiments';
import { COMPETITORS, PRICING_VERIFIED_DATE } from '../data/marketLandscape';

export function buildExecutiveSummaryMarkdown(importedCount: number): string {
  const ranked = [...EXPERIMENTS]
    .map((e) => ({
      ...e,
      avg: (e.ice.impact + e.ice.confidence + e.ice.ease) / 3,
    }))
    .sort((a, b) => b.avg - a.avg);

  const lines: string[] = [
    `# ${PROJECT_META.title}`,
    `**${PROJECT_META.subtitle}**`,
    '',
    `- **Author:** ${PROJECT_META.author}`,
    `- **Project Type:** ${PROJECT_META.projectType}`,
    `- **Status:** ${PROJECT_META.statusLabel}`,
    `- **Interactive Case Study URL:** ${PROJECT_META.liveCaseStudyUrl}`,
    `- **Main Portfolio:** ${PROJECT_META.portfolioUrl}`,
    `- **Geography:** ${PROJECT_META.geography}`,
    `- **Last Updated:** ${PROJECT_META.lastUpdated}`,
    `- **Pricing Snapshot Date:** ${PRICING_VERIFIED_DATE} (live pricing subject to updates)`,
    `- **Primary Survey Responses Imported:** ${importedCount} / ${PROJECT_META.primaryResearchTargets.surveyTarget}`,
    '',
    '## Core Research Question',
    PROJECT_META.coreResearchQuestion,
    '',
    '## 30-Second Executive Brief',
    '- **Problem:** High student AI usage (44%→84% in India [R1]) does not show willingness to pay monthly.',
    '- **Approach:** Secondary synthesis ([R1]–[R6]), India competitor audit ([R9]–[R13]), 5 provisional personas, margin modelling.',
    '- **Proposed Solutions:** AI Exam Pass (EXP-01), Student Flex Plan (EXP-02), and AI Value Receipt (EXP-03).',
    '- **Business Implications (Illustrative):** Lifting conversion 2%→5% at ₹199 adds +24.69% MRR vs ₹399 baseline, requiring 4.01% conversion for revenue parity and 4.62% for contribution-margin parity.',
    '',
    '## Secondary Evidence Snapshot',
    '- **Stanford AI Index 2026 / Chegg Global Student Survey [R1]:** Indian university students using GenAI for studies rose from **44% (2023)** to **84% (2025)** (+40 percentage points).',
    '- **Digital Education Council Global AI Student Survey 2024 [R2]:** **86%** use AI in studies, **54%** weekly (n = 3,839 across 16 countries — global context, not India-specific).',
    '- **FICCI & EY-Parthenon October 2026 [R3, R4]:** ~23% daily, ~43% several times/week, ~1% never (>23 institutions, >61 stakeholder interactions).',
    '- **Maharashtra JISEM 2025 [R6]:** n = 293 students across disciplines in Maharashtra; 40% ChatGPT share; 57.17% favour broader institutional adoption.',
    '- **Springer 2025 [R5]:** Study of n = 737 undergraduates in Spain; research brief cites 70% ChatGPT use vs. 1% paid (do NOT extrapolate to India; flagged Partially Verified pending full-text inspection).',
    '',
    '## Competitive Pricing Snapshot (Dec 19, 2026)',
    ...COMPETITORS.map((c) => `- **${c.name} (${c.company}):** ${c.indiaPricing}`),
    '',
    '## Proposed Growth Experiments (Subjective ICE Pre-Scoring — None Executed)',
    ...ranked.map(
      (e) =>
        `- **${e.code} — ${e.name}** (I:${e.ice.impact} / C:${e.ice.confidence} / E:${e.ice.ease} · Avg ${e.avg.toFixed(1)}): ${e.tagline}`
    ),
    '',
    '## Strategic Decision ("If I were leading this growth initiative…")',
    '- **Priority reconciliation:** Subjective general-funnel ICE places EXP-05 Contextual Upgrade (7.7) and EXP-03 AI Value Receipt (7.3) highest due to lighter ease across all users, whereas **EXP-01 AI Exam Pass (7.0)** is chosen as our **first student-specific monetization experiment** to test seasonal prepaid UPI demand directly without discounting recurring ARPU.',
    '- **Required evidence:** 7/14/30-day duration preference, Van Westendorp price bands, and self-funded vs. promo user mix from Nagpur fieldwork.',
    '- **Primary metric & stop conditions:** Incremental net revenue & contribution margin per eligible exam user; halt if recurring monthly cohort renewal drops >10% relative to held-out control, contribution margin turns negative vs. control, or refund/academic-integrity flags rise.',
    '',
    '## Authorship & Research Integrity',
    PROJECT_META.independenceStatement,
    '',
    PROJECT_META.aiAssistanceDisclosure,
    '',
  ];

  return lines.join('\n');
}

export function downloadTextFile(filename: string, content: string, mime = 'text/markdown;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
