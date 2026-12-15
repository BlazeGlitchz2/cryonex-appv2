import {
  SCIENCE_WALKTHROUGHS,
  type BookSectionExample,
  type BookSectionNote,
  type BookWalkthrough,
  type FormulaDecoderItem,
  type MemorizeVerse,
  type StepByStepLesson,
  type ZeroToMasteryGuide,
} from "./book-walkthroughs-sciences";
import { CORE_WALKTHROUGHS } from "./book-walkthroughs-core";
import { LANGUAGE_WALKTHROUGHS } from "./book-walkthroughs-languages";

export type {
  BookSectionExample,
  BookSectionNote,
  BookWalkthrough,
  FormulaDecoderItem,
  MemorizeVerse,
  StepByStepLesson,
  ZeroToMasteryGuide,
};

export const BOOK_WALKTHROUGHS: Record<string, BookWalkthrough> = {
  ...SCIENCE_WALKTHROUGHS,
  ...CORE_WALKTHROUGHS,
  ...LANGUAGE_WALKTHROUGHS,
};

export function getBookWalkthrough(objectiveId: string): BookWalkthrough | null {
  return BOOK_WALKTHROUGHS[objectiveId] ?? null;
}
