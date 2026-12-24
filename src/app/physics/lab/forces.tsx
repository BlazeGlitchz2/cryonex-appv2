"use client";
import { useState } from "react";
import { MASS_KG, PULLS, trolley, fmt } from "./models";
import { Plot, Arrow, Group, Readout, Check, ink, grid, accent, warm } from "./lab-ui";
import s from "./physics-lab.module.css";

export function Forces(){
  const [which,setWhich]=useState(1), [g,setG]=useState(10), [view,setView]=useState("free");
  const {left,right}=PULLS[which], {net,acceleration,weight,normal}=trolley(left,right,g);
  const place=g===10?"Earth":"Moon", scale=4.2, cx=184, cy=123;
  return <div className={s.station}>
    <header className={s.stationHead}><p className={s.eyebrow}>Plate 01 / Mechanics</p><h2>What is pulling on the trolley?</h2><p>Two strings pull a 2 kg trolley along a level track. Ignore friction. Right is positive.</p></header>
    <div className={s.spread}><figure className={s.plate}><div className={s.plateName}>{view==="free"?"Free-body diagram":"Apparatus sketch"}<span>01 / A</span></div>
      <Plot title={view==="free"?"Forces on the trolley":"Trolley on the track"} description={`The strings pull left with ${left} N and right with ${right} N. The track pushes up with ${normal} N. ${place} pulls down with ${weight} N. The horizontal resultant is ${fmt(net,true)} N.`} viewBox="0 0 368 246">
        {view==="free"?<>
          <path d="M36 123H332M184 23V222" stroke={grid} strokeDasharray="3 5"/>
          <Arrow x={cx} y={cy} tx={cx+right*scale} ty={cy}/><Arrow x={cx} y={cy} tx={cx-left*scale} ty={cy} color={warm}/>
          <Arrow x={cx} y={cy} tx={cx} ty={cy-normal*scale}/><Arrow x={cx} y={cy} tx={cx} ty={cy+weight*scale} color={warm}/>
          <circle cx={cx} cy={cy} r="4" fill={ink}/>
          <text x="17" y="105" fill={warm}>Left string</text><text x="17" y="127">{left} N ←</text>
          <text x="351" y="105" textAnchor="end" fill={accent}>Right string</text><text x="351" y="127" textAnchor="end">→ {right} N</text>
          <text x="184" y="24" textAnchor="middle" fill={accent}>Track ↑ {normal} N</text>
          <text x="184" y="228" textAnchor="middle" fill={warm}>{place} ↓ {weight} N</text>
        </>:<>
          <path d="M20 163H348" stroke={ink} strokeWidth="3"/>
          {Array.from({length:22},(_,i)=><path key={i} d={`M${19+15*i} 170l7 -7`} stroke={grid}/>)}
          <path d="M27 128H141M227 128H341" stroke={warm} strokeWidth="2"/>
          <path d="M139 143v-40q0-5 5-5h76q6 0 6 5v40z" fill="#c9e0d4" stroke={ink} strokeWidth="2.5"/>
          <path d="M130 144h107" stroke={ink} strokeWidth="5" strokeLinecap="round"/>
          {[150,215].map(x=><g key={x}><circle cx={x} cy="153.4" r="9" stroke={ink} strokeWidth="2" fill="#f9f9ee"/><circle cx={x} cy="153.4" r="2" fill={ink}/></g>)}
          <text x="183" y="127" textAnchor="middle">{MASS_KG} kg</text><text x="34" y="104" fill={warm}>← {left} N</text><text x="333" y="104" textAnchor="end" fill={accent}>{right} N →</text>
          <text x="184" y="192" textAnchor="middle">Level track · {place}</text>
        </>}
      </Plot><figcaption>{view==="free"?"The dot stands for the trolley. Every arrow starts there; its length represents force. No fifth arrow for the resultant.":"Choose “Forces only” to replace the equipment with a dot and draw just the forces on it."}</figcaption>
    </figure><div className={s.controls}>
      <Group label="Representation" active={view} change={setView} values={[{key:"rig",name:"Test rig"},{key:"free",name:"Forces only"}]}/>
      <Group label="Horizontal pulls" active={which} change={setWhich} values={PULLS.map((p,i)=>({key:i,name:p.name}))}/>
      <Group label="Gravitational field (N/kg)" active={g} change={setG} values={[{key:10,name:"Earth ≈ 10"},{key:1.6,name:"Moon ≈ 1.6"}]}/>
      <Readout values={[["Resultant, right positive",fmt(net,true)+" N"],["Acceleration",fmt(acceleration,true)+" m/s²"]]}/>
      <p className={s.working}>{right} − {left} = {fmt(net,true)} N. {net===0?"Zero resultant means constant velocity, not necessarily stopped.":`Divide by 2 kg: the acceleration points ${net>0?"right":"left"}. This does not tell you which way it is moving.`}</p>
    </div></div>
    <aside className={s.margin}><strong>Label the agent, then the object.</strong> “{place} on trolley” is weight: 2 kg × {g} N/kg = {weight} N. “Track on trolley” balances it vertically. These two forces act on the same object, so they are not a Newton’s third-law pair.</aside>
    <Check question="Move this same trolley to the Moon. What happens to its mass?" options={["It falls to 0.32 kg","It stays at 2 kg","It becomes 3.2 N"]} correct={1} why={["The gravitational field is weaker, not the amount of matter. Compare the two field settings.","Location changes the weight in newtons, not the mass in kilograms.","3.2 N is its weight on the Moon, not its mass."]}/>
  </div>;
}
