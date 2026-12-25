import rawData from "./chapter-worksheets.json";

export interface ChapterMcq {
  number: number;
  paperCode: string;
  sourceLabel: string;
  prompt: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  tableHeaders?: string[];
  options: Array<{ letter: "A" | "B" | "C" | "D"; text: string; cols?: string[] }>;
  correct: "A" | "B" | "C" | "D";
  explanation: string;
}

export interface ChapterStructuredPart {
  label: string;
  prompt: string;
  marks: number;
  answerLinePrefix?: string;
  answerLineUnit?: string;
  extraLines?: number;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  hint: string;
  markScheme: string[];
  finalAnswer: string;
}

export interface ChapterStructuredQuestion {
  number: number;
  paperCode: string;
  sourceLabel: string;
  stem: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  dataTable?: { headers: string[]; rows: string[][] };
  parts: ChapterStructuredPart[];
  totalMarks: number;
}

export interface ChapterWorksheet {
  chapterNumber: number;
  objectiveId: string;
  slug: string;
  pdfFilename: string;
  title: string;
  studyListPages: string;
  syllabusCodes: string;
  exclusionNote?: string;
  cramMinutes: number;
  sourceSummary: string;
  formulaStrip: string[];
  mcqs: ChapterMcq[];
  structured: ChapterStructuredQuestion[];
}

export const CHAPTER_WORKSHEETS = rawData as ChapterWorksheet[];

export function getChapterWorksheetByObjective(objectiveId: string): ChapterWorksheet | undefined {
  return CHAPTER_WORKSHEETS.find((w) => w.objectiveId === objectiveId);
}

export function getChapterWorksheet(chapterNumber: number): ChapterWorksheet | undefined {
  return CHAPTER_WORKSHEETS.find((w) => w.chapterNumber === chapterNumber);
}

export function chapterWorksheetTotalMarks(ws: ChapterWorksheet): number {
  return ws.mcqs.length + ws.structured.reduce((sum, q) => sum + q.totalMarks, 0);
}
