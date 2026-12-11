"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  CheckSquare,
  ChevronRight,
  Eye,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Square,
  XCircle,
} from "lucide-react";
import { MathText } from "@/components/math/MathText";
import LessonDiagram from "@/components/study/LessonDiagram";
import { getLessonEnhancement } from "@/lib/data/g9-british-sem1/lesson-enhancements";
import type { StudyObjective } from "@/lib/types/cryonex";
import { cn } from "@/lib/utils";

export interface InteractiveLessonViewProps {
  objective: StudyObjective;
  completedExercises?: Record<string, boolean>;
  onToggleExercise?: (key: string) => void;
  isRead?: boolean;
  onToggleRead?: (objectiveId: string) => void;
  compact?: boolean;
}

export default function InteractiveLessonView({
  objective,
  completedExercises = {},
  onToggleExercise,
  isRead = false,
  onToggleRead,
  compact = false,
}: InteractiveLessonViewProps) {
  const exp = objective.explanation;
  const enhancement = getLessonEnhancement(objective.id);

  // Step-by-step worked example reveal state
  const totalSteps = exp?.workedExample.steps.length ?? 0;
  const [revealedSteps, setRevealedSteps] = useState<number>(compact ? totalSteps : 1);
  // 30-second quick check state
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  useEffect(() => {
    const stepsLen = objective.explanation?.workedExample.steps.length ?? 0;
    setRevealedSteps(compact ? stepsLen : Math.min(1, stepsLen));
    setSelectedOption(null);
  }, [objective.id, objective.explanation?.workedExample.steps.length, compact]);

  const answeredCorrectly =
    enhancement && selectedOption !== null
      ? selectedOption === enhancement.quickCheck.correctIndex
      : false;

  const contentDir = objective.rtl ? "rtl" : "ltr";

  return (
    <div dir="ltr" className={cn("space-y-7", !compact && "max-w-[70ch]")}>
      {/* 1. Plain-English Intuition */}
      {enhancement ? (
        <section className="rounded-[18px] border-l-[3px] border-l-ink bg-surface-subtle px-4 py-3.5 sm:px-5">
          <p className="text-xs font-semibold text-ink">Think of it this way</p>
          <div dir={contentDir} className="mt-1 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
            <MathText text={enhancement.intuition} />
          </div>
        </section>
      ) : null}

      {/* 2. Interactive / Geometric Concept Diagram */}
      <LessonDiagram objectiveId={objective.id} />

      {/* 3. Core Explanation & Mark-Scheme Rules */}
      {exp ? (
        <section className="space-y-4">
          <div>
            <h3 className="text-base font-semibold tracking-tight text-ink">
              Concept breakdown
            </h3>
            <div dir={contentDir} className="mt-2 text-sm leading-relaxed text-ink sm:text-[15.5px]">
              <MathText text={exp.overview} />
            </div>
          </div>

          <div className="border-t border-black/[0.07] pt-4">
            <h4 className="text-sm font-semibold text-ink">
              Key rules examiners look for
            </h4>
            <ol dir={contentDir} className="mt-3 space-y-2.5">
              {exp.keyPoints.map((pt, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-surface-subtle font-mono text-[11px] font-semibold text-ink">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <MathText text={pt} />
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : (
        <section dir={contentDir} className="border-t border-black/[0.07] pt-4 text-sm text-ink">
          <MathText text={objective.sniperCard.formulaOrDefinition} />
        </section>
      )}

      {/* 4. Interactive Step-by-Step Worked Example */}
      {exp ? (
        <section className="rounded-[20px] border border-physics-border bg-physics-bg/40 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-ink">
              Step-by-step worked example
            </h3>
            {totalSteps > 1 && revealedSteps < totalSteps ? (
              <button
                type="button"
                onClick={() => setRevealedSteps(totalSteps)}
                className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-[11px] font-medium text-ink transition hover:bg-white"
              >
                <Eye className="h-3 w-3" aria-hidden="true" />
                Show all steps
              </button>
            ) : null}
          </div>

          <div dir={contentDir} className="mt-2.5 text-sm font-medium leading-relaxed text-ink">
            <MathText text={exp.workedExample.problem} />
          </div>

          <ol dir={contentDir} className="mt-4 space-y-2">
            {exp.workedExample.steps.slice(0, revealedSteps).map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 rounded-[14px] bg-surface/85 px-3.5 py-2.5 text-sm leading-relaxed text-ink"
              >
                <span className="font-mono text-xs font-semibold text-ink-muted">
                  {idx + 1}.
                </span>
                <span className="min-w-0 flex-1">
                  <MathText text={step} />
                </span>
              </li>
            ))}
          </ol>

          {revealedSteps < totalSteps ? (
            <button
              type="button"
              onClick={() => setRevealedSteps((s) => Math.min(totalSteps, s + 1))}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-xs font-medium text-surface transition hover:bg-ink/90"
            >
              Reveal step {revealedSteps + 1} of {totalSteps}
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : (
            <div className="mt-3.5 flex items-center justify-between gap-2 rounded-[14px] border border-status-pass/25 bg-status-pass-bg/75 px-4 py-2.5 text-sm font-semibold text-ink">
              <span dir={contentDir} className="min-w-0">
                <MathText text={`Final answer: ${exp.workedExample.finalAnswer}`} />
              </span>
              {totalSteps > 1 ? (
                <button
                  type="button"
                  onClick={() => setRevealedSteps(1)}
                  className="shrink-0 text-[11px] font-medium text-ink-muted hover:text-ink"
                >
                  Collapse
                </button>
              ) : null}
            </div>
          )}
        </section>
      ) : null}

      {/* 5. Side-by-Side Examiner Mark-Scheme Contrast */}
      {enhancement && enhancement.doVsDont.length > 0 ? (
        <section className="space-y-3 border-t border-black/[0.07] pt-5">
          <div>
            <h3 className="text-sm font-semibold text-ink">
              How marks are won vs lost
            </h3>
            <p className="mt-0.5 text-xs text-ink-muted">
              Compare common weak phrasing against exact mark-scheme wording.
            </p>
          </div>

          <div className="space-y-2.5">
            {enhancement.doVsDont.map((row, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-[18px] border border-black/[0.07] bg-surface"
              >
                <div className="grid sm:grid-cols-2">
                  <div className="border-b border-black/[0.06] bg-status-fail-bg/45 p-3.5 sm:border-b-0 sm:border-r">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-status-fail">
                      <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Don&apos;t write
                    </p>
                    <p dir={contentDir} className="mt-1 text-xs leading-relaxed text-ink sm:text-[13px]">
                      <MathText text={row.dont} />
                    </p>
                  </div>
                  <div className="bg-status-pass-bg/45 p-3.5">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-status-pass">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Write this instead
                    </p>
                    <p dir={contentDir} className="mt-1 text-xs leading-relaxed text-ink sm:text-[13px]">
                      <MathText text={row.doInstead} />
                    </p>
                  </div>
                </div>
                <p dir={contentDir} className="border-t border-black/[0.06] bg-surface-subtle px-3.5 py-2 text-[11.5px] text-ink-muted">
                  <MathText text={row.why} />
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* 6. Trap & Memory Hook strip */}
      <section className="grid gap-3 border-t border-black/[0.07] pt-5 sm:grid-cols-2">
        <div className="rounded-[18px] bg-status-warn-bg/55 p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-status-warn">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            Common examiner trap
          </p>
          <p dir={contentDir} className="mt-1.5 text-xs leading-relaxed text-ink">
            <MathText text={objective.sniperCard.commonTrap} />
          </p>
        </div>

        <div className="rounded-[18px] bg-english-bg/65 p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            Memory hook
          </p>
          <p dir={contentDir} className="mt-1.5 text-xs leading-relaxed text-ink">
            {exp?.memoryHook ?? objective.sniperCard.commandWordHint}
          </p>
        </div>
      </section>

      {/* 7. 30-Second Quick Check */}
      {enhancement ? (
        <section className="rounded-[20px] border border-black/[0.08] bg-surface-subtle p-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-ink">
                30-second quick check
              </h3>
              <p className="text-xs text-ink-muted">
                Verify you caught the core rule before starting the Cold-Attempt Arena.
              </p>
            </div>
            {selectedOption !== null ? (
              <button
                type="button"
                onClick={() => setSelectedOption(null)}
                className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-surface px-2.5 py-1 text-[11px] font-medium text-ink-muted hover:text-ink"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset
              </button>
            ) : null}
          </div>

          <div dir={contentDir} className="mt-3 text-sm font-medium text-ink">
            <MathText text={enhancement.quickCheck.prompt} />
          </div>

          <div dir={contentDir} className="mt-3 grid gap-2 sm:grid-cols-2">
            {enhancement.quickCheck.options.map((opt, idx) => {
              const picked = selectedOption === idx;
              const isCorrect = idx === enhancement.quickCheck.correctIndex;
              const reveal = selectedOption !== null;

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedOption(idx)}
                  className={cn(
                    "flex items-start gap-2.5 rounded-[14px] border px-3.5 py-2.5 text-xs leading-snug transition sm:text-[13px]",
                    objective.rtl ? "text-right" : "text-left",
                    !reveal &&
                      "border-black/[0.08] bg-surface text-ink hover:border-ink/40",
                    reveal &&
                      isCorrect &&
                      "border-status-pass/40 bg-status-pass-bg text-ink font-medium",
                    reveal &&
                      picked &&
                      !isCorrect &&
                      "border-status-fail/40 bg-status-fail-bg text-ink",
                    reveal &&
                      !picked &&
                      !isCorrect &&
                      "border-black/[0.06] bg-surface/60 text-ink-muted",
                  )}
                >
                  <span className="mt-0.5 font-mono text-[11px] font-semibold">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span className="min-w-0 flex-1">
                    <MathText text={opt} />
                  </span>
                </button>
              );
            })}
          </div>

          {selectedOption !== null ? (
            <div
              dir={contentDir}
              className={cn(
                "mt-3 rounded-[14px] px-3.5 py-2.5 text-xs leading-relaxed",
                answeredCorrectly
                  ? "bg-status-pass-bg/80 text-status-pass"
                  : "bg-status-warn-bg/85 text-ink",
              )}
            >
              <strong className="font-semibold">
                {answeredCorrectly ? "Spot on — " : "Check why: "}
              </strong>
              <MathText text={enhancement.quickCheck.explanation} />
            </div>
          ) : null}
        </section>
      ) : null}

      {/* 8. Synced Textbook Exercises Checklist */}
      {objective.exercises && objective.exercises.length > 0 ? (
        <section className="border-t border-black/[0.07] pt-5">
          <p className="text-sm font-semibold text-ink">
            Synced textbook exercises
          </p>
          <p className="mt-0.5 text-xs text-ink-muted">
            Tap any exercise after completing it from your textbook.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {objective.exercises.map((ex) => {
              const key = `${objective.id}:${ex}`;
              const checked = Boolean(completedExercises[key]);
              return (
                <button
                  key={ex}
                  type="button"
                  onClick={() => onToggleExercise?.(key)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs transition",
                    checked
                      ? "border-ink bg-ink text-surface"
                      : "border-black/[0.08] bg-surface text-ink hover:border-black/25",
                  )}
                >
                  {checked ? (
                    <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Square className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {ex}
                </button>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* 9. Exam Strategy & Read Mastery Toggle */}
      {(enhancement || onToggleRead) ? (
        <section className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.07] pt-5">
          {enhancement ? (
            <p className="flex max-w-md items-start gap-2 text-xs leading-relaxed text-ink-muted">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" aria-hidden="true" />
              <span>
                <strong className="text-ink">Al-Hussan tip:</strong>{" "}
                <span dir={contentDir}>
                  <MathText text={enhancement.examTip} />
                </span>
              </span>
            </p>
          ) : <span />}

          {onToggleRead ? (
            <button
              type="button"
              onClick={() => onToggleRead(objective.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition",
                isRead
                  ? "border-status-pass/30 bg-status-pass-bg text-status-pass"
                  : "border-black/[0.09] bg-surface text-ink hover:border-ink",
              )}
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              {isRead ? "Lesson understood" : "Mark lesson understood"}
            </button>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
