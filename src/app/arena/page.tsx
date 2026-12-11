"use client";

import Link from "next/link";
import { ArrowRight, Clock3, Flame } from "lucide-react";

import { AppShell } from "@/components/shell/AppShell";
import {
  PillButton,
  ReadinessRing,
  StatusBadge,
} from "@/components/ui/PillPrimitives";
import { SUBJECT_META } from "@/lib/data/alhussan-seed";
import { CryonexProvider, useCryonexStore } from "@/lib/data/store";
import { computeReadinessPercent, getDueRedos } from "@/lib/fsrs/scheduler";
import type { StudyObjective } from "@/lib/types/cryonex";
import { cn } from "@/lib/utils";

const FALLBACK_OBJECTIVE_ID = "phys-ch4-moments";

const MASTERY_LABEL: Record<StudyObjective["mastery"], string> = {
  untested: "Untested",
  shaky: "Shaky",
  leech: "Leech",
  exam_ready: "Exam-Ready",
};

function masteryTone(
  mastery: StudyObjective["mastery"],
): "neutral" | "warn" | "fail" | "pass" {
  if (mastery === "exam_ready") return "pass";
  if (mastery === "shaky") return "warn";
  if (mastery === "leech") return "fail";
  return "neutral";
}

export default function ArenaPickerPage() {
  return (
    <AppShell compact>
      <CryonexProvider>
        <ArenaPicker />
      </CryonexProvider>
    </AppShell>
  );
}

