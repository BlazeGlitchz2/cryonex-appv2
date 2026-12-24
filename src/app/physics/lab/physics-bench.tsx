"use client";
import { useSyncExternalStore } from "react";
import { Forces } from "./forces";
import { Springs } from "./springs";
import { Motion } from "./motion";
import s from "./physics-lab.module.css";

const stations=[
  {id:"forces",name:"Free-body forces",note:"Isolate a trolley"},
  {id:"springs",name:"Spring extension",note:"Measure a change"},
  {id:"motion",name:"Velocity & time",note:"Follow a reversal"},
] as const;
const subscribe=(fn:()=>void)=>{window.addEventListener("hashchange",fn);return ()=>window.removeEventListener("hashchange",fn);};
const locationStation=()=>stations.find(v=>"#"+v.id===window.location.hash)?.id || "forces";
const serverStation=()=>"forces" as const;
export function PhysicsBench(){
  const current=useSyncExternalStore(subscribe,locationStation,serverStation);
  return <><nav className={s.stations} aria-label="Choose an experiment">{stations.map((v,i)=><a href={"#"+v.id} key={v.id} aria-current={current===v.id?"page":undefined}>
    <span className={s.number}>0{i+1}</span><span><strong>{v.name}</strong><small>{v.note}</small></span>
  </a>)}</nav><div className={s.tray}>
    {current==="springs"?<Springs/>:current==="motion"?<Motion/>:<Forces/>}
  </div></>;
}
