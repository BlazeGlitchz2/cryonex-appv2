import type { BioChapterWorksheet } from "@/lib/data/biology-workshop/types";

/**
 * Official School Revision Worksheet:
 * Jubail International School (Al-Hussan Education)
 * REVISION WORKSHEET UNIT 5 · GRADE 9 Semester 1 · MATHEMATICS (2026-2027)
 * Calculators are NOT allowed. All 19 Questions (43 parts, 85 marks total) with
 * full from-zero guidance, non-calculator methods, Cambridge worked solutions,
 * mark-scheme checklists, examiner traps, and Fish Audio narration.
 */
export const UNIT5_SCHOOL_WORKSHEET: BioChapterWorksheet = {
  chapterNumber: 51,
  objectiveId: "math-ch5-fractions",
  title: "Jubail International School — Revision Worksheet Unit 5 (Q1–Q19 · Non-Calculator)",
  studyListPages: "Al-Hussan G9 Sem 1 (2026–2027) · Unit 5 Full Sheet",
  syllabusCodes: "0580 · Unit 5 (Fractions, Percentages & Standard Form · NO CALCULATOR)",
  sourceSummary:
    "Every single question (Q1–Q19, 45 sub-parts) from your Jubail International School Grade 9 Semester 1 Unit 5 Revision Worksheet — complete with from-zero guidance, non-calculator shortcuts, Cambridge worked solutions, self-marking rubrics & Fish Audio",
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
  structured: [
    {
      number: 1,
      paperCode: "Unit 5 WS · Page 1",
      title: "Question 1 — Simplifying Fractions, Improper Fractions & Mixed Numbers",
      totalMarks: 5,
      stem: "Write each answer in the required form (NO calculator).",
      parts: [
        {
          label: "a)",
          commandWord: "SIMPLIFY",
          marks: 2,
          prompt: "Simplify 84/126 to its lowest terms.",
          markScheme: [
            "[M1] Divides numerator and denominator by common factors (e.g. ÷2 → 42/63, ÷7 → 6/9, or ÷42 directly)",
            "[A1] 2/3",
          ],
          finalAnswer: "2/3",
          deep: {
            inPlainEnglish: "Divide top and bottom step by step until no common factor remains: 84/126 ÷ 2 = 42/63, ÷ 7 = 6/9, ÷ 3 = 2/3.",
            conceptFromZero: "A fraction is in lowest terms (simplest form) when the HCF of numerator and denominator is 1. You don't need to spot HCF = 42 at once — divide in easy steps!",
            steps: [
              "Both 84 and 126 are even → divide by 2: 84/126 = 42/63.",
              "Both 42 and 63 are in the 7 times table → divide by 7: 42/63 = 6/9.",
              "Both 6 and 9 divide by 3 → 6/9 = 2/3. (HCF = 2 × 7 × 3 = 42; 2 and 3 share no factor > 1 ✓).",
            ],
            watchOut: "Never stop at 6/9 or 42/63 — keep dividing until numerator and denominator share no common factor other than 1!",
          },
        },
        {
          label: "b)",
          commandWord: "WRITE",
          marks: 1,
          prompt: "Write 5 7/9 as an improper fraction.",
          markScheme: ["[B1] (5 × 9 + 7) / 9 = 52/9"],
          finalAnswer: "52/9",
          deep: {
            inPlainEnglish: "Multiply the whole number 5 by denominator 9 to get 45, add numerator 7 to get 52, and keep 9 on the bottom: 52/9.",
            conceptFromZero: "Each whole equals 9 ninths, so 5 wholes = 45 ninths, plus 7 extra ninths = 52 ninths.",
            steps: [
              "Whole × denominator: 5 × 9 = 45.",
              "Add numerator: 45 + 7 = 52.",
              "Keep denominator 9: 52/9.",
            ],
            watchOut: "Never change the denominator when converting mixed to improper!",
          },
        },
        {
          label: "c)",
          commandWord: "WRITE",
          marks: 2,
          prompt: "Write 67/12 as a mixed number.",
          markScheme: [
            "[M1] Divides 67 by 12: 12 × 5 = 60 with remainder 7",
            "[A1] 5 7/12",
          ],
          finalAnswer: "5 7/12",
          deep: {
            inPlainEnglish: "12 goes into 67 five full times (5 × 12 = 60) with 7 left over, giving 5 and 7/12.",
            conceptFromZero: "To convert an improper fraction to a mixed number, divide numerator by denominator: quotient = whole number, remainder = new numerator.",
            steps: [
              "Count 12s up to 67: 12, 24, 36, 48, 60 (that is 5 full 12s; 6 × 12 = 72 is too big).",
              "Remainder: 67 − 60 = 7.",
              "Write as 5 7/12 (7 and 12 share no common factor, so it is already simplified ✓).",
            ],
            watchOut: "Always check if the leftover fraction part can be simplified further (7/12 cannot).",
          },
        },
      ],
    },
    {
      number: 2,
      paperCode: "Unit 5 WS · Page 1",
      title: "Question 2 — Comparing & Applying Fractions",
      totalMarks: 6,
      stem: "Compare and apply fractions without a calculator.",
      parts: [
        {
          label: "a)",
          commandWord: "ORDER",
          marks: 2,
          prompt: "Arrange 5/6, 7/12, 3/4 and 2/3 in ascending order.",
          markScheme: [
            "[M1] Converts all four fractions to LCD 12: 10/12, 7/12, 9/12, 8/12",
            "[A1] Ascending order using ORIGINAL fractions: 7/12, 2/3, 3/4, 5/6",
          ],
          finalAnswer: "7/12, 2/3, 3/4, 5/6",
          deep: {
            inPlainEnglish: "Rewrite all four fractions over 12 (10/12, 7/12, 9/12, 8/12), order from smallest to largest (7, 8, 9, 10), then write back the original fractions.",
            conceptFromZero: "Ascending means smallest to largest (going UP). A common denominator lets you compare numerators fairly.",
            steps: [
              "Find LCM of 6, 12, 4, 3 → LCD = 12.",
              "5/6 = 10/12 · 7/12 = 7/12 · 3/4 = 9/12 · 2/3 = 8/12.",
              "Order numerators smallest → largest: 7/12 < 8/12 < 9/12 < 10/12.",
              "Rewrite original fractions: 7/12, 2/3, 3/4, 5/6.",
            ],
            watchOut: "Always write your final ordered list using the ORIGINAL fractions from the question, and check ascending (small→big) vs descending!",
          },
        },
        {
          label: "b)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "Find 7/12 of 156.",
          markScheme: [
            "[M1] Divides by denominator first: 156 ÷ 12 = 13",
            "[A1] Multiplies by numerator: 13 × 7 = 91",
          ],
          finalAnswer: "91",
          deep: {
            inPlainEnglish: "Divide 156 by 12 first to get 13, then multiply 13 by 7 to get 91.",
            conceptFromZero: "Non-calculator golden rule for 'fraction of a number': ALWAYS divide by the bottom FIRST so the numbers stay tiny!",
            steps: [
              "156 ÷ 12: split 156 = 120 + 36 → 120÷12 = 10 and 36÷12 = 3 → 10 + 3 = 13.",
              "Multiply 13 × 7 = (10 × 7) + (3 × 7) = 70 + 21 = 91.",
            ],
            watchOut: "Don't multiply 7 × 156 = 1092 first — dividing 156 ÷ 12 = 13 first avoids huge arithmetic!",
          },
        },
        {
          label: "c)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "A class has 36 students. Five ninths of the students take part in a science competition. How many students do not take part?",
          markScheme: [
            "[M1] Finds fraction NOT taking part (1 − 5/9 = 4/9) OR calculates taking part (5/9 × 36 = 20)",
            "[A1] 16 students",
          ],
          finalAnswer: "16 students",
          deep: {
            inPlainEnglish: "If 5/9 take part, then 4/9 do NOT take part. Divide 36 by 9 to get 4, then multiply by 4 to get 16 students.",
            conceptFromZero: "A whole class is 9/9. Subtracting the 5/9 who compete leaves 4/9 who do not compete.",
            steps: [
              "Method 1 (fastest): Fraction not taking part = 1 − 5/9 = 4/9. Then 36 ÷ 9 = 4, and 4 × 4 = 16 students.",
              "Method 2 (check): Taking part = (5/9) × 36 = 5 × 4 = 20. Not taking part = 36 − 20 = 16 students ✓.",
            ],
            watchOut: "Read the last word carefully — it asks who do NOT take part (16), not who DO take part (20)!",
          },
        },
      ],
    },
    {
      number: 3,
      paperCode: "Unit 5 WS · Page 2",
      title: "Question 3 — Four Operations on Proper Fractions",
      totalMarks: 8,
      stem: "Calculate without a calculator. Give each answer in its simplest form.",
      parts: [
        {
          label: "a)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "5/8 + 7/12",
          markScheme: [
            "[M1] Common denominator 24: 15/24 + 14/24",
            "[A1] 29/24 (or 1 5/24)",
          ],
          finalAnswer: "29/24 (or 1 5/24)",
          deep: {
            inPlainEnglish: "LCD of 8 and 12 is 24. Convert to 15/24 + 14/24 and add tops only to get 29/24 (or 1 5/24).",
            conceptFromZero: "Addition requires matching denominators first — multiply 5/8 by 3/3 and 7/12 by 2/2.",
            steps: [
              "LCM(8, 12) = 24.",
              "5/8 = 15/24 and 7/12 = 14/24.",
              "15/24 + 14/24 = 29/24 = 1 5/24 (29 is prime so fully simplified ✓).",
            ],
            watchOut: "Never add denominators (8 + 12 = 20 is WRONG)!",
          },
        },
        {
          label: "b)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "7/9 − 5/18",
          markScheme: [
            "[M1] Converts 7/9 = 14/18 so 14/18 − 5/18 = 9/18",
            "[A1] Simplifies 9/18 = 1/2",
          ],
          finalAnswer: "1/2",
          deep: {
            inPlainEnglish: "Double top and bottom of 7/9 to get 14/18, subtract 5/18 to get 9/18, then simplify to 1/2.",
            conceptFromZero: "Since 18 is already a multiple of 9, you only need to scale the first fraction.",
            steps: [
              "LCD = 18: 7/9 = 14/18.",
              "14/18 − 5/18 = 9/18.",
              "Divide top & bottom by 9 → 1/2.",
            ],
            watchOut: "Do not leave 9/18 unsimplified — the prompt specifies 'simplest form'!",
          },
        },
        {
          label: "c)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "3/7 × 14/15",
          markScheme: [
            "[M1] Cross-cancels (3 & 15 ÷3 → 1, 5; 14 & 7 ÷7 → 2, 1) OR writes 42/105",
            "[A1] 2/5",
          ],
          finalAnswer: "2/5",
          deep: {
            inPlainEnglish: "Cross-cancel 3 with 15 (leaves 1 and 5) and 14 with 7 (leaves 2 and 1), then multiply across to get 2/5.",
            conceptFromZero: "Multiplying fractions does NOT need a common denominator — cancel diagonally first to keep numbers tiny!",
            steps: [
              "Cancel 3 and 15 by 3 → 1 and 5.",
              "Cancel 14 and 7 by 7 → 2 and 1.",
              "Multiply straight across: (1 × 2) / (1 × 5) = 2/5.",
            ],
            watchOut: "Only cancel a TOP with a BOTTOM — never cancel two tops or two bottoms!",
          },
        },
        {
          label: "d)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "5/6 ÷ 15/14",
          markScheme: [
            "[M1] Keep–Flip–Change: 5/6 × 14/15",
            "[A1] Cross-cancels to (1 × 7) / (3 × 3) = 7/9",
          ],
          finalAnswer: "7/9",
          deep: {
            inPlainEnglish: "Keep 5/6, flip 15/14 to 14/15, multiply, and cross-cancel (5 with 15 → 1, 3; 14 with 6 → 7, 3) to get 7/9.",
            conceptFromZero: "Dividing by a fraction equals multiplying by its reciprocal (flipped fraction).",
            steps: [
              "Keep–Flip–Change: 5/6 × 14/15.",
              "Cancel 5 & 15 (÷5 → 1, 3) and cancel 14 & 6 (÷2 → 7, 3).",
              "Multiply: (1 × 7) / (3 × 3) = 7/9.",
            ],
            watchOut: "Never cross-cancel BEFORE flipping the second fraction!",
          },
        },
      ],
    },
    {
      number: 4,
      paperCode: "Unit 5 WS · Page 2",
      title: "Question 4 — Mixed Number Operations",
      totalMarks: 7,
      stem: "Calculate without a calculator. Give each answer as a mixed number where appropriate.",
      parts: [
        {
          label: "a)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "3 1/4 + 2 5/6",
          markScheme: [
            "[M1] Improper over LCD 12: 13/4 + 17/6 = 39/12 + 34/12 = 73/12 (or wholes 5 + 13/12)",
            "[A1] 6 1/12",
          ],
          finalAnswer: "6 1/12",
          deep: {
            inPlainEnglish: "Convert to 13/4 + 17/6 = 39/12 + 34/12 = 73/12, and 73 ÷ 12 = 6 remainder 1, giving 6 and 1/12.",
            conceptFromZero: "Converting mixed numbers to improper fractions first works safely for ALL four operations.",
            steps: [
              "3 1/4 = 13/4 and 2 5/6 = 17/6.",
              "LCD of 4 and 6 is 12: 39/12 + 34/12 = 73/12.",
              "73 ÷ 12 = 6 remainder 1 (6 × 12 = 72) → 6 1/12.",
            ],
            watchOut: "If you add whole parts separately (3+2=5, 1/4+5/6=13/12), don't leave 5 13/12 — carry the extra 1 whole to get 6 1/12!",
          },
        },
        {
          label: "b)",
          commandWord: "CALCULATE",
          marks: 3,
          prompt: "6 1/3 − 2 3/4",
          markScheme: [
            "[M1] Converts to improper fractions: 19/3 − 11/4",
            "[M1] Common denominator 12: 76/12 − 33/12 = 43/12",
            "[A1] 3 7/12",
          ],
          finalAnswer: "3 7/12",
          deep: {
            inPlainEnglish: "Turn into improper fractions 19/3 − 11/4 = 76/12 − 33/12 = 43/12, which is 3 and 7/12.",
            conceptFromZero: "Notice 1/3 is SMALLER than 3/4 — improper fractions completely eliminate tricky borrowing mistakes!",
            steps: [
              "6 1/3 = 19/3 and 2 3/4 = 11/4.",
              "LCD = 12: 19×4 = 76 and 11×3 = 33 → 76/12 − 33/12 = 43/12.",
              "43 ÷ 12 = 3 remainder 7 (3 × 12 = 36) → 3 7/12.",
            ],
            watchOut: "Classic slip: subtracting 6−2=4 and 3/4−1/3 backwards to get 4 5/12 (WRONG!) — always convert to improper fractions!",
          },
        },
        {
          label: "c)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "2 2/5 ÷ 1 1/5",
          markScheme: [
            "[M1] Improper + reciprocal: 12/5 ÷ 6/5 = 12/5 × 5/6",
            "[A1] 2",
          ],
          finalAnswer: "2",
          deep: {
            inPlainEnglish: "12/5 divided by 6/5 becomes 12/5 times 5/6; the 5s cancel and 12 ÷ 6 equals 2.",
            conceptFromZero: "When two fractions share the same denominator (5), dividing them just divides their numerators (12 ÷ 6 = 2)!",
            steps: [
              "2 2/5 = 12/5 and 1 1/5 = 6/5.",
              "Keep–Flip–Change: 12/5 × 5/6 = 12/6 = 2.",
            ],
            watchOut: "Never divide the whole numbers and fraction parts separately!",
          },
        },
      ],
    },
    {
      number: 5,
      paperCode: "Unit 5 WS · Page 2",
      title: "Question 5 — Multi-Step Ribbon Word Problem ('Of the Remaining')",
      totalMarks: 3,
      stem: "A ribbon is 12 m long. First, 3/8 of the ribbon is used. Then 2/5 of the remaining ribbon is used. Find the length of ribbon left.",
      parts: [
        {
          label: "Full",
          commandWord: "SOLVE",
          marks: 3,
          prompt: "Find the exact length of ribbon left (in metres).",
          markScheme: [
            "[M1] After 1st cut: 5/8 remains = (5/8) × 12 = 7.5 m (or 15/2 m)",
            "[M1] After 2nd cut: 3/5 of remaining stays = (3/5) × (15/2) = 9/2 m (or 3/8 of 12 m)",
            "[A1] 4.5 m (or 4 1/2 m)",
          ],
          finalAnswer: "4.5 m (or 4 1/2 m)",
          deep: {
            inPlainEnglish: "First cut leaves 5/8 of the ribbon; second cut leaves 3/5 of that remainder. Multiply (5/8) × (3/5) = 3/8 of 12 m = 4.5 m!",
            conceptFromZero: "Whenever a problem says '2/5 of the REMAINING', multiply the fraction left after step 1 by the fraction left after step 2.",
            steps: [
              "Method A (Fraction shortcut — cleanest!): After using 3/8, fraction remaining = 5/8. After using 2/5 of that, 3/5 of it stays → (3/5) × (5/8) = 3/8 of total.",
              "Length left = (3/8) × 12 = 36/8 = 9/2 = 4.5 m.",
              "Method B (Metres step-by-step): Used 1st = (3/8)×12 = 4.5 m → left = 7.5 m. Used 2nd = (2/5)×7.5 = 3 m → left = 7.5 − 3 = 4.5 m ✓.",
            ],
            watchOut: "NEVER do 1 − (3/8 + 2/5) — the 2/5 is taken from the REMAINING 7.5 m, NOT from the original 12 m!",
          },
        },
      ],
    },
    {
      number: 6,
      paperCode: "Unit 5 WS · Page 3",
      title: "Question 6 — Converting Between Fractions, Decimals & Percentages",
      totalMarks: 5,
      stem: "Convert the following without a calculator.",
      parts: [
        {
          label: "a)",
          commandWord: "CONVERT",
          marks: 2,
          prompt: "Express 7/8 as a percentage.",
          markScheme: [
            "[M1] Uses 7/8 × 100% = 700 ÷ 8 (or 100% − 12.5%)",
            "[A1] 87.5%",
          ],
          finalAnswer: "87.5%",
          deep: {
            inPlainEnglish: "1/8 is 12.5%, so 7/8 is 100% − 12.5% = 87.5% (or 7 × 12.5% = 87.5%).",
            conceptFromZero: "Memorising 1/8 = 12.5% makes every eighth instant on non-calculator exams!",
            steps: [
              "Fastest way: 7/8 = 1 − 1/8 = 100% − 12.5% = 87.5%.",
              "Check by division: 700 ÷ 8 → 350 ÷ 4 → 175 ÷ 2 = 87.5% ✓.",
            ],
            watchOut: "Don't round 87.5% to 88% — give the exact decimal percentage!",
          },
        },
        {
          label: "b)",
          commandWord: "CONVERT",
          marks: 1,
          prompt: "Express 0.064 as a percentage.",
          markScheme: ["[B1] 0.064 × 100 = 6.4%"],
          finalAnswer: "6.4%",
          deep: {
            inPlainEnglish: "Multiply by 100 (shift decimal point 2 places right): 0.064 → 6.4%.",
            conceptFromZero: "Percent means per 100, so Decimal → Percentage ALWAYS multiplies by 100.",
            steps: [
              "Shift decimal point 2 jumps right: 0.064 → 6.4.",
              "Attach % sign: 6.4%.",
            ],
            watchOut: "Don't write 64% (that is 0.64) or 0.64% (only 1 jump)!",
          },
        },
        {
          label: "c)",
          commandWord: "CONVERT",
          marks: 2,
          prompt: "Write 37.5% as a fraction in its simplest form.",
          markScheme: [
            "[M1] 37.5/100 = 375/1000 (or 3 × 12.5% = 3 × 1/8)",
            "[A1] 3/8",
          ],
          finalAnswer: "3/8",
          deep: {
            inPlainEnglish: "Write 37.5/100, multiply top and bottom by 10 to clear the decimal (375/1000), then divide by 125 (or by 25 then 5) to get 3/8.",
            conceptFromZero: "Clear decimals inside a fraction by multiplying numerator and denominator by 10 first.",
            steps: [
              "37.5% = 37.5/100 = 375/1000.",
              "Divide by 25: 375 ÷ 25 = 15, 1000 ÷ 25 = 40 → 15/40.",
              "Divide by 5: 15/40 = 3/8. (Benchmark check: 3 × 12.5% = 37.5% ✓).",
            ],
            watchOut: "Never leave a decimal inside a fraction like 37.5/100!",
          },
        },
      ],
    },
    {
      number: 7,
      paperCode: "Unit 5 WS · Page 3",
      title: "Question 7 — Non-Calculator Percentage Calculations",
      totalMarks: 8,
      stem: "Calculate each percentage cleanly without a calculator using mental building blocks.",
      parts: [
        {
          label: "a)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "Find 17.5% of 240.",
          markScheme: [
            "[M1] Breaks into 10% (24) + 5% (12) + 2.5% (6)",
            "[A1] 42",
          ],
          finalAnswer: "42",
          deep: {
            inPlainEnglish: "Split 17.5% into 10% + 5% + 2.5%: 24 + 12 + 6 = 42.",
            conceptFromZero: "Any tricky non-calculator percentage splits into easy halves: 10% → halve for 5% → halve again for 2.5%!",
            steps: [
              "10% of 240 = 24.",
              "5% of 240 = half of 24 = 12.",
              "2.5% of 240 = half of 12 = 6.",
              "Total: 24 + 12 + 6 = 42.",
            ],
            watchOut: "Check your sum: 24 + 12 = 36, 36 + 6 = 42 (not 40!).",
          },
        },
        {
          label: "b)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "Express 42 as a percentage of 120.",
          markScheme: [
            "[M1] Forms fraction (42/120) × 100% and simplifies to 7/20 × 100%",
            "[A1] 35%",
          ],
          finalAnswer: "35%",
          deep: {
            inPlainEnglish: "Simplify 42/120 by dividing by 6 to get 7/20, then multiply top and bottom by 5 to get 35/100 = 35%.",
            conceptFromZero: "'A as a percentage of B' ALWAYS means (A ÷ B) × 100%.",
            steps: [
              "Write fraction: 42/120.",
              "Divide top & bottom by 6: 42÷6 = 7, 120÷6 = 20 → 7/20.",
              "Scale denominator 20 → 100 (×5): 7 × 5 = 35%.",
            ],
            watchOut: "Make sure 120 (the 'of' quantity) goes on the BOTTOM!",
          },
        },
        {
          label: "c)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "Increase 360 by 12.5%.",
          markScheme: [
            "[M1] Finds 12.5% = 1/8 of 360 = 45",
            "[A1] 360 + 45 = 405",
          ],
          finalAnswer: "405",
          deep: {
            inPlainEnglish: "12.5% is exactly 1/8. One eighth of 360 is 45, so adding 45 to 360 gives 405.",
            conceptFromZero: "Knowing 12.5% = 1/8 turns a decimal-percentage question into one quick division by 8!",
            steps: [
              "12.5% = 1/8.",
              "360 ÷ 8 = 45 (check: 360÷2=180, ÷2=90, ÷2=45).",
              "Increase: 360 + 45 = 405.",
            ],
            watchOut: "Don't stop at 45 — the question says INCREASE 360 by 12.5%, so add 45 back onto 360!",
          },
        },
        {
          label: "d)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "Decrease 240 by 35%.",
          markScheme: [
            "[M1] Finds 35% of 240: 30% (72) + 5% (12) = 84",
            "[A1] 240 − 84 = 156",
          ],
          finalAnswer: "156",
          deep: {
            inPlainEnglish: "10% is 24 so 30% is 72 and 5% is 12; total 35% is 84. Subtract 84 from 240 to get 156.",
            conceptFromZero: "Decrease means find the percentage amount and SUBTRACT it from the original.",
            steps: [
              "10% of 240 = 24 → 30% = 3 × 24 = 72.",
              "5% of 240 = 12 → 35% = 72 + 12 = 84.",
              "Decrease: 240 − 84 = 156.",
            ],
            watchOut: "Double-check subtraction: 240 − 80 = 160, then 160 − 4 = 156 ✓.",
          },
        },
      ],
    },
    {
      number: 8,
      paperCode: "Unit 5 WS · Page 3",
      title: "Question 8 — Percentage Increase Problem",
      totalMarks: 3,
      stem: "The price of a school bag rises from SAR 80 to SAR 98. Calculate the percentage increase.",
      parts: [
        {
          label: "Full",
          commandWord: "CALCULATE",
          marks: 3,
          prompt: "Calculate the percentage increase in the price of the school bag.",
          markScheme: [
            "[B1] Increase = 98 − 80 = SAR 18",
            "[M1] % increase = (18 ÷ 80) × 100%",
            "[A1] 22.5%",
          ],
          finalAnswer: "22.5%",
          deep: {
            inPlainEnglish: "The bag rose by SAR 18 out of the original SAR 80. Simplify 18/80 = 9/40, times 100 = 90/4 = 22.5%.",
            conceptFromZero: "Percentage increase = (increase ÷ ORIGINAL price) × 100%.",
            steps: [
              "Increase = 98 − 80 = SAR 18.",
              "(18 / 80) × 100% = (9 / 40) × 100% = 900 / 40 = 90 / 4.",
              "90 ÷ 4 = 45 ÷ 2 = 22.5%.",
            ],
            watchOut: "ALWAYS divide by the original SAR 80 — NEVER divide by the new price SAR 98!",
          },
        },
      ],
    },
    {
      number: 9,
      paperCode: "Unit 5 WS · Page 4",
      title: "Question 9 — Reverse Percentages & Percentage Profit",
      totalMarks: 8,
      stem: "Solve each problem without a calculator using the Unitary Reverse-% shortcut.",
      parts: [
        {
          label: "a)",
          commandWord: "CALCULATE",
          marks: 3,
          prompt: "A jacket is sold for SAR 144 after a 20% discount. Find its original price.",
          markScheme: [
            "[B1] Recognises SAR 144 represents 100% − 20% = 80%",
            "[M1] Unitary/multiplier: 144 ÷ 0.80 (or 10% = 144 ÷ 8 = 18)",
            "[A1] SAR 180",
          ],
          finalAnswer: "SAR 180",
          deep: {
            inPlainEnglish: "After 20% off, SAR 144 is 80%. Divide by 8 to get 10% = SAR 18, then multiply by 10 to get 100% = SAR 180.",
            conceptFromZero: "Reverse percentage (Extended): when given the price AFTER a discount, divide by the remaining percentage — never add 20% of 144!",
            steps: [
              "Sale price = 100% − 20% = 80% = SAR 144.",
              "Divide both sides by 8: 10% = 144 ÷ 8 = SAR 18.",
              "Multiply both sides by 10: 100% = SAR 180.",
              "Check: 20% of 180 = 36; 180 − 36 = 144 ✓!",
            ],
            watchOut: "Trap: 144 + 20% of 144 = 172.80 (WRONG — wrong base!). Always use 80% = 144!",
          },
        },
        {
          label: "b)",
          commandWord: "CALCULATE",
          marks: 3,
          prompt: "A school club has 132 members after its membership increased by 10%. How many members were there before the increase?",
          markScheme: [
            "[B1] Recognises 132 represents 100% + 10% = 110%",
            "[M1] 132 ÷ 1.10 (or 10% = 132 ÷ 11 = 12)",
            "[A1] 120 members",
          ],
          finalAnswer: "120 members",
          deep: {
            inPlainEnglish: "132 members equals 110%. Divide by 11 to get 10% = 12 members, then multiply by 10 to get 100% = 120 members.",
            conceptFromZero: "'Before the increase' is a classic Reverse Percentage trigger word!",
            steps: [
              "110% = 132 members.",
              "Divide by 11: 10% = 132 ÷ 11 = 12 members.",
              "Multiply by 10: 100% = 120 members.",
              "Check: 120 + 10% of 120 = 120 + 12 = 132 ✓!",
            ],
            watchOut: "Do NOT take 10% off 132 (132 − 13.2 = 118.8 — impossible for people AND wrong method!).",
          },
        },
        {
          label: "c)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "A shop buys a backpack for SAR 85 and sells it for SAR 102. Find the percentage profit on the cost price.",
          markScheme: [
            "[M1] Profit = 102 − 85 = SAR 17; % profit = (17 ÷ 85) × 100%",
            "[A1] 20%",
          ],
          finalAnswer: "20%",
          deep: {
            inPlainEnglish: "Profit is SAR 17. Notice 17 × 5 = 85, so 17/85 simplifies straight to 1/5 = 20%!",
            conceptFromZero: "Percentage profit is ALWAYS (profit ÷ COST price) × 100%.",
            steps: [
              "Profit = 102 − 85 = SAR 17.",
              "17 / 85 = 1 / 5 (since 5 × 17 = 85).",
              "1/5 × 100% = 20%.",
            ],
            watchOut: "Always divide profit by the COST price (SAR 85), never the selling price (SAR 102)!",
          },
        },
      ],
    },
    {
      number: 10,
      paperCode: "Unit 5 WS · Page 4",
      title: "Question 10 — Multi-Step & Successive Percentage Problems",
      totalMarks: 7,
      stem: "Solve the following multi-step percentage problems without a calculator.",
      parts: [
        {
          label: "a)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "A bicycle costs SAR 400. Its price is increased by 15%, then reduced by 10%. Find the final price.",
          markScheme: [
            "[M1] After +15%: 400 + 60 = SAR 460",
            "[A1] After −10% of 460: 460 − 46 = SAR 414",
          ],
          finalAnswer: "SAR 414",
          deep: {
            inPlainEnglish: "Add 15% of 400 (+60 → 460), then subtract 10% of the NEW price 460 (−46 → SAR 414).",
            conceptFromZero: "In successive changes, the second percentage ALWAYS applies to the updated intermediate value (not back to 400!).",
            steps: [
              "Step 1 (+15%): 10% of 400 = 40, 5% = 20 → +60 → SAR 460.",
              "Step 2 (−10%): 10% of 460 = 46 → 460 − 46 = SAR 414.",
            ],
            watchOut: "Do NOT combine +15% and −10% into +5% (400 × 1.05 = 420 — WRONG by SAR 6!).",
          },
        },
        {
          label: "b)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "The population of a town is 8,000. It increases by 10% each year for two years. Find the population at the end of the second year.",
          markScheme: [
            "[M1] End of Year 1: 8,000 + 800 = 8,800 (or 8,000 × 1.1²)",
            "[A1] End of Year 2: 8,800 + 880 = 9,680",
          ],
          finalAnswer: "9,680",
          deep: {
            inPlainEnglish: "Year 1 grows by 800 to 8,800; Year 2 grows by 10% of 8,800 (+880) to reach 9,680.",
            conceptFromZero: "Compound growth means Year 2's 10% grows on top of Year 1's new population (8,800), not the original 8,000.",
            steps: [
              "Year 1: 8,000 + (10% of 8,000) = 8,000 + 800 = 8,800.",
              "Year 2: 8,800 + (10% of 8,800) = 8,800 + 880 = 9,680.",
            ],
            watchOut: "Simple-interest trap: adding 20% = 1,600 gives 9,600 (misses the extra 80 from compounding!).",
          },
        },
        {
          label: "c)",
          commandWord: "CALCULATE",
          marks: 3,
          prompt: "A price is reduced by 20%, then reduced by a further 15%. Find the overall percentage decrease.",
          markScheme: [
            "[M1] Uses starting value 100 (100 → 80 → 80 − 12 = 68) OR multipliers 0.80 × 0.85 = 0.68",
            "[M1] Overall decrease = 100 − 68",
            "[A1] 32%",
          ],
          finalAnswer: "32%",
          deep: {
            inPlainEnglish: "Start with 100: reduce by 20% → 80; reduce 80 by 15% (−12) → 68. Overall drop = 100 − 68 = 32%!",
            conceptFromZero: "When no starting price is given, pretend the price is 100 (or multiply 0.80 × 0.85 = 0.68)!",
            steps: [
              "Let original price = 100.",
              "After −20%: 100 − 20 = 80.",
              "After −15% of 80: 10% of 80 = 8, 5% = 4 → −12 → 80 − 12 = 68.",
              "Overall percentage decrease = 100% − 68% = 32%.",
            ],
            watchOut: "NEVER simply add 20% + 15% = 35% — the 15% discount only cuts off 12, not 15!",
          },
        },
      ],
    },
    {
      number: 11,
      paperCode: "Unit 5 WS · Page 5",
      title: "Question 11 — Writing Numbers in Standard Form",
      totalMarks: 2,
      stem: "Write each number in standard form A × 10ⁿ (1 ≤ A < 10).",
      parts: [
        {
          label: "a)",
          commandWord: "WRITE",
          marks: 1,
          prompt: "7,250,000",
          markScheme: ["[B1] 7.25 × 10⁶"],
          finalAnswer: "7.25 × 10⁶",
          deep: {
            inPlainEnglish: "Place decimal after 7 to get 7.25; there are 6 digits after 7, so 7.25 × 10⁶.",
            conceptFromZero: "Large numbers (≥ 10) always have a positive exponent equal to the number of decimal hops.",
            steps: [
              "Front number 1 ≤ A < 10 → 7.25.",
              "Count hops from end to after 7: 6 hops → 7.25 × 10⁶.",
            ],
            watchOut: "Don't count only the zeroes (4 zeroes) — count ALL digits after the 7 (2, 5, 0, 0, 0, 0 = 6 hops)!",
          },
        },
        {
          label: "b)",
          commandWord: "WRITE",
          marks: 1,
          prompt: "0.0000846",
          markScheme: ["[B1] 8.46 × 10⁻⁵"],
          finalAnswer: "8.46 × 10⁻⁵",
          deep: {
            inPlainEnglish: "First non-zero digit 8 sits in the 5th place after the decimal point, so 8.46 × 10⁻⁵.",
            conceptFromZero: "Shortcut for tiny decimals: negative power = position of the first non-zero digit after the decimal point!",
            steps: [
              "Count places after decimal point to '8': 0(1), 0(2), 0(3), 0(4), 8(5) → −5.",
              "Write cleanly: 8.46 × 10⁻⁵.",
            ],
            watchOut: "There are 4 zeroes after the decimal point, so '8' is in the 5th place (10⁻⁵, NOT 10⁻⁴)!",
          },
        },
      ],
    },
    {
      number: 12,
      paperCode: "Unit 5 WS · Page 5",
      title: "Question 12 — Converting Standard Form to Ordinary Numbers",
      totalMarks: 2,
      stem: "Write each number as an ordinary number.",
      parts: [
        {
          label: "a)",
          commandWord: "WRITE",
          marks: 1,
          prompt: "3.42 × 10⁷",
          markScheme: ["[B1] 34,200,000"],
          finalAnswer: "34,200,000",
          deep: {
            inPlainEnglish: "Shift decimal 7 places right: 2 places pass 4 and 2, plus 5 trailing zeroes → 34,200,000.",
            conceptFromZero: "Positive power n = shift decimal point n places right, padding empty spots with zeroes.",
            steps: [
              "2 hops move past '42' → 342.",
              "5 remaining hops add five zeroes → 34,200,000.",
            ],
            watchOut: "Don't blindly tack on 7 zeroes — '42' already uses 2 of the 7 hops!",
          },
        },
        {
          label: "b)",
          commandWord: "WRITE",
          marks: 1,
          prompt: "6.08 × 10⁻⁴",
          markScheme: ["[B1] 0.000608"],
          finalAnswer: "0.000608",
          deep: {
            inPlainEnglish: "Power −4 puts digit 6 in the 4th place after the decimal point: three zeroes then 608 → 0.000608.",
            conceptFromZero: "For 10⁻⁴, put 0. followed by (4 − 1) = 3 zeroes, then all the digits of A.",
            steps: [
              "Exponent is −4 → digit '6' sits in the 4th decimal place.",
              "Write 0. + three zeroes + 608 → 0.000608.",
            ],
            watchOut: "Keep the interior zero in 608 — writing 0.00068 drops a digit!",
          },
        },
      ],
    },
    {
      number: 13,
      paperCode: "Unit 5 WS · Page 5",
      title: "Question 13 — Four Standard Form Operations (Non-Calculator)",
      totalMarks: 8,
      stem: "Calculate without a calculator. Give each answer in standard form.",
      parts: [
        {
          label: "a)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "(3 × 10⁵) × (4 × 10⁻²)",
          markScheme: [
            "[M1] 12 × 10⁵⁺⁽⁻²⁾ = 12 × 10³",
            "[A1] Re-normalises to 1.2 × 10⁴",
          ],
          finalAnswer: "1.2 × 10⁴",
          deep: {
            inPlainEnglish: "3 × 4 = 12 and 5 + (−2) = 3 giving 12 × 10³, then re-normalise 12 = 1.2 × 10¹ → 1.2 × 10⁴.",
            conceptFromZero: "Multiply front numbers, ADD powers, then enforce 1 ≤ A < 10 using bracket re-normalisation.",
            steps: [
              "Fronts: 3 × 4 = 12. Powers: 5 + (−2) = 3 → 12 × 10³.",
              "Re-normalise: (1.2 × 10¹) × 10³ = 1.2 × 10⁴.",
            ],
            watchOut: "Never leave 12 × 10³ un-normalised — 12 is not less than 10!",
          },
        },
        {
          label: "b)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "(8.4 × 10⁷) ÷ (2.1 × 10³)",
          markScheme: [
            "[M1] (8.4 ÷ 2.1) × 10⁷⁻³",
            "[A1] 4 × 10⁴",
          ],
          finalAnswer: "4 × 10⁴",
          deep: {
            inPlainEnglish: "8.4 ÷ 2.1 = 4 (same as 84 ÷ 21) and 7 − 3 = 4, giving 4 × 10⁴.",
            conceptFromZero: "Divide front numbers and SUBTRACT powers of 10.",
            steps: [
              "8.4 ÷ 2.1 = 84 ÷ 21 = 4.",
              "10⁷ ÷ 10³ = 10⁴.",
              "Result: 4 × 10⁴ (already 1 ≤ 4 < 10 ✓).",
            ],
            watchOut: "Check 4 × 2.1 = 8.4 to verify your division cleanly!",
          },
        },
        {
          label: "c)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "(5.6 × 10⁶) + (7.5 × 10⁵)",
          markScheme: [
            "[M1] Matches powers to 10⁶: (5.6 + 0.75) × 10⁶",
            "[A1] 6.35 × 10⁶",
          ],
          finalAnswer: "6.35 × 10⁶",
          deep: {
            inPlainEnglish: "Rewrite 7.5 × 10⁵ as 0.75 × 10⁶ so both share 10⁶, then add 5.6 + 0.75 = 6.35 × 10⁶.",
            conceptFromZero: "To add standard-form numbers, ALWAYS match both terms to the LARGER power of 10 first!",
            steps: [
              "Larger power is 10⁶ → rewrite 7.5 × 10⁵ = 0.75 × 10⁶.",
              "Add aligned decimals: 5.60 + 0.75 = 6.35.",
              "Final answer: 6.35 × 10⁶.",
            ],
            watchOut: "NEVER add exponents (10⁶ + 10⁵ ≠ 10¹¹)!",
          },
        },
        {
          label: "d)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "(9.2 × 10⁻³) − (3.4 × 10⁻⁴)",
          markScheme: [
            "[M1] Matches powers to larger power 10⁻³: (9.2 − 0.34) × 10⁻³",
            "[A1] 8.86 × 10⁻³",
          ],
          finalAnswer: "8.86 × 10⁻³",
          deep: {
            inPlainEnglish: "−3 is larger than −4, so rewrite 3.4 × 10⁻⁴ as 0.34 × 10⁻³, then subtract 9.20 − 0.34 = 8.86 × 10⁻³.",
            conceptFromZero: "With negative powers, the LESS negative power (−3) is the LARGER power!",
            steps: [
              "Rewrite 3.4 × 10⁻⁴ = 0.34 × 10⁻³.",
              "Align decimals carefully: 9.20 − 0.34 = 8.86.",
              "Final answer: 8.86 × 10⁻³.",
            ],
            watchOut: "Check subtraction: 8.86 + 0.34 = 9.20 ✓ (don't slip and write 8.94!).",
          },
        },
      ],
    },
    {
      number: 14,
      paperCode: "Unit 5 WS · Page 5",
      title: "Question 14 — Stack of Sheets Standard Form Problem",
      totalMarks: 3,
      stem: "One sheet of material is 2.5 × 10⁻⁴ m thick. Find the total thickness, in standard form, of a stack of 320 such sheets.",
      parts: [
        {
          label: "Full",
          commandWord: "CALCULATE",
          marks: 3,
          prompt: "Calculate the total thickness of 320 sheets in standard form (in metres).",
          markScheme: [
            "[M1] Writes 320 = 3.2 × 10² and sets up (2.5 × 10⁻⁴) × (3.2 × 10²)",
            "[M1] Computes 2.5 × 3.2 = 8 (or 2.5 × 320 = 800) and powers −4 + 2 = −2",
            "[A1] 8 × 10⁻² m",
          ],
          finalAnswer: "8 × 10⁻² m",
          deep: {
            inPlainEnglish: "Convert 320 to 3.2 × 10². Multiply 2.5 × 3.2 = 8 and add powers −4 + 2 = −2, giving 8 × 10⁻² m!",
            conceptFromZero: "Non-calculator trick: 2.5 × 3.2 = (5/2) × 3.2 = 5 × 1.6 = 8.0!",
            steps: [
              "Write 320 in standard form: 3.2 × 10².",
              "Multiply fronts: 2.5 × 3.2 = 2.5 × 4 × 0.8 = 10 × 0.8 = 8.",
              "Add powers: 10⁻⁴ × 10² = 10⁻².",
              "Total thickness = 8 × 10⁻² m (= 0.08 m = 8 cm ✓).",
            ],
            watchOut: "Don't forget the unit (m) and check 8 is already between 1 and 10!",
          },
        },
      ],
    },
    {
      number: 15,
      paperCode: "Unit 5 WS · Page 6",
      title: "Question 15 — Challenge BIDMAS with Fractions",
      totalMarks: 5,
      stem: "Calculate without a calculator and give each answer as a fraction in its simplest form.",
      parts: [
        {
          label: "a)",
          commandWord: "CALCULATE",
          marks: 3,
          prompt: "(2 1/4 − 5/6) ÷ 1 1/2",
          markScheme: [
            "[M1] Inside brackets: 9/4 − 5/6 = 27/12 − 10/12 = 17/12",
            "[M1] Divides by 3/2 via reciprocal: (17/12) × (2/3)",
            "[A1] 17/18",
          ],
          finalAnswer: "17/18",
          deep: {
            inPlainEnglish: "Do brackets first: 9/4 − 5/6 = 27/12 − 10/12 = 17/12. Then divide by 3/2 by multiplying by 2/3, cancel 2 with 12 (→ 6), getting 17/18.",
            conceptFromZero: "BIDMAS says Brackets FIRST, then Division (Keep–Flip–Change).",
            steps: [
              "Convert mixed numbers: 2 1/4 = 9/4 and 1 1/2 = 3/2.",
              "Brackets (LCD 12): 9/4 − 5/6 = 27/12 − 10/12 = 17/12.",
              "Divide by 3/2: (17/12) × (2/3) = (17/6) × (1/3) = 17/18.",
            ],
            watchOut: "Always finish the brackets into ONE single fraction before flipping 3/2!",
          },
        },
        {
          label: "b)",
          commandWord: "CALCULATE",
          marks: 2,
          prompt: "3/5 − (2/3 × 3/8)",
          markScheme: [
            "[M1] Brackets first: (2/3) × (3/8) = 2/8 = 1/4",
            "[A1] 3/5 − 1/4 = 12/20 − 5/20 = 7/20",
          ],
          finalAnswer: "7/20",
          deep: {
            inPlainEnglish: "Inside brackets, the 3s cancel leaving 2/8 = 1/4. Then 3/5 − 1/4 = 12/20 − 5/20 = 7/20.",
            conceptFromZero: "Simplify the bracket product down to 1/4 FIRST so the LCD is tiny (20 instead of 120)!",
            steps: [
              "Brackets: (2/3) × (3/8) → cancel 3s → 2/8 = 1/4.",
              "Subtract over LCD 20: 3/5 − 1/4 = 12/20 − 5/20 = 7/20.",
            ],
            watchOut: "Do NOT subtract 3/5 − 2/3 first — BIDMAS requires brackets/multiplication before subtraction!",
          },
        },
      ],
    },
    {
      number: 16,
      paperCode: "Unit 5 WS · Page 6",
      title: "Question 16 — Challenge Reverse 'Remaining Fraction' Tank Problem",
      totalMarks: 4,
      stem: "A tank is full. First, 3/8 of the water is drained. Then 2/5 of the remaining water is drained. There are now 45 litres left. Find the capacity of the tank.",
      parts: [
        {
          label: "Full",
          commandWord: "SOLVE",
          marks: 4,
          prompt: "Find the total capacity of the tank (in litres).",
          markScheme: [
            "[M1] After 1st drain: 1 − 3/8 = 5/8 of tank remains",
            "[M1] After 2nd drain: (1 − 2/5) × (5/8) = (3/5) × (5/8) = 3/8 of tank is left",
            "[M1] 3/8 of capacity = 45 L ⇒ 1/8 = 15 L",
            "[A1] Capacity = 15 × 8 = 120 litres",
          ],
          finalAnswer: "120 litres",
          deep: {
            inPlainEnglish: "Just like Q5, (5/8) × (3/5) = 3/8 of the tank is left! Since 3/8 equals 45 litres, 1/8 is 15 litres, so the full 8/8 tank holds 120 litres.",
            conceptFromZero: "Find the fraction remaining AFTER both drains first, equate it to 45 litres, then divide by the numerator and multiply by the denominator!",
            steps: [
              "After draining 3/8, fraction remaining = 5/8.",
              "After draining 2/5 of that remaining water, 3/5 of it stays → (3/5) × (5/8) = 3/8 of full tank.",
              "So 3/8 = 45 litres → 1/8 = 45 ÷ 3 = 15 litres.",
              "Full capacity (8/8) = 15 × 8 = 120 litres.",
              "Verify forward: 120 − 45 = 75 L; drain 2/5 of 75 (= 30 L) → 75 − 30 = 45 L ✓!",
            ],
            watchOut: "Never add 3/8 + 2/5 = 31/40! Always multiply the remaining fractions: (5/8) × (3/5) = 3/8!",
          },
        },
      ],
    },
    {
      number: 17,
      paperCode: "Unit 5 WS · Page 6",
      title: "Question 17 — Challenge Reverse Successive Percentage Problem",
      totalMarks: 4,
      stem: "A product is reduced in price by 25% and then the reduced price is increased by 20%. Its final price is SAR 180. Find its original price.",
      parts: [
        {
          label: "Full",
          commandWord: "SOLVE",
          marks: 4,
          prompt: "Find the original price of the product (in SAR).",
          markScheme: [
            "[M1] Writes multipliers: −25% → 0.75 (3/4) and +20% → 1.20 (6/5)",
            "[M1] Combined multiplier = (3/4) × (6/5) = 18/20 = 0.90 (90%)",
            "[M1] Reverses: Original = 180 ÷ 0.90 (or 90% = 180 ⇒ 10% = 20)",
            "[A1] SAR 200",
          ],
          finalAnswer: "SAR 200",
          deep: {
            inPlainEnglish: "Combine the two changes as fractions: (3/4) × (6/5) = 9/10 = 90%. Since 90% = SAR 180, 10% = SAR 20, so 100% = SAR 200!",
            conceptFromZero: "You can either combine the multipliers first (0.75 × 1.20 = 0.90) OR reverse one step at a time (180 ÷ 1.20 = 150, then 150 ÷ 0.75 = 200)!",
            steps: [
              "Method 1 (Combined multiplier): 0.75 × 1.20 = (3/4) × (6/5) = 9/10 = 0.90 (90%).",
              "90% = SAR 180 → 10% = 180 ÷ 9 = SAR 20 → 100% = SAR 200.",
              "Method 2 (Step-by-step reverse): Undo +20% (120% = 180 → 150); undo −25% (75% = 150 → 200).",
              "Check forward: 200 − 25% = 150; 150 + 20% = 150 + 30 = 180 ✓!",
            ],
            watchOut: "Trap: thinking −25% + 20% = −5% (dividing by 0.95 gives 189.47 — WRONG!). Always MULTIPLY multipliers!",
          },
        },
      ],
    },
    {
      number: 18,
      paperCode: "Unit 5 WS · Page 7",
      title: "Question 18 — Combined Multiplier & Exact Undo Percentage",
      totalMarks: 6,
      stem: "Solve both high-level percentage problems without a calculator.",
      parts: [
        {
          label: "a)",
          commandWord: "CALCULATE",
          marks: 3,
          prompt: "A quantity increases by 20% and then decreases by 12.5%. Find the overall percentage change. State whether it is an increase or a decrease.",
          markScheme: [
            "[M1] Uses fractions/multipliers: +20% → 6/5 (1.20) and −12.5% → 7/8 (0.875) OR starts at 100 → 120 → 120 − 15 = 105",
            "[M1] Combined = (6/5) × (7/8) = 42/40 = 21/20 = 1.05 (105%)",
            "[A1] 5% increase (must state 'increase'!)",
          ],
          finalAnswer: "5% increase",
          deep: {
            inPlainEnglish: "Start with 100: +20% gives 120; then subtract 12.5% (= 1/8) of 120, which is 15 → 120 − 15 = 105. That is a 5% increase!",
            conceptFromZero: "Starting at 100 and turning 12.5% into 1/8 makes this instant without a calculator!",
            steps: [
              "Let starting quantity = 100.",
              "Increase by 20%: 100 + 20 = 120.",
              "Decrease by 12.5% (= 1/8): 120 ÷ 8 = 15 → 120 − 15 = 105.",
              "Overall change: 105 − 100 = +5 → 5% increase.",
            ],
            watchOut: "Read the second sentence! You MUST state 'increase' (writing just '5%' drops a mark!), and do NOT write 20% − 12.5% = 7.5%!",
          },
        },
        {
          label: "b)",
          commandWord: "CALCULATE",
          marks: 3,
          prompt: "The price of a watch is reduced by 20%. By what percentage must the reduced price increase to return to its original price?",
          markScheme: [
            "[M1] Sets original = 100 → reduced price = 80 (need +20 to return)",
            "[M1] % increase on REDUCED price = (20 ÷ 80) × 100%",
            "[A1] 25%",
          ],
          finalAnswer: "25%",
          deep: {
            inPlainEnglish: "Pretend the watch cost 100, reduced by 20% to 80. To climb back from 80 to 100, you must add 20 on top of 80: 20/80 = 1/4 = 25%!",
            conceptFromZero: "The percentage increase to undo a discount is calculated on the NEW (smaller) base, so it is ALWAYS bigger than the discount percentage!",
            steps: [
              "Let original price = 100 → reduced price (after −20%) = 80.",
              "Increase required to return to 100 = 100 − 80 = 20.",
              "Percentage increase based on reduced price 80: (20 / 80) × 100% = (1/4) × 100% = 25%.",
              "Check: 80 × 1.25 = 100 ✓!",
            ],
            watchOut: "Famous exam trap: writing 20%! Increasing 80 by 20% only reaches 96, NOT 100!",
          },
        },
      ],
    },
    {
      number: 19,
      paperCode: "Unit 5 WS · Page 7",
      title: "Question 19 — Challenge Multi-Step Standard Form (BIDMAS)",
      totalMarks: 6,
      stem: "Calculate without a calculator and give each answer in standard form.",
      parts: [
        {
          label: "a)",
          commandWord: "CALCULATE",
          marks: 3,
          prompt: "[(6 × 10⁵) + (9 × 10⁴)] ÷ (3 × 10²)",
          markScheme: [
            "[M1] Brackets first (match power 10⁵): (6 + 0.9) × 10⁵ = 6.9 × 10⁵",
            "[M1] Divides by 3 × 10²: (6.9 ÷ 3) × 10⁵⁻²",
            "[A1] 2.3 × 10³",
          ],
          finalAnswer: "2.3 × 10³",
          deep: {
            inPlainEnglish: "Inside brackets, rewrite 9 × 10⁴ as 0.9 × 10⁵ and add to get 6.9 × 10⁵. Then divide 6.9 ÷ 3 = 2.3 and subtract powers 5 − 2 = 3 → 2.3 × 10³.",
            conceptFromZero: "Respect BIDMAS: evaluate the addition inside the square brackets first by matching powers, THEN divide using index laws!",
            steps: [
              "Match powers inside brackets: 9 × 10⁴ = 0.9 × 10⁵.",
              "Add: (6 + 0.9) × 10⁵ = 6.9 × 10⁵.",
              "Divide by 3 × 10²: (6.9 ÷ 3) × 10⁵⁻² = 2.3 × 10³.",
              "Check via ordinary numbers: (600,000 + 90,000) ÷ 300 = 690,000 ÷ 300 = 2,300 = 2.3 × 10³ ✓!",
            ],
            watchOut: "Don't try to divide only one term inside the brackets — evaluate the whole sum first (or divide BOTH terms by 3×10²: 2×10³ + 3×10² = 2.3×10³)!",
          },
        },
        {
          label: "b)",
          commandWord: "CALCULATE",
          marks: 3,
          prompt: "(4.5 × 10⁻³) × (2 × 10⁵) − (3 × 10²)",
          markScheme: [
            "[M1] Multiplies first (BIDMAS): (4.5 × 2) × 10⁻³⁺⁵ = 9 × 10²",
            "[M1] Subtracts matching powers of 10²: (9 − 3) × 10²",
            "[A1] 6 × 10²",
          ],
          finalAnswer: "6 × 10²",
          deep: {
            inPlainEnglish: "Multiply first: 4.5 × 2 = 9 and −3 + 5 = 2 giving 9 × 10². Now subtract 3 × 10² to get 6 × 10²!",
            conceptFromZero: "BIDMAS requires Multiplication BEFORE Subtraction — and notice how nicely the powers match at 10²!",
            steps: [
              "Multiply first: (4.5 × 2) × 10⁻³⁺⁵ = 9 × 10² (= 900).",
              "Subtract: (9 × 10²) − (3 × 10²) = (9 − 3) × 10² = 6 × 10² (= 600).",
            ],
            watchOut: "Leave the final answer in standard form (6 × 10²), NOT just 600, because the prompt says 'give each answer in standard form'!",
          },
        },
      ],
    },
  ],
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
