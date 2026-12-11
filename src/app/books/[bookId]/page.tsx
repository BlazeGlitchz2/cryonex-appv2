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
  Sparkles,
  Swords,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { MathText } from "@/components/math/MathText";
import InteractiveLessonView from "@/components/study/InteractiveLessonView";
import { PhysicsCramSheet } from "@/components/study/PhysicsCramSheet";
import { StatusBadge, type StatusTone } from "@/components/ui/PillPrimitives";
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
  shaky: { tone: "warn", label: "Shaky" },
  leech: { tone: "fail", label: "Leech" },
  untested: { tone: "neutral", label: "Untested" },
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
  const [focusMode, setFocusMode] = useState(false);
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
      setSelectedObjectiveId(id);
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

  function handlePdfUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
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
  const bookReadCount = lessonList.filter((l) => Boolean(readLessons[l.objective.id])).length;
  const bookReadPct =
    lessonList.length === 0 ? 0 : Math.round((bookReadCount / lessonList.length) * 100);

  return (
    <AppShell compact={focusMode}>
      <div className="mx-auto max-w-[1360px] space-y-5">
        {/* Top Utility Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/books"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition hover:bg-surface-subtle"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All Books
            </Link>
            <StatusBadge status="synced" label={`AH-AC-FM-081 · ${book.badgeCode}`} />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFocusMode((prev) => !prev)}
              className={cn(
                "hidden items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition lg:inline-flex",
                focusMode
                  ? "border-ink bg-ink text-surface"
                  : "border-black/[0.08] bg-surface text-ink hover:bg-surface-subtle",
              )}
            >
              {focusMode ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Show Outline
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Focus Mode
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
                  "hidden items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition lg:inline-flex",
                  splitPdf
                    ? "border-ink bg-ink text-surface"
                    : "border-black/[0.08] bg-surface text-ink hover:bg-surface-subtle",
                )}
              >
                <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
                {splitPdf ? "Exit Split PDF" : "Split PDF"}
              </button>
            ) : null}

            <a
              href={book.officialSyllabusUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-muted transition hover:text-ink"
            >
              {book.subjectCode === "arabic_sa"
                ? "Saudi Portal"
                : "Official Syllabus"}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {activeObj ? (
              <Link
                href={`/arena/${activeObj.id}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-surface transition hover:bg-ink/90"
              >
                <Swords className="h-3.5 w-3.5" aria-hidden="true" />
                Begin Active Drill
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </div>

        {/* Sleek Top Book Strip (keeps Lessons first without burying them) */}
        <section
          className="book-spine-shadow relative overflow-hidden rounded-[22px] border border-black/[0.08] px-5 py-4 sm:px-6"
          style={{ backgroundColor: book.coverBg }}
        >
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-3.5 border-r border-black/[0.1]"
            style={{ backgroundColor: book.spineColor }}
          />
          <div className="flex flex-col gap-4 pl-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex rounded-full border border-black/[0.08] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink"
                  style={{ backgroundColor: book.coverAccent }}
                >
                  {book.badgeCode}
                </span>
                <span className="font-mono text-[11px] font-medium text-ink-muted tabular-nums">
                  {bookReadCount} / {lessonList.length} lessons understood ({bookReadPct}%)
                </span>
              </div>
              <h1
                dir={book.rtl ? "rtl" : "ltr"}
                className="mt-1.5 text-lg font-bold leading-snug tracking-tight text-ink sm:text-xl"
              >
                {book.title}
              </h1>
              <p className="mt-0.5 text-xs text-ink-muted">
                {book.authorOrPublisher}
                {book.edition ? ` · ${book.edition}` : ""}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/[0.12] bg-surface/90 px-3.5 py-2 text-xs font-medium text-ink transition hover:border-ink">
                <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="max-w-[180px] truncate">
                  {pdfName || "Attach Local PDF"}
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
                  className="rounded-full bg-ink px-3.5 py-2 text-xs font-medium text-surface"
                >
                  Open PDF Reader
                </button>
              ) : null}
              {book.freeResources?.slice(0, 1).map((res) => (
                <a
                  key={res.url}
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-surface/80 px-3.5 py-2 text-xs font-medium text-ink-muted transition hover:text-ink"
                >
                  <span className="max-w-[180px] truncate">{res.label}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {book.subjectCode === "physics_0625" ? <PhysicsCramSheet /> : null}

        {/* Mobile Quick Lesson Switcher Strip */}
        <div className="flex gap-2 overflow-x-auto pb-1 lg:hidden">
          {lessonList.map((item, idx) => {
            const selected = item.objective.id === activeObj?.id;
            const understood = Boolean(readLessons[item.objective.id]);
            return (
              <button
                key={item.objective.id}
                type="button"
                onClick={() => goToLesson(item.objective.id)}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                  selected
                    ? "border-ink bg-ink text-surface"
                    : "border-black/[0.08] bg-surface text-ink",
                )}
              >
                {understood ? (
                  <CheckCircle2
                    className={cn(
                      "h-3.5 w-3.5 shrink-0",
                      selected ? "text-status-synced" : "text-status-pass",
                    )}
                    aria-hidden="true"
                  />
                ) : null}
                <span className="font-mono text-[11px]">{idx + 1}.</span>
                <span className="max-w-[165px] truncate">{item.objective.title}</span>
              </button>
            );
          })}
        </div>

        {/* Lesson-First Studio Grid */}
        <div
          className={cn(
            "grid grid-cols-1 gap-6",
            focusMode ? "" : "lg:grid-cols-12",
          )}
        >
          {/* Left Sticky Lesson Outline Rail (hidden in Focus Mode) */}
          {!focusMode ? (
            <aside className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-6 rounded-[24px] border border-black/[0.07] bg-surface p-4">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-sm font-semibold text-ink">
                    Lessons in this book
                  </h2>
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {bookReadCount}/{lessonList.length} read
                  </span>
                </div>

                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.06]">
                  <div
                    className="h-full rounded-full bg-ink transition-all duration-300"
                    style={{ width: `${bookReadPct}%` }}
                  />
                </div>

                <div className="mt-3.5 space-y-2">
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
                        dir={item.objective.rtl ? "rtl" : "ltr"}
                        className={cn(
                          "w-full rounded-[16px] border p-3 text-left transition",
                          selected
                            ? "border-ink bg-ink text-surface"
                            : "border-black/[0.07] bg-surface-subtle text-ink hover:border-black/20",
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1.5 font-mono text-[11px] font-medium",
                              selected ? "text-surface/80" : "text-ink-muted",
                            )}
                          >
                            {understood ? (
                              <CheckCircle2
                                className={cn(
                                  "h-3.5 w-3.5 shrink-0",
                                  selected ? "text-status-synced" : "text-status-pass",
                                )}
                                aria-label="Lesson understood"
                              />
                            ) : null}
                            {idx + 1}. {item.objective.syllabusCode}
                            {item.objective.pages ? ` · ${item.objective.pages}` : ""}
                          </span>
                          {!selected ? (
                            <StatusBadge status={tone.tone} label={tone.label} />
                          ) : null}
                        </div>
                        <p className="mt-1 text-sm font-semibold leading-snug">
                          {item.objective.title}
                        </p>
                        {enh ? (
                          <p
                            dir="ltr"
                            className={cn(
                              "mt-1 font-mono text-[10.5px]",
                              selected ? "text-surface/70" : "text-ink-subtle",
                            )}
                          >
                            ~{enh.readingMinutes} min study · 2 quick checks
                          </p>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>
          ) : null}

          {/* Main Interactive Lesson & Practice Stage */}
          <main
            className={cn(
              "space-y-4",
              focusMode ? "mx-auto w-full max-w-4xl" : "lg:col-span-8",
            )}
          >
            {activeObj ? (
              <div className="rounded-[26px] border border-black/[0.07] bg-surface p-5 sm:p-8">
                {/* Lesson Header + 3-way pill bar */}
                <div className="flex flex-col gap-4 border-b border-black/[0.07] pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div dir={activeObj.rtl ? "rtl" : "ltr"} className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-black/[0.08] bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink">
                        {activeObj.syllabusCode}
                      </span>
                      {activeObj.pages ? (
                        <span className="rounded-full border border-black/[0.08] bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                          {activeObj.pages}
                        </span>
                      ) : null}
                      {activeObj.pastPaperFrequency ? (
                        <StatusBadge
                          status={
                            activeObj.pastPaperFrequency.rating === "Very High"
                              ? "fail"
                              : "warn"
                          }
                          label={`${activeObj.pastPaperFrequency.pct}% Exam Frequency`}
                        />
                      ) : null}
                    </div>
                    <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-ink sm:text-[26px]">
                      {activeObj.title}
                    </h2>
                    <p className="mt-1 text-xs text-ink-muted">
                      {activeLesson?.chapterTitle}
                    </p>
                  </div>

                  {/* Framer Motion 3-Way Studio Switcher */}
                  <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-black/[0.08] bg-surface-subtle p-1">
                    {(
                      [
                        { id: "explanation", label: "Lesson Guide" },
                        { id: "practice", label: "Practice Questions" },
                        { id: "pdf", label: "PDF Reader" },
                      ] as const
                    ).map((tab) => {
                      const active = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          className={cn(
                            "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                            active ? "text-surface" : "text-ink-muted hover:text-ink",
                          )}
                        >
                          {active ? (
                            <motion.span
                              layoutId="book-studio-tab"
                              className="absolute inset-0 rounded-full bg-ink"
                              transition={{ type: "spring", stiffness: 420, damping: 34 }}
                            />
                          ) : null}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Split-screen wrapper on desktop when Split PDF is toggled */}
                <div
                  className={cn(
                    "mt-6",
                    splitPdf && pdfUrl && activeTab !== "pdf"
                      ? "grid gap-6 lg:grid-cols-2"
                      : "",
                  )}
                >
                  <div>
                    {/* Tab 1: Guided 4-Stage Interactive Explanation */}
                    {activeTab === "explanation" ? (
                      <InteractiveLessonView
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
                    ) : null}

                    {/* Tab 2: Practice Questions & Past-Paper Predictions */}
                    {activeTab === "practice" ? (
                      <div dir={activeObj.rtl ? "rtl" : "ltr"} className="space-y-5">
                        {activeObj.pastPaperFrequency ? (
                          <div className="rounded-[18px] border-l-[3px] border-l-status-fail bg-math-bg/45 px-4 py-3.5">
                            <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                              Past-Paper Likelihood: {activeObj.pastPaperFrequency.pct}% (
                              {activeObj.pastPaperFrequency.rating})
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                              {activeObj.pastPaperFrequency.pattern}
                            </p>
                          </div>
                        ) : null}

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
                                    <div className="flex flex-wrap gap-1.5 pt-1">
                                      {variant.rubric.map((r, rIdx) => (
                                        <span
                                          key={rIdx}
                                          className="rounded-full border border-black/[0.08] bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink"
                                        >
                                          [{r.code}] {r.description}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                ) : null}
                              </div>
                            );
                          })}
                        </div>

                        {relatedPredictions.length > 0 ? (
                          <div className="border-t border-black/[0.07] pt-5">
                            <p className="text-sm font-semibold text-ink">
                              Predicted Semester 1 exam variants for this lesson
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
                                    <span className="font-mono text-[11px] font-semibold text-status-fail">
                                      {pred.probabilityPct}% Likely · {pred.marks}m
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
          </main>
        </div>
      </div>
    </AppShell>
  );
}
