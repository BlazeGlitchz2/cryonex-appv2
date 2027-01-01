"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState, type ChangeEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Columns2,
  ExternalLink,
  FileUp,
  HelpCircle,
  Maximize2,
  Minimize2,
  Swords,
} from "lucide-react";
import { SUBJECT_META } from "@/lib/data/alhussan-seed";
import { SubjectPlate, subjectInk } from "@/components/ui/StudyMark";
import { AppShell } from "@/components/shell/AppShell";
import { useStudyPreferences } from "@/components/ui/AppearanceSettings";
import { MathText } from "@/components/math/MathText";
import InteractiveLessonView from "@/components/study/InteractiveLessonView";
import { PhysicsBookContents, PhysicsCramRoadmap } from "@/components/books/PhysicsBookOpening";
import { PhysicsBookWorkbench } from "@/components/books/PhysicsBookWorkbench";
import { chapterOpenings } from "@/components/books/physics-reader-data";
import {
  BiologyBookContents,
  BiologyMasterCheatSheet,
  BiologyStudyRoadmap,
} from "@/components/books/BiologyBookChrome";
import { BIOLOGY_COURSEBOOK_GUIDES } from "@/lib/data/g9-british-sem1/biology-coursebook-guide";
import {
  ChemistryBookContents,
  ChemistryMasterCheatSheet,
  ChemistryStudyRoadmap,
} from "@/components/books/ChemistryBookChrome";
import { CHEMISTRY_COURSEBOOK_GUIDES } from "@/lib/data/g9-british-sem1/chemistry-coursebook-guide";
import {
  MathBookContents,
  MathMasterCheatSheet,
  MathStudyRoadmap,
} from "@/components/books/MathBookChrome";
import { MATH_COURSEBOOK_GUIDES } from "@/lib/data/g9-british-sem1/math-coursebook-guide";
import { PhysicsWorksheet } from "@/components/study/PhysicsWorksheet";
import { PhysicsCramSheet } from "@/components/study/PhysicsCramSheet";
import { type StatusTone } from "@/components/ui/PillPrimitives";
import { useToast } from "@/components/ui/ToastProvider";
import { G9_BOOKS_CATALOG, bookPdfPath } from "@/lib/data/g9-british-sem1/books-catalog";
import { G9_EXAM_PREDICTIONS } from "@/lib/data/g9-british-sem1/exam-predictions";
import { getLessonEnhancement } from "@/lib/data/g9-british-sem1/lesson-enhancements";
import { useCryonexStore } from "@/lib/data/store";
import type { MasteryState, StudyObjective } from "@/lib/types/cryonex";
import { cn } from "@/lib/utils";

type StudioTab = "explanation" | "practice" | "pdf";

const MASTERY_TONE: Record<MasteryState, { tone: StatusTone; label: string }> = {
  exam_ready: { tone: "pass", label: "Exam-Ready" },
  shaky: { tone: "warn", label: "Learning" },
  leech: { tone: "fail", label: "Revisit" },
  untested: { tone: "neutral", label: "New" },
};

