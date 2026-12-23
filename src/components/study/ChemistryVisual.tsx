"use client";

import { useId, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import type { ChemistryDiagramId } from "@/lib/data/g9-british-sem1/chemistry-guided-types";

import { chemistryScene, chemistryScenes, type ChemistrySceneId } from "@/lib/data/g9-british-sem1/chemistry-visual-copy";
import { ChemistryListen } from "./ChemistryAudio";

const ink="#19372e", muted="#48645a", green="#26715f", mint="#c2e6d7", rust="#95491d", peach="#ffdaab", pale="#fbfaf1", rule="#8eaa9b";

function G({x=0,y=0,opacity=1,children}:{x?:number;y?:number;opacity?:number;children:ReactNode}) { return <g className="chem-slide" style={{ transform:`translate(${x}px, ${y}px)`, opacity }}>{children}</g>; }
function T({x,y,children,size=16,paint=ink,bold=false,anchor="middle"}:{x:number;y:number;children:ReactNode;size?:number;paint?:string;bold?:boolean;anchor?:"start"|"middle"|"end"}) {return <text x={x} y={y} fill={paint} fontSize={size} fontWeight={bold?720:540} textAnchor={anchor}>{children}</text>;}
function Disk({x,y,tag,alt=false,r=19}:{x:number;y:number;tag:string;alt?:boolean;r?:number}) {return <G x={x} y={y}><circle r={r} fill={alt?peach:mint} stroke={alt?rust:green} strokeWidth="2"/><T x={0} y={5} size={r<15?12:16} bold>{tag}</T></G>;}
function Electron({x,y,cross=false}:{x:number;y:number;cross?:boolean}) { return <G x={x} y={y}>{cross ? <path d="M-4-4l8 8m0-8l-8 8" stroke={rust} strokeWidth="2.6" strokeLinecap="round"/> : <circle r="3.5" fill={green}/>}</G>; }
function Arrow({x,y,end}:{x:number;y:number;end:number}) {const d=end>x?1:-1;return <path d={`M${x} ${y}H${end}m${-7*d} -5l${7*d} 5 -${7*d} 5`} fill="none" stroke={muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>;}
function Caption({children}:{children:ReactNode}){return <><path d="M16 163h328" stroke={rule} strokeWidth="1"/><T x={180} y={188} size={16} bold>{children}</T></>;}

function Ionic({f}:{f:number}) {const a=88,b=272,y=85;
  return <><T x={a} y={23} size={14} paint={muted}>Sodium</T><T x={b} y={23} size={14} paint={muted}>Chlorine</T>
    <circle cx={a} cy={y} r={f===2?32:39} fill="none" stroke={rust} strokeWidth="1.6" strokeDasharray={f===1?"3 4":undefined} opacity={f===1?.5:1}/><circle cx={b} cy={y} r="39" fill="none" stroke={green} strokeWidth="1.6"/>
    <Disk x={a} y={y} alt tag={f>0?"Na⁺":"Na"} r={f===2?18:23}/>{f===2&&Array.from({length:8},(_,i)=><Electron key={i} x={a+32*Math.cos(i*Math.PI/4)} y={y+32*Math.sin(i*Math.PI/4)} cross/>)}<Disk x={b} y={y} tag={f>0?"Cl⁻":"Cl"} r={23}/>
    {[[b-6,y-38],[b+6,y-38],[b+38,y-6],[b+38,y+6],[b-6,y+38],[b+6,y+38],[b-38,y+6]].map(([x,v])=><Electron key={`${x},${v}`} x={x} y={v}/>)}
    <Electron x={f===0?a+39:b-38} y={f===0?y:y-6} cross/>{f===1 && <Arrow x={140} y={69} end={215}/>}
    <T x={a} y={146} size={16} bold>{f>0?"2,8":"2,8,1"}</T><T x={b} y={146} size={16} bold>{f>0?"2,8,8":"2,8,7"}</T>
    <Caption>{["Outer electrons only", "Negative charge moves with the electron", "Na⁺ and Cl⁻ attract"][f]}</Caption></>; }

function Ammonia({f}:{f:number}) {const far=f===0;const nx=180,ny=82; const h=[[far?69:120,ny],[far?291:240,ny],[180,far?148:139]];
  return <><T x={180} y={19} size={14} paint={muted}>Outer electrons: N = dots · H = crosses</T>
    <Disk x={nx} y={ny} tag="N" r={19}/>{h.map(([x,y],i)=><Disk key={i} x={x} y={y} tag="H" alt r={14}/>)}
    <Electron x={174} y={53}/><Electron x={186} y={53}/>
    <Electron x={far?153:154} y={far?82:77}/><Electron x={far?207:206} y={far?82:77}/><Electron x={far?180:174} y={far?108:110}/>
    <Electron x={far?91:154} y={far?82:88} cross/><Electron x={far?269:206} y={far?82:88} cross/><Electron x={far?180:186} y={far?126:110} cross/>
    {f===2 && <g fill="none" stroke={green} strokeWidth="1.5" strokeDasharray="3 3"><ellipse cx="154" cy="83" rx="10" ry="16"/><ellipse cx="206" cy="83" rx="10" ry="16"/><ellipse cx="180" cy="110" rx="17" ry="9"/></g>}
    <Caption>{["N has 5 outer electrons; each H has 1", "One shared pair makes one N–H bond", "NH₃ · 3 shared pairs + 1 lone pair"][f]}</Caption></>; }
function MoleculeCO2({x,y,s=.78}:{x:number;y:number;s?:number}) {return <G x={x} y={y}><g transform={`scale(${s})`}><path d="M-38 -3h76m-76 6h76" stroke={ink} strokeWidth="2.2"/><Disk x={-48} y={0} tag="O" alt r={15}/><Disk x={0} y={0} tag="C" r={15}/><Disk x={48} y={0} tag="O" alt r={15}/></g></G>;}
function Molecules({f}:{f:number}){return <><T x={180} y={22} size={14} paint={muted}>Two CO₂ molecules in a sample</T><MoleculeCO2 x={f===2?84:159} y={57}/><MoleculeCO2 x={f===2?276:200} y={123}/>{f===1&&<path d="M163 72l32 35" fill="none" stroke={rust} strokeWidth="3" strokeDasharray="3 4"/>}<Caption>{["Two strong C=O bonds in each molecule", "Dotted = attraction between molecules", "Gas: molecules apart; bonds still intact"][f]}</Caption></>;}
function Lattice({f,metal=false}:{f:number;metal?:boolean}) {const points=Array.from({length:12},(_,i)=>({x:96+i%4*53,y:45+Math.floor(i/4)*43}));const shifts=[[9,-2],[-8,9],[8,4],[14,8],[-12,3],[7,9],[-8,-9],[10,13],[-6,11],[-13,-4],[0,10],[14,3]];
  return <>{!metal&&f===1&&<g stroke={rule} strokeDasharray="2 4">{[96,149,202,255].map(x=><path key={x} d={`M${x} 26v127`}/>)}{[45,88,131].map(y=><path key={y} d={`M70 ${y}h211`}/>)}</g>}
    {points.map(({x,y},i)=>{const pos=(i+Math.floor(i/4))%2===0;return <Disk key={i} x={x+(metal&&f===2&&i<4?23:!metal&&f===2?shifts[i][0]:0)} y={y+(!metal&&f===2?shifts[i][1]:0)} tag={metal?"+":pos?"+":"−"} alt={metal||pos} r={16}/>})}
    {metal&&Array.from({length:8},(_,i)=><G key={i} x={94+(i%4)*51+(f===0?8:23)} y={66+Math.floor(i/4)*44+(i%2?2:-2)}><circle r="6.4" fill={green}/><path d="M-3 0h6" stroke="white" strokeWidth="1.8"/></G>)}
    <Caption>{(metal?["Positive metal ions and mobile electrons","Electrons move; the ions do not flow","The top row can shift without breaking apart"]:["Solid NaCl · a repeating pattern","Solid: ions cannot travel through the lattice","Liquid: ions can move and carry charge"])[f]}</Caption></>;}
function Networks({f}:{f:number}) {
  // Project a true honeycomb: adjacent hexagons share two vertices, and an interior carbon has three bonds.
  const vertices=new Map<string,[number,number]>(); const edges=new Map<string, string>();
  for (let i=0;i<7;i++) for(let j=0;j<2;j++) {
    const x=88+i*27,y=66+j*16+i%2*8;
    const v=[[18,0],[9,8],[-9,8],[-18,0],[-9,-8],[9,-8]].map(([a,b])=>[x+a,y+b] as [number,number]);
    v.forEach((p,k)=>{vertices.set(p.join(),p);const next=v[(k+1)%6];const key=[p.join(),next.join()].sort().join(":");edges.set(key,`M${p[0]} ${p[1]}L${next[0]} ${next[1]}`);});
  }
  const sheet=(y:number)=> <g transform={`translate(0 ${y})`}><path d={[...edges.values()].join(" ")} fill="none" stroke={green} strokeWidth="2.5"/>{[...vertices].map(([key,[x,k]])=><circle key={key} cx={x} cy={k} r={3} fill={ink}/>)}</g>;
  if(f===0)return <><T x={180} y={23} size={14} paint={muted}>Diamond · one local fragment</T><g stroke={green} strokeWidth="3" fill="none"><path d="M180 90l-54-32m54 32 48-38"/><path d="M180 90l-46 49" strokeDasharray="3 5"/><path d="M180 90l52 43-10 8z" fill={green}/></g>{[[180,90],[126,58],[228,52],[134,139],[227,136]].map(([x,y])=><Disk key={x} x={x} y={y} tag="C" r={13}/>)}<Caption>Diamond: 4 bonds per carbon atom</Caption></>;
  return <><T x={180} y={21} size={14} paint={muted}>Graphite · partial sheets, viewed at an angle</T><G x={f===2?27:0} y={-13}>{sheet(0)}</G><G x={-12} y={43}>{sheet(0)}</G>{f===2?<Arrow x={195} y={33} end={230}/>:<><Arrow x={124} y={37} end={165}/><T x={180} y={41} size={14} paint={green} bold>e⁻</T></>}<Caption>{f===1?"Graphite: 3 bonds per carbon in a sheet":"Weak attractions let intact sheets slide"}</Caption></>;}
function Model({f}:{f:number}) {const atoms=[[55,"H"],[133,"O"],[227,"O"],[305,"H"]] as const;
  return <><T x={180} y={24} size={14} paint={muted}>One hydrogen peroxide molecule</T><path d="M55 79h250" stroke={ink} strokeWidth="3"/>{atoms.map(([x,s],i)=><Disk key={i} x={x} y={79} tag={s} alt={s==="H"} r={s==="H"?16:22}/>)}
    <T x={180} y={135} size={18} bold>{["H — O — O — H", "2 H atoms : 2 O atoms", "2 : 2     ÷ 2     →     1 : 1"][f]}</T>
    <Caption>{["Read each letter as one atom","Molecular formula = H₂O₂","Empirical formula = HO"][f]}</Caption></>;}
function GroupFormula({f}:{f:number}) {return <><T x={180} y={22} size={14} paint={muted}>Count nitrate ions as whole groups</T><Disk x={55} y={84} tag="Ca²⁺" alt r={25}/>{[0,1].map((n)=><G key={n} x={146+110*n} y={86} opacity={n===0||f>0?1:0}><rect x="-40" y="-41" width="80" height="79" rx="20" fill="none" stroke={green} strokeDasharray="3 3"/><T x={25} y={-26} bold size={13}>−</T>{[[0,-5,"N"],[-18,14,"O"],[19,14,"O"],[0,-27,"O"]].map(([x,y,t],i)=><g key={i}><circle cx={x} cy={y} r="10" fill={t==="N"?mint:peach} stroke={t==="N"?green:rust}/><T x={Number(x)} y={Number(y)+4} size={11} bold>{t}</T></g>)}</G>)}<T x={180} y={148} size={16} bold>{f===0?"One NO₃⁻: 1 N and 3 O":f===1?"(+2) + 2(−1) = 0":"1 Ca     ·     2 N     ·     6 O"}</T><Caption>{f===0?"A group has one overall charge":"Ca(NO₃)₂ · two nitrate groups"}</Caption></>;}
function Charges({f}:{f:number}) {return <><T x={96} y={22} size={14} paint={muted}>Aluminium ions</T><T x={261} y={22} size={14} paint={muted}>Oxide ions</T>
    {[0,1].map(i=><G key={i} opacity={i===0||f>0?1:0}><Disk x={f===0?96:68+i*55} y={75} tag="Al³⁺" alt r={24}/></G>)}
    {[0,1,2].map(i=><G key={i} opacity={i===0||f>0?1:0}><Disk x={f===0?260:207+i*52} y={75} tag="O²⁻" r={23}/></G>)}
    <T x={96} y={131} size={20} bold paint={rust}>{f===0?"+3":"2 × (+3) = +6"}</T><T x={261} y={131} size={20} bold paint={green}>{f===0?"−2":"3 × (−2) = −6"}</T>
    <Caption>{["Net charge +1 · not yet neutral", "Net charge 0 · both totals match", "2 Al³⁺ : 3 O²⁻    →    Al₂O₃"][f]}</Caption></>;}
function Balance({f}:{f:number}) {const left=f===2?2:1,right=f>0?2:1;
  return <><T x={85} y={20} size={14} paint={muted}>Reactants</T><T x={269} y={20} size={14} paint={muted}>Product · atom tally</T>
    <Disk x={40} y={60} tag="Mg" r={17} alt/><G opacity={left===2?1:0}><Disk x={40} y={107} tag="Mg" r={17} alt/></G><T x={78} y={84} size={19}>+</T><path d="M107 75h33m-33 6h33" stroke={ink} strokeWidth="2"/><Disk x={106} y={78} tag="O" r={14}/><Disk x={142} y={78} tag="O" r={14}/><Arrow x={169} y={79} end={201}/>
    {[0,1].map(i=><G key={i} x={268} y={56+i*47} opacity={i===0||right===2?1:0}><rect x="-47" y="-19" width="94" height="38" rx="19" fill="none" stroke={rule} strokeDasharray="3 3"/><Disk x={-23} y={0} tag="Mg" r={15} alt/><Disk x={23} y={0} tag="O" r={14}/></G>)}
    <T x={89} y={146} size={15} bold>Mg: {left} · O: 2</T><T x={265} y={146} size={15} bold>Mg: {right} · O: {right}</T><Caption>{["Mg + O₂ → MgO", "Mg + O₂ → 2MgO", "2Mg + O₂ → 2MgO"][f]}</Caption></>;}
function Precipitate({f}:{f:number}) {const xs=[100,155,211,262];return <><T x={180} y={20} size={14} paint={muted}>Ions in water · small sample</T>
    <path d="M51 41v93q0 11 13 11h232q13 0 13-11V41" fill="#e0f1e9" stroke={muted} strokeWidth="2"/><path d="M52 59q30-3 61 0t66 0 64 0 65 0" stroke={green} fill="none"/>
    {[0,1,2,3].map((i)=><Disk key={i} x={f===0?xs[i]:139+i%2*29} y={f===0?(i%2===0?77:112):103+Math.floor(i/2)*25} tag={i===0||i===3?"Ag⁺":"Cl⁻"} alt={i===0||i===3} r={f===0?15:13}/>)}
    <G opacity={f===2?.16:1}><Disk x={80} y={119} tag="Na⁺" r={14}/><Disk x={213} y={121} tag="Na⁺" r={14}/><Disk x={276} y={77} tag="NO₃⁻" alt r={17}/><Disk x={154} y={f===0?76:70} tag="NO₃⁻" alt r={17}/></G>
    <Caption>{["Four kinds of dissolved ion", "AgCl(s) forms; Na⁺ and NO₃⁻ stay in water", "Ag⁺(aq) + Cl⁻(aq) → AgCl(s)"][f]}</Caption></>;}
function Relative({f}:{f:number}) {return <><T x={180} y={22} size={14} paint={muted}>One carbon dioxide molecule</T><MoleculeCO2 x={180} y={62} s={1.05}/>
  {f===0?<T x={180} y={125} size={18} bold>Count: 1 carbon and 2 oxygen atoms</T>:<>{[0,1,2].map(i=>{const mass=[16,12,16][i],left=f===1?[60,149,213][i]:[70,150,210][i];return <G key={i} x={left} y={104}><rect width={mass*5} height="28" rx={f===1?5:0} fill={i===1?mint:peach} stroke={i===1?green:rust}/><T x={mass*2.5} y={20} bold>{mass}</T></G>;})}{f===2&&<path d="M70 137v5h220v-5" fill="none" stroke={muted} strokeWidth="1.5"/>}</>}
  <Caption>{["CO₂: O=C=O", "Two O contributions: 16 + 16 = 32", "Mᵣ = 32 + 12 = 44 · no unit"][f]}</Caption></>;}
function Mass({f}:{f:number}){return <><T x={180} y={21} size={14} paint={muted}>{f===0?"Relative atomic masses":"A balance measures sample mass"}</T>{f===0?<><MoleculeCO2 x={180} y={75} s={1.45}/>{[[110,16],[180,12],[250,16]].map(([x,n])=><T key={x} x={x} y={135} bold size={20}>{n}</T>)}</>:<>
    <path d="M80 106h200l-8 43H88z" fill="#dce6d8" stroke={muted} strokeWidth="2"/><rect x="129" y="117" width="102" height="25" rx="5" fill={ink}/><T x={180} y={136} bold size={19} paint={pale}>{f===1?"44 g":"22 g"}</T>
    <path d="M98 103h164M112 100V53q0-9 9-9h119q9 0 9 9v47z" fill="#e6f3ed" stroke={green} strokeWidth="2"/><path d="M109 44h143" stroke={ink} strokeWidth="5"/>
    {[0,1,2,3].map(i=><G key={i} opacity={f===1||i===0||i===3?1:0}><MoleculeCO2 x={144+i%2*72} y={61+Math.floor(i/2)*25} s={.32}/></G>)}
    </>}<Caption>{["Mᵣ(CO₂) = 16 + 12 + 16 = 44", "44 g CO₂ corresponds to 1.00 mol", "22 g ÷ 44 g/mol = 0.50 mol"][f]}</Caption></>;}
function Ratio({f}:{f:number}) {const names=["Mg","O₂","MgO"],n=[2,1,2],grams=[48,32,80],scaled=[7.2,4.8,12];return <><T x={180} y={22} size={14} paint={muted}>2Mg + O₂ → 2MgO</T>{names.map((s,i)=><G key={s} x={69+i*111}><T x={0} y={49} bold size={20}>{s}</T><T x={0} y={76} size={16}>{n[i]} mol</T><G y={91} opacity={f>0?1:0}><rect x="-38" y="-4" width="76" height="31" rx="8" fill={i===1?mint:peach} stroke={i===1?green:rust}/><T x={0} y={17} bold>{grams[i]} g</T></G>{f===2&&<T x={0} y={148} bold size={15}>{scaled[i]} g</T>}</G>)}<Caption>{["Mole amounts follow 2 : 1 : 2", "Gram amounts follow 48 : 32 : 80", "×0.15 gives 7.2 g + 4.8 g → 12 g"][f]}</Caption></>;}
function Limiting({f}:{f:number}) {return <><T x={180} y={21} size={14} paint={muted}>One square = 0.025 mol</T>{["Mg","O₂","MgO"].map((k,row)=><g key={k}><T x={48} y={55+row*41} bold>{k}</T>{Array.from({length:row===1?6:10},(_,i)=>{const filled=row===2?f===2:row===1&&f===2?i===5:f!==2;const extra=row===1&&i===5;return <g key={i}><rect x={79+i*23} y={40+row*41} width="19" height="19" rx="3" fill={!filled?"none":extra&&f>0?peach:mint} stroke={filled?(extra&&f>0?rust:green):rule} strokeDasharray={filled?undefined:"2 3"}/>{f===1&&row===0&&i%2===0&&<path d={`M${79+i*23} 63v4h42v-4`} stroke={green} fill="none"/>}</g>})}</g>)}<Caption>{["Available: 0.250 mol Mg, 0.150 mol O₂", "10 Mg squares need 5 of the 6 O₂ squares", "Mg runs out · 0.025 mol O₂ left"][f]}</Caption></>;}
function Gas({f}:{f:number}) {const edge=f===0?273:170;return <><T x={180} y={21} size={14} paint={muted}>Gas under a freely moving piston at r.t.p.</T><path d="M65 52h230M65 51v62h230" stroke={muted} strokeWidth="3" fill="none"/><rect className="chem-resize" x={67} y={55} width={edge-67} height={55} fill="#e4f0e5"/>
    {Array.from({length:8},(_,i)=><G key={i} x={88+i%4*49} y={70+Math.floor(i/4)*26} opacity={f===0||i%4<2?1:0}><circle cx="-4" cy="0" r="2.5" fill={rust}/><circle cx="0" cy="0" r="2.5" fill={green}/><circle cx="4" cy="0" r="2.5" fill={rust}/></G>)}
    <G x={edge}><rect x="-3" y="53" width="8" height="58" rx="2" fill={ink}/><path d="M5 82h43m0-15v30" stroke={muted} strokeWidth="5" fill="none"/></G>
    {[0,6,12,18,24].map((n,i)=><g key={n}><path d={`M${67+i*51.5} 117v8`} stroke={muted}/><T x={67+i*51.5} y={145} size={14}>{n}</T></g>)}<T x={319} y={145} size={14} paint={muted}>dm³</T>
    <Caption>{["1.00 mol → 24 dm³", "0.50 mol → half the original volume", "0.50 mol × 24 dm³/mol = 12 dm³"][f]}</Caption></>;}
function Flask({x,y=0,s=1}:{x:number;y?:number;s?:number}) {return <G x={x} y={y}><g transform={`scale(${s})`}><path d="M-12 6v40l-26 46q-5 10 7 10h62q12 0 7-10L12 46V6" fill="#e6f4ed" stroke={muted} strokeWidth="2.5"/><path d="M-10 28q10 3 20 0v18l26 47q3 7-6 7h-60q-9 0-6-7l26-47z" fill="#a9d8c5"/><path d="M-15 27h29m-29-22h30" stroke={ink} strokeWidth="2"/></g></G>;}
function Solution({f}:{f:number}) {return <><T x={180} y={20} size={14} paint={muted}>{["Mass of dissolved NaOH", "Final volume of solution", "Four portions at the same concentration"][f]}</T>{f===2?<>{[0,1,2,3].map(i=><Flask key={i} x={58+81*i} y={40} s={.8}/>)}<T x={180} y={145} bold>4 × 0.250 dm³ = 1.00 dm³</T></>:<><Flask x={103} y={38}/><path d="M121 65h44" stroke={muted} strokeDasharray="3 4"/><T x={172} y={70} anchor="start" bold size={16}>250 cm³ line</T><T x={172} y={102} anchor="start" size={16}>{f===0?"2.00 g ÷ 40.0 g/mol":"250 ÷ 1000"}</T><T x={172} y={129} anchor="start" bold size={18}>{f===0?"= 0.0500 mol":"= 0.250 dm³"}</T></>}
    <Caption>{["Amount of solute = 0.0500 mol", "Use dm³ with mol/dm³", "0.0500 ÷ 0.250 = 0.200 mol/dm³"][f]}</Caption></>;}
function Titre({f}:{f:number}) {const n=f===0?2:22,y=31+n*2.7;return <><T x={180} y={18} size={14} paint={muted}>Burette readings · cm³</T>
  <path d="M69 25v91l7 10v21l6 5v-26l7-10V25" fill="#e7f2eb" stroke={muted} strokeWidth="2"/><path d={`M71 ${y-2}q8 4 16 0v${116-y}l-6 11v17h-3v-17l-7-11z`} fill="#b2dece"/>
  {Array.from({length:31},(_,i)=><path key={i} d={`M69 ${31+i*2.7}h${i%10===0?10:i%5===0?7:3}`} stroke={muted} strokeWidth="1"/>)}{[0,10,20,30].map(v=><T key={v} x={62} y={35+v*2.7} size={12} anchor="end">{v}</T>)}<path d={`M71 ${y-2}q8 4 16 0`} fill="none" stroke={green} strokeWidth="1.4"/><path d="M67 134h24" stroke={ink} strokeWidth="3"/><circle cx="79" cy="134" r="3.5" fill={ink}/>
  <path d={`M92 ${y}L123 52`} fill="none" stroke={rule} strokeDasharray="3 3"/>
  <rect x="125" y="34" width="95" height="88" rx="7" fill={pale} stroke={rule}/><path d="M158 40v72m52-72v72" stroke={muted} strokeWidth="1.5"/>
  <path d="M160 66q24 14 48 0v46h-48z" fill="#b2dece"/><path d="M160 66q24 14 48 0" stroke={green} strokeWidth="1.7" fill="none"/>
  {[-2,-1,0,1,2].map(v=><path key={v} d={`M158 ${73+v*13}h${v===0?15:7}`} stroke={muted} strokeWidth="1.25"/>)}<T x={153} y={77} size={13} bold anchor="end">{n}</T><path d="M185 73h53" stroke={rust} strokeDasharray="3 3"/>
  <T x={237} y={f===2?53:78} size={16} bold paint={rust} anchor="start">{f===0?"2.00 cm³":"22.00 cm³"}</T>{f===2?<><Flask x={282} y={78} s={.48}/><T x={284} y={147} size={13}>25.0 cm³ acid</T></>:<T x={175} y={146} size={14} paint={muted}>Inset ticks: 0.1 cm³</T>}
  <Caption>{["Initial reading at the bottom of the curve", "Delivered: 22.00 − 2.00 = 20.00 cm³", "NaOH : H₂SO₄ = 2 : 1 in moles"][f]}</Caption></>;}
function Composition({f}:{f:number}) {const bar=(y:number,n:number,alt:boolean,tag:string,value:string)=><g><T x={41} y={y+20} bold>{tag}</T><rect x="72" y={y} width="170" height="24" rx="5" fill="#e1e7dc"/><rect className="chem-resize" x="72" y={y} width={n} height="24" rx="5" fill={alt?peach:mint} stroke={alt?rust:green}/><T x={252} y={y+18} anchor="start" bold size={15}>{value}</T></g>;
  return <><T x={180} y={22} size={14} paint={muted}>{["Mass of each element", "Amount of each element", "Simplest whole-number ratio"][f]}</T>{bar(47,150,true,"Mg",["2.4 g","0.10 mol","1 part"][f])}{bar(105,f===0?100:150,false,"O",["1.6 g","0.10 mol","1 part"][f])}<Caption>{["Different masses do not mean unequal counts", "Equal mole amounts → equal atom counts", "1 Mg : 1 O → MgO"][f]}</Caption></>;}
function Yield({f}:{f:number}) {return <><T x={180} y={24} size={14} paint={muted}>Mass of product · each segment = 1 g</T><T x={27} y={59} anchor="start" bold size={16}>Theoretical · 10 g</T><T x={27} y={113} anchor="start" bold size={16}>{f===0?"Actual · not measured yet":"Actual · 8 g"}</T>{Array.from({length:10},(_,i)=><g key={i}><rect x={28+31*i} y="67" width="28" height="21" rx="3" fill={mint} stroke={green}/><rect x={28+31*i} y="121" width="28" height="21" rx="3" fill={f>0&&i<8?peach:"none"} stroke={f>0&&i<8?rust:rule} strokeDasharray={f>0&&i<8?undefined:"2 3"}/></g>)}<Caption>{["Theoretical product sets the 100% reference", "8 of 10 possible grams were recovered", "(8 g ÷ 10 g) × 100 = 80%"][f]}</Caption></>;}
const paintings = {
  "bond-ionic":Ionic, "bond-covalent":Ammonia, "bond-structures":Lattice, molecules:Molecules, networks:Networks,
  metal:({f}:{f:number})=><Lattice f={f} metal/>, "formula-model":Model, "formula-group":GroupFormula, "formula-charge":Charges,
  "formula-balance":Balance, "formula-ionic":Precipitate, "calc-mass":Mass, relative:Relative, "calc-ratio":Ratio, limiting:Limiting,
  "calc-volume":Gas, "calc-composition":Composition, "calc-yield":Yield, solution:Solution, titre:Titre,
} satisfies Record<ChemistrySceneId, (props:{f:number})=>ReactNode>;
const figureStyles=`
.chem-figure{margin:13px 0 19px;overflow:hidden;border:1px solid var(--rule);border-radius:16px;background:var(--color-surface);color:var(--color-ink);min-width:0}
.chem-figure .cv-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px clamp(10px,3.5cqi,20px);border-bottom:1px solid var(--rule)}
.chem-figure .cv-head strong{display:block;font-size:16px;line-height:1.4}.chem-figure .cv-head span{flex:none;font:650 12px var(--font-jetbrains),monospace;color:var(--color-ink-muted);white-space:nowrap}
.chem-figure .cv-stage{background:#f5f7ed;border-bottom:1px solid #cad7c9;padding:3px 0 1px;display:grid;place-items:center}
.chem-figure svg.cv-art{display:block;width:100%;height:auto;max-width:470px;font-family:system-ui,sans-serif}
.chem-figure .cv-controls{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:8px clamp(9px,3cqi,18px) 0}
.chem-figure .cv-controls button{display:inline-flex;justify-content:center;align-items:center;gap:6px;border-radius:999px;min-height:44px;padding:7px 13px;line-height:1.25;font-size:14px;font-weight:650;color:var(--color-ink);background:var(--color-surface-subtle);border:1px solid var(--rule)}
.chem-figure .cv-controls button:last-child{background:var(--color-ink);color:var(--color-surface);border-color:var(--color-ink)}.chem-figure .cv-controls button:disabled{opacity:.45}
.chem-figure .cv-caption{padding:8px clamp(11px,3.5cqi,20px) 15px;line-height:1.58;font-size:15px}.chem-figure .cv-caption strong{display:block;font-size:16px;margin-bottom:2px}.chem-figure .cv-audio{padding:0 clamp(11px,3.5cqi,20px) 12px}
@media(prefers-reduced-motion:no-preference){.chem-figure .chem-slide{transition:transform .48s ease,opacity .35s ease}.chem-figure .chem-resize{transition:width .48s ease}}
`;
export function ChemistryVisual({diagram,stepId}:{diagram:ChemistryDiagramId;stepId:string}) {
  const scene = chemistryScene(diagram, stepId);
  const [frame,setFrame] = useState(0);
  const [title, ...frames] = chemistryScenes[scene];
  const [name,caption] = frames[frame];
  const titleId=useId(), captionId=useId();
  const Draw=paintings[scene];
  return <figure className="chem-figure" aria-labelledby={titleId} data-chem-scene={scene} data-frame={frame+1}>
    <style>{figureStyles}</style><div className="cv-head"><strong id={titleId}>{title}</strong><span>Fig. {frame+1}/{frames.length}</span></div>
    <div className="cv-stage"><svg className="cv-art" viewBox="0 0 360 202" role="img" aria-labelledby={titleId} aria-describedby={captionId}><Draw f={frame}/></svg></div>
    <div className="cv-controls" role="group" aria-label="Diagram frames" onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();setFrame(p=>Math.max(0,Math.min(frames.length-1,p+(e.key==="ArrowRight"?1:-1))));}}}>
      <button type="button" disabled={frame===0} onClick={()=>setFrame(frame-1)} aria-label="Previous diagram frame"><ArrowLeft size={15} aria-hidden="true"/> Back</button>
      <button type="button" onClick={()=>setFrame(frame===frames.length-1?0:frame+1)} aria-label={frame===frames.length-1?"Replay diagram from first frame":"Next diagram frame"}>{frame===frames.length-1?<><RotateCcw size={15} aria-hidden="true"/> Replay</>:<>Next frame <ArrowRight size={15} aria-hidden="true"/></>}</button>
    </div>
    <figcaption className="cv-caption" id={captionId} aria-live="polite" aria-atomic="true"><span className="sr-only">Frame {frame+1}. </span><strong>{name}</strong>{caption}</figcaption>
    <div className="cv-audio"><ChemistryListen section="diagram" index={frame} label="diagram frame" /></div>
  </figure>;
}
