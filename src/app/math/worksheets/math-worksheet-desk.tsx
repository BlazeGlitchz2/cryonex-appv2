"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Lightbulb,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Target,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { LessonAudio } from "@/components/study/StudyAudio";
import { MathWorksheetFigure } from "@/components/study/MathWorksheetFigures";
import {
  MATH_CHAPTER_WORKSHEETS,
  UNIT5_SCHOOL_WORKSHEET,
  mathWorksheetTotalMarks,
} from "@/lib/data/math-workshop/chapter-worksheets";
import { MATH_COURSEBOOK_GUIDES } from "@/lib/data/g9-british-sem1/math-coursebook-guide";
import type { BioMcqQuestion, BioStructuredQuestion } from "@/lib/data/biology-workshop/types";
import { getNarrationText } from "@/lib/study-narration";
import s from "@/app/biology/worksheets/biology-worksheets.module.css";

const ALL_MATH_WORKSHEETS = [...MATH_CHAPTER_WORKSHEETS, UNIT5_SCHOOL_WORKSHEET];

const TAB_LABELS: Record<number, string> = {
  3: "Lines, Angles, Circles & Construction",
  5: "Fractions, Percentages & Standard Form",
  51: "Jubail Unit 5 Revision WS (Q1–Q19)",
};

interface ChapterProgress {
  picks: Record<number, "A" | "B" | "C" | "D">;
  drafts: Record<string, string>;
  selfMarks: Record<string, boolean>;
}

const EMPTY_PROGRESS: ChapterProgress = { picks: {}, drafts: {}, selfMarks: {} };

function storageKey(ch: number) {
  return `cryonex:math-ws:v1:ch-${ch}`;
}

