import { checkFields, practiceMode, selfCheck, type SelfCheck } from "./answer-checks";
import { createInitialFsrsCard, ratingFromScore, scheduleObjectiveReview } from "../fsrs/scheduler";
import type {
  AutopsyResult,
  ErrorTag,
  FeynmanDiffResult,
  FeynmanDiffSegment,
  FsrsCardState,
  QuestionVariant,
  RubricCriterion,
} from "../types/cryonex";

const causalLink = /\b(?:because|therefore|due to|since|hence|consequently|as a result|so)\b/i;
const numberPattern = /(?<![\w.^])([+-]?(?:(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?|\.\d+))(?:[eE]([+-]?\d+)|\s*\*\s*10\s*\^\s*([+-]?\d+))?/g;
const superscript = "⁰¹²³⁴⁵⁶⁷⁸⁹";

function normalizeMath(text: string) {
  return text
    .replace(/[⁻⁺⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (power) => `^${[...power].map((symbol) => {
      if (symbol === "⁻") return "-";
      if (symbol === "⁺") return "+";
      return superscript.indexOf(symbol);
    }).join("")}`)
    .normalize("NFKC")
    .replace(/(?:\\times|\\cdot|[×·])/g, "*")
    .replace(/[−–]/g, "-")
    .replace(/\\(?:mathrm|text)\{([^{}]+)\}/g, "$1");
}

function extractNumbers(text: string) {
  return Array.from(text.matchAll(numberPattern), (match) => ({
    value: Number(`${match[1].replace(/,/g, "")}e${match[2] ?? match[3] ?? "0"}`),
    end: match.index + match[0].length,
  }));
}

function normalizeWords(text: string) {
  const words = text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  return words.map((word) => word
    .replace(/([^aeiou])ies$/, "$1y")
    .replace(/(.{3}at)(?:ion|ing|ed|es|e)$/, "$1")
    .replace(/(.{3})(?:ments?|ing|ed)$/, "$1")
    .replace(/(.{2}(?:ch|sh|ss|x|z))es$/, "$1")
    .replace(/(.{2}[^sui])s$/, "$1")).join(" ");
}

function containsWords(text: string, term: string) {
  return Boolean(term) && ` ${text} `.includes(` ${term} `);
}

function spacedPattern(text: string) {
  return [...text.replace(/\s/g, "")]
    .map((symbol) => symbol.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("\\s*");
}

function unitPattern(unit: string, afterNumber: boolean) {
  const normalized = normalizeMath(unit).trim();
  const ratio = normalized.match(/^(.+?)\s*\/\s*([a-zA-Z]+)(?:\s*\^\s*(\d+))?$/);
  const forms = [normalized];
  if (ratio) forms.push(`${ratio[1]} ${ratio[2]}^-${ratio[3] ?? "1"}`);
  const boundary = afterNumber ? "^\\s*" : "(?<![a-zA-Z])";
  return new RegExp(`${boundary}(?:${forms.map(spacedPattern).join("|")})(?![a-zA-Z0-9^/])`);
}

const fixRules: Record<ErrorTag, string> = {
  "Unit Error": "Write the required unit immediately after the value it belongs to.",
  "Wrong Formula": "Write the governing formula and label its variables before substituting values.",
  "Missing Keyword": "Add the missing concept in a sentence that shows how it applies.",
  "Misread Command Word": "Match your response to the question's command word.",
  "Algebra Slip": "Substitute the values one line at a time and recalculate the result.",
};

export function gradeAttemptLocally(input: {
  variantId?: string;
  id?: string; // also allow a QuestionVariant passed directly
  objectiveId: string;
  attemptText: string;
  hasHandwritingInk?: boolean;
  photoDataUrl?: string;
  rubric: RubricCriterion[];
  modelAnswer: string;
  commandWord: QuestionVariant["commandWord"];
  marks: number;
  examDate?: string;
  reviewCard?: FsrsCardState;
}): AutopsyResult | SelfCheck {
  const attempt = input.attemptText.trim();
  const imageOnly = !attempt && (input.hasHandwritingInk === true || (input.photoDataUrl?.length ?? 0) > 20);
  const question = input.variantId ?? input.id ?? "";
  const mode = practiceMode(question);
  if (mode !== "standard") {
    if (imageOnly) return selfCheck("Compare your handwriting with the example. No handwriting recognition is used.");
    if (mode === "self") return selfCheck("More than one answer can work. Compare your meaning and reasoning, not the exact phrasing.");
    const fields = checkFields(question, attempt);
    if (!fields) return selfCheck("Use one answer per line, in the order shown. Compare other methods by hand.");
    const differences = fields.filter(f => !f.matches).map(f => f.label);
    if (differences.length > 0) {
      return selfCheck("These parts do not match the checked forms. Look for a different value, order or unit. Other valid methods may need a manual check.", differences);
    }
    // Only a fully verified, ordered answer can affect progress. Unknown
    // notation or prose never earns an automatic mark or a false failure.
    const marks = fields.reduce((sum, field) => sum + field.marks, 0);
    if (marks !== input.marks || fields.some(field=>!field.matches)) return selfCheck("Check each part against the example.");
    const now = new Date();
    const scheduled = scheduleObjectiveReview(input.reviewCard ?? createInitialFsrsCard(input.objectiveId,now),
      ratingFromScore(marks,marks),input.examDate ?? "",now);
    return {
      marksAwarded:marks, maxMarks:marks, verdict:"Exam-Ready",
      loggedToLedger:false,primaryErrorTag:null,commandWordAlert:null,missingUnitsAlert:null,
      fixRule:"Try another example without looking at the method.",
      rubricTicks: fields.map((f,i)=>({code:"["+(i+1)+"]",awarded:true,reason:f.label+" · "+f.marks+(f.marks===1?" mark":" marks")})),
      nextReviewIso:scheduled.dueAt,
      nextReviewCard: scheduled,
    };
  }
  if (input.rubric.some((criterion) =>
    criterion.expectedKeywords.length === 0 && criterion.numericTarget === undefined && !criterion.requiredUnit,
  )) {
    return selfCheck("This imported topic has no answer criteria to grade. Compare your answer with your class notes.");
  }
  const provisionalMethod = imageOnly && input.marks > 1
    ? input.rubric.find((criterion) => criterion.type === "M")
    : undefined;
  const math = normalizeMath(attempt);
  const words = normalizeWords(attempt);
  const numbers = extractNumbers(math);
  const hasCausalLink = causalLink.test(attempt);
  const commandWordAlert = !attempt ? null
    : input.commandWord === "EXPLAIN" && !hasCausalLink
      ? "Link the claim to its cause using a phrase such as ‘because’ or ‘therefore’."
      : input.commandWord === "SHOW" && !hasCausalLink && !/[=→<>]/.test(math)
        ? "Show how you reached the result with intermediate steps."
        : null;
  const missingUnits = new Set<string>();
  const rubricTicks = input.rubric.map((criterion) => {
    const code = criterion.code.startsWith("[") ? criterion.code : `[${criterion.code}]`;
    const tick = (awarded: boolean, reason: string) => ({ code, awarded, reason });
    if (!attempt) {
      if (criterion === provisionalMethod) return tick(true, "Method attempt recorded. Self-check the working.");
      return tick(false, imageOnly ? "Self-check this mark against the model answer." : "No answer to assess.");
    }

    const { numericTarget, requiredUnit, expectedKeywords } = criterion;
    const matchingValues = numericTarget === undefined
      ? numbers.slice(-1)
      : numbers.filter(({ value }) => Math.abs(value - numericTarget) <= (criterion.tolerance ?? 0));
    if (numericTarget !== undefined && matchingValues.length === 0) {
      return tick(false, "The required value is missing or outside the accepted tolerance.");
    }
    if (requiredUnit) {
      const hasUnit = matchingValues.length > 0
        ? matchingValues.some(({ end }) => unitPattern(requiredUnit, true).test(math.slice(end)))
        : unitPattern(requiredUnit, false).test(math);
      if (!hasUnit) {
        missingUnits.add(requiredUnit);
        return tick(false, `Write ${requiredUnit} immediately after the value.`);
      }
    }
    const isMissing = (keyword: string) => {
      const term = normalizeMath(keyword).trim();
      if (term && Number.isFinite(Number(term))) return !numbers.some(({ value }) => value === Number(term));
      if (/[=+*/^<>%]/.test(term)) {
        const formula = spacedPattern(term.replace(/([a-z])\s*\*\s*(?=[a-z])/gi, "$1"));
        return !new RegExp(`(?<![a-z0-9])${formula}(?![a-z0-9])`, "i")
          .test(math.replace(/([a-z])\s*\*\s*(?=[a-z])/gi, "$1"));
      }
      return !containsWords(words, normalizeWords(term));
    };
    const missingKeywords = expectedKeywords.filter((keyword) => {
      if (!isMissing(keyword)) return false;
      const alternatives = criterion.keywordAlternatives?.[keyword];
      return !Array.isArray(alternatives) || alternatives.every(isMissing);
    });
    if (missingKeywords.length > 0) return tick(false, `Include ${missingKeywords.join(", ")}.`);
    if (commandWordAlert && (input.commandWord === "EXPLAIN" || criterion.type === "M")) {
      return tick(false, commandWordAlert);
    }
    if (expectedKeywords.length === 0 && numericTarget === undefined && !requiredUnit) {
      return tick(false, "Self-check this mark against the model answer.");
    }
    return tick(true, criterion.description);
  });

  const marksAwarded = Math.min(input.marks, rubricTicks.filter(({ awarded }) => awarded).length);
  const loggedToLedger = marksAwarded < input.marks;
  const firstMiss = rubricTicks.findIndex(({ awarded }) => !awarded);
  const primaryErrorTag = !loggedToLedger ? null
    : missingUnits.size > 0 ? "Unit Error"
      : commandWordAlert ? "Misread Command Word"
        : input.rubric[firstMiss]?.errorIfMissed ?? "Missing Keyword";
  const fixRule = imageOnly ? "Self-check each step against the model answer, then type the key working and units."
    : primaryErrorTag === "Misread Command Word" && commandWordAlert ? commandWordAlert
      : primaryErrorTag ? fixRules[primaryErrorTag]
        : "On your next redo, reproduce the answer from memory.";
  const now = new Date();
  const scheduled = scheduleObjectiveReview(
    input.reviewCard ?? createInitialFsrsCard(input.objectiveId, now), ratingFromScore(marksAwarded, input.marks), input.examDate ?? "", now,
  );

  return {
    marksAwarded,
    maxMarks: input.marks,
    verdict: !loggedToLedger ? "Exam-Ready" : marksAwarded * 2 >= input.marks ? "Almost Exam-Ready" : "Needs Redo",
    rubricTicks,
    primaryErrorTag,
    fixRule,
    commandWordAlert,
    missingUnitsAlert: missingUnits.size > 0 ? `Missing or incorrect units (${[...missingUnits].join(", ")}).` : null,
    loggedToLedger,
    nextReviewIso: scheduled.dueAt,
    nextReviewCard: scheduled,
  };
}

const synonyms = [
  ["net force", "resultant force", "unbalanced force"],
  ["velocity", "speed in a given direction", "speed with direction"],
  ["voltage", "potential difference"],
  ["gradient", "slope"],
  ["perpendicular", "at right angles"],
  ["diffusion", "diffuse"],
].map((group) => group.map(normalizeWords));

const misconceptionRules = [
  { pattern: /\b(?:effort|force) (?:is needed|is required) to keep (?:an? |the )?\w+ moving\b/i, note: "An object can keep moving at constant velocity with zero net force." },
  { pattern: /\b(?:a )?constant (?:net )?force (?:causes|produces|means) (?:a )?constant (?:speed|velocity)\b/i, note: "A constant nonzero net force produces constant acceleration." },
  { pattern: /\b(?:mass and weight|weight and mass) (?:are the same|are identical)\b/i, note: "Mass measures inertia. Weight is the gravitational force acting on a mass." },
  { pattern: /\bheavier objects (?:always )?fall faster\b/i, note: "With negligible air resistance, objects fall with the same acceleration." },
  { pattern: /\bsound (?:can travel|travels|propagates) through (?:a )?vacuum\b/i, note: "Sound needs a medium to travel through." },
  { pattern: /\blight (?:cannot|can't) travel through (?:a )?vacuum\b/i, note: "Light can travel through a vacuum." },
  { pattern: /\batoms (?:disappear|are destroyed) (?:in|during) (?:a )?chemical reactions?\b/i, note: "Chemical reactions rearrange atoms and conserve their number." },
  { pattern: /\bacids have (?:a )?pH (?:above|greater than) 7\b/i, note: "Acidic solutions have a pH below 7 at room temperature." },
];

export function evaluateFeynmanLocally(input: {
  objectiveTitle: string;
  rubricKeywords: string[];
  explanationText: string;
}): FeynmanDiffResult {
  const keywords = [...new Set(input.rubricKeywords.map((keyword) => keyword.trim()).filter(Boolean))];
  const terms = keywords.map((keyword) => {
    const term = normalizeWords(keyword);
    return { keyword, aliases: synonyms.find((group) => group.includes(term)) ?? [term] };
  });
  const nailed = new Set<string>();
  const misconceptions = new Set<string>();
  const segments = input.explanationText.split(/(?<=[.!?])(?=\s)|(?<=\n)/).filter(Boolean)
    .map((text): FeynmanDiffSegment => {
      const misconception = misconceptionRules.find(({ pattern }) => pattern.test(text));
      if (misconception) {
        misconceptions.add(misconception.note);
        return { text, status: "red", note: misconception.note };
      }
      const words = normalizeWords(text);
      const covered = terms.filter(({ aliases }) => aliases.some((alias) => containsWords(words, alias)));
      for (const { keyword } of covered) nailed.add(keyword);
      return { text, status: covered.length > 0 ? "green" : "amber" };
    });
  const nailedConcepts = keywords.filter((keyword) => nailed.has(keyword));
  const missingKeywords = keywords.filter((keyword) => !nailed.has(keyword));
  const coveragePercent = keywords.length === 0 ? 0 : Math.round(100 * nailed.size / keywords.length);
  const verdict = misconceptions.size > 0 ? "Correct the flagged misconception and try again."
    : coveragePercent === 100 ? "Syllabus keywords covered."
      : `Explain ${input.objectiveTitle} again using the missing keywords.`;

  return { coveragePercent, nailedConcepts, missingKeywords, misconceptions: [...misconceptions], segments, verdict };
}
