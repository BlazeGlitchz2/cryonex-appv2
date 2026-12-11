"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Clock, Play, Sparkles, Upload } from "lucide-react";
import { useCryonexStore } from "@/lib/data/store";
import { SUBJECT_META } from "@/lib/data/alhussan-seed";
import { getDueRedos, computeReadinessPercent } from "@/lib/fsrs/scheduler";
import type { ErrorTag, MasteryState, StudyObjective, SubjectCode } from "@/lib/types/cryonex";
import { AppShell } from "@/components/shell/AppShell";
import {
  PillButton,
  ReadinessRing,
  SearchCommandPill,
  StatusBadge,
  type StatusTone,
} from "@/components/ui/PillPrimitives";
import SubjectBentoCard from "@/components/study/SubjectBentoCard";
import SniperCardModal from "@/components/study/SniperCardModal";
import TriageModal from "@/components/study/TriageModal";

type MasteryFilter = "all" | "shaky_leech" | "exam_ready";

const MASTERY_FILTER_TABS: { id: MasteryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "shaky_leech", label: "Shaky & Leech" },
  { id: "exam_ready", label: "Exam-Ready" },
];

const MASTERY_BADGE: Record<MasteryState, { status: StatusTone; label: string }> = {
  exam_ready: { status: "pass", label: "Exam-Ready" },
  shaky: { status: "warn", label: "Shaky" },
  leech: { status: "fail", label: "Leech" },
  untested: { status: "neutral", label: "Untested" },
};

const ERROR_BAR_COLORS = ["#7E84E4", "#DF8976", "#69AE8E"] as const;
const DAY_MS = 24 * 60 * 60 * 1000;
const INITIAL_NOW_MS = Date.parse("2026-12-11T10:30:00.000Z");

