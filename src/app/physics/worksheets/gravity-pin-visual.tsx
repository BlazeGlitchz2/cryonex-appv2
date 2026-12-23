"use client";
import { useLayoutEffect, useId, useState } from "react";
import s from "./gravity-pin-visual.module.css";

export type GravityPinStep = 0 | 1 | 2 | 3 | 4;
type Point = [number, number];
const phases = ["On pin A", "Let go", "Mark line A", "Rehang at B", "Find the crossing"] as const;
const captions = [
  "The pin goes through hole A and stays fixed. A hand holds the card at a tilt; when the hand releases it, the card can turn around the pin.",
  "The card swings about pin A. Weight pulls straight down, so it turns the tilted card until G hangs directly under the pin. Air resistance and friction damp the swing.",
  "The bob pulls the string straight down. Once the card and string are still, draw the dashed line on the card under the string.",
  "Hang the same card through hole B. Let it settle, then mark a new vertical line. The first mark stayed on the card and turned with it.",
  "The two marks cross at the centre of gravity, G. Neither line alone tells you where G is along that line.",
] as const;
const shape: Point[] = [[-59,-37],[-29,-54],[25,-43],[64,-20],[57,31],[24,55],[-42,46],[-66,13]];
const holes: Point[] = [[-37,-33],[35,-25]];
const PY=54, PX=205;
const CLIP = shape.map(p=>p.join(",")).join(" ");
const fx = (v:number) => Number(v.toFixed(4));
const deg = Math.PI/180;
const [gX,gY]:Point = (() => { // centroid of the uniform thin model card
  let a=0, x=0, y=0;
  shape.forEach(([ax,ay],i)=>{
    const [bx,by]=shape[(i+1)%shape.length],cross=ax*by-bx*ay;
    a+=cross; x+=(ax+bx)*cross; y+=(ay+by)*cross;
  });
  return [fx(x/(3*a)),fx(y/(3*a))];
})();
const pointCalc=(p:Point, hole:Point, angle:number):Point=>{
  const x=p[0]-hole[0],y=p[1]-hole[1],t=angle*deg;
  return [fx(PX+x*Math.cos(t)-y*Math.sin(t)),fx(PY+x*Math.sin(t)+y*Math.cos(t))];
};
const poses = holes.map(([x,y],i)=>{
  const eq=fx(Math.atan2(gX-x,gY-y)/deg);
  const offset=i===0?-33:32;
  return {eq,offset,hold:fx(eq+offset)};
});
const A = "#146360", B = "#974925", ink="#233d43";
const quote="Which point would you balance the card on?";
const pinView=(hole:Point,angle:number)=>`translate(${PX} ${PY}) rotate(${angle}) translate(${-hole[0]} ${-hole[1]})`;

function Arrow({x1,y1,x2,y2,color,thin=false}:{x1:number;y1:number;x2:number;y2:number;color:string;thin?:boolean}){
  const a=Math.atan2(y2-y1,x2-x1), wings=[a-.55,a+.55].map(t=>[fx(x2-8*Math.cos(t)),fx(y2-8*Math.sin(t))].join(" "));
  return <path d={`M${x1} ${y1}L${x2} ${y2}M${wings[0]}L${x2} ${y2}L${wings[1]}`} fill="none" stroke={color} strokeWidth={thin?1.6:2.4} strokeLinecap="round" strokeLinejoin="round"/>;
}
function Text({x,y,children,fill=ink,anchor="start",small=false}:{x:number;y:number;children:string;fill?:string;anchor?:"start"|"middle"|"end";small?:boolean}){
  return <text x={x} y={y} textAnchor={anchor} fill={fill} fontSize={small?11:14} fontWeight="720" fontFamily="system-ui,sans-serif">{children}</text>;
}

