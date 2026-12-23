"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, RotateCcw } from "lucide-react";
import { MathText } from "@/components/math/MathText";
import { getChemistryLesson } from "@/lib/data/g9-british-sem1/chemistry-guided";
import type { ChemistryGuidedLesson, ChemistryStep } from "@/lib/data/g9-british-sem1/chemistry-guided-types";
import { ChemistryVisual } from "./ChemistryVisual";
import { ChemistryAudio, ChemistryListen } from "./ChemistryAudio";

const styles = `
.chem-walk{--cx-chem:#6f491e;--cx-chem-tint:#fbf3e2;max-width:68ch;min-width:0;color:var(--color-ink);overflow-wrap:anywhere}
[data-theme=dark] .chem-walk{--cx-chem:#ebc789;--cx-chem-tint:#322c23}
.chem-walk .cw-top{border-bottom:1px solid var(--rule);padding-bottom:12px;margin-bottom:16px;display:flex;gap:8px 18px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.chem-walk .cw-kicker{display:block;color:var(--cx-chem);font:700 11px/1.5 var(--font-jetbrains),monospace;letter-spacing:.075em;text-transform:uppercase}
.chem-walk .cw-picker{position:relative;display:inline-flex;align-items:center;gap:7px;min-width:0;max-width:100%;color:var(--color-ink)}
.chem-walk .cw-picker select{max-width:100%;appearance:none;font-size:14px;font-weight:650;padding:10px 27px 10px 0;min-height:44px;background:transparent;cursor:pointer;text-overflow:ellipsis}
.chem-walk .cw-picker svg{position:absolute;right:4px;pointer-events:none}
.chem-walk h3{font-size:clamp(23px,4.4cqi,32px);line-height:1.2;font-weight:700;letter-spacing:-.04em;scroll-margin-top:98px}
.chem-walk h4{font-size:18px;line-height:1.4;font-weight:700;letter-spacing:-.02em}
.chem-walk .cw-goal{font-size:17px;margin:8px 0 16px;line-height:1.63}
.chem-walk .cw-source{font-size:13px;color:var(--color-ink-muted);display:flex;align-items:baseline;gap:6px;margin:10px 0}
.chem-walk .cw-source svg{flex:none;align-self:center}.chem-walk p,.chem-walk li{line-height:1.65}
.chem-walk .cw-reading{margin:22px 0}.chem-walk .cw-reading>div+div{margin-top:15px}.chem-walk .cw-reading h4{margin-bottom:3px}
.chem-walk .cw-example{padding:15px clamp(12px,3.5cqi,22px);background:var(--cx-chem-tint);border-inline-start:3px solid var(--cx-chem);border-radius:2px 14px 14px 2px;margin:20px 0}
.chem-walk .cw-example h4,.chem-walk .cw-check legend{margin:2px 0 8px}.chem-walk .cw-steps{list-style:none;padding:0;margin:10px 0}.chem-walk .cw-steps li{display:flex;align-items:flex-start;gap:10px;margin:7px 0}.chem-walk .cw-counter{flex:none;display:grid;place-items:center;width:23px;height:23px;margin-top:2px;border:1px solid color-mix(in srgb,var(--cx-chem) 40%,transparent);border-radius:50%;color:var(--cx-chem);font:650 12px/1 var(--font-jetbrains),monospace}
.chem-walk .cw-answer{border-top:1px solid var(--rule);padding:10px 0;margin-top:10px}.chem-walk .cw-actions,.chem-walk .cw-footer{display:flex;align-items:center;flex-wrap:wrap;gap:7px 12px}
.chem-walk button{cursor:pointer}.chem-walk button:disabled{cursor:default}.chem-walk :is(button,select):focus-visible{outline:3px solid var(--blue,#2456ac);outline-offset:3px}
.chem-walk .cw-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:44px;padding:7px 14px;border:1px solid var(--rule);border-radius:999px;background:var(--color-surface);font-size:14px;font-weight:650;line-height:1.5}
.chem-walk .cw-primary{color:var(--color-surface);border-color:var(--color-ink);background:var(--color-ink)}
.chem-walk .cw-check{margin:22px 0 12px;min-width:0}.chem-walk .cw-check legend{font-weight:650}.chem-walk .cw-check .cw-kicker{margin-bottom:4px}.chem-walk .cw-options{display:grid;gap:7px}
.chem-walk .cw-option{display:flex;align-items:baseline;gap:10px;min-height:44px;text-align:start;line-height:1.5;padding:9px 13px;border:1px solid var(--rule);border-radius:11px;background:var(--color-surface);font-size:15px}
.chem-walk .cw-letter{font:700 12px var(--font-jetbrains),monospace;color:var(--color-ink-muted)}.chem-walk .cw-option[data-choice=true]{border-color:var(--cx-chem);background:var(--cx-chem-tint)}
.chem-walk .cw-feedback{margin:10px 0;padding:11px 14px;border-inline-start:3px solid var(--cx-chem);background:var(--cx-chem-tint)}.chem-walk .cw-takeaway{display:flex;align-items:baseline;gap:8px;margin:14px 0;color:var(--color-ink)}.chem-walk .cw-takeaway svg{flex:none;align-self:flex-start;margin-top:5px}
.chem-walk .cw-footer{justify-content:space-between;border-top:1px solid var(--rule);padding-top:14px;margin-top:16px}.chem-walk .cw-footer .cw-primary{margin-inline-start:auto}
`;

