import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { StudyAudioProvider } from "@/components/study/StudyAudio";
import { MathChapter } from "@/components/study/MathChapter";
import { MathWorksheetFigure } from "@/components/study/MathWorksheetFigures";
import { MathMasterCheatSheet } from "@/components/books/MathBookChrome";
import {
  MATH_CHAPTER_ORDER,
  MATH_COURSEBOOK_GUIDES,
} from "@/lib/data/g9-british-sem1/math-coursebook-guide";
import { MATH_BOOK_VISUALS } from "@/lib/data/g9-british-sem1/math-book-visuals";
import {
  MATH_CHAPTER_WORKSHEETS,
  UNIT5_SCHOOL_WORKSHEET,
  mathWorksheetTotalMarks,
} from "@/lib/data/math-workshop/chapter-worksheets";
import { getNarrationText } from "@/lib/study-narration";
import { narrationChunks } from "@/lib/study-audio";
import { resolveStudyContext } from "@/lib/study-chat-context";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

describe("Cambridge IGCSE Mathematics 0580 3rd Edition coursebook, visuals, worksheets & Fish Audio", () => {
  it("verifies all 4 Mathematics hero images exist on disk", () => {
    for (const id of MATH_CHAPTER_ORDER) {
      const visuals = MATH_BOOK_VISUALS[id];
      expect(visuals?.hero?.src, `Missing hero for ${id}`).toBeTruthy();
      const abs = path.join(PUBLIC_DIR, visuals.hero.src.replace(/^\//, ""));
      expect(fs.existsSync(abs), `Missing Mathematics image: ${visuals.hero.src}`).toBe(true);
      expect(fs.statSync(abs).size).toBeGreaterThan(5_000);
    }
  });

  it("keeps every Mathematics chapter, section, and worksheet Fish Audio narration within 65 chunks of 200 UTF-8 bytes", () => {
    const encoder = new TextEncoder();

    for (const id of MATH_CHAPTER_ORDER) {
      const guide = MATH_COURSEBOOK_GUIDES[id];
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

    for (const ws of MATH_CHAPTER_WORKSHEETS) {
      expect(ws.mcqs.length).toBe(10);
      expect(ws.structured.length).toBe(4);
      expect(mathWorksheetTotalMarks(ws)).toBeGreaterThanOrEqual(36);
      for (const mcq of ws.mcqs) {
        const id = `math-ws-${ws.chapterNumber}-mcq-${mcq.number}`;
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

    // Verify official Jubail International School Unit 5 Revision Worksheet (Q1-Q19, 43 parts)
    expect(UNIT5_SCHOOL_WORKSHEET.structured.length).toBe(19);
    const totalParts = UNIT5_SCHOOL_WORKSHEET.structured.reduce((a, q) => a + q.parts.length, 0);
    expect(totalParts).toBe(45);
    expect(mathWorksheetTotalMarks(UNIT5_SCHOOL_WORKSHEET)).toBeGreaterThanOrEqual(80);
    for (const sq of UNIT5_SCHOOL_WORKSHEET.structured) {
      expect(sq.parts.reduce((a, p) => a + p.marks, 0), `Unit 5 WS Q${sq.number}`).toBe(sq.totalMarks);
      const id = `math-ws-51-s-${sq.number}`;
      sq.parts.forEach((_, idx) => {
        const text = getNarrationText(id, "worksheet", idx + 1);
        expect(text.length, `${id} part ${idx + 1}`).toBeGreaterThan(40);
        expect(narrationChunks(text).length, `${id} part ${idx + 1}`).toBeLessThanOrEqual(65);
      });
    }
  });

  it("renders all 4 Mathematics modules, interactive diagrams, Master Cheat Sheet, and AI Tutor context cleanly", () => {
    const sections = MATH_CHAPTER_ORDER.flatMap((id) =>
      MATH_COURSEBOOK_GUIDES[id].sections.map((sec) => sec.section),
    );
    expect(sections).toEqual(["3.1", "3.2", "3.3", "3.4", "3.5", "3.6", "5.1", "5.2", "5.3", "5.4"]);

    for (const id of MATH_CHAPTER_ORDER) {
      const guide = MATH_COURSEBOOK_GUIDES[id];
      expect(guide.mustMemorise?.length, `${id} mustMemorise`).toBeGreaterThanOrEqual(2);
      expect(guide.formulaDeepDive?.length, `${id} formulaDeepDive`).toBeGreaterThanOrEqual(3);
      expect(guide.chapterSummaryCard?.lessonLinks.length, `${id} chapterSummaryCard`).toBe(guide.sections.length);
      expect(guide.examPrep.length, `${id} examPrep`).toBeGreaterThanOrEqual(2);
      for (const sec of guide.sections) {
        expect(sec.lessonSummary?.bullets.length, `${id} ${sec.section} lessonSummary`).toBeGreaterThanOrEqual(3);
        expect(sec.workedExample?.answer, `${id} ${sec.section} workedExample`).toBeTruthy();
      }

      const html = renderToStaticMarkup(
        <StudyAudioProvider>
          <MathChapter id={id} />
        </StudyAudioProvider>,
      );
      expect(html).toContain(`Chapter ${guide.chapterNumber}`);
      expect(html).toContain("Interactive Visual Diagrams");
      expect(html).toContain("Visual Concept");
      expect(html).toContain("<svg");
      expect(html).toContain("Every Formula &amp; Rule Explained Fully");
      expect(html).toContain("100% On the Exam");
      expect(html).toContain("Exam Golden Rule:");
      expect(html).toContain("Write [B1]");
      expect(html).toContain(`/math/worksheets#chapter-${guide.chapterNumber}`);
      expect(html).not.toMatch(/\b(NaN|undefined)\b/);
    }

    const cheatHtml = renderToStaticMarkup(<MathMasterCheatSheet />);
    expect(cheatHtml).toContain("Master Mathematics 0580 Revision Sheet");
    expect(cheatHtml).toContain("Quiz blur mode");

    const figHtml = renderToStaticMarkup(
      <MathWorksheetFigure chapterNumber={3} kind="structured" number={1} />,
    );
    expect(figHtml).toContain("<svg");
    expect(figHtml).toContain("NOT TO SCALE");

    const tankFigHtml = renderToStaticMarkup(
      <MathWorksheetFigure chapterNumber={51} kind="structured" number={16} />,
    );
    expect(tankFigHtml).toContain("<svg");
    expect(tankFigHtml).toContain("120 L");

    const schoolWsCtx = resolveStudyContext({
      pathname: "/math/worksheets",
      hash: "#unit-5-school",
    });
    expect(schoolWsCtx.subject).toBe("math");
    expect(schoolWsCtx.chapterNumber).toBe(51);
    expect(schoolWsCtx.systemContext).toContain("Jubail International School");
    expect(schoolWsCtx.systemContext).toContain("120 litres");

    const wsCtx = resolveStudyContext({
      pathname: "/math/worksheets",
      hash: "#chapter-5",
    });
    expect(wsCtx.subject).toBe("math");
    expect(wsCtx.chapterNumber).toBe(5);
    expect(wsCtx.systemContext).toContain("WORKSHEET: Chapter 5");
    expect(wsCtx.systemContext).toContain("Cambridge IGCSE Mathematics 0580");
    expect(wsCtx.systemContext).toContain("100% Must-Memorise Exam Facts");

    const bookCtx = resolveStudyContext({
      pathname: "/books/math-core-extended",
      search: "?lesson=math-ch5-stdform",
    });
    expect(bookCtx.subject).toBe("math");
    expect(bookCtx.chapterNumber).toBe(5);
    expect(bookCtx.guide?.id).toBe("math-ch5-stdform");
  });
});
