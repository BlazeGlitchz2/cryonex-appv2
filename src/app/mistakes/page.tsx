"use client";

import { AppShell } from "@/components/shell/AppShell";
import MistakeLedgerTable from "@/components/mistakes/MistakeLedgerTable";
import { CryonexProvider, useCryonexStore } from "@/lib/data/store";

import { schoolDate, useSchoolClock } from "@/lib/school-clock";

export default function MistakesPage() {
  return (
    <CryonexProvider>
      <AppShell>
        <MistakesPageContent />
      </AppShell>
    </CryonexProvider>
  );
}

function MistakesPageContent() {
  const { mistakes, objectives, examWindows } = useCryonexStore();

  const now = useSchoolClock();
  if (!now) return <p role="status">Opening your reviews…</p>;

  const quarantined = mistakes.filter(
    (entry) => entry.status === "quarantined",
  ).length;

  return (
    <div className="flex flex-col gap-4">
      <section className="study-intro study-intro-mistakes">
        <div>
          <div className="min-w-0">
            <p>My mistakes</p>
            <h1>Where did I lose marks?</h1>
            <p>Find a mistake below. Read the fix, then try the question again. Repeated mistakes get extra attention.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:max-w-[320px] lg:justify-self-end">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-surface-subtle px-3 py-1.5 text-[11px] font-medium text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-status-synced" />
              {mistakes.length} logged
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-status-fail/20 bg-status-fail-bg px-3 py-1.5 text-[11px] font-medium text-status-fail">
              <span className="h-1.5 w-1.5 rounded-full bg-status-fail" />
              {quarantined} need extra practice
            </span>
          </div>
        </div>
      </section>

      <MistakeLedgerTable
        entries={mistakes}
        objectives={objectives}
        examWindows={examWindows}
        todayIso={schoolDate(now)}
      />
    </div>
  );
}