export function GravityPinVisual({step}:{step?:GravityPinStep}){
  const uid=useId();
  const [local,setLocal]=useState<GravityPinStep>(0);
  const phase=step ?? local;
  const mount=phase===3?1:0, hole=holes[mount];
  const {eq,hold,offset}=poses[mount];
  const wiggle=phase===1||phase===3;
  const [motion,setMotion]=useState<{phase:GravityPinStep; delta:number}|null>(null);
  const angle=phase===0?hold:wiggle && motion?.phase===phase?fx(eq+motion.delta):eq;
  const moving=wiggle && motion?.phase===phase && motion.delta!==0;

  useLayoutEffect(()=>{
    if(!wiggle)return;
    const media=window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const root=document.documentElement;
    if(media?.matches || root.dataset.reduceMotion==="true")return;
    setMotion({phase,delta:offset});
    let af=0,start=-1;
    const frame=(t:number)=>{
      if(start<0)start=t;
      const elapsed=(t-start)/1000, d=4.75,w=16.8;
      // One damped angular oscillation around the real G-below-pin equilibrium.
      // The derivative at release is zero: the held card starts from rest.
      const delta=elapsed>1.25?0:fx(offset*Math.exp(-d*elapsed)*(Math.cos(w*elapsed)+d/w*Math.sin(w*elapsed)));
      setMotion({phase,delta});
      if(elapsed<=1.25) af=requestAnimationFrame(frame);
    };
    const stop=()=>{cancelAnimationFrame(af); setMotion({phase,delta:0});};
    af=requestAnimationFrame(frame);
    const obs=new MutationObserver(()=>{if(root.dataset.reduceMotion==="true")stop();});
    obs.observe(root,{attributes:true,attributeFilter:["data-reduce-motion"]});
    media?.addEventListener("change",stop);
    return ()=>{cancelAnimationFrame(af); obs.disconnect(); media?.removeEventListener("change",stop);};
  },[phase,offset,wiggle]);

  const g=pointCalc([gX,gY],hole,angle);
  const arc=[fx(PX-110*Math.sin(offset*deg)),fx(PY+110*Math.cos(offset*deg))];
  const stillG=pointCalc([gX,gY],hole,eq);
  const hand=pointCalc([43,29],hole,angle);
  const overlay=phase===4;
  const markA=phase>=2, markB=phase>=3 && !moving;
  const ownControls=step===undefined;
  const showWeight=phase<2;
  const clipId=uid+"-outline";
  const showSash=phase===3 && !moving;
  const getLine = (i:number) => {
    const [hx,hy]=holes[i];
    return `M${hx-(gX-hx)} ${hy-(gY-hy)}L${hx+4*(gX-hx)} ${hy+4*(gY-hy)}`;
  };
  return <figure className={s.figure} data-physics-lab="gravity" data-gravity-phase={phase}>
    {ownControls && <header className={s.header}><div className={s.figureTag}>Practical demonstration</div><h4>Hang a card to find G</h4><p>{quote}</p></header>}
    <svg className={s.scene} viewBox="0 0 410 219" role="img" aria-labelledby={uid+"-title "+uid+"-desc"} data-gravity-moving={moving?"yes":"no"} data-gravity-angle={angle}>
      <title id={uid+"-title"}>{phases[phase]}</title><desc id={uid+"-desc"}>{captions[phase]}</desc>
      <defs>
        <pattern id={uid+"-grain"} width="10" height="9" patternUnits="userSpaceOnUse"><path d="M1 2h2m2 5h1m1-4h2" stroke="#78532f" strokeOpacity=".15" strokeWidth=".75" strokeLinecap="round"/></pattern>
        <clipPath id={clipId}><polygon points={CLIP}/></clipPath>
      </defs>
      <rect width="410" height="219" rx="10" fill="#f5f7ef"/>
      {!overlay && <>
        <path d="M150 20H260v12H150z" fill="#d7e1d8" stroke="#95a99a" strokeWidth="1.1"/>
        <path d="M205 20v34" stroke="#667c72" strokeWidth="3"/>
        <path d="M72 39h70l49 12" fill="none" stroke="#7f938a" strokeWidth="1" />
        <Text x={18} y={43}>{mount===0?"Pin A":"Pin B"}</Text>
        <Text x={18} y={60} small>fixed pivot</Text>
      </>}
      {wiggle && <>
        <polygon transform={pinView(hole,hold)} points={CLIP} fill="#cfdbce" fillOpacity=".44" stroke="#798e83" strokeWidth="1.4" strokeDasharray="4 4"/>
      </>}
      <g transform={overlay?"translate(205 110) scale(1.42)":pinView(hole,angle)}>
        <polygon points={CLIP} transform="translate(2 3)" fill="#a07b58" opacity=".32"/>
        <polygon points={CLIP} fill="#e4bc87" stroke="#8b653d" strokeWidth="1.5" strokeLinejoin="round"/>
        <polygon points={CLIP} fill={`url(#${uid}-grain)`} />
        {markA && <path data-plumb-mark="A" d={getLine(0)} clipPath={`url(#${clipId})`} stroke={A} strokeWidth="2" strokeDasharray="6 3"/>}
        {markB && <path data-plumb-mark="B" d={getLine(1)} clipPath={`url(#${clipId})`} stroke={B} strokeWidth="2" strokeDasharray="2 3"/>}
        {holes.map(([x,y],i)=><g key={i}>
          <circle cx={x} cy={y} r="5.1" fill="#f2dab0" stroke="#805e3a" strokeWidth="1.5"/>
          <circle cx={x} cy={y} r="2.7" fill="#78593d"/>
        </g>)}
        {overlay && <><circle cx={gX} cy={gY} r="8" fill="#fcf3d2" stroke={ink} strokeWidth="1.1"/><circle cx={gX} cy={gY} r="3.3" fill={ink}/></>}
      </g>
      {!overlay && <>
        <circle cx={PX} cy={PY} r="5.2" fill="#273f45" stroke="#fff7e9" strokeWidth="1.4"/><circle cx={PX-1} cy={PY-1} r="1.2" fill="#d5e1d9"/>
        {showWeight && <>
          <circle cx={g[0]} cy={g[1]} r="4" fill="#273f45" stroke="#fae5ad" strokeWidth="1.2"/>
          <Text x={g[0]+9} y={g[1]-5}>G</Text>
          <Arrow x1={g[0]} y1={g[1]+6} x2={g[0]} y2={g[1]+46} color={B}/>
          <Text x={phase===0?g[0]-9:g[0]+10} y={g[1]+42} anchor={phase===0?"end":"start"} fill={B}>Weight</Text>
          {phase===1&&!moving&&<path d={`M${PX} ${PY+7}V${stillG[1]-5}`} stroke={ink} strokeOpacity=".6" strokeDasharray="3 3"/>}
        </>}
        {(phase===2||showSash) && <>
          <path d={`M${PX} ${PY+5}V172`} stroke="#435052" strokeWidth="1.4"/>
          <path d={`M${PX} 170l-6 10 6 10 6-10z`} fill="#69767b" stroke="#344a4f" strokeWidth="1.3"/>
          <path d="M215 179h50l17-7" stroke="#788887" fill="none" strokeWidth="1"/>
          <Text x={285} y={175}>Plumb bob</Text>
          <path d="M209 108h64l17-12" stroke={mount===0?A:B} fill="none" strokeWidth="1"/>
          <Text x={295} y={98} fill={mount===0?A:B}>{mount===0?"Line A":"Line B"}</Text>
        </>}
        {phase===1 && <><path d={`M${arc.join(" ")}A110 110 0 0 1 ${PX} ${PY+110}`} stroke={A} strokeWidth="2" fill="none"/><Arrow x1={PX+9} y1={PY+110} x2={PX} y2={PY+110} color={A} thin/></>}
        {phase===0 && <g transform={`translate(${hand[0]} ${hand[1]})`}>
          <path d="M54 38 19 23C9 21 2 16-1 7l-5-17c-1-3 3-5 5-2l5 10 5 4 12-2c6 0 8 3 10 8l4 7 25 8z" fill="#ecc8a1" stroke="#976e53" strokeWidth="1.05" strokeLinejoin="round"/>
          <path d="M5 1c6-2 10-1 15 1m-14 3c7-1 10 0 15 3M9 9c6 0 9 1 13 4" stroke="#aa7c5f" fill="none" strokeLinecap="round" strokeWidth=".8"/>
        </g>}
        {!moving && phase===1 && <Text x={205} y={204} anchor="middle">G settles directly under the pin</Text>}
        {phase===3 && !moving && <Text x={205} y={204} anchor="middle">Line A turned with the card</Text>}
      </>}
      {overlay && <>
        <path d={`M${fx(PX+gX*1.42)+14} ${fx(110+gY*1.42)}h67l19-19h23`} fill="none" stroke={ink} strokeWidth="1.2"/>
        <Text x={335} y={95}>G</Text>
        <path d="M21 69h92l34-5" fill="none" stroke={A} strokeWidth="1.4" strokeDasharray="6 3"/><Text x={20} y={59} fill={A}>Line A</Text>
        <path d="M329 57h-33l-36 17" fill="none" stroke={B} strokeWidth="1.4" strokeDasharray="2 3"/><Text x={334} y={61} fill={B}>Line B</Text>
        <Text x={205} y={209} anchor="middle">The lines cross at G</Text>
      </>}
    </svg>
    {ownControls && <figcaption className={s.caption} aria-live="polite" aria-atomic="true"><strong>{overlay?"Intersection of the two lines = G":phases[phase]}</strong><span>{captions[phase]}</span></figcaption>}
    {ownControls && <div className={s.choices} role="group" aria-label="Demonstration steps">{phases.map((v,i)=><button type="button" key={v} aria-pressed={i===phase} onClick={()=>{if(i!==phase){setMotion(null);setLocal(i as GravityPinStep);}}}>{i+1}. {v}</button>)}</div>}
  </figure>;
}
