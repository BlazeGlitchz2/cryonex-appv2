"use client";
import Link from "next/link";
import { useState } from "react";
import { spring, REST_CM, fmt } from "./models";
import { Group, Plot, Readout, Check, ink, accent, warm, grid } from "./lab-ui";
import s from "./physics-lab.module.css";

const springPath=(x:number,top:number,bottom:number)=>{
  const span=bottom-top-12;
  return `M${x} ${top}v6 `+Array.from({length:16},(_,i)=>`L${x+(i%2?6:-6)} ${top+6+span*(i+1)/17}`).join(" ")+` L${x} ${bottom-6}v6`;
};
export function Springs(){
  const [load,setLoad]=useState(2), [k,setK]=useState(50), [panel,setPanel]=useState("ruler");
  const {lengthCm,extensionM,extensionCm}=spring(load,k);
  const top=32, y=(cm:number)=>top+cm*8, gx=(cm:number)=>42+cm*25, gy=(f:number)=>176-f*33;
  return <div className={s.station}><header className={s.stationHead}><p className={s.eyebrow}>Plate 02 / Deformation</p><h2>Measure the stretch, not the spring.</h2><p>Load a spring gently, let it settle, and compare its lower end with an unloaded reference. Both springs shown start at 10 cm.</p></header>
    <div className={s.spread}><figure className={s.plate} data-spring-panel={panel}><div className={s.plateName}>Bench &amp; graph<span>02 / A–B</span></div>
      <div className={s.plotSwitch}><Group label="Show a diagram" values={[{key:"ruler",name:"Ruler"},{key:"graph",name:"Force graph"}]} active={panel} change={setPanel}/></div>
      <div className={s.doublePlot}>
      <Plot title="Springs beside a centimetre ruler" description={`At zero load the spring ends at 10 cm. The loaded end reads ${lengthCm} cm: extension ${extensionCm} cm.`} viewBox="0 0 270 248">
        <path d="M26 24H188v7H26z" fill={ink}/><text x="218" y="20" textAnchor="middle">cm</text>
        <path d={springPath(71,top,y(REST_CM))} stroke="#64756e" fill="none" strokeWidth="2.5"/>
        <path d={springPath(151,top,y(lengthCm))} stroke={accent} fill="none" strokeWidth="2.7"/>
        <path d={`M199 ${top}V${y(20)}`} stroke={ink}/>
        {Array.from({length:21},(_,i)=><g key={i}><path d={`M199 ${y(i)}h${i%2?4:9}`} stroke={ink}/>{i%2===0&&<text x="213" y={y(i)+4} className={s.tick}>{i}</text>}</g>)}
        <path d={`M60 ${y(10)}h139`} stroke={warm} strokeDasharray="4 4"/>
        <circle cx="151" cy={y(lengthCm)} r="3" fill={accent}/><path d={`M151 ${y(lengthCm)}H199`} stroke={accent} strokeWidth="2"/>
        {load>0&&<g><path d={`M151 ${y(lengthCm)}v6`} stroke={ink}/><rect x={136-load} y={y(lengthCm)+6} width={30+load*2} height="18" rx="3" fill="#cce4d8" stroke={ink}/><text x="151" y={y(lengthCm)+19} className={s.tick} textAnchor="middle">{load} N</text></g>}
        <text x="68" y="228" textAnchor="middle">Unloaded</text><text x="155" y="228" textAnchor="middle">Loaded</text>
      </Plot>
      <Plot title="Force against extension for this spring" description={`Straight line through the origin, slope ${k} N/m. The marked point is ${fmt(extensionM)} metres, ${load} newtons.`} viewBox="0 0 270 248">
        <text x="17" y="20">Force (N)</text>
        {[0,1,2,3,4].map(f=><g key={f}><path d={`M42 ${gy(f)}H244`} stroke={grid}/><text x="31" y={gy(f)+4} className={s.tick} textAnchor="end">{f}</text></g>)}
        {[0,2,4,6,8].map(cm=><g key={cm}><path d={`M${gx(cm)} 44V176`} stroke={grid}/><text x={gx(cm)} y="195" textAnchor="middle" className={s.tick}>{fmt(cm/100)}</text></g>)}
        <path d="M42 39V176H250" stroke={ink} strokeWidth="1.7" fill="none"/>
        <path d={`M42 176L${gx(spring(4,k).extensionCm)} 44`} fill="none" stroke={accent} strokeWidth="3"/>
        <path d={`M42 ${gy(load)}H${gx(extensionCm)}V176`} stroke={warm} strokeWidth="1.5" fill="none" strokeDasharray="4 3"/>
        <circle cx={gx(extensionCm)} cy={gy(load)} r="5.5" fill={warm} stroke="#fff" strokeWidth="2"/>
        <text x="154" y="224" textAnchor="middle">Extension (m)</text>
      </Plot></div><figcaption>Left: reference spring. Read both lengths from the same zero. The dotted guides connect the current load and extension on the graph.</figcaption>
    </figure><div className={s.controls}>
      <Group label="Downward load" values={[0,1,2,3,4].map(key=>({key,name:key+" N"}))} active={load} change={setLoad}/>
      <Group label="Spring constant" values={[{key:50,name:"50 N/m"},{key:100,name:"100 N/m"}]} active={k} change={setK}/>
      <Readout values={[["Loaded length",fmt(lengthCm)+" cm"],["Extension",fmt(extensionCm)+" cm"]]}/>
      <p className={s.working}>{fmt(lengthCm)} − 10 = {fmt(extensionCm)} cm = {fmt(extensionM)} m. Hooke’s law: F = kx = {k} × {fmt(extensionM)} = {load} N.</p>
    </div></div>
    <aside className={s.margin}><strong>Read the axes before taking a gradient.</strong> Here force is vertical and extension is horizontal, so gradient = ΔF/Δx = k in N/m. The steeper spring stretches less for the same load. Swap the axes, as in the <Link className={s.textLink} href="/physics/resources">practical video and presentation</Link>, and the straight-line gradient becomes 1/k when extension is measured in metres and force in newtons. This ideal model stays below the limit of proportionality.</aside>
    <Check question="A 10 cm spring reads 14 cm at 2 N. What value of x goes into F = kx in SI units?" options={["0.14 m","0.04 m","4 m"]} correct={1} why={["0.14 m is the loaded length. Subtract the unloaded length first.","14 − 10 = 4 cm. Divide by 100: the extension is 0.04 m.","4 is the extension in centimetres. Divide by 100 to use metres."]}/>
  </div>;
}
