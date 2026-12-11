import { describe, expect, it } from "vitest";

import { SEED_OBJECTIVES, SUBJECT_META } from "@/lib/data/alhussan-seed";
import { BOOK_WALKTHROUGHS } from "@/lib/data/g9-british-sem1/book-walkthroughs";
import { G9_BOOKS_CATALOG, bookPdfPath } from "@/lib/data/g9-british-sem1/books-catalog";
import { G9_EXAM_PREDICTIONS } from "@/lib/data/g9-british-sem1/exam-predictions";
import { EXPLANATION_ENRICHMENT } from "@/lib/data/g9-british-sem1/explanation-enrichment";
import { LESSON_ENHANCEMENTS } from "@/lib/data/g9-british-sem1/lesson-enhancements";
import { hasLessonDiagram } from "@/components/study/LessonDiagram";
import type { SubjectCode } from "@/lib/types/cryonex";

// AH-AC-FM-081 REV. 01 — Grade 9 British Semester 1 study list (02 Aug 2026).
const EXPECTED_SUBJECTS: SubjectCode[] = [
  "english_0500",
  "math_0580",
  "combined_0653",
  "ict_0417",
  "biology_0610",
  "physics_0625",
  "chemistry_0620",
  "business_0450",
  "french_0520",
  "urdu_0539",
  "arabic_sa",
  "asl_ar",
];