function Practice({ step }: { step: ChemistryStep }) {
  const [shown, setShown] = useState(0);
  const [answer, setAnswer] = useState(false);
  const [choice, choose] = useState<number | null>(null);
  const { worked, check } = step;
  const correct = choice !== null && choice === check.correct;
  return <>
    <div className="cw-example">
      <span className="cw-kicker">Worked example</span>
      <h4><MathText text={worked.prompt} /></h4>
      <div aria-live="polite" aria-relevant="additions text">
        {shown > 0 && <ol className="cw-steps">{worked.steps.slice(0, shown).map((line, i) =>
          <li key={i}><span aria-hidden="true" className="cw-counter">{i + 1}</span><div className="ca-line"><MathText text={line} /><ChemistryListen section="worked" index={i} label={`worked step ${i+1}`} /></div></li>)}</ol>}
        {answer && <p className="cw-answer"><strong>Answer: </strong><MathText text={worked.answer} /></p>}
      </div>
      <div className="cw-actions">
        {shown < worked.steps.length ? <button type="button" className="cw-btn cw-primary" onClick={() => setShown(shown + 1)}>Show step {shown + 1} of {worked.steps.length}<ArrowRight size={15} aria-hidden="true" /></button>
          : !answer ? <button className="cw-btn cw-primary" type="button" onClick={() => setAnswer(true)}>Reveal final answer</button> : null}
        {(shown > 0 || answer) && <button type="button" className="cw-btn" onClick={() => {setShown(0);setAnswer(false);}}><RotateCcw size={14} aria-hidden="true" /> Start example again</button>}
      </div>
    </div>
    <fieldset className="cw-check"><legend><span className="cw-kicker">Your turn · Try without looking</span><MathText text={check.prompt} /></legend>
      <div className="cw-options">{check.choices.map((value,i) => <button type="button" key={i} className="cw-option" data-choice={choice===i} aria-pressed={choice===i} onClick={() => choose(i)}><span className="cw-letter" aria-hidden="true">{String.fromCharCode(65+i)}.</span><MathText text={value} /></button>)}</div>
    </fieldset>
    <div role="status" aria-live="polite" aria-atomic="true">{choice !== null && <div className="cw-feedback"><strong>{correct ? "Correct." : "Not quite."}</strong>{" "}<MathText text={check.feedback[choice]} />{!correct && " Try another answer."}</div>}</div>
    {correct && <p className="cw-takeaway"><Check size={18} aria-hidden="true" /><span><strong>Keep this idea: </strong><MathText text={step.takeaway} /></span></p>}
  </>;
}

function Chapter({ lesson, id }: { lesson: ChemistryGuidedLesson; id: string }) {
  const [index, setIndex] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const label = useId();
  const store = `cryonex:chem-walk:v1:${id}`;
  useEffect(() => {
    try { const saved = localStorage.getItem(store); const found = lesson.steps.findIndex(step => step.id === saved); if (found > 0) setIndex(found); } catch { /* Private browsing may disable storage. */ }
  }, [store, lesson]);
  const step = lesson.steps[index];
  if (!step) return null;
  function move(i: number) {
    if (i < 0 || i >= lesson.steps.length) return;
    setIndex(i);
    try { localStorage.setItem(store, lesson.steps[i].id); } catch { /* The current session still works. */ }
    requestAnimationFrame(() => {heading.current?.focus({ preventScroll:true }); heading.current?.scrollIntoView({ block:"start", behavior:"instant" });});
  }
  return <section className="chem-walk" aria-label={`${lesson.title} guided notes`} data-chem-lesson={id} data-chem-step={step.id}>
    <style>{styles}</style>
    <div className="cw-top"><div><span className="cw-kicker">Guided chemistry notes</span><strong>{lesson.title}</strong></div>
      <label className="cw-picker"><select aria-label="Choose a chemistry idea" value={index} onChange={e => move(Number(e.target.value))}>{lesson.steps.map((s,i) => <option key={s.id} value={i}>{i+1}. {s.title}</option>)}</select><ChevronDown size={15} aria-hidden="true" /></label>
    </div>
    <span className="cw-kicker">Idea {index+1} of {lesson.steps.length}</span>
    <h3 ref={heading} tabIndex={-1} id={label}>{step.title}</h3>
    <p className="cw-goal"><MathText text={step.goal} /></p>
    <p className="cw-source"><BookOpen size={15} aria-hidden="true" /> Assigned book · {step.pages}</p>
    <ChemistryAudio lessonId={id} stepId={step.id}>
    <ChemistryVisual key={`visual-${step.id}`} diagram={step.diagram} stepId={step.id} />
    <div className="cw-reading">{step.explanation.map((e,i) => <div key={i}><h4>{e.heading}</h4><p><MathText text={e.body} /></p><ChemistryListen section="explanation" index={i} label={e.heading} /></div>)}</div>
    <Practice key={`practice-${step.id}`} step={step} />
    </ChemistryAudio>
    <div className="cw-footer">{index > 0 && <button type="button" className="cw-btn" onClick={() => move(index - 1)}><ArrowLeft size={16} aria-hidden="true" /> Previous idea</button>}
      {index + 1 < lesson.steps.length ? <button type="button" className="cw-btn cw-primary" onClick={() => move(index+1)}>Next idea <ArrowRight size={16} aria-hidden="true" /></button>
        : <button type="button" className="cw-btn" onClick={() => move(0)}><RotateCcw size={15} aria-hidden="true" /> Back to first idea</button>}
    </div>
  </section>;
}

export function ChemistryWalk({ lessonId }: { lessonId: string }) {
  const lesson = getChemistryLesson(lessonId);
  return lesson?.steps.length ? <Chapter key={lessonId} id={lessonId} lesson={lesson} /> : null;
}
export default ChemistryWalk;
