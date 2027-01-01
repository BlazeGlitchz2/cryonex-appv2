"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  Compass,
  Eye,
  EyeOff,
  FileText,
  Sparkles,
} from "lucide-react";
import {
  MATH_CHAPTER_ORDER,
  MATH_COURSEBOOK_GUIDES,
} from "@/lib/data/g9-british-sem1/math-coursebook-guide";
import s from "@/components/study/BiologyChapter.module.css";

type OutlineItem = { id: string; read: boolean };

const SHORT_LABELS: Record<string, { badge: string; name: string }> = {
  "math-ch3-angles": { badge: "3A", name: "Ch. 3: Lines, Angles & Polygons" },
  "math-ch3-circles": { badge: "3B", name: "Ch. 3: Circles & Construction" },
  "math-ch5-fractions": { badge: "5A", name: "Ch. 5: Fractions & Percentages" },
  "math-ch5-stdform": { badge: "5B", name: "Ch. 5: Standard Form" },
};

export function MathBookContents({
  lessons,
  active,
  go,
}: {
  lessons: OutlineItem[];
  active?: string;
  go: (id: string) => void;
}) {
  return (
    <nav aria-label="Mathematics book chapters" className={s.contents}>
      <h2>Math 0580</h2>
      <p className={s.contentsScope}>Cambridge 3rd Ed. · Study List Ch. 3 &amp; 5 (p. 70–179)</p>
      <ol>
        {lessons.map((l) => {
          const g = MATH_COURSEBOOK_GUIDES[l.id];
          if (!g) return null;
          const meta = SHORT_LABELS[l.id];
          return (
            <li key={l.id}>
              <button
                type="button"
                aria-current={l.id === active ? "step" : undefined}
                onClick={() => go(l.id)}
              >
                <span>{meta?.badge ?? `0${g.chapterNumber}`}</span>
                <strong>
                  {meta?.name ?? g.title} ({g.studyMinutes}m)
                </strong>
                {l.read && <Check size={15} aria-label="Read" />}
              </button>
            </li>
          );
        })}
      </ol>
      <Link href="/math/worksheets#chapter-3" className={s.contentsLink}>
        <FileText size={15} aria-hidden="true" />
        <span>Past-Paper Worksheets (Ch. 3 &amp; 5)</span>
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
      <Link href="/math/worksheets#unit-5-school" className={s.contentsLink} style={{ marginTop: "0.45rem" }}>
        <FileText size={15} aria-hidden="true" />
        <span>Jubail Unit 5 School WS (Q1–Q19)</span>
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </nav>
  );
}