describe("Grade 9 British Semester 1 import (AH-AC-FM-081)", () => {
  it("covers all 12 subjects from the study list", () => {
    expect(Object.keys(SUBJECT_META).sort()).toEqual([...EXPECTED_SUBJECTS].sort());
    expect(G9_BOOKS_CATALOG).toHaveLength(12);
    for (const code of EXPECTED_SUBJECTS) {
      expect(SEED_OBJECTIVES.some((o) => o.subjectCode === code), code).toBe(true);
      expect(G9_BOOKS_CATALOG.some((b) => b.subjectCode === code), code).toBe(true);
    }
  });

  it("has unique objective ids and an enrichment entry for every objective", () => {
    const ids = SEED_OBJECTIVES.map((o) => o.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(Object.keys(EXPLANATION_ENRICHMENT).sort()).toEqual([...ids].sort());
  });

  it("ships a deep explanation for every objective", () => {
    for (const obj of SEED_OBJECTIVES) {
      expect(obj.explanation, obj.id).toBeDefined();
      const ex = obj.explanation!;
      expect(ex.overview.length, obj.id).toBeGreaterThanOrEqual(300);
      expect(ex.keyPoints.length, obj.id).toBeGreaterThanOrEqual(6);
      expect(ex.workedExample.steps.length, obj.id).toBeGreaterThanOrEqual(4);
      expect(ex.workedExample.problem.length, obj.id).toBeGreaterThan(20);
      expect(ex.workedExample.finalAnswer.length, obj.id).toBeGreaterThan(3);
      expect(ex.memoryHook.length, obj.id).toBeGreaterThan(10);
      expect(obj.variants.length, obj.id).toBeGreaterThanOrEqual(2);
      expect(obj.sniperCard.formulaOrDefinition.length, obj.id).toBeGreaterThan(5);
    }
  });

  it("maps every book chapter to real objectives with form-exact pages", () => {
    const ids = new Set(SEED_OBJECTIVES.map((o) => o.id));
    const mapped = new Set<string>();
    for (const book of G9_BOOKS_CATALOG) {
      expect(book.freeResources?.length, book.id).toBeGreaterThanOrEqual(1);
      for (const res of book.freeResources ?? []) {
        expect(res.url.startsWith("https://"), res.url).toBe(true);
      }
      for (const chapter of book.chapters) {
        expect(chapter.pages.trim().length, `${book.id}:${chapter.title}`).toBeGreaterThan(0);
        for (const id of chapter.objectiveIds) {
          expect(ids.has(id), `${book.id} -> ${id}`).toBe(true);
          mapped.add(id);
        }
      }
    }
    expect(mapped.size).toBe(SEED_OBJECTIVES.length);
  });

  it("keeps the issued page ranges for the textbook subjects", () => {
    const bySubject = new Map(G9_BOOKS_CATALOG.map((b) => [b.subjectCode, b]));
    const pages = (code: SubjectCode) =>
      bySubject.get(code)!.chapters.map((c) => c.pages).join(" | ");

    expect(pages("combined_0653")).toContain("556–580");
    expect(pages("combined_0653")).toContain("303–320");
    expect(pages("ict_0417")).toContain("87–98");
    expect(pages("ict_0417")).toContain("359–383");
    expect(pages("biology_0610")).toContain("68–77");
    expect(pages("biology_0610")).toContain("127–142");
    expect(pages("physics_0625")).toContain("68–85");
    expect(pages("physics_0625")).toContain("141–154");
    expect(pages("chemistry_0620")).toContain("49–71");
    expect(pages("chemistry_0620")).toContain("101–123");
    expect(pages("business_0450")).toContain("47–58");
    expect(pages("business_0450")).toContain("81–99");
    expect(pages("arabic_sa")).toContain("122 – 132");
    expect(pages("asl_ar")).toContain("70–77");

    const math = bySubject.get("math_0580")!;
    const exercises = math.chapters.flatMap((c) => c.exercises ?? []);
    expect(exercises).toContain("Ex 3.1: p. 77–78");
    expect(exercises).toContain("Ex 3.9: p. 102");
    expect(exercises).toContain("Ex 5.14: p. 176");
  });

  it("maps every book to its drop-in PDF path under public/books", () => {
    for (const book of G9_BOOKS_CATALOG) {
      expect(bookPdfPath(book.id), book.id).toBe(`/books/${book.id}.pdf`);
    }
  });

  it("predicts at least two exam items per subject, all pointing at real objectives", () => {
    const ids = new Set(SEED_OBJECTIVES.map((o) => o.id));
    for (const code of EXPECTED_SUBJECTS) {
      const items = G9_EXAM_PREDICTIONS.filter((p) => p.subjectCode === code);
      expect(items.length, code).toBeGreaterThanOrEqual(2);
    }
    for (const pred of G9_EXAM_PREDICTIONS) {
      expect(ids.has(pred.objectiveId), pred.id).toBe(true);
      expect(pred.probabilityPct).toBeGreaterThanOrEqual(50);
      expect(pred.probabilityPct).toBeLessThanOrEqual(98);
      expect(pred.predictedPromptMd.length, pred.id).toBeGreaterThan(40);
      expect(pred.pastPaperPattern.length, pred.id).toBeGreaterThan(40);
    }
  });

  it("ships complete studyListRef, flashcards, and 2 quick checks for every objective and fixes all AH-AC-FM-081 facts", () => {
    const ids = SEED_OBJECTIVES.map((o) => o.id);
    expect(Object.keys(LESSON_ENHANCEMENTS).sort()).toEqual([...ids].sort());

    for (const id of ids) {
      const enh = LESSON_ENHANCEMENTS[id]!;
      expect(enh.studyListRef.length, id).toBeGreaterThan(10);
      expect(enh.readingMinutes, id).toBeGreaterThanOrEqual(3);
      expect(enh.subTopics.length, id).toBeGreaterThanOrEqual(2);
      expect(enh.keyTerms.length, id).toBeGreaterThanOrEqual(3);
      expect(enh.doVsDont.length, id).toBeGreaterThanOrEqual(2);
      expect(enh.quickCheck.options).toHaveLength(4);
      expect(enh.secondCheck.options).toHaveLength(4);
      expect(hasLessonDiagram(id), `diagram:${id}`).toBe(true);
    }

    const arSalman = JSON.stringify(LESSON_ENHANCEMENTS["ar-reading-salman"]);
    expect(arSalman).toContain("الملك سلمان");
    expect(arSalman).not.toContain("سلمان الفارسي");
    expect(JSON.stringify(G9_EXAM_PREDICTIONS)).not.toContain("سلمان الفارسي");

    const combChem = JSON.stringify(LESSON_ENHANCEMENTS["comb-c34-chem"]).toLowerCase();
    expect(combChem).toContain("electrochemistry");
    expect(combChem).toContain("electrolysis");

    const engGrammar = JSON.stringify(LESSON_ENHANCEMENTS["eng-grammar"]).toLowerCase();
    expect(engGrammar).toContain("colon");
    expect(engGrammar).toContain("semicolon");
    expect(engGrammar).toContain("modifier");
  });

  it("provides section-by-section textbook walkthroughs for all 43 objectives and exact 5 Arabic verses", () => {
    const ids = SEED_OBJECTIVES.map((o) => o.id);
    expect(Object.keys(BOOK_WALKTHROUGHS).sort()).toEqual([...ids].sort());

    for (const id of ids) {
      const wt = BOOK_WALKTHROUGHS[id]!;
      expect(wt.bookTitle.trim().length, id).toBeGreaterThan(5);
      expect(wt.chapterLabel.trim().length, id).toBeGreaterThan(5);
      expect(wt.sections.length, id).toBeGreaterThanOrEqual(2);
      let miniCount = 0;
      for (const sec of wt.sections) {
        expect(sec.section.trim().length, `${id}:${sec.section}`).toBeGreaterThan(2);
        expect(sec.summary.trim().length, `${id}:${sec.section}`).toBeGreaterThanOrEqual(80);
        expect(sec.keyIdeas.length, `${id}:${sec.section}`).toBeGreaterThanOrEqual(3);
        if (sec.miniExample) {
          expect(sec.miniExample.question.trim().length, `${id}:${sec.section}:q`).toBeGreaterThan(10);
          expect(sec.miniExample.solution.trim().length, `${id}:${sec.section}:s`).toBeGreaterThan(10);
          miniCount += 1;
        }
      }
      expect(miniCount, `${id}:miniExample`).toBeGreaterThanOrEqual(1);
    }

    const arSalmanWt = BOOK_WALKTHROUGHS["ar-reading-salman"]!;
    expect(arSalmanWt.memorizeVerses).toHaveLength(5);
    expect(arSalmanWt.memorizeVerses![0]!.hemistich1).toContain("يُعَاتِبُني فِي الدَّيْنِ قَوْمِي");

    const physMatterText = BOOK_WALKTHROUGHS["phys-ch5-matter"]!.sections
      .map((s) => s.summary)
      .join(" ")
      .toLowerCase();
    expect(physMatterText).toContain("5.4");
    expect(physMatterText).toContain("excluded");

    const physEnergyWt = BOOK_WALKTHROUGHS["phys-ch6-energy"]!;
    expect(physEnergyWt.sections[0]!.keyIdeas.join(" ").toLowerCase()).not.toContain("magnetic");
    expect(physEnergyWt.sections[0]!.summary.toLowerCase()).toContain("seven");

    const physPreds = G9_EXAM_PREDICTIONS.filter((p) => p.subjectCode === "physics_0625");
    const predObjectives = new Set(physPreds.map((p) => p.objectiveId));
    for (const id of [
      "phys-ch4-moments",
      "phys-ch5-matter",
      "phys-ch6-energy",
      "phys-ch7-resources",
      "phys-ch8-workpower",
    ]) {
      expect(predObjectives.has(id), `pred:${id}`).toBe(true);
      const ztm = BOOK_WALKTHROUGHS[id]?.zeroToMastery;
      expect(ztm, `ztm:${id}`).toBeDefined();
      expect(ztm!.bigPicture.trim().length, `ztm:bigPicture:${id}`).toBeGreaterThanOrEqual(60);
      expect(ztm!.stepByStep.length, `ztm:steps:${id}`).toBeGreaterThanOrEqual(4);
      expect(ztm!.formulaDecoder?.length ?? 0, `ztm:decoder:${id}`).toBeGreaterThanOrEqual(3);
      expect(ztm!.howToSolveSteps.length, `ztm:solve:${id}`).toBeGreaterThanOrEqual(4);
    }
    const allPredText = JSON.stringify(G9_EXAM_PREDICTIONS).toLowerCase();
    expect(allPredText).not.toContain("g = 10");
    expect(allPredText).not.toContain("specific heat capacity");
  });
});
