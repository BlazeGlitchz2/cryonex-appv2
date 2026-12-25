import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import {
  CHAPTER_WORKSHEETS,
  chapterWorksheetTotalMarks,
  getChapterWorksheet,
} from "@/lib/data/physics-workshop/chapter-worksheets";
import {
  CRAM_CHAPTER_ORDER,
  PHYSICS_COURSEBOOK_GUIDES,
} from "@/lib/data/g9-british-sem1/physics-coursebook-guide";
import { PhysicsChapter } from "@/components/study/PhysicsChapter";
import { ChapterWorksheetView } from "@/app/physics/worksheets/chapter-worksheet-view";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

describe("Dedicated 1-chapter Physics worksheets & 3rd Edition Coursebook guides", () => {
  it("covers all 5 Study List chapters (Ch 4–8) with PDFs, verified diagrams, and zero pressure in Ch 5", () => {
    expect(CHAPTER_WORKSHEETS.map((w) => w.chapterNumber)).toEqual([4, 5, 6, 7, 8]);
    expect(CHAPTER_WORKSHEETS.map((w) => w.objectiveId)).toEqual([...CRAM_CHAPTER_ORDER]);

    for (const ws of CHAPTER_WORKSHEETS) {
      expect(ws.mcqs.length).toBeGreaterThanOrEqual(10);
      expect(ws.structured.length).toBeGreaterThanOrEqual(4);
      expect(chapterWorksheetTotalMarks(ws)).toBeGreaterThanOrEqual(30);

      // Generated PDF exists in public/worksheets/physics/
      const pdfFile = path.join(PUBLIC_DIR, "worksheets/physics", ws.pdfFilename);
      expect(fs.existsSync(pdfFile), `Missing PDF ${pdfFile}`).toBe(true);
      expect(fs.statSync(pdfFile).size).toBeGreaterThan(100_000);

      // Every MCQ has 4 distinct options, a valid answer letter, explanation, and existing diagram if specified
      for (const mcq of ws.mcqs) {
        expect(mcq.options.map((o) => o.letter)).toEqual(["A", "B", "C", "D"]);
        expect(["A", "B", "C", "D"]).toContain(mcq.correct);
        expect(mcq.explanation.length).toBeGreaterThan(15);
        if (mcq.image) {
          expect(fs.existsSync(path.join(PUBLIC_DIR, mcq.image.replace(/^\//, "")))).toBe(true);
        }
      }

      // Every Structured question sums to totalMarks and has existing diagrams + mark schemes
      for (const sq of ws.structured) {
        const sumParts = sq.parts.reduce((acc, p) => acc + p.marks, 0);
        expect(sumParts).toBe(sq.totalMarks);
        if (sq.image) {
          expect(fs.existsSync(path.join(PUBLIC_DIR, sq.image.replace(/^\//, "")))).toBe(true);
        }
        for (const part of sq.parts) {
          expect(part.markScheme.length).toBeGreaterThan(0);
          expect(part.finalAnswer.length).toBeGreaterThan(0);
          if (part.image) {
            expect(fs.existsSync(path.join(PUBLIC_DIR, part.image.replace(/^\//, "")))).toBe(true);
          }
        }
      }
    }

    // Chapter 5 must strictly exclude pressure calculations per Study List AH-AC-FM-081
    const ch5 = getChapterWorksheet(5)!;
    const ch5AllPrompts = [
      ...ch5.mcqs.map((q) => q.prompt),
      ...ch5.structured.flatMap((q) => [q.stem, ...q.parts.map((p) => p.prompt)]),
    ].join(" ");
    expect(ch5AllPrompts).not.toMatch(/\bpascal\b|\bbarometer\b|\bmanometer\b|\bhydrostatic\b/i);
  });

  it("renders rich 3rd Edition Coursebook explanations and 3-hour cram budget for all 5 chapters", () => {
    const totalMinutes = CRAM_CHAPTER_ORDER.reduce(
      (sum, id) => sum + PHYSICS_COURSEBOOK_GUIDES[id].cramMinutes,
      0,
    );
    expect(totalMinutes).toBe(180);

    for (const id of CRAM_CHAPTER_ORDER) {
      const html = renderToStaticMarkup(<PhysicsChapter id={id} onExplore={() => {}} />);
      expect(html).toContain("In this chapter you will");
      expect(html).toContain("Getting started");
      expect(html).toContain("Key words");
      expect(html).toContain("Worksheet Readiness");
      expect(html).toContain("Summary");
      expect(html).toContain("Download PDF");
    }

    const wsHtml = renderToStaticMarkup(
      <ChapterWorksheetView chapterNumber={5} onSelectChapter={() => {}} />,
    );
    expect(wsHtml).toContain("Section A — Multiple Choice Questions");
    expect(wsHtml).toContain("Section B — Structured Past-Paper Questions");
    expect(wsHtml).toContain("Download / Print PDF");
  });
});
