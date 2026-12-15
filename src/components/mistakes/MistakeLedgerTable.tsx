"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarClock, Flame, Target, TriangleAlert } from "lucide-react";
import { calendarDays } from "@/lib/school-clock";
import { cn } from "@/lib/utils";
import type {
  ErrorTag,
  ExamWindow,
  MistakeEntry,
  StudyObjective,
  SubjectCode,
} from "@/lib/types/cryonex";

export interface MistakeLedgerTableProps {
  entries?: MistakeEntry[];
  objectives?: StudyObjective[];
  examWindows?: ExamWindow[];
  /** YYYY-MM-DD used for due + countdown math. Defaults to the demo date. */
  todayIso?: string;
  className?: string;
}

const SUBJECT_STYLE: Record<
  SubjectCode,
  { pill: string; dot: string; short: string }
> = {
  physics_0625: { pill: "border-physics-border bg-physics-bg", dot: "bg-physics-accent", short: "Physics" },
  math_0580: { pill: "border-math-border bg-math-bg", dot: "bg-math-accent", short: "Math" },
  english_0500: { pill: "border-english-border bg-english-bg", dot: "bg-english-accent", short: "English" },
  chemistry_0620: { pill: "border-science-border bg-science-bg", dot: "bg-science-accent", short: "Chem" },
  biology_0610: { pill: "border-english-border bg-english-bg", dot: "bg-english-accent", short: "Biology" },
  combined_0653: { pill: "border-physics-border bg-physics-bg", dot: "bg-physics-accent", short: "Combined" },
  ict_0417: { pill: "border-physics-border bg-physics-bg", dot: "bg-physics-accent", short: "ICT" },
  business_0450: { pill: "border-science-border bg-science-bg", dot: "bg-science-accent", short: "Business" },
  french_0520: { pill: "border-math-border bg-math-bg", dot: "bg-math-accent", short: "French" },
  urdu_0539: { pill: "border-english-border bg-english-bg", dot: "bg-english-accent", short: "Urdu" },
  arabic_sa: { pill: "border-science-border bg-science-bg", dot: "bg-science-accent", short: "Arabic" },
  asl_ar: { pill: "border-math-border bg-math-bg", dot: "bg-math-accent", short: "ASL" },
};

const ERROR_STYLE: Record<ErrorTag, { bar: string; chip: string }> = {
  "Unit Error": {
    bar: "bg-science-block",
    chip: "border-science-border bg-science-bg",
  },
  "Missing Keyword": {
    bar: "bg-english-block",
    chip: "border-english-border bg-english-bg",
  },
  "Wrong Formula": {
    bar: "bg-physics-block",
    chip: "border-physics-border bg-physics-bg",
  },
  "Misread Command Word": {
    bar: "bg-rose-block",
    chip: "border-math-border bg-math-bg",
  },
  "Algebra Slip": {
    bar: "bg-math-bg",
    chip: "border-math-border bg-math-bg",
  },
};

const ERROR_TAGS: ErrorTag[] = [
  "Unit Error",
  "Missing Keyword",
  "Wrong Formula",
  "Misread Command Word",
  "Algebra Slip",
];

