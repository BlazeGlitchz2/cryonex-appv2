"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { StudyObjective } from "@/lib/types/cryonex";

export interface TriageResult {
  objectiveId: string;
  passed: boolean;
}

export interface TriageModalProps {
  open: boolean;
  /** Selected subject label, e.g. "Physics 0625". */
  subjectLabel?: string;
  /** Objectives inside the selected subject's active exam window. */
  objectives: StudyObjective[];
  onClose: () => void;
  onComplete: (results: TriageResult[]) => void;
}

const MAX_QUESTIONS = 5;
const DURATION_SECONDS = 180;
const MIN_ANSWER_LENGTH = 2;

interface TriageQuestion {
  objective: StudyObjective;
  prompt: string;
  keywords: string[];
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function keywordsFor(objective: StudyObjective): string[] {
  const explicit = objective.rubricKeywords.filter(
    (keyword) => keyword.trim().length > 0,
  );
  const fallback = objective.title
    .split(/[^A-Za-z0-9]+/)
    .filter((word) => word.length > 4);
  return explicit.length > 0 ? explicit : fallback;
}

function isCorrect(question: TriageQuestion, answer: string): boolean {
  const given = normalize(answer);
  if (given.length < MIN_ANSWER_LENGTH) return false;
  return question.keywords.some((keyword) => {
    const expected = normalize(keyword);
    return expected.length > 0 && given.includes(expected);
  });
}

function buildQuestions(objectives: StudyObjective[]): TriageQuestion[] {
  return objectives.slice(0, MAX_QUESTIONS).map((objective) => ({
    objective,
    prompt:
      objective.variants[0]?.promptMd.trim() ||
      `State the exact definition or formula for "${objective.title}".`,
    keywords: keywordsFor(objective),
  }));
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export default function TriageModal({
  open,
  subjectLabel,
  objectives,
  onClose,
  onComplete,
}: TriageModalProps) {
  const questions = useMemo(() => buildQuestions(objectives), [objectives]);

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(DURATION_SECONDS);
  const [results, setResults] = useState<TriageResult[] | null>(null);

  const answersRef = useRef<string[]>(answers);
  answersRef.current = answers;

  useEffect(() => {
    if (!open) return;
    setIndex(0);
    setAnswers(Array.from({ length: questions.length }, () => ""));
    setSecondsLeft(DURATION_SECONDS);
    setResults(null);
  }, [open, questions]);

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

  const finish = useCallback(
    (finalAnswers: string[]) => {
      const graded: TriageResult[] = questions.map((question, position) => ({
        objectiveId: question.objective.id,
        passed: isCorrect(question, finalAnswers[position] ?? ""),
      }));
      setResults(graded);
      onComplete(graded);
    },
    [questions, onComplete],
  );

  useEffect(() => {
    if (!open || results !== null || questions.length === 0) return;
    if (secondsLeft <= 0) {
      finish(answersRef.current);
      return;
    }
    const timer = window.setTimeout(
      () => setSecondsLeft((current) => current - 1),
      1000,
    );
    return () => window.clearTimeout(timer);
  }, [open, results, secondsLeft, questions.length, finish]);

  if (!open) return null;

  const question = questions[index];
  const currentAnswer = answers[index] ?? "";
  const canAdvance = currentAnswer.trim().length >= MIN_ANSWER_LENGTH;
  const total = questions.length;

  const chips = question
    ? Array.from(
        new Set([
          ...question.keywords.slice(0, 2),
          ...questions
            .filter((candidate) => candidate.objective.id !== question.objective.id)
            .flatMap((candidate) => candidate.keywords.slice(0, 1)),
        ]),
      ).slice(0, 4)
    : [];

  const updateAnswer = (value: string) => {
    setAnswers((current) => {
      const next = [...current];
      next[index] = value;
      return next;
    });
  };

  const advance = () => {
    if (!canAdvance || !question) return;
    if (index + 1 < total) {
      setIndex(index + 1);
      return;
    }
    finish(answers);
  };

  const verified = results
    ? results.filter((result) => result.passed).length
    : 0;
  const pinned = results ? results.length - verified : 0;
  const titleFor = (objectiveId: string) =>
    objectives.find((objective) => objective.id === objectiveId)?.title ??
    objectiveId;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/35 backdrop-blur-[2px] sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="triage-title"
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[92dvh] w-full max-w-[540px] flex-col overflow-hidden rounded-t-[26px] border border-black/[0.07] bg-surface sm:rounded-[26px]"
      >
        <header className="flex items-start justify-between gap-4 border-b border-black/[0.07] px-5 py-4">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
              3-Minute Diagnostic Triage
            </p>
            <h2
              id="triage-title"
              className="mt-1 truncate text-[18px] font-semibold tracking-[-0.01em] text-ink"
            >
              {subjectLabel ?? "Rapid Triage"}
            </h2>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="rounded-full border border-black/[0.07] bg-surface-subtle px-2.5 py-1 font-mono text-[12px] tabular-nums text-ink-muted">
              {results ? "0:00" : formatClock(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close triage"
              className="grid h-9 w-9 place-items-center rounded-full border border-black/[0.07] bg-surface-subtle text-[16px] leading-none text-ink-muted transition hover:bg-black/[0.04] hover:text-ink"
            >
              ×
            </button>
          </div>
        </header>

        {total === 0 ? (
          <div className="px-5 py-10 text-center text-[13.5px] text-ink-muted">
            No synced objectives for this subject yet.
          </div>
        ) : results ? (
          <div className="flex-1 overflow-y-auto px-5 py-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[18px] border border-[#C7DFD3] bg-[#ECF5F0] p-4">
                <p className="text-[26px] font-semibold leading-none text-[#15803D]">
                  {verified}
                </p>
                <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#15803D]/80">
                  Verified
                </p>
              </div>
              <div className="rounded-[18px] border border-[#EEDCB4] bg-[#FDF7EA] p-4">
                <p className="text-[26px] font-semibold leading-none text-[#B45309]">
                  {pinned}
                </p>
                <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B45309]/80">
                  Pinned to Queue
                </p>
              </div>
            </div>

            <ul className="mt-4 space-y-2">
              {results.map((result) => (
                <li
                  key={result.objectiveId}
                  className="flex items-center justify-between gap-3 rounded-[14px] border border-black/[0.07] bg-surface-subtle px-3.5 py-2.5"
                >
                  <span className="min-w-0 truncate text-[13px] text-ink">
                    {titleFor(result.objectiveId)}
                  </span>
                  <span
                    className={
                      result.passed
                        ? "shrink-0 rounded-full bg-[#DCFCE7] px-2.5 py-1 text-[11px] font-semibold text-[#15803D]"
                        : "shrink-0 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-[11px] font-semibold text-[#B45309]"
                    }
                  >
                    {result.passed ? "Verified" : "Pinned"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : question ? (
          <div className="flex-1 overflow-y-auto px-5 py-5">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
              <span>
                Question {index + 1} of {total}
              </span>
              <span>{question.objective.syllabusCode}</span>
            </div>
            <div className="mt-2 flex gap-1.5">
              {questions.map((item, position) => (
                <span
                  key={item.objective.id}
                  className={
                    position <= index
                      ? "h-1 flex-1 rounded-full bg-ink"
                      : "h-1 flex-1 rounded-full bg-black/[0.08]"
                  }
                />
              ))}
            </div>

            <p className="mt-4 whitespace-pre-wrap text-[15px] font-medium leading-snug text-ink">
              {question.prompt}
            </p>

            <label
              htmlFor="triage-answer"
              className="mt-4 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle"
            >
              Your answer
            </label>
            <textarea
              id="triage-answer"
              value={currentAnswer}
              onChange={(event) => updateAnswer(event.target.value)}
              rows={3}
              placeholder="Type the exact formula, definition or keyword."
              className="mt-2 w-full resize-none rounded-[16px] border border-black/[0.07] bg-surface-subtle px-3.5 py-3 text-[14px] leading-relaxed text-ink outline-none transition placeholder:text-ink-subtle focus:border-ink/30 focus:bg-surface"
            />

            {chips.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {chips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => updateAnswer(chip)}
                    className="rounded-full border border-black/[0.07] bg-surface px-3 py-1.5 text-[12px] text-ink-muted transition hover:border-ink/25 hover:text-ink"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}

        <footer className="border-t border-black/[0.07] px-5 py-4">
          {total === 0 ? (
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-full bg-ink px-5 py-3 text-[13.5px] font-medium text-white"
            >
              Close
            </button>
          ) : results ? (
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-full bg-ink px-5 py-3 text-[13.5px] font-medium text-white"
            >
              Done
            </button>
          ) : (
            <button
              type="button"
              onClick={advance}
              disabled={!canAdvance}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-[13.5px] font-medium text-white transition disabled:cursor-not-allowed disabled:bg-black/20"
            >
              {index + 1 < total ? "Next Question" : "Finish Triage"}
              <span aria-hidden="true">→</span>
            </button>
          )}
        </footer>
      </div>
    </div>
  );
}
