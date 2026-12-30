"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  ClipboardCheck,
  FileText,
  Headphones,
  HelpCircle,
  Lightbulb,
} from "lucide-react";
import { MathText } from "@/components/math/MathText";
import { LessonAudio } from "./StudyAudio";
import { ChemistryChapterDiagram } from "./ChemistryDiagrams";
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

  useEffect(() => {
    setOpenAnswers({});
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
            <a href={`#chem-lab-${guide.chapterNumber}`}>Interactive Lab</a>
            <a href={`#chem-prep-${guide.chapterNumber}`}>Exam Readiness</a>
            <a href={`#chem-summary-${guide.chapterNumber}`}>Summary</a>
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

      {/* NUMBERED COURSEBOOK SECTIONS WITH PER-SECTION FISH AUDIO */}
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
                      <ul className={s.reactionDecoder}>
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

                {sec.explain.map((para, pi) => (
                  <div key={pi}>
                    {sec.subheadings?.[pi] && (
                      <h4 className={s.subhead}>{sec.subheadings[pi]}</h4>
                    )}
                    <p className={s.bodyPara}>
                      <RichChemText text={para} />
                    </p>
                  </div>
                ))}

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
                                <td key={ci}>{cell}</td>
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
                    <div className={s.workedBar}>
                      Worked Example {sec.workedExample.number} · {sec.workedExample.title}
                    </div>
                    <div className={s.workedBody}>
                      <p className={s.workedProb}>
                        <RichChemText text={sec.workedExample.problem} />
                      </p>
                      <ol className={s.workedSteps}>
                        {sec.workedExample.steps.map((st) => (
                          <li key={st.heading}>
                            <strong>{st.heading}:</strong> <RichChemText text={st.body} />
                          </li>
                        ))}
                      </ol>
                      <p className={s.workedAns}>
                        <strong>Answer:</strong> {sec.workedExample.answer}
                      </p>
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
                    <div className={s.qBar}>
                      <HelpCircle size={15} aria-hidden="true" />
                      <span>Questions · Section {sec.section}</span>
                    </div>
                    <ul className={s.qList}>
                      {sec.quickQuestions.map((qq, qi) => {
                        const qKey = `${sec.section}-${qi}`;
                        const isOpen = Boolean(openAnswers[qKey]);
                        return (
                          <li key={qKey} className={s.qItem}>
                            <p className={s.qText}><RichChemText text={qq.q} /></p>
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
                    </ul>
                  </section>
                )}
              </div>

              {/* SIDEBAR: KEY WORDS + EXAMINER TIP */}
              <aside className={s.sideCol}>
                <div className={s.keywords}>
                  <div className={s.kwBar}>Key words</div>
                  <dl className={s.kwList}>
                    {sec.keyWords.map((kw) => (
                      <div key={kw.term} className={s.kwItem}>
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

      {/* INTERACTIVE CHAPTER SUMMARY CHECKLIST */}
      <section id={`chem-summary-${guide.chapterNumber}`} className={s.summary} aria-labelledby={`chem-sum-head-${id}`}>
        <div className={s.summaryBar}>
          <h3 id={`chem-sum-head-${id}`}>Chapter {guide.chapterNumber} Summary</h3>
          <span>{summaryDone} / {guide.summaryRows.length} confident ({summaryPct}%)</span>
        </div>
        <div className={s.prepProgress} aria-hidden="true">
          <div className={s.prepProgressFill} style={{ width: `${summaryPct}%` }} />
        </div>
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