const SAMPLE_OBJECTIVES: StudyObjective[] = [
  {
    id: "obj-phy-1",
    subjectCode: "physics_0625",
    examWindowId: "ex-phy",
    syllabusCode: "0625/4.1",
    unitName: "Forces & Motion",
    title: "Resultant force on a slope",
    mastery: "shaky",
    sniperCard: {
      formulaOrDefinition: "F = ma along the slope; W = mg sin θ",
      siUnits: "N",
      commonTrap: "Using cos θ for the parallel component",
      commandWordHint: "CALCULATE needs the magnitude AND direction",
    },
    rubricKeywords: ["resultant", "parallel component", "newton"],
    variants: [],
  },
  {
    id: "obj-phy-2",
    subjectCode: "physics_0625",
    examWindowId: "ex-phy",
    syllabusCode: "0625/4.4",
    unitName: "Momentum",
    title: "Conservation of momentum in collisions",
    mastery: "exam_ready",
    sniperCard: {
      formulaOrDefinition: "m1u1 + m2u2 = m1v1 + m2v2",
      siUnits: "kg m/s",
      commonTrap: "Dropping the direction sign after rebound",
      commandWordHint: "SHOW needs every substitution line",
    },
    rubricKeywords: ["momentum", "before", "after"],
    variants: [],
  },
  {
    id: "obj-math-1",
    subjectCode: "math_0580",
    examWindowId: "ex-math",
    syllabusCode: "0580/9.2",
    unitName: "Trigonometry",
    title: "Exact trig values without a calculator",
    mastery: "leech",
    sniperCard: {
      formulaOrDefinition: "sin 30 = 1/2, cos 60 = 1/2, tan 45 = 1",
      siUnits: "none",
      commonTrap: "Swapping sin and cos for 30/60",
      commandWordHint: "WRITE means no working marks",
    },
    rubricKeywords: ["exact", "surd", "simplest form"],
    variants: [],
  },
  {
    id: "obj-math-2",
    subjectCode: "math_0580",
    examWindowId: "ex-math",
    syllabusCode: "0580/6.1",
    unitName: "Algebra",
    title: "Rearranging formulae with brackets",
    mastery: "exam_ready",
    sniperCard: {
      formulaOrDefinition: "Expand, collect, divide by coefficient",
      siUnits: "none",
      commonTrap: "Sign flip when subtracting across the equals",
      commandWordHint: "SOLVE needs x = ... on its own line",
    },
    rubricKeywords: ["expand", "collect like terms"],
    variants: [],
  },
  {
    id: "obj-chem-1",
    subjectCode: "chemistry_0620",
    examWindowId: "ex-chem",
    syllabusCode: "0620/4.2",
    unitName: "Electrolysis",
    title: "Electrolysis half-equations",
    mastery: "leech",
    sniperCard: {
      formulaOrDefinition: "Cathode: reduction, gain of electrons",
      siUnits: "mol",
      commonTrap: "Reversing anode/cathode reactivity rule",
      commandWordHint: "EXPLAIN needs the particle-level reason",
    },
    rubricKeywords: ["electron", "reduction", "anode"],
    variants: [],
  },
  {
    id: "obj-eng-1",
    subjectCode: "english_0500",
    examWindowId: "ex-eng",
    syllabusCode: "0500/2.1",
    unitName: "Directed Writing",
    title: "ANALYSE vs DESCRIBE command words",
    mastery: "exam_ready",
    sniperCard: {
      formulaOrDefinition: "ANALYSE = effect on reader, quoted device",
      siUnits: "none",
      commonTrap: "Retelling the passage instead of analysing",
      commandWordHint: "ANALYSE needs the why, not the what",
    },
    rubricKeywords: ["effect", "reader", "evidence"],
    variants: [],
  },
];

const SAMPLE_ENTRIES: MistakeEntry[] = [
  {
    id: "mk-1",
    objectiveId: "obj-math-1",
    subjectCode: "math_0580",
    objectiveTitle: "Exact trig values without a calculator",
    errorTag: "Misread Command Word",
    whatWentWrong: "Wrote decimal values after a WRITE command word",
    fixRule: "WRITE = exact surd only. Never convert to decimals.",
    lapses: 3,
    nextRedoAt: "2026-12-10T09:00:00.000Z",
    resolvedCount: 1,
    status: "quarantined",
  },
  {
    id: "mk-2",
    objectiveId: "obj-phy-1",
    subjectCode: "physics_0625",
    objectiveTitle: "Resultant force on a slope",
    errorTag: "Wrong Formula",
    whatWentWrong: "Used cos θ for the parallel weight component",
    fixRule: "Parallel component is mg sin θ. Draw the triangle first.",
    lapses: 2,
    nextRedoAt: "2026-12-10T11:00:00.000Z",
    resolvedCount: 2,
    status: "active",
  },
  {
    id: "mk-3",
    objectiveId: "obj-chem-1",
    subjectCode: "chemistry_0620",
    objectiveTitle: "Electrolysis half-equations",
    errorTag: "Missing Keyword",
    whatWentWrong: "Never stated 'gain of electrons' at cathode",
    fixRule: "Every half-equation line names the electron transfer.",
    lapses: 3,
    nextRedoAt: "2026-12-11T09:00:00.000Z",
    resolvedCount: 0,
    status: "active",
  },
  {
    id: "mk-4",
    objectiveId: "obj-phy-2",
    subjectCode: "physics_0625",
    objectiveTitle: "Conservation of momentum in collisions",
    errorTag: "Unit Error",
    whatWentWrong: "Left momentum answer in g m/s",
    fixRule: "Convert grams to kg before any momentum line.",
    lapses: 1,
    nextRedoAt: "2026-12-12T09:00:00.000Z",
    resolvedCount: 3,
    status: "active",
  },
  {
    id: "mk-5",
    objectiveId: "obj-math-2",
    subjectCode: "math_0580",
    objectiveTitle: "Rearranging formulae with brackets",
    errorTag: "Algebra Slip",
    whatWentWrong: "Sign flipped when moving a negative term",
    fixRule: "Write the full line, then move. Never flip in your head.",
    lapses: 1,
    nextRedoAt: "2026-12-13T09:00:00.000Z",
    resolvedCount: 2,
    status: "active",
  },
  {
    id: "mk-6",
    objectiveId: "obj-eng-1",
    subjectCode: "english_0500",
    objectiveTitle: "ANALYSE vs DESCRIBE command words",
    errorTag: "Misread Command Word",
    whatWentWrong: "Described the scene instead of analysing effect",
    fixRule: "ANALYSE sentence frame: device → effect → reader response.",
    lapses: 2,
    nextRedoAt: "2026-12-14T09:00:00.000Z",
    resolvedCount: 0,
    status: "active",
  },
];

