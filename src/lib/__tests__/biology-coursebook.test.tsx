import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { StudyAudioProvider } from "@/components/study/StudyAudio";
import { BiologyChapter } from "@/components/study/BiologyChapter";
import { BiologyMasterCheatSheet } from "@/components/books/BiologyBookChrome";
import {
  BIOLOGY_CHAPTER_ORDER,
  BIOLOGY_COURSEBOOK_GUIDES,
} from "@/lib/data/g9-british-sem1/biology-coursebook-guide";
import { BIOLOGY_BOOK_VISUALS } from "@/lib/data/g9-british-sem1/biology-book-visuals";
import {
  BIOLOGY_CHAPTER_WORKSHEETS,
  biologyWorksheetTotalMarks,
} from "@/lib/data/biology-workshop/chapter-worksheets";
import { getNarrationText } from "@/lib/study-narration";
import { narrationChunks } from "@/lib/study-audio";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

describe("Cambridge IGCSE Biology 4th Edition coursebook, visuals, worksheets & Fish Audio", () => {
  it("verifies every referenced Biology figure exists on disk in public/books/biology-figures/", () => {
    const referenced = new Set<string>();

    for (const id of BIOLOGY_CHAPTER_ORDER) {
      const visuals = BIOLOGY_BOOK_VISUALS[id];
      expect(visuals, `Missing visuals for ${id}`).toBeDefined();
      referenced.add(visuals.hero.src);
      if (visuals.gettingStarted) {
        const gsList = Array.isArray(visuals.gettingStarted)
          ? visuals.gettingStarted
          : [visuals.gettingStarted];
        for (const f of gsList) referenced.add(f.src);
      }
      for (const figs of Object.values(visuals.sections)) {
        for (const f of figs) referenced.add(f.src);
      }

      const guide = BIOLOGY_COURSEBOOK_GUIDES[id];
      for (const sec of guide.sections) {
        if (sec.practicalBox?.imageSrc) referenced.add(sec.practicalBox.imageSrc);
      }
    }

    for (const ws of BIOLOGY_CHAPTER_WORKSHEETS) {
      for (const mcq of ws.mcqs) {
        if (mcq.image) referenced.add(mcq.image);
      }
      for (const sq of ws.structured) {
        if (sq.image) referenced.add(sq.image);
      }
    }

    expect(referenced.size).toBeGreaterThanOrEqual(35);
    for (const src of referenced) {
      const abs = path.join(PUBLIC_DIR, src.replace(/^\//, ""));
      expect(fs.existsSync(abs), `Missing Biology image: ${src}`).toBe(true);
      expect(fs.statSync(abs).size, `Empty Biology image: ${src}`).toBeGreaterThan(5_000);
    }

    // Verify Chapter 4, 5 & 6 video walkthroughs, posters, and English WebVTT subtitles exist on disk
    for (const asset of [
      "study-media/biology/ch4-biological-molecules.mp4",
      "study-media/biology/ch4-biological-molecules-poster.jpg",
      "study-media/biology/ch5-enzymes.mp4",
      "study-media/biology/ch5-enzymes-poster.jpg",
      "study-media/biology/ch6-plant-nutrition.mp4",
      "study-media/biology/ch6-plant-nutrition-poster.jpg",
      "study-media/biology/ch7-human-nutrition.mp4",
      "study-media/biology/ch7-human-nutrition-poster.jpg",
    ]) {
      const abs = path.join(PUBLIC_DIR, asset);
      expect(fs.existsSync(abs), `Missing Biology media: ${asset}`).toBe(true);
      expect(fs.statSync(abs).size, `Empty Biology media: ${asset}`).toBeGreaterThan(20_000);
    }

    for (const vtt of [
      "study-media/biology/ch4-biological-molecules.vtt",
      "study-media/biology/ch5-enzymes.vtt",
      "study-media/biology/ch6-plant-nutrition.vtt",
      "study-media/biology/ch7-human-nutrition.vtt",
    ]) {
      const abs = path.join(PUBLIC_DIR, vtt);
      expect(fs.existsSync(abs), `Missing Biology subtitles: ${vtt}`).toBe(true);
      const raw = fs.readFileSync(abs, "utf8");
      expect(raw.startsWith("WEBVTT"), `Invalid WebVTT header: ${vtt}`).toBe(true);
      expect(raw.length, `Too short WebVTT: ${vtt}`).toBeGreaterThan(500);
    }
  });

  it("keeps every chapter, section and worksheet narration within 65 chunks of 200 UTF-8 bytes", () => {
    const encoder = new TextEncoder();

    for (const id of BIOLOGY_CHAPTER_ORDER) {
      const guide = BIOLOGY_COURSEBOOK_GUIDES[id];
      // Step 0: chapter overview
      const overview = getNarrationText(id, "chapter", 0);
      expect(overview.length, `${id} overview`).toBeGreaterThan(200);
      expect(overview).not.toMatch(/\*\*|\$/);
      const ovChunks = narrationChunks(overview);
      expect(ovChunks.length, `${id} overview chunks`).toBeLessThanOrEqual(65);
      for (const c of ovChunks) {
        expect(encoder.encode(c).length).toBeLessThanOrEqual(200);
      }

      // Steps 1..N: every individual numbered section (4.1..7.4)
      guide.sections.forEach((sec, idx) => {
        const text = getNarrationText(id, "chapter", idx + 1);
        expect(text.length, `${id} section ${sec.section}`).toBeGreaterThan(200);
        expect(text).not.toMatch(/\*\*|\$/);
        const chunks = narrationChunks(text);
        expect(chunks.length, `${id} sec ${sec.section} chunks`).toBeLessThanOrEqual(65);
        for (const c of chunks) {
          expect(encoder.encode(c).length).toBeLessThanOrEqual(200);
        }
      });

      // Out-of-range step returns empty string
      expect(getNarrationText(id, "chapter", guide.sections.length + 1)).toBe("");
    }

    // Biology worksheet Fish Audio passages & exam-grade depth
    for (const ws of BIOLOGY_CHAPTER_WORKSHEETS) {
      expect(ws.mcqs.length, `Ch ${ws.chapterNumber} mcqs`).toBe(10);
      expect(ws.structured.length, `Ch ${ws.chapterNumber} structured`).toBe(4);
      expect(ws.examPatterns.length, `Ch ${ws.chapterNumber} examPatterns`).toBeGreaterThanOrEqual(4);
      expect(ws.recommendedMinutes, `Ch ${ws.chapterNumber} minutes`).toBeGreaterThanOrEqual(40);
      expect(biologyWorksheetTotalMarks(ws), `Ch ${ws.chapterNumber} marks`).toBeGreaterThanOrEqual(35);

      for (const mcq of ws.mcqs) {
        const id = `bio-ws-${ws.chapterNumber}-mcq-${mcq.number}`;
        const sol = getNarrationText(id, "worksheet", 1);
        expect(sol.length, id).toBeGreaterThan(50);
        const chunks = narrationChunks(sol);
        expect(chunks.length, id).toBeLessThanOrEqual(65);
        for (const c of chunks) {
          expect(encoder.encode(c).length, `${id} byte limit`).toBeLessThanOrEqual(200);
        }
        if (/\bwhich row\b/i.test(mcq.prompt) || mcq.tableHeaders) {
          expect(mcq.tableHeaders?.length, `${id} missing tableHeaders`).toBeGreaterThanOrEqual(2);
          const dataCols =
            mcq.tableHeaders![0].toLowerCase() === "row"
              ? mcq.tableHeaders!.length - 1
              : mcq.tableHeaders!.length;
          for (const opt of mcq.options) {
            expect(opt.cols?.length, `${id} option ${opt.letter} cols mismatch`).toBe(dataCols);
          }
        }
      }

      for (const sq of ws.structured) {
        const sum = sq.parts.reduce((a, p) => a + p.marks, 0);
        expect(sum, `Ch ${ws.chapterNumber} S${sq.number} marks sum`).toBe(sq.totalMarks);
        sq.parts.forEach((_, idx) => {
          const id = `bio-ws-${ws.chapterNumber}-s-${sq.number}`;
          const partAudio = getNarrationText(id, "worksheet", idx + 1);
          expect(partAudio.length, `${id} part ${idx + 1}`).toBeGreaterThan(50);
          const chunks = narrationChunks(partAudio);
          expect(chunks.length, `${id} part ${idx + 1} chunks`).toBeLessThanOrEqual(65);
          for (const c of chunks) {
            expect(encoder.encode(c).length, `${id} part ${idx + 1} byte limit`).toBeLessThanOrEqual(200);
          }
        });
      }
    }
  });

  it("renders all 4 Cambridge Biology 4th Edition chapters and Master Cheat Sheet cleanly", () => {
    const sectionNumbers = BIOLOGY_CHAPTER_ORDER.flatMap(id =>
      BIOLOGY_COURSEBOOK_GUIDES[id].sections.map(sec => sec.section),
    );
    expect(sectionNumbers).toEqual(["4.1", "4.2", "5.1", "5.2", "6.1", "6.2", "6.3", "7.1", "7.2", "7.3", "7.4"]);
    for (const id of BIOLOGY_CHAPTER_ORDER) {
      const guide = BIOLOGY_COURSEBOOK_GUIDES[id];
      const html = renderToStaticMarkup(
        <StudyAudioProvider>
          <BiologyChapter id={id} />
        </StudyAudioProvider>,
      );
      expect(html).toContain(`Chapter ${guide.chapterNumber}`);
      expect(html).toContain("In this chapter you will:");
      expect(html).toContain("Getting started");
      expect(html).toContain("Key words");
      expect(html).toContain("Examiner tip");
      expect(html).toContain("Listen to Section");
      expect(html).toContain(`Chapter ${guide.chapterNumber} Summary`);
      expect(html).toContain(`/biology/worksheets#chapter-${guide.chapterNumber}`);
      const doc = new DOMParser().parseFromString(html, "text/html");
      const diagrams = doc.getElementById(`bio-diagram-${guide.chapterNumber}`);
      expect(diagrams?.querySelector("h3")?.textContent).toContain("Interactive Visual Diagrams");
      expect(diagrams?.querySelectorAll('svg[role="img"]').length).toBeGreaterThanOrEqual(2);
      expect(diagrams?.querySelector('button[aria-pressed="true"]')).toBeTruthy();
      if (id === "bio-ch4-molecules") {
        expect(html).toContain("ch4-biological-molecules.mp4");
        expect(html).toContain("ch4-biological-molecules-poster.jpg");
        expect(html).toContain("ch4-biological-molecules.vtt");
      }
      if (id === "bio-ch5-enzymes") {
        expect(html).toContain("ch5-enzymes.mp4");
        expect(html).toContain("ch5-enzymes-poster.jpg");
        expect(html).toContain("ch5-enzymes.vtt");
      }
      if (id === "bio-ch6-plant") {
        const video = doc.querySelector("video");
        expect(video?.getAttribute("poster")).toBe("/study-media/biology/ch6-plant-nutrition-poster.jpg");
        expect(video?.querySelector("source")?.getAttribute("src")).toBe("/study-media/biology/ch6-plant-nutrition.mp4");
        expect(video?.querySelector("track")?.getAttribute("src")).toBe("/study-media/biology/ch6-plant-nutrition.vtt");
      }
      if (id === "bio-ch7-human") {
        const video = doc.querySelector("video");
        expect(video?.getAttribute("poster")).toBe("/study-media/biology/ch7-human-nutrition-poster.jpg");
        expect(video?.querySelector("source")?.getAttribute("src")).toBe("/study-media/biology/ch7-human-nutrition.mp4");
        expect(video?.querySelector("track")?.getAttribute("src")).toBe("/study-media/biology/ch7-human-nutrition.vtt");
      }
      expect(html).not.toMatch(/\b(peptide bonds?|chlorosis|chyme|cellulase|uracil|ATP)\b/i);
      for (const sec of guide.sections) {
        expect(sec.stepChain?.steps.length, `${id} ${sec.section} stepChain`).toBeGreaterThanOrEqual(4);
        const content = doc.getElementById(`bio-sec-${sec.section.replace(".", "-")}`)?.textContent;
        expect(sec.analogy?.trim(), sec.section).toBeTruthy();
        expect(content).toContain(sec.analogy);
        expect(sec.markSchemeTraps?.length, sec.section).toBeGreaterThanOrEqual(2);
        expect(content).toContain("Write [B1]");
        for (const { wrong, right, why } of sec.markSchemeTraps ?? []) {
          for (const phrase of [wrong, right, why]) {
            expect(phrase.trim(), sec.section).toBeTruthy();
            expect(content).toContain(phrase);
          }
        }
      }
      expect(html).not.toMatch(/NaN|undefined/);
    }

    const cheatHtml = renderToStaticMarkup(<BiologyMasterCheatSheet />);
    expect(cheatHtml).toContain("5 Food Tests");
    expect(cheatHtml).toContain("6CO₂ + 6H₂O");
    expect(cheatHtml).toContain("Villus");
  });
});
