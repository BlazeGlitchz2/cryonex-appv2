import type { BioChapterGuide } from "./biology-coursebook-types";
import { BIOLOGY_CH4_AND_CH5 } from "./biology-coursebook-ch45";
import { BIOLOGY_CH6_AND_CH7 } from "./biology-coursebook-ch67";

export type {
  BioChapterGuide,
  BioExamPrepCard,
  BioPracticalBox,
  BioQuickQuestion,
  BioReactionCard,
  BioSectionGuide,
  BioSwatchesCard,
  BioTable,
  BioWorkedExample,
} from "./biology-coursebook-types";

export const BIOLOGY_COURSEBOOK_GUIDES: Record<string, BioChapterGuide> = {
  ...BIOLOGY_CH4_AND_CH5,
  ...BIOLOGY_CH6_AND_CH7,
};

export const BIOLOGY_CHAPTER_ORDER = [
  "bio-ch4-molecules",
  "bio-ch5-enzymes",
  "bio-ch6-plant",
  "bio-ch7-human",
] as const;

export type BiologyChapterId = (typeof BIOLOGY_CHAPTER_ORDER)[number];

export function isBiologyChapterId(id: string): id is BiologyChapterId {
  return Object.hasOwn(BIOLOGY_COURSEBOOK_GUIDES, id);
}
