"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  Sparkles,
  Target,
} from "lucide-react";
import { PillButton, StatusBadge } from "@/components/ui/PillPrimitives";

type PreviewTab = "attempt" | "autopsy" | "sniper";

const PREVIEW_TABS: { id: PreviewTab; label: string }[] = [
  { id: "attempt", label: "Cold Attempt" },
  { id: "autopsy", label: "Examiner Autopsy" },
  { id: "sniper", label: "Sniper Card" },
];

const PREVIEW_HIT_LIST = [
  {
    id: "phys-ch4-moments",
    code: "1.5.2",
    title: "Moment of a Force & Principle of Moments",
    status: "warn" as const,
    label: "Shaky · 2/4",
  },
  {
    id: "phys-1-5-2",
    code: "1.5.2",
    title: "Density & Unit Conversion",
    status: "fail" as const,
    label: "Leech · 3×",
  },
  {
    id: "math-linear",
    code: "2.3",
    title: "Linear Equations with Brackets",
    status: "pass" as const,
    label: "Exam-Ready",
  },
];

const BENTO_STRIPS = [
  {
    code: "0625 · Physics",
    title: "Moments, Hooke's Law & Energy",
    summary: "Interactive pivot beams, load–extension graphs, work/power, and exact SI unit checks.",
    readyLabel: "5 Synced Lessons",
    gradient: "linear-gradient(135deg, #E6E8FB 0%, #EFF0FD 100%)",
    border: "#D4D7F5",
    accent: "#7E84E4",
    image: "/assets/3d/physics-saturn.png",
    href: "/books/physics-david-sang-3e",
    cta: "Open Physics Book",
  },
  {
    code: "0580 · Mathematics",
    title: "Angles, Circles & Standard Form",
    summary: "Interactive Z/F/C angle explorer, sector perimeters, reverse percentages, and bounds.",
    readyLabel: "4 Synced Lessons",
    gradient: "linear-gradient(135deg, #FCE6DF 0%, #FEF1ED 100%)",
    border: "#F4D2C7",
    accent: "#DF8976",
    image: "/assets/3d/math-torus.png",
    href: "/books/math-core-extended",
    cta: "Open Math Book",
  },
  {
    code: "0500 · English",
    title: "Comprehension, Effect & Directed Writing",
    summary: "Own-word summaries, imagery connotations, SPaG accuracy, and persona adaptation.",
    readyLabel: "5 Synced Lessons",
    gradient: "linear-gradient(135deg, #DFEEE6 0%, #ECF5F0 100%)",
    border: "#C7DFD3",
    accent: "#69AE8E",
    image: "/assets/3d/english-prism.png",
    href: "/books/eng-0500-bundle",
    cta: "Open English Pack",
  },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("attempt");
  const [draftWork, setDraftWork] = useState("F = 1200 × 2.5 = 3000 N\nDriving = 3000 + 400 = 3400 N");

  const hasWork = draftWork.trim().length > 0;

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Floating frosted-glass top pill nav */}
      <header className="sticky top-4 z-30 mx-auto max-w-6xl px-4 sm:px-6">
        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-black/[0.07] bg-white/75 px-4 py-2.5 backdrop-blur-xl sm:px-5"
        >
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[15px] font-bold tracking-tight text-ink"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-xs font-bold text-surface">
                C
              </span>
              <span>Cryonex</span>
            </Link>
            <span className="rounded-full border border-black/[0.07] bg-surface-subtle px-2 py-0.5 font-mono text-[10px] font-semibold text-ink-muted">
              v2.0
            </span>
          </div>

          <div className="hidden items-center gap-1 md:flex">
            <a
              href="#school-sync"
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-ink-muted transition-colors hover:bg-black/[0.04] hover:text-ink"
            >
              School Sync
            </a>
            <a
              href="#active-recall"
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-ink-muted transition-colors hover:bg-black/[0.04] hover:text-ink"
            >
              Active Recall
            </a>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/dashboard"
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-ink-muted transition-colors hover:bg-black/[0.04] hover:text-ink"
            >
              Log in
            </Link>
            <PillButton href="/onboarding" size="sm" className="h-9 px-4 text-[13px]">
              Sync Your School →
            </PillButton>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
        {/* Centered editorial hero */}
        <section className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.07] bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-muted">
            <span className="h-2 w-2 rounded-full bg-status-synced" aria-hidden="true" />
            <span>Synced for Al-Hussan G9 British Sem 1 · AH-AC-FM-081</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:text-6xl">
            Study for what&apos;s actually on the test.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-[18px]">
            12 synced textbooks, 43 interactive lesson explanations with diagrams, past-paper exam predictions, and strict [M1][A1][B1] cold-attempt recall.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-ink-muted">
            <span className="rounded-full border border-black/[0.07] bg-surface px-3 py-1">12 Textbooks</span>
            <span className="rounded-full border border-black/[0.07] bg-surface px-3 py-1">43 Interactive Lessons</span>
            <span className="rounded-full border border-black/[0.07] bg-surface px-3 py-1">Past-Paper Predictor</span>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <PillButton href="/books" size="lg">
              Choose Your Textbook (12 Subjects) →
            </PillButton>
            <PillButton href="/onboarding" variant="secondary" size="lg">
              Personalize Setup (30s)
            </PillButton>
          </div>
        </section>

        {/* Interactive split preview showcase */}
        <section id="active-recall" className="mt-14 scroll-mt-24 sm:mt-16">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.48fr)_minmax(0,1fr)]">
            {/* Desktop card previewing Resultant Force */}
            <div className="rounded-[28px] border border-black/[0.07] bg-surface p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.07] pb-4">
                <div>
                  <p className="font-mono text-xs font-medium text-ink-muted">
                    Physics 0625 · Ch. 4 · Turning Effect of Forces
                  </p>
                  <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">
                    Principle of Moments &amp; Equilibrium
                  </h2>
                </div>
                <div
                  role="tablist"
                  aria-label="Preview recall modes"
                  className="inline-flex rounded-full border border-black/[0.07] bg-surface-subtle p-1"
                >
                  {PREVIEW_TABS.map((tab) => {
                    const selected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                          selected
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

              <div className="mt-5 rounded-[20px] border border-[#D4D7F5] bg-[#EFF0FD]/65 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[11px] font-medium text-surface">
                    Calculate · 4 Marks
                  </span>
                  <span className="text-xs font-medium text-ink-muted">
                    Cold-Attempt Gate Active
                  </span>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-ink">
                  A <span className="font-mono font-medium">1200 kg</span> car accelerates at{" "}
                  <span className="font-mono font-medium">2.5 m/s²</span> against a constant
                  resistive force of <span className="font-mono font-medium">400 N</span>.
                  Calculate the driving force.
                </p>
              </div>

              {activeTab === "attempt" ? (
                <div className="mt-4 space-y-3">
                  <label
                    htmlFor="hero-preview-work"
                    className="block text-xs font-semibold text-ink-muted"
                  >
                    Your working (required before mark scheme unlocks)
                  </label>
                  <textarea
                    id="hero-preview-work"
                    rows={3}
                    value={draftWork}
                    onChange={(e) => setDraftWork(e.target.value)}
                    className="w-full resize-none rounded-[18px] border border-black/[0.07] bg-surface-subtle p-3.5 font-mono text-[13.5px] leading-relaxed text-ink outline-none focus:border-ink/30 focus:bg-surface"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      {hasWork
                        ? "Working detected — Autopsy unlocked"
                        : "Enter working to unlock Mark Scheme"}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveTab("autopsy")}
                        disabled={!hasWork}
                        className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-surface transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Run Autopsy Preview
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}

              {activeTab === "autopsy" ? (
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between rounded-[18px] border border-[#C7DFD3] bg-[#ECF5F0] px-4 py-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-status-pass" aria-hidden="true" />
                      <span className="text-sm font-semibold text-ink">
                        4 / 4 Marks · Exam-Ready
                      </span>
                    </div>
                    <span className="font-mono text-xs text-status-pass">
                      Next FSRS Review Clamped
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {[
                      { code: "M1", text: "Uses F = m × a for resultant force" },
                      { code: "B1", text: "Resultant force 1200 × 2.5 = 3000 N" },
                      { code: "M2", text: "Adds 400 N resistive force" },
                      { code: "A1", text: "States 3400 N with unit N" },
                    ].map((tick) => (
                      <div
                        key={tick.code}
                        className="flex items-start gap-2.5 rounded-[14px] border border-black/[0.07] bg-surface-subtle p-3"
                      >
                        <span className="rounded-full bg-status-pass-bg px-2 py-0.5 font-mono text-[10px] font-semibold text-status-pass">
                          {tick.code}
                        </span>
                        <span className="text-xs leading-snug text-ink-muted">
                          {tick.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {activeTab === "sniper" ? (
                <div className="mt-4 space-y-3">
                  <div className="rounded-[18px] border border-black/[0.07] bg-surface-subtle p-4">
                    <p className="text-xs font-semibold text-ink-muted">
                      Exact Formula &amp; SI Units
                    </p>
                    <p className="mt-1.5 font-mono text-sm font-medium text-ink">
                      Resultant force F = m × a (driving = resultant + resistive force)
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">
                      Newton (N) = kg × m/s²
                    </p>
                  </div>
                  <div className="rounded-[18px] border border-[#EEDCB4] bg-[#FDF7EA] p-4">
                    <p className="text-xs font-semibold text-status-warn">
                      1 Common Examiner Trap
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#7C4A0A]">
                      Subtracting the resistive force instead of adding it to overcome friction.
                    </p>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Overlapping mobile phone card previewing Al-Hussan Study List */}
            <div className="rounded-[32px] border border-black/[0.07] bg-rail p-3 lg:-ml-8 lg:mt-8">
              <div className="rounded-[24px] border border-black/[0.07] bg-canvas p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-ink-muted">
                      Al-Hussan Jubail · G9-O
                    </p>
                    <h3 className="mt-0.5 text-base font-bold tracking-tight text-ink">
                      Al-Hussan Study List
                    </h3>
                  </div>
                  <StatusBadge status="synced" label="Sem 1 Finals" />
                </div>

                <div className="mt-4 rounded-[18px] border border-[#D4D7F5] bg-[#E6E8FB] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-ink/75">
                      Physics 0625 Sem 1
                    </span>
                    <span className="rounded-full bg-surface px-2 py-0.5 font-mono text-[10px] font-semibold text-ink">
                      Ch. 4–8
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-ink">
                    Moments, Matter &amp; Energy
                  </p>
                </div>

                <ul className="mt-3 space-y-2">
                  {PREVIEW_HIT_LIST.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-2.5 rounded-[16px] border border-black/[0.07] bg-surface px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-semibold text-ink-subtle">
                          {item.code}
                        </p>
                        <p className="truncate text-[13px] font-medium text-ink">
                          {item.title}
                        </p>
                      </div>
                      <StatusBadge status={item.status} label={item.label} />
                    </li>
                  ))}
                </ul>

                <div className="mt-4">
                  <PillButton href="/dashboard" className="w-full" size="md">
                    Open Full Study List →
                  </PillButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3-card pastel bento strip below fold */}
        <section id="school-sync" className="mt-16 scroll-mt-24">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-ink-muted">
                3-Layer School Sync
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Pre-loaded for Grade 9 Semester 1 Finals.
              </h2>
            </div>
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:underline"
            >
              Configure Campus &amp; Grade
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {BENTO_STRIPS.map((card) => (
              <div
                key={card.code}
                className="relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[26px] border p-6"
                style={{
                  backgroundImage: card.gradient,
                  borderColor: card.border,
                }}
              >
                <img
                  src={card.image}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 -right-4 w-36 select-none"
                />

                <div className="relative z-10 max-w-[78%]">
                  <p className="font-mono text-xs font-semibold text-ink/65">
                    {card.code}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold tracking-tight text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ink/75">
                    {card.summary}
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex flex-col items-start gap-3">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-3 py-1 text-[11px] font-semibold text-ink"
                  >
                    <Target className="h-3 w-3" style={{ color: card.accent }} aria-hidden="true" />
                    {card.readyLabel}
                  </span>
                  <PillButton href={card.href} size="sm" className="h-9 px-4 text-xs">
                    {card.cta} →
                  </PillButton>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Minimal footer */}
        <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.07] pt-8 text-xs text-ink-muted">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
            <span>
              Cryonex v2.0 · Built for Al-Hussan International School · Saudi PDPL Minor-Safe
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="hover:text-ink">
              Study Lists
            </Link>
            <Link href="/sync" className="hover:text-ink">
              Class Rep Sync
            </Link>
            <Link href="/onboarding" className="hover:text-ink">
              Onboarding
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
