"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  ExamWindow,
  ScheduleBlock,
  SubjectCode,
} from "@/lib/types/cryonex";

export interface UnscheduledRedo {
  objectiveId: string;
  title: string;
  subjectCode: SubjectCode;
  lapses: number;
  dueAt: string;
}

export interface ScheduleBoardProps {
  blocks?: ScheduleBlock[];
  examWindows?: ExamWindow[];
  unscheduledRedos?: UnscheduledRedo[];
  onAddBlock?: (block: ScheduleBlock) => void;
  /** YYYY-MM-DD used for exam countdowns. Defaults to the demo date. */
  todayIso?: string;
  className?: string;
}

const SUBJECT_STYLE: Record<
  SubjectCode,
  { card: string; dot: string; short: string }
> = {
  physics_0625: { card: "border-physics-border bg-physics-bg", dot: "bg-physics-accent", short: "Physics" },
  math_0580: { card: "border-math-border bg-math-bg", dot: "bg-math-accent", short: "Math" },
  english_0500: { card: "border-english-border bg-english-bg", dot: "bg-english-accent", short: "English" },
  chemistry_0620: { card: "border-science-border bg-science-bg", dot: "bg-science-accent", short: "Chem" },
  biology_0610: { card: "border-english-border bg-english-bg", dot: "bg-english-accent", short: "Biology" },
  combined_0653: { card: "border-physics-border bg-physics-bg", dot: "bg-physics-accent", short: "Combined" },
  ict_0417: { card: "border-physics-border bg-physics-bg", dot: "bg-physics-accent", short: "ICT" },
  business_0450: { card: "border-science-border bg-science-bg", dot: "bg-science-accent", short: "Business" },
  french_0520: { card: "border-math-border bg-math-bg", dot: "bg-math-accent", short: "French" },
  urdu_0539: { card: "border-english-border bg-english-bg", dot: "bg-english-accent", short: "Urdu" },
  arabic_sa: { card: "border-science-border bg-science-bg", dot: "bg-science-accent", short: "Arabic" },
  asl_ar: { card: "border-math-border bg-math-bg", dot: "bg-math-accent", short: "ASL" },
};

const WEEK = [
  { day: "Mon", date: 10, iso: "2026-12-10" },
  { day: "Tue", date: 11, iso: "2026-12-11" },
  { day: "Wed", date: 12, iso: "2026-12-12" },
  { day: "Thu", date: 13, iso: "2026-12-13" },
  { day: "Fri", date: 14, iso: "2026-12-14" },
  { day: "Sat", date: 15, iso: "2026-12-15" },
  { day: "Sun", date: 16, iso: "2026-12-16" },
] as const;

