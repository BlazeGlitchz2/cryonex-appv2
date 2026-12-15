"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { schoolDate, calendarDays, useSchoolClock } from "@/lib/school-clock";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Library,
  Play,
  Sparkles,
  Upload,
} from "lucide-react";
import { useCryonexStore } from "@/lib/data/store";
import { matchesSchoolClass } from "@/lib/data/exam-window-match";
import { SUBJECT_META } from "@/lib/data/alhussan-seed";
import { G9_BOOKS_CATALOG } from "@/lib/data/g9-british-sem1/books-catalog";
import { getDueRedos, computeReadinessPercent } from "@/lib/fsrs/scheduler";
import { useToast } from "@/components/ui/ToastProvider";
import type {
  ErrorTag,
  MasteryState,
  StudyObjective,
  SubjectCategory,
  SubjectCode,
} from "@/lib/types/cryonex";
import { AppShell } from "@/components/shell/AppShell";
import {
  PillButton,
  ReadinessRing,
  SearchCommandPill,
  StatusBadge,
  type StatusTone,
} from "@/components/ui/PillPrimitives";
import BookCoverCard from "@/components/books/BookCoverCard";
import { SubjectPlate, subjectInk } from "@/components/ui/StudyMark";
import { FIRST_STEPS } from "@/lib/data/g9-british-sem1/first-steps";
import SniperCardModal from "@/components/study/SniperCardModal";
import ConceptExplainerModal from "@/components/study/ConceptExplainerModal";
import TriageModal from "@/components/study/TriageModal";
import { cn } from "@/lib/utils";

type MasteryFilter = "all" | "shaky_leech" | "exam_ready";
type CategoryFilter = "all" | SubjectCategory;

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All groups" },
  { id: "core", label: "Core" },
  { id: "sciences", label: "Sciences" },
  { id: "languages", label: "Languages" },
  { id: "tech_business", label: "ICT & Business" },
];

const MASTERY_FILTER_TABS: { id: MasteryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "shaky_leech", label: "Needs practice" },
  { id: "exam_ready", label: "Exam-Ready" },
];

const MASTERY_BADGE: Record<MasteryState, { status: StatusTone; label: string }> = {
  exam_ready: { status: "pass", label: "Exam-Ready" },
  shaky: { status: "warn", label: "Learning" },
  leech: { status: "fail", label: "Revisit" },
  untested: { status: "neutral", label: "Untested" },
};

const ERROR_BAR_COLORS = ["#7E84E4", "#DF8976", "#69AE8E"] as const;