export default function DashboardPage() {
  const {
    profile,
    campuses,
    examWindows,
    objectives,
    fsrsCards,
    mistakes,
    scheduleBlocks,
    applyTriageResults,
  } = useCryonexStore();

  const [nowMs, setNowMs] = useState<number>(INITIAL_NOW_MS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<SubjectCode | null>(null);
  const [masteryFilter, setMasteryFilter] = useState<MasteryFilter>("all");
  const [sniperObjective, setSniperObjective] = useState<StudyObjective | null>(null);
  const [triageOpen, setTriageOpen] = useState(false);

  useEffect(() => {
    setNowMs(Date.now());
  }, []);

  const currentCampus = useMemo(
    () => campuses.find((c) => c.id === profile.campusId) ?? campuses[0],
    [campuses, profile.campusId],
  );

  const activeObjectives = useMemo(
    () => objectives.filter((obj) => profile.activeSubjects.includes(obj.subjectCode)),
    [objectives, profile.activeSubjects],
  );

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
    return priority?.id ?? activeObjectives[0]?.id ?? "phys-2-1-3";
  }, [activeObjectives]);

  const primaryRedoObjectiveId = dueRedos[0]?.objectiveId ?? fallbackDrillId;

  const visibleExamWindows = useMemo(() => {
    const active = examWindows.filter(
      (win) => win.isActive && profile.activeSubjects.includes(win.subjectCode),
    );
    return active.length > 0 ? active : examWindows;
  }, [examWindows, profile.activeSubjects]);

  const filteredObjectives = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return activeObjectives.filter((obj) => {
      if (selectedSubject && obj.subjectCode !== selectedSubject) {
        return false;
      }

      if (masteryFilter === "shaky_leech") {
        if (obj.mastery !== "shaky" && obj.mastery !== "leech") {
          return false;
        }
      } else if (masteryFilter === "exam_ready") {
        if (obj.mastery !== "exam_ready") {
          return false;
        }
      }

      if (!query) return true;
      const subjectLabel = SUBJECT_META[obj.subjectCode].label.toLowerCase();
      return (
        obj.title.toLowerCase().includes(query) ||
        obj.syllabusCode.toLowerCase().includes(query) ||
        obj.unitName.toLowerCase().includes(query) ||
        subjectLabel.includes(query)
      );
    });
  }, [activeObjectives, selectedSubject, masteryFilter, searchQuery]);

  const triageObjectives = useMemo(() => {
    if (!selectedSubject) return activeObjectives;
    return activeObjectives.filter((obj) => obj.subjectCode === selectedSubject);
  }, [activeObjectives, selectedSubject]);

  const todayBlocks = useMemo(() => {
    const todayIso = new Date(nowMs).toISOString().slice(0, 10);
    const matching = scheduleBlocks.filter((blk) => blk.dayIso === todayIso);
    if (matching.length > 0) return matching;
    const firstDay = scheduleBlocks[0]?.dayIso;
    return firstDay ? scheduleBlocks.filter((blk) => blk.dayIso === firstDay) : [];
  }, [scheduleBlocks, nowMs]);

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

  const daysUntil = (isoDate: string) =>
    Math.max(0, Math.ceil((Date.parse(isoDate) - nowMs) / DAY_MS));

  return (
    <AppShell>
      <div className="mx-auto max-w-[1280px] space-y-6">
        {/* Top header row */}
        <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Al-Hussan Study List
              </h1>
              <StatusBadge status="synced" label={`Grade ${profile.grade}-${profile.section}`} />
            </div>
            <p className="mt-1 text-sm text-ink-muted">
              Term 2 Midterms · {currentCampus?.name ?? "Al-Hussan International School"} ·{" "}
              {profile.track}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <SearchCommandPill
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter syllabus codes, units, topics…"
              containerClassName="w-full sm:w-72"
            />
            <PillButton href={`/arena/${primaryRedoObjectiveId}`} size="md">
              {dueRedos.length > 0
                ? `Start ${dueRedos.length} ${dueRedos.length === 1 ? "Redo" : "Redos"} Due →`
                : "Start Cold Drill →"}
            </PillButton>
          </div>
        </header>

        {/* Top Exam Strip */}
        <section aria-label="Exam countdowns" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {visibleExamWindows.map((win) => {
            const meta = SUBJECT_META[win.subjectCode];
            const subjectObjectives = objectives.filter((o) => o.subjectCode === win.subjectCode);
            const readiness = computeReadinessPercent(subjectObjectives);
            const days = daysUntil(win.examDate);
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
                className={`flex items-center justify-between gap-3 rounded-[20px] border px-4 py-3 text-left transition-colors ${
                  isSelected
                    ? "border-ink bg-surface"
                    : "border-black/[0.07] bg-surface hover:bg-surface-subtle"
                }`}
              >
                <div className="min-w-0">
                  <p className="truncate font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                    {meta.shortName} MIDTERM · {days} {days === 1 ? "DAY" : "DAYS"}
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-ink">
                    {win.title}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {readiness}% exam-ready · {subjectObjectives.length} objectives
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

        {/* Row 1: 3-column pastel SubjectBentoCard grid */}
        <section aria-label="Active subjects">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {profile.activeSubjects.map((code) => {
              const subjectMeta = SUBJECT_META[code];
              const subjectObjs = objectives.filter((o) => o.subjectCode === code);
              const mastered = subjectObjs.filter((o) => o.mastery === "exam_ready").length;
              const win = examWindows.find((w) => w.subjectCode === code && w.isActive);
              const isSelected = selectedSubject === code;

              return (
                <SubjectBentoCard
                  key={code}
                  subject={subjectMeta}
                  unitName={subjectObjs[0]?.unitName ?? subjectMeta.label}
                  objectivesTotal={subjectObjs.length}
                  objectivesMastered={mastered}
                  daysLeft={win ? daysUntil(win.examDate) : undefined}
                  ctaLabel={isSelected ? "Showing in Hit List" : "Filter Hit List"}
                  className={isSelected ? "ring-2 ring-ink ring-offset-2 ring-offset-canvas" : ""}
                  onDrill={() =>
                    setSelectedSubject((current) => (current === code ? null : code))
                  }
                />
              );
            })}
          </div>
        </section>

        {/* Row 2: Desktop 65/35 asymmetric split */}
        <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)]">
          {/* Left (65%): Granular Syllabus Hit List */}
          <div className="rounded-[24px] border border-black/[0.07] bg-surface p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black/[0.07] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-bold tracking-tight text-ink">
                    Granular Syllabus Hit List
                  </h2>
                  <span className="rounded-full border border-black/[0.07] bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink-muted">
                    {filteredObjectives.length}
                  </span>
                  {selectedSubject ? (
                    <button
                      type="button"
                      onClick={() => setSelectedSubject(null)}
                      className="inline-flex items-center gap-1 rounded-full bg-surface-subtle px-2.5 py-0.5 text-[11px] font-medium text-ink hover:bg-black/[0.06]"
                    >
                      {SUBJECT_META[selectedSubject].shortName} ×
                    </button>
                  ) : null}
                </div>
                <p className="mt-1 text-xs text-ink-muted">
                  Atomic mark-scheme objectives. Preview the Sniper Card or launch a cold drill.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <PillButton
                  variant="secondary"
                  size="sm"
                  onClick={() => setTriageOpen(true)}
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Run 3-Min Triage
                </PillButton>
                <PillButton href="/sync" variant="secondary" size="sm">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  Upload Teacher Scope
                </PillButton>
              </div>
            </div>

            {/* Segmented filter tabs */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Filter objectives by mastery"
                className="inline-flex rounded-full border border-black/[0.07] bg-surface-subtle p-1"
              >
                {MASTERY_FILTER_TABS.map((tab) => {
                  const active = masteryFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setMasteryFilter(tab.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "bg-ink text-surface"
                          : "text-ink-muted hover:text-ink"
                      }`}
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
                      className="flex flex-col gap-3 py-3.5 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="rounded-full px-2 py-0.5 font-mono text-[10.5px] font-semibold text-ink"
                            style={{ backgroundColor: subj.blockHex }}
                          >
                            {subj.shortName} · {obj.syllabusCode}
                          </span>
                          <span className="truncate text-xs text-ink-subtle">
                            {obj.unitName}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-[15px] font-semibold text-ink">
                          {obj.title}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                        <span className="rounded-full border border-black/[0.07] bg-surface-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-ink-muted">
                          {scoreText}
                        </span>
                        <StatusBadge status={badge.status} label={badge.label} />
                        <button
                          type="button"
                          onClick={() => setSniperObjective(obj)}
                          className="rounded-full border border-black/[0.07] bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-surface-subtle"
                        >
                          Sniper Card
                        </button>
                        <PillButton
                          href={`/arena/${obj.id}`}
                          size="sm"
                          className="h-8 px-3.5 text-xs"
                        >
                          Drill →
                        </PillButton>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Right (35%): Today's 90-Min Plan + Error Pattern Snapshot */}
          <div className="space-y-5">
            {/* Today's 90-Min Plan */}
            <section className="rounded-[24px] border border-black/[0.07] bg-surface p-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                    Today&apos;s 90-Min Plan
                  </p>
                  <h2 className="mt-0.5 text-base font-bold text-ink">
                    40 / 10 / 40 Sprint Blocks
                  </h2>
                </div>
                <Clock className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
              </div>

              <ol className="mt-4 space-y-2.5">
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
                        <p className="truncate text-sm font-semibold text-ink">
                          {block.title}
                        </p>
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

            {/* Error Pattern Snapshot */}
            <section className="rounded-[24px] border border-black/[0.07] bg-surface p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                Mistake Ledger Telemetry
              </p>
              <h2 className="mt-0.5 text-base font-bold text-ink">
                Error Pattern Snapshot
              </h2>
              <p className="mt-1 text-xs text-ink-muted">
                Top mark-dropping habits across active and quarantined redos.
              </p>

              {topErrorTags.length === 0 ? (
                <p className="mt-4 rounded-[14px] bg-surface-subtle p-4 text-xs text-ink-muted">
                  Zero active errors logged yet.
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
                  Open Mistake Ledger
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </section>
          </div>
        </section>
      </div>

      <SniperCardModal
        open={sniperObjective !== null}
        objective={sniperObjective}
        onClose={() => setSniperObjective(null)}
      />

      <TriageModal
        open={triageOpen}
        subjectLabel={
          selectedSubject ? SUBJECT_META[selectedSubject].label : "Term 2 Rapid Triage"
        }
        objectives={triageObjectives}
        onClose={() => setTriageOpen(false)}
        onComplete={(results) => {
          applyTriageResults(
            results.map((item) => ({
              objectiveId: item.objectiveId,
              correct: item.passed,
              responseMs: item.passed ? 12_000 : 25_000,
            })),
          );
        }}
      />
    </AppShell>
  );
}
