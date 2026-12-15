"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, GraduationCap, Users } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PillButton, StatusBadge } from "@/components/ui/PillPrimitives";
import { useCryonexStore } from "@/lib/data/store";
import { SUBJECT_META } from "@/lib/data/alhussan-seed";
import { matchesSchoolClass } from "@/lib/data/exam-window-match";
import { cn } from "@/lib/utils";
import type {
  StudyObjective,
  SubjectCode,
  SyncScopeSubmission,
} from "@/lib/types/cryonex";

const SUBJECT_ORDER = Object.keys(SUBJECT_META) as SubjectCode[];

// One topic per line. Colons separate the syllabus code from the teacher note.
const SAMPLE_SCOPES: Partial<Record<SubjectCode, string>> = {
  physics_0625: `Forces & Motion:
2.1.1 Speed and velocity: average speed = total distance ÷ total time, velocity needs a direction.
2.1.3 Resultant force and driving force: F = ma, then add the resistive force.

Matter:
1.5.2 Density: density = mass ÷ volume, keep both measurements in consistent units.

Pressure:
3.1.2 Pressure in a liquid: p = ρ × g × h at a depth in metres.`,
  math_0580: `Number:
1.6 Percentage change: percentage change = (change ÷ original) × 100.
1.9 Sharing in a ratio: total parts = sum of the ratio numbers.

Algebra & Geometry:
2.3 Solving linear equations with brackets: expand, collect like terms, isolate x.
5.4 Pythagoras' theorem: a² + b² = c² with c as the hypotenuse.`,
  english_0500: `Reading — Paper 1:
R2 Language analysis: name the technique, quote it, explain the effect on the reader.
R3 Structure: name the shift in focus and explain the effect.
R1 Extracting points: one clear point per line in your own words.

Writing — Paper 2:
W4 Narrative writing: two senses, varied sentence length, precise verbs.`,
  chemistry_0620: `Atoms, elements and compounds:
2.2 Atomic structure: protons and neutrons in the nucleus, electrons in shells.
2.3 Isotopes: same number of protons, different number of neutrons.

Electrochemistry:
4.1 Electrolysis: electric current breaks down a molten or dissolved ionic compound.`,
};

export default function SyncPage() {
  return <AppShell><SyncPageContent /></AppShell>;
}

