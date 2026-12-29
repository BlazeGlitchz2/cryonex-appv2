export interface BioExamPattern {
  title: string;
  frequency: "Very High (90%+)" | "High (75%+)" | "Core Guaranteed";
  marks: string;
  howToSpot: string;
  examinerTrap: string;
}

export interface BioMcqOption {
  letter: "A" | "B" | "C" | "D";
  text: string;
  /** Optional columns for authentic Cambridge 4-row comparison table MCQs */
  cols?: string[];
}

export interface BioMcqQuestion {
  number: number;
  paperCode: string;
  sourceLabel: string;
  prompt: string;
  image?: string;
  imageAlt?: string;
  /** Optional table headers when options render as a Cambridge A–D comparison table */
  tableHeaders?: string[];
  options: [BioMcqOption, BioMcqOption, BioMcqOption, BioMcqOption];
  correct: "A" | "B" | "C" | "D";
  explanation: string;
  deep: {
    inPlainEnglish: string;
    conceptFromZero: string;
    steps: string[];
    whyRightAndWrong: string;
  };
}

export interface BioStructuredPart {
  label: string;
  marks: number;
  commandWord: string;
  prompt: string;
  markScheme: string[];
  finalAnswer: string;
  deep: {
    inPlainEnglish: string;
    conceptFromZero: string;
    steps: string[];
    watchOut: string;
  };
}

export interface BioStructuredQuestion {
  number: number;
  paperCode: string;
  title: string;
  stem: string;
  image?: string;
  imageAlt?: string;
  dataTable?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  totalMarks: number;
  parts: BioStructuredPart[];
}

export interface BioChapterWorksheet {
  chapterNumber: number;
  objectiveId: string;
  title: string;
  studyListPages: string;
  syllabusCodes: string;
  sourceSummary: string;
  recommendedMinutes: number;
  examPatterns: BioExamPattern[];
  quickRules: string[];
  mcqs: BioMcqQuestion[];
  structured: BioStructuredQuestion[];
}