const SAMPLE_EXAMS: ExamWindow[] = [
  {
    id: "ex-phy",
    campusId: "al-hussan-jubail",
    grade: "Grade 10",
    subjectCode: "physics_0625",
    title: "Physics 0625 — Paper 4",
    examDate: "2026-12-21T08:00:00.000Z",
    isActive: true,
    lastSyncedLabel: "2 h ago",
  },
  {
    id: "ex-math",
    campusId: "al-hussan-jubail",
    grade: "Grade 10",
    subjectCode: "math_0580",
    title: "Math 0580 — Paper 2",
    examDate: "2026-12-24T08:00:00.000Z",
    isActive: true,
    lastSyncedLabel: "2 h ago",
  },
];

const SUBJECT_FILTERS: Array<{ value: "all" | SubjectCode; label: string }> = [
  { value: "all", label: "All subjects" },
  { value: "physics_0625", label: "Physics" },
  { value: "math_0580", label: "Math" },
  { value: "english_0500", label: "English" },
  { value: "chemistry_0620", label: "Chem" },
  { value: "biology_0610", label: "Biology" },
  { value: "combined_0653", label: "Combined" },
  { value: "ict_0417", label: "ICT" },
  { value: "business_0450", label: "Business" },
  { value: "french_0520", label: "French" },
  { value: "urdu_0539", label: "Urdu" },
  { value: "arabic_sa", label: "Arabic" },
  { value: "asl_ar", label: "ASL" },
];

function formatRedo(iso: string, todayIso: string): string {
  const days = calendarDays(todayIso, iso);
  if (days < 0) return "Overdue";
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days <= 7) return `In ${days} d`;
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "Asia/Riyadh",
  });
}