function ArenaPicker() {
  const { objectives, fsrsCards } = useCryonexStore();
  const dueCards = getDueRedos(fsrsCards);
  const dueIds = new Set(dueCards.map((card) => card.objectiveId));

  // Due cards first, then anything shaky or leeching. Dedupe by objective id.
  const ordered: StudyObjective[] = [];
  const seen = new Set<string>();
  const pushObjective = (candidate?: StudyObjective) => {
    if (!candidate || seen.has(candidate.id)) return;
    seen.add(candidate.id);
    ordered.push(candidate);
  };

  for (const card of dueCards) {
    pushObjective(objectives.find((objective) => objective.id === card.objectiveId));
  }
  for (const objective of objectives) {
    if (objective.mastery === "shaky" || objective.mastery === "leech") {
      pushObjective(objective);
    }
  }

  const recommended =
    ordered[0] ??
    objectives.find((objective) => objective.id === FALLBACK_OBJECTIVE_ID) ??
    objectives[0];
  const queue = ordered
    .filter((objective) => objective.id !== recommended?.id)
    .slice(0, 4);
  const readiness = computeReadinessPercent(objectives);
  const readyCount = objectives.filter(
    (objective) => objective.mastery === "exam_ready",
  ).length;

  if (!recommended) {
    return (
      <div className="mx-auto w-full max-w-[1320px]">
        <div className="rounded-[24px] border border-black/[0.07] bg-surface p-8">
          <h1 className="text-[22px] font-semibold tracking-[-0.01em] text-ink">
            No objectives loaded yet.
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            Sync your class rep scope or open the study lists to seed the arena.
          </p>
          <PillButton href="/dashboard" className="mt-5">
            Open Study Lists
          </PillButton>
        </div>
      </div>
    );
  }

  const meta = SUBJECT_META[recommended.subjectCode];

  return (
    <div className="mx-auto w-full max-w-[1320px]">
      <header>
        <p className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-surface px-3 py-1 text-[11px] font-semibold text-ink-muted">
          <Flame className="h-3.5 w-3.5 text-ink" strokeWidth={1.75} aria-hidden="true" />
          Recall Arena
        </p>
        <h1 className="mt-4 max-w-[22ch] text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-ink sm:text-[36px]">
          Cold attempt first. Mark scheme second.
        </h1>
        <p className="mt-3 max-w-[58ch] text-[14px] leading-relaxed text-ink-muted">
          The arena locks the Examiner Autopsy until you show typed working,
          Apple Pencil ink, or a photo of your steps.
        </p>
      </header>

      <div className="mt-7 grid gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <section className="relative overflow-hidden rounded-[26px] border border-black/[0.07] bg-surface p-6 sm:p-7">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/3d/arena-atom.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-12 h-44 w-44 select-none object-contain opacity-80"
          />

          <div className="relative">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] px-2.5 py-1 text-[10.5px] font-semibold text-ink"
                style={{ backgroundColor: meta.blockHex }}
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: meta.accentHex }}
                />
                {meta.label}
              </span>
              <StatusBadge
                status={masteryTone(recommended.mastery)}
                label={MASTERY_LABEL[recommended.mastery]}
              />
              {recommended.lastScore ? (
                <span className="rounded-full border border-black/[0.07] bg-surface-subtle px-2.5 py-1 text-[10.5px] font-medium text-ink-muted">
                  Last {recommended.lastScore.awarded}/{recommended.lastScore.total}
                </span>
              ) : null}
            </div>

            <p className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
              Syllabus {recommended.syllabusCode} · {recommended.unitName}
            </p>
            <h2 className="mt-1.5 max-w-[24ch] text-[25px] font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-[31px]">
              {recommended.title}
            </h2>
            <p className="mt-2 max-w-[46ch] text-[13px] leading-relaxed text-ink-muted">
              {recommended.variants.length} variants ready. The 45-second scalpel
              stays locked, so the first attempt is always cold.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <PillButton href={`/arena/${recommended.id}`} size="lg">
                Enter Arena
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </PillButton>
              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ink-muted">
                <Clock3 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                45s hint gate · {recommended.variants[0]?.marks ?? 0} marks
              </span>
            </div>

            <div className="mt-6 flex items-center gap-3 rounded-[18px] border border-black/[0.07] bg-surface-subtle px-4 py-3">
              <ReadinessRing value={readiness} size={54} />
              <div className="min-w-0">
                <p className="text-[12px] font-semibold text-ink">
                  Overall readiness
                </p>
                <p className="mt-0.5 text-[11.5px] text-ink-muted">
                  {readyCount} of {objectives.length} objectives exam-ready
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[26px] border border-black/[0.07] bg-surface p-4 sm:p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-[14px] font-semibold text-ink">
              Today&apos;s Queue
            </h2>
            <span className="font-mono text-[11px] tabular-nums text-ink-subtle">
              {ordered.length} prioritised
            </span>
          </div>

          <ul className="mt-3 space-y-2">
            {queue.map((objective) => {
              const itemMeta = SUBJECT_META[objective.subjectCode];
              const isDue = dueIds.has(objective.id);
              return (
                <li key={objective.id}>
                  <Link
                    href={`/arena/${objective.id}`}
                    className="group flex items-center gap-3 rounded-[16px] border border-black/[0.07] bg-surface px-3 py-3 transition-colors hover:bg-surface-subtle"
                  >
                    <span
                      aria-hidden="true"
                      className="h-8 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: itemMeta.blockHex }}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-semibold text-ink">
                        {objective.title}
                      </span>
                      <span className="mt-0.5 block truncate text-[11px] text-ink-muted">
                        {objective.syllabusCode} · {objective.unitName}
                      </span>
                    </span>
                    <StatusBadge
                      status={isDue ? "synced" : masteryTone(objective.mastery)}
                      label={isDue ? "Due now" : MASTERY_LABEL[objective.mastery]}
                    />
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-ink-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}

            {queue.length === 0 ? (
              <li className="rounded-[16px] border border-dashed border-black/[0.12] bg-surface-subtle px-4 py-5 text-center">
                <p className="text-[12.5px] font-medium text-ink">
                  Queue clear.
                </p>
                <p className="mt-1 text-[11.5px] text-ink-muted">
                  Every synced objective is scheduled beyond today.
                </p>
              </li>
            ) : null}
          </ul>

          <Link
            href="/dashboard"
            className={cn(
              "mt-4 flex items-center justify-between gap-2 border-t border-black/[0.07] pt-3",
              "text-[11.5px] font-medium text-ink-muted transition-colors hover:text-ink",
            )}
          >
            View all study lists
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
