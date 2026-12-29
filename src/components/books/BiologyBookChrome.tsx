"use client";

import Link from "next/link";
import { ArrowRight, Check, Clock, FileText } from "lucide-react";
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

  return (
    <details className="cram-roadmap">
      <summary>
        <span className="inline-flex items-center gap-2">
          <Clock size={15} aria-hidden="true" />
          Grade 9 British Biology Study List Roadmap · Ch. 4–7 (p. 68–142)
        </span>
        <span className="font-mono text-xs text-ink-muted">
          {doneCount}/4 chapters read · ~{totalMin} min total
        </span>
      </summary>
      <div className="cram-roadmap-body">
        <div className="cram-grid">
          {BIOLOGY_CHAPTER_ORDER.map((id) => {
            const g = BIOLOGY_COURSEBOOK_GUIDES[id];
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
                    Ch. {g.chapterNumber} · {g.pages} · {g.studyMinutes} min {done ? "· ✓" : ""}
                  </small>
                  <strong>{g.title}</strong>
                </button>
                <div className="flex items-center gap-3 px-1 text-xs">
                  <Link
                    href={`/biology/worksheets#chapter-${g.chapterNumber}`}
                    className="font-semibold text-[#00747d] hover:underline"
                  >
                    Ch. {g.chapterNumber} Past-Paper Sheet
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

export function BiologyMasterCheatSheet() {
  return (
    <div className={s.cheatGrid} aria-label="Cambridge IGCSE Biology 0610 master revision sheet">
      <div className={s.cheatBlock}>
        <h3>Ch. 4 · 5 Food Tests &amp; DNA</h3>
        <ul>
          <li><strong>Starch:</strong> Iodine (orange-brown → blue-black, cold)</li>
          <li><strong>Reducing sugar:</strong> Benedict&apos;s + 80 °C water bath (blue → brick-red)</li>
          <li><strong>Protein:</strong> Biuret (blue → lilac/purple, cold)</li>
          <li><strong>Lipids:</strong> Shake in ethanol → pour in cold water → cloudy white emulsion</li>
          <li><strong>Vitamin C:</strong> DCPIP (blue/purple → colourless; fewer drops = stronger)</li>
          <li><strong>DNA (Ext.):</strong> Double helix · A–T and C–G complementary base pairs</li>
        </ul>
      </div>
      <div className={s.cheatBlock}>
        <h3>Ch. 5 · Enzymes &amp; Denaturation</h3>
        <ul>
          <li><strong>Protein catalysts:</strong> speed up all metabolic reactions, unchanged</li>
          <li><strong>Specificity:</strong> active site has a <em>complementary</em> shape → ES complex</li>
          <li><strong>Cold:</strong> low kinetic energy, slow collisions (inactive, reversible)</li>
          <li><strong>Hot / extreme pH:</strong> DENATURES (active site changes shape — NEVER &ldquo;dies&rdquo;!)</li>
          <li><strong>Optimum pH:</strong> Pepsin ~2 (stomach), Amylase ~7 (mouth), Trypsin ~8 (duodenum)</li>
        </ul>
      </div>
      <div className={s.cheatBlock}>
        <h3>Ch. 6 · Photosynthesis &amp; Leaf</h3>
        <ul>
          <li><strong>Balanced:</strong> 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (light &amp; chlorophyll)</li>
          <li><strong>Mineral ions:</strong> Nitrate → amino acids/proteins; Magnesium → chlorophyll</li>
          <li><strong>Starch leaf test:</strong> Boil → hot ethanol water bath (flame OFF!) → rinse → iodine</li>
          <li><strong>HC Indicator (Ext.):</strong> Bright light = Purple; Normal = Red; Dark = Yellow</li>
          <li><strong>Limiting factors:</strong> Rising slope = x-axis limits; Flat plateau = another factor limits</li>
        </ul>
      </div>
      <div className={s.cheatBlock}>
        <h3>Ch. 7 · Diet, Enzymes &amp; Villi</h3>
        <ul>
          <li><strong>Deficiencies:</strong> Vit C → Scurvy; Vit D/Ca → Rickets; Iron → Anaemia; Fibre → Constipation</li>
          <li><strong>Bile (NOT an enzyme!):</strong> Made in liver, stored in gall bladder; neutralises HCl + emulsifies fats</li>
          <li><strong>Enzymes:</strong> Amylase (starch→maltose), Maltase on epithelium (maltose→glucose), Pepsin/Trypsin (protein→amino acids), Lipase (fats→fatty acids + glycerol)</li>
          <li><strong>Villus:</strong> Microvilli SA, 1-cell wall, capillaries (glucose/amino acids → liver), lacteal (fats); most water absorbed in small intestine</li>
        </ul>
      </div>
    </div>
  );
}