export default function MistakeLedgerTable({
  entries,
  objectives,
  examWindows,
  todayIso = "2026-12-10",
  className,
}: MistakeLedgerTableProps) {
  const [subjectFilter, setSubjectFilter] = useState<"all" | SubjectCode>("all");
  const [tagFilter, setTagFilter] = useState<"all" | ErrorTag>("all");

  const ledger = entries ?? SAMPLE_ENTRIES;
  const studyList = objectives ?? SAMPLE_OBJECTIVES;
  const exams = examWindows ?? SAMPLE_EXAMS;

  const activeEntries = useMemo(
    () => ledger.filter((entry) => entry.status === "active"),
    [ledger],
  );

  const dueCount = activeEntries.filter(
    (entry) => calendarDays(todayIso, entry.nextRedoAt) <= 0,
  ).length;

  const examReady = studyList.filter(
    (objective) => objective.mastery === "exam_ready",
  ).length;

  const topKiller = useMemo(() => {
    const counts = new Map<ErrorTag, number>();
    for (const entry of activeEntries) {
      counts.set(entry.errorTag, (counts.get(entry.errorTag) ?? 0) + 1);
    }
    let winner: { tag: ErrorTag; count: number } | null = null;
    for (const [tag, count] of counts) {
      if (!winner || count > winner.count) winner = { tag, count };
    }
    if (!winner || activeEntries.length === 0) return null;
    return {
      tag: winner.tag,
      share: Math.round((winner.count / activeEntries.length) * 100),
    };
  }, [activeEntries]);

  const nextExam = useMemo(() => {
    return exams.filter(exam => exam.isActive && calendarDays(todayIso, exam.examDate) >= 0).sort(
      (a, b) => Date.parse(a.examDate) - Date.parse(b.examDate),
    )[0];
  }, [exams, todayIso]);

  const breakdown = useMemo(() => {
    const counts = new Map<ErrorTag, number>();
    for (const entry of activeEntries) {
      counts.set(entry.errorTag, (counts.get(entry.errorTag) ?? 0) + 1);
    }
    const max = Math.max(1, ...counts.values());
    return ERROR_TAGS.map((tag) => ({
      tag,
      count: counts.get(tag) ?? 0,
      percent: Math.round(((counts.get(tag) ?? 0) / max) * 100),
    }));
  }, [activeEntries]);

  const visibleRows = useMemo(() => {
    return activeEntries
      .filter(
        (entry) =>
          subjectFilter === "all" || entry.subjectCode === subjectFilter,
      )
      .filter((entry) => tagFilter === "all" || entry.errorTag === tagFilter)
      .sort((a, b) => Date.parse(a.nextRedoAt) - Date.parse(b.nextRedoAt));
  }, [activeEntries, subjectFilter, tagFilter]);

  const firstDue = useMemo(() => {
    return [...activeEntries].sort(
      (a, b) => Date.parse(a.nextRedoAt) - Date.parse(b.nextRedoAt),
    )[0];
  }, [activeEntries]);

  return (
    <div className={cn("w-full min-w-0 bg-canvas", className)}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
            Review
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
            What to work on
          </h2>
        </div>
        {firstDue ? (
          <Link
            href={`/arena/${firstDue.objectiveId}`}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-surface transition hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Practise the next mistake
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        ) : (
          <span className="inline-flex items-center rounded-full bg-surface-subtle px-4 py-2.5 text-sm font-semibold text-ink-subtle">
            No reviews due
          </span>
        )}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <MetricCard
          icon={<Flame className="h-4 w-4 text-ink-muted" aria-hidden />}
          label="Ready for review"
          value={String(dueCount)}
          note={`${activeEntries.length} to review`}
        />
        <MetricCard
          icon={<Target className="h-4 w-4 text-ink-muted" aria-hidden />}
          label="Exam-ready topics"
          value={`${examReady}/${studyList.length}`}
          note="In your study list"
        />
        <MetricCard
          icon={<TriangleAlert className="h-4 w-4 text-ink-muted" aria-hidden />}
          label="Most common mistake"
          value={topKiller ? topKiller.tag : "None yet"}
          note={topKiller ? `${topKiller.share}% of active mistakes` : "Try a question"}
          tone={topKiller ? ERROR_STYLE[topKiller.tag].chip : undefined}
        />
        <MetricCard
          icon={<CalendarClock className="h-4 w-4 text-ink-muted" aria-hidden />}
          label="Next exam"
          value={
            nextExam
              ? formatRedo(nextExam.examDate, todayIso)
              : "No window"
          }
          note={nextExam ? nextExam.title : "Check class updates"}
        />
      </div>

      <section className="mt-4 rounded-[24px] border border-black/[0.07] bg-surface p-5">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm font-semibold text-ink">Error breakdown</h2>
          <span className="font-mono text-[11px] text-ink-subtle">
            {activeEntries.length} dropped marks
          </span>
        </div>
        <div className="mt-3 flex flex-col gap-2">
          {breakdown.map((row) => (
            <div key={row.tag} className="grid grid-cols-[128px_1fr_28px] items-center gap-3">
              <span className="truncate text-[11px] font-medium text-ink-muted">
                {row.tag}
              </span>
              <span className="h-2.5 overflow-hidden rounded-full bg-surface-subtle">
                <span
                  className={cn("block h-full rounded-full", ERROR_STYLE[row.tag].bar)}
                  style={{ width: `${Math.max(row.percent, row.count > 0 ? 6 : 0)}%` }}
                />
              </span>
              <span className="text-right font-mono text-[11px] tabular-nums text-ink-muted">
                {row.count}
              </span>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-4 flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {SUBJECT_FILTERS.map((filter) => (
            <FilterPill
              key={filter.value}
              active={subjectFilter === filter.value}
              onClick={() => setSubjectFilter(filter.value)}
            >
              {filter.label}
            </FilterPill>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <FilterPill active={tagFilter === "all"} onClick={() => setTagFilter("all")}>
            All tags
          </FilterPill>
          {ERROR_TAGS.map((tag) => (
            <FilterPill
              key={tag}
              active={tagFilter === tag}
              onClick={() => setTagFilter(tag)}
            >
              {tag}
            </FilterPill>
          ))}
        </div>
      </div>

      <section className="mistake-results mt-3 overflow-hidden rounded-[24px] border border-black/[0.07] bg-surface" aria-label="Mistakes to review">
        <ul className="mistake-list">
          {visibleRows.length === 0 && <li>No mistakes match these filters.</li>}
          {visibleRows.map((entry) => {
            const style = SUBJECT_STYLE[entry.subjectCode];
            return (
              <li key={entry.id}>
                <div>
                  <span className={cn("rounded-full border px-3 py-1", style.pill)}>{style.short}</span>
                  <span className={cn("rounded-full border px-3 py-1", ERROR_STYLE[entry.errorTag].chip)}>{entry.errorTag}</span>
                </div>
                <h3 dir="auto">{entry.objectiveTitle}</h3>
                <p dir="auto">{entry.fixRule}</p>
                <div>
                  <span>Missed {entry.lapses} {entry.lapses === 1 ? "time" : "times"}<br />Review: {formatRedo(entry.nextRedoAt, todayIso)}</span>
                  <Link className="cx-action" href={`/arena/${entry.objectiveId}`}>
                    Try again <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-left">
            <thead>
              <tr className="border-b border-black/[0.07]">
                <Th>Subject</Th>
                <Th>Objective</Th>
                <Th>Error Tag</Th>
                <Th>Exact Fix Rule</Th>
                <Th className="text-center">Lapses</Th>
                <Th>Next Redo</Th>
                <Th className="text-right">
                  <span className="sr-only">Drill</span>
                </Th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-sm text-ink-muted">
                    No mistakes match these filters.
                  </td>
                </tr>
              ) : (
                visibleRows.map((entry) => {
                  const style = SUBJECT_STYLE[entry.subjectCode];
                  const urgent = calendarDays(todayIso, entry.nextRedoAt) <= 0;
                  return (
                    <tr
                      key={entry.id}
                      className="border-b border-black/[0.07] last:border-b-0 hover:bg-surface-subtle/60"
                    >
                      <td className="px-4 py-3.5">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium text-ink",
                            style.pill,
                          )}
                        >
                          <span className={cn("h-1.5 w-1.5 rounded-full", style.dot)} />
                          {style.short}
                        </span>
                      </td>
                      <td className="max-w-[220px] px-4 py-3.5">
                        <p className="truncate text-[13px] font-medium text-ink">
                          {entry.objectiveTitle}
                        </p>
                        {entry.lapses >= 3 ? (
                          <span className="mt-1 inline-block rounded-full bg-surface-subtle px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-muted">
                            Needs extra practice
                          </span>
                        ) : null}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={cn(
                            "inline-flex rounded-full border px-2.5 py-1 text-[11px] font-medium text-ink",
                            ERROR_STYLE[entry.errorTag].chip,
                          )}
                        >
                          {entry.errorTag}
                        </span>
                      </td>
                      <td className="max-w-[320px] px-4 py-3.5">
                        <span className="text-sm leading-relaxed text-ink-muted">
                          {entry.fixRule}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <span
                          className={cn(
                            "font-mono text-xs tabular-nums",
                            entry.lapses >= 3 ? "font-semibold text-ink" : "text-ink-muted",
                          )}
                        >
                          {entry.lapses}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <span
                          className={cn(
                            "font-mono text-[11px]",
                            urgent ? "font-semibold text-status-fail" : "text-ink-muted",
                          )}
                        >
                          {formatRedo(entry.nextRedoAt, todayIso)}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <Link
                          href={`/arena/${entry.objectiveId}`}
                          className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-[11px] font-semibold text-surface transition hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                        >
                          Try again
                          <ArrowRight className="h-3 w-3" aria-hidden />
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function MetricCard({
  icon,
  label,
  value,
  note,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  note: string;
  tone?: string;
}) {
  return (
    <div className="rounded-[20px] border border-black/[0.07] bg-surface p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[10px] font-medium uppercase tracking-[0.1em] text-ink-subtle">
          {label}
        </p>
        {icon}
      </div>
      <div className="mt-2 flex flex-col gap-1.5">
        {tone ? (
          <span
            className={cn(
              "inline-flex w-fit max-w-full rounded-full border px-2.5 py-1 text-sm font-semibold text-ink",
              tone,
            )}
          >
            <span className="truncate">{value}</span>
          </span>
        ) : (
          <span className="text-xl font-semibold leading-none tracking-tight text-ink">
            {value}
          </span>
        )}
        <p className="truncate text-[11px] text-ink-muted">{note}</p>
      </div>
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full px-3 py-1.5 text-[11px] font-medium transition",
        active
          ? "bg-ink text-surface"
          : "border border-black/[0.07] bg-surface text-ink-muted hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}

function Th({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <th
      scope="col"
      className={cn(
        "px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ink-subtle",
        className,
      )}
    >
      {children}
    </th>
  );
}
