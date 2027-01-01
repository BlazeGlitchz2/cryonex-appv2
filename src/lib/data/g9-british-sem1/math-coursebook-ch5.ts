import type { BioChapterGuide } from "./biology-coursebook-types";

export const MATH_CH5_GUIDES: Record<string, BioChapterGuide> = {
  "math-ch5-fractions": {
    id: "math-ch5-fractions",
    chapterNumber: 5,
    title: "Fractions and percentages",
    pages: "p. 149–169 (Ex 5.1–5.11)",
    syllabusCode: "1.4, 1.6, 1.13",
    studyMinutes: 50,
    chapterAudioScript:
      "Chapter 5, Part 1: Fractions and percentages. From 2025 onwards, Cambridge IGCSE Mathematics 0580 Paper 1 and Paper 2 are strictly non-calculator, so mastering exact step-by-step fraction arithmetic is guaranteed marks. In Section 5.1, revisit proper fractions, improper fractions, mixed numbers, equivalent fractions, and simplifying by dividing numerator and denominator by their highest common factor. In Section 5.2, follow the golden rules of fraction operations: always convert mixed numbers into improper fractions first. To add or subtract, find the lowest common denominator and add or subtract only the numerators. To multiply, cancel common factors diagonally or vertically first, then multiply tops together and bottoms together. To divide by a fraction, keep the first fraction, flip the second to its reciprocal, and multiply. Never skip intermediate steps on a Show That question! In Section 5.3, master percentages: express one amount as a percentage of another by forming a fraction and multiplying by 100; calculate percentage change using change divided by original times 100; and apply percentage multipliers like 1.15 for a 15 percent increase or 0.85 for a 15 percent decrease. Finally, for Extended Reverse Percentages, always divide the new amount by the multiplier to recover the original 100 percent price.",
    coreObjectives: [
      "Identify proper fractions, improper fractions, mixed numbers, and equivalent fractions, and simplify any fraction to its lowest terms using HCF",
      "Add, subtract, multiply, and divide fractions and mixed numbers WITHOUT a calculator, showing all working clearly",
      "Find a fraction or percentage of a quantity, and express one quantity as a fraction or percentage of another",
      "Convert fluently between fractions, decimals, and percentages, and calculate percentage increases and decreases",
    ],
    extendedObjectives: [
      "Solve 'Show that' non-calculator mixed-number fraction problems and multi-step BIDMAS fraction expressions with full method marks",
      "Calculate percentage change using $\\frac{\\text{change}}{\\text{original}} \\times 100\\%$ and use single decimal multipliers for successive percentage changes",
      "Calculate reverse percentages (finding the original 100% value before a percentage increase or decrease) by dividing by the multiplier",
    ],
    gettingStarted: {
      hookTitle:
        "A sea nettle jellyfish is $\\frac{1}{20}$ protein, muscles & nerves and $95\\%$ water — and Papers 1 & 2 give you ZERO calculator!",
      story:
        "Why does a $50\\%$ price rise followed by a $50\\%$ price drop NOT bring you back to where you started? ($100 \\to 150 \\to 75$ — you lost $25\\%$!) Fractions and percentages govern discounts, interest, lab yields, and non-calculator Paper 2 exams. Every mark lost in Chapter 5 comes from just three habits: **adding denominators**, **skipping improper-fraction steps on 'Show that' questions**, or **taking $15\\%$ of the sale price instead of dividing by $0.85$**.",
      takeaway:
        "Lock down the **3 pillars of Sections 5.1–5.3**: (1) **Improper fractions first** + LCD for $+ / -$, cancel-and-multiply for $\\times$, Keep-Flip-Change for $\\div$; (2) **Multiplier method** ($1 + \\frac{p}{100}$ or $1 - \\frac{p}{100}$); (3) **Reverse % = DIVIDE by the multiplier**!",
    },
    sections: [
      {
        section: "5.1",
        title: "Revisiting fractions (Ex 5.1)",
        audioScript:
          "Section 5.1: Revisiting fractions. A fraction expresses part of a whole: the top number is the numerator and the bottom number is the denominator, which can never be zero. In a proper fraction, the numerator is smaller than the denominator, like three fifths. In an improper fraction, the numerator is greater than or equal to the denominator, like eleven quarters. A mixed number combines a whole number and a proper fraction, like two and three quarters. To convert a mixed number to an improper fraction, multiply the whole number by the denominator and add the numerator, keeping the same denominator. Equivalent fractions represent the same value and are created by multiplying or dividing both numerator and denominator by the exact same non-zero number. To write a fraction in its simplest form, or lowest terms, divide both top and bottom by their highest common factor until they share no common factor other than one. Finally, to find a fraction of an amount without a calculator, divide the amount by the denominator first to find one part, then multiply by the numerator.",
        easyHook:
          "Multiply or divide top AND bottom by the same number = **equivalent fraction**. Finding $\\frac{a}{b}$ of a number? **Divide by the bottom, multiply by the top** — keeps numbers tiny without a calculator!",
        analogy:
          "Cutting a pizza into 8 slices and eating 6 ($\\frac{6}{8}$) gives the exact same amount of pizza as cutting it into 4 slices and eating 3 ($\\frac{3}{4}$) — simplifying just removes the extra knife cuts!",
        markSchemeTraps: [
          {
            wrong: "Adding or subtracting the same number to top and bottom to simplify (e.g. $\\frac{5}{7} = \\frac{5-2}{7-2} = \\frac{3}{5}$).",
            right: "ONLY **multiply or divide** numerator and denominator by the same non-zero number.",
            why: "Adding/subtracting changes the ratio completely — only multiplication/division preserves equivalence!",
          },
          {
            wrong: "Leaving a final fraction unsimplified like $\\frac{18}{24}$ when the question says 'in its simplest form / lowest terms'.",
            right: "Divide top and bottom by their HCF ($6$) to finish cleanly with $\\frac{3}{4}$.",
            why: "Cambridge reserves the final [A1] mark for the fraction in lowest terms (or mixed number when requested).",
          },
        ],
        subheadings: {
          0: "Proper, improper, mixed numbers & simplifying to lowest terms",
          1: "Finding a fraction of a quantity & expressing one number as a fraction of another",
        },
        explain: [
          "Know the three fraction forms fluently: **proper** ($\\frac{3}{5}$, top $<$ bottom), **improper** ($\\frac{11}{4}$, top $\\ge$ bottom), and **mixed number** ($2\\frac{3}{4} = \\frac{2 \\times 4 + 3}{4} = \\frac{11}{4}$). To convert an improper fraction back to a mixed number, divide top by bottom: $11 \\div 4 = 2$ remainder $3 \\Rightarrow 2\\frac{3}{4}$. To simplify a fraction to its **simplest form (lowest terms)**, divide numerator and denominator by their **HCF** (e.g. $\\frac{21}{28} = \\frac{21 \\div 7}{28 \\div 7} = \\frac{3}{4}$). You can also cancel in stages (divide by 2, then by 3, etc.) if you don't spot the HCF immediately.",
          "To find a **fraction of an amount** (e.g. $\\frac{5}{8}$ of $96$) without a calculator, ALWAYS **divide by the denominator first**, then **multiply by the numerator**: $96 \\div 8 = 12$, then $12 \\times 5 = 60$. To express one quantity as a fraction of another (e.g. $45\\text{ minutes}$ as a fraction of $2\\text{ hours}$), convert both to the **same unit first** ($\\frac{45}{120} = \\frac{3}{8}$) before simplifying!",
        ],
        workedExample: {
          number: "5.1",
          title: "Same-Unit Fraction Simplification & Fraction of a Quantity",
          problem:
            "(a) Express $350\\text{ g}$ as a fraction of $1.4\\text{ kg}$ in its simplest form [2]. (b) Without a calculator, calculate $\\frac{5}{12}$ of $84\\text{ km}$ [2].",
          steps: [
            {
              heading: "Step 1 — Match units first (1 kg = 1000 g)",
              body: "$1.4\\text{ kg} = 1400\\text{ g}$, so the fraction is $\\frac{350}{1400}$.",
            },
            {
              heading: "Step 2 — Cancel common factors to lowest terms",
              body: "$\\frac{350}{1400} = \\frac{35}{140} = \\frac{7}{28} = \\frac{1}{4}$ (HCF $= 350$).",
            },
            {
              heading: "Step 3 — Divide by bottom, multiply by top",
              body: "$84 \\div 12 = 7$, then $7 \\times 5 = 35\\text{ km}$.",
            },
          ],
          answer: "(a) 350/1400 [M1] = 1/4 [A1]. (b) 84 ÷ 12 = 7 [M1]; 7 × 5 = 35 km [A1].",
        },
        keyWords: [
          { term: "Numerator / Denominator", meaning: "Top number (parts taken) / bottom number (equal parts in 1 whole, ≠ 0)." },
          { term: "Equivalent fractions", meaning: "Fractions of equal value obtained by multiplying or dividing top & bottom by the same number." },
          { term: "Simplest form (lowest terms)", meaning: "A fraction whose numerator and denominator share no common factor except 1." },
          { term: "Improper fraction", meaning: "A fraction whose numerator is greater than or equal to its denominator (e.g. 11/4)." },
        ],
        quickQuestions: [
          {
            q: "1. Write $3\\frac{4}{7}$ as an improper fraction and $\\frac{29}{6}$ as a mixed number.",
            a: "$3\\frac{4}{7} = \\frac{3 \\times 7 + 4}{7} = \\mathbf{\\frac{25}{7}}$; $\\frac{29}{6} = \\mathbf{4\\frac{5}{6}}$ ($6 \\times 4 = 24$, rem $5$).",
          },
          {
            q: "2. Express $40\\text{ minutes}$ as a fraction of $2\\frac{1}{2}\\text{ hours}$ in simplest form.",
            a: "$2.5\\text{ hours} = 150\\text{ min} \\Rightarrow \\frac{40}{150} = \\mathbf{\\frac{4}{15}}$.",
          },
          {
            q: "3. Calculate $\\frac{7}{9}$ of $108$ without a calculator.",
            a: "$108 \\div 9 = 12$; $12 \\times 7 = \\mathbf{84}$.",
          },
        ],
        lessonSummary: {
          title: "Lesson 5.1 Summary · Revisiting Fractions in 30 Seconds",
          bullets: [
            "Only **multiply or divide** top and bottom by the same number to make/simplify equivalent fractions.",
            "Mixed $\\to$ Improper: $\\frac{\\text{whole} \\times \\text{denom} + \\text{num}}{\\text{denom}}$.",
            "Fraction of an amount: **divide by denominator first**, then multiply by numerator.",
            "Fraction of two quantities: **convert to identical units first** (g/kg, min/hr, cm/m)!",
          ],
          goldenRule:
            "Always match units BEFORE forming a fraction, and divide top & bottom by HCF for lowest terms!",
        },
        examTip:
          "Spotting quick divisibility speeds up non-calculator cancelling: ends in 0/5 → ÷5; digit sum multiple of 3 or 9 → ÷3 or ÷9!",
      },
      {
        section: "5.2",
        title: "Operations on fractions without a calculator (Ex 5.2–5.6)",
        audioScript:
          "Section 5.2: Operations on fractions without a calculator. This section is a guaranteed 3-mark Show That question on Cambridge 0580 Paper 2. Rule number one: whenever mixed numbers appear, convert every mixed number into an improper fraction on your very first line. To add or subtract fractions, find the lowest common denominator, convert both numerators, and add or subtract ONLY the numerators — never add or subtract denominators! To multiply fractions, you do NOT need a common denominator: cancel any common factor between any numerator and any denominator first to keep numbers small, then multiply numerators together and denominators together. To divide by a fraction, use Keep-Flip-Change: keep the first improper fraction, flip the second fraction upside down to form its reciprocal, and change division to multiplication. Remember that if a question also mixes decimals inside a fraction, multiply top and bottom by 10, 100, or 1000 to clear every decimal cleanly before cancelling. Always follow BIDMAS when brackets or multiple operations appear.",
        easyHook:
          "Rule #0 on ALL fraction operations: **Mixed → Improper FIRST!** Then: **$+ / -$ needs LCD**, **$\\times$ cancels early & multiplies straight across**, **$\\div$ = Keep–Flip–Change**!",
        analogy:
          "You can't add 2 dollars and 3 riyals until you convert them into the same currency (LCD). Multiplying and dividing don't care about currency — just make them improper fractions first!",
        markSchemeTraps: [
          {
            wrong: "Adding numerators AND adding denominators: $\\frac{1}{3} + \\frac{1}{4} = \\frac{2}{7}$.",
            right: "Find the common denominator ($12$): $\\frac{4}{12} + \\frac{3}{12} = \\frac{7}{12}$.",
            why: "Adding denominators shrinks the fraction instead of growing it! Denominators tell you the slice SIZE, not the count.",
          },
          {
            wrong: "Multiplying mixed numbers piece-by-piece: $2\\frac{1}{3} \\times 1\\frac{1}{2} = (2 \\times 1) + (\\frac{1}{3} \\times \\frac{1}{2}) = 2\\frac{1}{6}$.",
            right: "Convert BOTH to improper fractions FIRST: $\\frac{7}{3} \\times \\frac{3}{2} = \\frac{7}{2} = 3\\frac{1}{2}$.",
            why: "Piece-by-piece forgets the cross terms ($2 \\times \\frac{1}{2}$ and $\\frac{1}{3} \\times 1$)! Converting to improper fractions first prevents this completely.",
          },
          {
            wrong: "Skipping steps on a 'Without a calculator, show that...' question.",
            right: "Show EVERY step explicitly: (1) improper fractions, (2) common denominator or reciprocal flip, (3) unsimplified fraction, (4) final simplified answer.",
            why: "On 'Show that' questions, the final answer is given to you — ALL 3 marks are for the intermediate working lines!",
          },
        ],
        stepChain: {
          title: "The 4-Line Full-Marks Template for 'Show That' Fraction Questions",
          steps: [
            {
              label: "1. Mixed → Improper",
              detail: "Convert every mixed number to an improper fraction immediately (earns [M1]).",
            },
            {
              label: "2. Apply operation rule",
              detail: "+ / − : write both over LCD. × : cancel common factors. ÷ : flip second fraction & multiply ([M1]).",
            },
            {
              label: "3. Combine cleanly",
              detail: "Write the single unsimplified fraction (e.g. 56/28 or 35/12) so the examiner sees your arithmetic.",
            },
            {
              label: "4. Simplify / Mixed",
              detail: "Cancel to lowest terms and convert to mixed number if shown in the prompt ([A1]).",
            },
          ],
        },
        subheadings: {
          0: "Adding & subtracting fractions (LCD rule)",
          1: "Multiplying, dividing (reciprocal) & clearing decimals in fractions",
        },
        explain: [
          "**Adding & subtracting:** Convert mixed numbers to improper fractions first (this also prevents awkward borrowing mistakes in subtraction like $3\\frac{1}{5} - 1\\frac{4}{5}$!). Find the **lowest common denominator (LCD)**, scale each numerator by the matching factor, add or subtract ONLY the numerators, keep the denominator unchanged, and simplify at the end.",
          "**Multiplying:** Convert mixed numbers to improper fractions, **cross-cancel** any common factor between any top and any bottom (keeps arithmetic effortless!), then multiply top $\\times$ top and bottom $\\times$ bottom. **Dividing:** Convert mixed numbers to improper fractions, then multiply the first fraction by the **reciprocal** of the second (**Keep–Flip–Change**: $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$). **Fractions with decimals** (Ex 5.6, e.g. $\\frac{0.4}{0.15}$): multiply top and bottom by $100$ to get integers $\\frac{40}{15}$, then simplify to $\\frac{8}{3} = 2\\frac{2}{3}$. Always respect **BIDMAS** (Brackets, Indices, Division/Multiplication, Addition/Subtraction)!",
        ],
        comparisonTable: {
          title: "Fraction Operations Master Cheat Table (Non-Calculator Paper 2)",
          headers: ["Operation", "Need LCD?", "Exact Method", "Mini Example"],
          rows: [
            ["Addition (+)", "YES", "Improper → LCD → add tops only", "$\\frac{2}{3} + \\frac{1}{4} = \\frac{8+3}{12} = \\frac{11}{12}$"],
            ["Subtraction (−)", "YES", "Improper → LCD → subtract tops only", "$2\\frac{1}{4} - \\frac{5}{6} = \\frac{9}{4} - \\frac{5}{6} = \\frac{27-10}{12} = 1\\frac{5}{12}$"],
            ["Multiplication (×)", "NO", "Improper → cross-cancel → top×top / bot×bot", "$1\\frac{2}{3} \\times \\frac{9}{10} = \\frac{5}{3} \\times \\frac{9}{10} = \\frac{3}{2} = 1\\frac{1}{2}$"],
            ["Division (÷)", "NO", "Improper → Keep–Flip–Change (reciprocal)", "$1\\frac{3}{4} \\div \\frac{7}{8} = \\frac{7}{4} \\times \\frac{8}{7} = \\frac{56}{28} = 2$"],
          ],
        },
        workedExample: {
          number: "5.2",
          title: "Classic Cambridge 0580 Paper 2 'Show That' Mixed-Number Division",
          problem:
            "Without using a calculator, work out $2\\frac{1}{4} \\div 1\\frac{7}{8}$. You must show all your working and give your answer as a mixed number in its simplest form [3].",
          steps: [
            {
              heading: "Step 1 — Convert both mixed numbers to improper fractions",
              body: "$2\\frac{1}{4} = \\frac{9}{4}$ and $1\\frac{7}{8} = \\frac{15}{8}$.",
            },
            {
              heading: "Step 2 — Multiply by the reciprocal (Keep–Flip–Change)",
              body: "$\\frac{9}{4} \\div \\frac{15}{8} = \\frac{9}{4} \\times \\frac{8}{15}$.",
            },
            {
              heading: "Step 3 — Cross-cancel, multiply & write as a mixed number",
              body: "Cancel $9$ & $15$ by $3$ ($\\to 3, 5$) and $8$ & $4$ by $4$ ($\\to 2, 1$): $\\frac{3}{1} \\times \\frac{2}{5} = \\frac{6}{5} = 1\\frac{1}{5}$.",
            },
          ],
          answer: "9/4 ÷ 15/8 [M1] = 9/4 × 8/15 [M1] = 72/60 = 6/5 = 1 1/5 [A1].",
        },
        keyWords: [
          { term: "Lowest common denominator", meaning: "The smallest multiple shared by all denominators being added or subtracted." },
          { term: "Reciprocal", meaning: "1 divided by a number — for a fraction a/b, its reciprocal is b/a (flipped)." },
          { term: "Cross-cancelling", meaning: "Dividing a numerator and denominator by a common factor before multiplying." },
        ],
        quickQuestions: [
          {
            q: "1. Show without a calculator that $1\\frac{3}{4} \\div \\frac{7}{8} = 2$.",
            a: "$1\\frac{3}{4} = \\frac{7}{4}$; $\\frac{7}{4} \\div \\frac{7}{8} = \\frac{7}{4} \\times \\frac{8}{7} = \\frac{56}{28} = \\mathbf{2}$.",
          },
          {
            q: "2. Calculate $2\\frac{1}{3} - 1\\frac{3}{4}$ without a calculator.",
            a: "$\\frac{7}{3} - \\frac{7}{4} = \\frac{28 - 21}{12} = \\mathbf{\\frac{7}{12}}$.",
          },
          {
            q: "3. Simplify $\\frac{0.6}{0.24}$ to a mixed number in lowest terms.",
            a: "Multiply top & bottom by $100$: $\\frac{60}{24} = \\frac{5}{2} = \\mathbf{2\\frac{1}{2}}$.",
          },
        ],
        lessonSummary: {
          title: "Lesson 5.2 Summary · Fraction Operations in 30 Seconds",
          bullets: [
            "ALWAYS convert **mixed numbers → improper fractions** on Line 1.",
            "**$+ / -$**: find **LCD**, add/subtract numerators ONLY.",
            "**$\\times$**: **cross-cancel** early, then multiply top $\\times$ top and bottom $\\times$ bottom.",
            "**$\\div$**: **Keep–Flip–Change** (multiply by the reciprocal of the second fraction).",
          ],
          goldenRule:
            "On 'Show that' questions, write EVERY line (improper → flip/LCD → single fraction → simplified) — skipping a line drops method marks!",
        },
        examTip:
          "Stuck dividing by a whole number like $\\frac{3}{5} \\div 6$? Write $6$ as $\\frac{6}{1}$ first so Keep–Flip–Change becomes $\\frac{3}{5} \\times \\frac{1}{6} = \\frac{1}{10}$!",
      },
      {
        section: "5.3",
        title: "Percentages, multipliers & reverse percentages (Ex 5.7–5.11)",
        audioScript:
          "Section 5.3: Percentages, multipliers, and reverse percentages. Percent literally means out of 100. Make sure you can convert effortlessly between fractions, decimals, and percentages, and know key benchmarks like one eighth equals 12.5 percent. Four core calculations appear on every IGCSE paper. First, to express A as a percentage of B, compute A divided by B times 100 percent — always check units match first. Second, percentage change — profit, loss, increase, or decrease — ALWAYS divides by the ORIGINAL value: change divided by original, times 100 percent. Third, for percentage increase or decrease, use decimal multipliers: to increase by 15 percent, multiply by 1.15; to decrease by 15 percent, multiply by 0.85. Multipliers make successive changes instant: a 20 percent increase followed by a 10 percent decrease simply multiplies by 1.20 times 0.90, giving 1.08, a net 8 percent increase. Fourth, and the highest-mark Extended topic in Chapter 5: Reverse Percentages. When you are given the NEW price after a discount or increase and asked for the ORIGINAL price, NEVER take the percentage of the new price! Identify what percentage the new price represents, turn it into a multiplier, and DIVIDE the new price by that multiplier.",
        easyHook:
          "**Forward %** (Original → New) = **MULTIPLY** by the multiplier. **Reverse %** (New → Original) = **DIVIDE** by the multiplier! Never take $15\\%$ of the sale price!",
        analogy:
          "Think of a $20\\%$ discount as a shrinking machine that multiplies by $0.80$. To undo the shrinking machine and get the original jacket price back, you MUST run it backwards — **divide by $0.80$**!",
        markSchemeTraps: [
          {
            wrong: "A laptop costs $480 after a 20% discount, so Original = $480 + 20% of $480 = $576.",
            right: "$480 represents $100\\% - 20\\% = 80\\% = 0.80$, so Original $= \\frac{480}{0.80} = \\$600$.",
            why: "The 20% discount was taken off the ORIGINAL $600 ($120 off), NOT off the $480 sale price ($96)!",
          },
          {
            wrong: "Calculating percentage change by dividing by the NEW value instead of the ORIGINAL value.",
            right: "$\\text{Percentage change} = \\frac{\\text{change}}{\\mathbf{\\text{original}}} \\times 100\\%$.",
            why: "A price rising from $40 to $50 is a $+25\\%$ increase ($\\frac{10}{40}$), NOT $20\\%$ ($\\frac{10}{50}$)!",
          },
          {
            wrong: "Thinking a 50% increase followed by a 50% decrease gives 0% net change.",
            right: "Multiply the multipliers: $1.50 \\times 0.50 = 0.75$ → a **25% overall decrease**!",
            why: "The 50% decrease acts on the LARGER new amount (150%), cutting off 75% of the original!",
          },
        ],
        reactionCards: [
          {
            title: "The 4 Percentage Mastery Equations",
            words: "Multiplier · % Change · Successive % · Reverse % (Extended)",
            latex: "$\\%\\text{ change} = \\frac{\\text{New} - \\text{Orig}}{\\text{Orig}} \\times 100\\% \\qquad \\text{Orig} = \\frac{\\text{New}}{\\text{Multiplier}}$",
            decoder: [
              "**Increase by $p\\%$:** Multiplier $= 1 + \\frac{p}{100}$ (e.g. $+15\\% \\to 1.15$; $+4.5\\% \\to 1.045$).",
              "**Decrease by $p\\%$:** Multiplier $= 1 - \\frac{p}{100}$ (e.g. $-15\\% \\to 0.85$; $-6\\% \\to 0.94$).",
              "**Reverse % (Extended):** Spot trigger words *'original price', 'before the sale', 'cost price', 'last year'* ⇒ **DIVIDE by multiplier**!",
            ],
            whyItMatters:
              "Reverse percentages appear on 96% of Extended Paper 2/4 exams — one clean division earns all 3 marks!",
          },
        ],
        subheadings: {
          0: "Expressing as a %, % change (always ÷ original!), and multipliers",
          1: "Reverse percentages (Extended) — how to spot & solve in 2 lines",
        },
        explain: [
          "To express quantity $A$ as a percentage of $B$, write $\\frac{A}{B} \\times 100\\%$ (same units first!). To compute **percentage increase, decrease, profit, or loss**, ALWAYS divide the difference by the **original** value: $\\frac{\\text{change}}{\\text{original}} \\times 100\\%$. For **increasing or decreasing by $p\\%$**, use **single-step multipliers**: increase by $12\\% \\Rightarrow \\times 1.12$; decrease by $12\\% \\Rightarrow \\times 0.88$; increase by $3.5\\% \\Rightarrow \\times 1.035$. For successive changes (e.g. $+10\\%$ then $-20\\%$), simply multiply multipliers: $1.10 \\times 0.80 = 0.88$ (a net $12\\%$ decrease).",
          "**Reverse percentages (Extended):** Whenever the question tells you the **result AFTER** a percentage change and asks for the **original value BEFORE** the change, write the equation $\\text{Original} \\times \\text{Multiplier} = \\text{New}$ and divide: **$\\text{Original} = \\frac{\\text{New}}{\\text{Multiplier}}$**. For example, if a bike sells for $276$ riyals after a $15\\%$ profit, $276$ represents $115\\% = 1.15$, so $\\text{Cost price} = \\frac{276}{1.15} = 240$ riyals. Quick check: $15\\%$ of $240 = 36$, and $240 + 36 = 276$ — guaranteed right!",
        ],
        comparisonTable: {
          title: "Forward vs Reverse Percentage Trigger Decoder",
          headers: ["Question Clue", "Direction", "Multiplier ($p = 15\\%$)", "Operation"],
          rows: [
            ["Price was $80, increased by 15%", "Forward (+15%)", "$1.15$", "$80 \\times 1.15 = \\$92$"],
            ["Price was $80, reduced by 15%", "Forward (−15%)", "$0.85$", "$80 \\times 0.85 = \\$68$"],
            ["Now $92 AFTER 15% increase → find original", "Reverse (+15%)", "$1.15$", "$92 \\div 1.15 = \\$80$"],
            ["Now $68 AFTER 15% discount → find original", "Reverse (−15%)", "$0.85$", "$68 \\div 0.85 = \\$80$"],
          ],
        },
        workedExample: {
          number: "5.3",
          title: "Reverse Percentage After a 15% Discount (Ex 5.11)",
          problem:
            "In a sale, all prices are reduced by $15\\%$. A bicycle costs $\\$272$ in the sale. Calculate its original price before the sale [3].",
          steps: [
            {
              heading: "Step 1 — Recognise Reverse % ('before the sale')",
              body: "After a $15\\%$ reduction, the sale price equals $100\\% - 15\\% = 85\\%$ of the original price (multiplier $= 0.85$).",
            },
            {
              heading: "Step 2 — Divide by the multiplier (or unitary method: ÷ 85 × 100)",
              body: "$\\text{Original price} = \\frac{272}{0.85} = 320$.",
            },
            {
              heading: "Step 3 — 5-second sanity check",
              body: "$15\\%$ of $\\$320 = \\$48$, and $\\$320 - \\$48 = \\$272$ ✓ Exact match!",
            },
          ],
          answer: "Sale price = 85% (0.85) [B1]; Original = 272 ÷ 0.85 [M1] = $320 [A1].",
        },
        keyWords: [
          { term: "Multiplier", meaning: "The decimal factor representing a % change: 1 + p/100 (increase) or 1 − p/100 (decrease)." },
          { term: "Percentage change", meaning: "(Change ÷ Original value) × 100% — always divide by the ORIGINAL." },
          { term: "Reverse percentage", meaning: "Finding the original 100% value by dividing the new value by its multiplier." },
        ],
        quickQuestions: [
          {
            q: "1. A jacket's price drops from $\\$80$ to $\\$68$. Calculate the percentage decrease.",
            a: "$\\frac{80 - 68}{80} \\times 100\\% = \\frac{12}{80} \\times 100\\% = \\mathbf{15\\%}$.",
          },
          {
            q: "2. After a $20\\%$ discount, a laptop costs $\\$480$. What was its original price?",
            a: "$80\\% = \\$480 \\Rightarrow \\text{Original} = \\frac{480}{0.80} = \\mathbf{\\$600}$.",
          },
          {
            q: "3. A salary increases by $12\\%$ to $\\$3360$. Find the salary before the increase.",
            a: "$112\\% = 3360 \\Rightarrow \\text{Original} = \\frac{3360}{1.12} = \\mathbf{\\$3000}$.",
          },
        ],
        lessonSummary: {
          title: "Lesson 5.3 Summary · Percentages in 30 Seconds",
          bullets: [
            "**$\\%$ change** $= \\frac{\\text{change}}{\\text{original}} \\times 100\\%$ (ALWAYS divide by **original**!).",
            "**Multipliers:** $+p\\% \\to 1 + \\frac{p}{100}$; $-p\\% \\to 1 - \\frac{p}{100}$ (multiply them for successive changes!).",
            "**Reverse % (Extended):** Spot *'original / before / cost price'* ⇒ **DIVIDE** by multiplier ($\\text{New} \\div m$).",
            "Always run a **5-second forward check** on your reverse-percentage answer!",
          ],
          goldenRule:
            "Forward % = MULTIPLY by the multiplier; Reverse % = DIVIDE by the multiplier — NEVER add/subtract % of the new value!",
        },
        examTip:
          "On a non-calculator Paper 2 reverse-% question like $272 \\div 0.85$, use the **unitary method** instead of messy decimal division: $85\\% = 272 \\xrightarrow{\\div 17} 5\\% = 16 \\xrightarrow{\\times 20} 100\\% = 320$!",
      },
    ],
    formulaDeepDive: [
      {
        name: "Fraction Division (Reciprocal / Keep–Flip–Change)",
        tier: "Core & Extended",
        latex: "$$\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$$",
        plainEquation: "Convert mixed numbers to improper fractions, then multiply by the flipped second fraction",
        symbols: [
          { symbol: "a/b", meaning: "First fraction (dividend, in improper form)", unit: "dimensionless" },
          { symbol: "d/c", meaning: "Reciprocal of the divisor c/d", unit: "dimensionless" },
        ],
        rearrangements: [
          "Dividing by whole number n: (a/b) ÷ n = (a/b) × (1/n)",
          "Mixed to improper: W (p/q) = (W×q + p) / q",
        ],
        whenToUse: "Any non-calculator fraction division or 'Show that' mixed-number question on Paper 1/2.",
        workedMini: "1¾ ÷ 7/8 = (7/4) ÷ (7/8) = (7/4) × (8/7) = 56/28 = 2.",
        trap: "Flipping the FIRST fraction instead of the SECOND, or forgetting to convert mixed numbers to improper fractions first!",
      },
      {
        name: "Percentage Change (Increase, Decrease, Profit, Loss)",
        tier: "Core & Extended",
        latex: "$$\\text{Percentage change} = \\frac{\\text{Change}}{\\text{Original value}} \\times 100\\%$$",
        plainEquation: "Percentage change = (|New − Original| ÷ Original) × 100%",
        symbols: [
          { symbol: "Change", meaning: "Difference between new and original values", unit: "same unit as original" },
          { symbol: "Original", meaning: "Starting / cost / previous value", unit: "same unit as change" },
        ],
        rearrangements: [
          "Percentage profit = (Profit ÷ Cost price) × 100%",
          "Percentage loss = (Loss ÷ Cost price) × 100%",
        ],
        whenToUse: "When given BOTH the old and new values and asked for the percentage increase, decrease, profit, or error.",
        workedMini: "Mass drops from 0.32 kg to 0.18 kg: change = 0.14 kg → (0.14 ÷ 0.32) × 100% = 43.75%.",
        trap: "Dividing by the NEW value instead of the ORIGINAL value!",
      },
      {
        name: "Percentage Multipliers & Reverse Percentages",
        tier: "Extended",
        latex: "$$\\text{New} = \\text{Original} \\times m \\qquad \\Longleftrightarrow \\qquad \\text{Original} = \\frac{\\text{New}}{m}$$",
        plainEquation: "m = 1 + p/100 (increase) or 1 − p/100 (decrease); divide New by m to reverse",
        symbols: [
          { symbol: "m", meaning: "Decimal multiplier (e.g. +15% → 1.15; −20% → 0.80)", unit: "multiplier" },
          { symbol: "Original", meaning: "100% starting value before the change", unit: "currency / quantity" },
          { symbol: "New", meaning: "Final value after the percentage change", unit: "currency / quantity" },
        ],
        rearrangements: [
          "Two successive changes: m_total = m₁ × m₂",
          "Unitary non-calculator form: Original = (New ÷ remaining %) × 100",
        ],
        whenToUse: "Use × m for forward changes; use ÷ m whenever the prompt asks for original price, cost price, or value BEFORE a % change.",
        workedMini: "Sold for $276 at 15% profit (m = 1.15): Original = 276 ÷ 1.15 = $240.",
        trap: "Computing 15% of $276 and subtracting it ($234.60 — WRONG because 15% was of $240, not $276!).",
      },
    ],
    mustMemorise: [
      {
        category: "Non-Calculator Fraction Laws",
        badge: "Paper 2 Guaranteed",
        items: [
          { label: "Step 0 always", fact: "Convert EVERY **mixed number → improper fraction** before $+, -, \\times, \\div$." },
          { label: "Add / Subtract", fact: "**LCD required** — add/subtract numerators ONLY (never denominators!)." },
          { label: "Multiply / Divide", fact: "**No LCD!** Cross-cancel for $\\times$; **Keep–Flip–Change** for $\\div$." },
          { label: "Key FDP table", fact: "$\\frac{1}{8}=12.5\\%$, $\\frac{3}{8}=37.5\\%$, $\\frac{5}{8}=62.5\\%$, $\\frac{1}{6}=16.\\dot{6}\\%$, $\\frac{1}{3}=33.\\dot{3}\\%$." },
        ],
      },
      {
        category: "Percentage & Reverse % Vault",
        badge: "96% Exam Frequency",
        items: [
          { label: "% Change base", fact: "ALWAYS divide by the **ORIGINAL** value: $\\frac{\\text{change}}{\\text{original}} \\times 100\\%$." },
          { label: "Decimal multipliers", fact: "$+8\\% \\to 1.08$ · $+80\\% \\to 1.80$ · $-8\\% \\to 0.92$ · $-3.5\\% \\to 0.965$." },
          { label: "Reverse % rule", fact: "**Original = New ÷ Multiplier** (check answer by multiplying back!).", extended: true },
          { label: "Successive changes", fact: "Multiply multipliers ($1.2 \\times 0.8 = 0.96 \\Rightarrow -4\\%$, NOT $0\\%$!).", extended: true },
        ],
      },
    ],
    examPrep: [
      {
        tag: "Paper 2 (Non-Calc) · 3 Marks",
        pattern: "Without a calculator, work out a mixed-number addition, subtraction, or division showing all steps",
        steps: [
          "Convert all mixed numbers to improper fractions on Line 1.",
          "Show explicit LCD (for $+ / -$) or reciprocal multiplication (for $\\div$).",
          "Write the single fraction, simplify by HCF, and convert to mixed number if requested.",
        ],
        modelPhrase: "2¼ − 1⁵⁄₆ = 9/4 − 11/6 [M1] = 27/12 − 22/12 [M1] = 5/12 [A1].",
        watchOut: "Never jump straight to the final answer — Cambridge awards 0/3 if intermediate improper & LCD/reciprocal lines are missing!",
        warmUp: {
          q: "Without a calculator, compute $1\\frac{1}{2} \\times 2\\frac{2}{3}$.",
          a: "$\\frac{3}{2} \\times \\frac{8}{3} = \\frac{24}{6} = \\mathbf{4}$ (cross-cancelling $3$s and $8 \\div 2 = 4$!).",
        },
      },
      {
        tag: "Paper 2 & 4 · 3 Marks",
        pattern: "Reverse percentage: find original price / population / mass before a % increase or decrease",
        steps: [
          "Identify what % the given new amount represents ($100 + p$ or $100 - p$).",
          "Write the multiplier $m$ (or set up unitary proportion).",
          "Compute $\\text{Original} = \\text{New} \\div m$ and check by multiplying back!",
        ],
        modelPhrase: "Sale price represents 80% (0.80) [B1]; Original = 480 ÷ 0.80 [M1] = $600 [A1].",
        watchOut: "Watch out for wording like 'reduced BY 15%' ($m = 0.85$) vs 'reduced TO 15%' ($m = 0.15$)!",
        warmUp: {
          q: "After a 25% price rise, a watch costs $150. What was its price before the rise?",
          a: "$125\\% = 150 \\Rightarrow \\text{Original} = 150 \\div 1.25 = \\mathbf{\\$120}$.",
        },
      },
    ],
    chapterSummaryCard: {
      bigPicture:
        "Chapter 5 Part 1 builds rock-solid **non-calculator fraction fluency** and **percentage multiplier mastery**, culminating in **Reverse Percentages** — one of the highest-yield 3-mark skills in Extended 0580.",
      keyEquations: [
        "a/b ÷ c/d = a/b × d/c",
        "% change = (change ÷ original) × 100%",
        "New = Original × m",
        "Reverse %: Original = New ÷ m",
      ],
      lessonLinks: [
        { section: "5.1", title: "Revisiting Fractions", takeaway: "Equivalent fractions, HCF lowest terms, same-unit fractions, divide-by-bottom then × top." },
        { section: "5.2", title: "Fraction Operations", takeaway: "Mixed → improper first; LCD for +/−; cross-cancel for ×; Keep–Flip–Change for ÷." },
        { section: "5.3", title: "Percentages", takeaway: "% change ÷ original; multipliers for forward & successive changes; Reverse % = ÷ multiplier." },
      ],
    },
    summaryRows: [
      { text: "Simplify fractions to lowest terms using HCF and convert cleanly between mixed numbers and improper fractions" },
      { text: "Add and subtract fractions and mixed numbers without a calculator using LCD" },
      { text: "Multiply fractions (cross-cancelling early) and divide using Keep–Flip–Change (reciprocal)" },
      { text: "Clear decimals inside fractions by multiplying top and bottom by 10, 100, or 1000" },
      { text: "Calculate a percentage of a quantity and express one quantity as a percentage of another" },
      { text: "Calculate percentage increase, decrease, profit, or loss using (change ÷ original) × 100%" },
      { text: "Apply decimal multipliers for single and successive percentage changes", extended: true },
      { text: "Solve reverse percentage problems by dividing the new value by the multiplier", extended: true },
    ],
  },

  "math-ch5-stdform": {
    id: "math-ch5-stdform",
    chapterNumber: 5,
    title: "Standard form (scientific notation)",
    pages: "p. 170–179 (Ex 5.12–5.14)",
    syllabusCode: "1.8",
    studyMinutes: 35,
    chapterAudioScript:
      "Chapter 5, Part 2: Standard form, also called scientific notation. Standard form lets scientists and mathematicians write gigantic astronomical numbers like the mass of a star and microscopic numbers like the mass of a carbon atom without miscounting zeroes. Every number in standard form MUST be written as A times 10 to the power of n, where A is strictly at least 1 and strictly less than 10, and n is an integer. Large numbers greater than or equal to 10 have a positive index n; tiny decimals between 0 and 1 have a negative index n — and a neat shortcut for negative indices is that the power of 10 matches the exact position of the first non-zero digit after the decimal point! On non-calculator Paper 2, you must calculate directly in standard form. To multiply, multiply the front numbers together and add the powers of 10. To divide, divide the front numbers and subtract the powers of 10. Then ALWAYS check the golden normalisation rule: if your front number is 10 or bigger, or less than 1, shift the decimal point to put A back between 1 and 10 and adjust the power of 10 accordingly. To add or subtract standard-form numbers without a calculator, never add powers of 10 — either convert both numbers to match the same power of 10, or write both as ordinary numbers first, add or subtract, and convert back to standard form.",
    coreObjectives: [
      "Write very large numbers ($\\ge 10$) and very small numbers ($0 < x < 1$) in standard form $A \\times 10^n$ where $1 \\le A < 10$ and $n \\in \\mathbb{Z}$",
      "Convert numbers from standard form back into ordinary decimal numbers accurately",
      "Order a list of numbers written in standard form (comparing powers of 10 first, then the front coefficient $A$)",
      "Enter and read standard form accurately on a scientific calculator (using the $\\times 10^x$ / `EXP` key, never copying `3.2E5` onto paper!)",
    ],
    extendedObjectives: [
      "Multiply and divide numbers in standard form WITHOUT a calculator using index laws, and re-normalise un-standard outputs like $35 \\times 10^7$ or $0.4 \\times 10^{-3}$",
      "Add and subtract numbers in standard form WITHOUT a calculator by matching powers of 10 (factoring out $10^n$) or converting to ordinary numbers",
      "Solve real-world science problems (speed of light, seconds in a day, atomic masses, ratios) giving exact or rounded standard-form answers",
    ],
    gettingStarted: {
      hookTitle:
        "From $10^{24}$ stars in the universe to a single carbon atom of $1.99 \\times 10^{-26}\\text{ kg}$ — one rule tames every scale!",
      story:
        "Try writing $0.0000000000000000000000000199\\text{ kg}$ in an exam without miscounting a zero! Standard form ($A \\times 10^n$) compresses any number cleanly so you can multiply, divide, and compare cosmic or atomic sizes in seconds. Almost EVERY lost mark in Section 5.4 happens for ONE reason: **forgetting to re-normalise $A$ into $1 \\le A < 10$** (leaving $35 \\times 10^7$ instead of $3.5 \\times 10^8$) or **shifting the exponent the wrong way**!",
      takeaway:
        "Remember **BIGGER front $\\leftrightarrow$ SMALLER power** and **SMALLER front $\\leftrightarrow$ BIGGER power** — the seesaw rule that makes re-normalisation 100% foolproof!",
    },
    sections: [
      {
        section: "5.4",
        title: "Standard form & non-calculator operations (Ex 5.12–5.14)",
        audioScript:
          "Section 5.4: Standard form and non-calculator operations. A number is in standard form only when written as A times 10 to the power n, with 1 less than or equal to A less than 10 and n a whole number. For example, 320000 becomes 3.2 times 10 to the power 5, because moving the decimal point 5 places from 3.2 takes it back to 320000. For a small decimal like 0.00034, the first non-zero digit 3 sits in the fourth place after the decimal point, so it equals 3.4 times 10 to the power minus 4. Now master the four non-calculator operations. For multiplication, multiply front numbers and ADD powers of 10: 5 times 10 to the 4, times 7 times 10 to the 3, gives 35 times 10 to the 7. Since 35 is not less than 10, divide 35 by 10 to get 3.5 and increase the power by 1 to get 3.5 times 10 to the 8! For division, divide front numbers and SUBTRACT powers of 10 — watch double negatives carefully when subtracting a negative index, like 5 minus negative 3 equals 8! For addition and subtraction, match the powers of 10 first: rewrite 4 times 10 to the 3 as 0.4 times 10 to the 4, add to 3 times 10 to the 4 to get 3.4 times 10 to the 4. Finally, when reading a calculator display like 4.2 E minus 5, NEVER write E on your exam paper — always write 4.2 times 10 to the power minus 5.",
        easyHook:
          "Strictly **$1 \\le A < 10$**! When fixing $A$, use the **Seesaw Rule**: make $A$ **10× smaller** ($35 \\to 3.5$) $\\Rightarrow$ make power **+1 bigger** ($10^7 \\to 10^8$). Make $A$ **10× bigger** ($0.4 \\to 4$) $\\Rightarrow$ make power **−1 smaller** ($10^{-3} \\to 10^{-4}$)!",
        analogy:
          "Think of $A \\times 10^n$ as a balanced seesaw: if the left side ($A$) goes DOWN by a factor of 10, the right side ($10^n$) MUST go UP by $+1$ so the total value stays identical!",
        markSchemeTraps: [
          {
            wrong: "Leaving a final answer as $35 \\times 10^7$ or $0.45 \\times 10^5$.",
            right: "Re-normalise so $1 \\le A < 10$: $35 \\times 10^7 = 3.5 \\times 10^8$ and $0.45 \\times 10^5 = 4.5 \\times 10^4$.",
            why: "$35$ is $\\ge 10$ and $0.45$ is $< 1$ — neither is valid standard form, costing the final [A1] mark!",
          },
          {
            wrong: "Adjusting a negative exponent the wrong way: turning $0.3 \\times 10^{-5}$ into $3 \\times 10^{-4}$.",
            right: "$0.3 \\to 3$ made the front 10× BIGGER, so the power must drop by 1: $-5 - 1 = -6 \\Rightarrow 3 \\times 10^{-6}$!",
            why: "On the number line, $-6$ is smaller than $-5$! Always check: $0.3 \\times 10^{-5} = (3 \\times 10^{-1}) \\times 10^{-5} = 3 \\times 10^{-6}$.",
          },
          {
            wrong: "Adding powers of 10 during addition: $(3 \\times 10^4) + (4 \\times 10^3) = 7 \\times 10^7$.",
            right: "Match powers of 10 first: $(3 \\times 10^4) + (0.4 \\times 10^4) = 3.4 \\times 10^4$ (or $30000 + 4000 = 34000 = 3.4 \\times 10^4$).",
            why: "Adding powers is ONLY for multiplication! Think of $10^4$ like $x$: $3x + 0.4x = 3.4x$.",
          },
          {
            wrong: "Copying calculator notation `4.2E-4` or `4.2^-4` onto the exam script.",
            right: "Write $4.2 \\times 10^{-4}$ explicitly.",
            why: "Cambridge examiners award ZERO marks for calculator display shorthand like `E-4` or missing `× 10`!",
          },
        ],
        stepChain: {
          title: "4-Step Seesaw Protocol for Non-Calculator Standard Form",
          steps: [
            {
              label: "1. Spot the operation",
              detail: "× : multiply fronts, ADD powers. ÷ : divide fronts, SUBTRACT powers. + / − : match powers first!",
            },
            {
              label: "2. Watch negative signs",
              detail: "When dividing by 10⁻³, subtracting a negative ADDS: 10⁵ ÷ 10⁻³ = 10⁵⁻⁽⁻³⁾ = 10⁸!",
            },
            {
              label: "3. Check 1 ≤ A < 10",
              detail: "Is your front number strictly between 1 (inclusive) and 10 (exclusive)? If yes, you're done!",
            },
            {
              label: "4. Apply the Seesaw Rule",
              detail: "Replace A with its own standard form (e.g. 35 = 3.5×10¹, 0.4 = 4×10⁻¹) and add the powers!",
            },
          ],
        },
        reactionCards: [
          {
            title: "All 4 Non-Calculator Standard Form Rules",
            words: "A × 10ⁿ (1 ≤ A < 10) · Multiply (+ powers) · Divide (− powers) · Add/Sub (Match powers)",
            latex: "$(a \\times 10^m)(b \\times 10^n) = (ab) \\times 10^{m+n} \\qquad \\frac{a \\times 10^m}{b \\times 10^n} = \\left(\\frac{a}{b}\\right) \\times 10^{m-n}$",
            decoder: [
              "**Negative power shortcut:** In $0.00042$, the first non-zero digit `4` is in the **4th** decimal place $\\Rightarrow 4.2 \\times 10^{-4}$!",
              "**Foolproof re-normalisation:** Write $35 \\times 10^7 = (3.5 \\times 10^1) \\times 10^7 = 3.5 \\times 10^8$, and $0.25 \\times 10^{-4} = (2.5 \\times 10^{-1}) \\times 10^{-4} = 2.5 \\times 10^{-5}$.",
              "**Ordering standard form:** Compare the **power $n$ first** (remember $-3 > -5$!), then compare $A$ only for ties.",
            ],
            whyItMatters:
              "Appears on 91%+ of Cambridge 0580 Paper 2 exams — mastering re-normalisation and matching powers turns a notorious leech topic into guaranteed marks!",
          },
        ],
        subheadings: {
          0: "Converting to & from standard form + ordering",
          1: "Multiplying & dividing without a calculator (index laws + seesaw fix)",
          2: "Adding & subtracting without a calculator (matching powers of 10)",
        },
        explain: [
          "A number in **standard form** has the exact shape **$A \\times 10^n$**, where **$1 \\le A < 10$** and **$n$ is an integer**. For **large numbers** ($\\ge 10$), $n$ is positive: place the decimal after the first non-zero digit and count how many places it must move right to return to the original number ($320\\,000 = 3.2 \\times 10^5$). For **small decimals** ($0 < x < 1$), $n$ is negative: count how many places the decimal moves right from $0.\\ldots$ to sit after the first non-zero digit — equally, **$n$ is minus the position of the first non-zero digit after the decimal point** ($0.000\\,000\\,34$: `3` is 7th after the point $\\Rightarrow 3.4 \\times 10^{-7}$). To **order** standard-form numbers, compare the exponents $n$ first (careful: $10^{-3} > 10^{-4}$!).",
          "**Multiplying & dividing without a calculator:** Group the front numbers together and the powers of 10 together using index laws ($10^m \\times 10^n = 10^{m+n}$ and $10^m \\div 10^n = 10^{m-n}$). For example, $(2.4 \\times 10^6) \\div (8 \\times 10^{-2}) = (2.4 \\div 8) \\times 10^{6 - (-2)} = 0.3 \\times 10^8$. Now apply the foolproof **bracket re-normalisation**: replace $0.3$ with $3 \\times 10^{-1}$, so $(3 \\times 10^{-1}) \\times 10^8 = 3 \\times 10^7$! Doing $(a \\times 10^{\\pm 1}) \\times 10^k$ eliminates every sign mistake with negative exponents.",
          "**Adding & subtracting without a calculator:** You can ONLY add or subtract standard-form terms when they share the **exact same power of 10** (just like collecting like terms in algebra!). Rewrite the smaller-power term to match the larger power: e.g. $(5.6 \\times 10^5) + (2.7 \\times 10^3) = (5.6 \\times 10^5) + (0.027 \\times 10^5) = 5.627 \\times 10^5$. For negative powers like $(3.1 \\times 10^{-4}) + (2.7 \\times 10^{-2})$, remember $-2$ is the LARGER power, so rewrite $3.1 \\times 10^{-4} = 0.031 \\times 10^{-2}$, giving $(0.031 + 2.7) \\times 10^{-2} = 2.731 \\times 10^{-2}$! Alternatively, when exponents are small ($-4$ to $+5$), converting to ordinary numbers ($0.00031 + 0.027 = 0.02731$) is a great double-check.",
        ],
        comparisonTable: {
          title: "Standard Form Operations & Re-Normalisation Cheat Matrix",
          headers: ["Operation", "Method", "Raw Result", "Re-Normalised Final Answer"],
          rows: [
            ["Multiply (×)", "$(5 \\times 10^4) \\times (7 \\times 10^3)$", "$35 \\times 10^7$", "$(3.5 \\times 10^1) \\times 10^7 = \\mathbf{3.5 \\times 10^8}$"],
            ["Divide (÷)", "$(2.4 \\times 10^5) \\div (8 \\times 10^{-2})$", "$0.3 \\times 10^{5-(-2)} = 0.3 \\times 10^7$", "$(3 \\times 10^{-1}) \\times 10^7 = \\mathbf{3 \\times 10^6}$"],
            ["Add (+)", "$(4 \\times 10^5) + (3 \\times 10^4)$", "$(4 + 0.3) \\times 10^5$", "$\\mathbf{4.3 \\times 10^5}$"],
            ["Subtract (−)", "$(3.2 \\times 10^{-2}) - (5 \\times 10^{-3})$", "$(3.2 - 0.5) \\times 10^{-2}$", "$\\mathbf{2.7 \\times 10^{-2}}$"],
            ["Square (²)", "$(4 \\times 10^3)^2$", "$16 \\times 10^6$", "$(1.6 \\times 10^1) \\times 10^6 = \\mathbf{1.6 \\times 10^7}$"],
          ],
        },
        workedExample: {
          number: "5.4",
          title: "Non-Calculator Division & Subtraction in Standard Form (Ex 5.14)",
          problem:
            "Without a calculator, give each answer in standard form: (a) $(4.5 \\times 10^8) \\div (9 \\times 10^{-4})$ [2]. (b) $(7.1 \\times 10^9) - (4.3 \\times 10^7)$ [2].",
          steps: [
            {
              heading: "Step 1 — Part (a): Divide fronts & subtract powers (watch double negative!)",
              body: "$4.5 \\div 9 = 0.5$. Power: $8 - (-4) = 8 + 4 = 12$. Raw result: $0.5 \\times 10^{12}$.",
            },
            {
              heading: "Step 2 — Re-normalise 0.5 × 10¹²",
              body: "$0.5 = 5 \\times 10^{-1}$, so $(5 \\times 10^{-1}) \\times 10^{12} = 5 \\times 10^{11}$.",
            },
            {
              heading: "Step 3 — Part (b): Match to the larger power (10⁹) & subtract",
              body: "$4.3 \\times 10^7 = 0.043 \\times 10^9$. Then $(7.1 - 0.043) \\times 10^9 = 7.057 \\times 10^9$ (already $1 \\le 7.057 < 10$!).",
            },
          ],
          answer: "(a) 0.5 × 10¹² [M1] = 5 × 10¹¹ [A1]. (b) (7.1 − 0.043) × 10⁹ [M1] = 7.057 × 10⁹ [A1].",
        },
        keyWords: [
          { term: "Standard form", meaning: "A × 10ⁿ where 1 ≤ A < 10 and n is an integer (scientific notation)." },
          { term: "Re-normalise", meaning: "Adjusting A into 1 ≤ A < 10 and shifting the power of 10 to keep the value unchanged." },
          { term: "Negative index", meaning: "10⁻ⁿ = 1 / 10ⁿ — represents numbers strictly between 0 and 1." },
        ],
        quickQuestions: [
          {
            q: "1. Write $0.00042$ in standard form and $6.05 \\times 10^4$ as an ordinary number.",
            a: "$0.00042 = \\mathbf{4.2 \\times 10^{-4}}$; $6.05 \\times 10^4 = \\mathbf{60\\,500}$.",
          },
          {
            q: "2. Calculate $(5 \\times 10^4) \\times (7 \\times 10^3)$ in standard form without a calculator.",
            a: "$35 \\times 10^7 = (3.5 \\times 10^1) \\times 10^7 = \\mathbf{3.5 \\times 10^8}$.",
          },
          {
            q: "3. Calculate $(3 \\times 10^4) + (4 \\times 10^3)$ in standard form without a calculator.",
            a: "$(3 \\times 10^4) + (0.4 \\times 10^4) = \\mathbf{3.4 \\times 10^4}$ ($30\\,000 + 4\\,000 = 34\\,000$).",
          },
        ],
        lessonSummary: {
          title: "Lesson 5.4 Summary · Standard Form in 30 Seconds",
          bullets: [
            "Format: **$A \\times 10^n$** with **$1 \\le A < 10$** and integer $n$ (positive = big, negative = tiny).",
            "**Multiply:** multiply fronts, **ADD** powers. **Divide:** divide fronts, **SUBTRACT** powers (watch `− (−)`!).",
            "**Add / Subtract:** **match powers of 10 first** (NEVER add powers!).",
            "**Re-normalise safely:** replace $A$ with $(a \\times 10^{\\pm 1})$ and add exponents!",
          ],
          goldenRule:
            "NEVER leave $A \\ge 10$ or $A < 1$ — write $35 \\times 10^7 = (3.5 \\times 10^1) \\times 10^7 = 3.5 \\times 10^8$ so you never shift the exponent the wrong way!",
        },
        examTip:
          "The Apply Your Skills classic on p. 176: **seconds in a day** $= 24 \\times 60 \\times 60 = 86\\,400 = 8.64 \\times 10^4\\text{ s}$, and **speed of light** $\\approx 3 \\times 10^8\\text{ m/s}$ — great mental benchmarks!",
      },
    ],
    formulaDeepDive: [
      {
        name: "Standard Form Definition & Negative-Power Shortcut",
        tier: "Core & Extended",
        latex: "$$A \\times 10^n \\qquad (1 \\le A < 10,\\; n \\in \\mathbb{Z})$$",
        plainEquation: "Front number strictly between 1 (included) and 10 (excluded) × power of 10",
        symbols: [
          { symbol: "A", meaning: "Leading coefficient (1 ≤ A < 10)", unit: "real number" },
          { symbol: "n", meaning: "Integer exponent (+ for ≥10, 0 for 1–9.99, − for <1)", unit: "integer" },
        ],
        rearrangements: [
          "Re-normalise A ≥ 10: (10k) × 10ⁿ = k × 10ⁿ⁺¹",
          "Re-normalise A < 1: (0.k) × 10ⁿ = k × 10ⁿ⁻¹",
        ],
        whenToUse: "Converting any large or small number to/from standard form, or checking your final answer on every standard-form calculation.",
        workedMini: "0.00042 → '4' is 4th after decimal point → 4.2 × 10⁻⁴. 320000 → 5 hops → 3.2 × 10⁵.",
        trap: "Writing 10 × 10⁴ (A = 10 is NOT allowed; must be 1 × 10⁵) or 0.42 × 10⁻³ (A < 1!).",
      },
      {
        name: "Non-Calculator Multiplication & Division in Standard Form",
        tier: "Extended",
        latex: "$$(a \\times 10^m)(b \\times 10^n) = (ab) \\times 10^{m+n} \\qquad \\frac{a \\times 10^m}{b \\times 10^n} = \\frac{a}{b} \\times 10^{m-n}$$",
        plainEquation: "Multiply fronts & ADD powers | Divide fronts & SUBTRACT powers | Then re-normalise",
        symbols: [
          { symbol: "a, b", meaning: "Front coefficients (1 ≤ a, b < 10)", unit: "real" },
          { symbol: "m, n", meaning: "Integer powers of 10", unit: "integer" },
        ],
        rearrangements: [
          "Squaring: (a × 10ᵐ)² = a² × 10²ᵐ (remember to square a AND double m!)",
          "Dividing by negative power: m − (−k) = m + k",
        ],
        whenToUse: "Paper 2 non-calculator multiplication, division, squaring, or ratio questions in standard form.",
        workedMini: "(1.5 × 10⁻⁶) × (4 × 10⁻³) = 6 × 10⁻⁹. (3 × 10⁴) ÷ (6 × 10⁻²) = 0.5 × 10⁶ = 5 × 10⁵.",
        trap: "Computing 4 − (−2) as 2 instead of 6, or turning 0.5 × 10⁻⁴ into 5 × 10⁻³ instead of 5 × 10⁻⁵!",
      },
      {
        name: "Non-Calculator Addition & Subtraction in Standard Form",
        tier: "Extended",
        latex: "$$(a \\times 10^n) \\pm (b \\times 10^{n-k}) = \\left(a \\pm \\frac{b}{10^k}\\right) \\times 10^n$$",
        plainEquation: "Match both terms to the LARGER power of 10, then add/subtract the front numbers",
        symbols: [
          { symbol: "10ⁿ", meaning: "The larger power of 10 (common factor)", unit: "power of 10" },
          { symbol: "k", meaning: "Difference between the two exponents", unit: "positive integer" },
        ],
        rearrangements: [
          "Alternative check: convert both to ordinary numbers, add/subtract, then rewrite in standard form",
        ],
        whenToUse: "Adding or subtracting two standard-form numbers without a calculator (Ex 5.14 Q2 & Q4).",
        workedMini: "(5.8 × 10⁵) − (2.7 × 10³) = (5.8 − 0.027) × 10⁵ = 5.773 × 10⁵.",
        trap: "Adding exponents during addition (e.g. writing 10⁴ + 10³ = 10⁷) — NEVER add powers when adding numbers!",
      },
    ],
    mustMemorise: [
      {
        category: "Standard Form Non-Negotiables",
        badge: "100% Exam Rules",
        items: [
          { label: "Strict range of A", fact: "**$1 \\le A < 10$** — $10 \\times 10^3$ and $0.8 \\times 10^5$ are BOTH wrong!" },
          { label: "Negative index trick", fact: "In $0.00042$, first non-zero digit is **4th** after decimal $\\Rightarrow 10^{-4}$." },
          { label: "Seesaw re-normalise", fact: "Write $A$ in standard form inside brackets: $0.3 \\times 10^{-5} = (3 \\times 10^{-1}) \\times 10^{-5} = 3 \\times 10^{-6}$.", extended: true },
          { label: "Calculator display", fact: "NEVER write `3.2E-5` on paper — write **$3.2 \\times 10^{-5}$**!" },
        ],
      },
      {
        category: "4 Operation Traps",
        badge: "Paper 2 Non-Calc",
        items: [
          { label: "Multiply", fact: "Multiply fronts + **ADD** powers, then re-normalise." },
          { label: "Divide", fact: "Divide fronts + **SUBTRACT** powers — watch double negative $m - (-k) = m + k$!", extended: true },
          { label: "Add / Subtract", fact: "**Match powers of 10 first** (or use ordinary numbers) — NEVER add powers!", extended: true },
          { label: "Ordering negatives", fact: "$10^{-2} > 10^{-3} > 10^{-5}$ — less negative power is LARGER!" },
        ],
      },
    ],
    examPrep: [
      {
        tag: "Paper 2 (Non-Calc) · 2–3 Marks",
        pattern: "Multiply or divide two standard-form numbers where the raw front number falls outside 1 ≤ A < 10",
        steps: [
          "Multiply or divide the front numbers and add or subtract the powers of 10 (mark `M1`).",
          "Rewrite the raw front number in standard form in brackets (e.g. $35 = 3.5 \\times 10^1$ or $0.4 = 4 \\times 10^{-1}$).",
          "Combine the powers of 10 cleanly for your final answer (`A1`).",
        ],
        modelPhrase: "(5 × 10⁴) × (7 × 10³) = 35 × 10⁷ [M1] = (3.5 × 10¹) × 10⁷ = 3.5 × 10⁸ [A1].",
        watchOut: "Double-check negative index re-normalisation: $0.4 \\times 10^{-3} = 4 \\times 10^{-4}$ (NOT $4 \\times 10^{-2}$)!",
        warmUp: {
          q: "Calculate $(2.4 \\times 10^4) \\div (8 \\times 10^2)$ in standard form without a calculator.",
          a: "$(2.4 \\div 8) \\times 10^{4-2} = 0.3 \\times 10^2 = (3 \\times 10^{-1}) \\times 10^2 = \\mathbf{3 \\times 10^1}$ ($= 30$).",
        },
      },
      {
        tag: "Paper 2 (Non-Calc) · 2 Marks",
        pattern: "Add or subtract two standard-form numbers with different powers of 10",
        steps: [
          "Identify the LARGER power of 10 (remember $-2 > -4$!).",
          "Shift the smaller-power term's decimal left by the power difference so both share the larger power.",
          "Add or subtract the front numbers and check $1 \\le A < 10$.",
        ],
        modelPhrase: "(3.1 × 10⁻⁴) + (2.7 × 10⁻²) = (0.031 + 2.7) × 10⁻² [M1] = 2.731 × 10⁻² [A1].",
        watchOut: "When subtracting, like $(4 \\times 10^6) - (3 \\times 10^5) = (4 - 0.3) \\times 10^6 = 3.7 \\times 10^6$, align decimal columns carefully!",
        warmUp: {
          q: "Calculate $(3.2 \\times 10^{-1}) - (3.2 \\times 10^{-3})$ in standard form.",
          a: "$(3.2 - 0.032) \\times 10^{-1} = \\mathbf{3.168 \\times 10^{-1}}$.",
        },
      },
    ],
    chapterSummaryCard: {
      bigPicture:
        "Section 5.4 turns huge astronomical numbers and tiny atomic decimals into one uniform format **$A \\times 10^n$** ($1 \\le A < 10$), powered by index laws for $\\times / \\div$ and power-matching for $+ / -$.",
      keyEquations: [
        "A × 10ⁿ (1 ≤ A < 10, n ∈ ℤ)",
        "(a×10ᵐ)(b×10ⁿ) = ab × 10ᵐ⁺ⁿ",
        "(a×10ᵐ) ÷ (b×10ⁿ) = (a/b) × 10ᵐ⁻ⁿ",
        "Add/Sub: match powers of 10 first!",
      ],
      lessonLinks: [
        { section: "5.4", title: "Standard Form", takeaway: "Enforce 1 ≤ A < 10, use bracket re-normalisation, match powers to add/subtract, never copy calculator 'E'!" },
      ],
    },
    summaryRows: [
      { text: "Write large numbers ($\\ge 10$) and small decimals ($< 1$) accurately in standard form $A \\times 10^n$" },
      { text: "Convert standard form back to ordinary numbers and order lists of standard-form numbers" },
      { text: "Use a scientific calculator correctly for standard form without writing `E` notation on exam papers" },
      { text: "Multiply and divide standard-form numbers without a calculator and re-normalise $A$ into $1 \\le A < 10$", extended: true },
      { text: "Add and subtract standard-form numbers without a calculator by matching powers of 10", extended: true },
      { text: "Apply standard form to multi-step word problems (distance, speed of light, mass ratios)", extended: true },
    ],
  },
};
