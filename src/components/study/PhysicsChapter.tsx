"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  ClipboardCheck,
  Download,
  FileText,
  FlaskConical,
  HelpCircle,
  Lightbulb,
  Maximize2,
  Play,
  X,
} from "lucide-react";
import { PhysicsMotion } from "./PhysicsMotion";
import { PhysicsArt } from "./PhysicsArt";
import { CoursebookDiagram, type CoursebookDiagramId } from "./CoursebookDiagrams";
import { MathText } from "@/components/math/MathText";
import { EnergyResourcesVideo, EnergyVideo } from "@/app/physics/resources/physics-media";
import { chapterTopics } from "@/lib/data/g9-british-sem1/physics-chapter-topics";
import { PHYSICS_COURSEBOOK_GUIDES } from "@/lib/data/g9-british-sem1/physics-coursebook-guide";
import { PHYSICS_BOOK_VISUALS, type BookFigure } from "@/lib/data/g9-british-sem1/physics-book-visuals";

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="cb-key">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code key={i} className="cb-code">
              {part.slice(1, -1)}
            </code>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

type ZoomTarget =
  | { kind: "photo"; src: string; figure: string; caption: string; paperFrame?: boolean }
  | { kind: "diagram"; diagramId: CoursebookDiagramId; figure: string; caption: string };

