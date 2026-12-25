import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Clock, FileText } from "lucide-react";
import { chapterOpenings, type ChapterOpening } from "./physics-reader-data";
import { PHYSICS_COURSEBOOK_GUIDES, CRAM_CHAPTER_ORDER } from "@/lib/data/g9-british-sem1/physics-coursebook-guide";
import styles from "./PhysicsBookOpening.module.css";

function Plate({ chapter: c }: { chapter: ChapterOpening }) {
  // The near and far force arrows deliberately share length: only the lever arm varies.
  const label = { fontFamily: "system-ui, sans-serif", fontSize: 13 };
  return (
    <figure className={styles.figure}>
      <div className={styles.plateMeta}><span>Figure {c.number}</span><span>{c.title}</span></div>
      <svg viewBox="0 0 302 124" role="img" aria-label={c.figure} className={styles.drawing}>
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {c.number === 4 && <>
            <path className={styles.solid} d="M34 71h228v6H34z"/><circle cx="36" cy="74" r="8" className={styles.hinge}/>
            <g className={styles.accentLine}><path d="M89 37v31m-5-6 5 6 5-6M248 37v31m-5-6 5 6 5-6"/></g>
            <path strokeWidth="1" strokeDasharray="2 3" d="M36 85v24m53-28v12m159-12v28"/>
            <path strokeWidth="1" d="M36 93h53m-53 16h212"/>
            <g {...label} stroke="none" fill="currentColor"><text x="15" y="59">hinge</text><text x="71" y="28">10 N</text><text x="232" y="28">10 N</text><text x="96" y="97">0.2 m</text><text x="151" y="121">0.8 m</text></g>
          </>}
          {c.number === 5 && <>
            <path d="M41 18h216M80 18v9l-9 3 18 5-18 5 18 5-18 5 18 5-9 3v8M198 18v10l-10 4 20 8-20 8 20 8-20 8 20 8-10 5v18"/>
            <path strokeDasharray="3 4" strokeWidth="1" d="M53 66h186M196 95h43"/>
            <path className={styles.accentLine} d="M230 66v29m-4-24 4-5 4 5m-8 19 4 5 4-5"/>
            <rect x="185" y="95" width="26" height="16" rx="3" className={styles.hinge}/>
            <g {...label} stroke="none" fill="currentColor"><text x="48" y="91">8 cm</text><text x="148" y="102">12 cm</text><text x="239" y="85">+4 cm</text></g>
          </>}
          {c.number === 6 && <>
            <path strokeDasharray="3 4" d="M130 22v76"/><path d="M22 109h255"/><circle cx="130" cy="25" r="10" className={styles.hinge}/><circle cx="130" cy="93" r="10" className={styles.solid}/>
            <path className={styles.accentLine} d="M150 59v29m-5-6 5 6 5-6"/>
            <g {...label} stroke="none" fill="currentColor"><text x="154" y="29">released from rest</text><text x="155" y="100">moving faster</text><text x="23" y="59">height lost</text></g>
          </>}
          {c.number === 7 && <>
            <circle cx="47" cy="34" r="10" className={styles.hinge}/><path d="M47 16v-4m0 40v4m18-22h5m-45 0h5m29-13 4-4m-31 30-4 4"/>
            <path className={styles.accentLine} d="M66 50l28 23m-9-2 9 2-4-8"/><path d="m68 91 36-22 10 15-36 22zm16 9 34 6"/>
            <path d="m177 93 13-15 17 2 9 13zm36 0 11-11 12 1 8 10zm-21-17 10-16 13 4 6 16z"/><path strokeDasharray="3 4" d="m223 76 9-12 13 3 7 13z"/>
            <g {...label} stroke="none" fill="currentColor"><text x="73" y="28">sunlight</text><text x="181" y="34">coal stock</text><text x="178" y="114">used up</text></g>
          </>}
          {c.number === 8 && <>
            <path d="M31 96h94m55 0h95"/><path strokeDasharray="3 3" d="M32 47h243"/>
            <rect x="48" y="47" width="32" height="24" rx="2" className={styles.hinge}/><rect x="196" y="47" width="32" height="24" rx="2" className={styles.hinge}/>
            <path className={styles.accentLine} d="M95 91V51m-5 6 5-6 5 6m144 34V51m-5 6 5-6 5 6"/>
            <g {...label} stroke="none" fill="currentColor"><text x="44" y="28">Lift A</text><text x="192" y="28">Lift B</text><text x="28" y="117">6 s · 20 W</text><text x="176" y="117">3 s · 40 W</text></g>
          </>}
        </g>
      </svg>
      <figcaption><b>{c.case}</b> {c.relationship}</figcaption>
    </figure>
  );
}

