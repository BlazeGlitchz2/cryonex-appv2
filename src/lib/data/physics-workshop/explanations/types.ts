export interface McqDeepExplanation {
  /** Plain-English translation of what the question & diagram/table are really asking. */
  inPlainEnglish: string;
  /** The physics rule or idea explained from zero (assuming the student forgot everything). */
  conceptFromZero: string;
  /** Numbered step-by-step walkthrough with every unit conversion, number, and logic step. */
  steps: string[];
  /** Explicit breakdown of why the correct option wins and why the other options are wrong/traps. */
  whyRightAndWrong: string;
}

export interface StructuredPartDeepExplanation {
  /** Plain-English breakdown of the command word and what the examiner is actually looking for. */
  inPlainEnglish: string;
  /** The underlying physics idea explained from zero, including WHY it works. */
  conceptFromZero: string;
  /** Numbered step-by-step walkthrough showing every calculation, unit check, or mark-earning phrase. */
  steps: string[];
  /** The #1 exam trap or mistake students make on this exact part. */
  watchOut: string;
}

export interface ChapterDeepExplanations {
  chapterNumber: number;
  /** Keyed by MCQ number (e.g. 1..12). */
  mcqs: Record<number, McqDeepExplanation>;
  /** Keyed by `${structuredQuestion.number}:${part.label}` (e.g. "1:(a)", "2:(b)(i)"). */
  structuredParts: Record<string, StructuredPartDeepExplanation>;
}
