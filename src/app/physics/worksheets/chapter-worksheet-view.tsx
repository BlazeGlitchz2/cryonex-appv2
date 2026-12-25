"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, CheckCircle2, ChevronDown, Download, HelpCircle, Lightbulb, RotateCcw, XCircle } from "lucide-react";
import {
  CHAPTER_WORKSHEETS,
  chapterWorksheetTotalMarks,
  type ChapterMcq,
  type ChapterStructuredQuestion,
} from "@/lib/data/physics-workshop/chapter-worksheets";
import {
  getMcqDeepExplanation,
  getStructuredPartDeepExplanation,
  type McqDeepExplanation,
} from "@/lib/data/physics-workshop/explanations";
import s from "./chapter-worksheet.module.css";

interface Props {
  chapterNumber: number;
  onSelectChapter: (ch: number) => void;
}

export function ChapterWorksheetView({ chapterNumber, onSelectChapter }: Props) {
  const ws =
    CHAPTER_WORKSHEETS.find((item) => item.chapterNumber === chapterNumber) ??
    CHAPTER_WORKSHEETS[0];

  const [picks, setPicks] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const [revealAllMcq, setRevealAllMcq] = useState(false);

  const keyFor = (qNum: number) => `${ws.chapterNumber}-${qNum}`;
  const answeredCount = ws.mcqs.filter((q) => Boolean(picks[keyFor(q.number)])).length;
  const correctCount = ws.mcqs.filter((q) => picks[keyFor(q.number)] === q.correct).length;
  const totalMarks = chapterWorksheetTotalMarks(ws);
  const structMarks = ws.structured.reduce((sum, q) => sum + q.totalMarks, 0);

  function resetChapterMcqs() {
    setPicks((prev) => {
      const next = { ...prev };
      for (const q of ws.mcqs) delete next[keyFor(q.number)];
      return next;
    });
    setRevealAllMcq(false);
  }

  return (
    <div className={s.wrap}>
      {/* Single-row horizontal chapter tablist (Modern Web Guidance tabs pattern) */}
      <div className={s.tablist} role="tablist" aria-label="Dedicated chapter worksheets">
        {CHAPTER_WORKSHEETS.map((item) => {
          const selected = item.chapterNumber === ws.chapterNumber;
          return (
            <button
              key={item.chapterNumber}
              type="button"
              role="tab"
              aria-selected={selected}
              className={s.tab}
              onClick={() => {
                onSelectChapter(item.chapterNumber);
                setRevealAllMcq(false);
              }}
            >
              <span className={s.tabNum}>Ch. {item.chapterNumber}</span>
              <span className={s.tabTitle}>
                {item.chapterNumber === 4
                  ? "Turning Effects"
                  : item.chapterNumber === 5
                    ? "Springs & Matter"
                    : item.chapterNumber === 6
                      ? "Energy & Efficiency"
                      : item.chapterNumber === 7
                        ? "Energy Resources"
                        : "Work & Power"}
              </span>
            </button>
          );
        })}
      </div>

      {/* School-styled worksheet header banner */}
      <section className={s.sheetHead} aria-labelledby="cw-title">
        <div className={s.headTop}>
          <div>
            <p className={s.kicker}>
              Jubail International School · Physics 0625 · Grade 9 British · {ws.studyListPages}
            </p>
            <h2 id="cw-title">{ws.title}</h2>
            <p className={s.source}>{ws.sourceSummary}</p>
          </div>
          <div className={s.headActions}>
            <a
              href={`/worksheets/physics/${ws.pdfFilename}`}
              target="_blank"
              rel="noreferrer"
              className={s.downloadBtn}
            >
              <Download size={16} aria-hidden="true" />
              Download / Print PDF
            </a>
            <Link
              href={`/books/physics-david-sang-3e?lesson=${ws.objectiveId}`}
              className={s.notesBtn}
            >
              <BookOpen size={15} aria-hidden="true" />
              Read Ch. {ws.chapterNumber} notes
            </Link>
          </div>
        </div>

        <div className={s.metaBadges}>
          <span>{ws.syllabusCodes}</span>
          <span>{ws.mcqs.length} MCQs + {ws.structured.length} Structured</span>
          <span>Total: {totalMarks} marks</span>
          <span>Take g = 9.8 N/kg</span>
        </div>

        {ws.exclusionNote && (
          <p className={s.exclusion} role="note">
            <strong>Study List Scope:</strong> {ws.exclusionNote}
          </p>
        )}

        <details className={s.formulaDetails} open>
          <summary>Quick formula &amp; rule strip for Chapter {ws.chapterNumber}</summary>
          <ul className={s.formulaList}>
            {ws.formulaStrip.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </details>
      </section>

      {/* Section A: Multiple Choice Questions */}
      <section className={s.section} aria-labelledby="cw-sec-a">
        <header className={s.sectionHeader}>
          <div>
            <h3 id="cw-sec-a">Section A — Multiple Choice Questions (0625 Past Papers)</h3>
            <p className={s.scoreLine} aria-live="polite">
              {answeredCount} / {ws.mcqs.length} answered · <strong>{correctCount} correct</strong>
            </p>
          </div>
          <div className={s.sectionTools}>
            <button
              type="button"
              className={s.toolBtn}
              aria-pressed={revealAllMcq}
              onClick={() => setRevealAllMcq((v) => !v)}
            >
              {revealAllMcq ? "Hide answer key" : "Show all MCQ answers"}
            </button>
            {(answeredCount > 0 || revealAllMcq) && (
              <button type="button" className={s.toolBtn} onClick={resetChapterMcqs}>
                <RotateCcw size={14} aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </header>

        <ol className={s.mcqList}>
          {ws.mcqs.map((q) => (
            <McqCard
              key={`${ws.chapterNumber}-mcq-${q.number}`}
              question={q}
              deepExplanation={getMcqDeepExplanation(ws.chapterNumber, q.number)}
              picked={picks[keyFor(q.number)] ?? null}
              forceReveal={revealAllMcq}
              onPick={(letter) =>
                setPicks((prev) => ({ ...prev, [keyFor(q.number)]: letter }))
              }
            />
          ))}
        </ol>
      </section>

      {/* Section B: Structured Questions */}
      <section className={s.section} aria-labelledby="cw-sec-b">
        <header className={s.sectionHeader}>
          <div>
            <h3 id="cw-sec-b">Section B — Structured Past-Paper Questions (0625)</h3>
            <p className={s.scoreLine}>
              {ws.structured.length} exam questions · <strong>{structMarks} marks</strong> · Attempt on paper or in the scratchpad, or open the from-scratch explanation dropdown under any part.
            </p>
          </div>
        </header>

        <div className={s.structList}>
          {ws.structured.map((q) => (
            <StructuredCard
              key={`${ws.chapterNumber}-struct-${q.number}`}
              chapterNumber={ws.chapterNumber}
              question={q}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

function McqCard({
  question: q,
  deepExplanation,
  picked,
  forceReveal,
  onPick,
}: {
  question: ChapterMcq;
  deepExplanation?: McqDeepExplanation;
  picked: "A" | "B" | "C" | "D" | null;
  forceReveal: boolean;
  onPick: (letter: "A" | "B" | "C" | "D") => void;
}) {
  const showFeedback = picked !== null || forceReveal;
  const isCorrect = picked === q.correct;

  return (
    <li className={s.mcqCard}>
      <div className={s.qTop}>
        <span className={s.qBadge}>Q{q.number}</span>
        <span className={s.paperCode}>{q.paperCode}</span>
        <span className={s.sourceTag}>{q.sourceLabel}</span>
      </div>
      <p className={s.qPrompt}>{q.prompt}</p>

      {q.image && (
        <figure className={s.figure}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={q.image} alt={q.imageAlt ?? `Diagram for question ${q.number}`} loading="lazy" />
          {q.imageCaption && <figcaption>{q.imageCaption}</figcaption>}
        </figure>
      )}

      {q.tableHeaders && (
        <div className={s.tableWrap}>
          <table className={s.optTable}>
            <thead>
              <tr>
                {q.tableHeaders.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {q.options.map((opt) => (
                <tr
                  key={opt.letter}
                  data-correct={showFeedback && opt.letter === q.correct ? "true" : undefined}
                >
                  <td><strong>{opt.letter}</strong></td>
                  {(opt.cols ?? [opt.text]).map((cell, i) => (
                    <td key={i}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className={s.optGrid} role="group" aria-label={`Choices for question ${q.number}`}>
        {q.options.map((opt) => {
          const isSelected = picked === opt.letter;
          const isRight = opt.letter === q.correct;
          const state =
            showFeedback && isRight
              ? "correct"
              : isSelected && !isRight
                ? "wrong"
                : undefined;
          return (
            <button
              key={opt.letter}
              type="button"
              className={s.optBtn}
              aria-pressed={isSelected}
              data-state={state}
              onClick={() => onPick(opt.letter)}
            >
              <span className={s.optLetter}>{opt.letter}</span>
              <span className={s.optText}>{opt.text}</span>
            </button>
          );
        })}
      </div>

      {showFeedback && (
        <div
          className={s.feedback}
          data-tone={picked === null ? "info" : isCorrect ? "pass" : "fail"}
          role="status"
        >
          <div className={s.feedbackHead}>
            {picked !== null ? (
              isCorrect ? (
                <>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <strong>Correct ({q.correct})</strong>
                </>
              ) : (
                <>
                  <XCircle size={16} aria-hidden="true" />
                  <strong>Not quite — correct answer is {q.correct}</strong>
                </>
              )
            ) : (
              <strong>Answer: {q.correct}</strong>
            )}
          </div>
          <p>{q.explanation}</p>
        </div>
      )}

      {deepExplanation && (
        <details className={s.explainBox}>
          <summary>
            <span className={s.explainSummaryLeft}>
              <HelpCircle size={15} aria-hidden="true" />
              Explain Q{q.number} from scratch (step-by-step &amp; why)
            </span>
            <ChevronDown size={16} className={s.explainChevron} aria-hidden="true" />
          </summary>
          <div className={s.explainBody}>
            <div className={s.explainBlock}>
              <span className={s.explainKicker}>1. What this question is asking</span>
              <p>{deepExplanation.inPlainEnglish}</p>
            </div>
            <div className={`${s.explainBlock} ${s.explainConcept}`}>
              <span className={s.explainKicker}>2. The physics idea (from zero)</span>
              <p>{deepExplanation.conceptFromZero}</p>
            </div>
            <div className={s.explainBlock}>
              <span className={s.explainKicker}>3. Step-by-step walkthrough</span>
              <ol className={s.explainSteps}>
                {deepExplanation.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
            <div className={`${s.explainBlock} ${s.explainWhy}`}>
              <div className={s.explainWhyHead}>
                <span className={s.explainAnsPill}>Answer: {q.correct}</span>
                <span className={s.explainKicker}>4. Why {q.correct} wins &amp; why the others are wrong</span>
              </div>
              <p>{deepExplanation.whyRightAndWrong}</p>
            </div>
          </div>
        </details>
      )}
    </li>
  );
}

function StructuredCard({
  chapterNumber,
  question: q,
}: {
  chapterNumber: number;
  question: ChapterStructuredQuestion;
}) {
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  return (
    <article className={s.structCard}>
      <div className={s.qTop}>
        <span className={s.qBadge}>Question {q.number}</span>
        <span className={s.paperCode}>{q.paperCode}</span>
        <span className={s.sourceTag}>{q.sourceLabel}</span>
        <span className={s.totalTag}>[Total: {q.totalMarks}]</span>
      </div>
      <p className={s.qPrompt}>{q.stem}</p>

      {q.image && (
        <figure className={s.figure}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={q.image} alt={q.imageAlt ?? `Diagram for structured question ${q.number}`} loading="lazy" />
          {q.imageCaption && <figcaption>{q.imageCaption}</figcaption>}
        </figure>
      )}

      {q.dataTable && (
        <div className={s.tableWrap}>
          <table className={s.optTable}>
            <thead>
              <tr>
                {q.dataTable.headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {q.dataTable.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className={s.parts}>
        {q.parts.map((part) => {
          const deepPart = getStructuredPartDeepExplanation(chapterNumber, q.number, part.label);
          return (
            <div key={part.label} className={s.part}>
              <div className={s.partHead}>
                <p>
                  <strong>{part.label}</strong> {part.prompt}
                </p>
                <span className={s.marksTag}>[{part.marks}]</span>
              </div>

              {part.image && (
                <figure className={s.figure}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={part.image} alt={part.imageAlt ?? `Diagram for ${part.label}`} loading="lazy" />
                  {part.imageCaption && <figcaption>{part.imageCaption}</figcaption>}
                </figure>
              )}

              <label className={s.scratchLabel}>
                <span>
                  Your working / answer {part.answerLineUnit ? `(${part.answerLineUnit})` : ""}
                </span>
                <textarea
                  rows={2}
                  value={drafts[part.label] ?? ""}
                  placeholder={
                    part.answerLinePrefix
                      ? `${part.answerLinePrefix} ... ${part.answerLineUnit ?? ""}`
                      : "Write equation, substitution, and final answer with units..."
                  }
                  onChange={(e) =>
                    setDrafts((prev) => ({ ...prev, [part.label]: e.target.value }))
                  }
                />
              </label>

              <div className={s.disclosures}>
                {deepPart && (
                  <details className={s.explainBox}>
                    <summary>
                      <span className={s.explainSummaryLeft}>
                        <HelpCircle size={15} aria-hidden="true" />
                        Explain {part.label} from scratch (step-by-step &amp; why)
                      </span>
                      <ChevronDown size={16} className={s.explainChevron} aria-hidden="true" />
                    </summary>
                    <div className={s.explainBody}>
                      <div className={s.explainBlock}>
                        <span className={s.explainKicker}>1. What {part.label} is asking</span>
                        <p>{deepPart.inPlainEnglish}</p>
                      </div>
                      <div className={`${s.explainBlock} ${s.explainConcept}`}>
                        <span className={s.explainKicker}>2. The physics idea &amp; why it works</span>
                        <p>{deepPart.conceptFromZero}</p>
                      </div>
                      <div className={s.explainBlock}>
                        <span className={s.explainKicker}>3. Step-by-step solution (how to earn every mark)</span>
                        <ol className={s.explainSteps}>
                          {deepPart.steps.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ol>
                      </div>
                      <div className={`${s.explainBlock} ${s.explainTrap}`}>
                        <span className={s.explainKicker}>4. Watch out (common mistake)</span>
                        <p>{deepPart.watchOut}</p>
                      </div>
                    </div>
                  </details>
                )}

                <details className={s.hintBox}>
                  <summary>
                    <Lightbulb size={14} aria-hidden="true" />
                    Quick hint for {part.label}
                  </summary>
                  <p>{part.hint}</p>
                </details>

                <details className={s.msBox}>
                  <summary>Mark scheme &amp; worked solution for {part.label}</summary>
                  <div className={s.msBody}>
                    <p className={s.msFinal}>
                      <strong>Final answer:</strong> {part.finalAnswer}
                    </p>
                    <ul>
                      {part.markScheme.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                </details>
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}
