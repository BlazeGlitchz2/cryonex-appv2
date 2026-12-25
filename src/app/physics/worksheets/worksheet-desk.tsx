"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, ChevronLeft, ChevronRight, FileText, Headphones, List, PencilLine, ScanLine, Bookmark, FlaskConical, ClipboardCheck } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { LessonAudio } from "@/components/study/StudyAudio";
import { physicsSheets, worksheetId, worksheetPassage, lensFor, type PracticeQuestion, type PhysicsSheet } from "@/lib/data/physics-workshop";
import { speakNotation } from "@/lib/study-spoken-notation";
import { QuestionFigure } from "./question-figure";
import { MethodDiagram } from "./method-diagram";
import { GuidedFlow, hasInlineWalkthrough } from "./guided-flow";
import { studyNotes, studyConceptFor, type StudyConcept } from "@/lib/data/physics-workshop/guided-notes";
import { ExamCheckpoint } from "./exam-checkpoint";
import { ChapterWorksheetView } from "./chapter-worksheet-view";
import s from "./worksheet.module.css";

type Mode = "chapters" | "notes" | "practice" | "exam";
type Place = { sheet: number; index: number; mode: Mode; chapter?: number };
const first: Place = {sheet:4,index:0,mode:"chapters",chapter:4};
const bookmarkKey = "cryonex:physics-notebook:page:v1";
const sheetByNumber = (n:number) => physicsSheets.find(sh=>sh.number===n);
const questionCount = physicsSheets.reduce((sum,sh)=>sum+sh.questions.length,0);
const label = (n:number)=>String(n).padStart(2,"0");
const pageHash = ({sheet,index,mode,chapter}:Place)=>
  mode==="chapters" ? `#chapter-${chapter ?? 4}`
  : mode==="practice" ? `#s${sheet}-q${index+1}`
  : `#${mode}-s${sheet}-q${index+1}`;
function parsePage(hash:string): Place | null {
  const chMatch = /^#chapter-([4-8])$/.exec(hash);
  if(chMatch) return {sheet:4,index:0,mode:"chapters",chapter:Number(chMatch[1])};
  if(hash==="#exam")return {...first,mode:"exam"};
  const m = /^#(?:(notes|exam)-)?s(\d+)(?:-q(\d+))?$/.exec(hash);
  if(!m || (!m[1]&&!m[3]))return null;
  const sheet=Number(m[2]), index=m[3]?Number(m[3])-1:0;
  if(!sheetByNumber(sheet)?.questions[index])return null;
  return {sheet,index,mode:m[1] as "notes"|"exam" || "practice"};
}
function savedPage(){try{return parsePage(localStorage.getItem(bookmarkKey)||"");}catch{return null;}}
function savePage(place:Place){try{localStorage.setItem(bookmarkKey,pageHash(place));}catch{/* Private mode: URL still holds the current page. */}}
const subscribeWide = (fn:()=>void)=>{const query=window.matchMedia("(min-width: 1100px)");query.addEventListener("change",fn);return ()=>query.removeEventListener("change",fn);};
const getWide = ()=>window.matchMedia("(min-width: 1100px)").matches;
// The reading order follows concepts, not the order of 187 worksheet prompts.
// Each page keeps a real companion question. Its original hash remains shareable.
const topicGroups = [
  {name:"Forces and balance", keys:["gravity","weight","moment","balance","stability"]},
  {name:"Energy sources and transfers", keys:["stores","resources","generation","radiation","efficiency"]},
  {name:"Energy in motion", keys:["height","kinetic","conversion","elastic","oscillation","phase","energyGraph"]},
  {name:"Matter and heat", keys:["particles","density","expansion"]},
  {name:"Work and power", keys:["work","friction","netWork","braking","power","powerUnits","steadyPower"]},
] as const;
function groupFor(key:StudyConcept){ return topicGroups.find(g=>(g.keys as readonly string[]).includes(key))?.name || "Further physics"; }
function buildBook(){
  const found=new Map<StudyConcept, {key:StudyConcept;sheet:number;index:number}>();
  for(const sh of physicsSheets)for(const [i,c] of sh.questions.entries()){
    const key=studyConceptFor(sh.number,c);if(!found.has(key))found.set(key,{key,sheet:sh.number,index:i});
  }
  const keys:string[]=topicGroups.flatMap(group=>group.keys as readonly string[]);
  return [...found.values()].sort((a,b)=>(keys.includes(a.key)?keys.indexOf(a.key):1000)-(keys.includes(b.key)?keys.indexOf(b.key):1000));
}
const bookPages=buildBook();
const modes = [{id:"chapters",name:"Chapter sheets (Ch 4–8)",Icon:FileText},{id:"notes",name:"Read notes",Icon:BookOpen},{id:"practice",name:"All WS 4–13",Icon:PencilLine},{id:"exam",name:"Exam check",Icon:ClipboardCheck}] as const;

