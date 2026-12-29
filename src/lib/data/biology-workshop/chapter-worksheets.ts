import type { BioChapterWorksheet } from "./types";
import { CH4_AND_CH5_WORKSHEETS } from "./ch4-ch5-worksheets";
import { CH6_AND_CH7_WORKSHEETS } from "./ch6-ch7-worksheets";

export type {
  BioChapterWorksheet,
  BioExamPattern,
  BioMcqOption,
  BioMcqQuestion,
  BioStructuredPart,
  BioStructuredQuestion,
} from "./types";

export const BIOLOGY_CHAPTER_WORKSHEETS: BioChapterWorksheet[] = [
  ...CH4_AND_CH5_WORKSHEETS,
  ...CH6_AND_CH7_WORKSHEETS,
];

export function getBiologyChapterWorksheet(chapterNumber: number): BioChapterWorksheet | undefined {
  return BIOLOGY_CHAPTER_WORKSHEETS.find((w) => w.chapterNumber === chapterNumber);
}

export function biologyWorksheetTotalMarks(ws: BioChapterWorksheet): number {
  return ws.mcqs.length + ws.structured.reduce((sum, q) => sum + q.totalMarks, 0);
}

/**
 * Approved server-side Fish Audio narration passage for Biology worksheet items.
 * Matches lessonId format `bio-ws-<chapter>-mcq-<num>` or `bio-ws-<chapter>-s-<num>`.
 */
export function biologyWorksheetPassage(lessonId: string, step = 0): string {
  const mcqMatch = /^bio-ws-(\d+)-mcq-(\d+)$/.exec(lessonId);
  if (mcqMatch) {
    const ws = getBiologyChapterWorksheet(Number(mcqMatch[1]));
    const q = ws?.mcqs.find((m) => m.number === Number(mcqMatch[2]));
    if (!q) return "";
    if (step === 0) {
      return `Chapter ${ws!.chapterNumber} Question ${q.number}. ${q.prompt} ${q.options.map((o) => `${o.letter}: ${o.text}.`).join(" ")}`;
    }
    if (step === 1) {
      return `Worked solution for Question ${q.number}. The correct answer is ${q.correct}. ${q.deep.inPlainEnglish} ${q.deep.conceptFromZero} ${q.deep.whyRightAndWrong}`;
    }
    return "";
  }
  const sMatch = /^bio-ws-(\d+)-s-(\d+)$/.exec(lessonId);
  if (sMatch) {
    const ws = getBiologyChapterWorksheet(Number(sMatch[1]));
    const sq = ws?.structured.find((s) => s.number === Number(sMatch[2]));
    if (!sq) return "";
    if (step === 0) {
      return `Chapter ${ws!.chapterNumber} Structured Question ${sq.number}: ${sq.title}. ${sq.stem}`;
    }
    const part = sq.parts[step - 1];
    if (!part) return "";
    return `Part ${part.label}, worth ${part.marks} marks. ${part.prompt} ${part.deep.inPlainEnglish} ${part.deep.conceptFromZero} Model answer: ${part.finalAnswer}`;
  }
  return "";
}
