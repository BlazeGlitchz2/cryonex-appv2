import { describe, expect, it } from "vitest";
import { G9_BOOKS_CATALOG } from "@/lib/data/g9-british-sem1/books-catalog";
import { physicsSheets } from "@/lib/data/physics-workshop";
import { chapterOpenings } from "@/components/books/physics-reader-data";

describe("Physics reader entry points", () => {
  const book = G9_BOOKS_CATALOG.find(b => b.id === "physics-david-sang-3e")!;
  it("has exactly one introduction for each chapter in the actual reading order", () => {
    const ordered = book.chapters.flatMap(c => c.objectiveIds);
    expect(Object.keys(chapterOpenings)).toEqual(ordered);
    expect(ordered.map(id=>chapterOpenings[id].number)).toEqual([4,5,6,7,8]);
    for (const o of Object.values(chapterOpenings)) {
      expect(o.question.endsWith("?")).toBe(true);
      expect(o.figure.length).toBeGreaterThan(35);
    }
  });
  it("routes only to real, related worksheets and leaves spring practice in the coursebook", () => {
    const byNumber = new Map(physicsSheets.map(s=>[s.number,s.title]));
    const titles = Object.values(chapterOpenings).map(c => c.sheet && byNumber.get(c.sheet));
    expect(titles[0]).toMatch(/moments/i);
    expect(titles[1]).toBeUndefined();
    expect(titles[2]).toMatch(/mechanical energy/i);
    expect(titles[3]).toMatch(/resources/i);
    expect(titles[4]).toMatch(/power/i);
    const prompts = Object.values(chapterOpenings).map(c => c.sheet && c.card && physicsSheets.find(s=>s.number===c.sheet)?.questions[c.card-1].skill);
    expect(prompts[0]).toMatch(/push.*twist/);
    expect(prompts[2]).toMatch(/Falling ball/);
    expect(prompts[3]).toMatch(/finite fuel/);
    expect(prompts[4]).toMatch(/lift/);
  });
});
