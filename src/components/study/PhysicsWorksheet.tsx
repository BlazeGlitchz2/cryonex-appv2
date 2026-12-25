"use client";

import { useRef, useState } from "react";
import { Lightbulb, RotateCcw } from "lucide-react";
import { MathText } from "@/components/math/MathText";
import { physicsWorksheets, type Worksheet } from "@/lib/data/g9-british-sem1/physics-worksheets";
import type { ExamPredictionItem, QuestionVariant } from "@/lib/types/cryonex";

function QuestionSketch({ id }: { id: string }) {
  if (id === "phys-ch4-moments-v1") {
    return <svg viewBox="0 0 340 112" role="img" aria-label="Downward arrows act on opposite sides of the pivot. The unknown force acts farther away.">
      <path d="M18 57H322M170 61l-12 26h24Z" fill="var(--color-physics-border)" stroke="currentColor" strokeWidth="4" strokeLinejoin="round"/>
      <g fill="var(--lab-left)">
        <text x="90" y="19">18 N</text><path d="M88 25h4v20h4l-6 9 -6 -9h4Z"/>
        <text x="121" y="85">40 cm</text>
      </g>
      <g fill="var(--lab-right)">
        <text x="290" y="19">F = ?</text><path d="M288 25h4v20h4l-6 9 -6 -9h4Z"/>
        <text x="233" y="85">0.60 m</text>
      </g>
      <path d="M90 65v7m0 -4H290m0 -4v8" stroke="currentColor" fill="none"/>
      <text x="170" y="106" fill="currentColor">Pivot</text>
    </svg>;
  }
  if (id === "phys-ch5-matter-v1") {
    return <svg viewBox="0 0 340 142" role="img" aria-label="Measure both lengths from the same support. The gap between their ends gives the extension.">
      <path d="M35 16H274" stroke="currentColor" strokeWidth="4"/>
      {[10,16].map((length,i) => <g key={length} transform={`translate(${68 + i*122} 16)`}>
        <path d="M0 0l-12 5 24 10 -24 10 24 10 -24 10 24 10 -12 5" transform={`scale(1 ${length/10})`} stroke="var(--lab-left)" strokeWidth="2" fill="none"/>
        <text x="44" y={length*3} fill="currentColor">{length} cm</text>
      </g>)}
      <path d="M58 76H310M190 112H310" stroke="currentColor" strokeDasharray="4 4"/>
      <path d="M274 76v36" stroke="var(--lab-right)" strokeWidth="3"/>
      <text x="296" y="99" fill="var(--lab-right)">x ?</text>
      <text x="190" y="131" fill="currentColor">15 N</text>
    </svg>;
  }
  return null;
}

