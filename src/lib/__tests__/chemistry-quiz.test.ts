import { describe, expect, it } from "vitest";
import { CHEMISTRY_REPORT } from "@/lib/data/g9-british-sem1/chemistry-report";
import { CHEMISTRY_QUIZ, gradeQuiz, quizOptions, readQuizAttempt } from "@/lib/data/g9-british-sem1/chemistry-quiz";

describe("Chemistry report question bank", () => {
  it("covers every report topic with 20 unique, scored questions", () => {
    expect(Object.keys(CHEMISTRY_QUIZ).sort()).toEqual(CHEMISTRY_REPORT.map(section => section.id).sort());
    const prompts = new Set<string>();
    for (const bank of Object.values(CHEMISTRY_QUIZ)) {
      expect(bank).toHaveLength(20);
      const correctPositions = [];
      for (const question of bank) {
        expect(question.every(field => field.trim().length > 0)).toBe(true);
        prompts.add(question[0]);
        const ordered = quizOptions(question);
        expect(new Set(ordered).size).toBe(3);
        expect(ordered).toContain(question[1]);
        expect(quizOptions(question)).toEqual(ordered);
        correctPositions.push(ordered.indexOf(question[1]));
      }
      expect(new Set(correctPositions).size).toBe(3);
    }
    expect(prompts.size).toBe(160);
  });

  it("keeps fully scored and partially answered attempts distinct", () => {
    const { particles } = CHEMISTRY_QUIZ;
    const selections = particles.map((q, i) => q[i === 1 || i === 9 ? 2 : 1]);
    const attempt = readQuizAttempt(JSON.stringify({ answers: selections, finished: true }), particles);
    expect(attempt.finished).toBe(true);
    expect(gradeQuiz(attempt, particles)).toEqual({ score: 18, missed: [1, 9] });
    const partial = readQuizAttempt(JSON.stringify({ answers: selections.slice(0, 2), finished: true }), particles);
    expect(partial.finished).toBe(false);
    expect(gradeQuiz(partial, particles)).toEqual({ score: 1, missed: [1] });
  });

  it("ignores corrupt, unknown and excessive saved answers", () => {
    const { energy } = CHEMISTRY_QUIZ;
    for (const saved of [null, "{invalid", '{"answers":["not in bank"],"finished":true}',
      JSON.stringify({ answers: [...energy.map(q => q[1]), energy[0][1]], finished: true })]) {
      expect(readQuizAttempt(saved, energy)).toEqual({ answers: [], finished: false });
    }
  });
});
