"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckSquare,
  ExternalLink,
  FileUp,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Square,
  Swords,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { MathText } from "@/components/math/MathText";
import { StatusBadge, type StatusTone } from "@/components/ui/PillPrimitives";
import { G9_BOOKS_CATALOG } from "@/lib/data/g9-british-sem1/books-catalog";
import { G9_EXAM_PREDICTIONS } from "@/lib/data/g9-british-sem1/exam-predictions";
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
  const { objectives, completedExercises, toggleExercise } = useCryonexStore();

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
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [localPdfUrl, setLocalPdfUrl] = useState<string | null>(null);
  const [localPdfName, setLocalPdfName] = useState<string>("");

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

  const activeLesson = useMemo(
    () =>
      lessonList.find((item) => item.objective.id === selectedObjectiveId) ??
      lessonList[0] ??
      null,
    [lessonList, selectedObjectiveId],
  );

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
  }

  const activeObj = activeLesson?.objective ?? null;

  return (
    <AppShell>
      <div className="mx-auto max-w-[1360px] space-y-5">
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
            <a
              href={book.officialSyllabusUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-muted transition hover:text-ink"
            >
              Official Cambridge Syllabus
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

        {/* 34% / 66% Asymmetric Book & Lesson Studio */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Rail: Book Cover + PDF Companion + Lesson List */}
          <aside className="space-y-4 lg:col-span-4">
            {/* Tactile Book Cover Card */}
            <div
              className="relative overflow-hidden rounded-[24px] border border-black/[0.08] p-5"
              style={{ backgroundColor: book.coverBg }}
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-3.5 border-r border-black/[0.08]"
                style={{ backgroundColor: book.spineColor }}
              />
              <div className="pl-3">
                <span
                  className="inline-flex rounded-full border border-black/[0.08] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink"
                  style={{ backgroundColor: book.coverAccent }}
                >
                  {book.badgeCode}
                </span>
                <h1
                  dir={book.rtl ? "rtl" : "ltr"}
                  className="mt-2.5 text-xl font-bold leading-snug tracking-tight text-ink"
                >
                  {book.title}
                </h1>
                <p className="mt-1 text-xs text-ink-muted">
                  {book.authorOrPublisher}
                  {book.edition ? ` · ${book.edition}` : ""}
                </p>

                {/* Local PDF Companion Upload */}
                <div className="mt-4 rounded-[16px] border border-black/[0.08] bg-surface/85 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-ink">
                      Your Textbook PDF
                    </span>
                    {localPdfUrl ? (
                      <button
                        type="button"
                        onClick={() => setActiveTab("pdf")}
                        className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-medium text-surface"
                      >
                        View PDF
                      </button>
                    ) : null}
                  </div>
                  <label className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-full border border-dashed border-black/20 bg-surface-subtle px-3 py-2 text-xs font-medium text-ink transition hover:border-ink">
                    <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="truncate">
                      {localPdfName || "Open Your Local PDF (Browser-Only)"}
                    </span>
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={handlePdfUpload}
                      className="sr-only"
                    />
                  </label>
                  <p className="mt-1.5 text-[10px] text-ink-subtle">
                    Stays 100% local in your browser tab — never uploaded or shared.
                  </p>
                </div>
              </div>
            </div>

            {/* Lessons / Chapters Selector */}
            <div className="rounded-[24px] border border-black/[0.07] bg-surface p-4">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                  Lessons in This Book ({lessonList.length})
                </h2>
              </div>

              <div className="mt-3 space-y-2">
                {lessonList.map((item, idx) => {
                  const selected = item.objective.id === activeObj?.id;
                  const tone = MASTERY_TONE[item.objective.mastery];
                  return (
                    <button
                      key={item.objective.id}
                      type="button"
                      onClick={() => {
                        setSelectedObjectiveId(item.objective.id);
                        if (activeTab === "pdf") setActiveTab("explanation");
                      }}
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
                            "font-mono text-[11px] font-medium",
                            selected ? "text-surface/75" : "text-ink-muted",
                          )}
                        >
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
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Right Stage: Full Explanation + Practice Questions + PDF Reader */}
          <main className="space-y-4 lg:col-span-8">
            {activeObj ? (
              <div className="rounded-[26px] border border-black/[0.07] bg-surface p-5 sm:p-7">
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
                    <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-ink">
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
                        { id: "explanation", label: "Full Explanation" },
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

                {/* Tab 1: Full Explanation */}
                {activeTab === "explanation" ? (
                  <div dir={activeObj.rtl ? "rtl" : "ltr"} className="mt-5 space-y-5">
                    {activeObj.explanation ? (
                      <>
                        <section className="rounded-[20px] border border-black/[0.07] bg-surface-subtle p-5">
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                            Lesson Breakdown
                          </h3>
                          <div className="mt-2 text-sm leading-relaxed text-ink sm:text-[15px]">
                            <MathText text={activeObj.explanation.overview} />
                          </div>
                        </section>

                        <section className="rounded-[20px] border border-black/[0.07] bg-surface p-5">
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                            Key Rules &amp; Mark-Scheme Facts
                          </h3>
                          <ul className="mt-3 space-y-2.5">
                            {activeObj.explanation.keyPoints.map((pt, i) => (
                              <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                                <span className="min-w-0 flex-1">
                                  <MathText text={pt} />
                                </span>
                              </li>
                            ))}
                          </ul>
                        </section>

                        <section className="rounded-[20px] border border-physics-border bg-physics-bg/45 p-5">
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink">
                            Step-by-Step Worked Example
                          </h3>
                          <div className="mt-2 text-sm font-medium text-ink">
                            <MathText text={activeObj.explanation.workedExample.problem} />
                          </div>
                          <ol className="mt-3 space-y-2">
                            {activeObj.explanation.workedExample.steps.map((step, idx) => (
                              <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-muted">
                                <span className="font-mono font-semibold text-ink">
                                  {idx + 1}.
                                </span>
                                <span className="min-w-0 flex-1">
                                  <MathText text={step} />
                                </span>
                              </li>
                            ))}
                          </ol>
                          <div className="mt-3.5 rounded-2xl border border-black/[0.08] bg-surface px-4 py-2.5 text-sm font-semibold text-ink">
                            <MathText
                              text={`Final Answer: ${activeObj.explanation.workedExample.finalAnswer}`}
                            />
                          </div>
                        </section>
                      </>
                    ) : (
                      <div className="rounded-[20px] border border-black/[0.07] bg-surface-subtle p-5 text-sm text-ink">
                        <MathText text={activeObj.sniperCard.formulaOrDefinition} />
                      </div>
                    )}

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-[20px] border border-status-warn/25 bg-status-warn-bg/55 p-4">
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-status-warn">
                          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                          1 Common Examiner Trap
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink">
                          <MathText text={activeObj.sniperCard.commonTrap} />
                        </p>
                      </div>
                      <div className="rounded-[20px] border border-english-border bg-english-bg/60 p-4">
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                          <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                          Memory Hook
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink">
                          {activeObj.explanation?.memoryHook ??
                            activeObj.sniperCard.commandWordHint}
                        </p>
                      </div>
                    </div>

                    {activeObj.exercises && activeObj.exercises.length > 0 ? (
                      <section className="rounded-[20px] border border-black/[0.07] bg-surface-subtle p-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                          Exact Textbook Exercises Checklist
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {activeObj.exercises.map((ex) => {
                            const key = `${activeObj.id}:${ex}`;
                            const checked = Boolean(completedExercises[key]);
                            return (
                              <button
                                key={ex}
                                type="button"
                                onClick={() => toggleExercise(key)}
                                className={cn(
                                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs transition",
                                  checked
                                    ? "border-ink bg-ink text-surface"
                                    : "border-black/[0.08] bg-surface text-ink hover:border-black/20",
                                )}
                              >
                                {checked ? (
                                  <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />
                                ) : (
                                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                                )}
                                {ex}
                              </button>
                            );
                          })}
                        </div>
                      </section>
                    ) : null}
                  </div>
                ) : null}

                {/* Tab 2: Practice Questions & Past-Paper Predictions */}
                {activeTab === "practice" ? (
                  <div dir={activeObj.rtl ? "rtl" : "ltr"} className="mt-5 space-y-4">
                    {activeObj.pastPaperFrequency ? (
                      <div className="rounded-[20px] border border-math-border bg-math-bg/55 p-4">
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

                    {activeObj.variants.map((variant, idx) => {
                      const showHint = Boolean(revealedHints[variant.id]);
                      return (
                        <div
                          key={variant.id}
                          className="rounded-[20px] border border-black/[0.08] bg-surface-subtle p-5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[10px] font-semibold text-surface">
                                Practice Q{idx + 1}
                              </span>
                              <span className="rounded-full border border-black/[0.08] bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink">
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

                          <div className="mt-3 text-sm leading-relaxed text-ink sm:text-[15px]">
                            <MathText text={variant.promptMd} />
                          </div>

                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedHints((prev) => ({
                                  ...prev,
                                  [variant.id]: !prev[variant.id],
                                }))
                              }
                              className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-surface px-3 py-1.5 text-xs font-medium text-ink transition hover:bg-canvas"
                            >
                              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              {showHint ? "Hide Hint & Mark Breakdown" : "Check Hint & Mark Structure"}
                            </button>
                          </div>

                          {showHint ? (
                            <div className="mt-3 space-y-2 rounded-[16px] border border-black/[0.08] bg-surface p-3.5 text-xs text-ink-muted">
                              <p>
                                <strong className="text-ink">Scalpel Hint:</strong>{" "}
                                <MathText text={variant.scalpelHint} />
                              </p>
                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {variant.rubric.map((r, rIdx) => (
                                  <span
                                    key={rIdx}
                                    className="rounded-full border border-black/[0.08] bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] text-ink"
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

                    {relatedPredictions.length > 0 ? (
                      <div className="rounded-[20px] border border-black/[0.08] bg-surface p-4">
                        <p className="text-xs font-semibold text-ink">
                          Predicted Semester 1 Exam Variants for This Lesson
                        </p>
                        <div className="mt-2.5 space-y-2">
                          {relatedPredictions.map((pred) => (
                            <div
                              key={pred.id}
                              className="rounded-2xl border border-black/[0.07] bg-surface-subtle p-3.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold text-ink">
                                  {pred.title}
                                </span>
                                <span className="font-mono text-[11px] font-semibold text-status-fail">
                                  {pred.probabilityPct}% Likely · {pred.marks}m
                                </span>
                              </div>
                              <p className="mt-1.5 text-xs text-ink-muted">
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
                  <div className="mt-5">
                    {localPdfUrl ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between rounded-2xl border border-black/[0.07] bg-surface-subtle px-4 py-2.5 text-xs">
                          <span className="font-medium text-ink">
                            Viewing local PDF: {localPdfName}
                          </span>
                          <span className="text-ink-muted">
                            Target pages: {activeObj.pages || activeLesson?.chapterPages}
                          </span>
                        </div>
                        <iframe
                          src={localPdfUrl}
                          title={localPdfName}
                          className="h-[620px] w-full rounded-[20px] border border-black/[0.08] bg-surface"
                        />
                      </div>
                    ) : (
                      <div className="rounded-[22px] border border-dashed border-black/15 bg-surface-subtle p-10 text-center">
                        <BookOpen className="mx-auto h-8 w-8 text-ink-subtle" aria-hidden="true" />
                        <h3 className="mt-3 text-base font-semibold text-ink">
                          Open Your Own Textbook PDF Side-by-Side
                        </h3>
                        <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-ink-muted">
                          Cryonex never hosts or redistributes copyrighted textbook PDFs. Attach your personal copy of{" "}
                          <strong>{book.title}</strong> here to read it inside your browser tab alongside the synced study list and exercises.
                        </p>
                        <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-medium text-surface transition hover:bg-ink/90">
                          <FileUp className="h-4 w-4" aria-hidden="true" />
                          Choose PDF From Device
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

                {/* Sticky Bottom Transition to Active Recall */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.07] pt-5">
                  <p className="text-xs text-ink-muted">
                    Ready to test yourself without looking back at the explanation?
                  </p>
                  <Link
                    href={`/arena/${activeObj.id}`}
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-surface transition hover:bg-ink/90"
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