function readStored(ch: number): ChapterProgress {
  if (typeof window === "undefined") return EMPTY_PROGRESS;
  try {
    const raw = window.localStorage.getItem(storageKey(ch));
    if (!raw) return EMPTY_PROGRESS;
    const p = JSON.parse(raw) as Partial<ChapterProgress>;
    return {
      picks: p.picks && typeof p.picks === "object" ? p.picks : {},
      drafts: p.drafts && typeof p.drafts === "object" ? p.drafts : {},
      selfMarks: p.selfMarks && typeof p.selfMarks === "object" ? p.selfMarks : {},
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

function writeStored(ch: number, data: ChapterProgress) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey(ch), JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}

function gradeBandFor(pct: number): { grade: string; tone: "pass" | "info" | "warn" } {
  if (pct >= 85) return { grade: "A*", tone: "pass" };
  if (pct >= 75) return { grade: "A", tone: "pass" };
  if (pct >= 65) return { grade: "B", tone: "info" };
  if (pct >= 55) return { grade: "C", tone: "info" };
  if (pct >= 45) return { grade: "D", tone: "warn" };
  return { grade: "Keep going", tone: "warn" };
}

function formatTime(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function MathWorksheetDesk() {
  const [chapter, setChapter] = useState<number>(3);
  const [progress, setProgress] = useState<ChapterProgress>(EMPTY_PROGRESS);
  const [hydrated, setHydrated] = useState(false);
  const [revealAll, setRevealAll] = useState(false);

  const ws =
    ALL_MATH_WORKSHEETS.find((item) => item.chapterNumber === chapter) ??
    ALL_MATH_WORKSHEETS[0];

  const [secondsLeft, setSecondsLeft] = useState<number>(ws.recommendedMinutes * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  useEffect(() => {
    const syncHash = () => {
      const h = window.location.hash;
      if (h === "#unit-5-school" || h === "#chapter-51") {
        setChapter(51);
        return;
      }
      const m = /^#chapter-(3|5)$/.exec(h);
      if (m) setChapter(Number(m[1]));
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    setProgress(readStored(ws.chapterNumber));
    setHydrated(true);
    setRevealAll(false);
    setTimerRunning(false);
    setSecondsLeft(ws.recommendedMinutes * 60);
  }, [ws.chapterNumber, ws.recommendedMinutes]);

  useEffect(() => {
    if (!hydrated) return;
    writeStored(ws.chapterNumber, progress);
  }, [hydrated, ws.chapterNumber, progress]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const answeredMcqs = ws.mcqs.filter((q) => Boolean(progress.picks[q.number])).length;
  const correctMcqs = ws.mcqs.filter((q) => progress.picks[q.number] === q.correct).length;
  const structMarks = ws.structured.reduce((sum, q) => sum + q.totalMarks, 0);

  let structEarned = 0;
  let structMarkedParts = 0;
  for (const sq of ws.structured) {
    for (const part of sq.parts) {
      let checked = 0;
      part.markScheme.forEach((_, idx) => {
        if (progress.selfMarks[`${sq.number}-${part.label}-${idx}`]) checked += 1;
      });
      if (checked > 0) structMarkedParts += 1;
      structEarned += Math.min(checked, part.marks);
    }
  }

  const totalMarks = mathWorksheetTotalMarks(ws);
  const totalEarned = correctMcqs + structEarned;
  const totalPct = totalMarks > 0 ? Math.round((totalEarned / totalMarks) * 100) : 0;
  const hasActivity =
    answeredMcqs > 0 ||
    structMarkedParts > 0 ||
    Object.values(progress.drafts).some((v) => v.trim().length > 0);
  const band = gradeBandFor(totalPct);

  function selectChapter(ch: number) {
    setChapter(ch);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", ch === 51 ? "#unit-5-school" : `#chapter-${ch}`);
    }
  }

  const displayChapter = ws.chapterNumber === 51 ? 5 : ws.chapterNumber;

  return (
    <AppShell>
      <div className={s.page}>
        <div className={s.topBar}>
          <Link href={`/books/math-core-extended?lesson=${ws.objectiveId}`} className={s.backLink}>
            <ArrowLeft size={15} aria-hidden="true" />
            Back to Mathematics Coursebook (Ch. {displayChapter})
          </Link>
          <span className={s.localHint}>Progress saves locally in this browser</span>
        </div>

        <div className={s.tablist} role="tablist" aria-label="Mathematics chapter past-paper worksheets">
          {ALL_MATH_WORKSHEETS.map((item) => {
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
                <span className={s.tabNum}>{item.chapterNumber === 51 ? "School WS" : `Ch. ${item.chapterNumber}`}</span>
                <span className={s.tabTitle}>{TAB_LABELS[item.chapterNumber]}</span>
              </button>
            );
          })}
        </div>

        <section className={s.sheetHead} aria-labelledby="math-ws-title">
          <div className={s.headTop}>
            <div>
              <p className={s.sheetMeta}>
                Grade 9 British · Cambridge IGCSE Mathematics 0580 · {ws.studyListPages}
              </p>
              <h1 id="math-ws-title">{ws.title}</h1>
              <p className={s.source}>{ws.sourceSummary}</p>
            </div>
            <Link href={`/books/math-core-extended?lesson=${ws.objectiveId}`} className={s.notesBtn}>
              <BookOpen size={15} aria-hidden="true" />
              Read Ch. {displayChapter} Coursebook
            </Link>
          </div>

          <div className={s.badges}>
            <span>{ws.syllabusCodes}</span>
            <span>
              {ws.mcqs.length > 0
                ? `${ws.mcqs.length} Quick-Checks + ${ws.structured.length} Extended Structured`
                : `${ws.structured.length} Official School Questions (${ws.structured.reduce((a, q) => a + q.parts.length, 0)} parts)`}
            </span>
            <span>Total: {totalMarks} marks</span>
            <span>Exam time: {ws.recommendedMinutes} min</span>
            <span>Fish Audio Linked</span>
          </div>

          <div className={s.examBar} aria-label="Exam score and timer">
            <div className={s.scoreStrip} aria-live="polite">
              {ws.mcqs.length > 0 && (
                <div className={s.scoreCell}>
                  <span className={s.scoreLabel}>Section A (Quick-Check)</span>
                  <strong className={s.scoreVal}>{correctMcqs} / {ws.mcqs.length}</strong>
                </div>
              )}
              <div className={s.scoreCell}>
                <span className={s.scoreLabel}>{ws.mcqs.length > 0 ? "Section B (Self-Marked)" : "Questions Self-Marked"}</span>
                <strong className={s.scoreVal}>{structEarned} / {structMarks}</strong>
              </div>
              <div className={s.scoreCell}>
                <span className={s.scoreLabel}>Total Score</span>
                <strong className={s.scoreVal}>{totalEarned} / {totalMarks} ({totalPct}%)</strong>
              </div>
              <div className={s.scoreCell}>
                <span className={s.scoreLabel}>IGCSE Band</span>
                <span className={s.gradePill} data-tone={hasActivity ? band.tone : "idle"}>
                  {hasActivity ? band.grade : "Not started"}
                </span>
              </div>
            </div>

            <div className={s.examBarActions}>
              <div className={s.timerBox} aria-label="Exam countdown timer">
                <Clock size={14} aria-hidden="true" />
                <span className={s.timerDigits} data-low={secondsLeft <= 300 && secondsLeft > 0}>
                  {formatTime(secondsLeft)}
                </span>
                <button
                  type="button"
                  className={s.iconBtn}
                  onClick={() => setTimerRunning((r) => !r)}
                  aria-label={timerRunning ? "Pause exam timer" : "Start exam timer"}
                >
                  {timerRunning ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
                  {timerRunning ? "Pause" : "Start"}
                </button>
                <button
                  type="button"
                  className={s.iconBtn}
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(ws.recommendedMinutes * 60);
                  }}
                  aria-label="Reset exam timer"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                </button>
              </div>
              <button type="button" className={s.toolBtn} onClick={() => window.print()}>
                <Printer size={14} aria-hidden="true" />
                Print / Save PDF
              </button>
              {hasActivity && (
                <button
                  type="button"
                  className={s.toolBtn}
                  onClick={() => {
                    setProgress(EMPTY_PROGRESS);
                    setRevealAll(false);
                    setTimerRunning(false);
                    setSecondsLeft(ws.recommendedMinutes * 60);
                  }}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  Reset Chapter
                </button>
              )}
            </div>
          </div>

          <details className={s.patternDetails} open>
            <summary>
              <Target size={15} aria-hidden="true" />
              High-Yield 0580 Exam Patterns for Chapter {displayChapter} ({ws.examPatterns.length} recurring patterns)
            </summary>
            <div className={s.patternGrid}>
              {ws.examPatterns.map((pat) => (
                <article key={pat.title} className={s.patternCard}>
                  <div className={s.patternHead}>
                    <h3 className={s.patternTitle}>{pat.title}</h3>
                    <span className={s.patternFreq}>{pat.frequency}</span>
                  </div>
                  <p className={s.patternMarks}>Typical weight: {pat.marks}</p>
                  <p className={s.patternBody}><strong>How to spot it:</strong> {pat.howToSpot}</p>
                  <p className={s.patternTrap}><strong>Examiner trap:</strong> {pat.examinerTrap}</p>
                </article>
              ))}
            </div>
          </details>

          <details className={s.rulesDetails} open>
            <summary>Chapter {displayChapter} Summary, Every Formula &amp; Must-Know Rules</summary>
            <div style={{ display: "grid", gap: "0.75rem", marginTop: "0.5rem" }}>
              {(ws.chapterNumber === 3
                ? [MATH_COURSEBOOK_GUIDES["math-ch3-angles"], MATH_COURSEBOOK_GUIDES["math-ch3-circles"]]
                : [MATH_COURSEBOOK_GUIDES["math-ch5-fractions"], MATH_COURSEBOOK_GUIDES["math-ch5-stdform"]]
              )
                .filter(Boolean)
                .map((g) => (
                  <div
                    key={g.id}
                    style={{
                      padding: "0.85rem 1rem",
                      borderRadius: "10px",
                      border: "1px solid color-mix(in srgb, var(--bio-teal) 28%, var(--bio-rule))",
                      background: "var(--color-surface-subtle)",
                    }}
                  >
                    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0.4rem", marginBottom: "0.35rem" }}>
                      <strong style={{ fontSize: "0.9rem", color: "var(--bio-teal)" }}>
                        Ch. {g.chapterNumber} · {g.title} ({g.pages})
                      </strong>
                      <Link href={`/books/math-core-extended?lesson=${g.id}`} style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--bio-teal)", textDecoration: "underline" }}>
                        Open full notes →
                      </Link>
                    </div>
                    {g.chapterSummaryCard && (
                      <>
                        <p style={{ margin: "0 0 0.5rem", fontSize: "0.82rem", lineHeight: 1.5 }}>
                          {g.chapterSummaryCard.bigPicture.replace(/\*\*|\$/g, "")}
                        </p>
                        {g.chapterSummaryCard.keyEquations && (
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginBottom: "0.55rem" }}>
                            {g.chapterSummaryCard.keyEquations.map((eq) => (
                              <span
                                key={eq}
                                style={{
                                  padding: "0.2rem 0.55rem",
                                  borderRadius: "999px",
                                  background: "var(--color-surface)",
                                  border: "1px solid color-mix(in srgb, var(--bio-teal) 35%, transparent)",
                                  fontFamily: "var(--font-mono)",
                                  fontSize: "0.72rem",
                                  fontWeight: 750,
                                  color: "var(--bio-teal)",
                                }}
                              >
                                {eq}
                              </span>
                            ))}
                          </div>
                        )}
                        <div style={{ display: "grid", gap: "0.35rem", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
                          {g.chapterSummaryCard.lessonLinks.map((ll) => (
                            <div
                              key={ll.section}
                              style={{
                                padding: "0.45rem 0.6rem",
                                borderRadius: "8px",
                                background: "var(--color-surface)",
                                fontSize: "0.78rem",
                                lineHeight: 1.4,
                              }}
                            >
                              <strong style={{ color: "var(--bio-crimson)" }}>{ll.section} {ll.title}:</strong>{" "}
                              <span>{ll.takeaway}</span>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                ))}
            </div>
            <ul className={s.rulesList} style={{ marginTop: "0.65rem" }}>
              {ws.quickRules.map((line) => <li key={line}>{line}</li>)}
            </ul>
          </details>
        </section>

        {ws.mcqs.length > 0 && (
          <section className={s.section} aria-labelledby="math-ws-sec-a">
            <header className={s.sectionHeader}>
              <div>
                <h2 id="math-ws-sec-a">Section A — Non-Calculator Concept Drills (Paper 2 Core &amp; Extended)</h2>
                <p className={s.scoreLine} aria-live="polite">
                  {answeredMcqs} / {ws.mcqs.length} answered · <strong>{correctMcqs} correct</strong>
                </p>
              </div>
              <div className={s.tools}>
                <button type="button" className={s.toolBtn} aria-pressed={revealAll} onClick={() => setRevealAll((v) => !v)}>
                  {revealAll ? "Hide answer key" : "Show all answers"}
                </button>
                {(answeredMcqs > 0 || revealAll) && (
                  <button
                    type="button"
                    className={s.toolBtn}
                    onClick={() => {
                      setProgress((prev) => ({ ...prev, picks: {} }));
                      setRevealAll(false);
                    }}
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    Reset MCQs
                  </button>
                )}
              </div>
            </header>

            <ol className={s.list}>
              {ws.mcqs.map((q) => (
                <MathMcqCard
                  key={`${ws.chapterNumber}-mcq-${q.number}`}
                  chapterNumber={ws.chapterNumber}
                  question={q}
                  picked={progress.picks[q.number] ?? null}
                  forceReveal={revealAll}
                  onPick={(letter) =>
                    setProgress((prev) => ({ ...prev, picks: { ...prev.picks, [q.number]: letter } }))
                  }
                />
              ))}
            </ol>
          </section>
        )}

        <section className={s.section} aria-labelledby="math-ws-sec-b">
          <header className={s.sectionHeader}>
            <div>
              <h2 id="math-ws-sec-b">
                {ws.mcqs.length > 0
                  ? "Section B — Structured Past-Paper Questions (Paper 2 & Paper 4 Extended)"
                  : "All 19 Official Questions — Step-by-Step Guidance, Non-Calculator Solutions & Self-Mark Rubrics"}
              </h2>
              <p className={s.scoreLine}>
                {ws.structured.length} multi-part exam questions · <strong>{structEarned} / {structMarks} marks self-marked</strong>
              </p>
            </div>
          </header>

          <div className={s.list}>
            {ws.structured.map((sq) => (
              <MathStructuredCard
                key={`${ws.chapterNumber}-s-${sq.number}`}
                chapterNumber={ws.chapterNumber}
                question={sq}
                drafts={progress.drafts}
                selfMarks={progress.selfMarks}
                onDraftChange={(k, v) => setProgress((prev) => ({ ...prev, drafts: { ...prev.drafts, [k]: v } }))}
                onToggleSelfMark={(k) =>
                  setProgress((prev) => ({ ...prev, selfMarks: { ...prev.selfMarks, [k]: !prev.selfMarks[k] } }))
                }
              />
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}

function MathMcqCard({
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
  const audioId = `math-ws-${chapterNumber}-mcq-${q.number}`;
  const workedAudio = getNarrationText(audioId, "worksheet", 1);
  const dataHeaders =
    Array.isArray(q.tableHeaders) && q.tableHeaders.length > 0
      ? q.tableHeaders[0].toLowerCase() === "row"
        ? q.tableHeaders.slice(1)
        : q.tableHeaders
      : [];
  const isTableMcq =
    dataHeaders.length > 0 &&
    q.options.every((o) => Array.isArray(o.cols) && o.cols.length === dataHeaders.length);

  return (
    <li className={s.card}>
      <div className={s.qTop}>
        <span className={s.qBadge}>Q{q.number}</span>
        <span className={s.paperCode}>{q.paperCode}</span>
        <span className={s.sourceTag}>{q.sourceLabel}</span>
      </div>
      <p className={s.prompt}>{q.prompt}</p>
      <MathWorksheetFigure chapterNumber={chapterNumber} kind="mcq" number={q.number} />

      {isTableMcq ? (
        <div className={s.tableWrap} tabIndex={0} role="region" aria-label={`Cambridge table options for question ${q.number}`}>
          <table className={s.camTable}>
            <thead>
              <tr>
                <th scope="col">Row</th>
                {dataHeaders.map((h) => <th key={h} scope="col">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {q.options.map((opt) => {
                const isPicked = picked === opt.letter;
                const isCorrect = opt.letter === q.correct;
                const state = show && isCorrect ? "correct" : isPicked && !isCorrect ? "wrong" : isPicked ? "picked" : undefined;
                return (
                  <tr key={opt.letter} className={s.camTableRow} data-state={state} onClick={() => onPick(opt.letter)}>
                    <td>
                      <button
                        type="button"
                        className={s.tablePickBtn}
                        aria-pressed={isPicked}
                        data-state={state}
                        onClick={(e) => {
                          e.stopPropagation();
                          onPick(opt.letter);
                        }}
                      >
                        <span className={s.optLetter}>{opt.letter}</span>
                      </button>
                    </td>
                    {opt.cols!.map((cell, ci) => <td key={`${opt.letter}-${ci}`}>{cell}</td>)}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className={s.optGrid} role="group" aria-label={`Options for question ${q.number}`}>
          {q.options.map((opt) => {
            const isPicked = picked === opt.letter;
            const isCorrect = opt.letter === q.correct;
            const state = show && isCorrect ? "correct" : isPicked && !isCorrect ? "wrong" : undefined;
            return (
              <button key={opt.letter} type="button" className={s.optBtn} aria-pressed={isPicked} data-state={state} onClick={() => onPick(opt.letter)}>
                <span className={s.optLetter}>{opt.letter}</span>
                <span>{opt.text}</span>
              </button>
            );
          })}
        </div>
      )}

      {show && (
        <div className={s.feedback} data-tone={picked === null ? "info" : isRight ? "pass" : "fail"} role="status">
          <div className={s.feedbackHead}>
            {picked !== null ? (
              isRight ? (
                <><CheckCircle2 size={16} aria-hidden="true" /><span>Correct — {q.correct}!</span></>
              ) : (
                <><XCircle size={16} aria-hidden="true" /><span>Not quite — you picked {picked}; the answer is {q.correct}.</span></>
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
          Cambridge Worked Solution · Q{q.number}
        </summary>
        <div className={s.workedBody}>
          <p><strong>In plain English:</strong> {q.deep.inPlainEnglish}</p>
          <p><strong>Concept from zero:</strong> {q.deep.conceptFromZero}</p>
          <ol>{q.deep.steps.map((st) => <li key={st}>{st}</li>)}</ol>
          <p><strong>Why {q.correct} is right:</strong> {q.deep.whyRightAndWrong}</p>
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

function MathStructuredCard({
  chapterNumber,
  question: sq,
  drafts,
  selfMarks,
  onDraftChange,
  onToggleSelfMark,
}: {
  chapterNumber: number;
  question: BioStructuredQuestion;
  drafts: Record<string, string>;
  selfMarks: Record<string, boolean>;
  onDraftChange: (partKey: string, value: string) => void;
  onToggleSelfMark: (tickKey: string) => void;
}) {
  const audioId = `math-ws-${chapterNumber}-s-${sq.number}`;

  return (
    <article className={s.card}>
      <div className={s.qTop}>
        <span className={s.qBadge}>{chapterNumber === 51 ? `Question ${sq.number}` : `Structured Q${sq.number}`}</span>
        <span className={s.paperCode}>{sq.paperCode}</span>
        <span className={s.sourceTag}>[{sq.totalMarks} marks total]</span>
      </div>
      <h3 className={s.structTitle}>{sq.title}</h3>
      <p className={s.prompt}>{sq.stem}</p>
      <MathWorksheetFigure chapterNumber={chapterNumber} kind="structured" number={sq.number} />

      {sq.parts.map((part, idx) => {
        const partKey = `${sq.number}-${part.label}`;
        const partAudio = getNarrationText(audioId, "worksheet", idx + 1);
        const checkedCount = part.markScheme.reduce(
          (sum, _, ti) => sum + (selfMarks[`${partKey}-${ti}`] ? 1 : 0),
          0,
        );
        const earned = Math.min(checkedCount, part.marks);

        return (
          <div key={part.label} className={s.partCard}>
            <div className={s.partHead}>
              <span className={s.partLabel}>Part {part.label} · {part.commandWord}</span>
              <div className={s.partMarksRow}>
                {checkedCount > 0 && <span className={s.earnedBadge}>Self-marked: {earned}/{part.marks}</span>}
                <span className={s.partMarks}>[{part.marks} marks]</span>
              </div>
            </div>
            <p className={s.prompt}>{part.prompt}</p>
            <textarea
              className={s.scratch}
              aria-label={`Draft answer for Question ${sq.number} part ${part.label}`}
              placeholder="Write your working and geometric reasons here before checking the mark scheme..."
              value={drafts[partKey] ?? ""}
              onChange={(e) => onDraftChange(partKey, e.target.value)}
            />
            <details className={s.workedDrop}>
              <summary>
                <Lightbulb size={15} aria-hidden="true" />
                Cambridge Worked Solution &amp; Self-Mark Checklist · {part.label}
              </summary>
              <div className={s.workedBody}>
                <div
                  style={{
                    padding: "0.65rem 0.85rem",
                    borderRadius: "9px",
                    background: "color-mix(in srgb, var(--bio-teal) 8%, var(--color-surface))",
                    borderLeft: "3px solid var(--bio-teal)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.35rem",
                  }}
                >
                  <p><strong>Start from absolute zero (the big idea):</strong> {part.deep.conceptFromZero}</p>
                  <p><strong>Quick summary in plain English:</strong> {part.deep.inPlainEnglish}</p>
                </div>
                <div>
                  <p style={{ fontWeight: 800, marginBottom: "0.35rem", color: "var(--bio-teal)" }}>
                    Step-by-step walkthrough (every single tiny step):
                  </p>
                  <ol style={{ display: "flex", flexDirection: "column", gap: "0.42rem" }}>
                    {part.deep.steps.map((st) => <li key={st}>{st}</li>)}
                  </ol>
                </div>
                <div className={s.selfMarkBox}>
                  <div className={s.selfMarkHead}>
                    <strong>Mark Scheme Checklist — tick each point you wrote</strong>
                    <span className={s.selfMarkCount}>{earned} / {part.marks} marks</span>
                  </div>
                  <div className={s.markCheckList}>
                    {part.markScheme.map((tick, ti) => {
                      const tickKey = `${partKey}-${ti}`;
                      const isChecked = Boolean(selfMarks[tickKey]);
                      return (
                        <label key={tick} className={s.markCheckRow} data-checked={isChecked}>
                          <input type="checkbox" checked={isChecked} onChange={() => onToggleSelfMark(tickKey)} />
                          <span>{tick}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
                <p><strong>Model Answer:</strong> {part.finalAnswer}</p>
                <p><strong>Examiner trap:</strong> {part.deep.watchOut}</p>
                {partAudio && (
                  <div className={s.audioStrip}>
                    <LessonAudio lessonId={audioId} section="worksheet" step={idx + 1} text={partAudio} lang="en" />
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
