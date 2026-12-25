"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown } from "lucide-react";
import { PhysicsMotion, VisualNote } from "./PhysicsMotion";
import type { ChapterVisuals } from "@/lib/data/g9-british-sem1/physics-scenes";
import type { PhysicsPath } from "@/lib/data/g9-british-sem1/physics-path";

interface WalkProps {
  path: PhysicsPath;
  visuals: ChapterVisuals;
  index: number;
  onMove: (index: number) => void;
  onComplete: () => void;
}

export function PhysicsWalk({ path, visuals, index, onMove, onComplete }: WalkProps) {
  const start = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(1);
  const [choice, setChoice] = useState<number | null>(null);
  const part = path.parts[index] ?? path.parts[0];
  const active = visuals.ideas[index] ?? visuals.ideas[0];
  const picked = choice === null ? null : part.choices[choice];
  const last = index === path.parts.length - 1;
  const allShown = revealed >= part.lines.length;

  function move(next: number) {
    onMove(next);
    setRevealed(1);
    setChoice(null);
    start.current?.focus({ preventScroll: true });
    start.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div className="physics-walk">
      <div ref={start} tabIndex={-1} className="part-picker" role="group" aria-label="Physics idea">
        <div className="flex items-center gap-2">
          <span>Part {index + 1} of {path.parts.length}</span>
          <label>
            <select value={index} aria-label="Choose a physics idea" onChange={(e) => move(Number(e.target.value))}>
              {path.parts.map((p, i) => <option key={p.name} value={i}>{p.name}</option>)}
            </select>
            <ChevronDown size={14} aria-hidden="true" />
          </label>
        </div>
        <div className="part-track" aria-hidden="true">
          {path.parts.map((p, i) => <span key={p.name} data-current={i === index} />)}
        </div>
      </div>
      <div className="first-look">
        <h3 aria-live="polite">{part.title}</h3>
        <p>{part.idea}</p>
        <PhysicsMotion key={active} scene={active} step={revealed} total={part.lines.length} />
        <div className="example-strip">
          <strong>How to start on paper</strong>
          <p>{part.cue}</p>
          <strong className="mt-4">Worked example</strong>
          <p>{part.example}</p>
          <ol aria-live="polite" aria-relevant="additions">
            {part.lines.slice(0, revealed).map((line, i) => (
              <li key={line}><span aria-hidden="true">{i+1}</span>{line}</li>
            ))}
          </ol>
          <div className="walk-actions">
            {!allShown && (
              <button className="walk-reveal" type="button" onClick={() => setRevealed(revealed+1)}>
                Show step {revealed+1} of {part.lines.length}
              </button>
            )}
            <button type="button" onClick={() => setRevealed(allShown ? 1 : part.lines.length)}>
              {allShown ? "Start the example again" : "See all steps"}
            </button>
          </div>
        </div>

        <fieldset>
          <legend><strong>Try it</strong>{part.ask}</legend>
          <div className="walk-answers">
            {part.choices.map((option, i) => (
              <button key={option.text} type="button" aria-pressed={choice === i}
                data-result={choice === i ? option.correct ? "yes" : "no" : undefined}
                onClick={() => setChoice(i)}>
                {choice === i && option.correct && <Check size={17} aria-hidden="true" />}
                {option.text}
              </button>
            ))}
          </div>
        </fieldset>
        <div role="status" aria-live="polite">
          {picked && (
            <div className={picked.correct ? "comparison" : "comparison rethink"}>
              <strong>{picked.correct ? "That’s right. Here’s why." : "Try a different answer."}</strong>
              <p>{picked.feedback}</p>
            </div>
          )}
        </div>
        {active === "tip" && <VisualNote scene="plumb" />}
        <details className="walk-trap" key={part.name}>
          <summary>Common mistake</summary>
          <p>{part.trap}</p>
        </details>
        <details className="my-2 text-xs leading-relaxed text-ink-muted">
          <summary className="cursor-pointer py-2 font-medium">Core or Supplement?</summary>
          Both routes study Core. Extended adds the Supplement. These five school chapters cover part of 0625, not the whole course. Use the labels under the diagrams to find each idea in the 2026–28 syllabus.
        </details>
        <div className="walk-footer">
          {index > 0 && <button type="button" onClick={() => move(index-1)}><ArrowLeft size={16} /> Back</button>}
          <button type="button" className="cx-action" onClick={() => last ? onComplete() : move(index+1)}>
            {last ? "Try a longer example" : "Next: " + path.parts[index+1].name}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function PhysicsReference({ path, visuals }: Pick<WalkProps, "path" | "visuals">) {
  return (
    <details className="physics-ref">
      <summary>Rules, formulas and units</summary>
      <dl>
        {path.cards.map(([rule, explanation], i) => (
          <div key={rule}>
            <dt>{rule}</dt>
            <dd>{explanation}<VisualNote scene={visuals.rules[i]} /></dd>
          </div>
        ))}
      </dl>
      <a href={`https://www.cambridgeinternational.org/Images/697209-2026-2028-syllabus.pdf#page=${path.reference.startsWith("1.5.2") ? 15 : path.reference.startsWith("1.5.1") ? 14 : path.reference.startsWith("1.7.1") ? 16 : 17}`}
        target="_blank" rel="noreferrer">
        Cambridge Physics 0625 · 2026–28 v2 · {path.reference} (PDF)
      </a>
    </details>
  );
}
