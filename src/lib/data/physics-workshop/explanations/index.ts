import { CH4_EXPLANATIONS } from "./ch4";
import { CH5_EXPLANATIONS } from "./ch5";
import { CH6_EXPLANATIONS } from "./ch6";
import { CH7_EXPLANATIONS } from "./ch7";
import { CH8_EXPLANATIONS } from "./ch8";
import type {
  ChapterDeepExplanations,
  McqDeepExplanation,
  StructuredPartDeepExplanation,
} from "./types";

export type {
  ChapterDeepExplanations,
  McqDeepExplanation,
  StructuredPartDeepExplanation,
};

export const CHAPTER_DEEP_EXPLANATIONS: Record<number, ChapterDeepExplanations> = {
  4: CH4_EXPLANATIONS,
  5: CH5_EXPLANATIONS,
  6: CH6_EXPLANATIONS,
  7: CH7_EXPLANATIONS,
  8: CH8_EXPLANATIONS,
};

export function structuredPartKey(questionNumber: number, partLabel: string): string {
  return `${questionNumber}:${partLabel}`;
}

export function getMcqDeepExplanation(
  chapterNumber: number,
  mcqNumber: number,
): McqDeepExplanation | undefined {
  return CHAPTER_DEEP_EXPLANATIONS[chapterNumber]?.mcqs[mcqNumber];
}

export function getStructuredPartDeepExplanation(
  chapterNumber: number,
  questionNumber: number,
  partLabel: string,
): StructuredPartDeepExplanation | undefined {
  return CHAPTER_DEEP_EXPLANATIONS[chapterNumber]?.structuredParts[
    structuredPartKey(questionNumber, partLabel)
  ];
}
