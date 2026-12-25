"use client";

import { useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { FIRST_STEPS } from "@/lib/data/g9-british-sem1/first-steps";
import { FOCUS_LESSONS } from "@/lib/data/g9-british-sem1/focus-lessons";
import { chapterVisuals } from "@/lib/data/g9-british-sem1/physics-scenes";
import { VisualStill } from "./PhysicsMotion";
import LessonDiagram, { hasLessonDiagram } from "./LessonDiagram";

const PANELS = ["See it", "Try it", "Recall it"] as const;

export default function FocusLesson({ id, fullGuide, openGuide, openCheck, part, setPart }: {
  part: number;
  setPart: (part: number) => void;
  id: string;
  fullGuide: string;
  openGuide: () => void;
  openCheck: () => void;
}) {
  const item = FIRST_STEPS[id];
  const focus = FOCUS_LESSONS[id];
  const label = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const [diagram, setDiagram] = useState(false);
  const [answer, setAnswer] = useState("");
  const [compared, setCompared] = useState(false);
  const [recalled, setRecalled] = useState(false);
  if (!item || !focus) return null;

  function go(next: number) {
    setPart(next);
    requestAnimationFrame(() => heading.current?.focus());
  }

  return (
    <section className="lesson-focus" aria-labelledby={label}>
      <div className="lesson-focus-head">
        <span>Quick start</span>
        <button type="button" data-focus-link onClick={openGuide}>{fullGuide}<ArrowRight size={16} aria-hidden="true" /></button>
      </div>
      <p className="lesson-focus-step">Step {part + 1} of {PANELS.length} · {PANELS[part]}</p>
      <h3 id={label} ref={heading} tabIndex={-1}>{part === 0 ? item.title : part === 1 ? "Try it without the example" : "Can you explain it from memory?"}</h3>
      {part === 0 && <>
        <p>{item.idea}</p>
        {chapterVisuals[id] && <VisualStill scene={id==="phys-ch8-workpower" ? "stairs" : chapterVisuals[id].ideas[0]}/>}
        <div className="lesson-focus-example"><h4>Worked example</h4><p>{item.example}</p></div>
        <button type="button" data-focus-primary onClick={() => go(1)}>Try a new question<ArrowRight size={17} aria-hidden="true" /></button>
        {hasLessonDiagram(id) && <details onToggle={(e) => setDiagram(e.currentTarget.open)}>
          <summary>Explore the diagram<ChevronDown size={17} aria-hidden="true" /></summary>
          <p><strong>Separate example:</strong> {focus.watch}</p>
          {diagram && <LessonDiagram objectiveId={id} />}
        </details>}
      </>}
      {part === 1 && <div>
        <label htmlFor={label + "-try"}>{item.prompt}</label>
        <textarea id={label + "-try"} rows={2} value={answer} placeholder="Write a short answer, or work it out in your head."
          onChange={(e) => { setAnswer(e.target.value); setCompared(false); }} />
        <details><summary>Get a hint<ChevronDown size={17} aria-hidden="true" /></summary><p>{focus.hint}</p></details>
        {!compared && <button type="button" data-focus-primary onClick={() => setCompared(true)}>Compare with the worked answer</button>}
        <div aria-live="polite">
          {compared && <div className="lesson-focus-example"><h4>Worked answer</h4><p>{item.compare}</p></div>}
        </div>
        {compared && <button type="button" data-focus-primary onClick={() => go(2)}>Try recalling the idea<ArrowRight size={17} aria-hidden="true" /></button>}
      </div>}
      {part === 2 && <>
        <p>{focus.recall}</p>
        <p className="lesson-focus-note">Say the answer in your own words before looking.</p>
        <button type="button" data-focus-link aria-expanded={recalled} onClick={() => setRecalled(!recalled)}>{recalled ? "Hide the key idea" : "Reveal the key idea"}</button>
        <div aria-live="polite">{recalled && <div className="lesson-focus-example"><h4>Key idea</h4><p>{focus.cue}</p></div>}</div>
        <p className="lesson-focus-note">Try recalling it again tomorrow without rereading the example first.</p>
        <button type="button" data-focus-primary onClick={openCheck}>Open practice check<ArrowRight size={17} aria-hidden="true" /></button>
      </>}
      {part > 0 && <button type="button" data-focus-link className="lesson-focus-back" onClick={() => go(part - 1)}>
        <ArrowLeft size={16} aria-hidden="true" />Back to {PANELS[part - 1].toLowerCase()}
      </button>}
    </section>
  );
}
