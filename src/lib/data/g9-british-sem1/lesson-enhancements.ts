import {
  SCIENCE_ENHANCEMENTS,
  type LessonEnhancement,
  type QuickCheckQuestion,
} from "./lesson-enhancements-sciences";
import { CORE_ENHANCEMENTS } from "./lesson-enhancements-core";
import { LANGUAGE_ENHANCEMENTS } from "./lesson-enhancements-languages";

export type { LessonEnhancement, QuickCheckQuestion };

export const LESSON_ENHANCEMENTS: Record<string, LessonEnhancement> = {
  ...SCIENCE_ENHANCEMENTS,
  ...CORE_ENHANCEMENTS,
  ...LANGUAGE_ENHANCEMENTS,
};

export function getLessonEnhancement(objectiveId: string): LessonEnhancement | null {
  return LESSON_ENHANCEMENTS[objectiveId] ?? null;
}
