"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Crosshair,
  Lightbulb,
  Lock,
  Unlock,
  X,
} from "lucide-react";

import { AppShell } from "@/components/shell/AppShell";
import { PillButton, StatusBadge, ReadinessRing } from "@/components/ui/PillPrimitives";
import { MathText, MathSymbolBar } from "@/components/math/MathText";
import { PencilCanvas } from "@/components/arena/PencilCanvas";
import { useCryonexStore } from "@/lib/data/store";
import { SUBJECT_META } from "@/lib/data/alhussan-seed";
import { computeReadinessPercent } from "@/lib/fsrs/scheduler";
import type { AutopsyResult, FeynmanDiffResult } from "@/lib/types/cryonex";
import { cn } from "@/lib/utils";
import { answerChecks, practiceMode, selfCheck, type SelfCheck } from "@/lib/grader/answer-checks";

const HINT_GATE_SECONDS = 45;
const LOCKED_HINT_COPY = "Answer hidden";

type ArenaTab = "attempt" | "sniper" | "feynman";
type InputMode = "type" | "pencil" | "photo";

const TABS: { id: ArenaTab; label: string }[] = [
  { id: "attempt", label: "Attempt" },
  { id: "sniper", label: "Key facts" },
  { id: "feynman", label: "Feynman" },
];

const INPUT_MODES: { id: InputMode; label: string }[] = [
  { id: "type", label: "Type" },
  { id: "pencil", label: "Apple Pencil" },
  { id: "photo", label: "Snap Photo" },
];