function SyncPageContent() {
  const {
    profile,
    campuses,
    examWindows,
    publishRepSyncObjectives,
  } = useCryonexStore();

  const [subjectCode, setSubjectCode] = useState<SubjectCode>("physics_0625");
  const [examWindowId, setExamWindowId] = useState("");
  const [repName, setRepName] = useState("");
  const [rawText, setRawText] = useState("");
  const [parsed, setParsed] = useState<{ scopeKey: string; objectives: StudyObjective[] } | null>(null);
  const [submission, setSubmission] = useState<SyncScopeSubmission | null>(
    null,
  );
  const [busy, setBusy] = useState<"parse" | "publish" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const parseRequest = useRef(0);

  const campus = campuses.find((item) => item.id === profile.campusId);
  const campusLabel = `Al-Hussan ${campus?.city ?? "Jubail"} · Grade ${profile.grade}`;

  const windows = examWindows.filter(
    (window) => window.subjectCode === subjectCode && matchesSchoolClass(window, profile.campusId, profile.grade),
  );
  const examWindow =
    windows.find((window) => window.id === examWindowId) ?? windows[0];
  const scopeKey = JSON.stringify([rawText, subjectCode, examWindow?.id, profile.campusId, profile.grade]);

  const changeSubject = (next: SubjectCode) => {
    parseRequest.current += 1;
    setBusy(null);
    setSubjectCode(next);
    setExamWindowId("");
    setParsed(null);
    setSubmission(null);
    setError(null);
  };

  const handleParse = async () => {
    if (!examWindow) {
      setError("No exam window is synced for this subject yet.");
      return;
    }
    if (rawText.trim().length < 5) {
      setError("Paste the teacher scope text first.");
      return;
    }

    const requestId = ++parseRequest.current;
    const requestKey = scopeKey;
    setBusy("parse");
    setError(null);
    setSubmission(null);
    try {
      const response = await fetch("/api/sync/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rawText,
          subjectCode,
          examWindowId: examWindow.id,
        }),
      });
      const payload: unknown = await response.json().catch(() => null);

      if (!response.ok) {
        const message =
          typeof payload === "object" && payload !== null && "error" in payload
            ? String((payload as { error: unknown }).error)
            : "The scope parser failed. Try again.";
        throw new Error(message);
      }

      const list =
        typeof payload === "object" &&
        payload !== null &&
        "objectives" in payload &&
        Array.isArray((payload as { objectives: unknown }).objectives)
          ? ((payload as { objectives: StudyObjective[] }).objectives)
          : [];

      if (requestId !== parseRequest.current) return;
      setParsed({ scopeKey: requestKey, objectives: list });
      if (list.length === 0) {
        setError(
          "No atomic objectives found. Put one syllabus code and topic per line.",
        );
      }
    } catch (caught) {
      if (requestId !== parseRequest.current) return;
      setError(
        caught instanceof Error
          ? caught.message
          : "The scope parser failed. Try again.",
      );
    } finally {
      if (requestId === parseRequest.current) setBusy(null);
    }
  };

  const handlePublish = () => {
    if (!parsed || parsed.scopeKey !== scopeKey || !examWindow || !matchesSchoolClass(examWindow, profile.campusId, profile.grade) || parsed.objectives.length === 0) return;

    setBusy("publish");
    setError(null);
    try {
      const created = publishRepSyncObjectives({
        campusId: profile.campusId,
        grade: profile.grade,
        subjectCode,
        submittedBy: repName.trim() || "You",
        rawScopeText: rawText,
        objectives: parsed.objectives,
      });
      setSubmission(created);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save this import.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <section className="study-intro study-intro-sync">
        <div>
          <div className="min-w-0">
            <p>Local scope import</p>
            <h1>What’s on the exam?</h1>
            <p>Paste a teacher’s topic list and import it into this browser’s study list.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 lg:justify-self-end">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-surface-subtle px-3 py-1.5 text-[11px] font-medium text-ink-muted">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden />
              {campusLabel}
            </span>
            <StatusBadge status="neutral" label="This device only" />
          </div>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)] lg:items-start">
        <section
          aria-label="Scope intake"
          className="rounded-[24px] border border-black/[0.07] bg-surface p-5 sm:p-6"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-ink">Scope intake</h2>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-subtle">
              <Users className="h-3.5 w-3.5" aria-hidden />
              {profile.section}
            </span>
          </div>

          <fieldset className="mt-4">
            <legend className="text-xs font-medium text-ink-muted">Subject</legend>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {SUBJECT_ORDER.map((code) => {
                const active = code === subjectCode;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => changeSubject(code)}
                    aria-pressed={active}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-[11px] font-medium transition",
                      active
                        ? "bg-ink text-surface"
                        : "border border-black/[0.07] bg-surface text-ink-muted hover:text-ink",
                    )}
                  >
                    {SUBJECT_META[code].label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-medium text-ink-muted">
              Exam window
              <select
                value={examWindow?.id ?? ""}
                onChange={(event) => { parseRequest.current += 1; setBusy(null); setExamWindowId(event.target.value); setParsed(null); setSubmission(null); }}
                disabled={windows.length === 0}
                className="mt-1.5 w-full rounded-xl border border-black/[0.07] bg-surface-subtle px-3 py-2.5 text-sm text-ink outline-none focus:border-ink/25 disabled:text-ink-subtle"
              >
                {windows.length === 0 ? (
                  <option value="">No synced window</option>
                ) : (
                  windows.map((window) => (
                    <option key={window.id} value={window.id}>
                      {window.title}
                    </option>
                  ))
                )}
              </select>
            </label>

            <label className="block text-xs font-medium text-ink-muted">
              Added by (optional)
              <input
                value={repName}
                onChange={(event) => setRepName(event.target.value)}
                placeholder="Rep name · e.g. Faisal A."
                className="mt-1.5 w-full rounded-xl border border-black/[0.07] bg-surface-subtle px-3 py-2.5 text-sm text-ink outline-none placeholder:text-ink-subtle focus:border-ink/25"
              />
            </label>
          </div>

          <label
            htmlFor="scope-text"
            className="mt-4 block text-xs font-medium text-ink-muted"
          >
            Raw teacher scope text
          </label>
          <textarea
            id="scope-text"
            value={rawText}
            onChange={(event) => { parseRequest.current += 1; setBusy(null); setRawText(event.target.value); setParsed(null); setSubmission(null); }}
            rows={12}
            placeholder={
              "Paste the scope exactly as the teacher shared it, e.g.\n\n2.1.3 Resultant force and driving force: F = ma, then add the resistive force."
            }
            className="mt-1.5 w-full resize-y rounded-[18px] border border-black/[0.07] bg-surface-subtle px-4 py-3 font-mono text-[12px] leading-relaxed text-ink outline-none placeholder:font-sans placeholder:text-ink-subtle focus:border-ink/25"
          />

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => { parseRequest.current += 1; setBusy(null); setRawText(SAMPLE_SCOPES[subjectCode] ?? ""); setParsed(null); setSubmission(null); }}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-surface px-3 py-1.5 text-[11px] font-medium text-ink-muted transition hover:bg-surface-subtle hover:text-ink"
            >
              1-click: Load Sample Al-Hussan Term 2 Scope
            </button>
            <span className="font-mono text-[10px] text-ink-subtle">
              {rawText.trim().length} chars
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <PillButton
                size="md"
                variant="secondary"
                onClick={handleParse}
                disabled={busy !== null || Boolean(submission)}
              >
                {busy === "parse" ? "Parsing…" : "Parse Scope into Atomic Objectives"}
              </PillButton>
            </div>
            <PillButton
              size="md"
              onClick={handlePublish}
              disabled={busy !== null || !parsed || parsed.scopeKey !== scopeKey || parsed.objectives.length === 0 || Boolean(submission)}
            >
              Save to This Device
              <ArrowRight className="h-4 w-4" aria-hidden />
            </PillButton>
          </div>

          {error ? (
            <p className="mt-3 text-[11px] font-medium text-status-fail">
              {error}
            </p>
          ) : null}

          {submission ? (
            <div className="mt-4 rounded-[18px] border border-status-pass/20 bg-status-pass-bg px-4 py-3.5">
              <p className="text-sm font-semibold text-status-pass">
                Saved {submission.objectiveCount} objectives on this device for{" "}
                {SUBJECT_META[submission.subjectCode].label}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-status-pass/90">
                Added by {submission.submittedBy}. Mastery on existing
                objectives is preserved.
              </p>
              <Link
                href="/dashboard"
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-[11px] font-semibold text-surface transition hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Open the Study List
                <ArrowRight className="h-3 w-3" aria-hidden />
              </Link>
            </div>
          ) : null}
        </section>

        <section aria-label="Parsed objectives preview">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-sm font-semibold text-ink">
              Parsed atomic objectives
            </h2>
            <span className="font-mono text-[11px] text-ink-subtle">
              {parsed ? `${parsed.objectives.length} extracted` : "Awaiting scope"}
            </span>
          </div>

          {!parsed || parsed.scopeKey !== scopeKey || parsed.objectives.length === 0 ? (
            <div className="rounded-[24px] border border-dashed border-black/[0.12] bg-surface-subtle px-5 py-12 text-center">
              <p className="text-sm font-medium text-ink">Nothing parsed yet</p>
              <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-ink-muted">
                Load the sample scope or paste the teacher text, then run the
                parser. Every card below becomes one retrievable study objective
                with its key facts.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {parsed.objectives.map((objective) => (
                <article
                  key={objective.id}
                  className="rounded-[20px] border border-black/[0.07] bg-surface p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-black/[0.07] bg-surface-subtle px-2.5 py-1 font-mono text-[10px] font-medium text-ink-muted">
                          {objective.syllabusCode}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-subtle">
                          {objective.unitName}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-[15px] font-semibold leading-snug text-ink">
                        {objective.title}
                      </h3>
                    </div>
                    <Link
                      href={`/arena/${objective.id}`}
                      className="shrink-0 rounded-full border border-black/[0.07] bg-surface-subtle px-2.5 py-1 text-[10px] font-medium text-ink-muted transition hover:text-ink"
                    >
                      Arena
                    </Link>
                  </div>

                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    <div className="rounded-[14px] bg-surface-subtle px-3 py-2">
                      <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink-subtle">
                        Definition / formula
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-ink">
                        {objective.sniperCard.formulaOrDefinition}
                      </p>
                    </div>
                    <div className="rounded-[14px] bg-surface-subtle px-3 py-2">
                      <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink-subtle">
                        Examiner trap
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-ink">
                        {objective.sniperCard.commonTrap}
                      </p>
                    </div>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {objective.rubricKeywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="rounded-full border border-black/[0.07] bg-surface px-2 py-0.5 text-[10px] text-ink-muted"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