function BookFigurePlate({
  fig,
  onZoom,
}: {
  fig: BookFigure;
  onZoom: (target: ZoomTarget) => void;
}) {
  const [missing, setMissing] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setMissing(true);
    }
  }, [fig]);

  if (fig.kind === "diagram") {
    return (
      <figure className={`cb-plate cb-plate-diagram${fig.wide ? " cb-plate-wide" : ""}`}>
        <button
          type="button"
          className="cb-plate-stage cb-plate-stage-svg"
          onClick={() =>
            onZoom({
              kind: "diagram",
              diagramId: fig.diagramId,
              figure: fig.figure,
              caption: fig.caption,
            })
          }
          aria-label={`Enlarge ${fig.figure}: ${fig.caption}`}
        >
          <CoursebookDiagram id={fig.diagramId} label={`${fig.figure} — ${fig.caption}`} />
        </button>
        <figcaption className="cb-plate-cap">
          <span>
            <b>{fig.figure}:</b> {fig.caption}
          </span>
          <button
            type="button"
            className="cb-cap-zoom"
            onClick={() =>
              onZoom({
                kind: "diagram",
                diagramId: fig.diagramId,
                figure: fig.figure,
                caption: fig.caption,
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

  if (missing) {
    if (fig.fallbackDiagramId) {
      return (
        <figure className={`cb-plate cb-plate-diagram${fig.wide ? " cb-plate-wide" : ""}`}>
          <button
            type="button"
            className="cb-plate-stage cb-plate-stage-svg"
            onClick={() =>
              onZoom({
                kind: "diagram",
                diagramId: fig.fallbackDiagramId!,
                figure: fig.figure,
                caption: fig.caption,
              })
            }
            aria-label={`Enlarge ${fig.figure}: ${fig.caption}`}
          >
            <CoursebookDiagram id={fig.fallbackDiagramId} label={`${fig.figure} — ${fig.caption}`} />
          </button>
          <figcaption className="cb-plate-cap">
            <span>
              <b>{fig.figure}:</b> {fig.caption}
            </span>
          </figcaption>
        </figure>
      );
    }
    return null;
  }

  return (
    <figure
      className={`cb-plate${fig.paperFrame ? " cb-plate-paper" : " cb-plate-photo"}${fig.wide ? " cb-plate-wide" : ""}`}
    >
      <button
        type="button"
        className="cb-plate-stage"
        onClick={() =>
          onZoom({
            kind: "photo",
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
      <figcaption className="cb-plate-cap">
        <span>
          <b>{fig.figure}:</b> {fig.caption}
        </span>
        <button
          type="button"
          className="cb-cap-zoom"
          onClick={() =>
            onZoom({
              kind: "photo",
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

function HeroChapterSpread({
  chapterNumber,
  title,
  syllabusCode,
  pages,
  cramMinutes,
  hero,
  sectionNav,
}: {
  chapterNumber: number;
  title: string;
  syllabusCode: string;
  pages: string;
  cramMinutes: number;
  hero?: { src: string; alt: string; caption: string; fallbackSrc?: string };
  sectionNav: Array<{ section: string; title: string }>;
}) {
  const [src, setSrc] = useState(hero?.src ?? "");
  const [hidden, setHidden] = useState(!hero);
  const heroImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setSrc(hero?.src ?? "");
    setHidden(!hero);
  }, [hero]);

  useEffect(() => {
    const img = heroImgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      if (hero?.fallbackSrc && src !== hero.fallbackSrc) {
        setSrc(hero.fallbackSrc);
      } else {
        setHidden(true);
      }
    }
  }, [hero, src]);

  return (
    <header className="cb-opener-spread">
      {!hidden && src && (
        <div className="cb-opener-hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={heroImgRef}
            src={src}
            alt={hero?.alt ?? title}
            onError={() => {
              if (hero?.fallbackSrc && src !== hero.fallbackSrc) {
                setSrc(hero.fallbackSrc);
              } else {
                setHidden(true);
              }
            }}
          />
        </div>
      )}
      <div className="cb-opener-band">
        <div className="cb-opener-top">
          <span className="cb-opener-kicker">
            <span className="cb-chevron" aria-hidden="true" />
            Chapter {chapterNumber}
          </span>
          <span className="cb-opener-meta">
            0625 · {syllabusCode} · {pages} · ~{cramMinutes} min
          </span>
        </div>
        <h2 className="cb-opener-title">{title}</h2>
        {sectionNav.length > 0 && (
          <nav className="cb-opener-jumps" aria-label={`Sections in Chapter ${chapterNumber}`}>
            {sectionNav.map((s) => (
              <a key={s.section} href={`#cb-sec-${s.section.replace(".", "-")}`}>
                <b>{s.section}</b> {s.title}
              </a>
            ))}
            {chapterNumber === 6 && <a href="#cb-video-6">Video Explanation</a>}
            {chapterNumber === 7 && <a href="#cb-video-7">Video Explanation</a>}
            <a href={`#cb-prep-${chapterNumber}`}>Worksheet Prep</a>
            <a href={`#cb-summary-${chapterNumber}`}>Summary</a>
          </nav>
        )}
      </div>
    </header>
  );
}

export function PhysicsChapter({ id, onExplore }: { id: string; onExplore: (part: number) => void }) {
  const topics = chapterTopics[id];
  const guide = PHYSICS_COURSEBOOK_GUIDES[id];
  const bookVisuals = PHYSICS_BOOK_VISUALS[id];
  const [playing, setPlaying] = useState<string | null>(null);
  const [checkedSummary, setCheckedSummary] = useState<Record<number, boolean>>({});
  const [checkedPrep, setCheckedPrep] = useState<Record<number, boolean>>({});
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});
  const [zoomed, setZoomed] = useState<ZoomTarget | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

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
      const saved = localStorage.getItem(`cryonex:cb-summary:${id}`);
      setCheckedSummary(saved ? JSON.parse(saved) : {});
    } catch {
      setCheckedSummary({});
    }
    try {
      const savedPrep = localStorage.getItem(`cryonex:cb-prep:${id}`);
      setCheckedPrep(savedPrep ? JSON.parse(savedPrep) : {});
    } catch {
      setCheckedPrep({});
    }
  }, [id]);

  function toggleSummary(idx: number) {
    setCheckedSummary((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      try {
        localStorage.setItem(`cryonex:cb-summary:${id}`, JSON.stringify(next));
      } catch {
        // Ignore storage errors in private browsing.
      }
      return next;
    });
  }

  function togglePrep(idx: number) {
    setCheckedPrep((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      try {
        localStorage.setItem(`cryonex:cb-prep:${id}`, JSON.stringify(next));
      } catch {
        // Ignore storage errors in private browsing.
      }
      return next;
    });
  }

  if (!topics) return null;

  const summaryDone = guide
    ? guide.summaryRows.filter((_, i) => checkedSummary[i]).length
    : 0;
  const prepDone = guide
    ? guide.worksheetPrep.filter((_, i) => checkedPrep[i]).length
    : 0;

  return (
    <section className="course-chapter cb-book-spread" aria-label="Illustrated chapter">
      {guide && (
        <>
          {/* Cambridge 3rd Edition Opener: Full-bleed Hero + Teal Chapter Band */}
          <HeroChapterSpread
            chapterNumber={guide.chapterNumber}
            title={guide.title}
            syllabusCode={guide.syllabusCode}
            pages={guide.pages}
            cramMinutes={guide.cramMinutes}
            hero={bookVisuals?.hero}
            sectionNav={topics.map((t) => ({ section: t.section, title: t.title }))}
          />

          {/* Cambridge 3rd Edition: IN THIS CHAPTER YOU WILL */}
          <section className="cb-objectives" aria-labelledby={`obj-head-${id}`}>
            <div className="cb-objectives-bar">
              <h3 id={`obj-head-${id}`}>In this chapter you will:</h3>
              <span className="cb-pill">Cambridge IGCSE 0625</span>
            </div>
            {guide.scopeBadge && (
              <p className="cb-scope-alert" role="note">
                {guide.scopeBadge}
              </p>
            )}
            <ul className="cb-obj-list">
              {guide.coreObjectives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {guide.extendedObjectives.length > 0 && (
              <div className="cb-extended-strip">
                <span className="cb-ext-badge" aria-label="Extended syllabus">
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

          {/* Cambridge 3rd Edition: GETTING STARTED (unified single box) */}
          <section className="cb-getting-started" aria-labelledby={`gs-head-${id}`}>
            <div className="cb-gs-bar">Getting started</div>
            <div className="cb-gs-body">
              <h4 id={`gs-head-${id}`}>{guide.gettingStarted.hookTitle}</h4>
              <p>
                <RichText text={guide.gettingStarted.story} />
              </p>
              {bookVisuals?.gettingStarted && (
                <div className="cb-inline-figures cb-inline-figures-single">
                  {(Array.isArray(bookVisuals.gettingStarted)
                    ? bookVisuals.gettingStarted
                    : [bookVisuals.gettingStarted]
                  ).map((gsFig, gi) => (
                    <BookFigurePlate key={`gs-${gi}`} fig={gsFig} onZoom={setZoomed} />
                  ))}
                </div>
              )}
              <p className="cb-gs-takeaway">
                <Lightbulb size={16} aria-hidden="true" />
                <span>
                  <RichText text={guide.gettingStarted.takeaway} />
                </span>
              </p>
            </div>
          </section>

          {id === "phys-ch6-energy" && (
            <div id="cb-video-6" style={{ marginBottom: "1.5rem", scrollMarginTop: "1.5rem" }}>
              <EnergyVideo compact />
            </div>
          )}
          {id === "phys-ch7-resources" && (
            <div id="cb-video-7" style={{ marginBottom: "1.5rem", scrollMarginTop: "1.5rem" }}>
              <EnergyResourcesVideo compact />
            </div>
          )}
        </>
      )}

      {/* Numbered Coursebook Sections (4.1, 4.2, ...) in genuine 2-column textbook layout */}
      {topics.map(({ section, title, text, equation, figures }) => {
        const sec = guide?.sections[section];
        const secFigures = bookVisuals?.sections[section] ?? [];
        const hasSideRail = Boolean(sec && (sec.keyWords.length > 0 || sec.examTip));

        // Group interleaved visuals by `afterParagraph` so each diagram sits directly under the paragraph explaining it
        const byPara = new Map<number, BookFigure[]>();
        const unpinned: BookFigure[] = [];
        for (const f of secFigures) {
          if (sec && typeof f.afterParagraph === "number" && f.afterParagraph < sec.explain.length) {
            const arr = byPara.get(f.afterParagraph) ?? [];
            arr.push(f);
            byPara.set(f.afterParagraph, arr);
          } else {
            unpinned.push(f);
          }
        }

        return (
          <section
            key={section}
            id={`cb-sec-${section.replace(".", "-")}`}
            className="course-topic cb-section-spread"
          >
            <h3 className="cb-sec-heading">
              <span className="cb-sec-num">{section}</span> {title}
            </h3>

            <div className={hasSideRail ? "cb-two-col" : "cb-one-col"}>
              {/* MAIN TEXTBOOK COLUMN */}
              <div className="cb-main-col">
                {sec ? (
                  <>
                    <p className="cb-easy-hook">{sec.easyHook}</p>

                    {sec.equationCards && sec.equationCards.length > 0 && (
                      <div className="cb-eq-cards-wrap" role="region" aria-label={`Key equations for section ${section}`}>
                        <div className="cb-eq-cards-bar">Key Equations · Memorise These {sec.equationCards.length}</div>
                        <div className="cb-eq-cards-grid">
                          {sec.equationCards.map((card) => (
                            <div key={card.title} className="cb-eq-card">
                              <span className="cb-eq-card-title">{card.title}</span>
                              <p className="cb-eq-card-words">{card.words}</p>
                              <div className="cb-eq-card-math">
                                <MathText text={card.latex} />
                              </div>
                              <p className="cb-eq-card-vars">
                                <MathText text={card.variables} />
                              </p>
                              {card.symbolGuide && card.symbolGuide.length > 0 && (
                                <div className="cb-eq-card-guide">
                                  <span className="cb-eq-mini-kicker">What every letter means:</span>
                                  <ul>
                                    {card.symbolGuide.map((line) => (
                                      <li key={line}>{line}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              {card.whyItWorks && (
                                <p className="cb-eq-card-why">
                                  <strong>Why it makes sense:</strong> {card.whyItWorks}
                                </p>
                              )}
                              {card.tinyExample && (
                                <p className="cb-eq-card-ex">
                                  <strong>Tiny example:</strong> {card.tinyExample}
                                </p>
                              )}
                              {card.rearranged && (
                                <div className="cb-eq-card-rearr">
                                  <span className="cb-eq-rearr-label">Rearranged:</span>{" "}
                                  <MathText text={card.rearranged} />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="cb-beats">
                      {sec.explain.map((para, idx) => {
                        const sub = sec.subheadings?.[idx];
                        const attached = byPara.get(idx) ?? [];
                        return (
                          <div key={idx} className="cb-beat">
                            {sub && <h4 className="cb-subheading">{sub}</h4>}
                            <p className="cb-para">
                              <RichText text={para} />
                            </p>
                            {attached.length > 0 && (
                              <div
                                className={
                                  attached.length === 1 || attached.every((a) => a.wide)
                                    ? "cb-inline-figures cb-inline-figures-single"
                                    : "cb-inline-figures cb-inline-figures-pair"
                                }
                              >
                                {attached.map((fig, fi) => (
                                  <BookFigurePlate
                                    key={`${section}-p${idx}-${fi}`}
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
                  </>
                ) : (
                  <p>{text}</p>
                )}

                {unpinned.length > 0 && (
                  <div className="cb-inline-figures cb-inline-figures-pair">
                    {unpinned.map((fig, fi) => (
                      <BookFigurePlate key={`${section}-u-${fi}`} fig={fig} onZoom={setZoomed} />
                    ))}
                  </div>
                )}

                {/* Scannable Coursebook Master Comparison Table (e.g. Ch. 7.1 Energy Resources) */}
                {sec?.comparisonTable && (
                  <div className="cb-table-card" role="region" aria-label={sec.comparisonTable.title}>
                    <div className="cb-table-bar">{sec.comparisonTable.title}</div>
                    <div className="cb-table-scroll">
                      <table className="cb-table">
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

                {/* Orange KEY EQUATION bar (skip duplicate bar when equationCards already rendered above) */}
                {sec?.equationCards && sec.equationCards.length > 0 ? null : sec?.equationBox ? (
                  <div className="course-equation cb-eq-box">
                    <strong>Key equation</strong>
                    <div className="cb-eq-body">
                      <p className="cb-eq-words">{sec.equationBox.words}</p>
                      <p className="cb-eq-symbols">{sec.equationBox.symbols}</p>
                      <p className="cb-eq-units">{sec.equationBox.units}</p>
                      {sec.equationBox.rearrangements && sec.equationBox.rearrangements.length > 0 && (
                        <div className="cb-eq-rearrange">
                          <span>Rearrangements &amp; unit tips:</span>
                          <ul>
                            {sec.equationBox.rearrangements.map((r) => (
                              <li key={r}>{r}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                ) : equation ? (
                  <div className="course-equation cb-eq-box">
                    <strong>Key equation</strong>
                    <p>{equation}</p>
                  </div>
                ) : null}

                {/* Red-Tab WORKED EXAMPLE card with embedded vector diagram */}
                {sec?.workedExample && (
                  <div className="cb-worked">
                    <div className="cb-worked-tab">
                      Worked example {sec.workedExample.number} · {sec.workedExample.title}
                    </div>
                    <div className="cb-worked-body">
                      <p className="cb-worked-problem">{sec.workedExample.problem}</p>
                      {sec.workedExample.diagramId && (
                        <div className="cb-worked-diagram">
                          <button
                            type="button"
                            className="cb-plate-stage cb-plate-stage-svg"
                            onClick={() =>
                              setZoomed({
                                kind: "diagram",
                                diagramId: sec.workedExample!.diagramId!,
                                figure: `Worked Example ${sec.workedExample!.number}`,
                                caption: sec.workedExample!.diagramLabel ?? sec.workedExample!.title,
                              })
                            }
                            aria-label={`Enlarge diagram for Worked Example ${sec.workedExample.number}`}
                          >
                            <CoursebookDiagram
                              id={sec.workedExample.diagramId}
                              label={sec.workedExample.diagramLabel ?? sec.workedExample.title}
                            />
                          </button>
                        </div>
                      )}
                      <ol className="cb-worked-steps">
                        {sec.workedExample.steps.map((st) => (
                          <li key={st.heading}>
                            <strong>{st.heading}</strong>
                            <p>{st.body}</p>
                          </li>
                        ))}
                      </ol>
                      <div className="cb-worked-answer">
                        <strong>Answer</strong>
                        <p>{sec.workedExample.answer}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Teal EXPERIMENTAL SKILLS box with embedded apparatus diagram */}
                {sec?.practicalBox && (
                  <div className="cb-practical">
                    <div className="cb-practical-bar">
                      <FlaskConical size={15} aria-hidden="true" />
                      <span>{sec.practicalBox.title}</span>
                    </div>
                    <div className="cb-practical-body">
                      {(sec.practicalBox.imageSrc || sec.practicalBox.diagramId) && (
                        <div className="cb-practical-diagram">
                          {sec.practicalBox.imageSrc ? (
                            <BookFigurePlate
                              fig={{
                                kind: "photo",
                                src: sec.practicalBox.imageSrc,
                                fallbackDiagramId: sec.practicalBox.diagramId,
                                figure: sec.practicalBox.imageFigure ?? "Apparatus",
                                caption: sec.practicalBox.diagramLabel ?? sec.practicalBox.title,
                                paperFrame: true,
                                wide: true,
                              }}
                              onZoom={setZoomed}
                            />
                          ) : sec.practicalBox.diagramId ? (
                            <button
                              type="button"
                              className="cb-plate-stage cb-plate-stage-svg"
                              onClick={() =>
                                setZoomed({
                                  kind: "diagram",
                                  diagramId: sec.practicalBox!.diagramId!,
                                  figure: sec.practicalBox!.title,
                                  caption: sec.practicalBox!.diagramLabel ?? sec.practicalBox!.title,
                                })
                              }
                              aria-label={`Enlarge apparatus diagram for ${sec.practicalBox.title}`}
                            >
                              <CoursebookDiagram
                                id={sec.practicalBox.diagramId}
                                label={sec.practicalBox.diagramLabel ?? sec.practicalBox.title}
                              />
                            </button>
                          ) : null}
                        </div>
                      )}
                      <ol>
                        {sec.practicalBox.steps.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ol>
                      <p className="cb-practical-tip">
                        <strong>Paper 6 mark tip:</strong> {sec.practicalBox.accuracyTip}
                      </p>
                    </div>
                  </div>
                )}

                {/* Cambridge Blue-Headed Section Questions (instant self-check!) */}
                {sec?.quickQuestions && sec.quickQuestions.length > 0 && (
                  <section className="cb-questions" aria-label={`Quick check questions for ${section}`}>
                    <h4 className="cb-questions-head">
                      <HelpCircle size={15} aria-hidden="true" />
                      Questions · Check your understanding
                    </h4>
                    <ol className="cb-questions-list">
                      {sec.quickQuestions.map((item, qi) => {
                        const qKey = `${section}-q-${qi}`;
                        const isOpen = Boolean(openAnswers[qKey]);
                        return (
                          <li key={qKey}>
                            <p className="cb-q-prompt">{item.q}</p>
                            <button
                              type="button"
                              className="cb-q-toggle"
                              aria-expanded={isOpen}
                              onClick={() =>
                                setOpenAnswers((prev) => ({ ...prev, [qKey]: !prev[qKey] }))
                              }
                            >
                              {isOpen ? "Hide answer" : "Show answer"}
                              <ChevronDown
                                size={14}
                                aria-hidden="true"
                                className={isOpen ? "cb-rot" : undefined}
                              />
                            </button>
                            {isOpen && <p className="cb-q-answer">{item.a}</p>}
                          </li>
                        );
                      })}
                    </ol>
                  </section>
                )}

                {/* Collapsible Interactive Animated Model (keeps all legacy scenes 1 click away without clutter!) */}
                {figures.length > 0 && (
                  <details className="cb-interactive-drawer">
                    <summary>
                      <Play size={14} aria-hidden="true" />
                      <span>
                        Interactive animated model ({figures.length}{" "}
                        {figures.length === 1 ? "scene" : "scenes"}) · Step-by-step walkthrough
                      </span>
                    </summary>
                    <div className="course-figures">
                      {figures.map(([scene, frame, caption, part], i) => (
                        <figure key={scene + frame}>
                          {playing === scene + frame ? (
                            <PhysicsMotion scene={scene} />
                          ) : (
                            <svg viewBox="0 0 340 176" role="img" aria-label={caption}>
                              <PhysicsArt scene={scene} s={frame} />
                            </svg>
                          )}
                          <figcaption>
                            <b>
                              Model {section}
                              {String.fromCharCode(97 + i)}
                            </b>
                            &nbsp; {caption}
                          </figcaption>
                          <div className="course-links">
                            <button
                              type="button"
                              aria-expanded={playing === scene + frame}
                              onClick={() =>
                                setPlaying(playing === scene + frame ? null : scene + frame)
                              }
                            >
                              {playing === scene + frame ? "Still picture" : "Show stages"}
                            </button>
                            <button
                              type="button"
                              onClick={() => onExplore(part)}
                              aria-label={`Try it · Model ${section}${String.fromCharCode(97 + i)}`}
                            >
                              Try it <ArrowRight size={15} aria-hidden />
                            </button>
                          </div>
                        </figure>
                      ))}
                    </div>
                  </details>
                )}
              </div>

              {/* CAMBRIDGE TEXTBOOK MARGIN RAIL (Key Words + Exam Tip) */}
              {hasSideRail && sec && (
                <aside className="cb-margin-rail" aria-label={`Margin notes for section ${section}`}>
                  {sec.keyWords.length > 0 && (
                    <div className="cb-keywords cb-margin-card">
                      <div className="cb-keywords-head">Key words</div>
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
                  {sec.examTip && (
                    <div className="cb-exam-tip cb-margin-tip">
                      <div className="cb-tip-head">
                        <AlertTriangle size={14} aria-hidden="true" />
                        <span>Exam tip</span>
                      </div>
                      <p>{sec.examTip}</p>
                    </div>
                  )}
                </aside>
              )}
            </div>
          </section>
        );
      })}

      {/* Excluded Pressure extra reading for Ch. 5 */}
      {id === "phys-ch5-matter" && (
        <details className="course-extra">
          <summary>5.4–5.5&nbsp; Pressure · Extra reading outside this term&rsquo;s study list</summary>
          <Pressure />
        </details>
      )}

      {/* End-of-Chapter Worksheet Readiness + Coursebook SUMMARY + Dedicated Worksheet CTA */}
      {guide && (
        <>
          {guide.worksheetPrep.length > 0 && (
            <section
              id={`cb-prep-${guide.chapterNumber}`}
              className="cb-prep"
              aria-labelledby={`prep-head-${id}`}
            >
              <div className="cb-prep-bar">
                <span className="cb-prep-title">
                  <ClipboardCheck size={16} aria-hidden="true" />
                  <h3 id={`prep-head-${id}`}>
                    Worksheet Readiness · Master Every Chapter {guide.chapterNumber} Pattern
                  </h3>
                </span>
                <div className="cb-prep-meta">
                  <span className="cb-pill">
                    {prepDone} / {guide.worksheetPrep.length} ready
                  </span>
                  <Link href={`/physics/worksheets#chapter-${guide.chapterNumber}`} className="cb-prep-jump">
                    Open Ch. {guide.chapterNumber} Sheet <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="cb-prep-progress" aria-hidden="true">
                <div
                  className="cb-prep-progress-fill"
                  style={{
                    width: `${Math.round((prepDone / Math.max(1, guide.worksheetPrep.length)) * 100)}%`,
                  }}
                />
              </div>
              <p className="cb-prep-intro">
                Each card below maps directly to real MCQs and Structured questions on your Chapter {guide.chapterNumber} Past-Paper Worksheet. Walk through the steps, test yourself on the warm-up, and tick <strong>Got it</strong> when confident.
              </p>
              <div className="cb-prep-list">
                {guide.worksheetPrep.map((item, idx) => {
                  const done = Boolean(checkedPrep[idx]);
                  const warmKey = `prep-warm-${id}-${idx}`;
                  const warmOpen = Boolean(openAnswers[warmKey]);
                  return (
                    <article
                      key={item.pattern}
                      className="cb-prep-card"
                      data-done={done || undefined}
                    >
                      <div className="cb-prep-card-head">
                        <div className="cb-prep-card-tags">
                          <span className="cb-prep-num">{String(idx + 1).padStart(2, "0")}</span>
                          <span className="cb-prep-tag">{item.tag}</span>
                        </div>
                        <button
                          type="button"
                          className="cb-prep-done-btn"
                          aria-pressed={done}
                          onClick={() => togglePrep(idx)}
                        >
                          <Check size={13} strokeWidth={2.8} aria-hidden="true" />
                          <span>{done ? "Ready!" : "Got it"}</span>
                        </button>
                      </div>

                      <h4 className="cb-prep-pattern">{item.pattern}</h4>

                      <ol className="cb-prep-steps">
                        {item.steps.map((st, si) => (
                          <li key={si}>{st}</li>
                        ))}
                      </ol>

                      <div className="cb-prep-worked">
                        <strong>Worked numbers:</strong> <span>{item.miniWorked}</span>
                      </div>

                      <div className="cb-prep-trap">
                        <AlertTriangle size={14} aria-hidden="true" />
                        <span>
                          <strong>Watch out:</strong> {item.watchOut}
                        </span>
                      </div>

                      <div className="cb-prep-warmup">
                        <div className="cb-prep-warmup-top">
                          <span className="cb-prep-warmup-kicker">Warm-up check (just like the sheet)</span>
                          <button
                            type="button"
                            className="cb-q-toggle"
                            aria-expanded={warmOpen}
                            onClick={() =>
                              setOpenAnswers((prev) => ({ ...prev, [warmKey]: !prev[warmKey] }))
                            }
                          >
                            {warmOpen ? "Hide answer" : "Check answer"}
                            <ChevronDown
                              size={14}
                              aria-hidden="true"
                              className={warmOpen ? "cb-rot" : undefined}
                            />
                          </button>
                        </div>
                        <p className="cb-prep-warmup-q">{item.warmUp.q}</p>
                        {warmOpen && <p className="cb-q-answer">{item.warmUp.a}</p>}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          <section
            id={`cb-summary-${guide.chapterNumber}`}
            className="cb-summary"
            aria-labelledby={`sum-head-${id}`}
          >
            <div className="cb-summary-bar">
              <h3 id={`sum-head-${id}`}>Chapter {guide.chapterNumber} Summary</h3>
              <span>
                {summaryDone} / {guide.summaryRows.length} confident
              </span>
            </div>
            <p className="cb-summary-hint">
              Tick each rule once you can explain or calculate it without looking. Soft-teal rows are Extended (Supplement).
            </p>
            <ul className="cb-summary-table">
              {guide.summaryRows.map((row, idx) => {
                const done = Boolean(checkedSummary[idx]);
                return (
                  <li key={row.text} data-extended={row.extended || undefined} data-done={done || undefined}>
                    <button
                      type="button"
                      aria-pressed={done}
                      onClick={() => toggleSummary(idx)}
                      className="cb-summary-row"
                    >
                      <span className="cb-check-box" aria-hidden="true">
                        {done && <Check size={13} strokeWidth={2.8} />}
                      </span>
                      <span className="cb-summary-text">{row.text}</span>
                      {row.extended && <span className="cb-ext-tag">Extended</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="cb-worksheet-cta" aria-label={`Chapter ${guide.chapterNumber} past-paper worksheet`}>
            <div>
              <span className="cb-cta-kicker">1 chapter = 1 dedicated past-paper worksheet</span>
              <h3>Chapter {guide.chapterNumber} Past-Paper Worksheet (0625)</h3>
              <p>
                Practice authentic Cambridge IGCSE MCQs and Structured questions for Chapter {guide.chapterNumber} only — or download the printable Jubail International School PDF with worked mark scheme.
              </p>
            </div>
            <div className="cb-cta-actions">
              <Link href={`/physics/worksheets#chapter-${guide.chapterNumber}`} className="cb-cta-primary">
                <FileText size={16} aria-hidden="true" />
                Practice Chapter {guide.chapterNumber} sheet
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <a href={guide.worksheetPdf} target="_blank" rel="noreferrer" className="cb-cta-secondary">
                <Download size={15} aria-hidden="true" />
                Download PDF
              </a>
            </div>
          </section>
        </>
      )}

      {/* Native Lightbox Dialog for HD Photos & Vector Diagrams */}
      <dialog
        ref={dialogRef}
        className="cb-lightbox"
        aria-label={zoomed ? `${zoomed.figure} enlarged view` : "Enlarged illustration"}
        onClose={() => setZoomed(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setZoomed(null);
        }}
      >
        {zoomed && (
          <div className="cb-lightbox-inner">
            <header className="cb-lightbox-head">
              <strong>{zoomed.figure}</strong>
              <button type="button" onClick={() => setZoomed(null)} aria-label="Close enlarged illustration">
                <X size={18} aria-hidden="true" /> Close
              </button>
            </header>
            {zoomed.kind === "diagram" ? (
              <div className="cb-lightbox-svg">
                <CoursebookDiagram id={zoomed.diagramId} label={`${zoomed.figure} — ${zoomed.caption}`} />
              </div>
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={zoomed.src}
                alt={`${zoomed.figure} — ${zoomed.caption}`}
                className={zoomed.paperFrame ? "cb-lightbox-paper" : undefined}
              />
            )}
            <p>{zoomed.caption}</p>
          </div>
        )}
      </dialog>
    </section>
  );
}

function Pressure() {
  const [depth, setDepth] = useState(2);
  const [area, setArea] = useState(2);
  return (
    <>
      <section className="course-topic">
        <h3>5.4&nbsp; Pressure in a liquid</h3>
        <p>
          Pressure tells you how much force acts on each unit of area. Still water pushes in every direction. The deeper
          you go, the more water there is above you. This is why the bottom of a dam needs to be thicker.
        </p>
        <figure className="course-still">
          <svg
            viewBox="0 0 340 166"
            role="img"
            aria-label={`A depth gauge ${depth} metres below the water surface`}
            fill="currentColor"
            fontSize="13"
          >
            <path d="M50 15V153H236V15" stroke="currentColor" strokeWidth="2" fill="none" />
            <path d="M51 24H235V152H51Z" fill="var(--viz-blue)" opacity=".16" />
            <path d="M51 24H235" stroke="var(--viz-blue)" strokeWidth="2" />
            <text x="58" y="17">water surface</text>
            {[1, 2, 3, 4].map((h) => (
              <g key={h}>
                <path d={`M52 ${24 + 26 * h}h30`} stroke="currentColor" />
                <text x="88" y={28 + 26 * h}>{h} m</text>
              </g>
            ))}
            <g transform={`translate(174 ${24 + 26 * depth})`}>
              <circle r="9" fill="var(--viz-blue)" />
              <path
                d="M-30 0H-12l-5 -4m5 4-5 4M30 0H12l5 -4m-5 4 5 4M0 22V12l4 5m-4-5-4 5M0 -22V-12l4-5m-4 5-4-5"
                stroke="var(--viz-green)"
                strokeWidth="2"
                fill="none"
              />
              <text x="75" y="4">{depth * 9800} Pa</text>
            </g>
          </svg>
          <figcaption>
            <b>Figure 5.4</b> Move the gauge. The reading shows the extra pressure from water alone.
          </figcaption>
        </figure>
        <label>
          Depth · {depth} m
          <input type="range" min="1" max="4" value={depth} onChange={(e) => setDepth(Number(e.target.value))} />
        </label>
        <div className="course-equation">
          <strong>Key equation</strong>
          <p>Pressure increase = density × g × depth</p>
        </div>
        <p>
          One cubic metre of water has a mass of 1000 kg. Multiply by 9.8 N/kg and the depth in metres. At {depth} m the
          increase is 1000 × 9.8 × {depth} = {depth * 9800} Pa. To find total pressure, add the air pressure at the
          surface.
        </p>
      </section>
      <section className="course-topic">
        <h3>5.5&nbsp; Calculating pressure</h3>
        <p>
          A force spread over a wide area presses less on each square metre. One pascal (Pa) means one newton per square
          metre.
        </p>
        <figure className="course-still">
          <svg
            viewBox="0 0 340 120"
            role="img"
            aria-label={`A 600 newton load spread over ${area} square metres`}
            textAnchor="middle"
            fill="currentColor"
            fontSize="13"
          >
            <text x="170" y="15">600 N</text>
            <path d="M167 21h6v22h5l-8 12-8-12h5Z" fill="var(--viz-green)" />
            {Array.from({ length: area }, (_, i) => (
              <g key={i} transform={`translate(${170 + (i - (area - 1) / 2) * 72} 60)`}>
                <rect x="-35" width="70" height="36" fill="var(--viz-gold)" opacity=".23" stroke="currentColor" />
                <text y="23">{600 / area} N</text>
                <text y="52">1 m²</text>
              </g>
            ))}
          </svg>
          <figcaption>
            <b>Figure 5.5</b> The downward force stays fixed as the contact area changes.
          </figcaption>
        </figure>
        <label>
          Contact area · {area} m²
          <input type="range" min="1" max="4" value={area} onChange={(e) => setArea(Number(e.target.value))} />
        </label>
        <div className="course-equation">
          <strong>Key equation</strong>
          <p>Pressure = perpendicular force ÷ contact area</p>
        </div>
        <p>
          Divide 600 N equally across {area} m². The pressure is 600 ÷ {area} = {600 / area} Pa. Double the area to halve
          the pressure.
        </p>
      </section>
    </>
  );
}
