import { describe, expect, it } from "vitest";
import { hasLessonDiagram } from "@/components/study/LessonDiagram";
import { getBookWalkthrough } from "@/lib/data/g9-british-sem1/book-walkthroughs";

describe("Biology coursebook walkthroughs", () => {
  it.each([
    ["bio-ch4-molecules", "green, yellow, orange or brick-red"],
    ["bio-ch5-enzymes", "successful collisions happen more often"],
    ["bio-ch6-plant", "A flat line alone does not tell you"],
    ["bio-ch7-human", "the fat molecules have not been chemically digested"],
  ])("%s has a short, diagram-backed sequence and names its key distinction", (id, keyPoint) => {
    const notes = getBookWalkthrough(id);
    expect(notes?.bookTitle).toContain("Jones & Jones, 4th ed.");
    const guide = notes?.zeroToMastery;
    expect(guide?.stepByStep).toHaveLength(3);
    expect(guide?.howToSolveSteps).toHaveLength(3);
    expect(JSON.stringify(guide?.stepByStep)).toContain(keyPoint);
    expect(hasLessonDiagram(id)).toBe(true);
  });
});
