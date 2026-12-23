import { describe, expect, it } from "vitest";
import { SEED_OBJECTIVES } from "@/lib/data/alhussan-seed";
import { BASICS } from "@/lib/data/g9-british-sem1/basics";
import { BOOK_WALKTHROUGHS } from "@/lib/data/g9-british-sem1/book-walkthroughs";

describe("Grade 9 beginner notes", () => {
  it("covers every study-list objective with worked examples and recall questions", () => {
    expect(Object.keys(BASICS).sort()).toEqual(SEED_OBJECTIVES.map(item => item.id).sort());
    for (const [id, ideas] of Object.entries(BASICS)) {
      expect(ideas.length, id).toBeGreaterThanOrEqual(3);
      expect(new Set(ideas.map(([title]) => title)).size, id).toBe(ideas.length);
      for (const [title, explanation, example, question, answer] of ideas) {
        for (const part of [title, explanation, example, question, answer]) {
          expect(part.trim(), id).not.toBe("");
          expect(part.split("**").length % 2, title).toBe(1);
        }
        expect(question, title).not.toBe(answer);
      }
    }
  });

  it("keeps coursebook references within the assigned printed pages", () => {
    const chapters = SEED_OBJECTIVES.filter(item => ["biology_0610", "chemistry_0620"].includes(item.subjectCode));
    expect(chapters).toHaveLength(7);
    for (const { id, pages } of chapters) {
      const [start, end] = pages!.match(/\d+/g)!.map(Number);
      const walkthrough = BOOK_WALKTHROUGHS[id];
      expect(walkthrough.chapterLabel).toContain(pages);
      const refs = BASICS[id].map(idea => idea[5]);
      for (const section of walkthrough.sections) {
        if (section.pages) refs.push(...section.pages.match(/\d+/g)!.map(Number));
      }
      for (const page of refs) {
        expect(page, id).toBeGreaterThanOrEqual(start);
        expect(page, id).toBeLessThanOrEqual(end);
      }
    }
  });
});

it("follows the five-verse school extract of دين الكريم in order", () => {
  const verses = BOOK_WALKTHROUGHS["ar-reading-salman"].memorizeVerses!;
  expect(verses.map(v => v.hemistich2.replace(/\p{M}/gu, "").split(" ").at(-1)))
    .toEqual(["حمدا", "سدا", "ثردا", "عبدا", "جدا"]);
});
