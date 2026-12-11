"use client";

import Link from "next/link";
import { useEffect } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckSquare,
  Lightbulb,
  Sparkles,
  Square,
  X,
} from "lucide-react";
import { MathText } from "@/components/math/MathText";
import { StatusBadge } from "@/components/ui/PillPrimitives";
import type { StudyObjective } from "@/lib/types/cryonex";
import { cn } from "@/lib/utils";

export interface ConceptExplainerModalProps {
  open: boolean;
  objective: StudyObjective | null;
  completedExercises?: Record<string, boolean>;
  onToggleExercise?: (key: string) => void;
  onClose: () => void;
}

export default function ConceptExplainerModal({
  open,
  objective,
  completedExercises = {},
  onToggleExercise,
  onClose,
}: ConceptExplainerModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open || !objective) return null;

  const exp = objective.explanation;
  const freq = objective.pastPaperFrequency;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="explainer-modal-title"
        dir={objective.rtl ? "rtl" : "ltr"}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-[28px] border border-black/[0.08] bg-surface p-6 sm:rounded-[28px] sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-black/[0.08] bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink">
                {objective.syllabusCode}
              </span>
              {objective.pages ? (
                <span className="rounded-full border border-black/[0.08] bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                  {objective.pages}
                </span>
              ) : null}
              {freq ? (
                <StatusBadge
                  status={freq.rating === "Very High" ? "fail" : freq.rating === "High" ? "warn" : "neutral"}
                  label={`${freq.pct}% Exam Frequency · ${freq.rating}`}
                />
              ) : null}
            </div>
            <h2
              id="explainer-modal-title"
              className="mt-2.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
            >
              {objective.title}
            </h2>
            {objective.bookRef ? (
              <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-muted">
                <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{objective.bookRef}</span>
              </p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close explanation"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-black/[0.08] bg-surface-subtle text-ink-muted transition hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {exp ? (
            <>
              <div className="rounded-[20px] border border-black/[0.07] bg-surface-subtle p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
                  Concept Overview
                </p>
                <div className="mt-1.5 text-sm leading-relaxed text-ink">
                  <MathText text={exp.overview} />
                </div>
              </div>

              <div className="rounded-[20px] border border-black/[0.07] bg-surface p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
                  Core Points to Master
                </p>
                <ul className="mt-2.5 space-y-2">
                  {exp.keyPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                      <span className="min-w-0 flex-1">
                        <MathText text={pt} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[20px] border border-physics-border bg-physics-bg/45 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink">
                  Worked Example
                </p>
                <div className="mt-1.5 text-sm font-medium text-ink">
                  <MathText text={exp.workedExample.problem} />
                </div>
                <ol className="mt-3 space-y-1.5">
                  {exp.workedExample.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                      <span className="font-mono font-semibold text-ink">{i + 1}.</span>
                      <span className="min-w-0 flex-1">
                        <MathText text={step} />
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="mt-3 rounded-2xl border border-black/[0.08] bg-surface px-3.5 py-2 text-sm font-semibold text-ink">
                  <MathText text={`Answer: ${exp.workedExample.finalAnswer}`} />
                </div>
              </div>
            </>
          ) : (
            <div className="rounded-[20px] border border-black/[0.07] bg-surface-subtle p-4">
              <p className="text-sm leading-relaxed text-ink">
                <MathText text={objective.sniperCard.formulaOrDefinition} />
              </p>
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[20px] border border-status-warn/25 bg-status-warn-bg/55 p-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-status-warn">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                Examiner Trap
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink">
                <MathText text={objective.sniperCard.commonTrap} />
              </p>
            </div>
            <div className="rounded-[20px] border border-english-border bg-english-bg/60 p-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                Memory Hook
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink">
                {exp?.memoryHook ?? objective.sniperCard.commandWordHint}
              </p>
            </div>
          </div>

          {freq ? (
            <div className="rounded-[20px] border border-black/[0.07] bg-surface-subtle p-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Past-Paper Exam Pattern
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">{freq.pattern}</p>
            </div>
          ) : null}

          {objective.exercises && objective.exercises.length > 0 ? (
            <div className="rounded-[20px] border border-black/[0.07] bg-surface p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
                Synced Book Exercises
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {objective.exercises.map((ex) => {
                  const key = `${objective.id}:${ex}`;
                  const checked = Boolean(completedExercises[key]);
                  return (
                    <button
                      key={ex}
                      type="button"
                      onClick={() => onToggleExercise?.(key)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs transition",
                        checked
                          ? "border-ink bg-ink text-surface"
                          : "border-black/[0.08] bg-surface-subtle text-ink hover:border-black/20",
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
            </div>
          ) : null}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.07] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-black/[0.08] bg-surface px-4 py-2 text-xs font-medium text-ink transition hover:bg-surface-subtle"
          >
            Back to Study List
          </button>
          <Link
            href={`/arena/${objective.id}`}
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-surface transition hover:bg-ink/90"
          >
            Start Active Recall Drill
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
