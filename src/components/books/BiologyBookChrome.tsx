"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  Eye,
  EyeOff,
  FileText,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import {
  BIOLOGY_CHAPTER_ORDER,
  BIOLOGY_COURSEBOOK_GUIDES,
} from "@/lib/data/g9-british-sem1/biology-coursebook-guide";
import s from "@/components/study/BiologyChapter.module.css";

type OutlineItem = { id: string; read: boolean };

export function BiologyBookContents({
  lessons,
  active,
  go,
}: {
  lessons: OutlineItem[];
  active?: string;
  go: (id: string) => void;
}) {
  return (
    <nav aria-label="Biology book chapters" className={s.contents}>
      <h2>Biology 0610</h2>
      <p className={s.contentsScope}>Mary Jones 4th Ed. · Study List Ch. 4–7 (p. 68–142)</p>
      <ol>
        {lessons.map((l) => {
          const g = BIOLOGY_COURSEBOOK_GUIDES[l.id];
          if (!g) return null;
          return (
            <li key={l.id}>
              <button
                type="button"
                aria-current={l.id === active ? "step" : undefined}
                onClick={() => go(l.id)}
              >
                <span>0{g.chapterNumber}</span>
                <strong>
                  {g.title} ({g.studyMinutes}m)
                </strong>
                {l.read && <Check size={15} aria-label="Read" />}
              </button>
            </li>
          );
        })}
      </ol>
      <Link href="/biology/worksheets#chapter-4" className={s.contentsLink}>
        <FileText size={15} aria-hidden="true" />
        <span>4 Past-Paper Worksheets (Ch. 4–7)</span>
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </nav>
  );
}

