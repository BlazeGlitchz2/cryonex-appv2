import {
  BIOLOGY_CHAPTER_ORDER,
  BIOLOGY_COURSEBOOK_GUIDES,
} from "@/lib/data/g9-british-sem1/biology-coursebook-guide";
import {
  BIOLOGY_CHAPTER_WORKSHEETS,
  getBiologyChapterWorksheet,
} from "@/lib/data/biology-workshop/chapter-worksheets";
import { CHEMISTRY_COURSEBOOK_GUIDES } from "@/lib/data/g9-british-sem1/chemistry-coursebook-guide";
import { getChemistryChapterWorksheet } from "@/lib/data/chemistry-workshop/chapter-worksheets";
import { MATH_COURSEBOOK_GUIDES } from "@/lib/data/g9-british-sem1/math-coursebook-guide";
import { getMathChapterWorksheet } from "@/lib/data/math-workshop/chapter-worksheets";
import type { BioChapterGuide } from "@/lib/data/g9-british-sem1/biology-coursebook-types";
import type { BioChapterWorksheet } from "@/lib/data/biology-workshop/types";

export interface StudyChatContextInput {
  pathname: string;
  search?: string;
  hash?: string;
  pageTitle?: string;
}

export interface ResolvedStudyContext {
  label: string;
  subject: "biology" | "chemistry" | "math" | "physics" | "general";
  chapterNumber?: number;
  isWorksheet: boolean;
  guide?: BioChapterGuide;
  worksheet?: BioChapterWorksheet;
  systemContext: string;
  starters: string[];
}

const BIO_CHAPTER_TO_ID: Record<number, string> = {
  4: "bio-ch4-molecules",
  5: "bio-ch5-enzymes",
  6: "bio-ch6-plant",
  7: "bio-ch7-human",
};

const CHEM_CHAPTER_TO_ID: Record<number, string> = {
  3: "chem-ch3-bonding",
  4: "chem-ch4-formulae",
  5: "chem-ch5-calc",
};

const MATH_CHAPTER_TO_ID: Record<number, string> = {
  3: "math-ch3-angles",
  5: "math-ch5-fractions",
};

function parseMathContext(input: StudyChatContextInput): { chapter: number; guideId: string } | undefined {
  if (input.pathname.startsWith("/math/worksheets")) {
    if (input.hash === "#unit-5-school" || input.hash === "#chapter-51") {
      return { chapter: 51, guideId: "math-ch5-fractions" };
    }
    const hm = /chapter-(3|5)/i.exec(input.hash ?? "");
    const ch = hm ? Number(hm[1]) : 3;
    return { chapter: ch, guideId: MATH_CHAPTER_TO_ID[ch] ?? "math-ch3-angles" };
  }
  if (input.search) {
    const params = new URLSearchParams(input.search.replace(/^\?/, ""));
    const lesson = params.get("lesson") ?? "";
    if (lesson in MATH_COURSEBOOK_GUIDES) {
      return { chapter: MATH_COURSEBOOK_GUIDES[lesson].chapterNumber, guideId: lesson };
    }
  }
  const pm = /(math-ch(?:3-angles|3-circles|5-fractions|5-stdform))/i.exec(input.pathname);
  if (pm && pm[1] in MATH_COURSEBOOK_GUIDES) {
    return { chapter: MATH_COURSEBOOK_GUIDES[pm[1]].chapterNumber, guideId: pm[1] };
  }
  if (input.pathname.includes("math-core-extended")) {
    return { chapter: 3, guideId: "math-ch3-angles" };
  }
  return undefined;
}

function parseChemistryChapter(input: StudyChatContextInput): number | undefined {
  if (input.pathname.startsWith("/chemistry/worksheets")) {
    const hm = /chapter-([3-5])/i.exec(input.hash ?? "");
    return hm ? Number(hm[1]) : 3;
  }
  if (input.search) {
    const params = new URLSearchParams(input.search.replace(/^\?/, ""));
    const lesson = params.get("lesson") ?? "";
    const cm = /^chem-ch([3-5])-/i.exec(lesson);
    if (cm) return Number(cm[1]);
  }
  const pm = /chem-ch([3-5])-/i.exec(input.pathname);
  if (pm) return Number(pm[1]);
  if (input.pathname.includes("chem-5e")) return 3;
  return undefined;
}

