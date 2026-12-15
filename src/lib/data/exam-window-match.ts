import type { ExamWindow } from "@/lib/types/cryonex";

const normalizeGrade = (grade: string) => grade.replace(/^grade\s+/i, "").trim();

export function matchesSchoolClass(window: ExamWindow, campusId: string, grade: string) {
  return window.campusId === campusId && normalizeGrade(window.grade) === normalizeGrade(grade);
}
