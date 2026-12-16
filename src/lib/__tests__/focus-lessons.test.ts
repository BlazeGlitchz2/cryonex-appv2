import { describe, expect, it } from "vitest";
import { FIRST_STEPS } from "../data/g9-british-sem1/first-steps";
import { FOCUS_LESSONS } from "../data/g9-british-sem1/focus-lessons";
import { getLessonEnhancement } from "../data/g9-british-sem1/lesson-enhancements";

describe("science and mathematics quick starts", () => {
  const scienceOrMath = /^(phys|bio|chem|comb|math)-/;
  const stemIds = Object.keys(FIRST_STEPS).filter((id) => scienceOrMath.test(id)).sort();

  it("covers every scoped STEM starting point without leaking into language lessons", () => {
    expect(stemIds).toHaveLength(19);
    expect(Object.keys(FOCUS_LESSONS).sort()).toEqual(stemIds);
  });

  it("states the quantities in transfer problems when the worked example is hidden", () => {
    expect(FIRST_STEPS["phys-ch4-moments"].prompt).toMatch(/12 N.*0\.50 m/);
    expect(FIRST_STEPS["phys-ch5-matter"].prompt).toMatch(/10 cm.*13 cm.*4 N.*8 N/);
    expect(FIRST_STEPS["phys-ch6-energy"].prompt).toMatch(/60 J.*42 J/);
    expect(FIRST_STEPS["phys-ch8-workpower"].prompt).toMatch(/450 N.*4 m.*10 s/);
    expect(FIRST_STEPS["chem-ch5-calc"].prompt).toMatch(/27 g.*18 g\/mol/);
    expect(FIRST_STEPS["comb-p2-work"].prompt).toMatch(/24 N.*5 m.*6 s/);
    expect(FIRST_STEPS["math-ch3-circles"].prompt).toMatch(/36 cm.*180°/);
  });

  it("pairs each worked example and worked answer with distinct hint and active recall", () => {
    for (const id of stemIds) {
      const focus = FOCUS_LESSONS[id];
      const first = FIRST_STEPS[id];
      expect(first.example.trim().length).toBeGreaterThan(20);
      expect(first.compare.trim().length).toBeGreaterThan(20);
      expect(focus.watch.trim().length).toBeGreaterThan(20);
      expect(focus.recall).not.toBe(first.prompt);
      expect(focus.hint).not.toBe(first.compare);
      expect(focus.cue.trim().length).toBeGreaterThan(20);
      expect(getLessonEnhancement(id)?.quickCheck).toBeDefined();
    }
  });
});
