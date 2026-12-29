export interface BioSwatchesCard {
  title: string;
  subtitle?: string;
  items: Array<{
    label: string;
    reagent: string;
    condition: string;
    fromColorName: string;
    fromHex: string;
    toColorName: string;
    toHex: string;
    note: string;
  }>;
}

export interface BioReactionCard {
  title: string;
  words: string;
  latex?: string;
  decoder: string[];
  whyItMatters: string;
  tinyExample?: string;
}

export interface BioWorkedExample {
  number: string;
  title: string;
  problem: string;
  steps: Array<{ heading: string; body: string }>;
  answer: string;
}

export interface BioPracticalBox {
  number: string;
  title: string;
  youWillNeed: string[];
  imageSrc?: string;
  imageFigure?: string;
  imageCaption?: string;
  steps: string[];
  safetyNote?: string;
  paper6Tip: string;
}

export interface BioTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface BioQuickQuestion {
  q: string;
  a: string;
}

export interface BioSectionGuide {
  section: string;
  title: string;
  /** Concise natural spoken narration script for Fish Audio (Adam & Sarah), strictly <= 64 chunks */
  audioScript: string;
  easyHook: string;
  analogy?: string;
  markSchemeTraps?: Array<{ wrong: string; right: string; why: string }>;
  /** Plain-English 3–4 step causal chain so a beginner sees the whole mechanism in one glance */
  stepChain?: {
    title: string;
    steps: Array<{ label: string; detail: string }>;
  };
  /** Optional colour-swatch reagent visual strip (e.g., 5 Food Tests or Hydrogencarbonate Indicator) */
  swatchCard?: BioSwatchesCard;
  /** Optional reaction/equation decoder cards (KaTeX + plain English breakdown) */
  reactionCards?: BioReactionCard[];
  /** Optional Cambridge crimson subheadings keyed by 0-based paragraph index in `explain` */
  subheadings?: Record<number, string>;
  explain: string[];
  comparisonTable?: BioTable;
  keyWords: Array<{ term: string; meaning: string }>;
  workedExample?: BioWorkedExample;
  practicalBox?: BioPracticalBox;
  quickQuestions?: BioQuickQuestion[];
  examTip: string;
}

export interface BioExamPrepCard {
  tag: string;
  pattern: string;
  steps: string[];
  modelPhrase: string;
  watchOut: string;
  warmUp: { q: string; a: string };
}

export interface BioChapterGuide {
  id: string;
  chapterNumber: number;
  title: string;
  pages: string;
  syllabusCode: string;
  studyMinutes: number;
  /** Concise chapter overview script for Fish Audio when step === 0 */
  chapterAudioScript: string;
  coreObjectives: string[];
  extendedObjectives: string[];
  gettingStarted: {
    hookTitle: string;
    story: string;
    takeaway: string;
  };
  sections: BioSectionGuide[];
  examPrep: BioExamPrepCard[];
  summaryRows: Array<{ text: string; extended?: boolean }>;
}
