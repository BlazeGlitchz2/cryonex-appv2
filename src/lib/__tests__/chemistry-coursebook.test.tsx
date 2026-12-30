import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { StudyAudioProvider } from "@/components/study/StudyAudio";
import { ChemistryChapter } from "@/components/study/ChemistryChapter";
import { ChemistryMasterCheatSheet } from "@/components/books/ChemistryBookChrome";
import {
  CHEMISTRY_CHAPTER_ORDER,
  CHEMISTRY_COURSEBOOK_GUIDES,
} from "@/lib/data/g9-british-sem1/chemistry-coursebook-guide";
import { CHEMISTRY_BOOK_VISUALS } from "@/lib/data/g9-british-sem1/chemistry-book-visuals";
import {
  CHEMISTRY_CHAPTER_WORKSHEETS,
  chemistryWorksheetTotalMarks,
} from "@/lib/data/chemistry-workshop/chapter-worksheets";
import { getNarrationText } from "@/lib/study-narration";
import { narrationChunks } from "@/lib/study-audio";
import { resolveStudyContext } from "@/lib/study-chat-context";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

describe("Cambridge IGCSE Chemistry 5th Edition coursebook, visuals, worksheets & Fish Audio", () => {
  it("verifies all Chemistry hero images, videos, posters, and WebVTT subtitles exist on disk", () => {
    for (const id of CHEMISTRY_CHAPTER_ORDER) {
      const visuals = CHEMISTRY_BOOK_VISUALS[id];
      expect(visuals?.hero?.src, `Missing hero for ${id}`).toBeTruthy();
      const abs = path.join(PUBLIC_DIR, visuals.hero.src.replace(/^\//, ""));
      expect(fs.existsSync(abs), `Missing Chemistry image: ${visuals.hero.src}`).toBe(true);
      expect(fs.statSync(abs).size).toBeGreaterThan(5_000);
    }

    for (const media of [
      "study-media/chemistry/ch3-chemical-bonding.mp4",
      "study-media/chemistry/ch3-chemical-bonding-poster.jpg",
      "study-media/chemistry/ch4-chemical-formulae.mp4",
      "study-media/chemistry/ch4-chemical-formulae-poster.jpg",
      "study-media/chemistry/ch5-chemical-calculations.mp4",
      "study-media/chemistry/ch5-chemical-calculations-poster.jpg",
    ]) {
      const abs = path.join(PUBLIC_DIR, media);
      expect(fs.existsSync(abs), `Missing Chemistry media: ${media}`).toBe(true);
      expect(fs.statSync(abs).size, `Empty Chemistry media: ${media}`).toBeGreaterThan(15_000);
    }

    for (const vtt of [
      "study-media/chemistry/ch3-chemical-bonding.vtt",
      "study-media/chemistry/ch4-chemical-formulae.vtt",
      "study-media/chemistry/ch5-chemical-calculations.vtt",
    ]) {
      const abs = path.join(PUBLIC_DIR, vtt);
      expect(fs.existsSync(abs), `Missing Chemistry subtitles: ${vtt}`).toBe(true);
      const raw = fs.readFileSync(abs, "utf8");
      expect(raw.startsWith("WEBVTT"), `Invalid WebVTT header: ${vtt}`).toBe(true);
      expect(raw.length, `Too short WebVTT: ${vtt}`).toBeGreaterThan(500);
    }
  });

  it("keeps every Chemistry chapter, section, and worksheet Fish Audio narration within 65 chunks of 200 UTF-8 bytes", () => {
    const encoder = new TextEncoder();

    for (const id of CHEMISTRY_CHAPTER_ORDER) {
      const guide = CHEMISTRY_COURSEBOOK_GUIDES[id];
      const overview = getNarrationText(id, "chapter", 0);
      expect(overview.length, `${id} overview`).toBeGreaterThan(200);
      expect(overview).not.toMatch(/\*\*|\$/);
      const ovChunks = narrationChunks(overview);
      expect(ovChunks.length, `${id} overview chunks`).toBeLessThanOrEqual(65);
      for (const c of ovChunks) {
        expect(encoder.encode(c).length).toBeLessThanOrEqual(200);
      }

      guide.sections.forEach((sec, idx) => {
        const text = getNarrationText(id, "chapter", idx + 1);
        expect(text.length, `${id} sec ${sec.section}`).toBeGreaterThan(200);
        expect(text).not.toMatch(/\*\*|\$/);
        const chunks = narrationChunks(text);
        expect(chunks.length, `${id} sec ${sec.section} chunks`).toBeLessThanOrEqual(65);
        for (const c of chunks) {
          expect(encoder.encode(c).length).toBeLessThanOrEqual(200);
        }
      });
    }

    for (const ws of CHEMISTRY_CHAPTER_WORKSHEETS) {
      expect(ws.mcqs.length).toBe(8);
      expect(ws.structured.length).toBe(3);
      expect(chemistryWorksheetTotalMarks(ws)).toBeGreaterThanOrEqual(24);
      for (const mcq of ws.mcqs) {
        const id = `chem-ws-${ws.chapterNumber}-mcq-${mcq.number}`;
        const sol = getNarrationText(id, "worksheet", 1);
        expect(sol.length, id).toBeGreaterThan(50);
        expect(narrationChunks(sol).length, id).toBeLessThanOrEqual(65);
        if (/\bwhich row\b/i.test(mcq.prompt) || mcq.tableHeaders) {
          expect(mcq.tableHeaders?.length, `${id} tableHeaders`).toBeGreaterThanOrEqual(2);
          const dataCols =
            mcq.tableHeaders![0].toLowerCase() === "row"
              ? mcq.tableHeaders!.length - 1
              : mcq.tableHeaders!.length;
          for (const opt of mcq.options) {
            expect(opt.cols?.length, `${id} ${opt.letter} cols`).toBe(dataCols);
          }
        }
      }
      for (const sq of ws.structured) {
        expect(sq.parts.reduce((a, p) => a + p.marks, 0)).toBe(sq.totalMarks);
      }
    }
  });

  it("renders all 3 Chemistry chapters, interactive diagrams, Master Cheat Sheet, and AI Tutor context cleanly", () => {
    const sections = CHEMISTRY_CHAPTER_ORDER.flatMap((id) =>
      CHEMISTRY_COURSEBOOK_GUIDES[id].sections.map((sec) => sec.section),
    );
    expect(sections).toEqual(["3.1", "3.2", "3.3", "4.1", "4.2", "4.3", "5.1", "5.2", "5.3"]);

    for (const id of CHEMISTRY_CHAPTER_ORDER) {
      const guide = CHEMISTRY_COURSEBOOK_GUIDES[id];
      expect(guide.mustMemorise?.length, `${id} mustMemorise`).toBeGreaterThanOrEqual(3);
      expect(guide.formulaDeepDive?.length, `${id} formulaDeepDive`).toBeGreaterThanOrEqual(3);
      expect(guide.chapterSummaryCard?.lessonLinks.length, `${id} chapterSummaryCard`).toBe(3);
      expect(guide.examPrep.length, `${id} examPrep`).toBeGreaterThanOrEqual(3);
      for (const sec of guide.sections) {
        expect(sec.lessonSummary?.bullets.length, `${id} ${sec.section} lessonSummary`).toBeGreaterThanOrEqual(3);
        expect(sec.workedExample?.answer, `${id} ${sec.section} workedExample`).toBeTruthy();
      }

      const html = renderToStaticMarkup(
        <StudyAudioProvider>
          <ChemistryChapter id={id} />
        </StudyAudioProvider>,
      );
      expect(html).toContain(`Chapter ${guide.chapterNumber}`);
      expect(html).toContain("Video Explanation");
      expect(html).toContain(".vtt");
      expect(html).toContain("Interactive Visual Diagrams");
      expect(html).toContain("Visual Concept");
      expect(html).toContain("Every Formula &amp; Rule Explained Fully");
      expect(html).toContain("100% On the Exam");
      expect(html).toContain("Exam Golden Rule:");
      expect(html).toContain("Write [B1]");
      expect(html).toContain(`/chemistry/worksheets#chapter-${guide.chapterNumber}`);
      expect(html).not.toMatch(/\b(NaN|undefined)\b/);
    }

    const cheatHtml = renderToStaticMarkup(<ChemistryMasterCheatSheet />);
    expect(cheatHtml).toContain("Master Chemistry 0620 Revision Sheet");
    expect(cheatHtml).toContain("100% Exam Must-Know");
    expect(cheatHtml).toContain("Quiz blur mode");

    const ctx = resolveStudyContext({
      pathname: "/chemistry/worksheets",
      hash: "#chapter-5",
    });
    expect(ctx.subject).toBe("chemistry");
    expect(ctx.chapterNumber).toBe(5);
    expect(ctx.systemContext).toContain("WORKSHEET: Chapter 5");
    expect(ctx.systemContext).toContain("Cambridge IGCSE Chemistry 0620");
    expect(ctx.systemContext).toContain("100% Must-Memorise Exam Facts");
  });
});
