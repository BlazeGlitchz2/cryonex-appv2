"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  CheckSquare,
  ChevronRight,
  Clock,
  Eye,
  FlipHorizontal2,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Square,
  XCircle,
} from "lucide-react";
import { MathText } from "@/components/math/MathText";
import LessonDiagram from "@/components/study/LessonDiagram";
import {
  getBookWalkthrough,
} from "@/lib/data/g9-british-sem1/book-walkthroughs";
import {
  getLessonEnhancement,
  type QuickCheckQuestion,
} from "@/lib/data/g9-british-sem1/lesson-enhancements";
import type { StudyObjective } from "@/lib/types/cryonex";
import { cn } from "@/lib/utils";

type LessonStage = "learn" | "example" | "traps" | "check";

const STAGES: Array<{ id: LessonStage; step: string; label: string }> = [
  { id: "learn", step: "1", label: "Learn" },
  { id: "example", step: "2", label: "Worked Example" },
  { id: "traps", step: "3", label: "Exam Traps" },
  { id: "check", step: "4", label: "Quick Check" },
];

export interface InteractiveLessonViewProps {
  objective: StudyObjective;
  completedExercises?: Record<string, boolean>;
  onToggleExercise?: (key: string) => void;
  isRead?: boolean;
  onToggleRead?: (objectiveId: string) => void;
  compact?: boolean;
}

