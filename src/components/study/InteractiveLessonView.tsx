"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  CheckSquare,
  ChevronRight,
  Eye,
  FlipHorizontal2,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Square,
  XCircle,
} from "lucide-react";
import { MathText } from "@/components/math/MathText";
import { chapterVisuals, type SceneId } from "@/lib/data/g9-british-sem1/physics-scenes";
import { PhysicsMotion, VisualNote } from "./PhysicsMotion";
import { PHYSICS_PATHS } from "@/lib/data/g9-british-sem1/physics-path";
import { PhysicsChapter } from "./PhysicsChapter";
import { PhysicsWalk, PhysicsReference } from "./PhysicsWalk";
import { BiologyChapter } from "./BiologyChapter";
import { BIOLOGY_COURSEBOOK_GUIDES } from "@/lib/data/g9-british-sem1/biology-coursebook-guide";
import { ChemistryChapter } from "./ChemistryChapter";
import { CHEMISTRY_COURSEBOOK_GUIDES } from "@/lib/data/g9-british-sem1/chemistry-coursebook-guide";
import { MathChapter } from "./MathChapter";
import { MATH_COURSEBOOK_GUIDES } from "@/lib/data/g9-british-sem1/math-coursebook-guide";
import GuidedLessonView from "./GuidedLessonView";
import { CHALLENGE_CHECKS } from "@/lib/data/g9-british-sem1/challenge-checks";
import { GUIDED_LESSONS } from "@/lib/data/g9-british-sem1/guided-lessons";
import { FirstLook } from "./FirstLook";
import FocusLesson from "./FocusLesson";
import { FOCUS_LESSONS } from "@/lib/data/g9-british-sem1/focus-lessons";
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
import { LessonAudio } from "./StudyAudio";
import { getNarrationText, type NarrationSection } from "@/lib/study-narration";
import { useStudyPreferences } from "@/components/ui/AppearanceSettings";

type LessonStage = "learn" | "notes" | "example" | "traps" | "check";

const PHYSICS_STAGES = { learn: "Chapter", notes: "Ideas", example: "Example", traps: "Pitfalls", check: "Check" };

const STAGES: Array<{ id: LessonStage; label: string }> = [
  { id: "learn", label: "Guide" },
  { id: "notes", label: "Notes" },
  { id: "example", label: "Example" },
  { id: "traps", label: "Pitfalls" },
  { id: "check", label: "Check" },
];

export interface InteractiveLessonViewProps {
  objective: StudyObjective;
  completedExercises?: Record<string, boolean>;
  onToggleExercise?: (key: string) => void;
  isRead?: boolean;
  onToggleRead?: (objectiveId: string) => void;
  compact?: boolean;
  onWorksheet?: () => void;
}

