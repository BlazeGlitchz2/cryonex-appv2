"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Download, FileText, FlaskConical, Lightbulb, AlertTriangle } from "lucide-react";
import { PhysicsMotion } from "./PhysicsMotion";
import { chapterTopics } from "@/lib/data/g9-british-sem1/physics-chapter-topics";
import { PHYSICS_COURSEBOOK_GUIDES } from "@/lib/data/g9-british-sem1/physics-coursebook-guide";
import { PhysicsArt } from "./PhysicsArt";

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={i} className="cb-key">{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return <code key={i} className="cb-code">{part.slice(1, -1)}</code>;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

export function PhysicsChapter({ id, onExplore }: { id: string; onExplore: (part: number) => void }) {
  const topics = chapterTopics[id];
  const guide = PHYSICS_COURSEBOOK_GUIDES[id];
  const [playing, setPlaying] = useState<string | null>(null);
  const [checkedSummary, setCheckedSummary] = useState<Record<number, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`cryonex:cb-summary:${id}`);
      setCheckedSummary(saved ? JSON.parse(saved) : {});
    } catch {
      setCheckedSummary({});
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

  if (!topics) return null;

  const summaryDone = guide
    ? guide.summaryRows.filter((_, i) => checkedSummary[i]).length
    : 0;

  return (
    <section className="course-chapter" aria-label="Illustrated chapter">
      {guide && (
        <>
          {/* Cambridge 3rd Edition: IN THIS CHAPTER YOU WILL */}
          <section className="cb-objectives" aria-labelledby={`obj-head-${id}`}>
            <div className="cb-objectives-bar">
              <h3 id={`obj-head-${id}`}>In this chapter you will</h3>
              <span className="cb-pill">
                Ch. {guide.chapterNumber} · {guide.pages} · ~{guide.cramMinutes} min
              </span>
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
                <span className="cb-ext-badge" aria-label="Extended syllabus">&rsaquo; Extended</span>
                <ul>
                  {guide.extendedObjectives.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* Cambridge 3rd Edition: GETTING STARTED */}
          <section className="cb-getting-started" aria-labelledby={`gs-head-${id}`}>
            <div className="cb-gs-bar">Getting started · 1-minute intuition</div>
            <div className="cb-gs-body">
              <h4 id={`gs-head-${id}`}>{guide.gettingStarted.hookTitle}</h4>
              <p>{guide.gettingStarted.story}</p>
              <p className="cb-gs-takeaway">
                <Lightbulb size={16} aria-hidden="true" />
                <span><RichText text={guide.gettingStarted.takeaway} /></span>
              </p>
            </div>
          </section>
        </>
      )}

      {/* Numbered Coursebook Sections (4.1, 4.2, ...) */}
      {topics.map(({ section, title, text, equation, figures }) => {
        const sec = guide?.sections[section];
        return (
          <section key={section} className="course-topic">
            <h3 className="cb-sec-heading">
              <span className="cb-sec-num">{section}</span> {title}
            </h3>

            {sec ? (
              <div className="cb-sec-prose">
                <p className="cb-easy-hook">{sec.easyHook}</p>
                {sec.explain.map((para, idx) => (
                  <p key={idx}><RichText text={para} /></p>
                ))}
              </div>
            ) : (
              <p>{text}</p>
            )}

            {/* Key Words callout strip */}
            {sec && sec.keyWords.length > 0 && (
              <aside className="cb-keywords" aria-label={`Key words for ${section}`}>
                <div className="cb-keywords-head">Key words</div>
                <dl>
                  {sec.keyWords.map((kw) => (
                    <div key={kw.term}>
                      <dt>{kw.term}</dt>
                      <dd>{kw.meaning}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            )}

            {/* Orange KEY EQUATION banner (Coursebook signature) */}
            {sec?.equationBox ? (
              <div className="course-equation">
                <strong>Key equation</strong>
                <div className="cb-eq-body">
                  <p className="cb-eq-words">{sec.equationBox.words}</p>
                  <p className="cb-eq-symbols">{sec.equationBox.symbols}</p>
                  <p className="cb-eq-units">{sec.equationBox.units}</p>
                  {sec.equationBox.rearrangements && sec.equationBox.rearrangements.length > 0 && (
                    <div className="cb-eq-rearrange">
                      <span>Rearrangements &amp; conversions:</span>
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
              <div className="course-equation">
                <strong>Key equation</strong>
                <p>{equation}</p>
              </div>
            ) : null}

            {/* Interactive & Illustrated Coursebook Figures */}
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
                    <b>Figure {section}{String.fromCharCode(97 + i)}</b>&nbsp; {caption}
                  </figcaption>
                  <div className="course-links">
                    <button
                      type="button"
                      aria-expanded={playing === scene + frame}
                      onClick={() => setPlaying(playing === scene + frame ? null : scene + frame)}
                    >
                      {playing === scene + frame ? "Still picture" : "Show stages"}
                    </button>
                    <button
                      type="button"
                      onClick={() => onExplore(part)}
                      aria-label={`Try it · Figure ${section}${String.fromCharCode(97 + i)}`}
                    >
                      Try it <ArrowRight size={15} aria-hidden />
                    </button>
                  </div>
                </figure>
              ))}
            </div>

            {/* Red WORKED EXAMPLE card (Coursebook signature) */}
            {sec?.workedExample && (
              <div className="cb-worked">
                <div className="cb-worked-tab">
                  Worked example {sec.workedExample.number} · {sec.workedExample.title}
                </div>
                <div className="cb-worked-body">
                  <p className="cb-worked-problem">{sec.workedExample.problem}</p>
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

            {/* Teal EXPERIMENTAL SKILLS box */}
            {sec?.practicalBox && (
              <div className="cb-practical">
                <div className="cb-practical-bar">
                  <FlaskConical size={15} aria-hidden="true" />
                  <span>{sec.practicalBox.title}</span>
                </div>
                <div className="cb-practical-body">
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

            {/* Amber EXAM TIP callout */}
            {sec?.examTip && (
              <aside className="cb-exam-tip">
                <AlertTriangle size={16} aria-hidden="true" />
                <div>
                  <strong>Don&rsquo;t lose this mark:</strong> {sec.examTip}
                </div>
              </aside>
            )}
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

      {/* End-of-Chapter Coursebook SUMMARY & Self-Check + Dedicated Worksheet CTA */}
      {guide && (
        <>
          <section className="cb-summary" aria-labelledby={`sum-head-${id}`}>
            <div className="cb-summary-bar">
              <h3 id={`sum-head-${id}`}>Chapter {guide.chapterNumber} Summary</h3>
              <span>{summaryDone} / {guide.summaryRows.length} confident</span>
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
                Practice authentic Cambridge IGCSE MCQs and Structured questions for Chapter {guide.chapterNumber} only — or print the Jubail International School PDF with worked mark scheme.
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
