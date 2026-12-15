"use client";

import { useMemo, useState } from "react";
import { FIRST_STEPS } from "@/lib/data/g9-british-sem1/first-steps";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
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
  { id: "all", label: "All subjects" },
  { id: "core", label: "Core" },
  { id: "sciences", label: "Sciences" },
  { id: "languages", label: "Languages" },
  { id: "tech_business", label: "ICT & Business" },
];

const MASTERY_BADGE: Record<MasteryState, { status: StatusTone; label: string }> = {
  exam_ready: { status: "pass", label: "Exam-Ready" },
  shaky: { status: "warn", label: "Learning" },
  leech: { status: "fail", label: "Revisit" },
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

  const q = query.trim().toLowerCase();
  const lessons = G9_BOOKS_CATALOG.flatMap((book) =>
    book.chapters.flatMap((chapter) => chapter.objectiveIds.flatMap((id) => {
      const objective = objectiveById.get(id);
      if (!objective) return [];
      const subject = SUBJECT_META[book.subjectCode];
      const searchText = [book.title, book.badgeCode, book.authorOrPublisher, subject.label,
        chapter.title, objective.title, objective.syllabusCode, objective.pages,
        FIRST_STEPS[id]?.title, ...(getLessonEnhancement(id)?.subTopics ?? [])].join(" ").toLowerCase();
      return [{ book, objective, searchText, subject }];
    })),
  );
  const matching = lessons.filter(({ searchText, subject }) =>
    (category === "all" || subject.category === category) && searchText.includes(q));
  const matches = new Set(matching.map(({ book }) => book.id));
  const matchingIds = new Set(matching.map(({ objective }) => objective.id));
  const filteredBooks = G9_BOOKS_CATALOG.filter((book) => matches.has(book.id));
  const completedCount = Object.values(completedExercises).filter(Boolean).length;
  const readCount = lessons.filter(({ objective }) => readLessons[objective.id]).length;
  const readyCount = lessons.filter(({ objective }) => objective.mastery === "exam_ready").length;

  return (
    <AppShell>
      <div className="mx-auto max-w-[1320px] space-y-6">
        <header className="library-head">
          <div>
            <h1>Library</h1>
            <p>Choose a subject or search for a lesson.</p>
          </div>
          <SearchCommandPill aria-label="Search books and lessons" placeholder="Try ‘moments’ or ‘0625’"
            value={query} onChange={(event) => setQuery(event.target.value)} containerClassName="min-h-12 w-full lg:max-w-[335px]" />
        </header>
        <div className="study-counts">
          <span><b>{readCount} of {lessons.length}</b> lessons read</span>
          <span><b>{readyCount}</b> exam-ready</span>
          <span><b>{completedCount}</b> exercises done</span>
          <Link href="/predict">Exam patterns <ArrowRight size={15} /></Link>
        </div>

        <div className="library-tools">
          <div className="book-filter" role="group" aria-label="Filter by subject group">
            {CATEGORY_TABS.map((tab) => (
              <button key={tab.id} type="button" aria-pressed={category === tab.id} onClick={() => setCategory(tab.id)}>
                {tab.label}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Library view" className="library-mode">
            <button type="button" aria-pressed={viewMode === "bookshelf"} onClick={() => setViewMode("bookshelf")}>Books</button>
            <button type="button" aria-pressed={viewMode === "study_list"} onClick={() => setViewMode("study_list")}>Lesson list</button>
          </div>
        </div>

        {q && (
          <div>
            <div className="flex items-center justify-between">
              <p role="status" className="text-sm">{matching.length} matching {matching.length === 1 ? "lesson" : "lessons"}</p>
              <button type="button" className="p-2 text-sm underline" onClick={() => setQuery("")}>Clear search</button>
            </div>
            {matching.length > 0 && viewMode === "bookshelf" && (
              <ul className="mt-3 divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-white px-4">
                {matching.map(({book, objective}) => (
                  <li key={objective.id}><Link href={`/books/${book.id}?lesson=${objective.id}`}
                    className="flex items-center justify-between gap-4 py-3 text-sm font-medium hover:underline">
                    <span><small className="mb-1 block text-ink-muted">{book.badgeCode} · {objective.syllabusCode}</small><bdi>{objective.title}</bdi></span>
                    <ArrowRight size={17} className="shrink-0" aria-hidden="true" />
                  </Link></li>
                ))}
              </ul>
            )}
          </div>
        )}
        {viewMode === "bookshelf" ? (
          <section aria-label="Subject books" className="book-grid">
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
            {filteredBooks.map((book) => {
              const meta = SUBJECT_META[book.subjectCode];
              const bookObjIds = book.chapters.flatMap((c) => c.objectiveIds).filter((id) => matchingIds.has(id));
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
                          {book.badgeCode}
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
                      Open book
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
