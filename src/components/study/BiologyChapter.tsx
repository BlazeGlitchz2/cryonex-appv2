"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  ClipboardCheck,
  FileText,
  FlaskConical,
  Headphones,
  HelpCircle,
  Lightbulb,
  Maximize2,
  X,
} from "lucide-react";
import { MathText } from "@/components/math/MathText";
import { LessonAudio } from "./StudyAudio";
import { BiologyChapterLab } from "./BiologyLabs";
import { BiologyChapterVideo, type BioVideoChapter } from "./BiologyVideo";
import { BiologyChapterDiagram } from "./BiologyDiagrams";
import { getNarrationText } from "@/lib/study-narration";
import { BIOLOGY_COURSEBOOK_GUIDES } from "@/lib/data/g9-british-sem1/biology-coursebook-guide";
import {
  BIOLOGY_BOOK_VISUALS,
  type BiologyBookFigure,
} from "@/lib/data/g9-british-sem1/biology-book-visuals";
import s from "./BiologyChapter.module.css";

function RichBioText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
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
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

type ZoomFigure = {
  src: string;
  figure: string;
  caption: string;
  paperFrame?: boolean;
};

function BioFigurePlate({
  fig,
  onZoom,
}: {
  fig: BiologyBookFigure;
  onZoom: (target: ZoomFigure) => void;
}) {
  const [missing, setMissing] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setMissing(true);
    }
  }, [fig]);

  if (missing) return null;

  return (
    <figure
      className={[
        s.plate,
        fig.paperFrame ? s.platePaper : "",
        fig.wide ? s.plateWide : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <button
        type="button"
        className={s.plateStage}
        onClick={() =>
          onZoom({
            src: fig.src,
            figure: fig.figure,
            caption: fig.caption,
            paperFrame: fig.paperFrame,
          })
        }
        aria-label={`Enlarge ${fig.figure}: ${fig.caption}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={fig.src}
          alt={`${fig.figure} — ${fig.caption}`}
          loading="lazy"
          onError={() => setMissing(true)}
        />
      </button>
      <figcaption className={s.plateCap}>
        <span>
          <b>{fig.figure}:</b> {fig.caption}
        </span>
        <button
          type="button"
          className={s.zoomBtn}
          onClick={() =>
            onZoom({
              src: fig.src,
              figure: fig.figure,
              caption: fig.caption,
              paperFrame: fig.paperFrame,
            })
          }
          aria-label={`Zoom ${fig.figure}`}
        >
          <Maximize2 size={13} aria-hidden="true" />
          <span>Zoom</span>
        </button>
      </figcaption>
    </figure>
  );
}

export function BiologyChapter({ id }: { id: string }) {
  const guide = BIOLOGY_COURSEBOOK_GUIDES[id];
  const visuals = BIOLOGY_BOOK_VISUALS[id];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);
  const lightboxTitleId = useId();

  const [zoomed, setZoomed] = useState<ZoomFigure | null>(null);
  const [checkedSummary, setCheckedSummary] = useState<Record<number, boolean>>({});
  const [summaryFilter, setSummaryFilter] = useState<"all" | "core" | "extended" | "todo">("all");
  const [checkedPrep, setCheckedPrep] = useState<Record<number, boolean>>({});
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (zoomed) {
      if (!dlg.open) dlg.showModal?.();
    } else if (dlg.open) {
      dlg.close?.();
    }
  }, [zoomed]);

  useEffect(() => {
    setOpenAnswers({});
    try {
      const saved = localStorage.getItem(`cryonex:bio-summary:${id}`);
      setCheckedSummary(saved ? JSON.parse(saved) : {});
    } catch {
      setCheckedSummary({});
    }
    try {
      const savedPrep = localStorage.getItem(`cryonex:bio-prep:${id}`);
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
        localStorage.setItem(`cryonex:bio-summary:${id}`, JSON.stringify(next));
      } catch {
        // Ignore private browsing storage restrictions.
      }
      return next;
    });
  }

  function togglePrep(idx: number) {
    setCheckedPrep((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      try {
        localStorage.setItem(`cryonex:bio-prep:${id}`, JSON.stringify(next));
      } catch {
        // Ignore private browsing storage restrictions.
      }
      return next;
    });
  }

  function isPointerOutside(e: React.PointerEvent<HTMLDialogElement>) {
    const dlg = dialogRef.current;
    if (!dlg) return false;
    const r = dlg.getBoundingClientRect();
    return (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    );
  }

  const summaryDone = guide.summaryRows.filter((_, i) => checkedSummary[i]).length;
  const summaryPct = Math.round((summaryDone / Math.max(1, guide.summaryRows.length)) * 100);
  const prepDone = guide.examPrep.filter((_, i) => checkedPrep[i]).length;

  function markAllSummary(value: boolean) {
    const next: Record<number, boolean> = {};
    if (value) {
      guide.summaryRows.forEach((_, idx) => {
        next[idx] = true;
      });
    }
    setCheckedSummary(next);
    try {
      localStorage.setItem(`cryonex:bio-summary:${id}`, JSON.stringify(next));
    } catch {
      // Ignore private browsing storage restrictions.
    }
  }

  return (
    <section className={s.spread} aria-label={`Chapter ${guide.chapterNumber}: ${guide.title}`}>
      {/* Cambridge IGCSE Biology 4th Edition Opener Spread */}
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
              Cambridge 0610 · {guide.syllabusCode} · {guide.pages} · ~{guide.studyMinutes} min
            </span>
          </div>
          <h2 className={s.openerTitle}>{guide.title}</h2>
          <nav className={s.openerJumps} aria-label={`Jump to sections in Chapter ${guide.chapterNumber}`}>
            {(guide.chapterNumber === 4 || guide.chapterNumber === 5 || guide.chapterNumber === 6 || guide.chapterNumber === 7) && (
              <a href={`#bio-video-${guide.chapterNumber}`}>Video Masterclass</a>
            )}
            <a href={`#bio-diagram-${guide.chapterNumber}`}>Visual Diagrams</a>
            {guide.sections.map((sec) => (
              <a key={sec.section} href={`#bio-sec-${sec.section.replace(".", "-")}`}>
                <b>{sec.section}</b> {sec.title}
              </a>
            ))}
            <a href={`#bio-lab-${guide.chapterNumber}`}>Interactive Lab</a>
            <a href={`#bio-prep-${guide.chapterNumber}`}>Exam Readiness</a>
            <a href={`#bio-summary-${guide.chapterNumber}`}>Summary</a>
          </nav>
        </div>
      </header>

      {/* IN THIS CHAPTER YOU WILL (Core + Extended Strip) */}
      <section className={s.objectives} aria-labelledby={`bio-obj-${id}`}>
        <div className={s.objectivesBar}>
          <h3 id={`bio-obj-${id}`}>In this chapter you will:</h3>
          <span className={s.pill}>Cambridge IGCSE 0610 · 4th Ed.</span>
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
      <section className={s.gettingStarted} aria-labelledby={`bio-gs-${id}`}>
        <div className={s.gsBar}>Getting started</div>
        <div className={s.gsBody}>
          <h4 id={`bio-gs-${id}`}>{guide.gettingStarted.hookTitle}</h4>
          <p>
            <RichBioText text={guide.gettingStarted.story} />
          </p>
          {visuals?.gettingStarted && (
            <div className={`${s.inlineFigs} ${s.figsSingle}`}>
              {(Array.isArray(visuals.gettingStarted)
                ? visuals.gettingStarted
                : [visuals.gettingStarted]
              ).map((gsFig, gi) => (
                <BioFigurePlate key={`gs-${gi}`} fig={gsFig} onZoom={setZoomed} />
              ))}
            </div>
          )}
          <p className={s.gsTakeaway}>
            <Lightbulb size={16} aria-hidden="true" />
            <span>
              <RichBioText text={guide.gettingStarted.takeaway} />
            </span>
          </p>
        </div>
      </section>

      {/* DEDICATED VIDEO EXPLANATION MASTERCLASS (Ch. 4, 5, 6 & 7) */}
      {(guide.chapterNumber === 4 || guide.chapterNumber === 5 || guide.chapterNumber === 6 || guide.chapterNumber === 7) && (
        <BiologyChapterVideo chapter={guide.chapterNumber as BioVideoChapter} />
      )}

      {/* INTERACTIVE CAMBRIDGE VISUAL DIAGRAMS */}
      <BiologyChapterDiagram chapterNumber={guide.chapterNumber} />

      {/* NUMBERED COURSEBOOK SECTIONS WITH PER-SECTION FISH AUDIO + 2-COL SPREAD */}
      {guide.sections.map((sec, secIdx) => {
        const secFigs = visuals?.sections[sec.section] ?? [];
        const byPara = new Map<number, BiologyBookFigure[]>();
        const unpinned: BiologyBookFigure[] = [];
        for (const f of secFigs) {
          if (typeof f.afterParagraph === "number" && f.afterParagraph < sec.explain.length) {
            const arr = byPara.get(f.afterParagraph) ?? [];
            arr.push(f);
            byPara.set(f.afterParagraph, arr);
          } else {
            unpinned.push(f);
          }
        }
        const sectionAudioText = getNarrationText(id, "chapter", secIdx + 1);

        return (
          <section
            key={sec.section}
            id={`bio-sec-${sec.section.replace(".", "-")}`}
            className={s.sectionSpread}
          >
            <div className={s.secHeader}>
              <h3 className={s.secHeading}>
                <span className={s.secNum}>{sec.section}</span> {sec.title}
              </h3>
            </div>

            {/* Per-section Fish Audio narration bar */}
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
              {/* MAIN TEXTBOOK COLUMN */}
              <div className={s.mainCol}>
                <div className={s.easyHook}>
                  <p><RichBioText text={sec.easyHook} /></p>
                  {sec.analogy && (
                    <p className={s.analogy}>
                      <strong>Analogy</strong> <RichBioText text={sec.analogy} />
                    </p>
                  )}
                </div>

                {/* Plain-English Step-by-Step Visual Mental Model */}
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

                {/* Reagent Colour-Swatch Strip (e.g. 5 Food Tests or Hydrogencarbonate Indicator) */}
                {sec.swatchCard && (
                  <div className={s.swatchCard} role="region" aria-label={sec.swatchCard.title}>
                    <div className={s.swatchBar}>
                      <strong>{sec.swatchCard.title}</strong>
                      {sec.swatchCard.subtitle && <small>{sec.swatchCard.subtitle}</small>}
                    </div>
                    <div className={s.swatchGrid}>
                      {sec.swatchCard.items.map((item) => (
                        <div key={item.label} className={s.swatchItem}>
                          <div className={s.swatchTop}>
                            <strong>{item.label}</strong>
                            <span className={s.swatchCond}>{item.condition}</span>
                          </div>
                          <span className={s.swatchReagent}>{item.reagent}</span>
                          <div className={s.swatchFlow}>
                            <span className={s.swatchPill}>
                              <span className={s.swatchDot} style={{ background: item.fromHex }} />
                              {item.fromColorName}
                            </span>
                            <span aria-hidden="true">→</span>
                            <span className={s.swatchPill}>
                              <span className={s.swatchDot} style={{ background: item.toHex }} />
                              {item.toColorName}
                            </span>
                          </div>
                          <p className={s.swatchNote}>{item.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Reaction / Formula Decoder Cards */}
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
                        {card.decoder.map((line) => (
                          <li key={line}>
                            <RichBioText text={line} />
                          </li>
                        ))}
                      </ul>
                      <p className={s.reactionWhy}>
                        <strong>Why it matters:</strong> <RichBioText text={card.whyItMatters} />
                      </p>
                      {card.tinyExample && (
                        <p className={s.reactionEx}>
                          <strong>Worked check:</strong> {card.tinyExample}
                        </p>
                      )}
                    </div>
                  </div>
                ))}

                {/* Subheaded Explanation Beats + Interleaved HD Cambridge Figures */}
                <div className={s.beats}>
                  {sec.explain.map((para, idx) => {
                    const sub = sec.subheadings?.[idx];
                    const attached = byPara.get(idx) ?? [];
                    return (
                      <div key={idx} className={s.beat}>
                        {sub && <h4 className={s.subheading}>{sub}</h4>}
                        <p className={s.para}>
                          <RichBioText text={para} />
                        </p>
                        {attached.length > 0 && (
                          <div
                            className={`${s.inlineFigs} ${
                              attached.length === 1 || attached.every((a) => a.wide)
                                ? s.figsSingle
                                : s.figsPair
                            }`}
                          >
                            {attached.map((fig, fi) => (
                              <BioFigurePlate
                                key={`${sec.section}-p${idx}-${fi}`}
                                fig={fig}
                                onZoom={setZoomed}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {unpinned.length > 0 && (
                  <div className={`${s.inlineFigs} ${s.figsPair}`}>
                    {unpinned.map((fig, fi) => (
                      <BioFigurePlate key={`${sec.section}-u-${fi}`} fig={fig} onZoom={setZoomed} />
                    ))}
                  </div>
                )}

                {/* Responsive Master Comparison Table */}
                {sec.comparisonTable && (
                  <div className={s.tableCard}>
                    <div className={s.tableBar}>{sec.comparisonTable.title}</div>
                    <div
                      tabIndex={0}
                      role="region"
                      aria-label={sec.comparisonTable.title}
                      className={s.tableScroll}
                    >
                      <table className={s.table}>
                        <thead>
                          <tr>
                            {sec.comparisonTable.headers.map((h) => (
                              <th key={h} scope="col">
                                {h}
                              </th>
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

                {/* Crimson-Tab Worked Exam Example */}
                {sec.workedExample && (
                  <div className={s.worked}>
                    <div className={s.workedTab}>
                      Worked example {sec.workedExample.number} · {sec.workedExample.title}
                    </div>
                    <div className={s.workedBody}>
                      <p className={s.workedProblem}>{sec.workedExample.problem}</p>
                      <ol className={s.workedSteps}>
                        {sec.workedExample.steps.map((st) => (
                          <li key={st.heading}>
                            <strong>{st.heading}</strong>
                            <p>{st.body}</p>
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

                {/* Royal Plum Experimental Skills Box (Mary Jones 4e Signature!) */}
                {sec.practicalBox && (
                  <div className={s.practical}>
                    <div className={s.practicalBar}>
                      <FlaskConical size={15} aria-hidden="true" />
                      <span>
                        Experimental Skills {sec.practicalBox.number} · {sec.practicalBox.title}
                      </span>
                    </div>
                    <div className={s.practicalBody}>
                      <div className={s.youWillNeed}>
                        <strong>You will need</strong>
                        <ul>
                          {sec.practicalBox.youWillNeed.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      {sec.practicalBox.imageSrc && (
                        <BioFigurePlate
                          fig={{
                            src: sec.practicalBox.imageSrc,
                            figure: sec.practicalBox.imageFigure ?? "Apparatus",
                            caption: sec.practicalBox.imageCaption ?? sec.practicalBox.title,
                            paperFrame: true,
                            wide: true,
                          }}
                          onZoom={setZoomed}
                        />
                      )}
                      <ol className={s.practicalSteps}>
                        {sec.practicalBox.steps.map((st) => (
                          <li key={st}>{st}</li>
                        ))}
                      </ol>
                      {sec.practicalBox.safetyNote && (
                        <p className={s.safetyNote} role="note">
                          {sec.practicalBox.safetyNote}
                        </p>
                      )}
                      <p className={s.paper6Tip}>
                        <strong>Paper 6 mark tip:</strong> {sec.practicalBox.paper6Tip}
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

                {/* Cambridge Blue Self-Check Questions */}
                {sec.quickQuestions && sec.quickQuestions.length > 0 && (
                  <section
                    className={s.questions}
                    aria-label={`Check your understanding for section ${sec.section}`}
                  >
                    <h4 className={s.questionsHead}>
                      <HelpCircle size={15} aria-hidden="true" />
                      Questions · Check your understanding
                    </h4>
                    <ol className={s.questionsList}>
                      {sec.quickQuestions.map((item, qi) => {
                        const qKey = `${sec.section}-q-${qi}`;
                        const isOpen = Boolean(openAnswers[qKey]);
                        return (
                          <li key={qKey}>
                            <p className={s.qPrompt}>{item.q}</p>
                            <button
                              type="button"
                              className={s.qToggle}
                              aria-expanded={isOpen}
                              onClick={() =>
                                setOpenAnswers((prev) => ({ ...prev, [qKey]: !prev[qKey] }))
                              }
                            >
                              {isOpen ? "Hide answer" : "Show answer"}
                              <ChevronDown
                                size={14}
                                aria-hidden="true"
                                className={isOpen ? s.rot : undefined}
                              />
                            </button>
                            {isOpen && (
                              <p className={s.qAnswer}>
                                <RichBioText text={item.a} />
                              </p>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  </section>
                )}
              </div>

              {/* STICKY MARGIN RAIL: Burnt-Orange Key Words + Examiner Tip */}
              <aside className={s.marginRail} aria-label={`Margin notes for section ${sec.section}`}>
                {sec.keyWords.length > 0 && (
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
                )}
                <div className={s.examTip}>
                  <div className={s.tipHead}>
                    <AlertTriangle size={14} aria-hidden="true" />
                    <span>Examiner tip</span>
                  </div>
                  <p>
                    <RichBioText text={sec.examTip} />
                  </p>
                </div>
              </aside>
            </div>
          </section>
        );
      })}

      {/* INTERACTIVE BIOLOGY LAB FOR THIS CHAPTER */}
      <section id={`bio-lab-${guide.chapterNumber}`} className={s.labSection}>
        <BiologyChapterLab id={id} />
      </section>

      {/* EXAM & WORKSHEET READINESS TRAINER */}
      <section
        id={`bio-prep-${guide.chapterNumber}`}
        className={s.prep}
        aria-labelledby={`bio-prep-head-${id}`}
      >
        <div className={s.prepBar}>
          <span className={s.prepTitle}>
            <ClipboardCheck size={16} aria-hidden="true" />
            <h3 id={`bio-prep-head-${id}`}>
              Exam &amp; Worksheet Readiness · Chapter {guide.chapterNumber}
            </h3>
          </span>
          <div className={s.prepMeta}>
            <span className={s.pill}>
              {prepDone} / {guide.examPrep.length} ready
            </span>
            <Link
              href={`/biology/worksheets#chapter-${guide.chapterNumber}`}
              className={s.prepJump}
            >
              Open Ch. {guide.chapterNumber} Worksheet <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className={s.prepProgress} aria-hidden="true">
          <div
            className={s.prepProgressFill}
            style={{
              width: `${Math.round((prepDone / Math.max(1, guide.examPrep.length)) * 100)}%`,
            }}
          />
        </div>
        <p className={s.prepIntro}>
          Each mastery card below maps directly to real Cambridge 0610 Paper 2 &amp; Paper 4 Extended questions from your Chapter {guide.chapterNumber} study pack. Walk through the exact mark-scheme recipe, try the warm-up, and tick <strong>Got it</strong>.
        </p>
        <div className={s.prepList}>
          {guide.examPrep.map((item, idx) => {
            const done = Boolean(checkedPrep[idx]);
            const warmKey = `bio-warm-${id}-${idx}`;
            const warmOpen = Boolean(openAnswers[warmKey]);
            return (
              <article
                key={item.pattern}
                className={s.prepCard}
                data-done={done ? "true" : undefined}
              >
                <div className={s.prepCardHead}>
                  <span className={s.prepTag}>{item.tag}</span>
                  <button
                    type="button"
                    className={s.doneBtn}
                    aria-pressed={done}
                    onClick={() => togglePrep(idx)}
                  >
                    <Check size={13} strokeWidth={2.8} aria-hidden="true" />
                    <span>{done ? "Ready!" : "Got it"}</span>
                  </button>
                </div>
                <h4 className={s.prepPattern}>{item.pattern}</h4>
                <ol className={s.prepSteps}>
                  {item.steps.map((st, si) => (
                    <li key={si}>{st}</li>
                  ))}
                </ol>
                <div className={s.prepPhrase}>
                  <strong>Model phrasing:</strong> {item.modelPhrase}
                </div>
                <div className={s.prepTrap}>
                  <AlertTriangle size={14} aria-hidden="true" />
                  <span>
                    <strong>Watch out:</strong> <RichBioText text={item.watchOut} />
                  </span>
                </div>
                <div className={s.prepWarmup}>
                  <div className={s.prepWarmupTop}>
                    <span className={s.prepWarmupLabel}>Instant warm-up check</span>
                    <button
                      type="button"
                      className={s.qToggle}
                      aria-expanded={warmOpen}
                      onClick={() =>
                        setOpenAnswers((prev) => ({ ...prev, [warmKey]: !prev[warmKey] }))
                      }
                    >
                      {warmOpen ? "Hide answer" : "Check answer"}
                      <ChevronDown
                        size={14}
                        aria-hidden="true"
                        className={warmOpen ? s.rot : undefined}
                      />
                    </button>
                  </div>
                  <p className={s.prepWarmupQ}>{item.warmUp.q}</p>
                  {warmOpen && (
                    <p className={s.qAnswer}>
                      <RichBioText text={item.warmUp.a} />
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* INTERACTIVE CHAPTER SUMMARY CHECKLIST */}
      <section
        id={`bio-summary-${guide.chapterNumber}`}
        className={s.summary}
        aria-labelledby={`bio-sum-head-${id}`}
      >
        <div className={s.summaryBar}>
          <h3 id={`bio-sum-head-${id}`}>Chapter {guide.chapterNumber} Summary</h3>
          <span>
            {summaryDone} / {guide.summaryRows.length} confident ({summaryPct}%)
          </span>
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
          <div className={s.summaryActions}>
            <button
              type="button"
              className={s.summaryActionBtn}
              onClick={() => markAllSummary(summaryDone < guide.summaryRows.length)}
            >
              {summaryDone < guide.summaryRows.length ? "Mark all confident" : "Reset checklist"}
            </button>
          </div>
        </div>
        <p className={s.summaryHint}>
          Tick each statement once you can recall and explain it cleanly without peeking. Soft-teal rows are Extended (Supplement).
        </p>
        <ul className={s.summaryList}>
          {guide.summaryRows.map((row, idx) => {
            const done = Boolean(checkedSummary[idx]);
            if (summaryFilter === "core" && row.extended) return null;
            if (summaryFilter === "extended" && !row.extended) return null;
            if (summaryFilter === "todo" && done) return null;
            return (
              <li
                key={row.text}
                data-extended={row.extended ? "true" : undefined}
                data-done={done ? "true" : undefined}
              >
                <button
                  type="button"
                  aria-pressed={done}
                  onClick={() => toggleSummary(idx)}
                  className={s.summaryRow}
                >
                  <span className={s.checkBox} aria-hidden="true">
                    {done && <Check size={13} strokeWidth={2.8} />}
                  </span>
                  <span className={s.summaryText}>{row.text}</span>
                  {row.extended && <span className={s.extTag}>Extended</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* DEDICATED BIOLOGY WORKSHEET CTA */}
      <section className={s.cta} aria-label={`Chapter ${guide.chapterNumber} past-paper worksheet`}>
        <div>
          <h3>Chapter {guide.chapterNumber} Past-Paper Worksheet (0610)</h3>
          <p>
            Practice Cambridge IGCSE MCQs and Paper 4 Extended Structured questions for Chapter {guide.chapterNumber} — with step-by-step Cambridge Worked Solutions and Fish Audio narration on every question.
          </p>
        </div>
        <Link
          href={`/biology/worksheets#chapter-${guide.chapterNumber}`}
          className={s.ctaBtn}
        >
          <FileText size={16} aria-hidden="true" />
          Open Ch. {guide.chapterNumber} Worksheet
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </section>

      {/* NATIVE LIGHTBOX MODAL DIALOG (Modern Web Guidance compliant!) */}
      <dialog
        ref={dialogRef}
        className={s.lightbox}
        aria-labelledby={lightboxTitleId}
        onClose={() => setZoomed(null)}
        onPointerDown={(e) => {
          pressedOutsideRef.current = isPointerOutside(e);
        }}
        onPointerUp={(e) => {
          if (pressedOutsideRef.current && isPointerOutside(e)) {
            setZoomed(null);
          }
          pressedOutsideRef.current = false;
        }}
      >
        {zoomed && (
          <div className={s.lightboxInner}>
            <header className={s.lightboxHead}>
              <h1 id={lightboxTitleId}>{zoomed.figure}</h1>
              <button
                type="button"
                autoFocus
                onClick={() => setZoomed(null)}
                aria-label="Close enlarged illustration"
              >
                <X size={17} aria-hidden="true" /> Close
              </button>
            </header>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={zoomed.src}
              alt={`${zoomed.figure} — ${zoomed.caption}`}
              className={zoomed.paperFrame ? s.lightboxPaper : undefined}
            />
            <p>{zoomed.caption}</p>
          </div>
        )}
      </dialog>
    </section>
  );
}
