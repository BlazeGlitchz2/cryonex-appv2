"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { LessonAudio } from "@/components/study/StudyAudio";
import {
  BIOLOGY_CHAPTER_WORKSHEETS,
  biologyWorksheetTotalMarks,
  type BioMcqQuestion,
  type BioStructuredQuestion,
} from "@/lib/data/biology-workshop/chapter-worksheets";
import { getNarrationText } from "@/lib/study-narration";
import s from "./biology-worksheets.module.css";

const TAB_LABELS: Record<number, string> = {
  4: "Biological Molecules",
  5: "Enzymes",
  6: "Plant Nutrition",
  7: "Human Nutrition",
};

export function BiologyWorksheetDesk() {
  const [chapter, setChapter] = useState<number>(4);
  const [picks, setPicks] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const [revealAll, setRevealAll] = useState(false);

  useEffect(() => {
    const syncHash = () => {
      const m = /^#chapter-([4-7])$/.exec(window.location.hash);
      if (m) setChapter(Number(m[1]));
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const ws =
    BIOLOGY_CHAPTER_WORKSHEETS.find((item) => item.chapterNumber === chapter) ??
    BIOLOGY_CHAPTER_WORKSHEETS[0];

  const keyFor = (qNum: number) => `${ws.chapterNumber}-${qNum}`;
  const answered = ws.mcqs.filter((q) => Boolean(picks[keyFor(q.number)])).length;
  const correct = ws.mcqs.filter((q) => picks[keyFor(q.number)] === q.correct).length;
  const totalMarks = biologyWorksheetTotalMarks(ws);
  const structMarks = ws.structured.reduce((sum, q) => sum + q.totalMarks, 0);

  function selectChapter(ch: number) {
    setChapter(ch);
    setRevealAll(false);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#chapter-${ch}`);
    }
  }

  function resetMcqs() {
    setPicks((prev) => {
      const next = { ...prev };
      for (const q of ws.mcqs) delete next[keyFor(q.number)];
      return next;
    });
    setRevealAll(false);
  }

  return (
    <AppShell>
      <div className={s.page}>
        <div className={s.topBar}>
          <Link href={`/books/bio-david-sang-4e?lesson=${ws.objectiveId}`} className={s.backLink}>
            <ArrowLeft size={15} aria-hidden="true" />
            Back to Biology Coursebook (Ch. {ws.chapterNumber})
          </Link>
        </div>

        {/* Single-row horizontal chapter tablist */}
        <div className={s.tablist} role="tablist" aria-label="Biology chapter past-paper worksheets">
          {BIOLOGY_CHAPTER_WORKSHEETS.map((item) => {
            const selected = item.chapterNumber === ws.chapterNumber;
            return (
              <button
                key={item.chapterNumber}
                type="button"
                role="tab"
                aria-selected={selected}
                className={s.tab}
                onClick={() => selectChapter(item.chapterNumber)}
              >
                <span className={s.tabNum}>Ch. {item.chapterNumber}</span>
                <span className={s.tabTitle}>{TAB_LABELS[item.chapterNumber]}</span>
              </button>
            );
          })}
        </div>

        {/* Worksheet Header Banner */}
        <section className={s.sheetHead} aria-labelledby="bio-ws-title">
          <div className={s.headTop}>
            <div>
              <p className={s.sheetMeta}>
                Grade 9 British · Cambridge IGCSE Biology 0610 · {ws.studyListPages}
              </p>
              <h1 id="bio-ws-title">{ws.title}</h1>
              <p className={s.source}>{ws.sourceSummary}</p>
            </div>
            <Link
              href={`/books/bio-david-sang-4e?lesson=${ws.objectiveId}`}
              className={s.notesBtn}
            >
              <BookOpen size={15} aria-hidden="true" />
              Read Ch. {ws.chapterNumber} Coursebook
            </Link>
          </div>

          <div className={s.badges}>
            <span>{ws.syllabusCodes}</span>
            <span>
              {ws.mcqs.length} MCQs + {ws.structured.length} Extended Structured
            </span>
            <span>Total: {totalMarks} marks</span>
            <span>Fish Audio Linked</span>
          </div>

          <details className={s.rulesDetails} open>
            <summary>Quick Exam Rules for Chapter {ws.chapterNumber}</summary>
            <ul className={s.rulesList}>
              {ws.quickRules.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </details>
        </section>

        {/* Section A: Multiple Choice Questions */}
        <section className={s.section} aria-labelledby="bio-ws-sec-a">
          <header className={s.sectionHeader}>
            <div>
              <h2 id="bio-ws-sec-a">Section A — Multiple Choice Questions (Paper 2 Core &amp; Extended)</h2>
              <p className={s.scoreLine} aria-live="polite">
                {answered} / {ws.mcqs.length} answered · <strong>{correct} correct</strong>
              </p>
            </div>
            <div className={s.tools}>
              <button
                type="button"
                className={s.toolBtn}
                aria-pressed={revealAll}
                onClick={() => setRevealAll((v) => !v)}
              >
                {revealAll ? "Hide answer key" : "Show all answers"}
              </button>
              {(answered > 0 || revealAll) && (
                <button type="button" className={s.toolBtn} onClick={resetMcqs}>
                  <RotateCcw size={14} aria-hidden="true" />
                  Reset
                </button>
              )}
            </div>
          </header>

          <ol className={s.list}>
            {ws.mcqs.map((q) => (
              <BioMcqCard
                key={`${ws.chapterNumber}-mcq-${q.number}`}
                chapterNumber={ws.chapterNumber}
                question={q}
                picked={picks[keyFor(q.number)] ?? null}
                forceReveal={revealAll}
                onPick={(letter) =>
                  setPicks((prev) => ({ ...prev, [keyFor(q.number)]: letter }))
                }
              />
            ))}
          </ol>
        </section>

        {/* Section B: Structured Paper 3/4 Extended Questions */}
        <section className={s.section} aria-labelledby="bio-ws-sec-b">
          <header className={s.sectionHeader}>
            <div>
              <h2 id="bio-ws-sec-b">Section B — Structured Past-Paper Questions (Paper 3 &amp; 4 Extended)</h2>
              <p className={s.scoreLine}>
                {ws.structured.length} multi-part exam questions · <strong>{structMarks} marks</strong> · Draft your answer first, then reveal the Cambridge Worked Solution or listen with Fish Audio.
              </p>
            </div>
          </header>

          <div className={s.list}>
            {ws.structured.map((sq) => (
              <BioStructuredCard
                key={`${ws.chapterNumber}-s-${sq.number}`}
                chapterNumber={ws.chapterNumber}
                question={sq}
              />
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}

function BioMcqCard({
  chapterNumber,
  question: q,
  picked,
  forceReveal,
  onPick,
}: {
  chapterNumber: number;
  question: BioMcqQuestion;
  picked: "A" | "B" | "C" | "D" | null;
  forceReveal: boolean;
  onPick: (letter: "A" | "B" | "C" | "D") => void;
}) {
  const show = picked !== null || forceReveal;
  const isRight = picked === q.correct;
  const audioId = `bio-ws-${chapterNumber}-mcq-${q.number}`;
  const workedAudio = getNarrationText(audioId, "worksheet", 1);

  return (
    <li className={s.card}>
      <div className={s.qTop}>
        <span className={s.qBadge}>Q{q.number}</span>
        <span className={s.paperCode}>{q.paperCode}</span>
        <span className={s.sourceTag}>{q.sourceLabel}</span>
      </div>
      <p className={s.prompt}>{q.prompt}</p>

      <div className={s.optGrid} role="group" aria-label={`Options for question ${q.number}`}>
        {q.options.map((opt) => {
          const isPicked = picked === opt.letter;
          const isCorrect = opt.letter === q.correct;
          const state =
            show && isCorrect
              ? "correct"
              : isPicked && !isCorrect
                ? "wrong"
                : undefined;
          return (
            <button
              key={opt.letter}
              type="button"
              className={s.optBtn}
              aria-pressed={isPicked}
              data-state={state}
              onClick={() => onPick(opt.letter)}
            >
              <span className={s.optLetter}>{opt.letter}</span>
              <span>{opt.text}</span>
            </button>
          );
        })}
      </div>

      {show && (
        <div
          className={s.feedback}
          data-tone={picked === null ? "info" : isRight ? "pass" : "fail"}
          role="status"
        >
          <div className={s.feedbackHead}>
            {picked !== null ? (
              isRight ? (
                <>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Correct — {q.correct}!</span>
                </>
              ) : (
                <>
                  <XCircle size={16} aria-hidden="true" />
                  <span>Not quite — you picked {picked}; the answer is {q.correct}.</span>
                </>
              )
            ) : (
              <span>Answer: {q.correct}</span>
            )}
          </div>
          <p>{q.explanation}</p>
        </div>
      )}

      <details className={s.workedDrop}>
        <summary>
          <Lightbulb size={15} aria-hidden="true" />
          Cambridge Worked Solution · Q{q.number} (from zero)
        </summary>
        <div className={s.workedBody}>
          <p><strong>In plain English:</strong> {q.deep.inPlainEnglish}</p>
          <p><strong>Concept from zero:</strong> {q.deep.conceptFromZero}</p>
          <ol>
            {q.deep.steps.map((st) => (
              <li key={st}>{st}</li>
            ))}
          </ol>
          <p><strong>Why {q.correct} is right (and others are wrong):</strong> {q.deep.whyRightAndWrong}</p>
          {workedAudio && (
            <div className={s.audioStrip}>
              <LessonAudio lessonId={audioId} section="worksheet" step={1} text={workedAudio} lang="en" />
            </div>
          )}
        </div>
      </details>
    </li>
  );
}

function BioStructuredCard({
  chapterNumber,
  question: sq,
}: {
  chapterNumber: number;
  question: BioStructuredQuestion;
}) {
  const audioId = `bio-ws-${chapterNumber}-s-${sq.number}`;

  return (
    <article className={s.card}>
      <div className={s.qTop}>
        <span className={s.qBadge}>Structured Q{sq.number}</span>
        <span className={s.paperCode}>{sq.paperCode}</span>
        <span className={s.sourceTag}>[{sq.totalMarks} marks total]</span>
      </div>
      <h3 style={{ margin: 0, fontSize: "1.06rem", fontWeight: 800 }}>{sq.title}</h3>
      <p className={s.prompt}>{sq.stem}</p>

      {sq.image && (
        <figure className={s.figure}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sq.image} alt={sq.imageAlt ?? sq.title} loading="lazy" />
        </figure>
      )}

      {sq.parts.map((part, idx) => {
        const partAudio = getNarrationText(audioId, "worksheet", idx + 1);
        return (
          <div key={part.label} className={s.partCard}>
            <div className={s.partHead}>
              <span className={s.partLabel}>
                Part {part.label} · {part.commandWord}
              </span>
              <span className={s.partMarks}>[{part.marks} marks]</span>
            </div>
            <p className={s.prompt}>{part.prompt}</p>
            <textarea
              className={s.scratch}
              aria-label={`Draft answer for Question ${sq.number} part ${part.label}`}
              placeholder="Write your attempt here before checking the Cambridge mark scheme..."
            />
            <details className={s.workedDrop}>
              <summary>
                <Lightbulb size={15} aria-hidden="true" />
                Cambridge Worked Solution &amp; Mark Scheme · {part.label}
              </summary>
              <div className={s.workedBody}>
                <p><strong>In plain English:</strong> {part.deep.inPlainEnglish}</p>
                <p><strong>Concept from zero:</strong> {part.deep.conceptFromZero}</p>
                <ol>
                  {part.deep.steps.map((st) => (
                    <li key={st}>{st}</li>
                  ))}
                </ol>
                <div>
                  <strong>Mark Scheme Ticks:</strong>
                  <ul className={s.markTicks}>
                    {part.markScheme.map((tick) => (
                      <li key={tick}>{tick}</li>
                    ))}
                  </ul>
                </div>
                <p><strong>Model Answer:</strong> {part.finalAnswer}</p>
                <p><strong>Examiner trap:</strong> {part.deep.watchOut}</p>
                {partAudio && (
                  <div className={s.audioStrip}>
                    <LessonAudio
                      lessonId={audioId}
                      section="worksheet"
                      step={idx + 1}
                      text={partAudio}
                      lang="en"
                    />
                  </div>
                )}
              </div>
            </details>
          </div>
        );
      })}
    </article>
  );
}
