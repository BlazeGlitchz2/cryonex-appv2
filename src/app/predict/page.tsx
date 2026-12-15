"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, FileText, Info, Sparkles, Swords } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { MathText } from "@/components/math/MathText";
import { StatusBadge } from "@/components/ui/PillPrimitives";
import { G9_EXAM_PREDICTIONS } from "@/lib/data/g9-british-sem1/exam-predictions";
import { SUBJECT_META } from "@/lib/data/alhussan-seed";
import type { SubjectCategory, SubjectCode } from "@/lib/types/cryonex";
import { cn } from "@/lib/utils";

type CategoryTab = "all" | SubjectCategory;

const CATEGORIES: { id: CategoryTab; label: string }[] = [
  { id: "all", label: "All 12 Subjects" },
  { id: "core", label: "Core" },
  { id: "sciences", label: "Sciences" },
  { id: "languages", label: "Languages" },
  { id: "tech_business", label: "ICT & Business" },
];

export default function ExamPredictorPage() {
  const [category, setCategory] = useState<CategoryTab>("all");
  const [subjectFilter, setSubjectFilter] = useState<"all" | SubjectCode>("all");

  const visibleSubjects = useMemo(() => {
    const all = Object.values(SUBJECT_META);
    if (category === "all") return all;
    return all.filter((s) => s.category === category);
  }, [category]);

  const predictions = useMemo(() => {
    const allowedCodes = new Set(visibleSubjects.map((s) => s.code));
    return G9_EXAM_PREDICTIONS.filter((item) => {
      if (!allowedCodes.has(item.subjectCode)) return false;
      if (subjectFilter !== "all" && item.subjectCode !== subjectFilter) return false;
      return true;
    });
  }, [visibleSubjects, subjectFilter]);

  const miniMock = useMemo(() => predictions.slice(0, 4), [predictions]);
  const miniMockMarks = useMemo(
    () => miniMock.reduce((acc, item) => acc + item.marks, 0),
    [miniMock],
  );

  return (
    <AppShell>
      <div className="mx-auto max-w-[1360px] space-y-6">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <StatusBadge
              status="synced"
              label="Grade 9 · Semester 1"
            />
            <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-ink sm:text-[34px] sm:leading-[1.1]">
              Exam patterns
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-ink-muted">
              Choose a subject to practise a question type. Open a lesson to learn the method, or try the question now.
            </p>
          </div>

          {miniMock[0] ? (
            <Link
              href={`/arena/${miniMock[0].objectiveId}`}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-surface transition hover:bg-ink/90"
            >
              <Swords className="h-4 w-4" aria-hidden="true" />
              Start practice
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </header>

        {/* Academic Integrity Note */}
        <div className="flex items-start gap-3 rounded-[20px] border border-black/[0.07] bg-surface-subtle px-4 py-3 text-xs text-ink-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
          <p>
            Original practice, not exam predictions. Marks and suggestions are for self-checking, not official mark schemes. Check your teacher’s list and your exam year.
          </p>
        </div>

        {/* Category + Subject Pills */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setCategory(tab.id);
                  setSubjectFilter("all");
                }}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-medium transition",
                  category === tab.id
                    ? "border-ink bg-ink text-surface"
                    : "border-black/[0.08] bg-surface text-ink-muted hover:text-ink",
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSubjectFilter("all")}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                subjectFilter === "all"
                  ? "border-ink bg-ink text-surface"
                  : "border-black/[0.08] bg-surface text-ink-muted hover:text-ink",
              )}
            >
              All Visible ({visibleSubjects.length})
            </button>
            {visibleSubjects.map((subj) => {
              const active = subjectFilter === subj.code;
              return (
                <button
                  key={subj.code}
                  type="button"
                  onClick={() => setSubjectFilter(active ? "all" : subj.code)}
                  style={!active ? { backgroundColor: subj.blockHex, borderColor: subj.borderHex } : undefined}
                  className={cn(
                    "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                    active ? "border-ink bg-ink text-surface" : "text-ink hover:opacity-90",
                  )}
                >
                  {subj.shortName} · {subj.boardCode}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 65 / 35 Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 65%: Predicted Exam Questions Feed */}
          <div className="space-y-4 lg:col-span-8">
            {predictions.map((item) => {
              const meta = SUBJECT_META[item.subjectCode];
              return (
                <article
                  key={`${item.id}:${item.title}`}
                  dir={item.rtl ? "rtl" : "ltr"}
                  className="rounded-[24px] border border-black/[0.07] bg-surface p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="rounded-full border px-2.5 py-0.5 text-[11px] font-semibold text-ink"
                        style={{
                          backgroundColor: meta?.blockHex ?? "#E6E8FB",
                          borderColor: meta?.borderHex ?? "#D4D7F5",
                        }}
                      >
                        {meta?.shortName ?? item.subjectCode}
                      </span>
                      <span className="rounded-full border border-black/[0.08] bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] text-ink">
                        [{item.marks} Marks] · {item.commandWord}
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted">
                        {item.bookPages}
                      </span>
                    </div>

                  </div>

                  <h2 className="mt-3 text-lg font-semibold tracking-tight text-ink">
                    {item.title}
                  </h2>

                  <div className="mt-3 rounded-[16px] border-l-[3px] border-l-ink bg-surface-subtle px-4 py-3.5 text-sm leading-relaxed text-ink">
                    <MathText text={item.predictedPromptMd} />
                  </div>

                  <details className="mt-4 border-t border-black/[0.07] pt-3 text-sm">
                    <summary className="cursor-pointer py-1 font-semibold text-ink">Compare your approach</summary>
                    <p className="mt-1 leading-relaxed text-ink-muted"><MathText text={item.examinerStrategy} /></p>
                  </details>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.06] pt-3.5">
                    {meta ? (
                      <Link
                        href={`/books/${meta.bookId}?lesson=${item.objectiveId}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition hover:bg-surface-subtle"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        Review the lesson first
                      </Link>
                    ) : <span />}

                    <Link
                      href={`/arena/${item.objectiveId}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-surface transition hover:bg-ink/90"
                    >
                      Try this question
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="space-y-4 lg:col-span-4">
            <div className="rounded-[24px] border border-black/[0.07] bg-surface p-5">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-ink">
                  Paper structure &amp; syllabus
                </h3>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                Check the subject code and exam years before using a past paper. School-only topics are marked separately.
              </p>
              <Link
                href="/syllabus"
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-black/[0.1] bg-surface-subtle px-3.5 py-2 text-xs font-medium text-ink transition hover:border-ink"
              >
                View syllabus &amp; papers
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-[24px] border border-black/[0.07] bg-surface p-5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Short practice set
                </span>
                <span className="font-mono text-xs text-ink-muted">
                  {miniMockMarks} Marks
                </span>
              </div>
              <p className="mt-1 text-xs text-ink-muted">
                Try up to four questions from your selection.
              </p>

              <ol className="mt-3.5 space-y-2">
                {miniMock.map((q, i) => (
                  <li key={`${q.id}:${q.title}`}>
                    <Link
                      href={`/arena/${q.objectiveId}`}
                      className="flex items-center justify-between gap-2 rounded-2xl border border-black/[0.07] bg-surface-subtle px-3 py-2 text-xs transition hover:border-black/20"
                    >
                      <span className="truncate font-medium text-ink">
                        Q{i + 1}. {q.title}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-ink-muted">
                        {q.marks}m →
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
