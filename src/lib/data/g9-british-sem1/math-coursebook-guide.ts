import type { BioChapterGuide } from "./biology-coursebook-types";
import { MATH_CH3_GUIDES } from "./math-coursebook-ch3";
import { MATH_CH5_GUIDES } from "./math-coursebook-ch5";

export type MathChapterGuide = BioChapterGuide;

export const MATH_CHAPTER_ORDER = [
  "math-ch3-angles",
  "math-ch3-circles",
  "math-ch5-fractions",
  "math-ch5-stdform",
] as const;

export const MATH_COURSEBOOK_GUIDES: Record<string, MathChapterGuide> = {
  ...MATH_CH3_GUIDES,
  ...MATH_CH5_GUIDES,
};
