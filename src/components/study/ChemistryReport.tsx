"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ChemistryAudio, ChemistryListen } from "./ChemistryAudio";
import { ChemistryReportVisual } from "./ChemistryReportVisual";
import { ChemistryQuiz } from "./ChemistryQuiz";
import { CHEMISTRY_REPORT, CHEMISTRY_REPORT_CHECKS } from "@/lib/data/g9-british-sem1/chemistry-report";

const legacy: Record<string, string> = {
  "chem-ch3-bonding": "bonding",
  "chem-ch4-formulae": "formulae",
  "chem-ch5-calc": "moles",
};
const button = "inline-flex min-h-11 items-center gap-2 rounded-lg border border-ink/15 bg-surface px-3 text-sm font-medium text-ink hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2";

export default function ChemistryReport() {
  const [position, setPosition] = useState(0);
  const [fish, setFish] = useState(false);
  useEffect(() => {
    function syncUrl() {
      const params = new URLSearchParams(window.location.search);
      const id = params.get("section") ?? legacy[params.get("lesson") ?? ""];
      const found = CHEMISTRY_REPORT.findIndex(item => item.id === id);
      setPosition(Math.max(found, 0));
    }
    syncUrl();
    window.addEventListener("popstate", syncUrl);
    const request = new AbortController();
    fetch("/api/chemistry-audio", { signal: request.signal, cache: "no-store" })
      .then(res => res.ok ? res.json() : null)
      .then(config => { if (!request.signal.aborted) setFish(config?.fish === true); })
      .catch(() => {});
    return () => { window.removeEventListener("popstate", syncUrl); request.abort(); };
  }, []);

  function navigate(index: number, focus: boolean) {
    if (index === position) return;
    setPosition(index);
    const url = new URL(window.location.href);
    url.searchParams.delete("lesson");
    url.searchParams.set("section", CHEMISTRY_REPORT[index].id);
    window.history.pushState(window.history.state, "", url);
    if (focus) requestAnimationFrame(() => document.getElementById("chem-current-section")?.focus());
  }

  const current = CHEMISTRY_REPORT[position];
  const [question, answer] = CHEMISTRY_REPORT_CHECKS[position];
  const body = <div className="space-y-3">
    {current.notes.map(([title, text], index) => <section key={title} className="rounded-xl border border-ink/10 bg-surface p-4">
      <h3 className="font-semibold text-ink">{title}</h3>
      <p className="mt-1 text-[15px] leading-7 text-ink-muted">{text}</p>
      {fish && <ChemistryListen section="explanation" index={index} label={title} />}
    </section>)}
  </div>;

  return <AppShell>
    <div className="mx-auto max-w-3xl space-y-5 text-ink">
      <Link href="/books" className={button}><ArrowLeft size={16} aria-hidden="true" /> Library</Link>
      <header className="rounded-2xl border border-ink/10 bg-surface p-4 sm:p-6">
        <p className="text-sm font-semibold text-ink-muted">Cambridge IGCSE · Chemistry 0620</p>
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">Chemistry: the study report</h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-ink-muted">From particles to exam technique. Pick a topic or take them in order. Each section has a short self-check with the answer hidden.</p>
      </header>
      <details className="rounded-xl border border-ink/10 bg-surface p-3 sm:p-4" open>
        <summary className="min-h-8 cursor-pointer font-semibold">Topics <span className="ml-2 text-sm font-normal text-ink-muted">{position + 1} / {CHEMISTRY_REPORT.length}</span></summary>
        <nav aria-label="Chemistry report topics" className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {CHEMISTRY_REPORT.map((item, index) => <button key={item.id} className={button + " justify-start text-left " + (index === position ? "border-ink font-semibold" : "")}
            aria-current={index === position ? "step" : undefined} type="button" onClick={() => navigate(index, false)}>
              <span className="tabular-nums text-ink-muted">{index + 1}.</span> {item.title}
            </button>)}
        </nav>
      </details>
      <section key={current.id} aria-labelledby="chem-current-section" className="space-y-4">
        <div className="rounded-2xl border border-ink/10 bg-surface p-4 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Topic {position + 1} of {CHEMISTRY_REPORT.length}</p>
          <h2 id="chem-current-section" tabIndex={-1} className="mt-1 scroll-mt-24 text-xl font-bold focus-visible:underline sm:text-2xl">{current.title}</h2>
          <p className="mt-2 max-w-prose text-base leading-7">{current.takeaway}</p>
          <a href="#chem-topic-quiz" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-2">Jump to the 20-question quiz <ArrowRight size={15} aria-hidden="true" /></a>
          {current.id !== "routine" && <div className="mt-4"><ChemistryReportVisual id={current.id} /></div>}
        </div>
        {fish ? <div className="chem-walk [--rule:var(--color-ink)]">
          <ChemistryAudio lessonId="chem-report" stepId={current.id}>{body}</ChemistryAudio>
        </div> : body}
        <aside className="rounded-xl border border-ink/15 bg-surface p-4" aria-label="Quick self-check">
          <h3 className="flex items-center gap-2 font-semibold"><CheckCircle2 size={17} aria-hidden="true" /> Quick self-check</h3>
          <p className="mt-2 text-[15px] leading-6">{question}</p>
          <details className="mt-3">
            <summary className={button + " cursor-pointer"}>Reveal answer</summary>
            <p className="mt-2 max-w-prose text-sm leading-6 text-ink-muted">{answer}</p>
          </details>
        </aside>
        <ChemistryQuiz key={current.id} topic={current.id} />
      </section>
      <div className="flex flex-wrap justify-between gap-2">
        {position > 0 && <button type="button" className={button} onClick={() => navigate(position - 1, true)}><ArrowLeft size={16} aria-hidden="true" /> Previous topic</button>}
        {position < CHEMISTRY_REPORT.length - 1 && <button type="button" className={button + " ml-auto"} onClick={() => navigate(position + 1, true)}>Next topic <ArrowRight size={16} aria-hidden="true" /></button>}
      </div>
      <footer className="flex flex-wrap gap-x-4 gap-y-2 border-t border-ink/10 pt-3 text-sm text-ink-muted">
        <a className="underline underline-offset-2" href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-chemistry-0620/">Cambridge 0620 syllabus</a>
        <a className="underline underline-offset-2" href="https://pubmed.ncbi.nlm.nih.gov/26173288/">Study methods evidence</a>
      </footer>
    </div>
  </AppShell>;
}