const SAMPLE_BLOCKS: ScheduleBlock[] = [
  {
    id: "blk-1",
    dayIso: "2026-12-10",
    startTime: "16:00",
    durationMin: 40,
    title: "Physics Midterm Drill",
    subtitle: "0625 · Forces & motion · 6 due redos",
    kind: "drill",
    subjectCode: "physics_0625",
    objectiveId: "obj-phy-1",
  },
  {
    id: "blk-2",
    dayIso: "2026-12-10",
    startTime: "17:00",
    durationMin: 10,
    title: "Screen-Free Reset",
    subtitle: "Walk, water, no phone. Non-negotiable.",
    kind: "reset",
  },
  {
    id: "blk-3",
    dayIso: "2026-12-10",
    startTime: "17:15",
    durationMin: 35,
    title: "Math Autopsy",
    subtitle: "0580 · Trig identities · M1/A1 rubric",
    kind: "autopsy",
    subjectCode: "math_0580",
    objectiveId: "obj-math-1",
  },
  {
    id: "blk-4",
    dayIso: "2026-12-11",
    startTime: "15:30",
    durationMin: 45,
    title: "Chemistry Leech Drill",
    subtitle: "0620 · Electrolysis · 3 lapses quarantined",
    kind: "drill",
    subjectCode: "chemistry_0620",
    objectiveId: "obj-chem-1",
  },
  {
    id: "blk-5",
    dayIso: "2026-12-12",
    startTime: "16:30",
    durationMin: 30,
    title: "English Command-Word Drill",
    subtitle: "0500 · ANALYSE vs DESCRIBE traps",
    kind: "drill",
    subjectCode: "english_0500",
    objectiveId: "obj-eng-1",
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
  {
    id: "ex-chem",
    campusId: "al-hussan-jubail",
    grade: "Grade 10",
    subjectCode: "chemistry_0620",
    title: "Chemistry 0620 — Paper 4",
    examDate: "2027-01-05T08:00:00.000Z",
    isActive: true,
    lastSyncedLabel: "1 d ago",
  },
];

const SAMPLE_REDOS: UnscheduledRedo[] = [
  {
    objectiveId: "obj-phy-1",
    title: "Resultant force on a slope",
    subjectCode: "physics_0625",
    lapses: 2,
    dueAt: "2026-12-10T09:00:00.000Z",
  },
  {
    objectiveId: "obj-math-1",
    title: "Exact trig values, no calculator",
    subjectCode: "math_0580",
    lapses: 1,
    dueAt: "2026-12-10T11:00:00.000Z",
  },
  {
    objectiveId: "obj-chem-1",
    title: "Electrolysis half-equations",
    subjectCode: "chemistry_0620",
    lapses: 3,
    dueAt: "2026-12-11T09:00:00.000Z",
  },
];

const KIND_OPTIONS = [
  { value: "drill", label: "Drill" },
  { value: "autopsy", label: "Autopsy" },
  { value: "reset", label: "Reset" },
] as const;

function toMinutes(clock: string): number {
  const [h, m] = clock.split(":").map(Number);
  return h * 60 + m;
}

function toClock(total: number): string {
  const hour = Math.floor(total / 60) % 24;
  const minute = total % 60;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

function daysBetween(fromIso: string, toIso: string): number {
  const from = Date.parse(`${fromIso}T00:00:00.000Z`);
  const to = Date.parse(toIso);
  return Math.max(0, Math.ceil((to - from) / 86_400_000));
}

function nextFreeSlot(dayBlocks: ScheduleBlock[]): string {
  const latestEnd = dayBlocks.reduce((max, block) => {
    return Math.max(max, toMinutes(block.startTime) + block.durationMin);
  }, 0);
  const base = latestEnd > 0 ? latestEnd + 15 : 16 * 60;
  return toClock(Math.ceil(base / 15) * 15);
}

export default function ScheduleBoard({
  blocks,
  examWindows,
  unscheduledRedos,
  onAddBlock,
  todayIso = "2026-12-10",
  className,
}: ScheduleBoardProps) {
  const [selectedDay, setSelectedDay] = useState<string>(WEEK[0].iso);
  const [addedBlocks, setAddedBlocks] = useState<ScheduleBlock[]>([]);
  const [scheduledRedos, setScheduledRedos] = useState<string[]>([]);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftTime, setDraftTime] = useState("18:00");
  const [draftDuration, setDraftDuration] = useState("40");
  const [draftKind, setDraftKind] = useState<ScheduleBlock["kind"]>("drill");

  const allBlocks = useMemo(
    () => [...(blocks ?? SAMPLE_BLOCKS), ...addedBlocks],
    [blocks, addedBlocks],
  );
  const exams = examWindows ?? SAMPLE_EXAMS;
  const redos = unscheduledRedos ?? SAMPLE_REDOS;

  const dayBlocks = useMemo(
    () =>
      allBlocks
        .filter((block) => block.dayIso === selectedDay)
        .sort((a, b) => toMinutes(a.startTime) - toMinutes(b.startTime)),
    [allBlocks, selectedDay],
  );

  const openRedos = redos.filter(
    (redo) => !scheduledRedos.includes(redo.objectiveId),
  );

  const selectedIndex = WEEK.findIndex((day) => day.iso === selectedDay);

  const appendBlock = (block: ScheduleBlock) => {
    setAddedBlocks((current) => [...current, block]);
    onAddBlock?.(block);
  };

  const handleQuickAdd = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = draftTitle.trim();
    if (!title) return;
    const durationMin = Math.min(
      180,
      Math.max(5, Number.parseInt(draftDuration, 10) || 40),
    );
    appendBlock({
      id: `blk-${Date.now()}`,
      dayIso: selectedDay,
      startTime: draftTime,
      durationMin,
      title,
      subtitle: draftKind === "reset" ? "Recovery block" : "Added from quick-add",
      kind: draftKind,
    });
    setDraftTitle("");
    setIsAddOpen(false);
  };

  const scheduleRedo = (redo: UnscheduledRedo) => {
    appendBlock({
      id: `redo-${redo.objectiveId}-${Date.now()}`,
      dayIso: selectedDay,
      startTime: nextFreeSlot(dayBlocks),
      durationMin: 40,
      title: `${redo.title} Redo`,
      subtitle: `${SUBJECT_STYLE[redo.subjectCode].short} · FSRS-7 due redo · ${redo.lapses} lapses`,
      kind: "drill",
      subjectCode: redo.subjectCode,
      objectiveId: redo.objectiveId,
    });
    setScheduledRedos((current) => [...current, redo.objectiveId]);
  };

  return (
    <div className={cn("w-full bg-canvas", className)}>
      <section className="rounded-[24px] border border-black/[0.07] bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
              Mon 10 – Sun 16
            </p>
            <div className="mt-1 flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-ink-subtle" aria-hidden />
              <h2 className="text-2xl font-semibold tracking-tight text-ink">
                Dec, 2026
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsAddOpen(true)}
              aria-label="Quick-add study block"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-surface transition hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <Plus className="h-4.5 w-4.5" strokeWidth={2.2} aria-hidden />
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-surface-subtle px-3 py-1.5 text-xs font-medium text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-status-synced" />
              Synced · Al-Hussan
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-stretch gap-1.5 overflow-x-auto pb-1 sm:gap-2">
          <button
            type="button"
            aria-label="Previous week"
            disabled={selectedIndex === 0}
            onClick={() =>
              setSelectedDay(WEEK[Math.max(0, selectedIndex - 1)].iso)
            }
            className="hidden w-8 shrink-0 items-center justify-center rounded-full text-ink-subtle transition hover:text-ink disabled:opacity-30 sm:flex"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden />
          </button>

          {WEEK.map((day) => {
            const active = day.iso === selectedDay;
            return (
              <button
                key={day.iso}
                type="button"
                onClick={() => setSelectedDay(day.iso)}
                aria-pressed={active}
                className={cn(
                  "flex h-20 min-w-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-full transition",
                  active
                    ? "bg-ink text-surface"
                    : "text-ink-muted hover:bg-surface-subtle",
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[10px] uppercase tracking-[0.1em]",
                    active ? "text-surface/60" : "text-ink-subtle",
                  )}
                >
                  {day.day}
                </span>
                <span className="text-base font-semibold">{day.date}</span>
              </button>
            );
          })}

          <button
            type="button"
            aria-label="Next week"
            disabled={selectedIndex === WEEK.length - 1}
            onClick={() =>
              setSelectedDay(
                WEEK[Math.min(WEEK.length - 1, selectedIndex + 1)].iso,
              )
            }
            className="hidden w-8 shrink-0 items-center justify-center rounded-full text-ink-subtle transition hover:text-ink disabled:opacity-30 sm:flex"
          >
            <ChevronRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </section>

      <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,72fr)_minmax(0,28fr)] lg:gap-5">
        <section aria-label="Time-blocked study feed">
          <div className="mb-3 flex items-baseline justify-between">
            <h3 className="text-sm font-semibold text-ink">Today&apos;s blocks</h3>
            <span className="font-mono text-[11px] text-ink-subtle">
              {dayBlocks.length} blocks ·{" "}
              {dayBlocks.reduce((sum, block) => sum + block.durationMin, 0)} min
            </span>
          </div>

          <div className="border-t border-black/[0.07]">
            {dayBlocks.length === 0 ? (
              <div className="mt-2 rounded-[20px] border border-dashed border-black/[0.12] bg-surface-subtle px-5 py-10 text-center">
                <p className="text-sm font-medium text-ink">No blocks yet</p>
                <p className="mt-1 text-xs text-ink-muted">
                  Add a drill or schedule a due redo from the rail.
                </p>
              </div>
            ) : (
              dayBlocks.map((block) => (
                <BlockRow key={block.id} block={block} />
              ))
            )}
          </div>
        </section>

        <aside className="flex flex-col gap-4" aria-label="Exam countdown and due redos">
          <div>
            <h3 className="mb-3 text-sm font-semibold text-ink">
              Exam countdown
            </h3>
            <div className="flex flex-col gap-2.5">
              {exams.length === 0 ? (
                <p className="rounded-[16px] border border-black/[0.07] bg-surface px-4 py-3 text-xs text-ink-muted">
                  No active exam windows.
                </p>
              ) : (
                exams.map((exam) => {
                  const style = SUBJECT_STYLE[exam.subjectCode];
                  const days = daysBetween(todayIso, exam.examDate);
                  return (
                    <div
                      key={exam.id}
                      className="rounded-[18px] border border-black/[0.07] bg-surface p-4"
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          className={cn("h-1.5 w-1.5 rounded-full", style.dot)}
                        />
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
                          {exam.subjectCode.split("_")[0].toUpperCase()} ·{" "}
                          {exam.lastSyncedLabel}
                        </p>
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-ink">
                        {exam.title}
                      </p>
                      <div className="mt-2 flex items-end justify-between">
                        <p className="font-mono text-2xl font-semibold leading-none text-ink">
                          {days}
                          <span className="ml-1 text-[11px] font-normal text-ink-subtle">
                            days
                          </span>
                        </p>
                        <p className="text-[10px] text-ink-subtle">
                          FSRS clamped
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="rounded-[20px] border border-black/[0.07] bg-surface p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-ink">
                Due redos · FSRS-7
              </h3>
              <span className="rounded-full bg-surface-subtle px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                {openRedos.length} unscheduled
              </span>
            </div>

            <div className="mt-3 flex flex-col gap-2">
              {openRedos.length === 0 ? (
                <p className="rounded-[14px] bg-surface-subtle px-3 py-3 text-xs text-ink-muted">
                  All due redos scheduled. Clean queue.
                </p>
              ) : (
                openRedos.map((redo) => {
                  const style = SUBJECT_STYLE[redo.subjectCode];
                  return (
                    <div
                      key={redo.objectiveId}
                      className="rounded-[14px] border border-black/[0.07] bg-surface-subtle p-3"
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          className={cn("h-1.5 w-1.5 rounded-full", style.dot)}
                        />
                        <span className="text-[10px] font-medium uppercase tracking-[0.08em] text-ink-subtle">
                          {style.short} · {redo.lapses} lapses
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] font-medium leading-snug text-ink">
                        {redo.title}
                      </p>
                      <button
                        type="button"
                        onClick={() => scheduleRedo(redo)}
                        className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[11px] font-semibold text-surface transition hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                      >
                        Schedule 40m Block
                        <ArrowRight className="h-3 w-3" aria-hidden />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </aside>
      </div>

      {isAddOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/35 p-4 backdrop-blur-[2px] sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label="Quick-add study block"
          onClick={() => setIsAddOpen(false)}
        >
          <form
            onSubmit={handleQuickAdd}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md rounded-[24px] border border-black/[0.07] bg-surface p-6"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                  {selectedDay}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-ink">
                  Add study block
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAddOpen(false)}
                aria-label="Close quick-add"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.07] text-ink-muted hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <label className="mt-4 block text-xs font-medium text-ink-muted">
              Block title
              <input
                value={draftTitle}
                onChange={(event) => setDraftTitle(event.target.value)}
                placeholder="e.g. Physics Midterm Drill"
                required
                className="mt-1.5 w-full rounded-xl border border-black/[0.07] bg-surface-subtle px-3 py-2.5 text-sm text-ink outline-none placeholder:text-ink-subtle focus:border-ink/25"
              />
            </label>

            <div className="mt-3 grid grid-cols-3 gap-2">
              <label className="block text-xs font-medium text-ink-muted">
                Start
                <input
                  type="time"
                  value={draftTime}
                  onChange={(event) => setDraftTime(event.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-black/[0.07] bg-surface-subtle px-2.5 py-2 text-sm text-ink outline-none focus:border-ink/25"
                />
              </label>
              <label className="block text-xs font-medium text-ink-muted">
                Minutes
                <input
                  type="number"
                  min={5}
                  max={180}
                  step={5}
                  value={draftDuration}
                  onChange={(event) => setDraftDuration(event.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-black/[0.07] bg-surface-subtle px-2.5 py-2 font-mono text-sm text-ink outline-none focus:border-ink/25"
                />
              </label>
              <label className="block text-xs font-medium text-ink-muted">
                Kind
                <select
                  value={draftKind}
                  onChange={(event) =>
                    setDraftKind(event.target.value as ScheduleBlock["kind"])
                  }
                  className="mt-1.5 w-full rounded-xl border border-black/[0.07] bg-surface-subtle px-2.5 py-2 text-sm text-ink outline-none focus:border-ink/25"
                >
                  {KIND_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <button
              type="submit"
              className="mt-4 w-full rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-surface transition hover:bg-ink/85"
            >
              Add to {WEEK.find((day) => day.iso === selectedDay)?.day ?? "day"}
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
}

function BlockRow({ block }: { block: ScheduleBlock }) {
  const style = block.subjectCode ? SUBJECT_STYLE[block.subjectCode] : null;
  const isReset = block.kind === "reset";

  const card = (
    <div
      className={cn(
        "flex items-center justify-between gap-3 rounded-[18px] border px-4 py-3.5 transition",
        isReset
          ? "border-black/[0.07] bg-surface-subtle"
          : (style?.card ?? "border-black/[0.07] bg-surface"),
        block.objectiveId && "hover:brightness-[0.985]",
      )}
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="truncate text-sm font-semibold text-ink">
            {block.title}
          </p>
          <span className="font-mono text-[10px] text-ink-muted">
            · {block.durationMin} min
          </span>
          {block.kind === "autopsy" ? (
            <span className="rounded-full bg-surface/70 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-muted">
              Autopsy
            </span>
          ) : null}
        </div>
        <p className="mt-0.5 truncate text-xs text-ink-muted">
          {block.subtitle}
        </p>
      </div>
      {block.objectiveId ? (
        <ArrowRight className="h-4 w-4 shrink-0 text-ink/40" aria-hidden />
      ) : null}
    </div>
  );

  return (
    <div className="grid grid-cols-[58px_1fr] items-start gap-3 border-b border-black/[0.07] py-3.5 sm:grid-cols-[72px_1fr] sm:gap-4">
      <span className="pt-3 font-mono text-[12px] tabular-nums text-ink-muted sm:text-[13px]">
        {block.startTime}
      </span>
      {block.objectiveId ? (
        <Link
          href={`/arena/${block.objectiveId}`}
          className="block rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {card}
        </Link>
      ) : (
        card
      )}
    </div>
  );
}
