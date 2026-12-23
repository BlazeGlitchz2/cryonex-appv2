"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { CHEMISTRY_QUIZ, gradeQuiz, quizOptions, readQuizAttempt, type QuizAttempt, type QuizTopic } from "@/lib/data/g9-british-sem1/chemistry-quiz";

const outline = "inline-flex min-h-11 items-center gap-2 rounded-lg border border-ink/15 bg-surface px-4 py-2 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2";
const primary = "inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-surface disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2";

export function ChemistryQuiz({ topic }: { topic: QuizTopic }) {
  const questions = CHEMISTRY_QUIZ[topic];
  const storageKey = "cryonex:chemistry-topic-quiz:v1:" + topic;
  const [attempt, setAttempt] = useState<QuizAttempt>({ answers: [], finished: false });
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState("");
  const [review, setReview] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const total = questions.length;
  const question = questions[step];
  const answered = attempt.answers[step];
  const { score, missed } = gradeQuiz(attempt, questions);

  useEffect(() => {
    try { setAttempt(readQuizAttempt(localStorage.getItem(storageKey), questions)); }
    catch { /* A fresh attempt is available even with storage blocked. */ }
    finally { setReady(true); }
  }, [questions, storageKey]);

  function save(next: QuizAttempt) {
    setAttempt(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* This attempt still works in the current tab. */ }
  }

  function focusTitle() {
    requestAnimationFrame(() => title.current?.focus());
  }

  function start() {
    setStep(Math.min(attempt.answers.length, total - 1));
    setStarted(true);
    focusTitle();
  }

  function submit() {
    if (!choice || answered || step !== attempt.answers.length) return;
    save({ answers: [...attempt.answers, choice], finished: false });
  }

  function advance() {
    if (step === total - 1) {
      save({ ...attempt, finished: true });
    } else {
      setStep(step + 1);
    }
    setChoice("");
    focusTitle();
  }

  function retry() {
    save({ answers: [], finished: false });
    setChoice("");
    setReview(false);
    setStep(0);
    focusTitle();
  }

  return <section id="chem-topic-quiz" className="scroll-mt-24 space-y-4 rounded-2xl border border-ink/15 bg-surface p-4 sm:p-6" aria-labelledby="chem-quiz-title">
    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Practice · {total} questions · no timer</p>
    {!started ? <>
      <h3 id="chem-quiz-title" className="text-xl font-bold">Topic quiz</h3>
      <p className="text-sm leading-6 text-ink-muted">{attempt.finished ? "Your last score was " + score + "/" + total + "." : attempt.answers.length > 0 ? "You’ve answered " + attempt.answers.length + " of " + total + ". Pick up where you left off." : "One question at a time. Check your answer to see why it’s right or wrong."}</p>
      <button type="button" className={primary} disabled={!ready} onClick={start}>{attempt.finished ? "View results" : attempt.answers.length ? "Resume quiz" : "Start topic quiz"} <ArrowRight size={16} aria-hidden="true" /></button>
    </> : attempt.finished ? <>
      <h3 id="chem-quiz-title" ref={title} tabIndex={-1} className="scroll-mt-24 text-xl font-bold">Topic complete: {score}/{total}</h3>
      <p className="text-sm leading-6 text-ink-muted">{missed.length ? "Review what you missed, then try the topic again later." : "You answered every question correctly. Revisit this topic in a few days."}</p>
      <div className="flex flex-wrap gap-2">
        {missed.length > 0 && <button type="button" className={outline} aria-expanded={review} onClick={() => setReview(!review)}>{review ? "Hide" : "Review"} {missed.length} missed</button>}
        <button type="button" className={outline} onClick={retry}><RotateCcw size={15} aria-hidden="true" /> Retake quiz</button>
      </div>
      {review && <ol className="space-y-3">{missed.map(i => <li key={i} className="rounded-lg border border-ink/10 bg-surface-subtle p-3 text-sm leading-6">
        <p className="font-semibold">{i + 1}. {questions[i][0]}</p>
        <p>Your answer: {attempt.answers[i]}</p>
        <p>Correct: {questions[i][1]}</p>
        <p className="text-ink-muted">{questions[i][4]}</p>
      </li>)}</ol>}
    </> : <>
      <div className="space-y-2">
        <h3 id="chem-quiz-title" ref={title} tabIndex={-1} className="scroll-mt-24 text-lg font-bold">Question {step + 1} of {total}</h3>
        <div className="h-2 w-full overflow-hidden rounded-full bg-ink/10" role="progressbar" aria-label="Questions answered" aria-valuemin={0} aria-valuemax={total} aria-valuenow={attempt.answers.length}>
          <div className="h-full rounded-full bg-ink" style={{width: (attempt.answers.length / total * 100) + "%"}} />
        </div>
      </div>
      <fieldset className="min-w-0 space-y-2">
        <legend className="mb-3 text-base font-semibold leading-6">{question[0]}</legend>
        {quizOptions(question).map(option => <label key={option} className={"flex min-h-12 cursor-pointer items-start gap-3 rounded-lg border border-ink/15 p-3 text-sm leading-6 " + ((answered || choice) === option ? "bg-surface-subtle font-semibold" : "")}>
          <input type="radio" name={"chem-quiz-" + topic} value={option} disabled={!!answered} checked={(answered || choice) === option} onChange={() => setChoice(option)} className="mt-1 size-4 flex-none accent-[var(--color-ink)]" />
          <span className="min-w-0 break-words">{option}{answered && option === question[1] && <span className="ml-2 text-xs font-semibold">Correct answer</span>}</span>
        </label>)}
      </fieldset>
      <div role="status" aria-live="polite">{answered && <div className="rounded-lg border border-ink/10 bg-surface-subtle p-3 text-sm leading-6">
        <p className="font-semibold">{answered === question[1] ? "Correct." : "Not quite."}</p>
        <p>{question[4]}</p>
      </div>}</div>
      {answered ? <button type="button" className={primary} onClick={advance}>{step === total - 1 ? "See results" : "Next question"} <ArrowRight size={16} aria-hidden="true" /></button>
        : <button type="button" className={primary} disabled={!choice} onClick={submit}>Check answer</button>}
    </>}
  </section>;
}