export function PhysicsBookOpening({ id, onRead, onPractice }: { id: string; onRead: () => void; onPractice: () => void }) {
  const c = chapterOpenings[id];
  if (!c) return null;
  return <section className={styles.spread} aria-labelledby="chapter-frontispiece">
    <h1 className={styles.band}><span>Chapter {c.number}</span>{c.title}</h1>
    <div className={styles.copy}>
      <p className={styles.kicker}>Getting started</p>
      <h2 id="chapter-frontispiece" tabIndex={-1}>{c.question}</h2>
      <p className={styles.lede}>{c.note}</p>
      <div className={styles.actions}>
        <button type="button" onClick={onRead}>Read chapter {c.number} <ArrowDown size={16} aria-hidden/></button>
        {c.sheet && c.card ? <Link href={`/physics/worksheets#notes-s${c.sheet}-q${c.card}`}>{c.practice} <ArrowRight size={15} aria-hidden/></Link>
          : <button type="button" className={styles.secondary} onClick={onPractice}>{c.practice} <ArrowRight size={15} aria-hidden/></button>}
      </div>
    </div>
    <Plate chapter={c}/>
  </section>;
}

type Outline = { id: string; read: boolean };
export function PhysicsBookContents({ lessons, active, go }: { lessons: Outline[]; active?: string; go: (id: string) => void }) {
  return <nav aria-label="Physics book chapters" className={styles.contents}>
    <p className={styles.kicker}>CAMBRIDGE IGCSE · 0625</p>
    <h2>Chapters</h2>
    <p className={styles.scope}>Semester 1 Study List · Ch. 4–8 (~3 hrs total)</p>
    <ol>{lessons.map(l => {
      const c = chapterOpenings[l.id]; if (!c) return null;
      const g = PHYSICS_COURSEBOOK_GUIDES[l.id];
      return <li key={l.id}><button type="button" aria-current={l.id===active?"step":undefined} onClick={()=>go(l.id)}>
        <span>{String(c.number).padStart(2,"0")}</span>
        <strong>{c.title}{g ? ` (${g.cramMinutes}m)` : ""}</strong>
        {l.read && <Check size={15} aria-label="Read"/>}
      </button></li>;
    })}</ol>
    <Link href="/physics/worksheets#chapter-4"><FileText size={15} aria-hidden/>5 Chapter Past-Paper Worksheets <ArrowRight size={15} aria-hidden/></Link>
    <Link href="/physics/worksheets#s4-q1">All school worksheets 4–13 <ArrowRight size={15} aria-hidden/></Link>
  </nav>;
}

export function PhysicsCramRoadmap({ activeId, readLessons, onSelect }: {
  activeId?: string;
  readLessons: Record<string, boolean>;
  onSelect: (id: string) => void;
}) {
  const totalMin = CRAM_CHAPTER_ORDER.reduce((sum, id) => sum + (PHYSICS_COURSEBOOK_GUIDES[id]?.cramMinutes ?? 0), 0);
  const doneCount = CRAM_CHAPTER_ORDER.filter((id) => Boolean(readLessons[id])).length;
  return (
    <details className="cram-roadmap">
      <summary>
        <span className="inline-flex items-center gap-2">
          <Clock size={15} aria-hidden="true" />
          3-Hour Exam Cram Plan · Grade 9 British Study List (Ch. 4–8 · excl. pressure)
        </span>
        <span className="font-mono text-xs text-ink-muted">
          {doneCount}/5 chapters done · {totalMin} min total
        </span>
      </summary>
      <div className="cram-roadmap-body">
        <div className="cram-grid">
          {CRAM_CHAPTER_ORDER.map((id) => {
            const g = PHYSICS_COURSEBOOK_GUIDES[id];
            if (!g) return null;
            const done = Boolean(readLessons[id]);
            return (
              <div key={id} className="flex flex-col gap-1">
                <button
                  type="button"
                  className="cram-card"
                  aria-current={activeId === id ? "step" : undefined}
                  onClick={() => onSelect(id)}
                >
                  <small>
                    Ch. {g.chapterNumber} · {g.pages} · {g.cramMinutes} min {done ? "· ✓" : ""}
                  </small>
                  <strong>{g.title}</strong>
                </button>
                <div className="flex items-center gap-3 px-1 text-xs">
                  <Link href={`/physics/worksheets#chapter-${g.chapterNumber}`} className="font-semibold text-[#006d76] hover:underline">
                    Ch. {g.chapterNumber} Sheet
                  </Link>
                  <a href={g.worksheetPdf} target="_blank" rel="noreferrer" className="text-ink-muted hover:text-ink hover:underline">
                    PDF
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </details>
  );
}