function QuickCheckCard({
  index,
  question,
  selected,
  contentDir,
  rtl,
  onSelect,
  onReset,
}: {
  index: number;
  question: QuickCheckQuestion;
  selected: number | null;
  contentDir: "rtl" | "ltr";
  rtl: boolean;
  onSelect: (optIndex: number) => void;
  onReset: () => void;
}) {
  const answeredCorrectly = selected !== null && selected === question.correctIndex;

  return (
    <div className="rounded-[20px] border border-black/[0.08] bg-surface-subtle p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold text-ink-muted">
          Check Q{index}
        </span>
        {selected !== null ? (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-surface px-2.5 py-0.5 text-[11px] font-medium text-ink-muted hover:text-ink"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Try again
          </button>
        ) : null}
      </div>

      <div dir={contentDir} className="mt-2 text-sm font-medium leading-relaxed text-ink">
        <MathText text={question.prompt} />
      </div>

      <div dir={contentDir} className="mt-3 grid gap-2 sm:grid-cols-2">
        {question.options.map((opt, idx) => {
          const picked = selected === idx;
          const isCorrect = idx === question.correctIndex;
          const reveal = selected !== null;

          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelect(idx)}
              className={cn(
                "flex items-start gap-2.5 rounded-[14px] border px-3.5 py-2.5 text-xs leading-snug transition sm:text-[13px]",
                rtl ? "text-right" : "text-left",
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

      {selected !== null ? (
        <div
          dir={contentDir}
          className={cn(
            "mt-3 rounded-[14px] px-3.5 py-2.5 text-xs leading-relaxed",
            answeredCorrectly
              ? "bg-status-pass-bg/85 text-status-pass"
              : "bg-status-warn-bg/90 text-ink",
          )}
        >
          <strong className="font-semibold">
            {answeredCorrectly ? "Spot on — " : "Review why: "}
          </strong>
          <MathText text={question.explanation} />
        </div>
      ) : null}
    </div>
  );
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
  const walkthrough = getBookWalkthrough(objective.id);
  const contentDir = objective.rtl ? "rtl" : "ltr";

  const [guidedMode, setGuidedMode] = useState(!compact);
  const [stage, setStage] = useState<LessonStage>("learn");
  const totalSteps = exp?.workedExample.steps.length ?? 0;
  const [revealedSteps, setRevealedSteps] = useState<number>(compact ? totalSteps : 1);
  const [flippedTerms, setFlippedTerms] = useState<Record<number, boolean>>({});
  const buildAllOpenMap = (count: number) => {
    const next: Record<number, boolean> = {};
    for (let i = 0; i < count; i += 1) next[i] = true;
    return next;
  };
  const [openSections, setOpenSections] = useState<Record<number, boolean>>(() =>
    buildAllOpenMap(walkthrough?.sections.length ?? 0),
  );
  const [showBeginnerGuide, setShowBeginnerGuide] = useState(true);
  const [checkOne, setCheckOne] = useState<number | null>(null);
  const [checkTwo, setCheckTwo] = useState<number | null>(null);

  useEffect(() => {
    const stepsLen = objective.explanation?.workedExample.steps.length ?? 0;
    const sectionsLen = getBookWalkthrough(objective.id)?.sections.length ?? 0;
    setStage("learn");
    setRevealedSteps(compact ? stepsLen : Math.min(1, stepsLen));
    setFlippedTerms({});
    setOpenSections(buildAllOpenMap(sectionsLen));
    setShowBeginnerGuide(true);
    setCheckOne(null);
    setCheckTwo(null);
  }, [objective.id, objective.explanation?.workedExample.steps.length, compact]);

  const showLearn = !guidedMode || stage === "learn";
  const showExample = !guidedMode || stage === "example";
  const showTraps = !guidedMode || stage === "traps";
  const showCheck = !guidedMode || stage === "check";

  const checkScore =
    (checkOne !== null && enhancement && checkOne === enhancement.quickCheck.correctIndex ? 1 : 0) +
    (checkTwo !== null && enhancement && checkTwo === enhancement.secondCheck.correctIndex ? 1 : 0);
  const flippedCount = Object.values(flippedTerms).filter(Boolean).length;
  const totalTerms = enhancement?.keyTerms.length ?? 0;

  // Compute lesson understanding progress bar (%)
  const stageIndex = STAGES.findIndex((s) => s.id === stage);
  const masteryProgressPct = Math.min(
    100,
    Math.round(
      ((stageIndex + 1) / STAGES.length) * 40 +
        (totalTerms > 0 ? (flippedCount / totalTerms) * 20 : 20) +
        (totalSteps > 0 ? (revealedSteps / totalSteps) * 20 : 20) +
        (checkScore / 2) * 20,
    ),
  );

  return (
    <div dir="ltr" className={cn("space-y-6", !compact && "max-w-[74ch]")}>
      {/* Guided Stage Switcher + Mastery Progress Strip */}
      {!compact ? (
        <div className="space-y-3 border-b border-black/[0.07] pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {guidedMode ? (
              <div
                role="tablist"
                aria-label="Lesson stages"
                className="flex flex-wrap items-center gap-1 rounded-xl border border-black/[0.08] bg-surface-subtle p-1"
              >
                {STAGES.map((s) => {
                  const active = stage === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setStage(s.id)}
                      className={cn(
                        "relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                        active ? "text-surface" : "text-ink-muted hover:text-ink",
                      )}
                    >
                      {active ? (
                        <motion.span
                          layoutId="lesson-stage-pill"
                          className="absolute inset-0 rounded-lg bg-ink"
                          transition={{ duration: 0.16, ease: "easeOut" }}
                        />
                      ) : null}
                      <span className="relative z-10 font-mono text-[11px] opacity-75">
                        {s.step}.
                      </span>
                      <span className="relative z-10">{s.label}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="text-xs font-medium text-ink-muted">
                Full lesson page
              </span>
            )}

            <button
              type="button"
              onClick={() => setGuidedMode((prev) => !prev)}
              className="rounded-lg border border-black/[0.08] bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-black/20 hover:text-ink"
            >
              {guidedMode ? "Show all on one page" : "Guided 4-step view"}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-black/[0.06]">
              <motion.div
                className="h-full rounded-full bg-ink"
                initial={false}
                animate={{ width: `${masteryProgressPct}%` }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              />
            </div>
            <span className="font-mono text-[11px] text-ink-muted tabular-nums">
              {masteryProgressPct}% complete
            </span>
          </div>
        </div>
      ) : null}

      <AnimatePresence mode="wait">
        <motion.div
          key={guidedMode ? `${objective.id}-${stage}` : `${objective.id}-full`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className="space-y-6"
        >
          {/* STAGE 1: LEARN */}
          {showLearn ? (
            <div className="space-y-6">
              {/* Official Study List Scope Strip — quiet editorial metadata */}
              {enhancement ? (
                <div className="space-y-1.5 border-b border-black/[0.07] pb-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-medium text-ink">
                      <BookOpen className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                      <span>{enhancement.studyListRef}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted tabular-nums">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      ~{enhancement.readingMinutes} min
                    </span>
                  </div>
                  <p dir={contentDir} className="leading-relaxed text-ink-muted">
                    {enhancement.subTopics.join(" · ")}
                  </p>
                </div>
              ) : null}

              {/* Ground-Up Beginner Guide OR Short Plain-English Intuition */}
              {walkthrough?.zeroToMastery ? (
                <section className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-medium text-ink">
                        Start from scratch
                      </h3>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        Every concept, symbol, unit, and solving step from zero
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowBeginnerGuide((prev) => !prev)}
                      aria-expanded={showBeginnerGuide}
                      className="rounded-lg border border-black/[0.08] bg-surface-subtle px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-black/20 hover:text-ink"
                    >
                      {showBeginnerGuide ? "Hide" : "Show"}
                    </button>
                  </div>

                  {showBeginnerGuide ? (
                    <div className="space-y-6">
                      {/* Big Picture */}
                      <div className="border-l-2 border-ink/80 pl-4">
                        <p className="text-xs font-medium text-ink">The big picture</p>
                        <div
                          dir={contentDir}
                          className="mt-1 text-sm leading-relaxed text-ink-muted"
                        >
                          <MathText text={walkthrough.zeroToMastery.bigPicture} />
                        </div>
                      </div>

                      {/* Progressive Zero-to-Mastery Steps — hairline dividers, no card-in-card clutter */}
                      <ol className="divide-y divide-black/[0.07] border-y border-black/[0.07]">
                        {walkthrough.zeroToMastery.stepByStep.map((item, idx) => (
                          <li key={item.stepTitle} className="py-4">
                            <div className="flex items-start gap-3">
                              <span className="mt-0.5 w-7 shrink-0 font-mono text-xs font-medium text-ink-subtle tabular-nums">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <div className="min-w-0 flex-1 space-y-1.5">
                                <p className="text-sm font-medium text-ink">
                                  {item.stepTitle.replace(/^\d+\.\s*/, "")}
                                </p>
                                <div
                                  dir={contentDir}
                                  className="text-sm leading-relaxed text-ink-muted"
                                >
                                  <MathText text={item.plainExplain} />
                                </div>
                                {item.checkYourself ? (
                                  <div
                                    dir={contentDir}
                                    className="mt-2 border-l-2 border-physics-accent/60 pl-3 text-xs leading-relaxed text-ink-muted"
                                  >
                                    <strong className="font-medium text-ink">
                                      Pause and picture:{" "}
                                    </strong>
                                    <MathText text={item.checkYourself} />
                                  </div>
                                ) : null}
                              </div>
                            </div>
                          </li>
                        ))}
                      </ol>

                      {/* Every Symbol & Formula Decoded — clean hairline table */}
                      {walkthrough.zeroToMastery.formulaDecoder &&
                      walkthrough.zeroToMastery.formulaDecoder.length > 0 ? (
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium text-ink">
                            Every symbol decoded
                          </h4>
                          <div className="overflow-hidden rounded-xl border border-black/[0.08] divide-y divide-black/[0.07]">
                            {walkthrough.zeroToMastery.formulaDecoder.map((sym) => (
                              <div
                                key={sym.symbol}
                                className="grid gap-1.5 px-3.5 py-2.5 text-xs sm:grid-cols-12 sm:items-center sm:gap-3"
                              >
                                <span className="text-sm font-medium text-ink sm:col-span-2">
                                  <MathText text={sym.symbol} />
                                </span>
                                <span className="font-medium text-ink sm:col-span-3">
                                  <MathText text={sym.standsFor} />
                                </span>
                                <span className="font-mono text-[11px] text-ink-muted tabular-nums sm:col-span-3">
                                  <MathText text={sym.unit} />
                                </span>
                                <span className="leading-relaxed text-ink-muted sm:col-span-4">
                                  <MathText text={sym.plainMeaning} />
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : null}

                      {/* 4-Step Exam Recipe */}
                      <div className="space-y-2.5 border-b border-black/[0.07] pb-5">
                        <h4 className="text-sm font-medium text-ink">
                          Solve any exam question on this topic
                        </h4>
                        <ol className="space-y-2">
                          {walkthrough.zeroToMastery.howToSolveSteps.map((solveStep, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted"
                            >
                              <span className="mt-0.5 w-6 shrink-0 font-mono text-xs text-ink-subtle tabular-nums">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              <span className="min-w-0 flex-1">
                                <MathText text={solveStep} />
                              </span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  ) : null}
                </section>
              ) : enhancement ? (
                <section className="border-l-2 border-ink/80 pl-4">
                  <p className="text-xs font-medium text-ink">Think of it this way</p>
                  <div
                    dir={contentDir}
                    className="mt-1 text-sm leading-relaxed text-ink-muted"
                  >
                    <MathText text={enhancement.intuition} />
                  </div>
                </section>
              ) : null}

              {/* Animated Visual Diagram Centerpiece */}
              <LessonDiagram objectiveId={objective.id} />

              {/* Actual Textbook Section-by-Section Walkthrough — single clean hairline accordion */}
              {walkthrough ? (
                <section className="space-y-3 border-t border-black/[0.07] pt-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-base font-medium text-ink">
                        From the actual textbook
                      </h3>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {walkthrough.bookTitle} · {walkthrough.chapterLabel}
                      </p>
                    </div>
                    {walkthrough.sections.length > 1 ? (
                      <button
                        type="button"
                        onClick={() => {
                          const allOpen = walkthrough.sections.every((_, i) => openSections[i]);
                          const next: Record<number, boolean> = {};
                          walkthrough.sections.forEach((_, i) => {
                            next[i] = !allOpen;
                          });
                          setOpenSections(next);
                        }}
                        className="shrink-0 rounded-lg border border-black/[0.08] bg-surface-subtle px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-black/20 hover:text-ink"
                      >
                        {walkthrough.sections.every((_, i) => openSections[i])
                          ? "Collapse all"
                          : "Expand all"}
                      </button>
                    ) : null}
                  </div>

                  <div className="overflow-hidden rounded-xl border border-black/[0.08] divide-y divide-black/[0.07] bg-surface">
                    {walkthrough.sections.map((sec, idx) => {
                      const isOpen = Boolean(openSections[idx]);
                      return (
                        <div key={sec.section}>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() =>
                              setOpenSections((prev) => ({ ...prev, [idx]: !prev[idx] }))
                            }
                            className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-subtle/60"
                          >
                            <div
                              dir={contentDir}
                              className="flex min-w-0 flex-1 flex-wrap items-center gap-2"
                            >
                              <span className="w-6 shrink-0 font-mono text-xs font-medium text-ink-subtle tabular-nums">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className="text-sm font-medium text-ink">
                                {sec.section}
                              </span>
                              {sec.pages ? (
                                <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                                  · {sec.pages}
                                </span>
                              ) : null}
                            </div>
                            <ChevronRight
                              className={cn(
                                "h-4 w-4 shrink-0 text-ink-subtle transition-transform",
                                isOpen && "rotate-90 text-ink",
                              )}
                              aria-hidden="true"
                            />
                          </button>

                          {isOpen ? (
                            <div
                              dir={contentDir}
                              className="space-y-3 border-t border-black/[0.06] bg-surface-subtle/40 px-4 py-4 text-sm leading-relaxed text-ink"
                            >
                              <div className="leading-relaxed text-ink-muted">
                                <MathText text={sec.summary} />
                              </div>

                              {sec.keyIdeas.length > 0 ? (
                                <ul className="space-y-1.5 border-t border-black/[0.06] pt-3">
                                  {sec.keyIdeas.map((idea, ideaIdx) => (
                                    <li
                                      key={ideaIdx}
                                      className="flex items-start gap-2.5 text-xs leading-relaxed text-ink sm:text-[13px]"
                                    >
                                      <span
                                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-subtle"
                                        aria-hidden="true"
                                      />
                                      <span className="min-w-0 flex-1">
                                        <MathText text={idea} />
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              ) : null}

                              {sec.miniExample ? (
                                <div className="space-y-1.5 rounded-lg border border-black/[0.07] bg-surface p-3 text-xs leading-relaxed">
                                  <p className="font-medium text-ink">
                                    {objective.rtl ? "مثال كتابي محلول" : "Textbook example"}
                                  </p>
                                  <div className="text-ink-muted">
                                    <MathText text={sec.miniExample.question} />
                                  </div>
                                  <div className="border-t border-black/[0.06] pt-2 text-ink">
                                    <strong className="font-medium">
                                      {objective.rtl ? "الحل: " : "Worked solution: "}
                                    </strong>
                                    <MathText text={sec.miniExample.solution} />
                                  </div>
                                </div>
                              ) : null}

                              {sec.commonMistake ? (
                                <p className="border-l-2 border-status-warn pl-3 text-xs leading-relaxed text-ink-muted">
                                  <strong className="font-medium text-ink">
                                    {objective.rtl ? "انتبه: " : "Watch out: "}
                                  </strong>
                                  <MathText text={sec.commonMistake} />
                                </p>
                              ) : null}
                            </div>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>

                  {walkthrough.examinerNote ? (
                    <p
                      dir={contentDir}
                      className="border-l-2 border-ink/40 pl-3 text-xs leading-relaxed text-ink-muted"
                    >
                      <strong className="font-medium text-ink">Book checkpoint: </strong>
                      <MathText text={walkthrough.examinerNote} />
                    </p>
                  ) : null}
                </section>
              ) : null}

              {/* Core Explanation & Rules */}
              {exp ? (
                <section className="space-y-4">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-ink">
                      Concept breakdown
                    </h3>
                    <div
                      dir={contentDir}
                      className="mt-2 text-sm leading-relaxed text-ink sm:text-[15.5px]"
                    >
                      <MathText text={exp.overview} />
                    </div>
                  </div>

                  <div className="border-t border-black/[0.07] pt-4">
                    <h4 className="text-sm font-semibold text-ink">
                      Key rules examiners look for
                    </h4>
                    <ol dir={contentDir} className="mt-3 space-y-3">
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
                <section
                  dir={contentDir}
                  className="border-t border-black/[0.07] pt-4 text-sm text-ink"
                >
                  <MathText text={objective.sniperCard.formulaOrDefinition} />
                </section>
              )}

              {/* Interactive Flip-to-Test Key Terms */}
              {enhancement && enhancement.keyTerms.length > 0 ? (
                <section className="border-t border-black/[0.07] pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-semibold text-ink">
                        Tap to test key definitions &amp; formulas
                      </h4>
                      <p className="text-xs text-ink-muted">
                        Recall the rule mentally first, then flip to check yourself.
                      </p>
                    </div>
                    <span className="rounded-full border border-black/[0.08] bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                      Flipped {flippedCount}/{totalTerms}
                    </span>
                  </div>

                  <div dir={contentDir} className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {enhancement.keyTerms.map((item, idx) => {
                      const flipped = Boolean(flippedTerms[idx]);
                      return (
                        <button
                          key={item.term}
                          type="button"
                          onClick={() =>
                            setFlippedTerms((prev) => ({ ...prev, [idx]: !prev[idx] }))
                          }
                          className={cn(
                            "flex min-h-[88px] flex-col justify-between rounded-[16px] border p-3.5 text-sm transition",
                            objective.rtl ? "text-right" : "text-left",
                            flipped
                              ? "border-ink bg-ink text-surface"
                              : "border-black/[0.08] bg-surface-subtle text-ink hover:border-ink/40 hover:bg-surface",
                          )}
                        >
                          <div className="flex w-full items-center justify-between gap-2">
                            <span className="text-xs font-semibold">
                              <MathText text={item.term} />
                            </span>
                            <FlipHorizontal2
                              className={cn(
                                "h-3.5 w-3.5 shrink-0",
                                flipped ? "text-surface/75" : "text-ink-subtle",
                              )}
                              aria-hidden="true"
                            />
                          </div>
                          <p
                            className={cn(
                              "mt-2 text-xs leading-relaxed",
                              flipped ? "text-surface/90" : "text-ink-subtle",
                            )}
                          >
                            {flipped ? (
                              <MathText text={item.definition} />
                            ) : (
                              "Recall first, then tap to reveal definition"
                            )}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ) : null}

              {guidedMode ? (
                <div className="flex justify-end border-t border-black/[0.07] pt-4">
                  <button
                    type="button"
                    onClick={() => setStage("example")}
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-xs font-semibold text-surface transition hover:bg-ink/90"
                  >
                    Next: Worked Example
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* STAGE 2: WORKED EXAMPLE */}
          {showExample && exp ? (
            <section className="space-y-4">
              <div className="rounded-[20px] border border-physics-border bg-physics-bg/40 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-ink">
                      Step-by-step worked example
                    </h3>
                    <span className="rounded-full bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink">
                      {revealedSteps} / {totalSteps} steps
                    </span>
                  </div>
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

                {totalSteps > 0 ? (
                  <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-black/[0.08]">
                    <div
                      className="h-full rounded-full bg-ink transition-[width] duration-200 ease-out"
                      style={{ width: `${Math.round((revealedSteps / totalSteps) * 100)}%` }}
                    />
                  </div>
                ) : null}

                <div
                  dir={contentDir}
                  className="mt-3.5 text-sm font-medium leading-relaxed text-ink sm:text-[15px]"
                >
                  <MathText text={exp.workedExample.problem} />
                </div>

                <ol dir={contentDir} className="mt-4 space-y-2">
                  {exp.workedExample.steps.slice(0, revealedSteps).map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-[14px] bg-surface/90 px-3.5 py-2.5 text-sm leading-relaxed text-ink"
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
                    className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-xs font-medium text-surface transition hover:bg-ink/90"
                  >
                    Reveal step {revealedSteps + 1} of {totalSteps}
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <div className="mt-4 flex items-center justify-between gap-2 rounded-[14px] border border-status-pass/25 bg-status-pass-bg/80 px-4 py-2.5 text-sm font-semibold text-ink">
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
              </div>

              {guidedMode ? (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStage("traps")}
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-xs font-semibold text-surface transition hover:bg-ink/90"
                  >
                    Next: Exam Traps
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </section>
          ) : null}

          {/* STAGE 3: EXAM TRAPS & MARK-SCHEME CONTRAST */}
          {showTraps ? (
            <section className="space-y-5">
              <div className="rounded-[18px] border border-black/[0.08] bg-surface-subtle p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-ink">
                    Exact examiner rule &amp; SI units
                  </span>
                  <span className="rounded-full border border-black/[0.08] bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                    {objective.sniperCard.siUnits}
                  </span>
                </div>
                <div dir={contentDir} className="mt-2 text-sm font-medium text-ink">
                  <MathText text={objective.sniperCard.formulaOrDefinition} />
                </div>
              </div>

              {enhancement && enhancement.doVsDont.length > 0 ? (
                <div className="space-y-3">
                  <div>
                    <h3 className="text-sm font-semibold text-ink">
                      How marks are won vs lost
                    </h3>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      Compare weak wording against exact Cambridge mark-scheme criteria.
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
                            <p
                              dir={contentDir}
                              className="mt-1 text-xs leading-relaxed text-ink sm:text-[13px]"
                            >
                              <MathText text={row.dont} />
                            </p>
                          </div>
                          <div className="bg-status-pass-bg/45 p-3.5">
                            <p className="flex items-center gap-1.5 text-xs font-semibold text-status-pass">
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              Write this instead
                            </p>
                            <p
                              dir={contentDir}
                              className="mt-1 text-xs leading-relaxed text-ink sm:text-[13px]"
                            >
                              <MathText text={row.doInstead} />
                            </p>
                          </div>
                        </div>
                        <p
                          dir={contentDir}
                          className="border-t border-black/[0.06] bg-surface-subtle px-3.5 py-2 text-[11.5px] text-ink-muted"
                        >
                          <MathText text={row.why} />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="grid gap-3 sm:grid-cols-2">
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
              </div>

              {enhancement ? (
                <div className="rounded-[18px] border border-black/[0.07] bg-surface-subtle px-4 py-3 text-xs leading-relaxed text-ink-muted">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Al-Hussan Exam Tip:
                  </span>{" "}
                  <span dir={contentDir}>
                    <MathText text={enhancement.examTip} />
                  </span>
                </div>
              ) : null}

              {guidedMode ? (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStage("check")}
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-xs font-semibold text-surface transition hover:bg-ink/90"
                  >
                    Next: 2-Question Quick Check
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </section>
          ) : null}

          {/* STAGE 4: 2-QUESTION QUICK CHECK & EXERCISES */}
          {showCheck ? (
            <section className="space-y-5">
              {enhancement ? (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-ink">
                        2-question comprehension check
                      </h3>
                      <p className="text-xs text-ink-muted">
                        Verify both checks before starting the Cold-Attempt Recall Arena.
                      </p>
                    </div>
                    <span
                      className={cn(
                        "rounded-full border px-3 py-1 font-mono text-xs font-semibold",
                        checkScore === 2
                          ? "border-status-pass/30 bg-status-pass-bg text-status-pass"
                          : "border-black/[0.08] bg-surface-subtle text-ink",
                      )}
                    >
                      Score: {checkScore} / 2
                    </span>
                  </div>

                  <QuickCheckCard
                    index={1}
                    question={enhancement.quickCheck}
                    selected={checkOne}
                    contentDir={contentDir}
                    rtl={Boolean(objective.rtl)}
                    onSelect={setCheckOne}
                    onReset={() => setCheckOne(null)}
                  />

                  <QuickCheckCard
                    index={2}
                    question={enhancement.secondCheck}
                    selected={checkTwo}
                    contentDir={contentDir}
                    rtl={Boolean(objective.rtl)}
                    onSelect={setCheckTwo}
                    onReset={() => setCheckTwo(null)}
                  />
                </div>
              ) : null}

              {objective.exercises && objective.exercises.length > 0 ? (
                <div className="border-t border-black/[0.07] pt-5">
                  <p className="text-sm font-semibold text-ink">
                    Synced textbook exercises
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Check off each exercise once completed from your textbook.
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
                </div>
              ) : null}

              {onToggleRead ? (
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.07] pt-4">
                  <p className="text-xs text-ink-muted">
                    Finished reading this lesson and checking both questions?
                  </p>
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
                </div>
              ) : null}
            </section>
          ) : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
