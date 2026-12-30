"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookmarkCheck,
  Calculator,
  Check,
  ChevronDown,
  ClipboardCheck,
  Eye,
  EyeOff,
  FileText,
  Flame,
  Headphones,
  HelpCircle,
  Lightbulb,
} from "lucide-react";
import { MathText } from "@/components/math/MathText";
import { LessonAudio } from "./StudyAudio";
import { ChemistryChapterDiagram, ChemistrySectionDiagram } from "./ChemistryDiagrams";
import { ChemistryChapterLab } from "./ChemistryLabs";
import { ChemistryChapterVideo, type ChemVideoChapter } from "./ChemistryVideo";
import { getNarrationText } from "@/lib/study-narration";
import { CHEMISTRY_COURSEBOOK_GUIDES } from "@/lib/data/g9-british-sem1/chemistry-coursebook-guide";
import { CHEMISTRY_BOOK_VISUALS } from "@/lib/data/g9-british-sem1/chemistry-book-visuals";
import s from "./BiologyChapter.module.css";

function RichChemText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\$[^$]+\$)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className={s.key}>
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code key={i} className={s.code}>
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("$") && part.endsWith("$")) {
          return <MathText key={i} text={part} />;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

export function ChemistryChapter({ id }: { id: string }) {
  const guide = CHEMISTRY_COURSEBOOK_GUIDES[id];
  const visuals = CHEMISTRY_BOOK_VISUALS[id];

  const [checkedSummary, setCheckedSummary] = useState<Record<number, boolean>>({});
  const [summaryFilter, setSummaryFilter] = useState<"all" | "core" | "extended" | "todo">("all");
  const [checkedPrep, setCheckedPrep] = useState<Record<number, boolean>>({});
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});
  const [memQuizMode, setMemQuizMode] = useState(false);
  const [memPeeked, setMemPeeked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setOpenAnswers({});
    setMemQuizMode(false);
    setMemPeeked({});
    try {
      const saved = localStorage.getItem(`cryonex:chem-summary:${id}`);
      setCheckedSummary(saved ? JSON.parse(saved) : {});
    } catch {
      setCheckedSummary({});
    }
    try {
      const savedPrep = localStorage.getItem(`cryonex:chem-prep:${id}`);
      setCheckedPrep(savedPrep ? JSON.parse(savedPrep) : {});
    } catch {
      setCheckedPrep({});
    }
  }, [id]);

  if (!guide) return null;

  function toggleSummary(idx: number) {
    setCheckedSummary((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      try {
        localStorage.setItem(`cryonex:chem-summary:${id}`, JSON.stringify(next));
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  }

  function markAllSummary(value: boolean) {
    const next: Record<number, boolean> = {};
    if (value) {
      guide.summaryRows.forEach((_, idx) => {
        next[idx] = true;
      });
    }
    setCheckedSummary(next);
    try {
      localStorage.setItem(`cryonex:chem-summary:${id}`, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  function togglePrep(idx: number) {
    setCheckedPrep((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      try {
        localStorage.setItem(`cryonex:chem-prep:${id}`, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  const summaryDone = guide.summaryRows.filter((_, i) => checkedSummary[i]).length;
  const summaryPct = Math.round((summaryDone / Math.max(1, guide.summaryRows.length)) * 100);
  const prepDone = guide.examPrep.filter((_, i) => checkedPrep[i]).length;

  return (
    <section className={s.spread} aria-label={`Chapter ${guide.chapterNumber}: ${guide.title}`}>
      {/* Cambridge IGCSE Chemistry 5th Edition Opener Spread */}
      <header className={s.opener}>
        {visuals?.hero && (
          <div className={s.openerHero}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={visuals.hero.src} alt={visuals.hero.alt} />
          </div>
        )}
        <div className={s.openerBand}>
          <div className={s.openerTop}>
            <span className={s.openerChapter}>Chapter {guide.chapterNumber}</span>
            <span className={s.openerMeta}>
              Cambridge 0620 · {guide.syllabusCode} · {guide.pages} · ~{guide.studyMinutes} min
            </span>
          </div>
          <h2 className={s.openerTitle}>{guide.title}</h2>
          <nav className={s.openerJumps} aria-label={`Jump to sections in Chapter ${guide.chapterNumber}`}>
            <a href={`#chem-video-${guide.chapterNumber}`}>Video Masterclass</a>
            <a href={`#chem-diagram-${guide.chapterNumber}`}>Visual Diagrams</a>
            {guide.sections.map((sec) => (
              <a key={sec.section} href={`#chem-sec-${sec.section.replace(".", "-")}`}>
                <b>{sec.section}</b> {sec.title}
              </a>
            ))}
            {guide.formulaDeepDive && guide.formulaDeepDive.length > 0 && (
              <a href={`#chem-formulas-${guide.chapterNumber}`}>Formula Breakdown</a>
            )}
            {guide.mustMemorise && guide.mustMemorise.length > 0 && (
              <a href={`#chem-memorise-${guide.chapterNumber}`}>100% Exam Memorise</a>
            )}
            <a href={`#chem-lab-${guide.chapterNumber}`}>Interactive Lab</a>
            <a href={`#chem-prep-${guide.chapterNumber}`}>Exam Readiness</a>
            <a href={`#chem-summary-${guide.chapterNumber}`}>Chapter Summary</a>
          </nav>
        </div>
      </header>

      {/* IN THIS CHAPTER YOU WILL */}
      <section className={s.objectives} aria-labelledby={`chem-obj-${id}`}>
        <div className={s.objectivesBar}>
          <h3 id={`chem-obj-${id}`}>In this chapter you will:</h3>
          <span className={s.pill}>Cambridge IGCSE 0620 · 5th Ed.</span>
        </div>
        <ul className={s.objList}>
          {guide.coreObjectives.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {guide.extendedObjectives.length > 0 && (
          <div className={s.extendedStrip}>
            <span className={s.extBadge} aria-label="Extended syllabus">
              &rsaquo; Extended
            </span>
            <ul>
              {guide.extendedObjectives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* GETTING STARTED */}
      <section className={s.gettingStarted} aria-labelledby={`chem-gs-${id}`}>
        <div className={s.gsBar}>Getting started</div>
        <div className={s.gsBody}>
          <h4 id={`chem-gs-${id}`}>{guide.gettingStarted.hookTitle}</h4>
          <p>
            <RichChemText text={guide.gettingStarted.story} />
          </p>
          <p className={s.gsTakeaway}>
            <Lightbulb size={16} aria-hidden="true" />
            <span>
              <RichChemText text={guide.gettingStarted.takeaway} />
            </span>
          </p>
        </div>
      </section>

      {/* DEDICATED VIDEO EXPLANATION MASTERCLASS (Ch. 3, 4 & 5) */}
      {(guide.chapterNumber === 3 || guide.chapterNumber === 4 || guide.chapterNumber === 5) && (
        <ChemistryChapterVideo chapter={guide.chapterNumber as ChemVideoChapter} />
      )}

      {/* INTERACTIVE CAMBRIDGE VISUAL DIAGRAMS */}
      <ChemistryChapterDiagram chapterNumber={guide.chapterNumber} />

      {/* NUMBERED COURSEBOOK SECTIONS WITH PER-SECTION FISH AUDIO + INLINE VISUALS + LESSON SUMMARY */}
      {guide.sections.map((sec, secIdx) => {
        const sectionAudioText = getNarrationText(id, "chapter", secIdx + 1);
        return (
          <section
            key={sec.section}
            id={`chem-sec-${sec.section.replace(".", "-")}`}
            className={s.sectionSpread}
          >
            <div className={s.secHeader}>
              <h3 className={s.secHeading}>
                <span className={s.secNum}>{sec.section}</span> {sec.title}
              </h3>
            </div>

            {sectionAudioText && (
              <div className={s.secAudio}>
                <div className={s.secAudioLabel}>
                  <Headphones size={14} aria-hidden="true" />
                  <span>Listen to Section {sec.section} ({sec.title}) · Fish Audio / Voice</span>
                </div>
                <LessonAudio
                  lessonId={id}
                  section="chapter"
                  step={secIdx + 1}
                  text={sectionAudioText}
                  lang="en"
                />
              </div>
            )}

            <div className={s.twoCol}>
              <div className={s.mainCol}>
                <div className={s.easyHook}>
                  <p><RichChemText text={sec.easyHook} /></p>
                  {sec.analogy && (
                    <p className={s.analogy}>
                      <strong>Analogy</strong> <RichChemText text={sec.analogy} />
                    </p>
                  )}
                </div>

                {/* Per-Section Dedicated Visual Micro-Diagram */}
                <ChemistrySectionDiagram section={sec.section} />

                {sec.stepChain && (
                  <div className={s.chainCard} role="region" aria-label={sec.stepChain.title}>
                    <div className={s.chainHead}>{sec.stepChain.title}</div>
                    <ol className={s.chainGrid}>
                      {sec.stepChain.steps.map((st, ci) => (
                        <li key={st.label} className={s.chainStep}>
                          <span className={s.chainNum}>{ci + 1}</span>
                          <div>
                            <strong>{st.label}</strong>
                            <p>{st.detail}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {sec.reactionCards?.map((card) => (
                  <div key={card.title} className={s.reactionCard}>
                    <div className={s.reactionBar}>{card.title}</div>
                    <div className={s.reactionBody}>
                      <p className={s.reactionWords}>{card.words}</p>
                      {card.latex && (
                        <div className={s.reactionMath}>
                          <MathText text={card.latex} />
                        </div>
                      )}
                      <ul className={s.reactionList}>
                        {card.decoder.map((d) => (
                          <li key={d}><RichChemText text={d} /></li>
                        ))}
                      </ul>
                      <p className={s.reactionWhy}>
                        <strong>Why it matters:</strong> <RichChemText text={card.whyItMatters} />
                      </p>
                    </div>
                  </div>
                ))}

                {/* Subheaded Explanation Beats */}
                <div className={s.beats}>
                  {sec.explain.map((para, pi) => (
                    <div key={pi} className={s.beat}>
                      {sec.subheadings?.[pi] && (
                        <h4 className={s.subheading}>{sec.subheadings[pi]}</h4>
                      )}
                      <p className={s.para}>
                        <RichChemText text={para} />
                      </p>
                    </div>
                  ))}
                </div>

                {sec.comparisonTable && (
                  <div className={s.tableCard}>
                    <div className={s.tableBar}>{sec.comparisonTable.title}</div>
                    <div
                      className={s.tableScroll}
                      tabIndex={0}
                      role="region"
                      aria-label={sec.comparisonTable.title}
                    >
                      <table className={s.table}>
                        <thead>
                          <tr>
                            {sec.comparisonTable.headers.map((h) => (
                              <th key={h} scope="col">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sec.comparisonTable.rows.map((row, ri) => (
                            <tr key={ri}>
                              {row.map((cell, ci) => (
                                <td key={ci}>{ci === 0 ? <strong>{cell}</strong> : cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {sec.workedExample && (
                  <div className={s.worked}>
                    <div className={s.workedTab}>
                      Worked example {sec.workedExample.number} · {sec.workedExample.title}
                    </div>
                    <div className={s.workedBody}>
                      <p className={s.workedProblem}>
                        <RichChemText text={sec.workedExample.problem} />
                      </p>
                      <ol className={s.workedSteps}>
                        {sec.workedExample.steps.map((st) => (
                          <li key={st.heading}>
                            <strong>{st.heading}</strong>
                            <p><RichChemText text={st.body} /></p>
                          </li>
                        ))}
                      </ol>
                      <div className={s.workedAnswer}>
                        <strong>Model Mark-Scheme Answer</strong>
                        <p>{sec.workedExample.answer}</p>
                      </div>
                    </div>
                  </div>
                )}

                {sec.markSchemeTraps && sec.markSchemeTraps.length > 0 && (
                  <section className={s.traps} aria-label={`Mark scheme traps for section ${sec.section}`}>
                    <h4>Mark scheme traps <span>One-mark practice</span></h4>
                    {sec.markSchemeTraps.map(({ wrong, right, why }) => (
                      <div key={wrong} className={s.trap}>
                        <p><strong>Don’t write</strong> {wrong}</p>
                        <p><strong>Write [B1]</strong> {right}</p>
                        <p><strong>Why</strong> {why}</p>
                      </div>
                    ))}
                  </section>
                )}

                {sec.quickQuestions && sec.quickQuestions.length > 0 && (
                  <section className={s.questions} aria-label={`Quick questions for section ${sec.section}`}>
                    <h4 className={s.questionsHead}>
                      <HelpCircle size={15} aria-hidden="true" />
                      <span>Questions · Check your understanding (Section {sec.section})</span>
                    </h4>
                    <ol className={s.questionsList}>
                      {sec.quickQuestions.map((qq, qi) => {
                        const qKey = `${sec.section}-${qi}`;
                        const isOpen = Boolean(openAnswers[qKey]);
                        return (
                          <li key={qKey}>
                            <p className={s.qPrompt}><RichChemText text={qq.q} /></p>
                            <button
                              type="button"
                              className={s.qToggle}
                              aria-expanded={isOpen}
                              onClick={() =>
                                setOpenAnswers((prev) => ({ ...prev, [qKey]: !prev[qKey] }))
                              }
                            >
                              {isOpen ? "Hide answer" : "Show answer"}
                              <ChevronDown size={14} aria-hidden="true" className={isOpen ? s.rot : undefined} />
                            </button>
                            {isOpen && (
                              <p className={s.qAnswer}><RichChemText text={qq.a} /></p>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  </section>
                )}

                {/* Per-Lesson 30-Second Summary Card */}
                {sec.lessonSummary && (
                  <aside className={s.lessonSumCard} aria-label={`Lesson ${sec.section} summary`}>
                    <div className={s.lessonSumHead}>
                      <BookmarkCheck size={15} aria-hidden="true" />
                      <span>{sec.lessonSummary.title ?? `Lesson ${sec.section} Summary`}</span>
                    </div>
                    <ul className={s.lessonSumList}>
                      {sec.lessonSummary.bullets.map((bullet) => (
                        <li key={bullet}><RichChemText text={bullet} /></li>
                      ))}
                    </ul>
                    <p className={s.lessonSumGold}>
                      <strong>Exam Golden Rule:</strong> <RichChemText text={sec.lessonSummary.goldenRule} />
                    </p>
                  </aside>
                )}
              </div>

              {/* STICKY MARGIN RAIL: Burnt-Orange Key Words + Examiner Tip */}
              <aside className={s.marginRail} aria-label={`Margin notes for section ${sec.section}`}>
                <div className={s.keywords}>
                  <div className={s.keywordsHead}>Key words</div>
                  <dl>
                    {sec.keyWords.map((kw) => (
                      <div key={kw.term}>
                        <dt>{kw.term}</dt>
                        <dd>{kw.meaning}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className={s.examTip}>
                  <div className={s.tipHead}>
                    <AlertTriangle size={14} aria-hidden="true" />
                    <span>Examiner tip</span>
                  </div>
                  <p><RichChemText text={sec.examTip} /></p>
                </div>
              </aside>
            </div>
          </section>
        );
      })}

      {/* FULL FORMULA-BY-FORMULA EXPLAINER */}
      {guide.formulaDeepDive && guide.formulaDeepDive.length > 0 && (
        <section
          id={`chem-formulas-${guide.chapterNumber}`}
          className={s.formulaDeck}
          aria-labelledby={`chem-form-head-${id}`}
        >
          <div className={s.formulaDeckBar}>
            <div className={s.formulaDeckTitle}>
              <Calculator size={17} aria-hidden="true" />
              <div>
                <h3 id={`chem-form-head-${id}`}>
                  Every Formula &amp; Rule Explained Fully · Chapter {guide.chapterNumber}
                </h3>
                <p>
                  Every symbol, exact unit, algebraic rearrangement, when to use it, worked example, and #1 exam trap.
                </p>
              </div>
            </div>
            <span className={s.pill}>{guide.formulaDeepDive.length} formulas decoded</span>
          </div>

          <div className={s.formulaList}>
            {guide.formulaDeepDive.map((item) => (
              <article key={item.name} className={s.formulaCard}>
                <header className={s.formulaCardHead}>
                  <h4>{item.name}</h4>
                  <span className={s.formulaTier}>{item.tier}</span>
                </header>

                <div className={s.formulaEqBox}>
                  <MathText text={item.latex} />
                  <p className={s.formulaPlain}>{item.plainEquation}</p>
                </div>

                <div className={s.formulaTwoCol}>
                  <div>
                    <h5 className={s.formulaSub}>What every symbol means</h5>
                    <ul className={s.formulaSymList}>
                      {item.symbols.map((sym) => (
                        <li key={sym.symbol}>
                          <code className={s.code}>{sym.symbol}</code>{" "}
                          <span>{sym.meaning}</span>{" "}
                          <em className={s.formulaUnit}>({sym.unit})</em>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className={s.formulaSub}>Rearrangements &amp; shortcuts</h5>
                    <ul className={s.formulaRearrList}>
                      {item.rearrangements.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className={s.formulaMetaGrid}>
                  <p className={s.formulaWhen}>
                    <strong>When to use:</strong> {item.whenToUse}
                  </p>
                  <p className={s.formulaWorked}>
                    <strong>Worked example:</strong> {item.workedMini}
                  </p>
                  <p className={s.formulaTrap}>
                    <AlertTriangle size={14} aria-hidden="true" />
                    <span><strong>Exam trap:</strong> {item.trap}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 100% ON THE EXAM · MUST-MEMORISE VAULT (WITH ACTIVE-RECALL QUIZ BLUR) */}
      {guide.mustMemorise && guide.mustMemorise.length > 0 && (
        <section
          id={`chem-memorise-${guide.chapterNumber}`}
          className={s.memVault}
          aria-labelledby={`chem-mem-head-${id}`}
        >
          <div className={s.memVaultBar}>
            <div className={s.memVaultTitle}>
              <Flame size={17} aria-hidden="true" />
              <div>
                <h3 id={`chem-mem-head-${id}`}>
                  100% On the Exam · Must-Memorise Vault (Chapter {guide.chapterNumber})
                </h3>
                <p>
                  Exact Cambridge 0620 definitions, ions, equations &amp; traps that appear on almost every past paper — drill with Quiz Blur!
                </p>
              </div>
            </div>
            <button
              type="button"
              className={s.memQuizBtn}
              aria-pressed={memQuizMode}
              onClick={() => {
                setMemQuizMode((v) => !v);
                setMemPeeked({});
              }}
            >
              {memQuizMode ? <Eye size={14} aria-hidden="true" /> : <EyeOff size={14} aria-hidden="true" />}
              <span>{memQuizMode ? "Reveal all facts" : "Quiz blur mode"}</span>
            </button>
          </div>

          <div className={s.memVaultBody}>
            {guide.mustMemorise.map((group) => (
              <div key={group.category} className={s.memGroup}>
                <div className={s.memGroupHead}>
                  <h4>{group.category}</h4>
                  <span className={s.memGroupBadge}>{group.badge}</span>
                </div>
                <div className={s.memGrid}>
                  {group.items.map((item) => {
                    const key = `${group.category}-${item.label}`;
                    const masked = memQuizMode && !memPeeked[key];
                    return (
                      <div
                        key={key}
                        className={s.memCard}
                        data-masked={masked ? "true" : undefined}
                        role={memQuizMode ? "button" : undefined}
                        tabIndex={memQuizMode ? 0 : undefined}
                        aria-expanded={memQuizMode ? !masked : undefined}
                        onClick={
                          memQuizMode
                            ? () => setMemPeeked((prev) => ({ ...prev, [key]: !prev[key] }))
                            : undefined
                        }
                        onKeyDown={
                          memQuizMode
                            ? (e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  setMemPeeked((prev) => ({ ...prev, [key]: !prev[key] }));
                                }
                              }
                            : undefined
                        }
                      >
                        <div className={s.memCardHead}>
                          <strong>{item.label}</strong>
                          {item.extended && <span className={s.masterExt}>Ext</span>}
                        </div>
                        <p className={masked ? `${s.memFact} ${s.memBlur}` : s.memFact}>
                          <RichChemText text={item.fact} />
                        </p>
                        {item.hint && !masked && (
                          <p className={s.memHint}><RichChemText text={item.hint} /></p>
                        )}
                        {masked && <span className={s.memTapHint}>Tap to reveal</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* INTERACTIVE CHEMISTRY LAB */}
      <section id={`chem-lab-${guide.chapterNumber}`} className={s.labSection}>
        <ChemistryChapterLab id={id} />
      </section>

      {/* EXAM READINESS TRAINER */}
      <section id={`chem-prep-${guide.chapterNumber}`} className={s.prep} aria-labelledby={`chem-prep-head-${id}`}>
        <div className={s.prepBar}>
          <span className={s.prepTitle}>
            <ClipboardCheck size={16} aria-hidden="true" />
            <h3 id={`chem-prep-head-${id}`}>
              Exam &amp; Worksheet Readiness · Chapter {guide.chapterNumber}
            </h3>
          </span>
          <div className={s.prepMeta}>
            <span className={s.pill}>{prepDone} / {guide.examPrep.length} ready</span>
            <Link href={`/chemistry/worksheets#chapter-${guide.chapterNumber}`} className={s.prepJump}>
              Open Ch. {guide.chapterNumber} Worksheet <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className={s.prepProgress} aria-hidden="true">
          <div className={s.prepProgressFill} style={{ width: `${Math.round((prepDone / Math.max(1, guide.examPrep.length)) * 100)}%` }} />
        </div>
        <p className={s.prepIntro}>
          Each mastery card below maps directly to real Cambridge 0620 Paper 2 &amp; Paper 4 Extended questions for Chapter {guide.chapterNumber}. Walk through the mark-scheme recipe, test yourself on the warm-up, and tick <strong>Got it</strong>.
        </p>
        <div className={s.prepList}>
          {guide.examPrep.map((item, idx) => {
            const done = Boolean(checkedPrep[idx]);
            const warmKey = `chem-warm-${id}-${idx}`;
            const warmOpen = Boolean(openAnswers[warmKey]);
            return (
              <article key={item.pattern} className={s.prepCard} data-done={done ? "true" : undefined}>
                <div className={s.prepCardHead}>
                  <span className={s.prepTag}>{item.tag}</span>
                  <button type="button" className={s.doneBtn} aria-pressed={done} onClick={() => togglePrep(idx)}>
                    <Check size={13} strokeWidth={2.8} aria-hidden="true" />
                    <span>{done ? "Ready!" : "Got it"}</span>
                  </button>
                </div>
                <h4 className={s.prepPattern}>{item.pattern}</h4>
                <ol className={s.prepSteps}>
                  {item.steps.map((st, si) => <li key={si}>{st}</li>)}
                </ol>
                <div className={s.prepPhrase}><strong>Model phrasing:</strong> {item.modelPhrase}</div>
                <div className={s.prepTrap}>
                  <AlertTriangle size={14} aria-hidden="true" />
                  <span><strong>Watch out:</strong> <RichChemText text={item.watchOut} /></span>
                </div>
                <div className={s.prepWarmup}>
                  <div className={s.prepWarmupTop}>
                    <span className={s.prepWarmupLabel}>Instant warm-up check</span>
                    <button
                      type="button"
                      className={s.qToggle}
                      aria-expanded={warmOpen}
                      onClick={() => setOpenAnswers((prev) => ({ ...prev, [warmKey]: !prev[warmKey] }))}
                    >
                      {warmOpen ? "Hide answer" : "Check answer"}
                      <ChevronDown size={14} aria-hidden="true" className={warmOpen ? s.rot : undefined} />
                    </button>
                  </div>
                  <p className={s.prepWarmupQ}>{item.warmUp.q}</p>
                  {warmOpen && <p className={s.qAnswer}><RichChemText text={item.warmUp.a} /></p>}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ONE-PAGE CHAPTER SUMMARY OVERVIEW + INTERACTIVE CHECKLIST */}
      <section id={`chem-summary-${guide.chapterNumber}`} className={s.summary} aria-labelledby={`chem-sum-head-${id}`}>
        <div className={s.summaryBar}>
          <h3 id={`chem-sum-head-${id}`}>Chapter {guide.chapterNumber} Summary</h3>
          <span>{summaryDone} / {guide.summaryRows.length} confident ({summaryPct}%)</span>
        </div>
        <div className={s.prepProgress} aria-hidden="true">
          <div className={s.prepProgressFill} style={{ width: `${summaryPct}%` }} />
        </div>

        {guide.chapterSummaryCard && (
          <div className={s.chapOverview}>
            <p className={s.chapOverviewBig}>
              <RichChemText text={guide.chapterSummaryCard.bigPicture} />
            </p>
            {guide.chapterSummaryCard.keyEquations && guide.chapterSummaryCard.keyEquations.length > 0 && (
              <div className={s.chapOverviewEqs}>
                {guide.chapterSummaryCard.keyEquations.map((eq) => (
                  <span key={eq}>{eq}</span>
                ))}
              </div>
            )}
            <div className={s.chapOverviewGrid}>
              {guide.chapterSummaryCard.lessonLinks.map((ll) => (
                <a
                  key={ll.section}
                  href={`#chem-sec-${ll.section.replace(".", "-")}`}
                  className={s.chapOverviewItem}
                >
                  <div>
                    <span className={s.chapOverviewSec}>{ll.section}</span>
                    <strong>{ll.title}</strong>
                  </div>
                  <p>{ll.takeaway}</p>
                </a>
              ))}
            </div>
          </div>
        )}

        <div className={s.summaryControls}>
          <div className={s.summaryFilters} role="group" aria-label="Filter summary checklist">
            {(
              [
                { id: "all", label: "All" },
                { id: "core", label: "Core" },
                { id: "extended", label: "Extended" },
                { id: "todo", label: "To review" },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={summaryFilter === f.id}
                className={s.summaryFilterBtn}
                onClick={() => setSummaryFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={s.summaryActionBtn}
            onClick={() => markAllSummary(summaryDone < guide.summaryRows.length)}
          >
            {summaryDone < guide.summaryRows.length ? "Mark all confident" : "Reset checklist"}
          </button>
        </div>
        <ul className={s.summaryList}>
          {guide.summaryRows.map((row, idx) => {
            const done = Boolean(checkedSummary[idx]);
            if (summaryFilter === "core" && row.extended) return null;
            if (summaryFilter === "extended" && !row.extended) return null;
            if (summaryFilter === "todo" && done) return null;
            return (
              <li key={row.text} data-extended={row.extended ? "true" : undefined} data-done={done ? "true" : undefined}>
                <button type="button" aria-pressed={done} onClick={() => toggleSummary(idx)} className={s.summaryRow}>
                  <span className={s.checkBox} aria-hidden="true">{done && <Check size={13} strokeWidth={2.8} />}</span>
                  <span className={s.summaryText}>{row.text}</span>
                  {row.extended && <span className={s.extTag}>Extended</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* DEDICATED CHEMISTRY WORKSHEET CTA */}
      <section className={s.cta} aria-label={`Chapter ${guide.chapterNumber} past-paper worksheet`}>
        <div>
          <h3>Chapter {guide.chapterNumber} Past-Paper Worksheet (0620)</h3>
          <p>
            Practice Cambridge IGCSE 0620 MCQs and Paper 4 Extended Structured questions for Chapter {guide.chapterNumber} — with step-by-step Worked Solutions, self-marking rubric ticks, and Fish Audio narration.
          </p>
        </div>
        <Link href={`/chemistry/worksheets#chapter-${guide.chapterNumber}`} className={s.ctaBtn}>
          <FileText size={16} aria-hidden="true" />
          Open Ch. {guide.chapterNumber} Worksheet
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </section>
    </section>
  );
}
