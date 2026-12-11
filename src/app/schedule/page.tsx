"use client";

import { useMemo } from "react";
import Image from "next/image";
import { CalendarDays, Target, TriangleAlert } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import ScheduleBoard, {
  type UnscheduledRedo,
} from "@/components/schedule/ScheduleBoard";
import { getDueRedos } from "@/lib/fsrs/scheduler";
import { CryonexProvider, useCryonexStore } from "@/lib/data/store";

const TODAY_ISO = "2026-12-11";
// Demo clock sits late on the demo day so the seeded 13:00Z redos read as due.
const DEMO_NOW = new Date("2026-12-11T20:00:00.000Z");

export default function SchedulePage() {
  return (
    <CryonexProvider>
      <AppShell>
        <SchedulePageContent />
      </AppShell>
    </CryonexProvider>
  );
}

function SchedulePageContent() {
  const {
    scheduleBlocks,
    examWindows,
    fsrsCards,
    objectives,
    addScheduleBlock,
  } = useCryonexStore();

  const unscheduledRedos = useMemo<UnscheduledRedo[]>(() => {
    const objectiveById = new Map(objectives.map((o) => [o.id, o]));

    return getDueRedos(fsrsCards, DEMO_NOW).flatMap((card) => {
      const objective = objectiveById.get(card.objectiveId);
      if (!objective) return [];
      return [
        {
          objectiveId: objective.id,
          title: objective.title,
          subjectCode: objective.subjectCode,
          lapses: card.lapses,
          dueAt: card.dueAt,
        },
      ];
    });
  }, [fsrsCards, objectives]);

  const blocksThisWeek = scheduleBlocks.filter((block) =>
    block.dayIso.startsWith("2026-12-1"),
  ).length;

  return (
    <div className="flex flex-col gap-5">
      <section className="relative overflow-hidden rounded-[24px] border border-black/[0.07] bg-surface">
        <Image
          src="/assets/3d/math-torus.png"
          alt=""
          width={180}
          height={180}
          aria-hidden
          className="pointer-events-none absolute -right-4 -top-6 select-none opacity-90 sm:-right-2"
        />

        <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)] lg:items-end">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
              Schedule · FSRS-7 clamped
            </p>
            <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              The exam window sets your maximum interval
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
              Blocks are pulled from due redos and the synced Al-Hussan Term 2
              windows. No block is longer than a 40-minute sprint.
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-2 lg:max-w-[320px] lg:justify-self-end">
            <Stat
              icon={<CalendarDays className="h-3.5 w-3.5" aria-hidden />}
              label="Blocks"
              value={String(blocksThisWeek)}
            />
            <Stat
              icon={<Target className="h-3.5 w-3.5" aria-hidden />}
              label="Windows"
              value={String(examWindows.filter((w) => w.isActive).length)}
            />
            <Stat
              icon={<TriangleAlert className="h-3.5 w-3.5" aria-hidden />}
              label="Due"
              value={String(unscheduledRedos.length)}
            />
          </dl>
        </div>
      </section>

      <ScheduleBoard
        blocks={scheduleBlocks}
        examWindows={examWindows}
        unscheduledRedos={unscheduledRedos}
        onAddBlock={(block) => {
          const { id: _localId, ...newBlock } = block;
          addScheduleBlock(newBlock);
        }}
        todayIso={TODAY_ISO}
      />
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[16px] border border-black/[0.07] bg-surface-subtle px-3 py-2.5">
      <div className="flex items-center gap-1.5 text-ink-subtle">
        {icon}
        <dt className="text-[10px] font-medium uppercase tracking-[0.1em]">
          {label}
        </dt>
      </div>
      <dd className="mt-1 font-mono text-lg font-semibold leading-none tabular-nums text-ink">
        {value}
      </dd>
    </div>
  );
}
