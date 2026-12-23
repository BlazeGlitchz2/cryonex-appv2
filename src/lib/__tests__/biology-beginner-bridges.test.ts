import { describe, expect, it } from "vitest";
import { BASICS } from "@/lib/data/g9-british-sem1/basics";
import { getBookWalkthrough } from "@/lib/data/g9-british-sem1/book-walkthroughs";

const chapters = [
  { id: "bio-ch4-molecules", range: [68, 77], cards: ["A slice of bread is not one molecule", "Same ingredients, different information"], recall: /original food/ },
  { id: "bio-ch5-enzymes", range: [83, 91], cards: ["Follow one enzyme through two reactions", "A fair comparison needs the same finish line"], recall: /fastest value tested/ },
  { id: "bio-ch6-plant", range: [98, 116], cards: ["Follow a carbon atom into a leaf", "A stoma is a doorway, not the whole journey"], recall: /respiration continues/ },
  { id: "bio-ch7-human", range: [127, 142], cards: ["Food and digestive juices take different routes", "The gut is a tunnel with a wall"], recall: /crossing the lining/i },
];

describe.each(chapters)("$id beginner teaching sequence", ({ id, range, cards, recall }) => {
  it("serves two distinct worked examples and revealable recall answers on assigned printed pages", () => {
    const chapter = BASICS[id];
    for (const title of cards) {
      const exact = chapter.filter(([heading]) => heading === title);
      expect(exact).toHaveLength(1);
      const [, concept, example, question, answer, page] = exact[0];
      expect(concept).not.toEqual(example);
      expect(example.length).toBeGreaterThan(40);
      expect(question).toMatch(/\?/);
      expect(answer).not.toBe(question);
      expect(page).toBeGreaterThanOrEqual(range[0]);
      expect(page).toBeLessThanOrEqual(range[1]);
    }
  });

  it("has an explicit question and corrective feedback at each step of the chapter guide", () => {
    const guide = getBookWalkthrough(id)?.zeroToMastery;
    expect(guide?.stepByStep).toHaveLength(3);
    for (const step of guide!.stepByStep) {
      expect(step.checkYourself).toMatch(/\?.+\S/);
    }
    expect(guide!.stepByStep.map(s => s.checkYourself).join(" ")).toMatch(recall);
  });
});
