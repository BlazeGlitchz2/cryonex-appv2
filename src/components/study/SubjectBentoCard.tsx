"use client";

import { cn } from "@/lib/utils";
import type { SubjectMeta } from "@/lib/types/cryonex";

export interface SubjectBentoCardProps {
  /** Syllabus subject this card belongs to. Drives gradient, border and accent. */
  subject: SubjectMeta;
  /** Synced unit / exam portion title, e.g. "Forces & Motion". */
  unitName: string;
  /** Total atomic objectives in this unit. */
  objectivesTotal: number;
  /** Objectives already at `exam_ready`. */
  objectivesMastered: number;
  /** Days until the synced exam window. Omit when no window is synced. */
  daysLeft?: number;
  ctaLabel?: string;
  /** Opens the unit's objective list or the Recall Arena. */
  onDrill: () => void;
  className?: string;
}

function resolveGradient(subject: SubjectMeta): string {
  const gradient = subject.cardGradient || subject.blockHex;
  return gradient.includes("gradient(")
    ? gradient
    : `linear-gradient(135deg, ${gradient}, ${subject.blockHex || gradient})`;
}

export default function SubjectBentoCard({
  subject,
  unitName,
  objectivesTotal,
  objectivesMastered,
  daysLeft,
  ctaLabel = "Drill Now",
  onDrill,
  className,
}: SubjectBentoCardProps) {
  const total = Math.max(0, objectivesTotal);
  const mastered = Math.min(Math.max(0, objectivesMastered), total);
  const percent = total === 0 ? 0 : Math.round((mastered / total) * 100);
  const daysLeftLabel =
    daysLeft === undefined ? `${total} Objectives` : `${Math.max(0, daysLeft)} Days Left`;

  return (
    <button
      type="button"
      onClick={onDrill}
      aria-label={`Open ${subject.shortName} unit ${unitName}`}
      className={cn(
        "group relative flex min-h-[196px] w-full flex-col justify-between overflow-hidden rounded-[26px] border p-5 text-left transition duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
        className,
      )}
      style={{
        backgroundImage: resolveGradient(subject),
        borderColor: subject.borderHex,
      }}
    >
      <img
        src={subject.asset3d}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 -right-4 w-32 select-none transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.03] sm:w-36"
      />

      <div className="relative z-10 max-w-[72%]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/55">
          {subject.boardCode} · {subject.shortName}
        </p>
        <h3 className="mt-1.5 truncate text-[16px] font-semibold leading-snug tracking-[-0.01em] text-ink">
          {unitName}
        </h3>
      </div>

      <div className="relative z-10 mt-4 flex items-end gap-3.5">
        <div>
          <p className="text-[26px] font-semibold leading-none tracking-[-0.02em] text-ink">
            {percent}%
          </p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/50">
            Ready
          </p>
        </div>
        <div
          className="mb-1 h-8 w-px"
          style={{ backgroundColor: subject.borderHex }}
        />
        <div>
          <p className="text-[14px] font-semibold leading-tight text-ink">
            {daysLeftLabel}
          </p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/50">
            {daysLeft === undefined ? "In Portion" : "Until Exam"}
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-5 max-w-[78%]">
        <div className="flex items-center justify-between text-[11px] font-medium text-ink/60">
          <span>
            {mastered} / {total} Objectives
          </span>
          <span className="tabular-nums">{percent}%</span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.07]">
          <div
            className="h-full rounded-full transition-[width] duration-300 ease-out"
            style={{ width: `${percent}%`, backgroundColor: subject.accentHex }}
          />
        </div>
      </div>

      <span className="relative z-10 mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[12.5px] font-medium text-white">
        {ctaLabel}
        <span aria-hidden="true">→</span>
      </span>
    </button>
  );
}