export function BiologyStudyRoadmap({
  activeId,
  readLessons,
  onSelect,
}: {
  activeId?: string;
  readLessons: Record<string, boolean>;
  onSelect: (id: string) => void;
}) {
  const totalMin = BIOLOGY_CHAPTER_ORDER.reduce(
    (sum, id) => sum + (BIOLOGY_COURSEBOOK_GUIDES[id]?.studyMinutes ?? 0),
    0,
  );
  const doneCount = BIOLOGY_CHAPTER_ORDER.filter((id) => Boolean(readLessons[id])).length;
  const pct = Math.round((doneCount / Math.max(1, BIOLOGY_CHAPTER_ORDER.length)) * 100);

  return (
    <details className="cram-roadmap">
      <summary>
        <span className="inline-flex items-center gap-2">
          <Clock size={15} aria-hidden="true" />
          Grade 9 British Biology Study List Roadmap · Ch. 4–7 (p. 68–142)
        </span>
        <span className="font-mono text-xs text-ink-muted">
          {doneCount}/4 chapters read ({pct}%) · ~{totalMin} min total
        </span>
      </summary>
      <div className="cram-roadmap-body">
        <div className={s.roadmapProgress} aria-hidden="true">
          <div className={s.roadmapProgressFill} style={{ width: `${pct}%` }} />
        </div>
        <div className={s.roadmapGrid}>
          {BIOLOGY_CHAPTER_ORDER.map((id) => {
            const g = BIOLOGY_COURSEBOOK_GUIDES[id];
            if (!g) return null;
            const done = Boolean(readLessons[id]);
            const hasVideo =
              g.chapterNumber === 4 ||
              g.chapterNumber === 5 ||
              g.chapterNumber === 6 ||
              g.chapterNumber === 7;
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
                    <span className={s.roadmapNum}>Ch. {g.chapterNumber}</span>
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
                  {hasVideo && (
                    <span className={s.roadmapChip}>
                      <PlayCircle size={12} aria-hidden="true" />
                      Video
                    </span>
                  )}
                  <Link
                    href={`/biology/worksheets#chapter-${g.chapterNumber}`}
                    className={s.roadmapWsLink}
                  >
                    <FileText size={12} aria-hidden="true" />
                    Worksheet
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

interface MasterRow {
  term: string;
  answer: string;
  swatches?: [string, string];
  extended?: boolean;
}

interface MasterChapterCard {
  chapter: 4 | 5 | 6 | 7;
  title: string;
  subtitle: string;
  formula?: string;
  rows: MasterRow[];
}

const MASTER_CARDS: MasterChapterCard[] = [
  {
    chapter: 4,
    title: "Ch. 4 · 5 Food Tests & DNA",
    subtitle: "Elements, polymers, reagents & base pairing",
    rows: [
      {
        term: "Starch",
        answer: "Iodine (cold): orange-brown → blue-black",
        swatches: ["#c97a2b", "#1b2559"],
      },
      {
        term: "Reducing sugar",
        answer: "Benedict's + 80 °C water bath: blue → green/yellow/orange/brick-red ppt.",
        swatches: ["#2563eb", "#c2410c"],
      },
      {
        term: "Protein",
        answer: "Biuret (cold): pale blue → lilac / purple",
        swatches: ["#3b82f6", "#7e22ce"],
      },
      {
        term: "Lipids (fats/oils)",
        answer: "Shake in ethanol → pour in cold water → cloudy milky-white emulsion",
        swatches: ["#cbd5e1", "#f8fafc"],
      },
      {
        term: "Vitamin C",
        answer: "DCPIP: blue → colourless (fewer drops = higher concentration)",
        swatches: ["#1d4ed8", "#e2e8f0"],
      },
      {
        term: "DNA",
        answer: "Double helix · complementary base pairs A–T and C–G",
        extended: true,
      },
    ],
  },
  {
    chapter: 5,
    title: "Ch. 5 · Enzymes & Denaturation",
    subtitle: "Active sites, collisions, optimum temp & pH",
    rows: [
      {
        term: "Protein catalysts",
        answer: "Speed up all metabolic reactions without being changed or used up",
      },
      {
        term: "Specificity",
        answer: "Active site has a complementary shape to one substrate → ES complex",
      },
      {
        term: "Low temperature",
        answer: "Low kinetic energy → fewer frequent effective collisions (inactive, reversible)",
      },
      {
        term: "High temp / extreme pH",
        answer: "DENATURES — active site permanently changes shape (NEVER write 'dies'!)",
      },
      {
        term: "Optimum pH",
        answer: "Pepsin ~pH 2 (stomach), Amylase ~pH 7 (mouth), Trypsin/Lipase ~pH 8 (duodenum)",
      },
    ],
  },
  {
    chapter: 6,
    title: "Ch. 6 · Photosynthesis & Leaf",
    subtitle: "Equations, mineral ions, leaf layers & limiting factors",
    formula: "6CO₂ + 6H₂O —(light & chlorophyll)→ C₆H₁₂O₆ + 6O₂",
    rows: [
      {
        term: "Mineral ions",
        answer: "Nitrate (NO₃⁻) → amino acids/proteins; Magnesium (Mg²⁺) → chlorophyll (yellow if low)",
      },
      {
        term: "Starch leaf test",
        answer: "Boil water → hot ethanol water bath (flame OFF!) → warm rinse → iodine",
      },
      {
        term: "HC Indicator",
        answer: "Bright light = Purple (low CO₂) · Normal = Red · Dark = Yellow (high CO₂)",
        swatches: ["#7e22ce", "#eab308"],
        extended: true,
      },
      {
        term: "Limiting factors",
        answer: "Rising slope = x-axis factor limits; Flat plateau = another factor now limits",
        extended: true,
      },
    ],
  },
  {
    chapter: 7,
    title: "Ch. 7 · Diet, Enzymes & Villi",
    subtitle: "Deficiencies, bile vs lipase & ileum absorption",
    rows: [
      {
        term: "Deficiencies",
        answer: "Vit C → Scurvy · Vit D/Ca → Rickets · Iron → Anaemia · Fibre → Constipation",
      },
      {
        term: "Bile (NOT an enzyme!)",
        answer: "Made in liver, stored in gall bladder; neutralises HCl + emulsifies fats physically",
      },
      {
        term: "Digestive enzymes",
        answer: "Amylase (starch→maltose), Maltase on epithelium (maltose→glucose), Pepsin/Trypsin (protein→amino acids), Lipase (fats→fatty acids + glycerol)",
      },
      {
        term: "Villus adaptations",
        answer: "Microvilli (huge SA), 1-cell epithelium (short distance), capillaries (glucose & amino acids → liver), lacteal (fats); most water absorbed in small intestine",
      },
    ],
  },
];

export function BiologyMasterCheatSheet() {
  const [filter, setFilter] = useState<0 | 4 | 5 | 6 | 7>(0);
  const [quizMode, setQuizMode] = useState(false);
  const [peeked, setPeeked] = useState<Record<string, boolean>>({});

  const visibleCards =
    filter === 0 ? MASTER_CARDS : MASTER_CARDS.filter((c) => c.chapter === filter);

  return (
    <section
      className={s.masterSheet}
      aria-label="Cambridge IGCSE Biology 0610 master revision sheet"
    >
      <div className={s.masterToolbar}>
        <div className={s.masterTitleWrap}>
          <Sparkles size={16} aria-hidden="true" />
          <div>
            <strong>Master Biology 0610 Revision Sheet (Ch. 4–7)</strong>
            <span>Filter by chapter or turn on Quiz Blur to test active recall before exams</span>
          </div>
        </div>
        <button
          type="button"
          className={s.masterQuizBtn}
          aria-pressed={quizMode}
          onClick={() => {
            setQuizMode((v) => !v);
            setPeeked({});
          }}
        >
          {quizMode ? <Eye size={14} aria-hidden="true" /> : <EyeOff size={14} aria-hidden="true" />}
          <span>{quizMode ? "Reveal all answers" : "Quiz blur mode"}</span>
        </button>
      </div>

      <div className={s.masterPills} role="group" aria-label="Filter master summary by chapter">
        {(
          [
            { id: 0, label: "All (Ch. 4–7)" },
            { id: 4, label: "Ch. 4 Molecules" },
            { id: 5, label: "Ch. 5 Enzymes" },
            { id: 6, label: "Ch. 6 Plants" },
            { id: 7, label: "Ch. 7 Digestion" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={filter === tab.id}
            className={s.masterPill}
            onClick={() => setFilter(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className={s.masterGrid}>
        {visibleCards.map((card) => (
          <article key={card.chapter} className={s.masterCard}>
            <header className={s.masterCardHead}>
              <div>
                <h3>{card.title}</h3>
                <p>{card.subtitle}</p>
              </div>
              <Link
                href={`/biology/worksheets#chapter-${card.chapter}`}
                className={s.masterWsBtn}
              >
                Ch. {card.chapter} Sheet <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </header>

            {card.formula && (
              <div className={s.masterEqBanner}>{card.formula}</div>
            )}

            <dl className={s.masterRows}>
              {card.rows.map((row) => {
                const key = `${card.chapter}-${row.term}`;
                const masked = quizMode && !peeked[key];
                return (
                  <div
                    key={row.term}
                    className={s.masterRow}
                    data-masked={masked ? "true" : undefined}
                    onClick={
                      quizMode
                        ? () => setPeeked((prev) => ({ ...prev, [key]: !prev[key] }))
                        : undefined
                    }
                  >
                    <dt>
                      <span>{row.term}</span>
                      {row.extended && <span className={s.masterExt}>Ext</span>}
                    </dt>
                    <dd>
                      {row.swatches && !masked && (
                        <span className={s.masterSwatches} aria-hidden="true">
                          <span className={s.masterDot} style={{ background: row.swatches[0] }} />
                          <span>→</span>
                          <span className={s.masterDot} style={{ background: row.swatches[1] }} />
                        </span>
                      )}
                      <span className={masked ? s.masterBlur : undefined}>
                        {row.answer}
                      </span>
                      {masked && <span className={s.masterTapHint}>Tap to reveal</span>}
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