export default function DashboardPage() {
  const { toast } = useToast();
  const {
    profile,
    campuses,
    examWindows,
    objectives,
    fsrsCards,
    mistakes,
    scheduleBlocks,
    completedExercises,
    toggleExercise,
    readLessons,
    toggleLessonRead,
    applyTriageResults,
  } = useCryonexStore();

  const nowMs = useSchoolClock();
  const today = schoolDate(nowMs);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [selectedSubject, setSelectedSubject] = useState<SubjectCode | null>(null);
  const [masteryFilter, setMasteryFilter] = useState<MasteryFilter>("all");
  const [sniperObjective, setSniperObjective] = useState<StudyObjective | null>(null);
  const [explainerObjective, setExplainerObjective] = useState<StudyObjective | null>(null);
  const [triageOpen, setTriageOpen] = useState(false);

  const currentCampus = useMemo(
    () => campuses.find((c) => c.id === profile.campusId) ?? campuses[0],
    [campuses, profile.campusId],
  );

  const activeObjectives = useMemo(
    () => objectives.filter((obj) => profile.activeSubjects.includes(obj.subjectCode)),
    [objectives, profile.activeSubjects],
  );

  const visibleSubjects = useMemo(() => {
    return profile.activeSubjects.filter((code) => {
      const meta = SUBJECT_META[code];
      if (!meta) return false;
      if (categoryFilter !== "all" && meta.category !== categoryFilter) return false;
      return true;
    });
  }, [profile.activeSubjects, categoryFilter]);

  const activeObjectiveIds = useMemo(
    () => new Set(activeObjectives.map((obj) => obj.id)),
    [activeObjectives],
  );

  const dueRedos = useMemo(() => {
    const activeCards = fsrsCards.filter((card) => activeObjectiveIds.has(card.objectiveId));
    return getDueRedos(activeCards, new Date(nowMs));
  }, [fsrsCards, activeObjectiveIds, nowMs]);

  const fallbackDrillId = useMemo(() => {
    const priority = activeObjectives.find(
      (obj) => obj.mastery === "leech" || obj.mastery === "shaky",
    );
    return priority?.id ?? activeObjectives[0]?.id ?? "phys-ch4-moments";
  }, [activeObjectives]);

  const primaryRedoObjectiveId = dueRedos[0]?.objectiveId ?? fallbackDrillId;

  const visibleExamWindows = useMemo(() => {
    const active = examWindows.filter(
      (win) => win.isActive && matchesSchoolClass(win, profile.campusId, profile.grade) && visibleSubjects.includes(win.subjectCode) && calendarDays(today, win.examDate) >= 0,
    );
    return active.sort((a, b) => Date.parse(a.examDate) - Date.parse(b.examDate)).slice(0, 3);
  }, [examWindows, visibleSubjects, today, profile.campusId, profile.grade]);

  const visibleBooks = useMemo(() => {
    const set = new Set(visibleSubjects);
    return G9_BOOKS_CATALOG.filter((b) => set.has(b.subjectCode));
  }, [visibleSubjects]);

  const filteredObjectives = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const visibleSet = new Set(visibleSubjects);

    return activeObjectives.filter((obj) => {
      if (!visibleSet.has(obj.subjectCode)) return false;
      if (selectedSubject && obj.subjectCode !== selectedSubject) return false;

      if (masteryFilter === "shaky_leech") {
        if (obj.mastery !== "shaky" && obj.mastery !== "leech") return false;
      } else if (masteryFilter === "exam_ready") {
        if (obj.mastery !== "exam_ready") return false;
      }

      if (!query) return true;
      const subjectLabel = SUBJECT_META[obj.subjectCode].label.toLowerCase();
      return (
        FIRST_STEPS[obj.id]?.title.toLowerCase().includes(query) ||
        obj.title.toLowerCase().includes(query) ||
        obj.syllabusCode.toLowerCase().includes(query) ||
        obj.unitName.toLowerCase().includes(query) ||
        (obj.pages ?? "").toLowerCase().includes(query) ||
        subjectLabel.includes(query)
      );
    });
  }, [activeObjectives, visibleSubjects, selectedSubject, masteryFilter, searchQuery]);

  const triageObjectives = useMemo(() => {
    if (!selectedSubject) return activeObjectives;
    return activeObjectives.filter((obj) => obj.subjectCode === selectedSubject);
  }, [activeObjectives, selectedSubject]);

  const todayBlocks = useMemo(() =>
    scheduleBlocks.filter(block => block.dayIso === today)
      .sort((a,b) => a.startTime.localeCompare(b.startTime)), [scheduleBlocks, today]);

  const topErrorTags = useMemo(() => {
    const counts = new Map<ErrorTag, number>();
    for (const entry of mistakes) {
      if (entry.status === "resolved") continue;
      counts.set(entry.errorTag, (counts.get(entry.errorTag) ?? 0) + entry.lapses);
    }
    const sorted = Array.from(counts.entries())
      .map(([tag, weight]) => ({ tag, weight }))
      .sort((a, b) => b.weight - a.weight)
      .slice(0, 3);
    const maxWeight = Math.max(1, ...sorted.map((item) => item.weight));
    return sorted.map((item, idx) => ({
      ...item,
      percent: Math.round((item.weight / maxWeight) * 100),
      color: ERROR_BAR_COLORS[idx % ERROR_BAR_COLORS.length],
    }));
  }, [mistakes]);

  const overallReadiness = useMemo(
    () => computeReadinessPercent(activeObjectives),
    [activeObjectives],
  );
  const lessonsReadCount = useMemo(
    () => activeObjectives.filter((o) => Boolean(readLessons[o.id])).length,
    [activeObjectives, readLessons],
  );

  if (!nowMs) return <AppShell><p role="status">Opening your study plan…</p></AppShell>;

  const nextTopic = activeObjectives.find((obj) => obj.id === primaryRedoObjectiveId);
  const suggestion = nextTopic && FIRST_STEPS[nextTopic.id];
  const greetingTitle =
    profile.onboarded && profile.name && profile.name !== "Demo Student"
      ? `Welcome back, ${profile.name.split(" ")[0]}`
      : "Al-Hussan Study List";

  return (
    <AppShell>
      <div className="mx-auto max-w-[1320px] space-y-6">
        <header className="library-head">
          <div>
            <h1>{greetingTitle}</h1>
            <p>{currentCampus?.name} · {profile.grade} {profile.section}{profile.targetGrade ? ` · Goal: ${profile.targetGrade}` : ""}</p>
            <p className="mt-1 text-xs text-ink-subtle">Demo mode · progress stays in this browser. Legacy account data is not imported.</p>
          </div>
          <Link href="/onboarding" className="text-sm font-semibold text-ink-muted underline underline-offset-4">Edit study plan</Link>
        </header>
        <div className="plan-intro">
          {nextTopic ? (
            <section style={subjectInk(nextTopic.subjectCode)}>
              <div>
                <p>{dueRedos.length ? "Ready for review" : "Start here"} · {SUBJECT_META[nextTopic.subjectCode].shortName}</p>
                <h2 dir={nextTopic.rtl ? "rtl" : "ltr"}>{suggestion?.title ?? nextTopic.title}</h2>
                <div className="flex flex-wrap items-center gap-4">
                  <Link href={`/books/${SUBJECT_META[nextTopic.subjectCode].bookId}?lesson=${nextTopic.id}`} className="cx-action">
                    Open lesson <ArrowRight size={17} />
                  </Link>
                  <Link href={`/arena/${nextTopic.id}`} className="text-sm font-semibold underline underline-offset-4">Test myself</Link>
                </div>
              </div>
              <SubjectPlate code={nextTopic.subjectCode} />
            </section>
          ) : (
            <section className="bg-white"><Link href="/onboarding" className="cx-action">Choose your subjects</Link></section>
          )}
          <div className="plan-progress">
            <h2>My progress</h2>
            <p>Lessons read <b>{lessonsReadCount} of {activeObjectives.length}</b></p>
            <p>Exam-ready <b>{overallReadiness}%</b></p>
            <p>Due for review <b>{dueRedos.length}</b></p>
          </div>
        </div>

        <details className="plan-books">
          <summary>Browse my textbooks ({visibleBooks.length})</summary>
        {/* Start With a Book Horizontal Bookshelf Strip */}
        <section aria-label="Start with a book" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold tracking-tight text-ink">
                Books in this group
              </h2>
              <p className="text-xs text-ink-muted">
                Select a book for the full chapter list.
              </p>
            </div>
            <Link
              href="/books"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition hover:bg-surface-subtle"
            >
              <Library className="h-3.5 w-3.5" aria-hidden="true" />
              Library
            </Link>
          </div>

          <div className="flex gap-3.5 overflow-x-auto pb-2">
            {visibleBooks.map((book) => {
              const objIds = book.chapters.flatMap((c) => c.objectiveIds);
              const mastered = objIds.filter(
                (id) => objectives.find((o) => o.id === id)?.mastery === "exam_ready",
              ).length;
              const readCount = objIds.filter((id) => Boolean(readLessons[id])).length;
              return (
                <BookCoverCard
                  key={book.id}
                  book={book}
                  masteredCount={mastered}
                  readCount={readCount}
                  totalCount={objIds.length}
                  compact
                />
              );
            })}
          </div>
        </section>


        </details>

        {/* Row 2: Desktop 65/35 asymmetric split */}
        <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)]">
          {/* Left (65%): Granular Syllabus Hit List */}
          <div className="rounded-[24px] border border-black/[0.07] bg-surface p-5 sm:p-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold tracking-tight">My topics ({filteredObjectives.length})</h2>
                <PillButton variant="secondary" size="sm" onClick={() => setTriageOpen(true)}>
                  <Sparkles className="h-4 w-4" aria-hidden="true" /> Quick diagnostic
                </PillButton>
              </div>
              <SearchCommandPill aria-label="Filter my topics" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics, pages or codes" containerClassName="min-h-11 w-full rounded-xl bg-surface-subtle" />
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <select aria-label="Subject group" value={categoryFilter}
                  onChange={(e) => { setCategoryFilter(e.target.value as CategoryFilter); setSelectedSubject(null); }}
                  className="rounded-xl border border-ink/15 bg-white p-2.5 text-sm">
                  {CATEGORY_TABS.map(({id,label}) => <option value={id} key={id}>{label}</option>)}
                </select>
                <select aria-label="Subject" value={selectedSubject ?? ""}
                  onChange={(e) => setSelectedSubject((e.target.value as SubjectCode) || null)}
                  className="rounded-xl border border-ink/15 bg-white p-2.5 text-sm">
                  <option value="">All subjects</option>
                  {visibleSubjects.map((code) => <option key={code} value={code}>{SUBJECT_META[code].shortName}</option>)}
                </select>
              </div>
            </div>

            {/* Segmented filter tabs */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Filter objectives by mastery"
                className="book-filter"
              >
                {MASTERY_FILTER_TABS.map((tab) => {
                  const active = masteryFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setMasteryFilter(tab.id)}
                      className={cn(
                        "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                        active ? "bg-ink text-surface" : "text-ink-muted hover:text-ink",
                      )}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Objective rows */}
            {filteredObjectives.length === 0 ? (
              <div className="mt-5 rounded-[18px] border border-black/[0.07] bg-surface-subtle p-8 text-center">
                <p className="text-sm font-medium text-ink">
                  No objectives match the current filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategoryFilter("all");
                    setSelectedSubject(null);
                    setMasteryFilter("all");
                    setSearchQuery("");
                  }}
                  className="mt-3 rounded-full bg-ink px-4 py-2 text-xs font-medium text-surface"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <ul className="mt-4 divide-y divide-black/[0.06]">
                {filteredObjectives.map((obj) => {
                  const badge = MASTERY_BADGE[obj.mastery];
                  const subj = SUBJECT_META[obj.subjectCode];
                  const scoreText = obj.lastScore
                    ? `${obj.lastScore.awarded}/${obj.lastScore.total}`
                    : "—";

                  return (
                    <li
                      key={obj.id}
                      className="flex flex-col gap-3 py-5 first:pt-1 last:pb-1"
                    >
                      <div dir={obj.rtl ? "rtl" : "ltr"} className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="rounded-full px-2 py-0.5 font-mono text-[10.5px] font-semibold text-ink"
                            style={{ backgroundColor: subj.blockHex }}
                          >
                            {subj.shortName} · {obj.syllabusCode}
                          </span>
                          {obj.pages ? (
                            <span className="font-mono text-[11px] text-ink-muted">
                              {obj.pages}
                            </span>
                          ) : null}
                          <span className="font-mono text-[11px] font-medium text-ink-muted">
                            {obj.variants.length} practice questions
                          </span>
                          {readLessons[obj.id] ? (
                            <CheckCircle2
                              className="h-3.5 w-3.5 text-status-pass"
                              aria-label="Lesson understood"
                            />
                          ) : null}
                        </div>
                        <p className="mt-1.5 text-base font-semibold text-ink">
                          {obj.title}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 sm:shrink-0">
                        {obj.lastScore ? (
                          <span className="rounded-full border border-black/[0.07] bg-surface-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-ink-muted">
                            {scoreText}
                          </span>
                        ) : null}
                        <StatusBadge status={badge.status} label={badge.label} />
                        <button
                          type="button"
                          onClick={() => setExplainerObjective(obj)}
                          className="inline-flex items-center gap-1 rounded-full border border-black/[0.07] bg-surface px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-surface-subtle"
                        >
                          <BookOpen className="h-3 w-3" aria-hidden="true" />
                          Explain
                        </button>
                        <button
                          type="button"
                          onClick={() => setSniperObjective(obj)}
                          className="rounded-full border border-black/[0.07] bg-surface px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-surface-subtle"
                        >
                          Key facts
                        </button>
                        <PillButton
                          href={`/arena/${obj.id}`}
                          size="sm"
                          className="h-8 px-3.5 text-xs"
                        >
                          Practise
                        </PillButton>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Right (35%): Today's 90-Min Plan + What to work on */}
          <div className="space-y-5">
            {visibleExamWindows.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-lg font-bold">Exam dates</h2>
                <p className="text-xs leading-relaxed text-ink-muted">These are planning dates. Confirm them with your school timetable.</p>

        <section aria-label="Exam countdowns" className="grid gap-3">
          {visibleExamWindows.map((win) => {
            const meta = SUBJECT_META[win.subjectCode];
            const subjectObjectives = objectives.filter((o) => o.subjectCode === win.subjectCode);
            const readiness = computeReadinessPercent(subjectObjectives);
            const days = calendarDays(today, win.examDate);
            const isSelected = selectedSubject === win.subjectCode;

            return (
              <button
                key={win.id}
                type="button"
                onClick={() =>
                  setSelectedSubject((current) =>
                    current === win.subjectCode ? null : win.subjectCode,
                  )
                }
                aria-pressed={isSelected}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-[20px] border px-4 py-3 text-left transition-colors",
                  isSelected
                    ? "border-ink bg-surface"
                    : "border-black/[0.07] bg-surface hover:bg-surface-subtle",
                )}
              >
                <div className="min-w-0">
                  <p className="font-mono text-xs font-medium text-ink-muted">
                    {meta.shortName} · {days > 0 ? `${days} ${days === 1 ? "day" : "days"} left` : new Date(win.examDate).toLocaleDateString("en-GB", {day:"numeric",month:"short",timeZone:"Asia/Riyadh"})}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold leading-snug text-ink">{win.title}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {readiness}% ready · {subjectObjectives.length} topics
                  </p>
                </div>
                <ReadinessRing
                  value={readiness}
                  size={44}
                  tone={readiness >= 70 ? "pass" : readiness >= 35 ? "warn" : "ink"}
                />
              </button>
            );
          })}
        </section>


              </div>
            )}
            <div className="flex flex-wrap gap-2">
              <PillButton href="/predict" variant="secondary" size="sm">Exam patterns</PillButton>
              <PillButton href="/sync" variant="secondary" size="sm"><Upload size={15} /> Class updates</PillButton>
            </div>
            <section className="rounded-[24px] border border-black/[0.07] bg-surface p-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-ink-muted">
                    My schedule
                  </p>
                  <h2 className="mt-0.5 text-base font-bold text-ink">
                    Today’s study blocks
                  </h2>
                </div>
                <Clock className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
              </div>

              <ol className="mt-4 space-y-2.5">
                {!todayBlocks.length && <li className="text-sm text-ink-muted">No blocks scheduled for today.</li>}
                {todayBlocks.map((block) => {
                  const meta = block.subjectCode ? SUBJECT_META[block.subjectCode] : null;
                  const isReset = block.kind === "reset";

                  return (
                    <li
                      key={block.id}
                      className="flex items-center justify-between gap-3 rounded-[16px] border p-3"
                      style={{
                        backgroundColor: isReset ? "#F9F8F5" : meta?.blockHex ?? "#F9F8F5",
                        borderColor: isReset
                          ? "rgba(18,18,18,0.07)"
                          : meta?.borderHex ?? "rgba(18,18,18,0.07)",
                      }}
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-[10.5px] font-semibold text-ink/60">
                          {block.startTime} · {block.subtitle}
                        </p>
                        <p className="truncate text-sm font-semibold text-ink">{block.title}</p>
                      </div>
                      {block.objectiveId ? (
                        <Link
                          href={`/arena/${block.objectiveId}`}
                          aria-label={`Start ${block.title}`}
                          className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-surface transition hover:bg-black"
                        >
                          <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      ) : (
                        <span className="shrink-0 rounded-full border border-black/[0.07] bg-surface px-2.5 py-1 text-[10.5px] font-medium text-ink-muted">
                          Reset
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>

              <div className="mt-4 border-t border-black/[0.07] pt-3">
                <Link
                  href="/schedule"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:underline"
                >
                  Open Weekly Schedule
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </section>

            <section className="rounded-[24px] border border-black/[0.07] bg-surface p-5">
              <p className="text-xs font-medium text-ink-muted">
                My mistakes
              </p>
              <h2 className="mt-0.5 text-base font-bold text-ink">
                Error Pattern Snapshot
              </h2>
              <p className="mt-1 text-xs text-ink-muted">
                These are the mistakes you repeat most often.
              </p>

              {topErrorTags.length === 0 ? (
                <p className="mt-4 rounded-[14px] bg-surface-subtle p-4 text-xs text-ink-muted">
                  No mistakes to review yet.
                </p>
              ) : (
                <ul className="mt-4 space-y-3.5">
                  {topErrorTags.map((item) => (
                    <li key={item.tag}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-ink">{item.tag}</span>
                        <span className="font-mono text-ink-muted">
                          {item.weight} {item.weight === 1 ? "lapse" : "lapses"}
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-black/[0.06]">
                        <div
                          className="h-full rounded-full transition-[width] duration-300"
                          style={{
                            width: `${item.percent}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 border-t border-black/[0.07] pt-3">
                <Link
                  href="/mistakes"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:underline"
                >
                  Review mistakes
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </section>
          </div>
        </section>
      </div>

      <ConceptExplainerModal
        open={explainerObjective !== null}
        objective={explainerObjective}
        completedExercises={completedExercises}
        onToggleExercise={(key) => {
          const wasDone = Boolean(completedExercises[key]);
          toggleExercise(key);
          toast(wasDone ? "Exercise unchecked" : "Textbook exercise checked off", wasDone ? "default" : "pass");
        }}
        isRead={explainerObjective ? Boolean(readLessons[explainerObjective.id]) : false}
        onToggleRead={(id) => {
          const wasRead = Boolean(readLessons[id]);
          toggleLessonRead(id);
          toast(wasRead ? "Marked as unread" : "Lesson marked understood", wasRead ? "default" : "pass");
        }}
        onClose={() => setExplainerObjective(null)}
      />

      <SniperCardModal
        open={sniperObjective !== null}
        objective={sniperObjective}
        onClose={() => setSniperObjective(null)}
      />

      <TriageModal
        open={triageOpen}
        subjectLabel={
          selectedSubject ? SUBJECT_META[selectedSubject].label : "Semester 1 topics"
        }
        objectives={triageObjectives}
        onClose={() => setTriageOpen(false)}
        onComplete={(results) => {
          applyTriageResults(
          results.filter((item) => item.passed !== null).map((item) => ({
              objectiveId: item.objectiveId,
              correct: item.passed,
              responseMs: item.responseMs,
            })),
          );
        }}
      />
    </AppShell>
  );
}