export function MathStudyRoadmap({
  activeId,
  readLessons,
  onSelect,
}: {
  activeId?: string;
  readLessons: Record<string, boolean>;
  onSelect: (id: string) => void;
}) {
  const totalMin = MATH_CHAPTER_ORDER.reduce(
    (sum, id) => sum + (MATH_COURSEBOOK_GUIDES[id]?.studyMinutes ?? 0),
    0,
  );
  const doneCount = MATH_CHAPTER_ORDER.filter((id) => Boolean(readLessons[id])).length;
  const pct = Math.round((doneCount / Math.max(1, MATH_CHAPTER_ORDER.length)) * 100);

  return (
    <details className="cram-roadmap">
      <summary>
        <span className="inline-flex items-center gap-2">
          <Clock size={15} aria-hidden="true" />
          Grade 9 British Mathematics 0580 Study List Roadmap · Ch. 3 &amp; Ch. 5 (Ex 3.1–3.9 · 5.1–5.14)
        </span>
        <span className="font-mono text-xs text-ink-muted">
          {doneCount}/{MATH_CHAPTER_ORDER.length} units read ({pct}%) · ~{totalMin} min total
        </span>
      </summary>
      <div className="cram-roadmap-body">
        <div className={s.roadmapProgress} aria-hidden="true">
          <div className={s.roadmapProgressFill} style={{ width: `${pct}%` }} />
        </div>
        <div className={s.roadmapGrid}>
          {MATH_CHAPTER_ORDER.map((id) => {
            const g = MATH_COURSEBOOK_GUIDES[id];
            if (!g) return null;
            const done = Boolean(readLessons[id]);
            const meta = SHORT_LABELS[id];
            return (
              <div
                key={id}
                className={s.roadmapCard}
                data-active={activeId === id ? "true" : undefined}
                data-done={done ? "true" : undefined}
              >
                <button
                  type="button"
                  className={s.roadmapMainBtn}
                  aria-current={activeId === id ? "step" : undefined}
                  onClick={() => onSelect(id)}
                >
                  <div className={s.roadmapMeta}>
                    <span className={s.roadmapNum}>Ch. {meta?.badge ?? g.chapterNumber}</span>
                    <span>
                      {g.pages} · {g.studyMinutes}m
                    </span>
                    {done && (
                      <span className={s.roadmapDone}>
                        <Check size={12} strokeWidth={2.8} aria-hidden="true" />
                        Read
                      </span>
                    )}
                  </div>
                  <strong className={s.roadmapTitle}>{g.title}</strong>
                </button>
                <div className={s.roadmapFoot}>
                  <span className={s.roadmapChip}>
                    <Compass size={12} aria-hidden="true" />
                    Diagrams + Lab
                  </span>
                  <Link
                    href={`/math/worksheets#chapter-${g.chapterNumber}`}
                    className={s.roadmapWsLink}
                  >
                    <FileText size={12} aria-hidden="true" />
                    Ch. {g.chapterNumber} Sheet
                    <ArrowRight size={11} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </details>
  );
}

interface MathMasterRow {
  term: string;
  answer: string;
  extended?: boolean;
}

interface MathMasterCard {
  id: string;
  chapterLink?: 3 | 5;
  title: string;
  subtitle: string;
  formula?: string;
  rows: MathMasterRow[];
}

const MATH_MASTER_CARDS: MathMasterCard[] = [
  {
    id: "3a",
    chapterLink: 3,
    title: "Ch. 3 (3.1–3.4) · Lines, Angles & Polygons",
    subtitle: "Parallel lines, triangles, quadrilaterals & polygon formulas",
    formula: "S = (n − 2) × 180° · e = 360° ÷ n · I + E = 180°",
    rows: [
      { term: "Parallel line reasons", answer: "Corresponding (=), Alternate (=), Co-interior (sum 180°) — NEVER write Z, F, or C angles!" },
      { term: "Straight / Point / X", answer: "Straight line = 180°; point = 360°; vertically opposite angles are equal." },
      { term: "Triangles", answer: "Sum = 180°; isosceles equal angles sit opposite equal hatch sides; exterior e = a + b." },
      { term: "Quadrilaterals (360°)", answer: "Parallelogram: 0 symmetry lines, order 2 rotation. 90° diagonals: ONLY square, rhombus, kite." },
      { term: "Find regular sides n", answer: "Subtract from 180° FIRST (e = 180° − i), then n = 360° ÷ e (must be an integer!).", extended: true },
    ],
  },
  {
    id: "3b",
    chapterLink: 3,
    title: "Ch. 3 (3.5–3.6) · Circles & Construction",
    subtitle: "Circle parts, π formulas & ruler-and-compasses SSS rules",
    formula: "C = πd = 2πr · A = πr² · Semi P = πr + 2r",
    rows: [
      { term: "Sector vs Segment", answer: "Sector = 2 radii + arc (pizza slice). Segment = straight chord + arc. Tangent touches 1 point at 90°." },
      { term: "Radius first!", answer: "ALWAYS halve diameter (r = d ÷ 2) BEFORE plugging into A = πr²!" },
      { term: "Semicircle perimeter", answer: "Curved half + flat straight diameter = πr + 2r (don't forget + 2r!)." },
      { term: "Arc & Sector (Ext.)", answer: "Arc = (θ/360) × 2πr; Sector Area = (θ/360) × πr²; Sector Perimeter = Arc + 2r.", extended: true },
      { term: "SSS Construction", answer: "Rough sketch → longest base → intersecting compass arcs → KEEP ALL ARCS VISIBLE for [M1]!" },
    ],
  },
  {
    id: "5a",
    chapterLink: 5,
    title: "Ch. 5 (5.1–5.3) · Fractions & Percentages",
    subtitle: "Non-calculator fraction arithmetic, multipliers & reverse %",
    formula: "% chg = (chg ÷ orig) × 100% · Orig = New ÷ m",
    rows: [
      { term: "Fraction Line 1", answer: "ALWAYS convert mixed numbers → improper fractions first! Show every step on 'Show that' Qs." },
      { term: "+/− vs ×/÷", answer: "+/− needs LCD (add/sub tops only); × cross-cancels early; ÷ = Keep–Flip–Change (reciprocal)." },
      { term: "% Change rule", answer: "ALWAYS divide by the ORIGINAL value: (change ÷ original) × 100%." },
      { term: "Multipliers", answer: "+15% → ×1.15; −15% → ×0.85; successive changes multiply (1.20 × 0.80 = 0.96 = −4%).", extended: true },
      { term: "Reverse % (Ext.)", answer: "Original = New ÷ Multiplier (e.g. $480 after 20% off → 480 ÷ 0.80 = $600 — NEVER +20% of 480!).", extended: true },
    ],
  },
  {
    id: "5b",
    chapterLink: 5,
    title: "Ch. 5 (5.4) · Standard Form (A × 10ⁿ)",
    subtitle: "Conversions, non-calculator operations & seesaw re-normalisation",
    formula: "A × 10ⁿ (1 ≤ A < 10) · Seesaw: Front ↓10× ⇒ Power +1",
    rows: [
      { term: "Strict format", answer: "1 ≤ A < 10 and n is an integer. Never leave 35×10⁷, 10×10⁴, or 0.4×10⁻³!" },
      { term: "Negative power trick", answer: "0.00042 → first non-zero digit '4' is 4th after decimal point ⇒ 4.2 × 10⁻⁴." },
      { term: "Multiply & Divide", answer: "×: multiply fronts & ADD powers. ÷: divide fronts & SUBTRACT powers (watch m − (−k) = m + k!).", extended: true },
      { term: "Add & Subtract", answer: "Match BOTH to the larger power of 10 first (NEVER add powers when adding!).", extended: true },
      { term: "Calculator display", answer: "NEVER copy '4.2E-4' onto an exam script — write 4.2 × 10⁻⁴ explicitly!" },
    ],
  },
];

export function MathMasterCheatSheet() {
  const [quizMode, setQuizMode] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  function toggleReveal(key: string) {
    setRevealed((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <section className={s.masterSheet} aria-label="Master IGCSE Mathematics 0580 Revision Sheet">
      <header className={s.masterHead}>
        <div>
          <span className={s.masterKicker}>
            <Sparkles size={13} aria-hidden="true" />
            ONE-PAGE CRAM SHEET · CAMBRIDGE 0580 (3RD ED.)
          </span>
          <h3>Master Mathematics 0580 Revision Sheet (Ch. 3 &amp; Ch. 5)</h3>
          <p>
            Every parallel-line reason, polygon formula, circle rule, non-calculator fraction law, reverse-percentage equation &amp; standard-form trap in one place.
          </p>
        </div>
        <button
          type="button"
          className={s.masterToggle}
          aria-pressed={quizMode}
          onClick={() => {
            setQuizMode((v) => !v);
            setRevealed({});
          }}
        >
          {quizMode ? <Eye size={14} aria-hidden="true" /> : <EyeOff size={14} aria-hidden="true" />}
          <span>{quizMode ? "Reveal all answers" : "Quiz blur mode"}</span>
        </button>
      </header>

      <div className={s.masterGrid}>
        {MATH_MASTER_CARDS.map((card) => (
          <article key={card.id} className={s.masterCard}>
            <div className={s.masterCardHead}>
              <div>
                <h4>{card.title}</h4>
                <p>{card.subtitle}</p>
              </div>
              {card.chapterLink && (
                <Link href={`/math/worksheets#chapter-${card.chapterLink}`} className={s.masterWsBtn}>
                  Ch. {card.chapterLink} Sheet <ArrowRight size={12} aria-hidden="true" />
                </Link>
              )}
            </div>
            {card.formula && <div className={s.masterFormula}>{card.formula}</div>}
            <dl className={s.masterRows}>
              {card.rows.map((row) => {
                const key = `${card.id}-${row.term}`;
                const masked = quizMode && !revealed[key];
                return (
                  <div key={row.term} className={s.masterRow}>
                    <dt>
                      <span>{row.term}</span>
                      {row.extended && <span className={s.masterExt}>Ext</span>}
                    </dt>
                    <dd>
                      {quizMode ? (
                        <button
                          type="button"
                          className={s.masterMaskBtn}
                          data-masked={masked ? "true" : undefined}
                          aria-expanded={!masked}
                          onClick={() => toggleReveal(key)}
                        >
                          <span className={masked ? s.masterBlur : undefined}>{row.answer}</span>
                          {masked && <em className={s.masterTap}>Tap to reveal</em>}
                        </button>
                      ) : (
                        row.answer
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
