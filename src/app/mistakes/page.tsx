"use client";

import Image from "next/image";
import { AppShell } from "@/components/shell/AppShell";
import MistakeLedgerTable from "@/components/mistakes/MistakeLedgerTable";
import { CryonexProvider, useCryonexStore } from "@/lib/data/store";

const TODAY_ISO = "2026-12-11";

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

  const quarantined = mistakes.filter(
    (entry) => entry.status === "quarantined",
  ).length;

  return (
    <div className="flex flex-col gap-4">
      <section className="relative overflow-hidden rounded-[24px] border border-black/[0.07] bg-surface">
        <Image
          src="/assets/3d/arena-atom.png"
          alt=""
          width={168}
          height={168}
          aria-hidden
          className="pointer-events-none absolute -right-5 -top-5 select-none opacity-90"
        />
        <div className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)] lg:items-center">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
              Mistake Ledger · Mark autopsy
            </p>
            <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Every dropped mark has one fix rule
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
              Tags come from the examiner autopsy, not from you. Three lapses on
              the same tag quarantines the concept as a leech.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:max-w-[320px] lg:justify-self-end">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-surface-subtle px-3 py-1.5 text-[11px] font-medium text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-status-synced" />
              {mistakes.length} logged
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-status-fail/20 bg-status-fail-bg px-3 py-1.5 text-[11px] font-medium text-status-fail">
              <span className="h-1.5 w-1.5 rounded-full bg-status-fail" />
              {quarantined} quarantined
            </span>
          </div>
        </div>
      </section>

      <MistakeLedgerTable
        entries={mistakes}
        objectives={objectives}
        examWindows={examWindows}
        todayIso={TODAY_ISO}
      />
    </div>
  );
}
