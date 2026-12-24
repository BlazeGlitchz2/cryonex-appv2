"use client";
import { useId, useState } from "react";
import { PHASES, interval, fmt } from "./models";
import { Check, Group, Readout, Plot, grid, ink, warm, accent } from "./lab-ui";
import s from "./physics-lab.module.css";

const x=(t:number)=>48+t*37, y=(v:number)=>110-v*17;
export function Motion(){
  const [which,setWhich]=useState(0),uid=useId().replaceAll(":","");
  const all=which===4,p=PHASES[all?0:which];
  const areas=PHASES.map(interval), distance=all?areas.reduce((n,v)=>n+v.distance,0):areas[which].distance;
  const displacement=all?areas.reduce((n,v)=>n+v.displacement,0):areas[which].displacement;
  return <div className={s.station}><header className={s.stationHead}><p className={s.eyebrow}>Plate 03 / Kinematics</p><h2>Read the journey from its graph.</h2><p>A trolley moves along a straight track. Right is positive. Follow eight seconds of motion, including the moment it turns back.</p></header>
    <div className={s.spread}><figure className={s.plate}><div className={s.plateName}>Velocity against time<span>03 / A</span></div>
      <Plot viewBox="0 0 374 227" title="Velocity–time graph of the trolley" description={`From 0 to 2 s velocity rises from 0 to 4 m/s. It stays at 4 m/s until 4 s, reaches zero at 6 s, then reaches −4 m/s at 8 s. Selected: ${all?"whole trip":p.name}, displacement ${fmt(displacement,true)} m; distance ${distance} m.`}>
        <defs><pattern id={uid} width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#f5dfc9"/><path d="M-1 1l2-2M0 6l6-6M5 7l2-2" stroke="#a7623a" strokeWidth="1"/></pattern></defs>
        <text x="13" y="20">Velocity (m/s)</text>
        {[-4,-2,0,2,4].map(v=><g key={v}><path d={`M48 ${y(v)}H344`} stroke={grid}/><text x="39" y={y(v)+4} textAnchor="end" className={s.tick}>{fmt(v)}</text></g>)}
        {[0,2,4,6,8].map(t=><g key={t}><path d={`M${x(t)} 34V182`} stroke={grid}/><text x={x(t)} y="197" textAnchor="middle" className={s.tick}>{t}</text></g>)}
        {PHASES.map((z,i)=>(all||i===which)&&<polygon key={i} points={`${x(z.t0)},110 ${x(z.t0)},${y(z.v0)} ${x(z.t1)},${y(z.v1)} ${x(z.t1)},110`} fill={i===3?`url(#${uid})`:"#b5dacb"}/>)}
        <path d="M48 34V182M48 110H350" stroke={ink} fill="none" strokeWidth="1.8"/>
        {PHASES.map((z,i)=><path key={i} d={`M${x(z.t0)} ${y(z.v0)}L${x(z.t1)} ${y(z.v1)}`} stroke={all||which===i?(i===3?warm:accent):"#70847f"} fill="none" strokeWidth={all||which===i?4:2} strokeLinecap="round"/>)}
        {(!all?[p.t0,p.t1]:[0,2,4,6,8]).map(t=><circle key={t} cx={x(t)} cy={y(t===0||t===6?0:t===8?-4:4)} r="3.5" fill={ink}/>)}
        <text x="202" y="220" textAnchor="middle">Time (s)</text>
      </Plot><figcaption>{all?"The three areas above the zero line count positive. The hatched area below it counts negative for displacement, but still adds to distance.":`${p.t0}–${p.t1} s: use the gradient of the bold line for acceleration. The shaded area measures displacement.`}</figcaption>
    </figure><div className={s.controls}>
      <Group label="Inspect an interval" values={[...PHASES.map((v,i)=>({key:i,name:v.t0+"–"+v.t1+" s · "+v.name})),{key:4,name:"Full 8 seconds"}]} active={which} change={setWhich}/>
      <Readout values={[["Displacement",fmt(displacement,true)+" m"],["Distance travelled",fmt(distance)+" m"]]}/>
      <p className={s.working}>{all?"Displacement = 4 + 8 + 4 − 4 = +12 m. Distance = 4 + 8 + 4 + 4 = 20 m.":`Gradient = (${fmt(p.v1)} − ${fmt(p.v0)}) ÷ ${p.t1-p.t0} = ${fmt(areas[which].acceleration,true)} m/s². `}{!all&&["Positive velocity is increasing: moving right and speeding up.","Zero gradient does not mean stationary. The trolley is still moving right at 4 m/s.","Moving right but slowing down: its acceleration is to the left.","Velocity and acceleration both point left. Its speed increases, even though its velocity is negative."][which]}</p>
    </div></div>
    <aside className={s.margin}><strong>Look for the zero line, not a dip in the curve.</strong> At 4 s the graph slopes down but the trolley still moves right. It changes direction only when velocity crosses zero at 6 s. The graph is not a picture of a hill.</aside>
    <Check question="Between 6 and 8 seconds, is the trolley slowing down?" options={["Yes, the line slopes down","No, its speed rises","No, its speed is constant"]} correct={1} why={["A downward slope means negative acceleration. Here the trolley also moves in the negative direction.","Its velocity goes from 0 to −4 m/s. The speed, the magnitude of velocity, goes from 0 to 4 m/s.","On this velocity–time graph, constant speed in one direction would give a horizontal line."]}/>
  </div>;
}
