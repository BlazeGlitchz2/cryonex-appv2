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
  CHEMISTRY_CHAPTER_ORDER,
  CHEMISTRY_COURSEBOOK_GUIDES,
} from "@/lib/data/g9-british-sem1/chemistry-coursebook-guide";
import s from "@/components/study/BiologyChapter.module.css";

type OutlineItem = { id: string; read: boolean };

export function ChemistryBookContents({
  lessons,
  active,
  go,
}: {
  lessons: OutlineItem[];
  active?: string;
  go: (id: string) => void;
}) {
  return (
    <nav aria-label="Chemistry book chapters" className={s.contents}>
      <h2>Chemistry 0620</h2>
      <p className={s.contentsScope}>Cambridge 5th Ed. · Study List Ch. 3–5 (p. 49–123)</p>
      <ol>
        {lessons.map((l) => {
          const g = CHEMISTRY_COURSEBOOK_GUIDES[l.id];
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
      <Link href="/chemistry/worksheets#chapter-3" className={s.contentsLink}>
        <FileText size={15} aria-hidden="true" />
        <span>3 Past-Paper Worksheets (Ch. 3–5)</span>
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </nav>
  );
}

export function ChemistryStudyRoadmap({
  activeId,
  readLessons,
  onSelect,
}: {
  activeId?: string;
  readLessons: Record<string, boolean>;
  onSelect: (id: string) => void;
}) {
  const totalMin = CHEMISTRY_CHAPTER_ORDER.reduce(
    (sum, id) => sum + (CHEMISTRY_COURSEBOOK_GUIDES[id]?.studyMinutes ?? 0),
    0,
  );
  const doneCount = CHEMISTRY_CHAPTER_ORDER.filter((id) => Boolean(readLessons[id])).length;
  const pct = Math.round((doneCount / Math.max(1, CHEMISTRY_CHAPTER_ORDER.length)) * 100);

  return (
    <details className="cram-roadmap">
      <summary>
        <span className="inline-flex items-center gap-2">
          <Clock size={15} aria-hidden="true" />
          Grade 9 British Chemistry Study List Roadmap · Ch. 3–5 (p. 49–123)
        </span>
        <span className="font-mono text-xs text-ink-muted">
          {doneCount}/3 chapters read ({pct}%) · ~{totalMin} min total
        </span>
      </summary>
      <div className="cram-roadmap-body">
        <div className={s.roadmapProgress} aria-hidden="true">
          <div className={s.roadmapProgressFill} style={{ width: `${pct}%` }} />
        </div>
        <div className={s.roadmapGrid}>
          {CHEMISTRY_CHAPTER_ORDER.map((id) => {
            const g = CHEMISTRY_COURSEBOOK_GUIDES[id];
            if (!g) return null;
            const done = Boolean(readLessons[id]);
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
                  <span className={s.roadmapChip}>
                    <PlayCircle size={12} aria-hidden="true" />
                    Video + Diagrams
                  </span>
                  <Link
                    href={`/chemistry/worksheets#chapter-${g.chapterNumber}`}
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

interface ChemMasterRow {
  term: string;
  answer: string;
  extended?: boolean;
}

interface ChemMasterCard {
  id: 3 | 4 | 5 | 99;
  chapterLink?: 3 | 4 | 5;
  title: string;
  subtitle: string;
  formula?: string;
  rows: ChemMasterRow[];
}

const CHEM_MASTER_CARDS: ChemMasterCard[] = [
  {
    id: 3,
    chapterLink: 3,
    title: "Ch. 3 · Chemical Bonding & Structures",
    subtitle: "Covalent, ionic, giant covalent & metallic properties",
    formula: "Share (Cov.) · Transfer (Ionic) · Sea of e⁻ (Metal)",
    rows: [
      { term: "Simple covalent", answer: "Shared electron pairs; weak intermolecular forces → low MP/BP, never conducts (NEVER say 'covalent bonds are weak'!)" },
      { term: "Giant ionic lattice", answer: "Strong electrostatic attraction (+ ↔ −); high MP; conducts molten or (aq) via MOBILE IONS (never electrons!)" },
      { term: "Dot-and-cross rules", answer: "Covalent = overlapping circles + lone pairs (2 for H, 8 for C/N/O/Cl); Ionic = separate square brackets + charges ([Na]⁺[Cl]⁻)", extended: true },
      { term: "Diamond vs Graphite", answer: "Diamond: 4 bonds/C (hard insulator). Graphite: 3 bonds/C, weak forces between sliding layers + delocalised e⁻" },
      { term: "SiO₂ & Metals", answer: "SiO₂: each Si→4 O, each O→2 Si (like diamond). Metals: regular + ion layers (slide = malleable) + sea of delocalised e⁻", extended: true },
    ],
  },
  {
    id: 4,
    chapterLink: 4,
    title: "Ch. 4 · Formulae, Equations & Mᵣ",
    subtitle: "5 compound ions, 7 diatomics, balancing, ionic eq. & Mᵣ",
    formula: "OH⁻ · NO₃⁻ · CO₃²⁻ · SO₄²⁻ · NH₄⁺",
    rows: [
      { term: "Ionic formulae", answer: "Balance charges to zero; simplify (MgO); bracket >1 compound ion (Ca(OH)₂, Al₂(SO₄)₃); Roman numeral = charge (Fe(III)=Fe³⁺)", extended: true },
      { term: "7 Diatomic elements", answer: "H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂ ('Have No Fear Of Ice Cold Beer') — always pairs when alone!" },
      { term: "Balancing & states", answer: "Big front coefficients ONLY (never touch subscripts); (s), (l), (g), (aq) — pure H₂O is ALWAYS (l)!" },
      { term: "Ionic equations", answer: "Split ONLY (aq) ionic compounds; keep (s)/(l)/(g) whole; cancel spectator ions (H⁺+OH⁻→H₂O(l); Ag⁺+Cl⁻→AgCl(s))", extended: true },
      { term: "Aᵣ, Mᵣ & Hydrates", answer: "Aᵣ vs 1/12 of ¹²C; Mᵣ = sum of all Aᵣ (NO units!); hydrated dot `·5H₂O` means ADD + 5×18!" },
    ],
  },
  {
    id: 5,
    chapterLink: 5,
    title: "Ch. 5 · Chemical Calculations (Moles)",
    subtitle: "Avogadro, empirical, gas volume, limiting & titrations",
    formula: "n = m/Mᵣ  ·  V_gas = n × 24 dm³  ·  n = c × V(dm³)",
    rows: [
      { term: "Avogadro's constant", answer: "1 mole = 6.02 × 10²³ particles = Mᵣ in grams (mass MUST be in grams: kg × 1000!)", extended: true },
      { term: "Empirical → Molecular", answer: "Mass/% → ÷ Aᵣ (O=16, NOT 32!) → ÷ smallest → whole ratio (.5 → ×2, .33 → ×3); Molecular = ×(Mᵣ ÷ emp mass)", extended: true },
      { term: "Molar gas volume", answer: "1 mole of ANY gas at r.t.p. = 24 dm³ (24 000 cm³) — never use Mᵣ for gas volume!", extended: true },
      { term: "Limiting reactant", answer: "Convert BOTH reactants to moles, check equation ratio — ONLY the limiting reactant controls product yield!", extended: true },
      { term: "Titration, Yield & Purity", answer: "Divide cm³ ÷ 1000 FIRST! mol/dm³ × Mᵣ = g/dm³; % yield = (actual÷theoretical)×100; % purity = (pure÷impure)×100", extended: true },
    ],
  },
  {
    id: 99,
    title: "100% Coming in the Exam · Zero-Mark Trap Shield",
    subtitle: "Verbatim Cambridge 0620 mark-scheme phrases & guaranteed marks",
    formula: "Exact Words = Full Marks · Zero-Mark Traps Eliminated",
    rows: [
      { term: "Ionic bond (verbatim)", answer: "A strong electrostatic attraction between oppositely charged ions." },
      { term: "Metallic bond (verbatim)", answer: "Electrostatic attraction between positive ions in a giant metallic lattice and a sea of delocalised electrons.", extended: true },
      { term: "Aᵣ definition (verbatim)", answer: "Average mass of the isotopes of an element compared to 1/12th of the mass of an atom of ¹²C." },
      { term: "Top 3 Zero-Mark Traps", answer: "NEVER write: (1) 'covalent bonds are weak', (2) 'molten salt conducts via electrons', (3) 'H₂O(aq)' or forgetting cm³ ÷ 1000!" },
    ],
  },
];

export function ChemistryMasterCheatSheet() {
  const [filter, setFilter] = useState<0 | 3 | 4 | 5 | 99>(0);
  const [quizMode, setQuizMode] = useState(false);
  const [peeked, setPeeked] = useState<Record<string, boolean>>({});

  const visibleCards =
    filter === 0 ? CHEM_MASTER_CARDS : CHEM_MASTER_CARDS.filter((c) => c.id === filter);

  return (
    <section className={s.masterSheet} aria-label="Cambridge IGCSE Chemistry 0620 master revision sheet">
      <div className={s.masterToolbar}>
        <div className={s.masterTitleWrap}>
          <Sparkles size={16} aria-hidden="true" />
          <div>
            <strong>Master Chemistry 0620 Revision Sheet (Ch. 3–5 + 100% Exam Vault)</strong>
            <span>Filter by chapter or turn on Quiz Blur to drill active recall before exams</span>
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

      <div className={s.masterPills} role="group" aria-label="Filter Chemistry master summary by chapter">
        {(
          [
            { id: 0, label: "All (Ch. 3–5 + Exam Vault)" },
            { id: 3, label: "Ch. 3 Bonding" },
            { id: 4, label: "Ch. 4 Formulae" },
            { id: 5, label: "Ch. 5 Moles" },
            { id: 99, label: "100% Exam Must-Know" },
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
          <article key={card.id} className={s.masterCard}>
            <header className={s.masterCardHead}>
              <div>
                <h3>{card.title}</h3>
                <p>{card.subtitle}</p>
              </div>
              {card.chapterLink && (
                <Link href={`/chemistry/worksheets#chapter-${card.chapterLink}`} className={s.masterWsBtn}>
                  Ch. {card.chapterLink} Sheet <ArrowRight size={12} aria-hidden="true" />
                </Link>
              )}
            </header>

            {card.formula && <div className={s.masterEqBanner}>{card.formula}</div>}

            <dl className={s.masterRows}>
              {card.rows.map((row) => {
                const key = `${card.id}-${row.term}`;
                const masked = quizMode && !peeked[key];
                return (
                  <div
                    key={row.term}
                    className={s.masterRow}
                    data-masked={masked ? "true" : undefined}
                    onClick={quizMode ? () => setPeeked((prev) => ({ ...prev, [key]: !prev[key] })) : undefined}
                  >
                    <dt>
                      <span>{row.term}</span>
                      {row.extended && <span className={s.masterExt}>Ext</span>}
                    </dt>
                    <dd>
                      <span className={masked ? s.masterBlur : undefined}>{row.answer}</span>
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
