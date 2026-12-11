"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Library,
  Sparkles,
  Swords,
} from "lucide-react";
import Link from "next/link";
import { AppShell } from "@/components/shell/AppShell";
import BookCoverCard from "@/components/books/BookCoverCard";
import {
  SearchCommandPill,
  StatusBadge,
  type StatusTone,
} from "@/components/ui/PillPrimitives";
import { G9_BOOKS_CATALOG } from "@/lib/data/g9-british-sem1/books-catalog";
import { getLessonEnhancement } from "@/lib/data/g9-british-sem1/lesson-enhancements";
import { SUBJECT_META } from "@/lib/data/alhussan-seed";
import { useCryonexStore } from "@/lib/data/store";
import type { MasteryState, SubjectCategory } from "@/lib/types/cryonex";
import { cn } from "@/lib/utils";

type CategoryFilter = "all" | SubjectCategory;
type BooksViewMode = "bookshelf" | "study_list";

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All 12" },
  { id: "core", label: "Core" },
  { id: "sciences", label: "Sciences" },
  { id: "languages", label: "Languages" },
  { id: "tech_business", label: "ICT & Business" },
];

const MASTERY_BADGE: Record<MasteryState, { status: StatusTone; label: string }> = {
  exam_ready: { status: "pass", label: "Exam-Ready" },
  shaky: { status: "warn", label: "Shaky" },
  leech: { status: "fail", label: "Leech" },
  untested: { status: "neutral", label: "Untested" },
};