export function WorksheetDesk(){
  const [place,setPlace]=useState<Place>(first);
  const [hydrated,setHydrated]=useState(false);
  const [remember,setRemember]=useState(false);
  const [contents,setContents]=useState(false);
  const afterNav=useRef(false);
  const initialized=useRef(false);
  const viewStart=useRef<HTMLDivElement>(null);
  const wide=useSyncExternalStore(subscribeWide,getWide,()=>false);
  const sheet=sheetByNumber(place.sheet) || physicsSheets[0];
  const card=sheet.questions[place.index] || sheet.questions[0];
  const {mode,index}=place;
  const id=worksheetId(sheet.number,index);
  const concept=studyConceptFor(sheet.number,card);
  const pageNumber=bookPages.findIndex(p=>p.key===concept);
  useEffect(()=>{
    function sync(){ const direct=parsePage(location.hash); const previous=savedPage(); const p=direct || (!location.hash && previous) || first;
      setPlace(p);setRemember(!direct && !!previous && !location.hash);setContents(false);
      if(!location.hash)window.history.replaceState(null,"",pageHash(p));savePage(p);setHydrated(true);
    }
    if(!initialized.current){initialized.current=true;sync();}window.addEventListener("hashchange",sync);window.addEventListener("popstate",sync);return ()=>{window.removeEventListener("hashchange",sync);window.removeEventListener("popstate",sync);};
  },[]);
  useEffect(()=>{if(afterNav.current){afterNav.current=false;viewStart.current?.focus({preventScroll:true});viewStart.current?.scrollIntoView({block:"start",behavior:"instant"});}},[place]);
  function go(part:Partial<Place>,focus=false){const next={...place,...part};
    if(!sheetByNumber(next.sheet)?.questions[next.index])return;
    if(pageHash(next)!==location.hash)window.history.pushState(null,"",pageHash(next));
    savePage(next);setRemember(false);setContents(false);afterNav.current=focus;setPlace(next);
  }
  function adjacent(dir:-1|1){
    if(mode==="notes"){const target=bookPages[pageNumber+dir];if(target)go({sheet:target.sheet,index:target.index},true);return;}
    const nextIdx=index+dir;
    if(sheet.questions[nextIdx])return go({index:nextIdx},true);
    const sh=physicsSheets[physicsSheets.indexOf(sheet)+dir];if(sh)go({sheet:sh.number,index:dir===1?0:sh.questions.length-1},true);
  }
  const atStart=mode==="notes" ? pageNumber<=0 : sheet===physicsSheets[0]&&index===0;
  const atEnd=mode==="notes" ? pageNumber>=bookPages.length-1 : sheet===physicsSheets.at(-1)&&index===sheet.questions.length-1;
  // The staged lesson owns its diagram and the controls that advance it. Rendering a
  // second version in the margin would split attention and let the two states disagree.
  const stagedWalkthrough=mode==="notes" && hasInlineWalkthrough(concept);
  const model=<Lab sheet={sheet.number} card={card}/>;
  return <AppShell compact><div className={s.notebook} data-inline-lesson={stagedWalkthrough||undefined}>
    <nav className={s.crumb} aria-label="Breadcrumb"><Link href="/books/physics-david-sang-3e"><ArrowLeft size={15} aria-hidden="true"/> Physics book</Link><span aria-hidden="true">/</span><span>Study notebook</span></nav>
    <header className={s.masthead}><div><h1>Physics worksheets &amp; notebook<span aria-hidden="true">.</span></h1><p>1 dedicated past-paper worksheet per chapter (Ch. 4–8), interactive notes, and printable Jubail International School PDFs.</p></div>
      <div className={s.edition}><BookOpen size={22} strokeWidth={1.6} aria-hidden="true"/><div><strong>Physics 0625</strong><span>Ch. 4–8 · WS 04–13</span></div></div>
    </header>
    <nav className={s.companions} aria-label="Physics study companions"><Link className={s.visualBenchLink} href="/physics/lab"><FlaskConical size={18} aria-hidden="true"/><span><strong>Open the visual lab</strong> <small>Forces · Springs · Motion graphs</small></span><ArrowRight size={16} aria-hidden="true"/></Link>
    <Link className={s.visualBenchLink} href="/physics/resources"><BookOpen size={18} aria-hidden="true"/><span><strong>Practical resources</strong> <small>Video · Presentation</small></span><ArrowRight size={16} aria-hidden="true"/></Link></nav>
    <nav className={s.modes} aria-label="Study mode">{modes.map(({id:mid,name,Icon})=><button type="button" key={mid} aria-current={mode===mid?"page":undefined} onClick={()=>go({mode:mid})}><Icon size={17} strokeWidth={1.75} aria-hidden="true"/>{name}</button>)}</nav>
    <div className={s.view} tabIndex={-1} ref={viewStart} data-mode={mode} aria-label={mode==="chapters"?"Dedicated chapter worksheets":mode==="notes"?"Study notes":mode==="practice"?"Worksheet practice":"Exam check"}>
    {mode==="chapters" ? <ChapterWorksheetView chapterNumber={place.chapter ?? 4} onSelectChapter={ch=>go({mode:"chapters",chapter:ch},true)}/>
    : mode==="exam" ? <ExamCheckpoint onOpenWorksheet={n=>go({mode:"practice",sheet:n,index:0},true)}/> : <>
      {mode==="practice" ? <div className={s.pickers}>
        <label>Worksheet<select aria-label="Worksheet" value={sheet.number} onChange={e=>{go({sheet:Number(e.target.value),index:0});}}>{physicsSheets.map(sh=><option key={sh.number} value={sh.number}>{sh.number} · {sh.title}</option>)}</select></label>
        <label>Question or subpart<select aria-label="Question" value={index} onChange={e=>go({index:Number(e.target.value)})}>{sheet.questions.map((v,i)=><option key={i} value={i}>{v.label} · {v.skill}</option>)}</select></label>
      </div> : <>
      <div className={s.location}>
        <div className={s.locationTitle}><span className={s.chapterNo}>{label(pageNumber+1)}</span><div><span className={s.kicker}>Study notes</span><p>{groupFor(concept)}</p></div></div>
        <button type="button" className={s.contentsToggle} aria-expanded={contents} aria-controls="notebook-contents" onClick={()=>setContents(!contents)}><List size={17} aria-hidden="true"/><span>Contents</span></button>
      </div>
      {contents && <section className={s.contents} id="notebook-contents" aria-label="Notebook contents"><h2>Turn to a page</h2><div className={s.bookContents}><label>Concept<select aria-label="Concept" value={concept} onChange={e=>{const dest=bookPages.find(p=>p.key===e.target.value);if(dest)go({sheet:dest.sheet,index:dest.index},true);}}>{[...new Set(bookPages.map(p=>groupFor(p.key)))].map(group=><optgroup key={group} label={group}>{bookPages.map((p,i)=>groupFor(p.key)===group&&<option value={p.key} key={p.key}>{label(i+1)} · {studyNotes[p.key].title}</option>)}</optgroup>)}</select></label><p>{bookPages.length} original concept pages. Each links to a matching worksheet question.</p></div><button type="button" className={s.inlineButton} onClick={()=>{setContents(false);viewStart.current?.focus({preventScroll:true});}}>Read this page <ArrowRight size={15} aria-hidden="true"/></button></section>}
      </>}
      {remember && hydrated && <p className={s.resumed} role="status"><Bookmark size={14} aria-hidden="true"/> Back where you left off on this device.</p>}
      {mode==="practice" && sheet.number===12 && <p className={s.sheetNote}>Worksheet 12 covers power. Its printed header says “19”.</p>}
      <div className={s.spread} data-walkthrough={stagedWalkthrough?"inline":undefined}>
        <section className={s.reading} aria-label={mode==="notes"?"Guided notes":"Worksheet question"}>{mode==="notes" ?
          <><GuidedFlow sheet={sheet.number} card={card} visual={!stagedWalkthrough&&!wide?model:undefined}/>
          <div className={s.handoff}><PencilLine size={22} aria-hidden="true"/><div><strong>Apply the idea</strong><p>Worksheet {sheet.number} · {card.label}</p></div><button type="button" onClick={()=>go({mode:"practice"},true)} aria-label={`Open worksheet ${sheet.number} ${card.label}`}><span>Practice</span><ArrowRight size={17} aria-hidden="true"/></button></div></>
        : <Practice key={id} sheet={sheet} card={card} index={index} visual={!wide?<details open className={s.toolDetail}><summary><FlaskConical size={16} aria-hidden="true"/> Try a different example in the visual lab</summary>{model}</details>:undefined}/>}</section>
        {wide && !stagedWalkthrough && <aside className={s.labColumn} aria-label="Study aids">{mode==="notes"?model:<><p className={s.kicker}>Visual example</p><p className={s.studyAidCopy}>Explore the same idea with a separate example.</p><div key={id}>{model}</div></>}{mode==="practice" && <details className={s.method}><summary>Worksheet method · {lensFor(sheet.number).tag}</summary><MethodReference sheet={sheet.number}/></details>}</aside>}
      </div>
      {mode==="practice" && !wide && <details className={s.method}><summary>Worksheet method · {lensFor(sheet.number).tag}</summary><MethodReference sheet={sheet.number}/></details>}
      <nav className={s.turnPage} aria-label={mode==="notes"?"Notebook pages":"Worksheet questions"}><button type="button" onClick={()=>adjacent(-1)} disabled={atStart}><ChevronLeft size={18} aria-hidden="true"/>{mode==="notes"?"Previous idea":"Previous question"}</button><span>{mode==="notes" ? `${pageNumber+1} / ${bookPages.length} ideas` : `${index+1} / ${sheet.questions.length}`} {mode==="practice" && <span>in this worksheet</span>}</span><button type="button" onClick={()=>adjacent(1)} disabled={atEnd}>{mode==="notes"?"Next idea":"Next question"}<ChevronRight size={18} aria-hidden="true"/></button></nav>
    </>}
    </div>
    <footer className={s.colophon}><span>Physics notebook</span><p>Independent notes and worked explanations for {questionCount} worksheet questions and subparts. Use your original pages for the lettered choices and figures.</p></footer>
  </div></AppShell>;
}

