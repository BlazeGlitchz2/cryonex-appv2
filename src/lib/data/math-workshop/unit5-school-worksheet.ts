import type { BioChapterWorksheet } from "@/lib/data/biology-workshop/types";
import { UNIT5_SCHOOL_Q1_Q10 } from "./unit5-school-q1-q10";
import { UNIT5_SCHOOL_Q11_Q19 } from "./unit5-school-q11-q19";

/**
 * Official School Revision Worksheet:
 * Jubail International School (Al-Hussan Education)
 * REVISION WORKSHEET UNIT 5 · GRADE 9 Semester 1 · MATHEMATICS (2026-2027)
 * Calculators are NOT allowed. All 19 Questions (45 parts, 85 marks total) with
 * ultra-detailed zero-assumed-knowledge explanations, non-calculator methods,
 * Cambridge worked solutions, mark-scheme checklists, examiner traps, and Fish Audio.
 */
export const UNIT5_SCHOOL_WORKSHEET: BioChapterWorksheet = {
  chapterNumber: 51,
  objectiveId: "math-ch5-fractions",
  title: "Jubail International School — Revision Worksheet Unit 5 (Q1–Q19 · Non-Calculator)",
  studyListPages: "Al-Hussan G9 Sem 1 (2026–2027) · Unit 5 Full Sheet",
  syllabusCodes: "0580 · Unit 5 (Fractions, Percentages & Standard Form · NO CALCULATOR)",
  sourceSummary:
    "Every single question (Q1–Q19, 45 sub-parts) from your Jubail International School Grade 9 Semester 1 Unit 5 Revision Worksheet — explained step by step from absolute zero with non-calculator shortcuts, Cambridge worked solutions, self-marking rubrics & Fish Audio",
  recommendedMinutes: 60,
  examPatterns: [
    {
      title: "Q1–Q5 & Q15–Q16 · Non-Calculator Fractions & Remaining-Fraction Chains",
      frequency: "Core Guaranteed",
      marks: "27 marks",
      howToSpot: "Simplify by HCF, ascending order (LCD), fraction of amount (÷ bottom × top), mixed-number +/−/×/÷, BIDMAS, and 'of the remaining' problems.",
      examinerTrap: "In Q5 & Q16 ('2/5 of the REMAINING'), NEVER subtract 3/8 + 2/5 directly! Always multiply (remaining 5/8) × (fraction left 3/5) = 3/8.",
    },
    {
      title: "Q6–Q8 · FDP Benchmarks & Mental Percentage Building Blocks",
      frequency: "Very High (90%+)",
      marks: "16 marks",
      howToSpot: "1/8 = 12.5%, 3/8 = 37.5%, 7/8 = 87.5%, finding 17.5% (10%+5%+2.5%) or 35% without a calculator, and % increase = (change ÷ original) × 100%.",
      examinerTrap: "For Q8 (SAR 80 → SAR 98), always divide the SAR 18 increase by the ORIGINAL SAR 80 — never by SAR 98!",
    },
    {
      title: "Q9–Q10 & Q17–Q18 · Reverse %, Compound Growth & Successive Multipliers",
      frequency: "Very High (90%+)",
      marks: "22 marks",
      howToSpot: "'Original price', 'before the increase', 'reduced by 20% then 15%', 'return to original price' (Q18b!).",
      examinerTrap: "In Q10c (−20% then −15%), overall decrease is 32% (0.80×0.85 = 0.68), NOT 35%! In Q18b, undoing −20% needs a +25% rise (20/80), NOT +20%!",
    },
    {
      title: "Q11–Q14 & Q19 · Non-Calculator Standard Form & BIDMAS",
      frequency: "Very High (90%+)",
      marks: "20 marks",
      howToSpot: "Write in A × 10ⁿ (1 ≤ A < 10), convert back to ordinary numbers, multiply/divide (index laws + re-normalise), add/subtract (match powers), and BIDMAS brackets.",
      examinerTrap: "Re-normalise 12 × 10³ → 1.2 × 10⁴ (Q13a)! Never add powers when adding (Q13c, Q19a), and always multiply BEFORE subtracting in Q19b!",
    },
  ],
  quickRules: [
    "NO CALCULATOR: Learn the 1/8 family cold — 1/8 = 12.5%, 3/8 = 37.5%, 5/8 = 62.5%, 7/8 = 87.5%",
    "Fractions: Convert mixed → improper FIRST; LCD for +/− (tops only); cross-cancel for ×; Keep–Flip–Change for ÷; BIDMAS brackets first",
    "Of the remaining (Q5 & Q16): Fraction left = (1 − first cut) × (1 − second cut) = (5/8) × (3/5) = 3/8!",
    "Reverse % without a calculator: Use the Unitary Shortcut! e.g. 80% = 144 → ÷8 → 10% = 18 → ×10 → 100% = 180",
    "Standard Form: 1 ≤ A < 10 strictly · × adds powers · ÷ subtracts powers · +/− matches the LARGER power first",
  ],
  mcqs: [],
  structured: [...UNIT5_SCHOOL_Q1_Q10, ...UNIT5_SCHOOL_Q11_Q19],
};

export function unit5SchoolWorksheetPassage(lessonId: string, step = 0): string {
  const sMatch = /^math-ws-51-s-(\d+)$/.exec(lessonId);
  if (!sMatch) return "";
  const sq = UNIT5_SCHOOL_WORKSHEET.structured.find((item) => item.number === Number(sMatch[1]));
  if (!sq) return "";
  if (step === 0) {
    return `Jubail International School Unit 5 Revision Worksheet, ${sq.title}. ${sq.stem}`;
  }
  const part = sq.parts[step - 1];
  if (!part) return "";
  return `Question ${sq.number} part ${part.label}, worth ${part.marks} marks. ${part.prompt} ${part.deep.inPlainEnglish} Model answer: ${part.finalAnswer}`;
}
