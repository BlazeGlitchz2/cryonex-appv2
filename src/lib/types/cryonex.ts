export type SubjectCode =
  | "english_0500"
  | "math_0580"
  | "combined_0653"
  | "ict_0417"
  | "biology_0610"
  | "physics_0625"
  | "chemistry_0620"
  | "business_0450"
  | "french_0520"
  | "urdu_0539"
  | "arabic_sa"
  | "asl_ar";

export type SubjectCategory =
  | "core"
  | "sciences"
  | "languages"
  | "tech_business";

export type CurriculumTrack =
  | "Cambridge IGCSE"
  | "Pearson Edexcel"
  | "Oxford AQA"
  | "American Common Core"
  | "Saudi NAFS";

export type MasteryState = "untested" | "shaky" | "leech" | "exam_ready";

export type ErrorTag =
  | "Unit Error"
  | "Wrong Formula"
  | "Missing Keyword"
  | "Misread Command Word"
  | "Algebra Slip";

export interface SubjectMeta {
  code: SubjectCode;
  shortName: string;
  boardCode: string;
  label: string;
  category: SubjectCategory;
  bookId: string;
  bookTitle: string;
  syllabusUrl?: string;
  rtl?: boolean;
  cardGradient: string;
  borderHex: string;
  accentHex: string;
  blockHex: string;
  asset3d: string;
}

export interface Campus {
  id: string;
  name: string;
  city: string;
  country: string;
  tracks: CurriculumTrack[];
  sectionsByGrade: Record<string, string[]>;
}

export interface ExamWindow {
  id: string;
  campusId: string;
  grade: string;
  subjectCode: SubjectCode;
  title: string;
  examDate: string; // ISO string
  isActive: boolean;
  lastSyncedLabel: string;
}

export interface SniperCard {
  formulaOrDefinition: string;
  siUnits: string;
  commonTrap: string;
  commandWordHint: string;
}

export interface ConceptExplanation {
  overview: string;
  keyPoints: string[];
  workedExample: {
    problem: string;
    steps: string[];
    finalAnswer: string;
  };
  memoryHook: string;
}

export interface PastPaperFrequency {
  rating: "Very High" | "High" | "Medium";
  pct: number;
  pattern: string;
}

export interface BookChapterMap {
  title: string;
  pages: string;
  exercises?: string[];
  objectiveIds: string[];
}

export interface BookFreeResource {
  label: string;
  url: string;
}

export interface BookCatalogEntry {
  id: string;
  subjectCode: SubjectCode;
  title: string;
  authorOrPublisher: string;
  edition: string;
  syllabusCode: string;
  officialSyllabusUrl: string;
  coverBg: string;
  coverAccent: string;
  spineColor: string;
  badgeCode: string;
  rtl?: boolean;
  notes?: string;
  freeResources?: BookFreeResource[];
  chapters: BookChapterMap[];
}

export interface ExamPredictionItem {
  id: string;
  subjectCode: SubjectCode;
  objectiveId: string;
  title: string;
  likelihood: "Very High" | "High" | "Medium";
  probabilityPct: number;
  pastPaperPattern: string;
  marks: number;
  commandWord: QuestionVariant["commandWord"];
  predictedPromptMd: string;
  examinerStrategy: string;
  bookPages: string;
  rtl?: boolean;
}

export interface RubricCriterion {
  code: string; // e.g. "M1", "A1", "B1"
  type: "M" | "A" | "B";
  description: string;
  expectedKeywords: string[];
  /** Each named keyword is required, but any of its explicitly listed synonyms is equivalent. */
  keywordAlternatives?: Record<string, string[]>;
  requiredUnit?: string;
  numericTarget?: number;
  tolerance?: number;
  errorIfMissed: ErrorTag;
}

