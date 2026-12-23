"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { checkpoints, emptySession, evaluate, itinerary, methods, restoreSession, type Response, type Session } from "@/lib/data/physics-workshop/exam-checkpoints";
import { emptyRevisits, localDay, queueRevisit, restoreRevisits, revisitChoices, revisitQuestions, type Revisits } from "@/lib/data/physics-workshop/exam-revisit";
import styles from "./exam-checkpoint.module.css";

const storageKey="cryonex:physics:exam-check:v1";
const revisitKey="cryonex:physics:exam-revisit:v1";
const firstCount=checkpoints.filter(q=>!q.second).length;
const display=(value:number)=>new Intl.NumberFormat("en",{maximumSignificantDigits:6}).format(value);

export function ExamCheckpoint({onOpenWorksheet}:{onOpenWorksheet?:(sheet:number)=>void}={}) {
  const [session,setSession]=useState<Session>(emptySession);
  const [ready,setReady]=useState(false);
  const [reviews,setReviews]=useState<Revisits>(emptyRevisits);
  const [today,setToday]=useState("");
  const [num,setNum]=useState(""),[unit,setUnit]=useState("");
  const [error,setError]=useState("");
  const heading=useRef<HTMLHeadingElement>(null);
  const ids=useId();
  useEffect(()=>{
    try{setSession(restoreSession(localStorage.getItem(storageKey)));setReviews(restoreRevisits(localStorage.getItem(revisitKey)));}catch{/* Continue privately without persistent storage. */}
    const updateDay=()=>setToday(localDay());
    updateDay();setReady(true);
    window.addEventListener("focus",updateDay);
    document.addEventListener("visibilitychange",updateDay);
    const timer=window.setInterval(updateDay,60_000);
    return ()=>{window.removeEventListener("focus",updateDay);document.removeEventListener("visibilitychange",updateDay);window.clearInterval(timer);};
  },[]);
  useEffect(()=>{if(ready)try{localStorage.setItem(storageKey,JSON.stringify(session));}catch{/* Keep working without storage. */}},[ready,session]);
  useEffect(()=>{if(ready)try{localStorage.setItem(revisitKey,JSON.stringify(reviews));}catch{/* Keep available during this session. */}},[ready,reviews]);
  const seq=itinerary(session.entries);
  const at=session.entries.length-(session.feedback?1:0);
  const {due,later,reviewed}=revisitChoices(reviews,today);
  const activeReview=reviews.active&&(due.includes(reviews.active)||reviewed.includes(reviews.active))?reviews.active:null;
  const q=activeReview?revisitQuestions[activeReview]:seq[at];
  const moveFocus=()=>requestAnimationFrame(()=>heading.current?.focus({preventScroll:true}));
  const resetFields=()=>{setNum("");setUnit("");setError("");};
  const restart=()=>{setSession(emptySession());resetFields();moveFocus();};
  const leaveReview=()=>{setReviews(r=>({...r,active:null}));resetFields();moveFocus();};
  const save=(a:Response)=>{
    if(!q)return;
    if(activeReview){
      setReviews(r=>{
        const card=r.cards[activeReview];
        if(!card||card.answer||card.day>=localDay())return r;
        return {...r,cards:{...r.cards,[activeReview]:{...card,answer:a}}};
      });
    }else{
      setSession(s=>({entries:[...s.entries,a],feedback:true}));
      if(!q.second&&!evaluate(q,a).ok)setReviews(r=>queueRevisit(r,q.topic,localDay()));
    }
    setError("");moveFocus();
  };
  function submit(event:FormEvent){event.preventDefault();
    if(!q||!ready||(activeReview?!!reviews.cards[activeReview]?.answer:session.feedback))return;
    const str=num.trim();
    if(!str || !/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(str) || !Number.isFinite(Number(str))){setError("Enter a number, or choose ‘Teach me this one’.");return;}
    if(!unit){setError("Select a unit to complete your answer.");return;}
    save({id:q.id,value:Number(str),unit});
  }
  function advance(){setSession(s=>({...s,feedback:false}));resetFields();moveFocus();}
  const firsts=checkpoints.filter(item=>!item.second);
  if(!ready) return <div className={styles.root} aria-busy="true">Opening your exam check…</div>;
  const nextDay=due.length+later.length+reviewed.length>0 && !activeReview?<aside className={styles.revisit} aria-label="Review on another day">
    <div><p className={styles.kicker}>Spaced practice</p><h3>Revisit on another day</h3>
      <p>{due.length>0?`${due.length} fresh problem${due.length===1?"":"s"} ready from a previous day.`:later.length>0?`${later.length} fresh problem${later.length===1?"":"s"} saved for a different day. You can keep practising now.`:"You’ve tried the saved problems from previous days."}</p>
    </div>
    {due.length>0&&<button className={styles.primary} onClick={()=>{setReviews(r=>({...r,active:due[0]}));resetFields();moveFocus();}}>Try a spaced review</button>}
    {reviewed.length>0&&<ul>{reviewed.map(topic=><li key={topic}>{methods[topic].label}: {evaluate(revisitQuestions[topic],reviews.cards[topic]!.answer!).ok?"correct later":"revisit the worksheet"}</li>)}</ul>}
  </aside>:null;
  if(!q){
    const firstCorrect=firsts.filter((c,i)=>evaluate(c,session.entries[i]).ok).length;
    return <section className={styles.root} aria-label="Exam check results">
      <header className={styles.banner}><span className={styles.kicker}>Exam check / Debrief</span><h2 ref={heading} tabIndex={-1}>{firstCorrect===firstCount?"Five first attempts correct.":"Here’s what to practise next."}</h2>
      <p>{firstCorrect} of {firstCount} methods recalled on the first try. A correct follow-up means you applied the correction to a new problem; it doesn’t erase the first attempt.</p></header>
      {nextDay}
      <ul className={styles.summary}>{firsts.map((c,i)=>{
        const initial=evaluate(c,session.entries[i]),m=methods[c.topic],later=seq.findIndex(x=>x.topic===c.topic&&x.second);
        const recovered=later>=0 && evaluate(seq[later],session.entries[later]).ok;
        return <li key={c.id}><div><span className={styles.kicker}>{initial.ok?"Recalled":recovered?"Correct on follow-up":"Revisit method"}</span><h3>{m.label}</h3>
          {!initial.ok && <p>{m.cue}</p>}</div>{!initial.ok && (onOpenWorksheet?<button className={styles.link} onClick={()=>onOpenWorksheet(m.sheet)}>Worksheet {m.sheet} →</button>:<span>Worksheet {m.sheet}</span>)}</li>;
      })}</ul>
      <div className={styles.end}><p>Next time, try one question without the worked steps and explain why the unit fits.</p><button className={styles.primary} onClick={restart}>Start a fresh check</button></div>
    </section>;
  }
  const m=methods[q.topic], a=activeReview?reviews.cards[activeReview]?.answer:session.feedback?session.entries[at]:null, result=a?evaluate(q,a):null;
  const transferCount=seq.length-firstCount;
  return <section className={styles.root} aria-label="Exam check">
    <header className={styles.banner}>
      <div className={styles.metarow}><span className={styles.kicker}>Exam check / {activeReview?"Spaced review":q.second?"Apply the correction":"Independent recall"}</span><span className={styles.count}>{activeReview?"Another day":q.second?`Retry ${at-firstCount+1} of ${transferCount}`:`${String(at+1).padStart(2,"0")} / ${String(firstCount).padStart(2,"0")}`}</span></div>
      {!activeReview&&<ol className={styles.progress} aria-label="Mixed check progress">{firsts.map((c,i)=>{
        let state="waiting";if(session.entries[i])state=evaluate(c,session.entries[i]).ok?"correct":"review";else if(i===at)state="current";
        return <li key={c.id} data-state={state} aria-label={`${i+1}. ${mLabel(c.topic)}: ${state}`}/>;
      })}</ol>}
      <h2 ref={heading} tabIndex={-1}>{q.title}</h2>
      <p>{activeReview?"A new problem on a method you practised before. Try this without notes.":q.second?"Same skill, new situation. Try it without looking back.":"Five original questions, one for each method. Miss one and you’ll get a fresh problem on that skill."}</p>
    </header>
    <div className={styles.body}>
      <p className={styles.stem}>{q.stem}</p><p className={styles.ask}>{q.ask}</p>
      {!result || !a?<form onSubmit={submit} noValidate>
        <div className={styles.inputs}>
          <label htmlFor={ids+"-answer"}>Your answer<input id={ids+"-answer"} aria-describedby={error?ids+"-error":undefined} value={num} onChange={e=>setNum(e.target.value)} placeholder="Number" autoComplete="off" inputMode="decimal" maxLength={28}/></label>
          <label htmlFor={ids+"-unit"}>Unit<select id={ids+"-unit"} value={unit} onChange={e=>setUnit(e.target.value)}><option value="">Select unit</option>{m.choices.map(u=><option key={u} value={u}>{u}</option>)}</select></label>
        </div>
        {error && <p className={styles.error} id={ids+"-error"} role="alert">{error}</p>}
        <div className={styles.actions}><button type="submit" className={styles.primary}>Check my answer</button><button type="button" className={styles.link} onClick={()=>save({id:q.id,value:null,unit:""})}>Teach me this one</button>{activeReview&&<button type="button" className={styles.link} onClick={leaveReview}>Back to exam check</button>}</div>
      </form>:<div className={styles.feedback} data-ok={result.ok} aria-live="polite">
        <p className={styles.kicker}>{result.tag} · {m.label}</p>
        <h3>{display(q.value)} {m.unit}</h3>
        {!result.ok && a.value!==null && <p className={styles.attempt}>You entered {display(a.value)} {a.unit}.</p>}
        {!result.ok && <p>{result.why}</p>}<p>{q.worked}</p>
        <button className={styles.primary} onClick={activeReview?leaveReview:advance}>{activeReview?"Back to exam check":at+1>=seq.length?"See my review":at===firstCount-1?"Start targeted practice":"Next question"} →</button>
      </div>}
    </div>
    {nextDay}
    <p className={styles.foot}>Practice, not an exam prediction. Progress stays in this browser when storage is available.</p>
  </section>;
}
const mLabel=(topic:keyof typeof methods)=>methods[topic].label;
