"use client";

import { chapterVisuals } from "@/lib/data/g9-british-sem1/physics-scenes";
import { VisualNote } from "./PhysicsMotion";

import Link from "next/link";
import { useEffect } from "react";
import type { StudyObjective } from "@/lib/types/cryonex";

export interface SniperCardModalProps {
  open: boolean;
  objective: StudyObjective | null;
  onClose: () => void;
}

const MASTERY_LABEL: Record<StudyObjective["mastery"], string> = {
  untested: "Untested",
  shaky: "Learning",
  leech: "Revisit",
  exam_ready: "Exam-Ready",
};

export default function SniperCardModal({
  open,
  objective,
  onClose,
}: SniperCardModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open || !objective) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/35 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sniper-card-title"
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[92dvh] w-full max-w-[560px] flex-col overflow-hidden rounded-t-[26px] border border-black/[0.07] bg-surface sm:rounded-[26px]"
      >
        <header className="flex items-start justify-between gap-4 border-b border-black/[0.07] px-5 py-4">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
              {objective.syllabusCode} · {MASTERY_LABEL[objective.mastery]}
            </p>
            <h2
              id="sniper-card-title"
              className="mt-1 text-[19px] font-semibold leading-snug tracking-[-0.01em] text-ink"
            >
              {objective.title}
            </h2>
            <p className="mt-1 truncate text-[12px] text-ink-muted">
              {objective.unitName}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close key facts"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-black/[0.07] bg-surface-subtle text-[16px] leading-none text-ink-muted transition hover:bg-black/[0.04] hover:text-ink"
          >
            ×
          </button>
        </header>

        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
          <section className="rounded-[18px] border border-black/[0.07] bg-surface-subtle p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
              What to remember
            </p>
            <p className="mt-2 whitespace-pre-wrap font-mono text-[14.5px] leading-relaxed text-ink">
              {objective.sniperCard.formulaOrDefinition}
            </p>
            <VisualNote scene={chapterVisuals[objective.id]?.worked} />
            {objective.sniperCard.siUnits ? (
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-surface px-2.5 py-1 text-[11.5px] font-medium text-ink-muted">
                <span className="text-ink-subtle">SI Units</span>
                {objective.sniperCard.siUnits}
              </p>
            ) : null}
          </section>

          <section className="rounded-[18px] border border-[#EEDCB4] bg-[#FDF7EA] p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B45309]">
              One mistake to avoid
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-[#7C4A0A]">
              {objective.sniperCard.commonTrap}
            </p>
          </section>

          {objective.sniperCard.commandWordHint ? (
            <p className="px-1 text-[12px] leading-relaxed text-ink-subtle">
              {objective.sniperCard.commandWordHint}
            </p>
          ) : null}
        </div>

        <footer className="border-t border-black/[0.07] px-5 py-4">
          <Link
            href={`/arena/${objective.id}`}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-[13.5px] font-medium text-white transition hover:bg-black"
          >
            Try a question
            <span aria-hidden="true">→</span>
          </Link>
        </footer>
      </div>
    </div>
  );
}