function formatClock(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function verdictTone(verdict: AutopsyResult["verdict"]): "pass" | "warn" | "fail" {
  if (verdict === "Exam-Ready") return "pass";
  if (verdict === "Almost Exam-Ready") return "warn";
  return "fail";
}

function segmentTone(status: "green" | "amber" | "red"): string {
  if (status === "green") return "bg-status-pass-bg text-status-pass";
  if (status === "amber") return "bg-status-warn-bg text-status-warn";
  return "bg-status-fail-bg text-status-fail";
}

export default function RecallArenaPage() {
  return (
    <AppShell compact>
      <ArenaWorkspace />
    </AppShell>
  );
}

function ArenaWorkspace() {
  const params = useParams<{ objectiveId: string }>();
  const { objectives, examWindows, submitAttemptResult, logFeynmanResult } =
    useCryonexStore();

  const objective =
    objectives.find((candidate) => candidate.id === params.objectiveId) ?? objectives[0];
  const examWindow = objective
    ? examWindows.find((window) => window.id === objective.examWindowId)
    : undefined;

  const [activeTab, setActiveTab] = useState<ArenaTab>("attempt");
  const [variantIndex, setVariantIndex] = useState(0);
  const [inputMode, setInputMode] = useState<InputMode>("type");
  const [attemptText, setAttemptText] = useState("");
  const [hasInk, setHasInk] = useState(false);
  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>(undefined);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [hintUnlocked, setHintUnlocked] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [grading, setGrading] = useState(false);
  const [shortAnswers, setShortAnswers] = useState<string[]>([]);
  const [review, setReview] = useState<SelfCheck | null>(null);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const [autopsy, setAutopsy] = useState<AutopsyResult | null>(null);
  const [feynmanText, setFeynmanText] = useState("");
  const [feynmanDiff, setFeynmanDiff] = useState<FeynmanDiffResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (review || autopsy) resultHeading.current?.focus();
  }, [review, autopsy]);

  // A new objective restarts the whole attempt, variant pointer included.
  useEffect(() => {
    setVariantIndex(0);
    setAttemptText("");
    setHasInk(false);
    setPhotoDataUrl(undefined);
    setAutopsy(null);
    setReview(null);
    setShortAnswers([]);
    setFeynmanText("");
    setFeynmanDiff(null);
    setErrorMsg(null);
    setShowHint(false);
    setHintUnlocked(false);
    setElapsedSeconds(0);
  }, [objective?.id]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setElapsedSeconds((previous) => previous + 1);
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (elapsedSeconds >= HINT_GATE_SECONDS) {
      setHintUnlocked(true);
    }
  }, [elapsedSeconds]);

  if (!objective) {
    return (
      <div className="mx-auto w-full max-w-[1320px] rounded-[24px] border border-black/[0.07] bg-surface p-8">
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
    );
  }

  const variant = objective.variants[variantIndex] ?? objective.variants[0];
  if (!variant) {
    return (
      <div className="mx-auto w-full max-w-[1320px] rounded-[24px] border border-black/[0.07] bg-surface p-8">
        <h1 className="text-[22px] font-semibold tracking-[-0.01em] text-ink">
          No question variants yet.
        </h1>
        <PillButton href="/dashboard" className="mt-5">
          Back to Study Lists
        </PillButton>
      </div>
    );
  }

  const meta = SUBJECT_META[objective.subjectCode];
  const readinessPct = computeReadinessPercent(objectives);
  const mode = practiceMode(variant.id);
  const fields = mode === "fixed" ? answerChecks[variant.id] : undefined;
  const manual = mode === "self" || inputMode !== "type";
  const canSubmit = inputMode !== "type"
    ? hasInk || Boolean(photoDataUrl)
    : fields ? fields.every((_, i) => Boolean(shortAnswers[i]?.trim())) : attemptText.trim().length >= 8;
  const clearFeedback = () => { setReview(null); setAutopsy(null); setErrorMsg(null); };
  const hintCountdown = Math.max(0, HINT_GATE_SECONDS - elapsedSeconds);
  const objectiveIndex = objectives.findIndex((item) => item.id === objective.id);
  const nextObjective =
    objectives[objectiveIndex + 1] ??
    (objectiveIndex === -1 ? undefined : objectives[0]);

  const resetAttempt = () => {
    setAttemptText("");
    setHasInk(false);
    setPhotoDataUrl(undefined);
    setAutopsy(null);
    setReview(null);
    setShortAnswers([]);
    setErrorMsg(null);
    setShowHint(false);
  };

  const retryFreshVariant = () => {
    setVariantIndex((previous) => (previous + 1) % objective.variants.length);
    resetAttempt();
  };

  const handleSubmitGrade = async () => {
    if (!canSubmit || grading) return;
    if (manual) {
      setReview(selfCheck(inputMode === "type"
        ? "Compare the meaning, not the exact words. Your wording can be different."
        : "Compare your handwriting with the example. There is no automatic handwriting check."));
      return;
    }
    setGrading(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          variantId: variant.id,
          objectiveId: objective.id,
          attemptText: fields ? shortAnswers.map(a=>a.trim()).join("\n") : attemptText,
          rubric: variant.rubric,
          modelAnswer: variant.modelAnswer,
          commandWord: variant.commandWord,
          marks: variant.marks,
          examDate: examWindow?.examDate,
        }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        setErrorMsg(
          payload?.error ??
            "Add a step that shows how you reached your answer.",
        );
        return;
      }

      const result = (await response.json()) as AutopsyResult | SelfCheck;
      if ("review" in result) { setReview(result); return; }
      setAutopsy(result);
      submitAttemptResult({
        objectiveId: objective.id,
        variantId: variant.id,
        result,
      });
    } catch {
      setErrorMsg("Grading failed. Check your connection and submit again.");
    } finally {
      setGrading(false);
    }
  };

  const handleSubmitFeynman = async () => {
    if (feynmanText.trim().length < 10 || grading) return;
    setGrading(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/feynman", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          objectiveId: objective.id,
          objectiveTitle: objective.title,
          rubricKeywords: objective.rubricKeywords,
          explanationText: feynmanText,
        }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        setErrorMsg(payload?.error ?? "Add another sentence in your own words.");
        return;
      }

      const diff = (await response.json()) as FeynmanDiffResult;
      setFeynmanDiff(diff);
      logFeynmanResult(objective.id, diff);
    } catch {
      setErrorMsg("Feynman diff failed. Check your connection and try again.");
    } finally {
      setGrading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1320px]">
      {/* ---------------------------------------------------------------- */}
      {/* Arena bar                                                         */}
      {/* ---------------------------------------------------------------- */}
      <header className="rounded-[20px] border border-black/[0.07] bg-surface px-3 py-3 sm:px-4">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11.5px] font-medium text-ink-muted transition-colors hover:bg-black/[0.04] hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            Study List
          </a>

          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <span
              className="hidden shrink-0 items-center gap-1.5 rounded-full border border-black/[0.07] px-2.5 py-1 text-[10.5px] font-semibold text-ink sm:inline-flex"
              style={{ backgroundColor: meta.blockHex }}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: meta.accentHex }}
              />
              {meta.label}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                Syllabus {objective.syllabusCode} · {objective.unitName}
              </p>
              <h1 className="truncate text-[15px] font-semibold tracking-[-0.01em] text-ink">
                {objective.title}
              </h1>
            </div>
          </div>

          <div
            className="flex items-center gap-1.5"
            role="img"
            aria-label={`Variant ${variantIndex + 1} of ${objective.variants.length}`}
          >
            {objective.variants.map((item, index) => (
              <span
                key={item.id}
                aria-hidden="true"
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  index === variantIndex
                    ? "w-5 bg-ink"
                    : "w-1.5 bg-black/[0.14]",
                )}
              />
            ))}
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-surface-subtle px-2.5 py-1 font-mono text-[11px] font-medium tabular-nums text-ink-muted">
            {formatClock(elapsedSeconds)}
          </span>

          <span className="inline-flex items-center rounded-full bg-ink px-2.5 py-1 text-[10.5px] font-semibold tabular-nums text-surface">
            {variant.marks} Marks
          </span>
        </div>

        <div className="mt-3 flex overflow-x-auto rounded-full bg-surface-subtle p-1">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={active}
                className={cn(
                  "relative flex-1 whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors",
                  active ? "text-surface" : "text-ink-muted hover:text-ink",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="arena-mode-pill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                ) : null}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* ---------------------------------------------------------------- */}
      {/* Split workspace                                                   */}
      {/* ---------------------------------------------------------------- */}
      <div className="mt-4 grid gap-4 lg:grid-cols-[52fr_48fr]">
        <div className="flex flex-col gap-4">
          {/* Question stimulus */}
          <section className="relative overflow-hidden rounded-[20px] border border-black/[0.07] bg-surface p-5 sm:p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/3d/arena-atom.png"
              alt=""
              className="pointer-events-none select-none absolute -right-4 -top-4 h-24 w-24 opacity-80"
            />

            <div className="relative">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
                  Question {variantIndex + 1} · {variant.difficulty} ·{" "}
                  {variant.commandWord}
                </span>
                <span className="inline-flex items-center rounded-full bg-ink px-2 py-0.5 text-[10px] font-semibold tabular-nums text-surface">
                  {variant.marks} Marks
                </span>
              </div>

              <div className="mt-3 max-w-[54ch] text-[15.5px] leading-relaxed text-ink">
                <MathText text={variant.promptMd} />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowHint(true)}
                  disabled={!hintUnlocked}
                  aria-disabled={!hintUnlocked}
                  className={cn(
                    "inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-[12px] font-medium transition-colors",
                    hintUnlocked
                      ? "border-black/[0.07] bg-surface text-ink hover:bg-surface-subtle"
                      : "cursor-not-allowed border-black/[0.07] bg-surface-subtle text-ink-subtle",
                  )}
                >
                  {hintUnlocked ? (
                    <Lightbulb className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <Lock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  )}
                  {hintUnlocked
                    ? "Show hint"
                    : `Hint in ${formatClock(hintCountdown)}`}
                </button>
                <span className="text-[11px] text-ink-subtle">
                  One hint is available after 45 seconds.
                </span>
              </div>

              {showHint && hintUnlocked ? (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 rounded-[14px] border border-black/[0.07] bg-surface-subtle px-3.5 py-2.5 text-[12.5px] leading-relaxed text-ink"
                >
                  <span className="font-semibold">Hint: </span>
                  {variant.scalpelHint}
                </motion.p>
              ) : null}
            </div>
          </section>

          {activeTab === "attempt" ? (
            <section className="rounded-[20px] border border-black/[0.07] bg-surface p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[13px] font-semibold text-ink">
                  Attempt Workspace
                </h2>
                <div
                  role="group"
                  aria-label="Input mode"
                  className="flex rounded-full bg-surface-subtle p-0.5"
                >
                  {INPUT_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      disabled={grading}
                      onClick={() => { clearFeedback(); setInputMode(mode.id); }}
                      aria-pressed={inputMode === mode.id}
                      className={cn(
                        "rounded-full px-3 py-1.5 text-[11.5px] font-medium transition-colors",
                        inputMode === mode.id
                          ? "bg-ink text-surface"
                          : "text-ink-muted hover:text-ink",
                      )}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              {inputMode === "type" && fields ? (
                <fieldset className="mt-4 space-y-3" disabled={grading}>
                  <legend className="text-sm font-semibold text-ink">One answer per box</legend>
                  <p className="text-xs leading-relaxed text-ink-muted">Include units where needed. Write only the requested calculation or result.</p>
                  {fields.map(({label},i)=><label className="block text-sm font-medium text-ink" key={label}>
                    <span dir="auto">{label}</span>
                    <input type="text" dir="auto" value={shortAnswers[i] ?? ""} autoComplete="off" spellCheck={false}
                      className="mt-1 h-11 w-full min-w-0 rounded-xl border border-black/15 bg-surface-subtle px-3 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2"
                      onChange={event=>{ const value=event.target.value;clearFeedback();setShortAnswers(old=>{const next=[...old];next[i]=value;return next;}); }} />
                  </label>)}
                </fieldset>
              ) : inputMode === "type" ? (
                <div className="mt-3">
                  <textarea
                    value={attemptText}
                    dir="auto" disabled={grading}
                    onChange={(event) => {clearFeedback();setAttemptText(event.target.value);}}
                    placeholder={manual ? "Write your answer first. Then compare it with an example." : "Write the full method, substitutions and units."}
                    aria-label="Typed attempt"
                    rows={7}
                    className="w-full resize-y rounded-[16px] border border-black/[0.07] bg-surface-subtle px-4 py-3 text-[13.5px] leading-relaxed text-ink placeholder:text-ink-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/20"
                  />
                  <MathSymbolBar
                    className="mt-2"
                    onInsert={(tok) => {clearFeedback();setAttemptText((p) => p + tok);}}
                  />
                </div>
              ) : (
                <div className="mt-3">
                  <PencilCanvas
                    onInkChange={(has) => setHasInk(has)}
                    onPhotoChange={setPhotoDataUrl}
                    photoPreviewUrl={photoDataUrl}
                  />
                </div>
              )}

              {errorMsg ? (
                <p
                  role="alert"
                  className="mt-3 rounded-[14px] border border-status-fail/20 bg-status-fail-bg px-3.5 py-2.5 text-[12px] font-medium text-status-fail"
                >
                  {errorMsg}
                </p>
              ) : null}

              <button
                type="button"
                onClick={handleSubmitGrade}
                disabled={!canSubmit || grading}
                className={cn(
                  "mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#121212] px-5 text-[14px] font-medium text-white transition-colors hover:bg-ink/90",
                  "disabled:pointer-events-none disabled:opacity-40",
                )}
              >
                {canSubmit ? (
                  <Unlock className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Lock className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                )}
                {grading ? "Checking…" : manual ? "Compare my answer" : "Check my answer"}
              </button>
              <p className="mt-2 text-center text-[11px] text-ink-subtle">
                {inputMode !== "type" ? "Self-check only. Your image stays on this device." : fields ? "Other valid forms may need a self-check." : manual ? "At least 8 characters. No automatic grade or change to progress." : "Type at least 8 characters or choose a handwriting self-check."}
              </p>
            </section>
          ) : null}
        </div>

        <div className="flex flex-col gap-4">
          {activeTab === "attempt" && review && (
            <section className="rounded-[20px] border border-black/[0.07] bg-surface p-5 sm:p-6">
              <h2 ref={resultHeading} tabIndex={-1} className="scroll-mt-24 text-lg font-semibold text-ink">Self-check · no score saved</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{review.reason}</p>
              {review.checkAgain.length > 0 && <div role="status" className="mt-3 rounded-xl bg-surface-subtle p-3 text-sm">
                <strong>Check again</strong>
                <ul className="ms-4 list-disc">{review.checkAgain.map(label=><li key={label} dir="auto">{label}</li>)}</ul>
              </div>}
              <h3 className="mt-4 text-xs font-semibold text-ink-muted">Example answer</h3>
              <div className="mt-2 space-y-2 text-sm leading-relaxed text-ink" dir="auto">
                {variant.modelAnswer.split("\n").map((line,i)=><p key={i}>{line}</p>)}
              </div>
              {fields && <p className="mt-2 text-sm text-ink-muted" dir="auto"><MathText text={variant.scalpelHint} /></p>}
              <fieldset className="mt-5 space-y-2">
                <legend className="text-xs font-semibold text-ink-muted">Check each idea you included</legend>
                {variant.rubric.map((row,i)=><label key={i} className="flex cursor-pointer items-start gap-2 rounded-xl bg-surface-subtle p-3 text-sm leading-relaxed text-ink">
                  <input type="checkbox" className="mt-0.5 size-4 shrink-0 accent-ink" />
                  <span dir="auto">{row.description}</span>
                </label>)}
              </fieldset>
              <div className="mt-4 flex flex-wrap gap-2">
                <PillButton onClick={retryFreshVariant}>Next question</PillButton>
                <PillButton variant="secondary" onClick={resetAttempt}>Try again</PillButton>
              </div>
            </section>
          )}
          {activeTab === "attempt" && !autopsy && !review ? (
            <>
              <section className="rounded-[20px] border border-black/[0.07] bg-[#F9F8F5] p-5 sm:p-6">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-surface px-2.5 py-1 text-[10.5px] font-semibold text-ink-muted">
                  <Lock className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                  {LOCKED_HINT_COPY}
                </div>
                <h2 className="mt-3 max-w-[24ch] text-[20px] font-semibold leading-snug tracking-[-0.02em] text-ink">
                  {manual ? "Check your own reasoning" : fields ? "Check one part at a time" : "Where do the marks come from?"}
                </h2>
                <p className="mt-2 max-w-[40ch] text-[12.5px] leading-relaxed text-ink-muted">
                  {manual ? "This answer needs human judgement. Write it first, then compare it with a model and a checklist. No mark is saved." : fields ? "The checker accepts specific answers and alternative forms. If it can’t verify a part, you can compare your method without a recorded score." : "Practice marks are estimates. Check your reasoning against the worked example."}
                </p>

                <ul className="mt-4 space-y-2">
                  {[
                    fields ? "Type a short answer in each box" : "Type your answer",
                    "Apple Pencil for self-check",
                    "Photo for self-check",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-[12px] font-medium text-ink-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="grid h-4 w-4 place-items-center rounded-full border border-black/[0.12] bg-surface"
                      >
                        <Lock className="h-2 w-2" strokeWidth={2.5} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="flex items-center gap-3 rounded-[20px] border border-black/[0.07] bg-surface px-4 py-4">
                <ReadinessRing value={readinessPct} size={58} />
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold text-ink">
                    Overall readiness
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-ink-muted">
                    {
                      objectives.filter((item) => item.mastery === "exam_ready")
                        .length
                    }{" "}
                    of {objectives.length} objectives exam-ready
                  </p>
                </div>
              </section>
            </>
          ) : null}

          {activeTab === "attempt" && autopsy ? (
            <section className="rounded-[24px] border border-black/[0.07] bg-surface p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
                    Your feedback
                  </p>
                  <p className="mt-1 flex items-baseline gap-1.5">
                    <span className="text-[56px] font-semibold leading-none tabular-nums tracking-[-0.04em] text-ink">
                      {autopsy.marksAwarded}
                    </span>
                    <span className="text-[18px] font-medium tabular-nums text-ink-subtle">
                      / {autopsy.maxMarks}
                    </span>
                  </p>
                </div>
                <StatusBadge
                  status={verdictTone(autopsy.verdict)}
                  label={fields ? "Answer matched" : autopsy.verdict}
                  size="md"
                />
              </div>

              <h2 ref={resultHeading} tabIndex={-1} className="mt-3 scroll-mt-24 text-sm font-medium text-ink">
                {fields ? "All requested parts matched. This is a practice result, not an exam grade." : "This is a keyword-based practice check, not an official grade."}
              </h2>
              <details className="mt-3 text-sm leading-relaxed text-ink"><summary className="cursor-pointer font-semibold">Compare the example</summary>
                <p className="mt-2 whitespace-pre-line" dir="auto">{variant.modelAnswer}</p>
                {fields && <p className="mt-2 text-ink-muted" dir="auto"><MathText text={variant.scalpelHint} /></p>}
              </details>
              <ul className="mt-5 space-y-1.5">
                {autopsy.rubricTicks.map((tick, index) => (
                  <motion.li
                    key={`${tick.code}-${index}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * index, duration: 0.28 }}
                    className={cn(
                      "flex items-start gap-2.5 rounded-[14px] px-3 py-2.5",
                      tick.awarded
                        ? "bg-status-pass-bg text-status-pass"
                        : "bg-status-fail-bg text-status-fail",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border",
                        tick.awarded
                          ? "border-status-pass/30 bg-surface"
                          : "border-status-fail/30 bg-surface",
                      )}
                    >
                      {tick.awarded ? (
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      ) : (
                        <X className="h-2.5 w-2.5" strokeWidth={3} />
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className="font-mono text-[11px] font-semibold">
                        [{tick.code}]
                      </span>{" "}
                      <span className="text-[12.5px] leading-relaxed">
                        {tick.reason}
                      </span>
                    </span>
                  </motion.li>
                ))}
              </ul>

              {autopsy.missingUnitsAlert ? (
                <p className="mt-3 rounded-[14px] border border-status-fail/20 bg-status-fail-bg px-3.5 py-2.5 text-[12px] font-medium text-status-fail">
                  {autopsy.missingUnitsAlert}
                </p>
              ) : null}

              {autopsy.commandWordAlert ? (
                <p className="mt-2 rounded-[14px] border border-status-warn/20 bg-status-warn-bg px-3.5 py-2.5 text-[12px] font-medium text-status-warn">
                  {autopsy.commandWordAlert}
                </p>
              ) : null}

              <p className="mt-3 rounded-[14px] border border-black/[0.07] bg-surface-subtle px-3.5 py-2.5 text-[12.5px] leading-relaxed text-ink">
                <span className="font-semibold">Fix rule: </span>
                {autopsy.fixRule}
              </p>

              {autopsy.loggedToLedger ? (
                <PillButton
                  href="/mistakes"
                  variant="secondary"
                  size="sm"
                  className="mt-3"
                >
                  Saved to My mistakes
                  {autopsy.primaryErrorTag ? ` · ${autopsy.primaryErrorTag}` : ""}
                </PillButton>
              ) : null}

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <PillButton onClick={retryFreshVariant}>Retry Fresh Variant</PillButton>
                <PillButton
                  href={nextObjective ? `/arena/${nextObjective.id}` : "/dashboard"}
                  variant="secondary"
                >
                  Next Objective
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </PillButton>
              </div>
            </section>
          ) : null}

          {activeTab === "sniper" ? (
            <section className="rounded-[20px] border border-black/[0.07] bg-surface p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <Crosshair className="h-4 w-4 text-ink" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="text-[13px] font-semibold text-ink">Key facts</h2>
              </div>

              <div className="mt-4 space-y-2.5">
                <article className="rounded-[16px] border border-black/[0.07] bg-surface-subtle p-3.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
                    01 · Formula / Definition
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink">
                    <MathText text={objective.sniperCard.formulaOrDefinition} />
                  </p>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-ink-muted">
                    <span className="font-semibold text-ink">SI units: </span>
                    <MathText text={objective.sniperCard.siUnits} />
                  </p>
                </article>

                <article className="rounded-[16px] border border-black/[0.07] bg-status-warn-bg p-3.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-status-warn">
                    02 · Common Examiner Trap
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-status-warn">
                    {objective.sniperCard.commonTrap}
                  </p>
                </article>

                <article className="rounded-[16px] border border-black/[0.07] bg-surface-subtle p-3.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
                    03 · Command Word Hint
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink">
                    {objective.sniperCard.commandWordHint}
                  </p>
                </article>
              </div>
            </section>
          ) : null}

          {activeTab === "feynman" ? (
            <section className="rounded-[20px] border border-black/[0.07] bg-surface p-5 sm:p-6">
              <h2 className="text-[13px] font-semibold text-ink">Explain it back</h2>
              <p className="mt-1.5 text-[12px] leading-relaxed text-ink-muted">
                Explain it from memory. No notes, no formula sheet. The Syllabus
                Diff checks keywords, not vibes.
              </p>

              <textarea
                value={feynmanText}
                onChange={(event) => setFeynmanText(event.target.value)}
                placeholder="Explain the idea like the examiner knows nothing."
                aria-label="Feynman explanation"
                rows={6}
                className="mt-3 w-full resize-y rounded-[16px] border border-black/[0.07] bg-surface-subtle px-4 py-3 text-[13px] leading-relaxed text-ink placeholder:text-ink-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/20"
              />

              {errorMsg ? (
                <p
                  role="alert"
                  className="mt-3 rounded-[14px] border border-status-fail/20 bg-status-fail-bg px-3.5 py-2.5 text-[12px] font-medium text-status-fail"
                >
                  {errorMsg}
                </p>
              ) : null}

              <button
                type="button"
                onClick={handleSubmitFeynman}
                disabled={feynmanText.trim().length < 10 || grading}
                className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#121212] px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-ink/90 disabled:pointer-events-none disabled:opacity-40"
              >
                {grading ? "Diffing…" : "Run Syllabus Diff"}
              </button>

              {feynmanDiff ? (
                <div className="mt-5 border-t border-black/[0.07] pt-4">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
                        Coverage
                      </p>
                      <p className="mt-1 text-[40px] font-semibold leading-none tabular-nums tracking-[-0.03em] text-ink">
                        {feynmanDiff.coveragePercent}%
                      </p>
                    </div>
                    <div className="flex flex-wrap justify-end gap-1.5">
                      <StatusBadge
                        status="pass"
                        label={`${feynmanDiff.nailedConcepts.length} Green`}
                      />
                      <StatusBadge
                        status="warn"
                        label={`${feynmanDiff.missingKeywords.length} Amber`}
                      />
                      <StatusBadge
                        status="fail"
                        label={`${feynmanDiff.misconceptions.length} Red`}
                      />
                    </div>
                  </div>

                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-black/[0.06]">
                    <div
                      className="h-full rounded-full bg-ink transition-[width] duration-500"
                      style={{ width: `${feynmanDiff.coveragePercent}%` }}
                    />
                  </div>

                  <p className="mt-3 text-[12.5px] font-medium leading-relaxed text-ink-muted">
                    {feynmanDiff.verdict}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-x-1 gap-y-1.5 text-[12.5px] leading-relaxed">
                    {feynmanDiff.segments.map((segment, index) => (
                      <span
                        key={`${segment.status}-${index}`}
                        className={cn(
                          "rounded px-1 py-0.5",
                          segmentTone(segment.status),
                        )}
                        title={segment.note}
                      >
                        {segment.text}
                      </span>
                    ))}
                  </div>

                  {feynmanDiff.missingKeywords.length > 0 ? (
                    <p className="mt-3 text-[11.5px] leading-relaxed text-ink-muted">
                      <span className="font-semibold text-ink">Missing keywords: </span>
                      {feynmanDiff.missingKeywords.join(", ")}
                    </p>
                  ) : null}

                  {feynmanDiff.misconceptions.length > 0 ? (
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-status-fail">
                      <span className="font-semibold">Misconceptions: </span>
                      {feynmanDiff.misconceptions.join(", ")}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
