"use client";
import { useId, useState, type ReactNode } from "react";
import s from "./physics-lab.module.css";

export const ink = "#223e45", grid = "#ccdad2", accent = "#00695f", warm = "#934224";
export function Plot({title,description,viewBox,children}:{title:string;description:string;viewBox:string;children:ReactNode}){
  const id=useId();return <svg className={s.diagram} viewBox={viewBox} role="img" aria-labelledby={id+"t "+id+"d"}>
    <title id={id+"t"}>{title}</title><desc id={id+"d"}>{description}</desc>{children}
  </svg>;
}
export function Arrow({x,y,tx,ty,color=accent}:{x:number;y:number;tx:number;ty:number;color?:string}){
  const angle=Math.atan2(ty-y,tx-x), a=(d:number)=>[tx-6*Math.cos(angle+d),ty-6*Math.sin(angle+d)].join(" ");
  return <path d={`M${x} ${y} L${tx} ${ty} M${a(.55)} L${tx} ${ty} L${a(-.55)}`} stroke={color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>;
}
export function Group<T extends string | number>({label,values,active,change}:{label:string;values:readonly {key:T;name:string}[];active:T;change:(key:T)=>void}){
  return <fieldset className={s.control}><legend>{label}</legend><div>{values.map(v=><button type="button" key={v.key} aria-pressed={active===v.key} onClick={()=>change(v.key)}>{v.name}</button>)}</div></fieldset>;
}
export function Readout({values}:{values:readonly [string,string][]}){
  return <dl className={s.readout} aria-live="polite" aria-atomic="true">{values.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>;
}
export function Check({question,options,correct,why}:{question:string;options:readonly string[];correct:number;why:readonly string[]}){
  const [selected,setSelected]=useState<number|null>(null);
  return <section className={s.check} aria-label="Check your understanding"><span className={s.eyebrow}>Check yourself</span><h3>{question}</h3>
    <div className={s.answers}>{options.map((option,i)=><button type="button" key={option} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{option}</button>)}</div>
    <p className={s.feedback} role="status">{selected!==null?<><strong>{selected===correct?"Exactly. ":"Not quite. "}</strong>{why[selected]}</>:"Choose an answer to check your reasoning."}</p>
  </section>;
}