export default function BookStudioPage() {
  const params = useParams<{ bookId: string }>();
  const { toast } = useToast();
  const {
    objectives,
    completedExercises,
    toggleExercise,
    readLessons,
    toggleLessonRead,
  } = useCryonexStore();

  const book = useMemo(
    () =>
      G9_BOOKS_CATALOG.find((b) => b.id === params?.bookId) ?? G9_BOOKS_CATALOG[0],
    [params?.bookId],
  );
  const bookExists = G9_BOOKS_CATALOG.some((item) => item.id === params?.bookId);

  const objectiveById = useMemo(
    () => new Map(objectives.map((o) => [o.id, o])),
    [objectives],
  );

  const lessonList = useMemo(() => {
    const items: Array<{ chapterTitle: string; chapterPages: string; objective: StudyObjective }> = [];
    for (const ch of book.chapters) {
      for (const objId of ch.objectiveIds) {
        const obj = objectiveById.get(objId);
        if (obj) {
          items.push({
            chapterTitle: ch.title,
            chapterPages: ch.pages,
            objective: obj,
          });
        }
      }
    }
    if (items.length === 0) {
      for (const obj of objectives.filter((o) => o.subjectCode === book.subjectCode)) {
        items.push({
          chapterTitle: obj.unitName,
          chapterPages: obj.pages ?? "",
          objective: obj,
        });
      }
    }
    return items;
  }, [book, objectiveById, objectives]);

  const [selectedObjectiveId, setSelectedObjectiveId] = useState<string>(
    lessonList[0]?.objective.id ?? "",
  );
  const [activeTab, setActiveTab] = useState<StudioTab>("explanation");
  const [splitPdf, setSplitPdf] = useState(false);
  const { prefs, change } = useStudyPreferences();
  const focusMode = prefs.focus;
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [localPdfUrl, setLocalPdfUrl] = useState<string | null>(null);
  const [localPdfName, setLocalPdfName] = useState<string>("");
  const bundledPdfPath = bookPdfPath(book.id);
  const [hasBundledPdf, setHasBundledPdf] = useState(false);

  // Sync ?lesson=<objectiveId> without triggering Next.js Suspense bailout
  useEffect(() => {
    if (typeof window === "undefined") return;
    const requested = new URLSearchParams(window.location.search).get("lesson");
    if (requested && lessonList.some((item) => item.objective.id === requested)) {
      setSelectedObjectiveId(requested);
    }
  }, [lessonList]);

  useEffect(() => {
    let cancelled = false;
    fetch(bundledPdfPath, { method: "HEAD" })
      .then((res) => {
        const isPdf = res.headers.get("content-type")?.includes("application/pdf") ?? false;
        if (!cancelled) setHasBundledPdf(res.ok && isPdf);
      })
      .catch(() => {
        if (!cancelled) setHasBundledPdf(false);
      });
    return () => {
      cancelled = true;
    };
  }, [bundledPdfPath]);

  const pdfUrl = localPdfUrl ?? (hasBundledPdf ? bundledPdfPath : null);
  const pdfName = localPdfName || (hasBundledPdf ? `${book.id}.pdf` : "");

  useEffect(() => {
    if (!lessonList.some((item) => item.objective.id === selectedObjectiveId)) {
      setSelectedObjectiveId(lessonList[0]?.objective.id ?? "");
    }
  }, [lessonList, selectedObjectiveId]);

  useEffect(() => {
    return () => {
      if (localPdfUrl) {
        URL.revokeObjectURL(localPdfUrl);
      }
    };
  }, [localPdfUrl]);

  const activeIndex = useMemo(
    () => Math.max(0, lessonList.findIndex((i) => i.objective.id === selectedObjectiveId)),
    [lessonList, selectedObjectiveId],
  );
  const activeLesson = lessonList[activeIndex] ?? lessonList[0] ?? null;
  const prevLesson = activeIndex > 0 ? lessonList[activeIndex - 1] : null;
  const nextLesson = activeIndex < lessonList.length - 1 ? lessonList[activeIndex + 1] : null;

  const goToLesson = useCallback(
    (id: string) => {
      const url = new URL(window.location.href);
      url.searchParams.set("lesson", id);
      window.history.replaceState(window.history.state, "", url);
      setSelectedObjectiveId(id);
      window.scrollTo({ top: 0, behavior: "instant" });
      if (activeTab === "pdf" && !splitPdf) setActiveTab("explanation");
    },
    [activeTab, splitPdf],
  );

  // Alt+Left / Alt+Right keyboard navigation between lessons
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!e.altKey) return;
      if (e.key === "ArrowRight" && nextLesson) {
        e.preventDefault();
        goToLesson(nextLesson.objective.id);
      } else if (e.key === "ArrowLeft" && prevLesson) {
        e.preventDefault();
        goToLesson(prevLesson.objective.id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nextLesson, prevLesson, goToLesson]);

  const relatedPredictions = useMemo(() => {
    if (!activeLesson) return [];
    return G9_EXAM_PREDICTIONS.filter(
      (p) => p.objectiveId === activeLesson.objective.id,
    );
  }, [activeLesson]);

  function openBookSection(tab: StudioTab) {
    setActiveTab(tab);
    requestAnimationFrame(() => {
      const target = document.getElementById("book-reading-title");
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }

  function handlePdfUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== "application/pdf") {
      toast("Choose a PDF file.", "warn");
      return;
    }
    if (localPdfUrl) {
      URL.revokeObjectURL(localPdfUrl);
    }
    const url = URL.createObjectURL(file);
    setLocalPdfUrl(url);
    setLocalPdfName(file.name);
    setActiveTab("pdf");
    toast(`Loaded ${file.name} locally in this tab`, "pass");
  }

  const activeObj = activeLesson?.objective ?? null;
  const physics = book.subjectCode === "physics_0625";
  const biology = book.subjectCode === "biology_0610";
  const chemistry = book.subjectCode === "chemistry_0620";
  const math = book.subjectCode === "math_0580";
  const bookReadCount = lessonList.filter((l) => Boolean(readLessons[l.objective.id])).length;
  const bookReadPct =
    lessonList.length === 0 ? 0 : Math.round((bookReadCount / lessonList.length) * 100);

  const ReadingTitle = (physics || biology || chemistry || math) && !focusMode ? "h2" : "h1";

  if (!bookExists) {
    return <AppShell><div role="alert" className="mx-auto max-w-[900px] rounded-3xl border border-black/[0.08] bg-surface p-8"><h1 className="text-xl font-semibold">Book not found.</h1><p className="mt-2 text-sm text-ink-muted">This link does not match a book in the study catalog.</p><Link className="mt-4 inline-flex underline" href="/books">Browse books</Link></div></AppShell>;
  }

  return (
    <AppShell compact={focusMode}>
      <div className="mx-auto max-w-[1360px] space-y-3">
        {/* Top Utility Navigation */}
        <div className="book-toolbar flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/books"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition hover:bg-surface-subtle"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Library
            </Link>
            <span className="text-sm font-semibold">{SUBJECT_META[book.subjectCode].shortName}</span>
            {book.subjectCode === "physics_0625" && <a href="#physics-study-workshop" className="inline-flex rounded-full border border-physics-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink underline-offset-4 hover:underline">Physics workshop</a>}
            {physics && <Link href="/physics/worksheets#chapter-4" className="text-sm font-semibold underline underline-offset-4">Chapter Worksheets (Ch 4–8)</Link>}
            {biology && <Link href={`/biology/worksheets#chapter-${BIOLOGY_COURSEBOOK_GUIDES[activeObj?.id ?? ""]?.chapterNumber ?? 4}`} className="text-sm font-semibold text-[#00747d] underline underline-offset-4">Past-Paper Worksheets (Ch 4–7)</Link>}
            {chemistry && <Link href={`/chemistry/worksheets#chapter-${CHEMISTRY_COURSEBOOK_GUIDES[activeObj?.id ?? ""]?.chapterNumber ?? 3}`} className="text-sm font-semibold text-[#00747d] underline underline-offset-4">Past-Paper Worksheets (Ch 3–5)</Link>}
            {math && <Link href={`/math/worksheets#chapter-${MATH_COURSEBOOK_GUIDES[activeObj?.id ?? ""]?.chapterNumber ?? 3}`} className="text-sm font-semibold text-[#00747d] underline underline-offset-4">Past-Paper Worksheets (Ch 3 &amp; 5)</Link>}
            {math && <Link href="/math/worksheets#unit-5-school" className="text-sm font-semibold text-[#b32245] underline underline-offset-4">Unit 5 School WS (Q1–Q19)</Link>}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => change({ focus: !focusMode })}
              aria-pressed={focusMode}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                focusMode
                  ? "border-ink bg-ink text-surface"
                  : "border-black/[0.08] bg-surface text-ink hover:bg-surface-subtle",
              )}
            >
              {focusMode ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="xl:hidden">Exit focus</span>
                  <span className="hidden xl:inline">Show outline</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Focus mode
                </>
              )}
            </button>

            {pdfUrl ? (
              <button
                type="button"
                onClick={() => {
                  setSplitPdf((prev) => !prev);
                  if (activeTab === "pdf") setActiveTab("explanation");
                }}
                className={cn(
                  "hidden items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors lg:inline-flex",
                  splitPdf
                    ? "border-ink bg-ink text-surface"
                    : "border-black/[0.08] bg-surface text-ink hover:bg-surface-subtle",
                )}
              >
                <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
                {splitPdf ? "Exit split PDF" : "Split PDF"}
              </button>
            ) : null}

            {activeObj ? (
              <Link
                href={`/arena/${activeObj.id}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3.5 py-1.5 text-xs font-medium text-surface transition-colors hover:bg-ink/90"
              >
                <Swords className="h-3.5 w-3.5" aria-hidden="true" />
                Test yourself
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </div>

        {book.subjectCode === "physics_0625" && !focusMode && (
          <PhysicsCramRoadmap
            activeId={activeObj?.id}
            readLessons={readLessons}
            onSelect={goToLesson}
          />
        )}
        {biology && !focusMode && (
          <BiologyStudyRoadmap
            activeId={activeObj?.id}
            readLessons={readLessons}
            onSelect={goToLesson}
          />
        )}
        {chemistry && !focusMode && (
          <ChemistryStudyRoadmap
            activeId={activeObj?.id}
            readLessons={readLessons}
            onSelect={goToLesson}
          />
        )}
        {math && !focusMode && (
          <MathStudyRoadmap
            activeId={activeObj?.id}
            readLessons={readLessons}
            onSelect={goToLesson}
          />
        )}
        <details className="book-resources">
          <summary>
            {book.subjectCode === "physics_0625"
              ? "Formula sheet, textbook & syllabus"
              : biology
                ? "Master Biology cheat sheet, worksheets, textbook & syllabus"
                : chemistry
                  ? "Master Chemistry cheat sheet, worksheets, textbook & syllabus"
                  : math
                    ? "Master Mathematics cheat sheet, worksheets, textbook & syllabus"
                    : "Textbook, PDF & syllabus"}
          </summary>
          {book.subjectCode === "physics_0625" ? <>
            <Link href="/physics/worksheets#s4-q1" className="inline-flex items-center gap-2 py-2 text-sm font-semibold underline underline-offset-4">Physics exam worksheets 4–13 <ArrowRight size={14} aria-hidden/></Link>
            <PhysicsCramSheet />
          </> : biology ? <>
            <Link href="/biology/worksheets#chapter-4" className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-[#00747d] underline underline-offset-4">Biology Past-Paper Worksheets (Ch. 4–7) <ArrowRight size={14} aria-hidden/></Link>
            <BiologyMasterCheatSheet />
          </> : chemistry ? <>
            <Link href="/chemistry/worksheets#chapter-3" className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-[#00747d] underline underline-offset-4">Chemistry Past-Paper Worksheets (Ch. 3–5) <ArrowRight size={14} aria-hidden/></Link>
            <ChemistryMasterCheatSheet />
          </> : math ? <>
            <Link href="/math/worksheets#chapter-3" className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-[#00747d] underline underline-offset-4">Mathematics Past-Paper Worksheets (Ch. 3 &amp; 5) <ArrowRight size={14} aria-hidden/></Link>
            <MathMasterCheatSheet />
          </> : null}
          <div className="flex flex-col gap-4 pl-2 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted tabular-nums">
                <span className="font-semibold text-ink">{book.badgeCode}</span>
                <span>·</span>
                <span>
                  {bookReadCount} / {lessonList.length} lessons read ({bookReadPct}%)
                </span>
              </div>
              <h2
                dir={book.rtl ? "rtl" : "ltr"}
                className="mt-1 text-lg font-semibold leading-snug tracking-tight text-ink sm:text-xl"
              >
                {book.title}
              </h2>
              <p className="mt-0.5 text-xs text-ink-muted">
                {book.authorOrPublisher}
                {book.edition ? ` · ${book.edition}` : ""}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
            <a
              href={book.officialSyllabusUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
            >
              {book.subjectCode === "arabic_sa"
                ? "Saudi Portal"
                : book.subjectCode === "asl_ar" ? "Optional 0544 reference" : "Official syllabus"}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-black/[0.08] bg-surface-subtle px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-black/20">
                <FileUp className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                <span className="max-w-[180px] truncate">
                  {pdfName || "Attach local PDF"}
                </span>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handlePdfUpload}
                  className="sr-only"
                />
              </label>
              {pdfUrl ? (
                <button
                  type="button"
                  onClick={() => setActiveTab("pdf")}
                  className="rounded-lg bg-ink px-3 py-1.5 text-xs font-medium text-surface"
                >
                  Open PDF reader
                </button>
              ) : null}
              {book.freeResources?.slice(0, 1).map((res) => (
                <a
                  key={res.url}
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-black/[0.08] bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
                >
                  <span className="max-w-[180px] truncate">{res.label}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </details>

        <label className={cn("flex min-h-11 items-center gap-3", !splitPdf && "xl:hidden")}>
          <span className="shrink-0 text-sm font-semibold">{physics || biology || chemistry || math ? "Chapter" : "Lesson"}</span>
          <select className="min-h-11 min-w-0 flex-1 truncate rounded-xl border border-ink/15 bg-surface p-2.5 text-base font-medium text-ink"
            value={activeObj?.id} onChange={(e) => goToLesson(e.currentTarget.value)}>
            {lessonList.map(({objective: o}, i) => (
              <option key={o.id} value={o.id}>{readLessons[o.id] ? "✓ " : ""}{physics && chapterOpenings[o.id] ? chapterOpenings[o.id].number + ". " + chapterOpenings[o.id].title : biology && BIOLOGY_COURSEBOOK_GUIDES[o.id] ? BIOLOGY_COURSEBOOK_GUIDES[o.id].chapterNumber + ". " + BIOLOGY_COURSEBOOK_GUIDES[o.id].title : chemistry && CHEMISTRY_COURSEBOOK_GUIDES[o.id] ? CHEMISTRY_COURSEBOOK_GUIDES[o.id].chapterNumber + ". " + CHEMISTRY_COURSEBOOK_GUIDES[o.id].title : math && MATH_COURSEBOOK_GUIDES[o.id] ? "Ch. " + MATH_COURSEBOOK_GUIDES[o.id].chapterNumber + ": " + MATH_COURSEBOOK_GUIDES[o.id].title : (i+1) + ". " + o.title}</option>
            ))}
          </select>
        </label>

        {/* Lesson-First Studio Grid */}
        <div
          className={cn(
            "grid grid-cols-1 gap-5",
            focusMode || splitPdf
              ? ""
              : physics || biology || chemistry || math
                ? "xl:grid-cols-[224px_minmax(0,1fr)]"
                : "xl:grid-cols-[minmax(225px,29%)_minmax(0,1fr)]",
          )}
        >
          {/* Left Sticky Lesson Outline Rail (hidden in Focus Mode) */}
          {!focusMode && !splitPdf ? (
            <aside className="hidden min-w-0 xl:block">
              {book.subjectCode === "physics_0625" ? (
                <div className="sticky top-5 max-h-[calc(100dvh-40px)] overflow-y-auto">
                  <PhysicsBookContents lessons={lessonList.map(({ objective }) => ({ id: objective.id, read: Boolean(readLessons[objective.id]) }))}
                    active={activeObj?.id} go={goToLesson} />
                </div>
              ) : biology ? (
                <div className="sticky top-5 max-h-[calc(100dvh-40px)] overflow-y-auto">
                  <BiologyBookContents lessons={lessonList.map(({ objective }) => ({ id: objective.id, read: Boolean(readLessons[objective.id]) }))}
                    active={activeObj?.id} go={goToLesson} />
                </div>
              ) : chemistry ? (
                <div className="sticky top-5 max-h-[calc(100dvh-40px)] overflow-y-auto">
                  <ChemistryBookContents lessons={lessonList.map(({ objective }) => ({ id: objective.id, read: Boolean(readLessons[objective.id]) }))}
                    active={activeObj?.id} go={goToLesson} />
                </div>
              ) : math ? (
                <div className="sticky top-5 max-h-[calc(100dvh-40px)] overflow-y-auto">
                  <MathBookContents lessons={lessonList.map(({ objective }) => ({ id: objective.id, read: Boolean(readLessons[objective.id]) }))}
                    active={activeObj?.id} go={goToLesson} />
                </div>
              ) : <div className="sticky top-5 max-h-[calc(100dvh-40px)] overflow-y-auto rounded-2xl border border-ink/10 bg-white p-3">
                <div className="outline-heading" style={subjectInk(book.subjectCode)}>
                  <div>
                    <h2 className="text-xl font-bold tracking-tight">{SUBJECT_META[book.subjectCode].shortName}</h2>
                    <p className="mt-1 text-sm">{bookReadCount} of {lessonList.length} read</p>
                  </div>
                  <SubjectPlate code={book.subjectCode} />
                </div>

                <div className="mt-4 space-y-1">
                  {lessonList.map((item, idx) => {
                    const selected = item.objective.id === activeObj?.id;
                    const tone = MASTERY_TONE[item.objective.mastery];
                    const understood = Boolean(readLessons[item.objective.id]);
                    const enh = getLessonEnhancement(item.objective.id);

                    return (
                      <button
                        key={item.objective.id}
                        type="button"
                        onClick={() => goToLesson(item.objective.id)}
                        aria-current={selected ? "step" : undefined}
                        className="outline-entry"
                      >
                        <span>{understood ? <CheckCircle2 size={17} aria-label="Lesson understood" /> : idx+1}</span>
                        <div>
                          <p dir={item.objective.rtl ? "rtl" : "ltr"}>{item.objective.title}</p>
                          <small>{tone.label}{enh ? ` · ${enh.readingMinutes} min` : ""}</small>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>}
            </aside>
          ) : null}

          {/* Main Interactive Lesson & Practice Stage */}
          <article className={cn("min-w-0", physics && "physics-course", focusMode && !splitPdf && "mx-auto w-full max-w-4xl")}>
            {activeObj ? (
              <div className="studio-sheet rounded-2xl border border-ink/10 bg-surface p-4 sm:p-6 xl:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-medium text-ink-muted">
                    <span className={physics ? "max-sm:sr-only" : undefined}>{activeObj.syllabusCode}</span>{activeObj.pages && <><span className={physics ? "max-sm:hidden" : undefined}> · </span>{activeObj.pages}</>}
                  </p>
                  {/* Segmented 3-Way Studio Switcher */}
                  <div className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-black/[0.08] bg-surface-subtle p-1">
                    {(
                      [
                        { id: "explanation", label: "Learn" },
                        { id: "practice", label: "Practice" },
                        { id: "pdf", label: "PDF" },
                      ] as const
                    ).map((tab) => {
                      const active = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          aria-pressed={active}
                          className={cn(
                            "relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                            active ? "text-surface" : "text-ink-muted hover:text-ink",
                          )}
                        >
                          {active ? (
                            <motion.span
                              layoutId="book-studio-tab"
                              className="absolute inset-0 rounded-lg bg-ink"
                              transition={{ duration: 0.16, ease: "easeOut" }}
                            />
                          ) : null}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <ReadingTitle
                  id="book-reading-title"
                  tabIndex={-1}
                  className={cn(
                    "scroll-mt-20 font-bold leading-tight tracking-tight",
                    (physics || biology || chemistry || math) && activeTab === "explanation"
                      ? "sr-only"
                      : "mt-4 text-2xl sm:text-[29px]",
                  )}
                  dir={activeObj.rtl ? "rtl" : "ltr"}
                >
                  {activeObj.title}
                </ReadingTitle>

                {/* Split-screen wrapper on desktop when Split PDF is toggled */}
                <div
                  className={cn(
                    physics ? "mt-1 sm:mt-5" : "mt-5",
                    splitPdf && pdfUrl && activeTab !== "pdf"
                      ? "grid gap-6 lg:grid-cols-2"
                      : "",
                  )}
                >
                  <div className="min-w-0">
                    {/* Tab 1: Guided 4-Stage Interactive Explanation */}
                    {(physics || activeTab === "explanation") ? (
                      <div hidden={activeTab !== "explanation"}>
                        <InteractiveLessonView key={activeObj.id}
                          objective={activeObj}
                          completedExercises={completedExercises}
                          onToggleExercise={(key) => {
                            const wasDone = Boolean(completedExercises[key]);
                            toggleExercise(key);
                            toast(
                              wasDone ? "Exercise unchecked" : "Textbook exercise checked off",
                              wasDone ? "default" : "pass",
                            );
                          }}
                          onWorksheet={physics ? () => openBookSection("practice") : undefined}
                          isRead={Boolean(readLessons[activeObj.id])}
                          onToggleRead={(id) => {
                            const wasRead = Boolean(readLessons[id]);
                            toggleLessonRead(id);
                            toast(
                              wasRead ? "Marked as unread" : "Lesson marked understood",
                              wasRead ? "default" : "pass",
                            );
                          }}
                        />
                      </div>
                    ) : null}

                    {/* Tab 2: Practice questions */}
                    {physics ? (
                      <div hidden={activeTab !== "practice"}>
                        <div className="mb-4 flex flex-wrap items-center gap-4">
                          <Link className="inline-flex min-h-11 items-center font-semibold text-physics-accent underline underline-offset-4"
                            href={`/physics/worksheets#chapter-${chapterOpenings[activeObj.id]?.number ?? 4}`}>
                            Open dedicated Chapter {chapterOpenings[activeObj.id]?.number ?? 4} Past-Paper Worksheet
                          </Link>
                          <Link className="inline-flex min-h-11 items-center text-sm text-ink-muted underline underline-offset-4 hover:text-ink"
                            href={`/physics/worksheets#s${chapterOpenings[activeObj.id]?.sheet ?? 8}-q${chapterOpenings[activeObj.id]?.card ?? 1}`}>
                            School worksheets 4–13 archive
                          </Link>
                        </div>
                        <PhysicsWorksheet key={activeObj.id} variants={activeObj.variants} extra={relatedPredictions} />
                      </div>
                    ) : activeTab === "practice" ? (
                      <div dir={activeObj.rtl ? "rtl" : "ltr"} className="space-y-5">
                        {biology && (
                          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#00747d]/25 bg-[#00747d]/[0.06] px-4 py-3">
                            <p className="text-sm font-semibold text-ink">
                              Chapter {BIOLOGY_COURSEBOOK_GUIDES[activeObj.id]?.chapterNumber ?? 4} Past-Paper Worksheet (MCQs + Paper 4 Extended + Fish Audio)
                            </p>
                            <Link
                              href={`/biology/worksheets#chapter-${BIOLOGY_COURSEBOOK_GUIDES[activeObj.id]?.chapterNumber ?? 4}`}
                              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-surface transition hover:bg-[#00747d]"
                            >
                              Open Worksheet
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        )}
                        {chemistry && (
                          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#00747d]/25 bg-[#00747d]/[0.06] px-4 py-3">
                            <p className="text-sm font-semibold text-ink">
                              Chapter {CHEMISTRY_COURSEBOOK_GUIDES[activeObj.id]?.chapterNumber ?? 3} Past-Paper Worksheet (MCQs + Paper 4 Extended + Fish Audio)
                            </p>
                            <Link
                              href={`/chemistry/worksheets#chapter-${CHEMISTRY_COURSEBOOK_GUIDES[activeObj.id]?.chapterNumber ?? 3}`}
                              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-surface transition hover:bg-[#00747d]"
                            >
                              Open Worksheet
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        )}
                        {math && (
                          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#00747d]/25 bg-[#00747d]/[0.06] px-4 py-3">
                            <p className="text-sm font-semibold text-ink">
                              Chapter {MATH_COURSEBOOK_GUIDES[activeObj.id]?.chapterNumber ?? 3} Past-Paper Worksheet (Paper 2 Non-Calc + Paper 4 Extended + Fish Audio)
                            </p>
                            <Link
                              href={`/math/worksheets#chapter-${MATH_COURSEBOOK_GUIDES[activeObj.id]?.chapterNumber ?? 3}`}
                              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-surface transition hover:bg-[#00747d]"
                            >
                              Open Worksheet
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        )}
                        <p className="text-xs leading-relaxed text-ink-muted">
                          Practice marks are for self-checking, not an official mark scheme.
                        </p>

                        <div className="divide-y divide-black/[0.07]">
                          {activeObj.variants.map((variant, idx) => {
                            const showHint = Boolean(revealedHints[variant.id]);
                            return (
                              <div key={variant.id} className="py-5 first:pt-1 last:pb-1">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex items-center gap-2">
                                    <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[10px] font-semibold text-surface">
                                      Practice Q{idx + 1}
                                    </span>
                                    <span className="rounded-full border border-black/[0.08] bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] text-ink">
                                      [{variant.marks} Marks]
                                    </span>
                                    <span className="font-mono text-[11px] text-ink-muted">
                                      {variant.commandWord}
                                    </span>
                                  </div>

                                  <Link
                                    href={`/arena/${activeObj.id}`}
                                    className="inline-flex items-center gap-1 rounded-full bg-ink px-3.5 py-1.5 text-xs font-medium text-surface transition hover:bg-ink/90"
                                  >
                                    Solve &amp; Grade in Arena
                                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                  </Link>
                                </div>

                                <div className="mt-3 text-sm leading-relaxed text-ink sm:text-[15.5px]">
                                  <MathText text={variant.promptMd} />
                                </div>

                                <div className="mt-3">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setRevealedHints((prev) => ({
                                        ...prev,
                                        [variant.id]: !prev[variant.id],
                                      }))
                                    }
                                    className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-surface-subtle px-3 py-1.5 text-xs font-medium text-ink transition hover:bg-canvas"
                                  >
                                    <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                    {showHint ? "Hide Hint & Mark Breakdown" : "Check Hint & Mark Structure"}
                                  </button>
                                </div>

                                {showHint ? (
                                  <div className="mt-3 space-y-2 rounded-[16px] bg-surface-subtle p-4 text-xs text-ink-muted">
                                    <p>
                                      <strong className="text-ink">Scalpel Hint:</strong>{" "}
                                      <MathText text={variant.scalpelHint} />
                                    </p>
                                    <p className="pt-1">{variant.marks} practice marks. Check your reasoning against your notes after attempting.</p>
                                  </div>
                                ) : null}
                              </div>
                            );
                          })}
                        </div>

                        {relatedPredictions.length > 0 ? (
                          <div className="border-t border-black/[0.07] pt-5">
                            <p className="text-sm font-semibold text-ink">
                              Extra practice for this lesson
                            </p>
                            <div className="mt-3 space-y-3">
                              {relatedPredictions.map((pred) => (
                                <div
                                  key={pred.id}
                                  className="rounded-[18px] bg-surface-subtle p-4"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs font-semibold text-ink">
                                      {pred.title}
                                    </span>
                                    <span className="shrink-0 font-mono text-[11px] font-semibold text-ink-muted">
                                      {pred.marks} marks
                                    </span>
                                  </div>
                                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                                    <MathText text={pred.predictedPromptMd} />
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : null}
                      </div>
                    ) : null}

                    {/* Tab 3: Private Local PDF Reader */}
                    {activeTab === "pdf" ? (
                      <div>
                        {pdfUrl ? (
                          <div className="space-y-3">
                            <div className="flex items-center justify-between rounded-2xl bg-surface-subtle px-4 py-2.5 text-xs">
                              <span className="font-medium text-ink">
                                Viewing local PDF: {pdfName}
                              </span>
                              <span className="text-ink-muted">
                                Target pages: {activeObj.pages || activeLesson?.chapterPages}
                              </span>
                            </div>
                            <iframe
                              src={pdfUrl}
                              title={pdfName}
                              className="h-[640px] w-full rounded-[20px] border border-black/[0.08] bg-surface"
                            />
                          </div>
                        ) : (
                          <div className="rounded-[22px] border border-dashed border-black/15 bg-surface-subtle p-10 text-center">
                            <BookOpen className="mx-auto h-8 w-8 text-ink-subtle" aria-hidden="true" />
                            <h3 className="mt-3 text-base font-semibold text-ink">
                              Open your own textbook PDF side-by-side
                            </h3>
                            <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-ink-muted">
                              Cryonex never hosts copyrighted textbook PDFs. Attach your personal copy of{" "}
                              <strong>{book.title}</strong> here to read alongside your synced lessons, or place your PDF at{" "}
                              <code className="font-mono">public/books/{book.id}.pdf</code> and reload.
                            </p>
                            <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-medium text-surface transition hover:bg-ink/90">
                              <FileUp className="h-4 w-4" aria-hidden="true" />
                              Choose PDF from device
                              <input
                                type="file"
                                accept="application/pdf"
                                onChange={handlePdfUpload}
                                className="sr-only"
                              />
                            </label>
                          </div>
                        )}
                      </div>
                    ) : null}
                  </div>

                  {/* Side-by-side PDF column on desktop */}
                  {splitPdf && pdfUrl && activeTab !== "pdf" ? (
                    <div className="hidden space-y-2 border-l border-black/[0.07] pl-6 lg:block">
                      <div className="flex items-center justify-between text-xs text-ink-muted">
                        <span className="truncate font-medium text-ink">{pdfName}</span>
                        <span>{activeObj.pages || activeLesson?.chapterPages}</span>
                      </div>
                      <iframe
                        src={pdfUrl}
                        title={pdfName}
                        className="sticky top-6 h-[680px] w-full rounded-[18px] border border-black/[0.08] bg-surface"
                      />
                    </div>
                  ) : null}
                </div>

                {/* Prev / Next Lesson & Active Recall Footer */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.07] pt-5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={!prevLesson}
                      onClick={() => prevLesson && goToLesson(prevLesson.objective.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-surface px-3.5 py-2 text-xs font-medium text-ink transition hover:bg-surface-subtle disabled:pointer-events-none disabled:opacity-40"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      Previous lesson
                    </button>
                    <button
                      type="button"
                      disabled={!nextLesson}
                      onClick={() => nextLesson && goToLesson(nextLesson.objective.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-surface px-3.5 py-2 text-xs font-medium text-ink transition hover:bg-surface-subtle disabled:pointer-events-none disabled:opacity-40"
                    >
                      Next lesson
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <Link
                    href={`/arena/${activeObj.id}`}
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-surface transition hover:bg-ink/90"
                  >
                    <Swords className="h-4 w-4" aria-hidden="true" />
                    Begin Active Recall Drill
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : null}
          </article>
        </div>
        {book.subjectCode === "physics_0625" && <PhysicsBookWorkbench onRead={()=>openBookSection("explanation")}/>}
      </div>
    </AppShell>
  );
}
