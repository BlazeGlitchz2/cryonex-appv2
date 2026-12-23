import { describe, expect, it } from "vitest";
import { getChemistryLesson } from "@/lib/data/g9-british-sem1/chemistry-guided";

const topics = [
  ["chem-ch3-bonding", 49, 71],
  ["chem-ch4-formulae", 75, 97],
  ["chem-ch5-calc", 101, 123],
] as const;

describe("guided school Chemistry 0620", () => {
  for (const [id, first, last] of topics) {
    it(`${id} has scaffolded and independently checked steps in exam scope`, () => {
      const lesson = getChemistryLesson(id);
      expect(lesson?.steps.length ?? 0).toBeGreaterThanOrEqual(4);
      expect(new Set(lesson!.steps.map((step) => step.id)).size).toBe(lesson!.steps.length);
      for (const step of lesson!.steps) {
        expect(step.explanation.length, step.id).toBeGreaterThan(0);
        expect(step.worked.steps.length, step.id).toBeGreaterThan(1);
        expect(step.check.prompt, step.id).not.toBe(step.worked.prompt);
        expect(step.check.choices.length, step.id).toBeGreaterThanOrEqual(3);
        expect(new Set(step.check.choices).size, step.id).toBe(step.check.choices.length);
        expect(step.check.feedback.length, step.id).toBe(step.check.choices.length);
        expect(step.check.correct, step.id).toBeGreaterThanOrEqual(0);
        expect(step.check.correct, step.id).toBeLessThan(step.check.choices.length);
        const printedPageNumbers = step.pages.match(/\d+/g)?.map(Number) ?? [];
        expect(printedPageNumbers.length, step.id).toBeGreaterThan(0);
        for (const page of printedPageNumbers) {
          expect(page, step.id).toBeGreaterThanOrEqual(first);
          expect(page, step.id).toBeLessThanOrEqual(last);
        }
      }
    });
  }

  it("does not route Physics or Combined Science to the standalone Chemistry reader", () => {
    expect(getChemistryLesson("phys-ch4-turning")).toBeUndefined();
    expect(getChemistryLesson("toString")).toBeUndefined();
    expect(getChemistryLesson("combined-chem-stoich-electro")).toBeUndefined();
  });
});
