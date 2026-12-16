import { describe, expect, it } from "vitest";
import { SEED_OBJECTIVES as publicLessons } from "@/lib/data/alhussan-seed";
import { SEED_OBJECTIVES as serverLessons } from "@/lib/data/seed-objectives.server";
import { CHALLENGE_CHECKS } from "@/lib/data/g9-british-sem1/challenge-checks";
import { GUIDED_LESSONS } from "@/lib/data/g9-british-sem1/guided-lessons";
import { getSyllabus } from "@/lib/data/g9-british-sem1/syllabus-catalog";
import { hasLessonDiagram } from "@/components/study/LessonDiagram";

const courses = ["physics_0625", "biology_0610", "chemistry_0620", "math_0580", "combined_0653", "english_0500"];
const lessons = publicLessons.filter(o => courses.includes(o.subjectCode));

describe("Grade 9 guided lessons", () => {
  it("covers the six courses and uses their 2026 exam documents", () => {
    expect(Object.keys(GUIDED_LESSONS).sort()).toEqual(lessons.map(o => o.id).sort());
    expect(lessons).toHaveLength(24);
    for (const code of courses) {
      const course = getSyllabus(code)!;
      const [start, end] = course.governs.match(/20\d\d/g)!.map(Number);
      expect(start).toBeLessThanOrEqual(2026);
      expect(end).toBeGreaterThanOrEqual(2026);
      expect(course.localPath).toMatch(/\.pdf$/);
    }
  });

  it("gives a distinct explanation for every wrong science and maths choice", () => {
    const ids = lessons.filter(o => o.subjectCode !== "english_0500").map(o => o.id);
    expect(Object.keys(CHALLENGE_CHECKS).sort()).toEqual(ids.sort());
    for (const id of ids) {
      const { options, correctIndex, mistakes } = CHALLENGE_CHECKS[id];
      expect(new Set(options).size).toBe(4);
      expect(new Set(Object.values(mistakes!)).size).toBe(3);
      options.forEach((_, i) => expect(Boolean(mistakes?.[i])).toBe(i !== correctIndex));
    }
  });

  it.each(lessons)("keeps $id in sync without exposing practice keys", lesson => {
    const guide = GUIDED_LESSONS[lesson.id];
    const original = serverLessons.find(o => o.id === lesson.id)!;
    expect(lesson.explanation).toEqual(original.explanation);
    expect(lesson.syllabusCode).toEqual(original.syllabusCode);
    for (const question of lesson.variants) {
      expect(question).not.toHaveProperty("modelAnswer");
      expect(question).not.toHaveProperty("rubric");
    }
    expect(hasLessonDiagram(lesson.id)).toBe(true);
    expect(guide.page).toBeGreaterThan(0);
    expect(guide.steps).toHaveLength(3);
    expect(guide.task).not.toBe(guide.problem);
    expect(guide.solution).not.toBe(guide.hint);
    expect(new Set(guide.checks).size).toBe(2);
  });
});
