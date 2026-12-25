import { describe, expect, it } from "vitest";
import { SEED_OBJECTIVES } from "@/lib/data/seed-objectives.server";
import { LESSON_ENHANCEMENTS } from "@/lib/data/g9-british-sem1/lesson-enhancements";
import { G9_SYLLABUS, syllabusWeightingSummary } from "@/lib/data/g9-british-sem1/syllabus-catalog";
import { G9_EXAM_PREDICTIONS } from "@/lib/data/g9-british-sem1/exam-predictions";
import { PHYSICS_PATHS } from "@/lib/data/g9-british-sem1/physics-path";
import { physicsWorksheets } from "@/lib/data/g9-british-sem1/physics-worksheets";
import { scenes, sceneScope } from "@/lib/data/g9-british-sem1/physics-scenes";
import { gradeAttemptLocally } from "@/lib/grader/local-autopsy";

const physics = SEED_OBJECTIVES.filter((o) => o.subjectCode === "physics_0625");

describe("Cambridge reference integrity", () => {
  it("keeps paper alternatives out of the total for both science routes", () => {
    const four = G9_SYLLABUS.filter((e) => ["0653", "0610", "0620", "0625"].includes(e.syllabusCode));
    expect(four).toHaveLength(4);
    for (const entry of four) {
      expect(syllabusWeightingSummary(entry)).toBe("3 papers · 160 raw marks");
      for (const path of [[1, 3, 5], [1, 3, 6], [2, 4, 5], [2, 4, 6]]) {
        const papers = path.map(n => entry.papers[n-1]);
        expect(papers.map(p => p.weighting)).toEqual(["30%", "50%", "20%"]);
        expect(papers.map(p => p.marks)).toEqual([40, 80, 40]);
        expect(papers.map(p => p.durationMin)).toEqual([45, 75, path[2] === 5 ? 75 : 60]);
      }
    }
  });
  it("distinguishes school-only entries, Business transition and year windows", () => {
    for (const entry of G9_SYLLABUS) {
      if (entry.syllabusCode === "School") {
        expect(entry.localPath).toBeNull();
        expect(entry.papers).toEqual([]);
      } else {
        expect(entry.governs).toMatch(/^Exams 20\d{2}/);
        expect(entry.localPath).toMatch(/\.pdf$/);
        if(entry.syllabusCode === "0450") {
          expect(entry.localPath).toContain("697146-2026-syllabus.pdf");
          expect(entry.routeGuide).toContain("0264");
        }
      }
    }
  });
  it("accounts for every illustration and checks all quick-answer keys", () => {
    expect(Object.keys(scenes)).toHaveLength(27);
    expect(Object.keys(sceneScope).sort()).toEqual(Object.keys(scenes).sort());
    for (const text of Object.values(sceneScope)) expect(text).toMatch(/Core|Supplement/);
    const expected = [[1,2],[2,2],[1,1],[1,1],[1,2]];
    const guided = [[1,0,2,1,1],[2,0,1],[0,1,2,0],[1,0,2,1],[0,2,1]];
    expect(physics).toHaveLength(5);
    physics.forEach(({ id }, i) => {
      const {quickCheck, secondCheck} = LESSON_ENHANCEMENTS[id];
      expect([quickCheck.correctIndex, secondCheck.correctIndex], id).toEqual(expected[i]);
      for (const item of [quickCheck, secondCheck]) expect(new Set(item.options).size).toBe(4);
      const actual = PHYSICS_PATHS[id].parts.map(part => {
        expect(part.choices.filter(c => c.correct)).toHaveLength(1);
        return part.choices.findIndex(c => c.correct);
      });
      expect(actual, id).toEqual(guided[i]);
    });
    // 300 N cm is exactly 3 N m. It cannot be a distractor.
    expect(LESSON_ENHANCEMENTS["phys-ch4-moments"].quickCheck.options.join(" ")).not.toContain("300");
  });
  it("covers each Physics question with solvable steps and distinct extra questions", () => {
    const variants = physics.flatMap(o => o.variants);
    expect(Object.keys(physicsWorksheets).sort()).toEqual(variants.map(v => v.id).sort());
    for (const variant of variants) {
      const { steps } = physicsWorksheets[variant.id];
      expect(steps.length).toBeGreaterThan(1);
      for (const step of steps) {
        if ("options" in step) {
          expect(step.options.filter(option => option === step.answer)).toHaveLength(1);
        } else {
          expect(step.unit).toBeTruthy();
          expect(step.answer).toBeGreaterThan(0);
        }
      }
      if (variant.commandWord === "CALCULATE") {
        const target = variant.rubric.find(criterion => criterion.numericTarget !== undefined);
        expect(steps.at(-1)?.answer, variant.id).toBe(target?.numericTarget);
      }
    }
    const extra = G9_EXAM_PREDICTIONS.filter(p => p.subjectCode === "physics_0625");
    expect(new Set(extra.map(p => p.id)).size).toBe(extra.length);
  });
  it("matches the five worked results and the sign of the change in GPE", () => {
    const results = physics.map(o => o.explanation?.workedExample?.finalAnswer);
    expect(results[0]).toContain(String(24 * 0.50 / 0.80));
    expect(results[1]).toContain((20 / (17 - 12)).toFixed(1));
    expect(results[2]).toContain(Math.sqrt(2 * 9.8 * 5).toFixed(1));
    expect(results[3]).toMatch(/geothermal and nuclear/i);
    expect(results[4]?.replaceAll(",", "")).toContain((400 * 9.8 * 12 / 15).toFixed(0));
    expect(scenes.drop.join(" ")).toContain("ΔEp = −98 J");
    expect(G9_EXAM_PREDICTIONS.filter(p => p.subjectCode === "physics_0625")).toHaveLength(7);
  });
  it("accepts equivalent terminology but not missing principles or wrong units", () => {
    const equilibrium = physics[0].variants[1];
    for (const answer of ["Zero net force. Zero net moment.", "Forces cancel. Moments balance."]) {
      expect(gradeAttemptLocally({...equilibrium, attemptText:answer}).marksAwarded).toBe(2);
    }
    expect(gradeAttemptLocally({...equilibrium, attemptText:"Forces balance."}).marksAwarded).toBe(1);
    expect(gradeAttemptLocally({...equilibrium, attemptText:"A nonzero force and moment."}).marksAwarded).toBe(0);
    const kinetic = physics[2].variants[0];
    const bad = gradeAttemptLocally({...kinetic, attemptText: kinetic.modelAnswer.replace("1920 J", "1920 W")});
    expect(bad.marksAwarded).toBeLessThan(kinetic.marks);
    expect(bad.primaryErrorTag).toBe("Unit Error");
  });
  it("accepts each model response against its local practice rubric", () => {
    const errors = [];
    for (const objective of physics) for (const variant of objective.variants) {
      const result = gradeAttemptLocally({...variant, attemptText: variant.modelAnswer});
      if (result.marksAwarded === null || result.marksAwarded < result.maxMarks) errors.push([variant.id, result.rubricTicks.filter(t => !t.awarded).map(t => t.reason)]);
    }
    expect(errors).toEqual([]);
  });
});