export type CommandWord =
  | "CALCULATE"
  | "EXPLAIN"
  | "STATE"
  | "DESCRIBE"
  | "SHOW"
  | "WRITE"
  | "COMPLETE"
  | "REWRITE"
  | "DISCUSS"
  | "TRANSLATE"
  | "ANALYSE"
  | "SELECT"
  | "COMPARE"
  | "EVALUATE"
  | "IDENTIFY"
  | "SUGGEST"
  | "JUSTIFY"
  | "DEDUCE"
  | "DRAW"
  | "SOLVE";

export interface QuestionVariant {
  id: string;
  objectiveId: string;
  difficulty: "core" | "extended" | "challenge";
  marks: number;
  commandWord: CommandWord;
  promptMd: string;
  diagramSvg?: string;
  scalpelHint: string;
  rubric: RubricCriterion[];
  modelAnswer: string;
}

export interface StudyObjective {
  id: string;
  subjectCode: SubjectCode;
  examWindowId: string;
  syllabusCode: string;
  unitName: string;
  title: string;
  mastery: MasteryState;
  lastScore?: { awarded: number; total: number };
  bookRef?: string;
  pages?: string;
  exercises?: string[];
  rtl?: boolean;
  explanation?: ConceptExplanation;
  pastPaperFrequency?: PastPaperFrequency;
  sniperCard: SniperCard;
  rubricKeywords: string[];
  variants: QuestionVariant[];
}

export interface RubricTick {
  code: string;
  awarded: boolean;
  reason: string;
}

export interface AutopsyResult {
  marksAwarded: number;
  maxMarks: number;
  verdict: "Exam-Ready" | "Almost Exam-Ready" | "Needs Redo";
  rubricTicks: RubricTick[];
  primaryErrorTag: ErrorTag | null;
  fixRule: string;
  commandWordAlert: string | null;
  missingUnitsAlert: string | null;
  loggedToLedger: boolean;
  nextReviewIso: string;
}

export interface FeynmanDiffSegment {
  text: string;
  status: "green" | "amber" | "red";
  note?: string;
}

export interface FeynmanDiffResult {
  coveragePercent: number;
  nailedConcepts: string[];
  missingKeywords: string[];
  misconceptions: string[];
  segments: FeynmanDiffSegment[];
  verdict: string;
}

export interface FsrsCardState {
  objectiveId: string;
  dueAt: string; // ISO string
  stability: number;
  difficulty: number;
  elapsedDays: number;
  scheduledDays: number;
  reps: number;
  lapses: number;
  state: 0 | 1 | 2 | 3; // ts-fsrs State: New=0, Learning=1, Review=2, Relearning=3
  lastReviewAt?: string;
  isLeech: boolean;
  clampedByExamDate: boolean;
}

export interface MistakeEntry {
  id: string;
  objectiveId: string;
  subjectCode: SubjectCode;
  objectiveTitle: string;
  errorTag: ErrorTag;
  whatWentWrong: string;
  fixRule: string;
  lapses: number;
  nextRedoAt: string;
  resolvedCount: number;
  status: "active" | "quarantined" | "resolved";
}

export interface ScheduleBlock {
  id: string;
  dayIso: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  durationMin: number;
  title: string;
  subtitle: string;
  kind: "drill" | "reset" | "autopsy";
  subjectCode?: SubjectCode;
  objectiveId?: string;
}

export interface SyncScopeSubmission {
  id: string;
  campusId: string;
  grade: string;
  subjectCode: SubjectCode;
  submittedBy: string;
  rawScopeText: string;
  parsedObjectives: StudyObjective[];
  createdAt: string;
  status: "draft" | "published";
}

export interface StudentProfile {
  name: string;
  campusId: string;
  grade: string;
  track: CurriculumTrack;
  section: string;
  activeSubjects: SubjectCode[];
  isUnder18: boolean;
  guardianEmail?: string;
  guardianConsentGiven: boolean;
  onboarded: boolean;
  targetGrade?: "A*" | "A" | "B";
  dailyMinutesGoal?: number;
}
