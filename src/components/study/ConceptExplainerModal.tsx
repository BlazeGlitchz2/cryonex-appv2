"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowRight, BookOpen, ExternalLink, X } from "lucide-react";
import { StatusBadge } from "@/components/ui/PillPrimitives";
import InteractiveLessonView from "@/components/study/InteractiveLessonView";
import { SUBJECT_META } from "@/lib/data/alhussan-seed";
import type { StudyObjective } from "@/lib/types/cryonex";

export interface ConceptExplainerModalProps {
  open: boolean;
  objective: StudyObjective | null;
  completedExercises?: Record<string, boolean>;
  onToggleExercise?: (key: string) => void;
  isRead?: boolean;
  onToggleRead?: (objectiveId: string) => void;
  onClose: () => void;
}

export default function ConceptExplainerModal({
  open,
  objective,
  completedExercises = {},
  onToggleExercise,
  isRead = false,
  onToggleRead,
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

  const freq = objective.pastPaperFrequency;
  const bookId = SUBJECT_META[objective.subjectCode]?.bookId;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-0 backdrop-blur-[3px] sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="explainer-modal-title"
        dir="ltr"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-t-[28px] border border-black/[0.08] bg-surface p-6 sm:rounded-[28px] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-black/[0.07] pb-5">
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
                  status={
                    freq.rating === "Very High"
                      ? "fail"
                      : freq.rating === "High"
                        ? "warn"
                        : "neutral"
                  }
                  label={`${freq.pct}% Exam Frequency`}
                />
              ) : null}
            </div>
            <h2
              id="explainer-modal-title"
              dir={objective.rtl ? "rtl" : "ltr"}
              className="mt-2.5 text-xl font-bold tracking-tight text-ink sm:text-2xl"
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

        <div className="mt-6">
          <InteractiveLessonView
            compact
            objective={objective}
            completedExercises={completedExercises}
            onToggleExercise={onToggleExercise}
            isRead={isRead}
            onToggleRead={onToggleRead}
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.07] pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-black/[0.08] bg-surface px-4 py-2 text-xs font-medium text-ink transition hover:bg-surface-subtle"
            >
              Back to study list
            </button>
            {bookId ? (
              <Link
                href={`/books/${bookId}?lesson=${objective.id}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-surface-subtle px-4 py-2 text-xs font-medium text-ink transition hover:bg-canvas"
              >
                Open in Book Studio
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </Link>
            ) : null}
          </div>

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
