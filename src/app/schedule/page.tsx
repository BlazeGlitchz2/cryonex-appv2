"use client";

import { useMemo } from "react";
import { CalendarDays, Target, TriangleAlert } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import ScheduleBoard, {
  type UnscheduledRedo,
} from "@/components/schedule/ScheduleBoard";
import { getDueRedos } from "@/lib/fsrs/scheduler";
import { CryonexProvider, useCryonexStore } from "@/lib/data/store";

import { calendarDays, schoolDate, useSchoolClock } from "@/lib/school-clock";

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

  const now = useSchoolClock();
  const today = schoolDate(now);
  const unscheduledRedos = useMemo<UnscheduledRedo[]>(() => {
    const objectiveById = new Map(objectives.map((o) => [o.id, o]));

    return getDueRedos(fsrsCards, new Date(now)).flatMap((card) => {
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
  }, [fsrsCards, objectives, now]);

  if (!now) return <p role="status">Opening your schedule…</p>;
  const blocksToday = scheduleBlocks.filter(block => block.dayIso === today);
  const upcoming = examWindows.filter(exam => exam.isActive && calendarDays(today, exam.examDate) >= 0);

  return (
    <div className="flex flex-col gap-5">
      <section className="study-intro study-intro-schedule">
        <div>
          <div className="min-w-0">
            <p>My schedule</p>
            <h1>Choose a study block</h1>
            <p>Start with a due topic. Try 40 minutes, then a 10-minute break. Check dates against your school timetable before planning around them.</p>
          </div>

          <dl className="grid grid-cols-3 gap-2 lg:max-w-[320px] lg:justify-self-end">
            <Stat
              icon={<CalendarDays className="h-3.5 w-3.5" aria-hidden />}
              label="Today"
              value={String(blocksToday.length)}
            />
            <Stat
              icon={<Target className="h-3.5 w-3.5" aria-hidden />}
              label="Exams"
              value={String(upcoming.length)}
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
        examWindows={upcoming}
        unscheduledRedos={unscheduledRedos}
        onAddBlock={(block) => {
          const { id: _localId, ...newBlock } = block;
          addScheduleBlock(newBlock);
        }}
        todayIso={today}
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
