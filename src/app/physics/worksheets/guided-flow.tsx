"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import type { PracticeQuestion } from "@/lib/data/physics-workshop";
import { studyConceptFor, studyNotes, guidePassage, guideAudioId, type Check, type StudyConcept } from "@/lib/data/physics-workshop/guided-notes";
import { guidedCompletions, inlineVisuals, hasInlineWalkthrough, type InlineVisualConcept } from "@/lib/data/physics-workshop/guided-scaffolds";
import { speakNotation } from "@/lib/study-spoken-notation";
import { LessonAudio } from "@/components/study/StudyAudio";
import { GravityPinVisual, MethodDiagram, type GravityPinStep } from "./method-diagram";
import s from "./guided-flow.module.css";

export { hasInlineWalkthrough };

type Props = { sheet:number; card:PracticeQuestion; visual?:ReactNode };
/** Reading mode is complete on its own: no prerequisite quiz and no worksheet answer spoilers. */
export function GuidedFlow({sheet,card,visual}: Props) {
  const key=studyConceptFor(sheet,card);
  return <Chapter key={key} concept={key} sheet={sheet} visual={visual}/>;
}
const choiceOrders=[[1,0,2],[2,1,0],[0,2,1],[2,0,1],[1,2,0],[0,1,2]] as const;
function CheckPanel({check,salt}:{check:Check;salt:string}) {
  const [showChoices,setShowChoices]=useState(false);
  const [hint,setHint]=useState(false);
  const [pick,setPick]=useState<number|null>(null);
  const hintId=useId(), choicesId=useId(), choiceGroupId=useId();
  const order=choiceOrders[[...salt].reduce((acc,c)=>acc+c.charCodeAt(0),0)%choiceOrders.length];
  const options=[check[2],check[4],check[6]];
  const feedback=[check[3],check[5],check[7]];
  return <>
    <h3 id={choicesId}>{check[0]}</h3>
    <div className={s.commit}>
      <button type="button" className={s.hintButton} aria-controls={choiceGroupId} aria-expanded={showChoices} onClick={()=>setShowChoices(!showChoices)}>{showChoices?"Hide choices":"Show choices"}</button>
      {pick!==0&&<button type="button" className={s.hintButton} aria-controls={hintId} aria-expanded={hint} onClick={()=>setHint(!hint)}>{hint?"Hide hint":"Give me one hint"}</button>}
    </div>
    <p id={hintId} className={s.hint} hidden={!hint||pick===0}>{check[1]}</p>
    <div className={s.choices} role="group" aria-labelledby={choicesId} id={choiceGroupId} hidden={!showChoices}>
      {showChoices&&order.map((idx,i)=><button type="button" key={idx} aria-pressed={pick===idx} data-correct={pick===idx&&idx===0||undefined} onClick={()=>setPick(idx)}>
        <span aria-hidden>{String.fromCharCode(65+i)}</span>{options[idx]}
      </button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">{showChoices&&pick!==null&&<p className={pick===0?s.success:s.feedback}><b>{pick===0?"That’s it. ":"Not quite. "}</b>{feedback[pick]}{pick!==0&&" Try another answer."}</p>}</div>
  </>;
}

function VisualWalkthrough({concept,sheet}:{concept:InlineVisualConcept;sheet:number}) {
  const [step,setStep]=useState(0), [replay,setReplay]=useState(0);
  const stageId=useId();
  const {label,beats}=inlineVisuals[concept];
  const beat=beats[step], last=step===beats.length-1, gravity=concept==="gravity";
  const demo=useRef<HTMLElement>(null), visual=useRef<HTMLDivElement>(null);
  const keepVisualInView=()=>{
    // Keep the current demonstration in view when a tap comes from the small-screen controls.
    // Instant correction does not change focus or animate document movement.
    const box=visual.current?.getBoundingClientRect();
    if(window.matchMedia?.("(max-width: 650px)").matches && box && (box.top<80 || box.bottom>window.innerHeight-62))
      demo.current?.scrollIntoView?.({block:"start",behavior:"instant"});
  };
  const advance=()=>{
    keepVisualInView();
    setStep(last?0:step+1);
  };
  return <section ref={demo} className={s.walkthrough} aria-label={label} data-guide-stage={step}>
    <div className={s.stageEyebrow}><span>{label}</span><span>Step {step+1} / {beats.length}</span></div>
    <h3 className={s.beatTitle} aria-live="polite" aria-atomic="true">{beat.title}</h3>
    <div className={s.stepButtons}>
      <button type="button" aria-controls={stageId} disabled={step===0} onClick={()=>{keepVisualInView();setStep(step-1);}}>← Back</button>
      {gravity&&(step===1||step===3)&&<button type="button" aria-controls={stageId} onClick={()=>{keepVisualInView();setReplay(v=>v+1);}}>Replay swing</button>}
      <button type="button" aria-controls={stageId} onClick={advance}>{beat.next} <span aria-hidden="true">{last?"↺":"→"}</span></button>
    </div>
    <div className={s.stage} id={stageId}>
      <div className={s.visualFrame} ref={visual}>{gravity?<GravityPinVisual key={replay} step={step as GravityPinStep}/>:<MethodDiagram sheet={sheet} concept={concept} step={step}/>}</div>
      <div className={s.stageCopy}>
        <p>{beat.body}</p>
        <p className={s.cue}><strong>Look for:</strong> {beat.cue}</p>
        <p className={s.cause}>{beat.why}</p>
      </div>
    </div>
  </section>;
}

function ModeledExample({example, progressive}:{example:typeof studyNotes[StudyConcept]["model"]; progressive:boolean}) {
  const [step,setStep]=useState(0);
  const id=useId();
  const labels=["Read the problem","Set up the method","Finish and check"];
  return <section className={s.example} aria-label="Worked example">
    <h3>Worked example</h3>
    {progressive?<div className={s.exampleWalkthrough} data-example-stage={step}>
      {step>0&&<p className={s.scenario}>{example[0]}</p>}
      <div className={s.stepCopy} id={id} aria-live="polite" aria-atomic="true">
        <p className={s.stepTag}>Step {step+1} of 3 · {labels[step]}</p>
        <p>{example[step]}</p>
      </div>
      <div className={s.stepButtons}>
        <button type="button" aria-controls={id} disabled={step===0} onClick={()=>setStep(step-1)}>← Back</button>
        <button type="button" aria-controls={id} onClick={()=>setStep(step===2?0:step+1)}>{step===2?"Read again":labels[step+1]} <span aria-hidden="true">{step===2?"↺":"→"}</span></button>
      </div>
      {step===2&&<details className={s.finish}><summary>View all three steps</summary><ol>{example.map(v=><li key={v}>{v}</li>)}</ol></details>}
    </div>:<>
      <p className={s.scenario}>{example[0]}</p>
      <p>{example[1]}</p>
      <details className={s.finish}><summary>See how it finishes</summary><p>{example[2]}</p></details>
    </>}
  </section>;
}

function Chapter({concept,sheet,visual}:{concept:StudyConcept;sheet:number;visual?:ReactNode}) {
  const n=studyNotes[concept], completion=guidedCompletions[concept];
  const [transfer,setTransfer]=useState(false), [complete,setComplete]=useState(false);
  const titleId=useId(), transferId=useId(), completionId=useId();
  const audioId=guideAudioId(concept);
  const gravity=concept==="gravity", staged=hasInlineWalkthrough(concept);
  return <article className={s.notes} aria-labelledby={titleId} data-study-concept={concept} data-guided-walkthrough={staged}>
    <header className={s.opening}>
      <h2 id={titleId}>{n.title}</h2>
      <p className={s.lede}>{n.idea}</p>
    </header>
    {staged?<VisualWalkthrough concept={concept} sheet={sheet}/>:visual}
    {!gravity&&<p className={s.why}>{n.why}</p>}
    <div className={s.rule}>
      <div className={s.smallHeading}>{gravity?"Key idea":"The rule in words & symbols"}</div>
      <p className={s.equation}>{n.rule}</p>
      <p>{n.meaning}</p>
    </div>
    <details className={s.read}>
      <summary>Listen to these notes</summary>
      <LessonAudio lessonId={audioId} section="notes" step={0} text={speakNotation(guidePassage(audioId))}/>
    </details>
    {!staged&&<ModeledExample example={n.model} progressive={!!completion}/>}
    <aside className={s.caution}><strong>Easy mistake</strong><p>{n.trap}</p></aside>
    {completion&&<section className={s.practice} aria-label="Complete the last step">
      <button className={s.transferToggle} type="button" aria-controls={completionId} aria-expanded={complete} onClick={()=>setComplete(!complete)}>{complete?"Close last step":"You finish the last step"} <span aria-hidden>{complete?"−":"→"}</span></button>
      <div id={completionId} className={s.transfer} hidden={!complete}>
        {complete&&<><p className={s.setup}>{completion.setup}</p><CheckPanel check={completion.check} salt={"complete-"+concept}/></>}
      </div>
    </section>}
    <section className={s.practice} aria-label="Try the method">
      <button className={s.transferToggle} type="button" aria-controls={transferId} aria-expanded={transfer} onClick={()=>setTransfer(!transfer)}>{transfer ? "Close practice" : "Try it without the example"} <span aria-hidden>{transfer?"−":"→"}</span></button>
      <div id={transferId} hidden={!transfer} className={s.transfer}>
        <p className={s.micro}>Try an answer in your head or on paper. Then check it below.</p>
        <CheckPanel check={n.check} salt={concept}/>
      </div>
    </section>
  </article>;
}
