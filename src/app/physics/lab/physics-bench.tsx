"use client";
import { useState, useSyncExternalStore } from "react";
import { Forces } from "./forces";
import { Springs } from "./springs";
import { Motion } from "./motion";
import s from "./physics-lab.module.css";

const stations=[
  {id:"forces",name:"Free-body forces",note:"Isolate a trolley"},
  {id:"springs",name:"Spring extension",note:"Measure a change"},
  {id:"motion",name:"Velocity & time",note:"Follow a reversal"},
] as const;
type Station = (typeof stations)[number]["id"];
const subscribe=(fn:()=>void)=>{window.addEventListener("hashchange",fn);return ()=>window.removeEventListener("hashchange",fn);};
const locationStation=()=>stations.find(v=>"#"+v.id===window.location.hash)?.id || "forces";
const serverStation=()=>"forces" as const;
function Apparatus({current}:{current:Station}){
  return <div className={s.tray}>{current==="springs"?<Springs/>:current==="motion"?<Motion/>:<Forces/>}</div>;
}
export function PhysicsBench(){
  const current=useSyncExternalStore(subscribe,locationStation,serverStation);
  return <><nav className={s.stations} aria-label="Choose an experiment">{stations.map((v,i)=><a href={"#"+v.id} key={v.id} aria-current={current===v.id?"page":undefined}>
    <span className={s.number}>0{i+1}</span><span><strong>{v.name}</strong><small>{v.note}</small></span>
  </a>)}</nav><Apparatus current={current}/></>;
}
/** The book owns its own selection, so adjusting an experiment cannot change
 * the lesson URL or disturb the reader's history. */
export function InlinePhysicsBench({initialStation="springs"}:{initialStation?:Station}){
  const [current,setCurrent]=useState<Station>(initialStation);
  return <div className={s.lab}>
    <nav className={s.stations} aria-label="Choose an experiment">{stations.map((v,i)=><button type="button" onClick={()=>setCurrent(v.id)} key={v.id} aria-pressed={current===v.id}>
      <span className={s.number}>0{i+1}</span><span><strong>{v.name}</strong><small>{v.note}</small></span>
    </button>)}</nav><Apparatus current={current}/>
  </div>;
}