export default function BookshelfPage() {
  const { objectives, completedExercises, readLessons } = useCryonexStore();
  const [viewMode, setViewMode] = useState<BooksViewMode>("bookshelf");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");

  const objectiveById = useMemo(
    () => new Map(objectives.map((obj) => [obj.id, obj])),
    [objectives],
  );

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return G9_BOOKS_CATALOG.filter((book) => {
      const meta = SUBJECT_META[book.subjectCode];
      if (category !== "all" && meta?.category !== category) return false;
      if (!q) return true;
      return (
        book.title.toLowerCase().includes(q) ||
        book.badgeCode.toLowerCase().includes(q) ||
        book.authorOrPublisher.toLowerCase().includes(q) ||
        book.chapters.some((c) => c.title.toLowerCase().includes(q)) ||
        book.chapters.some((c) =>
          c.objectiveIds.some((id) =>
            (objectiveById.get(id)?.title ?? "").toLowerCase().includes(q),
          ),
        )
      );
    });
  }, [category, query, objectiveById]);

  const completedCount = Object.values(completedExercises).filter(Boolean).length;
  const lessonsReadCount = Object.values(readLessons).filter(Boolean).length;
  const masteredObjectivesCount = objectives.filter(
    (o) => o.mastery === "exam_ready",
  ).length;

  return (
    <AppShell>
      <div className="mx-auto max-w-[1360px] space-y-6">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <StatusBadge status="synced" label="AH-AC-FM-081 · Grade 9 British · Sem 1" />
            <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-ink sm:text-[34px] sm:leading-[1.1]">
              Choose your textbook &amp; lessons
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-ink-muted">
              Every single lesson maps directly from Al-Hussan Study List AH-AC-FM-081 across all 12 Grade 9 British Semester 1 subjects.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <SearchCommandPill
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter books, lessons, codes…"
            />
            <Link
              href="/predict"
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-surface transition hover:bg-ink/90"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Exam Predictor
            </Link>
          </div>
        </header>

        {/* Clean Semester 1 Progress Strip */}
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] border border-black/[0.07] bg-surface px-5 py-4">
          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            <div>
              <p className="font-mono text-xl font-bold tabular-nums text-ink">
                {G9_BOOKS_CATALOG.length}
              </p>
              <p className="text-xs text-ink-muted">Synced books</p>
            </div>
            <div className="h-7 w-px bg-black/[0.07]" aria-hidden="true" />
            <div>
              <p className="font-mono text-xl font-bold tabular-nums text-ink">
                {lessonsReadCount}{" "}
                <span className="text-xs font-normal text-ink-subtle">/ {objectives.length}</span>
              </p>
              <p className="text-xs text-ink-muted">Lessons understood</p>
            </div>
            <div className="h-7 w-px bg-black/[0.07]" aria-hidden="true" />
            <div>
              <p className="font-mono text-xl font-bold tabular-nums text-ink">
                {masteredObjectivesCount}
              </p>
              <p className="text-xs text-ink-muted">Exam-ready topics</p>
            </div>
            <div className="h-7 w-px bg-black/[0.07]" aria-hidden="true" />
            <div>
              <p className="font-mono text-xl font-bold tabular-nums text-ink">
                {completedCount}
              </p>
              <p className="text-xs text-ink-muted">Book exercises checked</p>
            </div>
          </div>

          <Link
            href="/books/physics-david-sang-3e"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-surface-subtle px-4 py-2 text-xs font-semibold text-ink transition hover:border-ink hover:bg-surface"
          >
            {lessonsReadCount === 0 ? "Start here: Physics 0625" : "Continue Physics 0625"}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </section>

        {/* View Toggle + Category Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Framer Motion View Switcher */}
            <div
              role="tablist"
              aria-label="Library view mode"
              className="inline-flex rounded-full border border-black/[0.08] bg-surface p-1"
            >
              {(
                [
                  { id: "bookshelf", label: "Bookshelf (12 Books)", Icon: Library },
                  {
                    id: "study_list",
                    label: "Official Study List (AH-AC-FM-081)",
                    Icon: ClipboardList,
                  },
                ] as const
              ).map((tab) => {
                const active = viewMode === tab.id;
                const Icon = tab.Icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setViewMode(tab.id)}
                    className={cn(
                      "relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                      active ? "text-surface" : "text-ink-muted hover:text-ink",
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="books-view-pill"
                        className="absolute inset-0 rounded-full bg-ink"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    ) : null}
                    <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {CATEGORY_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                    category === tab.id
                      ? "border-ink bg-ink text-surface"
                      : "border-black/[0.08] bg-surface text-ink-muted hover:text-ink",
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-ink-muted">
            Showing {filteredBooks.length} of {G9_BOOKS_CATALOG.length} Semester 1 subjects
          </p>
        </div>

        {/* View 1: Tactile Bookshelf Grid */}
        {viewMode === "bookshelf" ? (
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredBooks.map((book) => {
              const objIds = book.chapters.flatMap((c) => c.objectiveIds);
              const mastered = objIds.filter(
                (id) => objectiveById.get(id)?.mastery === "exam_ready",
              ).length;
              const readCount = objIds.filter((id) => Boolean(readLessons[id])).length;
              return (
                <BookCoverCard
                  key={book.id}
                  book={book}
                  masteredCount={mastered}
                  readCount={readCount}
                  totalCount={objIds.length}
                />
              );
            })}
          </section>
        ) : (
          /* View 2: Complete AH-AC-FM-081 Official Study List Syllabus Map */
          <section className="space-y-4">
            {filteredBooks.map((book, bookIdx) => {
              const meta = SUBJECT_META[book.subjectCode];
              const bookObjIds = book.chapters.flatMap((c) => c.objectiveIds);
              const bookObjs = bookObjIds
                .map((id) => objectiveById.get(id))
                .filter((o): o is NonNullable<typeof o> => Boolean(o));

              return (
                <article
                  key={book.id}
                  className="overflow-hidden rounded-[24px] border border-black/[0.07] bg-surface"
                >
                  <div
                    className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.07] px-5 py-4 sm:px-6"
                    style={{ backgroundColor: book.coverBg }}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="rounded-full border border-black/[0.08] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink"
                          style={{ backgroundColor: book.coverAccent }}
                        >
                          Subject {bookIdx + 1} · {book.badgeCode}
                        </span>
                        <span className="text-xs text-ink-muted">
                          {meta?.label ?? book.title}
                        </span>
                      </div>
                      <h2
                        dir={book.rtl ? "rtl" : "ltr"}
                        className="mt-1 text-base font-bold tracking-tight text-ink sm:text-lg"
                      >
                        {book.title}
                      </h2>
                    </div>

                    <Link
                      href={`/books/${book.id}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-surface transition hover:bg-ink/90"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      Open Book Studio
                    </Link>
                  </div>

                  <ul className="divide-y divide-black/[0.06] px-5 sm:px-6">
                    {bookObjs.map((obj, idx) => {
                      const enh = getLessonEnhancement(obj.id);
                      const badge = MASTERY_BADGE[obj.mastery];
                      const isRead = Boolean(readLessons[obj.id]);

                      return (
                        <li
                          key={obj.id}
                          className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[11px] font-semibold text-ink-muted">
                                #{idx + 1} · {obj.syllabusCode}
                              </span>
                              {obj.pages ? (
                                <span className="rounded-full border border-black/[0.07] bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                                  {obj.pages}
                                </span>
                              ) : null}
                              {isRead ? (
                                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-status-pass">
                                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  Understood
                                </span>
                              ) : null}
                            </div>

                            <p
                              dir={obj.rtl ? "rtl" : "ltr"}
                              className="mt-1 text-[15px] font-semibold text-ink"
                            >
                              {obj.title}
                            </p>

                            {enh ? (
                              <div
                                dir={obj.rtl ? "rtl" : "ltr"}
                                className="mt-1.5 flex flex-wrap gap-1.5"
                              >
                                {enh.subTopics.map((sub) => (
                                  <span
                                    key={sub}
                                    className="rounded-full bg-surface-subtle px-2.5 py-0.5 text-[11px] text-ink-muted"
                                  >
                                    {sub}
                                  </span>
                                ))}
                              </div>
                            ) : null}
                          </div>

                          <div className="flex shrink-0 flex-wrap items-center gap-2">
                            <StatusBadge status={badge.status} label={badge.label} />
                            <Link
                              href={`/books/${book.id}?lesson=${obj.id}`}
                              className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition hover:border-ink"
                            >
                              Open Lesson
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                            <Link
                              href={`/arena/${obj.id}`}
                              className="inline-flex items-center gap-1 rounded-full bg-ink px-3.5 py-1.5 text-xs font-medium text-surface transition hover:bg-ink/90"
                            >
                              <Swords className="h-3 w-3" aria-hidden="true" />
                              Drill
                            </Link>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              );
            })}
          </section>
        )}

        {filteredBooks.length === 0 ? (
          <div className="rounded-[24px] border border-black/[0.07] bg-surface p-10 text-center">
            <BookOpen className="mx-auto h-7 w-7 text-ink-subtle" aria-hidden="true" />
            <p className="mt-2 text-sm font-medium text-ink">No matching textbook or lesson found.</p>
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                setQuery("");
              }}
              className="mt-3 rounded-full bg-ink px-4 py-1.5 text-xs font-medium text-surface"
            >
              Reset Filter
            </button>
          </div>
        ) : null}
      </div>
    </AppShell>
  );
}