function parseBiologyChapter(input: StudyChatContextInput): number | undefined {
  const hashMatch = /chapter-([4-7])/i.exec(input.hash ?? "");
  if (hashMatch) return Number(hashMatch[1]);

  if (input.search) {
    const params = new URLSearchParams(input.search.replace(/^\?/, ""));
    const lesson = params.get("lesson") ?? "";
    const chFromLesson = /^bio-ch([4-7])-/i.exec(lesson);
    if (chFromLesson) return Number(chFromLesson[1]);
  }

  const pathMatch = /bio-ch([4-7])-/i.exec(input.pathname);
  if (pathMatch) return Number(pathMatch[1]);

  if (
    input.pathname.startsWith("/biology/worksheets") ||
    input.pathname.includes("bio-david-sang-4e")
  ) {
    return 4;
  }
  return undefined;
}

function serializeGuide(guide: BioChapterGuide): string {
  const courseLabel = guide.id.startsWith("chem-")
    ? "Cambridge IGCSE Chemistry 0620"
    : guide.id.startsWith("math-")
      ? "Cambridge IGCSE Mathematics 0580"
      : "Cambridge IGCSE Biology 0610";
  const lines: string[] = [
    `CHAPTER ${guide.chapterNumber}: ${guide.title} (${courseLabel}, ${guide.syllabusCode}, ${guide.pages})`,
    `Core objectives: ${guide.coreObjectives.join(" | ")}`,
    `Extended objectives: ${guide.extendedObjectives.join(" | ")}`,
  ];

  for (const sec of guide.sections) {
    lines.push(`\n--- Section ${sec.section}: ${sec.title} ---`);
    lines.push(`Hook: ${sec.easyHook}`);
    if (sec.analogy) lines.push(`Analogy: ${sec.analogy}`);
    lines.push(`Explanation: ${sec.explain.join(" ")}`);
    if (sec.markSchemeTraps?.length) {
      lines.push(
        `Mark-scheme traps: ${sec.markSchemeTraps
          .map((t) => `Don't write "${t.wrong}" -> Write [B1]: "${t.right}" (${t.why})`)
          .join(" ; ")}`,
      );
    }
    if (sec.lessonSummary) {
      lines.push(
        `Lesson summary: ${sec.lessonSummary.bullets.join(" | ")} | Golden rule: ${sec.lessonSummary.goldenRule}`,
      );
    }
    lines.push(
      `Key words: ${sec.keyWords.map((k) => `${k.term}: ${k.meaning}`).join(" ; ")}`,
    );
    lines.push(`Exam tip: ${sec.examTip}`);
  }

  if (guide.formulaDeepDive?.length) {
    lines.push("\nFormula Deep-Dive Reference:");
    for (const f of guide.formulaDeepDive) {
      lines.push(
        `- ${f.name} (${f.tier}): ${f.plainEquation} | When: ${f.whenToUse} | Example: ${f.workedMini} | Trap: ${f.trap}`,
      );
    }
  }

  if (guide.mustMemorise?.length) {
    lines.push("\n100% Must-Memorise Exam Facts:");
    for (const grp of guide.mustMemorise) {
      lines.push(
        `[${grp.category}] ${grp.items.map((it) => `${it.label}: ${it.fact}`).join(" ; ")}`,
      );
    }
  }

  lines.push(
    `\nSummary points:\n${guide.summaryRows.map((r) => `- ${r.text}${r.extended ? " [Extended]" : ""}`).join("\n")}`,
  );
  return lines.join("\n");
}

function serializeWorksheet(ws: BioChapterWorksheet): string {
  const lines: string[] = [
    `\n=== WORKSHEET: ${ws.title} (${ws.syllabusCodes}, ${ws.studyListPages}) ===`,
    `Quick rules: ${ws.quickRules.join(" | ")}`,
    `High-yield exam patterns: ${ws.examPatterns
      .map((p) => `${p.title} (${p.frequency}, ${p.marks}) — Spot: ${p.howToSpot} | Trap: ${p.examinerTrap}`)
      .join(" ; ")}`,
    "\nMCQs:",
  ];
  for (const q of ws.mcqs) {
    lines.push(
      `Q${q.number} (${q.paperCode}): ${q.prompt} | Options: ${q.options
        .map((o) => `${o.letter}=${o.text}`)
        .join("; ")} | Answer: ${q.correct} — ${q.explanation}`,
    );
  }
  lines.push("\nStructured Questions:");
  for (const sq of ws.structured) {
    lines.push(`Structured Q${sq.number} (${sq.paperCode}, ${sq.totalMarks}m): ${sq.title} — ${sq.stem}`);
    for (const p of sq.parts) {
      lines.push(
        `  Part ${p.label} [${p.marks}m, ${p.commandWord}]: ${p.prompt} | Mark scheme: ${p.markScheme.join(" / ")} | Model: ${p.finalAnswer}`,
      );
    }
  }
  return lines.join("\n");
}

export function resolveStudyContext(input: StudyChatContextInput): ResolvedStudyContext {
  const mathCtx = parseMathContext(input);
  const isMathWs = input.pathname.startsWith("/math/worksheets");
  if (mathCtx) {
    const guide = MATH_COURSEBOOK_GUIDES[mathCtx.guideId];
    const worksheet = getMathChapterWorksheet(mathCtx.chapter);
    const label = isMathWs
      ? `Math Ch. ${mathCtx.chapter} Worksheet · ${guide?.title ?? ""}`.trim()
      : `Math Ch. ${mathCtx.chapter} · ${guide?.title ?? ""}`.trim();
    const parts: string[] = [];
    if (isMathWs && worksheet) {
      parts.push(serializeWorksheet(worksheet));
      if (guide) parts.push(`\nReference chapter notes:\n${serializeGuide(guide)}`);
    } else {
      if (guide) parts.push(serializeGuide(guide));
      if (worksheet) parts.push(serializeWorksheet(worksheet));
    }
    return {
      label,
      subject: "math",
      chapterNumber: mathCtx.chapter,
      isWorksheet: isMathWs,
      guide,
      worksheet,
      systemContext: parts.join("\n"),
      starters: isMathWs
        ? [
            "Explain Q1 step-by-step",
            "How do I get full marks on Structured Q1?",
            "Top exam traps in this worksheet",
            "Quiz me on this chapter",
          ]
        : [
            `Explain Math Chapter ${mathCtx.chapter} simply`,
            "What are the top examiner traps here?",
            "Quiz me with 3 non-calculator questions",
            "Give me a 30-second cram summary",
          ],
    };
  }

  const chemCh = parseChemistryChapter(input);
  const isChemWs = input.pathname.startsWith("/chemistry/worksheets");
  if (chemCh) {
    const guide = CHEMISTRY_COURSEBOOK_GUIDES[CHEM_CHAPTER_TO_ID[chemCh]];
    const worksheet = getChemistryChapterWorksheet(chemCh);
    const label = isChemWs
      ? `Chem Ch. ${chemCh} Worksheet · ${guide?.title ?? ""}`.trim()
      : `Chem Ch. ${chemCh} · ${guide?.title ?? ""}`.trim();
    const parts: string[] = [];
    if (isChemWs && worksheet) {
      parts.push(serializeWorksheet(worksheet));
      if (guide) parts.push(`\nReference chapter notes:\n${serializeGuide(guide)}`);
    } else {
      if (guide) parts.push(serializeGuide(guide));
      if (worksheet) parts.push(serializeWorksheet(worksheet));
    }
    return {
      label,
      subject: "chemistry",
      chapterNumber: chemCh,
      isWorksheet: isChemWs,
      guide,
      worksheet,
      systemContext: parts.join("\n"),
      starters: isChemWs
        ? [
            "Explain Q1 step-by-step",
            "How do I get full marks on Structured Q1?",
            "Top exam traps in this worksheet",
            "Quiz me on this chapter",
          ]
        : [
            `Explain Chemistry Chapter ${chemCh} simply`,
            "What are the top examiner traps here?",
            "Quiz me with 3 quick exam questions",
            "Give me a 30-second cram summary",
          ],
    };
  }

  const bioCh = parseBiologyChapter(input);
  const isBioWs = input.pathname.startsWith("/biology/worksheets");

  if (bioCh) {
    const guideId = BIO_CHAPTER_TO_ID[bioCh];
    const guide = BIOLOGY_COURSEBOOK_GUIDES[guideId];
    const worksheet = getBiologyChapterWorksheet(bioCh);
    const label = isBioWs
      ? `Bio Ch. ${bioCh} Worksheet · ${guide?.title ?? ""}`.trim()
      : `Bio Ch. ${bioCh} · ${guide?.title ?? ""}`.trim();

    const parts: string[] = [];
    if (isBioWs && worksheet) {
      parts.push(serializeWorksheet(worksheet));
      if (guide) parts.push(`\nReference chapter notes:\n${serializeGuide(guide)}`);
    } else {
      if (guide) parts.push(serializeGuide(guide));
      if (worksheet) parts.push(serializeWorksheet(worksheet));
    }

    return {
      label,
      subject: "biology",
      chapterNumber: bioCh,
      isWorksheet: isBioWs,
      guide,
      worksheet,
      systemContext: parts.join("\n"),
      starters: isBioWs
        ? [
            "Explain Q1 step-by-step",
            "How do I get full marks on Structured Q1?",
            "Top exam traps in this worksheet",
            "Quiz me on this chapter",
          ]
        : [
            `Explain Chapter ${bioCh} simply`,
            "What are the top examiner traps here?",
            "Quiz me with 3 quick exam questions",
            "Give me a 30-second cram summary",
          ],
    };
  }

  if (input.pathname.startsWith("/physics") || input.pathname.includes("phys")) {
    return {
      label: input.pathname.includes("worksheets") ? "Physics Worksheets (Ch. 4–8)" : "IGCSE Physics 0625",
      subject: "physics",
      isWorksheet: input.pathname.includes("worksheets"),
      systemContext:
        "Student is studying Grade 9 British Cambridge IGCSE Physics 0625 (Ch. 4 Turning effects, Ch. 5 Forces and matter excluding pressure, Ch. 6 Energy stores and transfers, Ch. 7 Energy resources, Ch. 8 Work and power).",
      starters: [
        "Explain moments & equilibrium simply",
        "Key formulas I must memorise",
        "Quiz me with 3 exam questions",
        "Common Physics exam mistakes",
      ],
    };
  }

  const bioSummary = BIOLOGY_CHAPTER_ORDER.map((id) => {
    const g = BIOLOGY_COURSEBOOK_GUIDES[id];
    return `Ch. ${g.chapterNumber} ${g.title} (${g.pages}): ${g.summaryRows.map((r) => r.text).join(" ")}`;
  }).join("\n");

  return {
    label: "Cryonex Study Tutor · G9 British",
    subject: "general",
    isWorksheet: false,
    systemContext: `Student is on ${input.pathname}. Grade 9 British Semester 1 Final Exam scope:\nBiology 0610 (Mary Jones 4e):\n${bioSummary}\nPhysics 0625: Ch. 4 Turning effects, Ch. 5 Forces and matter (excluding pressure), Ch. 6 Energy stores & transfers, Ch. 7 Energy resources, Ch. 8 Work & power.`,
    starters: [
      "What should I revise first for Biology?",
      "Test me on the 5 food tests",
      "Explain enzyme denaturation for full marks",
      "Explain limiting factors of photosynthesis",
    ],
  };
}

/**
 * Grounded local tutor fallback when no external LLM API key is configured.
 * Answers directly from the active chapter guide & worksheet so the bot is
 * always helpful out-of-the-box.
 */
export function buildGroundedFallbackReply(
  userMessage: string,
  ctx: ResolvedStudyContext,
): string {
  const q = userMessage.trim().toLowerCase();

  // 1. Specific worksheet MCQ lookup (e.g. "q4", "question 4")
  const mcqMatch = /\b(?:mcq\s*)?(?:q|question)\s*#?\s*(\d{1,2})\b/i.exec(q);
  const structMatch = /\b(?:structured|s)\s*(?:q|question)?\s*#?\s*([1-4])\b/i.exec(q);
  const activeWs =
    ctx.worksheet ??
    BIOLOGY_CHAPTER_WORKSHEETS.find((w) => q.includes(`ch ${w.chapterNumber}`) || q.includes(`chapter ${w.chapterNumber}`));

  if (structMatch && activeWs) {
    const num = Number(structMatch[1]);
    const sq = activeWs.structured.find((item) => item.number === num);
    if (sq) {
      const partLines = sq.parts
        .map(
          (p) =>
            `**Part ${p.label} [${p.marks}m — ${p.commandWord}]:** ${p.prompt}\n- Model answer: ${p.finalAnswer}\n- Trap to avoid: ${p.deep.watchOut}`,
        )
        .join("\n\n");
      return `**Chapter ${activeWs.chapterNumber} · Structured Q${sq.number}: ${sq.title}** (${sq.totalMarks} marks)\n\n${partLines}`;
    }
  }

  if (mcqMatch && activeWs) {
    const num = Number(mcqMatch[1]);
    const mcq = activeWs.mcqs.find((item) => item.number === num);
    if (mcq) {
      return `**Chapter ${activeWs.chapterNumber} · Q${mcq.number} (${mcq.paperCode})**\n\n**Answer: ${mcq.correct}**\n\n- **In plain English:** ${mcq.deep.inPlainEnglish}\n- **Why ${mcq.correct} is right:** ${mcq.deep.whyRightAndWrong}\n- **Steps:** ${mcq.deep.steps.join(" → ")}`;
    }
  }

  // 2. Examiner traps request
  if (/\b(traps?|mistakes?|avoid|wrong|lose marks?)\b/.test(q) && ctx.guide) {
    const traps = ctx.guide.sections.flatMap((sec) =>
      (sec.markSchemeTraps ?? []).map(
        (t) => `- **Don't write:** ${t.wrong}\n  **Write [B1]:** ${t.right}`,
      ),
    );
    if (traps.length > 0) {
      return `**Top Cambridge 0610 Examiner Traps — Chapter ${ctx.guide.chapterNumber} (${ctx.guide.title})**\n\n${traps.slice(0, 6).join("\n")}`;
    }
  }

  // 3. Quiz request
  if (/\b(quiz|test me|practice|question)\b/.test(q) && ctx.guide) {
    const qs = ctx.guide.sections.flatMap((sec) => sec.quickQuestions ?? []).slice(0, 3);
    if (qs.length > 0) {
      return `**Quick Exam Quiz — Chapter ${ctx.guide.chapterNumber} (${ctx.guide.title})**\n\nReply with your answers and I'll check them!\n\n${qs
        .map((item, i) => `${i + 1}. ${item.q.replace(/^\d+\.\s*/, "")}`)
        .join("\n")}`;
    }
  }

  // 4. Summary / explain simply request
  if (/\b(summary|cram|overview|explain.*simply|explain.*chapter)\b/.test(q) && ctx.guide) {
    return `**30-Second Cram Summary — Chapter ${ctx.guide.chapterNumber}: ${ctx.guide.title}** (${ctx.guide.pages})\n\n${ctx.guide.summaryRows
      .map((r) => `- ${r.text}${r.extended ? " *(Extended)*" : ""}`)
      .join("\n")}`;
  }

  // 5. Keyword search across active guide & all Biology guides
  const tokens = q
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !["what", "how", "why", "the", "and", "for", "with", "this", "that", "does", "about", "explain", "tell"].includes(w));

  const guidesToSearch = ctx.guide
    ? [ctx.guide, ...Object.values(BIOLOGY_COURSEBOOK_GUIDES).filter((g) => g.id !== ctx.guide!.id)]
    : Object.values(BIOLOGY_COURSEBOOK_GUIDES);

  let bestScore = 0;
  let bestAnswer = "";

  for (const g of guidesToSearch) {
    for (const sec of g.sections) {
      const hay = `${sec.title} ${sec.easyHook} ${sec.explain.join(" ")} ${sec.keyWords.map((k) => `${k.term} ${k.meaning}`).join(" ")} ${sec.examTip}`.toLowerCase();
      const score = tokens.reduce((acc, tok) => acc + (hay.includes(tok) ? 1 : 0), 0);
      if (score > bestScore) {
        bestScore = score;
        const matchedKw = sec.keyWords
          .filter((k) => tokens.some((t) => `${k.term} ${k.meaning}`.toLowerCase().includes(t)))
          .slice(0, 3);
        const kwBlock = matchedKw.length
          ? `\n\n**Key definitions:**\n${matchedKw.map((k) => `- **${k.term}:** ${k.meaning}`).join("\n")}`
          : "";
        bestAnswer = `**Ch. ${g.chapterNumber} · Section ${sec.section} (${sec.title})**\n\n${sec.easyHook}\n\n${sec.explain[0]}${kwBlock}\n\n**Exam tip:** ${sec.examTip}`;
      }
    }
  }

  if (bestScore > 0 && bestAnswer) {
    return bestAnswer;
  }

  return `I'm grounded on **${ctx.label}**! Ask me:\n- A specific worksheet question (e.g. **"Explain Q3"** or **"Structured Q1"**)\n- Any topic keyword (e.g. **"Benedict's"**, **"denature"**, **"limiting factors"**, **"bile"**, **"villus"**)\n- **"Top exam traps"** or **"Quiz me"**`;
}