function Lab({sheet,card}:{sheet:number;card:PracticeQuestion}){
  return <div className={s.lab}><div className={s.labCaption}><span><ScanLine size={16} aria-hidden="true"/> Visual lab</span><span>FIG. {label(sheet)}</span></div><MethodDiagram sheet={sheet} skill={card.skill} concept={studyConceptFor(sheet,card)}/></div>;
}

function MethodReference({sheet}:{sheet:number}){
  const lens=lensFor(sheet);
  const [value,setValue]=useState(""),[checked,setChecked]=useState(false);
  useEffect(()=>{setValue("");setChecked(false);},[sheet]);
  return <div className={s.referenceBody}><span className={s.kicker}>Topic method · {lens.tag}</span><p className={s.formula}>{lens.formula}</p><ol>{lens.marks.map(v=><li key={v}>{v}</li>)}</ol><h3>Common mix-up</h3><p>{lens.trap}</p><h3>Try new numbers</h3><p>{lens.check}</p><form onSubmit={e=>{e.preventDefault();setChecked(true);}}><label>Your answer ({lens.unit})<input type="number" step="any" required value={value} onChange={e=>{setValue(e.target.value);setChecked(false);}}/></label><button className={s.smallButton}>Check</button></form>{checked&&<p role="status"><strong>{Math.abs(Number(value)-lens.value)<.0001?"Correct. ":"Not quite. "}</strong>{lens.proof}</p>}</div>;
}