function QuickCheckCard({
  index,
  question,
  visual,
  selected,
  contentDir,
  rtl,
  onSelect,
  onReset,
  hintBeforeAnswer,
}: {
  index: number;
  question: QuickCheckQuestion;
  visual?: SceneId;
  selected: number | null;
  contentDir: "rtl" | "ltr";
  rtl: boolean;
  onSelect: (optIndex: number) => void;
  onReset: () => void;
  hintBeforeAnswer: boolean;
}) {
  const [solutionOpen, setSolutionOpen] = useState(false);
  const answeredCorrectly = selected === question.correctIndex;
  const showSolution = !hintBeforeAnswer || answeredCorrectly || solutionOpen;
  const mistake = selected !== null ? question.mistakes?.[selected] : undefined;

  return (
    <div className="rounded-[20px] border border-black/[0.08] bg-surface-subtle p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold text-ink-muted">
          {question.mistakes ? "Challenge" : `Question ${index}`}
        </span>
        {selected !== null ? (
          <button
            type="button"
            onClick={() => { setSolutionOpen(false); onReset(); }}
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

      <div dir={contentDir} className="mt-3 grid gap-2 @lg:grid-cols-2">
        {question.options.map((opt, idx) => {
          const picked = selected === idx;
          const isCorrect = idx === question.correctIndex;
          const reveal = selected !== null;

          return (
            <button
              key={idx}
              type="button"
              aria-pressed={picked}
              aria-disabled={reveal}
              onClick={() => { if (!reveal) onSelect(idx); }}
              className={cn(
                "flex items-start gap-2.5 rounded-[14px] border px-3.5 py-2.5 text-sm leading-snug transition",
                rtl ? "text-right" : "text-left",
                !reveal &&
                  "border-black/[0.08] bg-surface text-ink hover:border-ink/40",
                reveal && showSolution &&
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
          role="status"
          dir={contentDir}
          className={cn(
            "mt-3 rounded-[14px] px-3.5 py-2.5 text-sm leading-relaxed",
            answeredCorrectly
              ? "bg-status-pass-bg/85 text-status-pass"
              : "bg-status-warn-bg/90 text-ink",
          )}
        >
          <strong className="font-semibold">
            {answeredCorrectly ? "Correct. " : showSolution ? `The answer is ${String.fromCharCode(65 + question.correctIndex)}. ` : "Not quite."}
          </strong>
          {mistake && <p className="my-2">{mistake}</p>}
          {showSolution ? <>
            <MathText text={question.explanation} />
            <VisualNote scene={visual} />
          </> : <>
            {!mistake && <p>Try again before revealing the worked answer.</p>}
            <button type="button" className="cx-action mt-2" onClick={() => setSolutionOpen(true)}>Reveal worked answer</button>
          </>}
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
  onWorksheet,
}: InteractiveLessonViewProps) {
  const guide = GUIDED_LESSONS[objective.id];
  const exp = objective.explanation;
  const physics = PHYSICS_PATHS[objective.id];
  const biology = BIOLOGY_COURSEBOOK_GUIDES[objective.id];
  const chemistry = CHEMISTRY_COURSEBOOK_GUIDES[objective.id];
  const math = MATH_COURSEBOOK_GUIDES[objective.id];
  const cambridgeRich = Boolean(biology || chemistry || math);
  const visuals = chapterVisuals[objective.id];
  const [part, setPart] = useState(0);
  const enhancement = getLessonEnhancement(objective.id);
  const walkthrough = getBookWalkthrough(objective.id);
  const contentDir = objective.rtl ? "rtl" : "ltr";

  const { prefs, change } = useStudyPreferences();
  const guidedMode = prefs.layout === "steps";
  const [starterPart, setStarterPart] = useState(0);
  const [readFrom, setReadFrom] = useState<NarrationSection | null>(null);
  const [skipStarter, setSkipStarter] = useState(false);
  const starterJump = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<LessonStage>("learn");
  const totalSteps = exp?.workedExample.steps.length ?? 0;
  const [revealedSteps, setRevealedSteps] = useState<number>(1);
  const [flippedTerms, setFlippedTerms] = useState<Record<number, boolean>>({});
  const [openSections, setOpenSections] = useState<Record<number, boolean>>(guide ? { 0: true } : {});
  const physicsWalk = useRef<HTMLDivElement>(null);
  const stageBar = useRef<HTMLDivElement>(null);
  const example = useRef<HTMLElement>(null);
  const [showBeginnerGuide, setShowBeginnerGuide] = useState(true);
  const [answers, setAnswers] = useState<Record<number, number | null>>({});
  const [firstAnswers, setFirstAnswers] = useState<Record<number, number>>({});
  const questions = enhancement
    ? [enhancement.quickCheck, enhancement.secondCheck, CHALLENGE_CHECKS[objective.id]].filter(Boolean)
    : [];

  useEffect(() => {
    const stepsLen = objective.explanation?.workedExample.steps.length ?? 0;
    setPart(0);
    setStage("learn");
    setSkipStarter(false);
    setStarterPart(0);
    setReadFrom(null);
    setRevealedSteps(Math.min(1, stepsLen));
    setFlippedTerms({});
    setOpenSections(guide ? { 0: true } : {});
    setShowBeginnerGuide(true);
    setAnswers({});
    setFirstAnswers({});
  }, [objective.id, objective.explanation?.workedExample.steps.length, compact, guide]);

  useEffect(() => {
    if (!guidedMode && walkthrough) {
      setOpenSections(Object.fromEntries(walkthrough.sections.map((_, index) => [index, true])));
    }
  }, [guidedMode, walkthrough]);

  const showLearn = !guidedMode || stage === "learn";
  const hasStarter = !!FOCUS_LESSONS[objective.id];
  const showStarter = hasStarter && guidedMode && stage === "learn" && !skipStarter;
  const showNotes = guide ? !guidedMode || stage === "notes" : showLearn && !showStarter;
  const showExample = !guidedMode || stage === "example";
  const showTraps = !guidedMode || stage === "traps";
  const showCheck = !guidedMode || stage === "check";

  // Read only author-supplied passages. Neither the draft nor a hidden
  // solution is part of the narration contract.
  const introduction: NarrationSection = guide ? "guide" : physics ? "notes" : "idea";
  const available: { id: NarrationSection; title: string }[] = [
    ...(physics || cambridgeRich ? [{ id: "chapter" as const, title: cambridgeRich ? "Chapter overview" : "Illustrated chapter" }] : []),
    { id: introduction, title: guide ? "Guide" : physics ? "Notes" : "Idea" },
    ...(guide ? [{ id: "notes" as const, title: "Notes" }] : []),
    ...(exp ? [{ id: "example" as const, title: "Example" }] : []),
    { id: "traps", title: "Pitfalls" },
    ...(enhancement ? [{ id: "check" as const, title: "First question" }] : []),
  ];
  const section: NarrationSection = !guidedMode ? readFrom ?? (physics || cambridgeRich ? "chapter" : introduction)
    : (physics || cambridgeRich) && showLearn && starterPart === 0 && !skipStarter ? "chapter"
    : showStarter ? (["idea", "prompt", "recall"] as const)[starterPart]
    : stage === "learn" ? introduction : stage;
  const narrationStep = section === "notes" ? part : section === "example" ? revealedSteps : 0;
  const passage = getNarrationText(objective.id, section, narrationStep);
  const language = objective.id.startsWith("urdu-") ? "ur" : objective.rtl ? "ar"
    : objective.subjectCode === "french_0520" && section !== "idea" ? "fr" : "en";

  const checkResults = hasStarter ? firstAnswers : answers;
  const checkScore = questions.filter((question, index) => checkResults[index] === question.correctIndex).length;
  const answered = questions.filter((_, index) => checkResults[index] != null).length;
  const flippedCount = Object.values(flippedTerms).filter(Boolean).length;
  const totalTerms = enhancement?.keyTerms.length ?? 0;

  function goToStage(next: LessonStage) {
    if (!guidedMode && next === "example") {
      example.current?.focus({ preventScroll: true });
      example.current?.scrollIntoView({ block: "start" });
      return;
    }
    setStage(next);
    const button = stageBar.current?.querySelector<HTMLButtonElement>(`button[data-step="${next}"]`);
    button?.focus({ preventScroll: true });
    scrollToLesson();
  }

  function scrollToLesson() {
    const reader = stageBar.current?.parentElement;
    if (reader && reader.getBoundingClientRect().top < 72) {
      reader.scrollIntoView({ block: "start" });
    }
  }

  function toggleMode() {
    change({ layout: guidedMode ? "full" : "steps" });
    scrollToLesson();
  }

  return (
    <div dir="ltr" className={cn("lesson-reader", guide && "guided-reader", physics && "physics-reader", compact && "compact-reader")}>
      <div ref={stageBar} className="step-bar">
        {guidedMode ? (
          <div role="group" aria-label="Lesson steps" className="step-choices">
            {STAGES.filter(s => guide || s.id !== "notes").map((s, index) => (
              <button key={s.id} type="button" data-step={s.id}
                aria-pressed={stage === s.id} onClick={() => goToStage(s.id)}>
                <span>{index + 1}</span>{physics ? PHYSICS_STAGES[s.id] : hasStarter && s.id === "learn" ? "Learn" : !guide && s.id === "learn" ? "Idea" : s.label}
              </button>
            ))}
          </div>
        ) : (
          <label className="reader-from">
            Narrate
            <select aria-label="Narration section" value={section} onChange={e => setReadFrom(e.target.value as NarrationSection)}>
              {available.map(({id, title}) => <option key={id} value={id}>{title}</option>)}
            </select>
          </label>
        )}
        <button type="button" className="read-mode" onClick={toggleMode}>
          {guidedMode ? "Full lesson" : "One step at a time"}
        </button>
      </div>

      <LessonAudio lessonId={objective.id} section={section} text={passage} step={narrationStep} lang={language} />
      {biology && showLearn && (
        <div className="mb-6">
          <BiologyChapter id={objective.id} />
        </div>
      )}
      {chemistry && showLearn && (
        <div className="mb-6">
          <ChemistryChapter id={objective.id} />
        </div>
      )}
      {math && showLearn && (
        <div className="mb-6">
          <MathChapter id={objective.id} />
        </div>
      )}
      {physics && showLearn && (
        <div className="mb-6">
          <PhysicsChapter id={objective.id} onExplore={index => {
            setPart(index);
            if (guidedMode) goToStage("notes");
            requestAnimationFrame(() => {
              physicsWalk.current?.focus({ preventScroll: true });
              physicsWalk.current?.scrollIntoView({ block: "start" });
            });
          }}/>
          <details className="cb-interactive-drawer">
            <summary>Interactive lab · Change one thing &amp; test values</summary>
            <div className="course-activity">
              <h3>Activity · Change one thing</h3>
              <LessonDiagram key={objective.id} objectiveId={objective.id} />
            </div>
          </details>
          {guidedMode && <div className="walk-footer">
            {onWorksheet && <button type="button" onClick={onWorksheet}>Chapter practice</button>}
            <button type="button" className="cx-action" onClick={() => goToStage("notes")}>
              Explore {physics.parts.length} ideas <ChevronRight size={17} aria-hidden />
            </button>
          </div>}
        </div>
      )}
      {hasStarter && (
        <div hidden={!showStarter}>
          <FocusLesson key={objective.id} id={objective.id} part={starterPart} setPart={setStarterPart}
            fullGuide={physics ? "See the worked example" : guide ? "Open full guide" : "Open chapter notes"}
            openGuide={() => { setSkipStarter(true); requestAnimationFrame(() => starterJump.current?.focus()); }}
            openCheck={() => goToStage("check")} />
        </div>
      )}
      {hasStarter && guidedMode && showLearn && skipStarter && (
        <div ref={starterJump} tabIndex={-1} className="lesson-focus-return">
          <button type="button" data-focus-link onClick={() => {
            setSkipStarter(false);
            stageBar.current?.querySelector<HTMLButtonElement>('[data-step="learn"]')?.focus({ preventScroll: true });
          }}><ArrowRight size={16} aria-hidden="true" />Return to quick start</button>
        </div>
      )}

      {guide && !cambridgeRich && (
        <div hidden={!showLearn || showStarter} className="mb-6">
          <GuidedLessonView key={objective.id} objective={objective} guide={guide}
            onNotes={guidedMode ? () => goToStage("notes") : undefined} />
        </div>
      )}

      <div className="space-y-6">
          {/* STAGE 1: LEARN */}
          {showNotes ? (
            <div className="space-y-6">
              {physics ? (
                <div ref={physicsWalk} tabIndex={-1} className="course-walk">
                  <PhysicsWalk key={objective.id + part} path={physics} visuals={visuals} index={part} onMove={setPart}
                    onComplete={() => goToStage("example")} />
                </div>
              ) : guide ? null : <FirstLook key={objective.id} id={objective.id} rtl={Boolean(objective.rtl)} />}

              <div className="lesson-extras">
                {physics && <PhysicsReference path={physics} visuals={visuals} />}
                {physics && !guide && (
                  <details open={!guidedMode}>
                    <summary>Write an answer in your own words</summary>
                    <div className="pb-5">
                      <FirstLook id={objective.id} rtl={false} />
                      <VisualNote scene={objective.id === "phys-ch8-workpower" ? "stairs" : visuals.ideas[0]} />
                    </div>
                  </details>
                )}
                {cambridgeRich && guide && (
                  <details>
                    <summary>Quick guided problem walkthrough</summary>
                    <div className="py-4">
                      <GuidedLessonView key={objective.id} objective={objective} guide={guide}
                        onNotes={guidedMode ? () => goToStage("notes") : undefined} />
                    </div>
                  </details>
                )}
                {!guide && <details open={!guidedMode}>
                  <summary>Explore the diagram</summary>
                  <LessonDiagram objectiveId={objective.id} />
                </details>}
                <details open={Boolean(guide && !physics && !cambridgeRich) || (!guidedMode && !cambridgeRich)}>
                  <summary>Read the full explanation</summary>
                  <div className="space-y-5 py-4">
                    {enhancement && (
                      <div className="space-y-2 text-sm text-ink-muted">
                        <p>{enhancement.studyListRef} · About {enhancement.readingMinutes} min</p>
                        <p dir={contentDir}>{enhancement.subTopics.join(" · ")}</p>
                      </div>
                    )}

              {/* Ground-Up Beginner Guide OR Short Plain-English Intuition */}
              {walkthrough?.zeroToMastery ? (
                <section className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-medium text-ink">
                        Step by step
                      </h3>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        Read the steps, check units, then try the method.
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
                                <VisualNote scene={visuals?.guide[idx]} />
                                {item.checkYourself ? (
                                  <div
                                    dir={contentDir}
                                    className="mt-2 border-l-2 border-physics-accent/60 pl-3 text-xs leading-relaxed text-ink-muted"
                                  >
                                    <strong className="font-medium text-ink">
                                      Quick check{" "}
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
                          How to approach a question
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


              {/* Actual Textbook Section-by-Section Walkthrough — single clean hairline accordion */}
              {walkthrough ? (
                <section className="space-y-3 border-t border-black/[0.07] pt-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-base font-medium text-ink">
                        Chapter notes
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

                              <VisualNote scene={visuals?.sections[idx]} />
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
                                <div className="space-y-1.5 rounded-lg border border-black/[0.07] bg-surface p-3 text-sm leading-relaxed">
                                  <p className="font-medium text-ink">
                                    {objective.rtl ? "مثال كتابي محلول" : "Worked example"}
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
                      Key ideas to remember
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

                  </div>
                </details>
                {totalTerms > 0 && <details open={!guidedMode}>
                  <summary>Practise {totalTerms} key terms</summary>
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

                  <div dir={contentDir} className="mt-3 grid gap-2.5 @lg:grid-cols-2">
                    {enhancement.keyTerms.map((item, idx) => {
                      const flipped = Boolean(flippedTerms[idx]);
                      return (
                        <button
                          key={item.term}
                          aria-pressed={flipped}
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

                </details>}
              </div>

              {guidedMode && !physics ? (
                <div className="flex justify-end border-t border-black/[0.07] pt-4">
                  <button
                    type="button"
                    onClick={() => goToStage("example")}
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-xs font-semibold text-surface transition hover:bg-ink/90"
                  >
                    See the worked example
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* STAGE 2: WORKED EXAMPLE */}
          {showExample && exp ? (
            <section ref={example} tabIndex={-1} className="scroll-mt-44 space-y-4">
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
                {visuals && <PhysicsMotion scene={visuals.worked} step={revealedSteps} total={totalSteps} />}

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
                    onClick={() => goToStage("traps")}
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-xs font-semibold text-surface transition hover:bg-ink/90"
                  >
                    See common mistakes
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
                    Rule to remember
                  </span>
                  <span className="rounded-full border border-black/[0.08] bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                    {objective.sniperCard.siUnits}
                  </span>
                </div>
                <div dir={contentDir} className="mt-2 text-sm font-medium text-ink">
                  <MathText text={objective.sniperCard.formulaOrDefinition} />
                </div>
                <VisualNote scene={visuals?.worked} />
              </div>

              {enhancement && enhancement.doVsDont.length > 0 ? (
                <div className="space-y-3">
                  <div>
                    <h3 className="text-sm font-semibold text-ink">
                      How marks are won vs lost
                    </h3>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      Compare the two answers and explain why the second is stronger.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {enhancement.doVsDont.map((row, idx) => (
                      <div
                        key={idx}
                        className="overflow-hidden rounded-[18px] border border-black/[0.07] bg-surface"
                      >
                        <div className="grid @lg:grid-cols-2">
                          <div className="border-b border-black/[0.06] bg-status-fail-bg/45 p-3.5 @lg:border-b-0 @lg:border-r">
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
                    Study tip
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
                    onClick={() => goToStage("check")}
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-xs font-semibold text-surface transition hover:bg-ink/90"
                  >
                    Test yourself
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
                        Try it from memory
                      </h3>
                      <p className="text-xs text-ink-muted">
                        {hasStarter ? "Retry with feedback. Only first attempts count in this score." : "Choose an answer for feedback. Retry any question."}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "rounded-full border px-3 py-1 font-mono text-xs font-semibold",
                        checkScore === questions.length
                          ? "border-status-pass/30 bg-status-pass-bg text-status-pass"
                          : "border-black/[0.08] bg-surface-subtle text-ink",
                      )}
                    >
                      {answered === questions.length ? `${checkScore} of ${questions.length} correct` : `${answered} of ${questions.length} answered`}
                    </span>
                  </div>

                  {questions.map((question, index) => (
                    <QuickCheckCard
                      key={question.prompt}
                      index={index + 1}
                      visual={visuals?.checks[index]}
                      question={question}
                      selected={answers[index] ?? null}
                      contentDir={contentDir}
                      rtl={Boolean(objective.rtl)}
                      hintBeforeAnswer={hasStarter}
                      onSelect={answer => {
                        setAnswers(prev => ({ ...prev, [index]: answer }));
                        if (hasStarter) setFirstAnswers(prev => prev[index] == null ? { ...prev, [index]: answer } : prev);
                      }}
                      onReset={() => setAnswers(prev => ({ ...prev, [index]: null }))}
                    />
                  ))}
                  {answered === questions.length && checkScore < questions.length && guidedMode && (
                    <button type="button" className="cx-action" onClick={() => goToStage("traps")}>
                      Review common mistakes
                    </button>
                  )}
                </div>
              ) : null}

              {onWorksheet && <button type="button" className="cx-action" onClick={onWorksheet}>Chapter practice</button>}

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
                    Finished reading and checking your answers?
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
      </div>
    </div>
  );
}
