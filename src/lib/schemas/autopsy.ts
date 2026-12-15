import { minimumAttemptLength } from "../grader/answer-checks";
import { z } from "zod";
import type {
  AutopsyResult,
  FeynmanDiffResult,
  RubricCriterion,
  StudyObjective,
} from "../types/cryonex";

const commandWord = z.enum(["CALCULATE", "EXPLAIN", "STATE", "DESCRIBE", "SHOW", "WRITE"]);
const subjectCode = z.enum([
  "english_0500",
  "math_0580",
  "combined_0653",
  "ict_0417",
  "biology_0610",
  "physics_0625",
  "chemistry_0620",
  "business_0450",
  "french_0520",
  "urdu_0539",
  "arabic_sa",
  "asl_ar",
]);
const errorTag = z.enum([
  "Unit Error",
  "Wrong Formula",
  "Missing Keyword",
  "Misread Command Word",
  "Algebra Slip",
]);
const positiveMarks = z.number().int().positive();
const awardedMarks = z.number().int().nonnegative();

export const AttemptSubmissionSchema = z.object({
  variantId: z.string(),
  objectiveId: z.string(),
  attemptText: z.string().default(""),
  hasHandwritingInk: z.boolean().default(false),
  photoDataUrl: z.string().optional(),
  rubric: z.array(z.any()),
  modelAnswer: z.string(),
  commandWord,
  marks: positiveMarks,
  examDate: z.string().optional(),
}).refine(
  ({ variantId, attemptText, hasHandwritingInk, photoDataUrl }) =>
    attemptText.trim().length >= minimumAttemptLength(variantId) || hasHandwritingInk === true || Boolean(photoDataUrl && photoDataUrl.length > 20),
  { path: ["attemptText"], message: "Enter your answer, write on the canvas, or attach a photo. Longer answers need at least 8 characters." },
);

export const AutopsyResponseSchema = z.object({
  marksAwarded: awardedMarks,
  maxMarks: positiveMarks,
  verdict: z.enum(["Exam-Ready", "Almost Exam-Ready", "Needs Redo"]),
  rubricTicks: z.array(z.object({
    code: z.string(),
    awarded: z.boolean(),
    reason: z.string(),
  })),
  primaryErrorTag: errorTag.nullable(),
  fixRule: z.string(),
  commandWordAlert: z.string().nullable(),
  missingUnitsAlert: z.string().nullable(),
  loggedToLedger: z.boolean(),
  nextReviewIso: z.string(),
}) satisfies z.ZodType<AutopsyResult>;

export const FeynmanRequestSchema = z.object({
  objectiveId: z.string(),
  objectiveTitle: z.string(),
  rubricKeywords: z.array(z.string()),
  explanationText: z.string().min(10),
});

export const FeynmanDiffSchema = z.object({
  coveragePercent: z.number().min(0).max(100),
  nailedConcepts: z.array(z.string()),
  missingKeywords: z.array(z.string()),
  misconceptions: z.array(z.string()),
  segments: z.array(z.object({
    text: z.string(),
    status: z.enum(["green", "amber", "red"]),
    note: z.string().optional(),
  })),
  verdict: z.string(),
}) satisfies z.ZodType<FeynmanDiffResult>;

export const ScopeParseRequestSchema = z.object({
  rawText: z.string().min(5),
  subjectCode,
  examWindowId: z.string(),
});

const rubricCriterion = z.object({
  code: z.string(),
  type: z.enum(["M", "A", "B"]),
  description: z.string(),
  expectedKeywords: z.array(z.string()),
  keywordAlternatives: z.record(z.string(), z.array(z.string())).optional(),
  requiredUnit: z.string().optional(),
  numericTarget: z.number().optional(),
  tolerance: z.number().nonnegative().optional(),
  errorIfMissed: errorTag,
}) satisfies z.ZodType<RubricCriterion>;

const studyObjective = z.object({
  id: z.string(),
  subjectCode,
  examWindowId: z.string(),
  syllabusCode: z.string(),
  unitName: z.string(),
  title: z.string(),
  mastery: z.enum(["untested", "shaky", "leech", "exam_ready"]),
  lastScore: z.object({ awarded: awardedMarks, total: positiveMarks }).optional(),
  sniperCard: z.object({
    formulaOrDefinition: z.string(),
    siUnits: z.string(),
    commonTrap: z.string(),
    commandWordHint: z.string(),
  }),
  rubricKeywords: z.array(z.string()),
  variants: z.array(z.object({
    id: z.string(),
    objectiveId: z.string(),
    difficulty: z.enum(["core", "extended", "challenge"]),
    marks: positiveMarks,
    commandWord,
    promptMd: z.string(),
    diagramSvg: z.string().optional(),
    scalpelHint: z.string(),
    rubric: z.array(rubricCriterion),
    modelAnswer: z.string(),
  })),
}) satisfies z.ZodType<StudyObjective>;

export const ScopeParseResponseSchema = z.object({
  objectives: z.array(studyObjective),
});
