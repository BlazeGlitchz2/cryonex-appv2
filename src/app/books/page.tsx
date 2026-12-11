"use client";

import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Library, Sparkles } from "lucide-react";
import Link from "next/link";
import { AppShell } from "@/components/shell/AppShell";
import BookCoverCard from "@/components/books/BookCoverCard";
import { SearchCommandPill, StatusBadge } from "@/components/ui/PillPrimitives";
import { G9_BOOKS_CATALOG } from "@/lib/data/g9-british-sem1/books-catalog";
import { SUBJECT_META } from "@/lib/data/alhussan-seed";
import { useCryonexStore } from "@/lib/data/store";
import type { SubjectCategory } from "@/lib/types/cryonex";
import { cn } from "@/lib/utils";

type CategoryFilter = "all" | SubjectCategory;

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All 12 Books" },
  { id: "core", label: "Core" },
  { id: "sciences", label: "Sciences" },
  { id: "languages", label: "Languages" },
  { id: "tech_business", label: "ICT & Business" },
];

export default function BookshelfPage() {
  const { objectives, completedExercises, readLessons } = useCryonexStore();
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
        book.chapters.some((c) => c.title.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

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
              Open any of the 12 Grade 9 Semester 1 references for full lesson explanations, interactive diagrams, worked examples, private local PDF reading, and active recall drills.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <SearchCommandPill
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter books, chapters, codes…"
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

        {/* Category Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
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

          <p className="flex items-center gap-1.5 text-xs text-ink-muted">
            <Library className="h-3.5 w-3.5" aria-hidden="true" />
            Showing {filteredBooks.length} of {G9_BOOKS_CATALOG.length} Semester 1 references
          </p>
        </div>

        {/* Visual Bookshelf Grid */}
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

        {filteredBooks.length === 0 ? (
          <div className="rounded-[24px] border border-black/[0.07] bg-surface p-10 text-center">
            <BookOpen className="mx-auto h-7 w-7 text-ink-subtle" aria-hidden="true" />
            <p className="mt-2 text-sm font-medium text-ink">No matching textbook found.</p>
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