function Practice({sheet,card:q,index,visual}:{sheet:PhysicsSheet;card:PracticeQuestion;index:number;visual?:ReactNode}){
  const id=worksheetId(sheet.number,index);
  const notes=studyNotes[studyConceptFor(sheet.number,q)];
  const [stage,setStage]=useState(1),[hint,setHint]=useState(false),[answer,setAnswer]=useState(false);
  const [draft,setDraft]=useState(""),[spoken,setSpoken]=useState(0);
  return <div className={s.practice}>
    <p className={s.kicker}>Worksheet {sheet.number} · Page {q.page} · {q.label}</p><h2>{q.skill}</h2>
    <p className={s.prompt}>{q.prompt}</p>
    <QuestionFigure sheet={sheet.number} index={index}/>
    <div className={s.start}><strong>Start here</strong><p>{q.steps[0]}</p></div>
    <details className={s.toolDetail}>
      <summary><BookOpen size={16} aria-hidden="true"/> Explain the basics</summary>
      <div className={s.basics}>
        <h3>{notes.title}</h3>
        <p>{notes.idea}</p>
        <p>{notes.why}</p>
        <strong>{notes.rule}</strong>
        <p>{notes.meaning}</p>
      </div>
    </details>
    <details className={s.toolDetail}><summary><PencilLine size={16} aria-hidden="true"/> Scratchpad</summary><label className={s.workLabel}>Your working <small>Optional · cleared when you leave this question</small><textarea value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Start with a force, an equation or a prediction…"/></label></details>
    <div className={s.solution}><div className={s.sectionLine}><h3>Work it through</h3><span>{stage-1} / {q.steps.length-1} steps</span></div>
      <div className={s.stepTrack} aria-hidden="true">{q.steps.slice(1).map((_,i)=><i data-done={i+1<stage} key={i}/>)}</div>
      {!hint && <button type="button" className={s.textButton} onClick={()=>{setHint(true);setSpoken(1);}}>Give me a hint</button>}
      {hint && <div className={s.hint} role="status"><strong>Hint</strong><p>{q.hint}</p></div>}
      <ol className={s.steps} aria-live="polite" aria-relevant="additions">{q.steps.slice(1,stage).map((v,i)=><li key={i}><span>{label(i+1)}</span><p>{v}</p></li>)}</ol>
      {stage<q.steps.length && <button type="button" className={s.primary} onClick={()=>{setStage(stage+1);setSpoken(stage+2);}}>{stage===1?"Show first step":"Show next step"}<ArrowRight size={16} aria-hidden="true"/></button>}
      {!answer && <button type="button" className={s.reveal} onClick={()=>{setAnswer(true);setSpoken(q.steps.length+2);}}>Reveal final answer</button>}
      {answer&&<div className={s.answer} role="status"><strong>Answer · {q.label}</strong><p>{q.answer}</p>
        <strong>Check your reasoning</strong><p>{q.check}</p>
        <button className={s.textButton} type="button" onClick={()=>{setAnswer(false);setStage(1);setSpoken(0);setHint(false);}}>Hide solution and retry</button>
      </div>}
    </div>
    {visual}
    <section className={s.audio} aria-label="Worksheet narration"><div className={s.sectionLine}><h3><Headphones size={17} aria-hidden="true"/> Read aloud</h3><Link href="/personalize">Voice settings</Link></div>
      <label>Passage<select aria-label="Passage to narrate" value={spoken} onChange={e=>setSpoken(Number(e.target.value))}><option value={0}>Question</option>{hint && <option value={1}>Hint</option>}{q.steps.slice(0,stage).map((_,i)=><option key={i} value={i+2}>{i===0?"Start here":`Worked step ${i}`}</option>)}{answer && <><option value={q.steps.length+2}>Final answer</option><option value={q.steps.length+3}>Check your reasoning</option></>}</select></label>
      <LessonAudio key={id} lessonId={id} section="worksheet" step={spoken} text={speakNotation(worksheetPassage(id,spoken))}/>
      <p>Fish voices require a connected browser. You can also use a device voice.</p>
    </section>
  </div>;
}