function Working({ sheet }: { sheet: Worksheet }) {
  const [index, setIndex] = useState(0);
  const [entry, setEntry] = useState("");
  const [wrong, setWrong] = useState(false);
  const [hint, setHint] = useState(false);
  const start = useRef<HTMLDivElement>(null);
  const step = sheet.steps[index];

  function move(next: number) {
    setIndex(next);
    setEntry("");
    setWrong(false);
    setHint(false);
    start.current?.focus({ preventScroll: true });
  }

  function check(value: string) {
    const number = value.trim();
    const answer = "options" in step ? value
      : /^((\d{1,3}(,\d{3})+|\d+)(\.\d*)?|\.\d+)$/.test(number) ? Number(number.replaceAll(",", "")) : NaN;
    if (answer === step.answer) move(index + 1);
    else setWrong(true);
  }

  return <div className="sheet-working">
    <p><b>Read the question.</b> {sheet.read}</p>
    <div ref={start} tabIndex={-1} aria-live="polite">
      {index > 0 && <ol>
        {sheet.steps.slice(0,index).map((item, i) => <li key={item.ask}>
          <b>{i+1}.</b>{item.working}
        </li>)}
      </ol>}
      {step ? <fieldset key={index}>
        <legend><span>Step {index+1} of {sheet.steps.length}</span>{step.ask}</legend>
        {"options" in step ? <div className="sheet-controls">
          {step.options.map(option => <button key={option} type="button"
            aria-pressed={entry === option} onClick={() => { setEntry(option); check(option); }}>{option}</button>)}
        </div> : <form className="sheet-controls" onSubmit={event => { event.preventDefault(); check(entry); }}>
          <label>
            <input value={entry} type="text" inputMode="decimal" required autoComplete="off"
              aria-label={step.ask + " Answer in " + step.unit} placeholder="Number" maxLength={24}
              onChange={event => { setEntry(event.currentTarget.value); setWrong(false); }} />
            {step.unit}
          </label>
          <button type="submit" disabled={!entry.trim()} className="sheet-next">Check step</button>
        </form>}
        {wrong && <p role="alert">Try again. {step.hint}</p>}
        {!wrong && <button type="button" className="sheet-hint" aria-expanded={hint} onClick={() => setHint(!hint)}>
          <Lightbulb size={16} aria-hidden/>{hint ? "Hide hint" : "Give me a hint"}
        </button>}
        {hint && !wrong && <p>{step.hint}</p>}
        {wrong && <button type="button" className="sheet-hint" onClick={() => move(index+1)}>Show this step</button>}
      </fieldset> : <p className="sheet-check"><b>Check your reasoning.</b> {sheet.check}</p>}
    </div>
    {(index > 0 || wrong) && <button type="button" className="sheet-hint" onClick={() => move(0)}>
      <RotateCcw size={14} aria-hidden/> Start again
    </button>}
  </div>;
}

function IndependentQuestion({ question }: { question: ExamPredictionItem }) {
  const [attempt, setAttempt] = useState("");
  const [compare, setCompare] = useState(false);
  return <details className="sheet-extra">
    <summary>{question.title} · {question.marks} marks</summary>
    <MathText text={question.predictedPromptMd}/>
    <label>Write your reasoning or calculation
      <textarea value={attempt} rows={3} onChange={event => {
        setAttempt(event.currentTarget.value);
        setCompare(false);
      }}/>
    </label>
    <button type="button" disabled={!attempt.trim()} aria-expanded={compare} onClick={() => setCompare(!compare)}>
      {compare ? "Hide solution" : "Compare your working"}
    </button>
    {compare && <p className="sheet-check"><MathText text={question.examinerStrategy}/></p>}
  </details>;
}

export function PhysicsWorksheet({ variants, extra }: { variants: QuestionVariant[]; extra: ExamPredictionItem[] }) {
  const [selected, setSelected] = useState(0);
  return <section className="physics-sheet" aria-label="Guided physics worksheet">
    <div className="sheet-controls" role="group" aria-label="Worksheet questions">
      {variants.map((variant, i) => <button type="button" key={variant.id} aria-pressed={selected === i}
        onClick={() => setSelected(i)}>Q{i+1} · {variant.commandWord.toLowerCase()}</button>)}
    </div>
    {variants.map((variant,i) => {
      const sheet = physicsWorksheets[variant.id];
      return <div key={variant.id} hidden={selected !== i}>
        <div className="sheet-prompt">
          <h3>Question {i+1}</h3>
          <span>{variant.difficulty === "core" ? "Core" : "Supplement"} · {variant.marks} marks</span>
          <div><MathText text={variant.promptMd}/></div>
          <QuestionSketch id={variant.id} />
        </div>
        {sheet ? <Working sheet={sheet} /> : <details><summary>Hint</summary><MathText text={variant.scalpelHint}/></details>}
      </div>;
    })}
    <small>Practice only. Extended includes Core and Supplement. Use Test yourself for a separate attempt in the Arena.</small>
    {extra.length > 0 && <h3>Try on your own</h3>}
    {extra.map(item => <IndependentQuestion key={item.id} question={item}/>)}
  </section>;
}
