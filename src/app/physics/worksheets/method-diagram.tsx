"use client";

import { useId, useState, type ReactNode } from "react";
import s from "./method-diagram.module.css";
import { DoorPlan, EnergyMotor, HillsideCart, TurbineChain, GasChambers, WeighingBench, PowerUnitStrip } from "./method-illustrations";
import { GravityPinVisual } from "./gravity-pin-visual";
export { GravityPinVisual, type GravityPinStep } from "./gravity-pin-visual";
import type { StudyConcept } from "@/lib/data/physics-workshop/guided-notes";

/** All diagrams are original, manipulable examples, not reproductions or answer keys. */
const TEAL = "#106c68", CORAL = "#a24623", BLUE = "#335785", INK = "#1e353c", GREY = "#849a9f";
const fixed = (n:number) => Number(n.toFixed(4));
const num = (n:number) => Number(n.toFixed(2)).toString();
type Kind = "moment"|"stability"|"sankey"|"fall"|"work"|"power"|"period"|"generation"|"particles"|"balance"|"weight"|"elastic"|"resources"|"gravity"|"netWork"|"steadyPower"|"braking"|"energyGraph"|"radiation"|"density"|"expansion"|"friction"|"door"|"shelf"|"kinetic"|"transfer"|"coast"|"powerUnits";

const conceptLab:Record<StudyConcept,Kind> = {
  gravity:"gravity", stability:"stability", moment:"door", balance:"balance", weight:"weight", resources:"resources", generation:"generation",
  stores:"transfer", efficiency:"sankey", height:"shelf", kinetic:"kinetic", conversion:"coast", oscillation:"period", particles:"particles", friction:"friction",
  work:"work", netWork:"netWork", power:"power", steadyPower:"steadyPower", braking:"braking", energyGraph:"energyGraph", radiation:"radiation",
  elastic:"elastic", powerUnits:"powerUnits", density:"density", expansion:"expansion",
};
export function MethodDiagram({sheet, skill="", concept,step}:{sheet:number;skill?:string;concept?:StudyConcept;step?:number}) {
  const particleQuestion=/trapped gas|hotter tyre|easier to compress|thermal expansion|absolute zero/i.test(skill);
  const generationQuestion=/fuel|resource|energy-source|electricity.source|renewable|generat(or|ion)|station|rotating|electricity with|photovoltaic|benefit and drawback of wind|sources whose|grid relying/i.test(skill) && !/efficien|wasted|useful share/i.test(skill);
  const specific:Kind|undefined = /where does a body.s weight act|hanging.card test|freely hung plate|interpret G on/i.test(skill) ? "gravity" : /spring|mattress|energy.*elastic|ball through compression/i.test(skill) ? "elastic" : /equilibrium|balance three|balance the rod|stationary ruler|two weights on|unbalanced turning/i.test(skill) ? "balance" : /weight from.*mass|mass.*weight from/i.test(skill) ? "weight" : /renewable|finite resource|finite fuel|chemical.*fuel|source.*primary energy|whose useful energy release|energy resource|resources trace/i.test(skill) ? "resources" : undefined;
  const kind:Kind=(concept&&conceptLab[concept]) || specific || (particleQuestion ? "particles" : undefined) || (generationQuestion && (sheet===6||sheet===7||/resource/.test(skill)) ? "generation"
    :sheet<=5 ? /centre of gravity|weight act|tipp|to tip|tips most|stability|G on the stone block|sand containers/i.test(skill) ? "stability":"moment"
    :sheet<=7 ? "sankey":sheet<=9 ? /one period|repeat(ed)? timing|time.*oscillation|period from|pendulum timing/i.test(skill) ? "period":"fall"
    :sheet<=11 ? "work":"power");
  return kind==="gravity" ? <GravityPinVisual/> : <Experiment key={kind} kind={kind} step={step}/>;
}

function Label({x,y,children,anchor="start",fill=INK,small=false}:{x:number;y:number;children:ReactNode;anchor?:"start"|"middle"|"end";fill?:string;small?:boolean}) {
  return <text x={x} y={y} textAnchor={anchor} fill={fill} fontFamily="system-ui,sans-serif" fontSize={small?12:14} fontWeight={650}>{children}</text>;
}
function Arrow({x1,y1,x2,y2,color=INK,width=3}:{x1:number;y1:number;x2:number;y2:number;color?:string;width?:number}) {
  const theta=Math.atan2(y2-y1,x2-x1), d=7;
  const l=[fixed(x2-d*Math.cos(theta-.48)),fixed(y2-d*Math.sin(theta-.48))];
  const r=[fixed(x2-d*Math.cos(theta+.48)),fixed(y2-d*Math.sin(theta+.48))];
  return <g stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={`M ${x1} ${y1} L ${x2} ${y2}`}/><path d={`M ${l} L ${x2} ${y2} L ${r}`}/></g>;
}
function Choices({group,values,at,select}:{group:string;values:string[];at:number;select:(i:number)=>void}){
  return <div className={s.control}><span>{group}</span><div role="group" aria-label={group} className={s.choices}>{values.map((v,i)=><button key={v} type="button" aria-pressed={i===at} onClick={()=>select(i)}>{v}</button>)}</div></div>;
}
function Experiment({kind,step}:{kind:Kind;step?:number}){
  const [selected, setChoice] = useState(kind==="moment"||kind==="work"?2:0), [choiceSecondary,setSecondary] = useState(0);
  const staged=step!==undefined, stage:0|1|2=step===1?1:step===2?2:0;
  const choice=staged?(kind==="sankey"? Math.max(0,stage-1):kind==="kinetic"? stage===2?1:0:kind==="generation"?1:stage):selected;
  const secondary=staged && kind==="kinetic" ? (stage===1?1:0) : choiceSecondary;
  const unique=useId().replace(/[^a-zA-Z0-9_-]/g,"");
  let title="", scene="", question="", result="", meaning="", controls:ReactNode=null, graphic:ReactNode=null;
  if(kind==="moment"){
    const pos=[-.4,0,.2,.4][choice], x=177+pos*265, moment=5*Math.abs(pos), turn=pos<0?"anticlockwise":pos>0?"clockwise":"no turn";
    title="Where should you push?";scene="A ruler is free to turn about its pivot. The same 5 N force acts straight down at each mark.";
    question="Move the force"; result=pos===0?"5 N × 0 m = 0 N·m":`5 N × ${num(Math.abs(pos))} m = ${num(moment)} N·m · ${turn}`;
    meaning=pos===0?"The force acts through the pivot. Its perpendicular distance is zero, so it has no turning effect.":`The dashed line is where the force acts. Measure the shortest distance from the pivot to this line, not the length of the whole ruler.`;
    controls=<Choices group={question} values={["0.4 m left","At pivot","0.2 m right","0.4 m right"]} at={choice} select={setChoice}/>;
    graphic=<><path d="M28 83H326" stroke={INK} strokeWidth="9" strokeLinecap="round"/>{[-4,-3,-2,-1,0,1,2,3,4].map(k=><path key={k} d={`M${177+26.5*k} 79 v6`} stroke="#bdcdd0" strokeWidth="2"/>)}<path d="m177 89 -16 25 h32 z" fill="#b4d3cc" stroke={TEAL} strokeWidth="2.5"/><circle cx="177" cy="83" r="4" fill="white"/><Label x={177} y={132} anchor="middle">pivot</Label><path d={`M${x} 46V150`} stroke={CORAL} strokeWidth="1.5" strokeDasharray="4 4"/><Arrow x1={x} y1={24} x2={x} y2={73} color={CORAL}/><Label x={x+10} y={35} fill={CORAL}>5 N</Label>{pos!==0&&<><path d={`M177 141v10m0-5h${x-177}m0-5v10`} stroke={TEAL} fill="none" strokeWidth="2"/><path d={`M${x} 138h${x>177?-8:8}v8`} fill="none" stroke={TEAL} strokeWidth="1.5"/><Label x={(177+x)/2} y={167} anchor="middle" fill={TEAL}>{num(Math.abs(pos))} m</Label></>}</>;
  }else if(kind==="door"){
    const d=[.2,.8,0][choice], m=5*d;
    title="Try the door: hinge or handle?";scene="Looking down from above, push with the same 5 N at different points or turn your push toward the hinge.";
    controls=<Choices group="Where and how to push" values={["Near hinge","At handle","Towards hinge"]} at={choice} select={setChoice}/>;
    result=`Moment = 5 N × ${num(d)} m = ${num(m)} N·m`;
    meaning=choice===2?"The force points straight through the hinge. The line of action has a zero lever arm, so this push does not turn the door.":"The dashed line extends the force. Measure at 90° from the hinge to that line: the handle gives the greater turning effect.";
    graphic=<DoorPlan stage={choice} distance={d}/>;
  }else if(kind==="shelf"){
    const height=[0,1,2][choice], y=137-43*height;
    title="Lift the bag to a shelf";scene="Lift the same 20 N bag to different shelves. Measure the vertical rise from the floor, not the path the bag took.";
    result=`Gravitational gain = 20 N × ${height} m = ${20*height} J`;meaning=height===0?"The bag is at the reference height, so its change in gravitational energy is zero.":"A longer route to the same shelf would not change the gravitational energy gain. Only the vertical rise matters.";
    controls=<Choices group="Place the bag" values={["Floor","1 m shelf","2 m shelf"]} at={choice} select={setChoice}/>;
    graphic=<><path d="M49 20v129h241M49 106h132M49 63h132" fill="none" stroke={GREY} strokeWidth="3"/><path d={`M${height===0?104:98} ${y-18}q2-17 9-17t9 17`} fill="none" stroke={TEAL} strokeWidth="2"/><path d={`M89 ${y-23}h36l5 35H84z`} fill="#bfded3" stroke={TEAL} strokeWidth="2"/><Label x={107} y={y+1} anchor="middle" small>20 N</Label>{height>0&&<Arrow x1={219} x2={219} y1={146} y2={146-43*height} color={BLUE}/>}<Label x={228} y={height===0?143:140-21.5*height} fill={BLUE}>{height} m rise</Label></>;
  }else if(kind==="kinetic"){
    const v=[2,4,6][choice], mass=[2,4][secondary], k=mass*v*v/2,scale=staged?16:72;
    title="Load the moving trolley";scene="Compare the same trolley at different speeds, then add a load without changing the speed.";
    result=`½ × ${mass} kg × (${v} m/s)² = ${k} J`;meaning="Double the mass at the same speed to double kinetic energy. Double the speed at the same mass and kinetic energy quadruples.";
    controls=<><Choices group="Trolley speed" values={["2 m/s","4 m/s","6 m/s"]} at={choice} select={setChoice}/><Choices group="Total mass" values={["2 kg","4 kg"]} at={secondary} select={setSecondary}/></>;
    graphic=<><path d="M25 112H322" stroke={GREY} strokeWidth="2"/><rect x="47" y="70" width="76" height="29" fill="#d1e8e0" stroke={TEAL} strokeWidth="2" rx="3"/><Label x={85} y={89} anchor="middle" small>{mass} kg</Label>{!!secondary&&<rect x="77" y="52" width="30" height="18" rx="2" fill="#e2bfaa" stroke={CORAL} strokeWidth="2"/>}<circle cx="65" cy="105" r="5" fill={INK}/><circle cx="106" cy="105" r="5" fill={INK}/><Arrow x1={137} y1={84} x2={137+21*v} y2={84} color={BLUE}/><Label x={138} y={65} fill={BLUE}>{v} m/s</Label><rect x="25" y="144" width="286" height="11" fill="#e2e9e5"/><rect x="25" y="144" width={286*k/scale} height="11" fill={TEAL}/><Label x={25} y={139} small>Kinetic energy</Label><Label x={312} y={138} anchor="end">{k} J</Label></>;
  }else if(kind==="transfer"){
    const k=[60,30,0][choice], warmth=60-k;
    title="Where does the cyclist’s energy go?";scene="A cyclist brakes on a level road. Follow a simplified 60 J budget for the bike, brakes and their surroundings.";
    result=`${k} J kinetic + ${warmth} J transferred to internal stores`;
    meaning=choice===0?"The bike is moving; none of this model's starting kinetic energy has been transferred yet.":choice===1?"The brakes rub as the wheels turn. The bike slows and energy transfers to the internal stores of the brakes and surroundings.":"The bike is stopped. Its kinetic store is zero, but the energy has not vanished: it was transferred.";
    controls=<Choices group="Choose the brake stage" values={["Before braking","Slowing down","Stopped"]} at={choice} select={setChoice}/>;
    graphic=<><circle cx="65" cy="94" r="20" fill="none" stroke={INK} strokeWidth="2.5"/><circle cx="133" cy="94" r="20" fill="none" stroke={INK} strokeWidth="2.5"/><path d="M65 94l23-38 17 38H65m40 0 20-38 8 38M78 55h16m29 1h17" fill="none" stroke={TEAL} strokeWidth="2.8" strokeLinecap="round"/>{choice>0&&<><path d="M59 72q-8-7 0-15m7 13q-6-6 0-14" fill="none" stroke={CORAL} strokeWidth="1.6"/><circle cx="65" cy="83" r="5" fill={CORAL}/></>}<Label x={173} y={56}>Motion</Label><Label x={311} y={56} anchor="end">{k} J</Label><rect x="173" y="64" width="140" height="11" fill="#e1e9e6"/><rect x="173" y="64" width={140*k/60} height="11" fill={TEAL}/><Label x={173} y={110}>Warming</Label><Label x={311} y={110} anchor="end">{warmth} J</Label><rect x="173" y="119" width="140" height="11" fill="#e1e9e6"/><rect x="173" y="119" width={140*warmth/60} height="11" fill={CORAL}/><Label x={66} y={144} small>{choice===0?"Moving":choice===1?"Brakes rubbing":"Stopped"}</Label></>;
  }else if(kind==="stability"){
    const angle=[0,20,40][choice], rad=angle*Math.PI/180,x=fixed(166-32*Math.cos(rad)+60*Math.sin(rad)), y=fixed(153-32*Math.sin(rad)-60*Math.cos(rad));
    title="Will the block tip?";scene="Imagine tilting a block around its bottom-right edge, then letting go. G marks its centre of gravity.";
    result=choice===0?"Upright · no tipping":choice===1?"Weight turns it back":"Weight tips it farther";
    meaning=choice===0?"Its weight acts vertically down through G, inside the base. The floor supports it.":choice===1?"The line of weight is still left of the supporting corner: gravity turns the block back towards its flat base.":"The line of weight has passed the supporting corner: gravity now turns the block farther over.";
    controls=<Choices group="Tilt about the corner" values={["Upright","20° tilt","40° tilt"]} at={choice} select={setChoice}/>;
    graphic=<><path d="M28 155H313" stroke={GREY} strokeWidth="2"/><g transform={`rotate(${angle} 166 153)`}><rect x="102" y="33" width="64" height="120" rx="2" fill="#d1e8e0" stroke={TEAL} strokeWidth="2.5"/></g><path d={`M${x} ${y}V158`} stroke={CORAL} strokeWidth="2" strokeDasharray="4 3"/><Arrow x1={x} y1={y} x2={x} y2={y+32} color={CORAL}/><circle cx={x} cy={y} r="4" fill={CORAL}/><Label x={x+8} y={y-6} fill={CORAL}>G</Label><circle cx="166" cy="153" r="4" fill={INK}/><path d="M169 154l37 14h10" fill="none" stroke={INK}/><Label x={221} y={171} small>corner</Label><Label x={22} y={22} small>Side view</Label></>;
  }else if(kind==="sankey"){
    const useful=[60,30,80][choice], waste=100-useful,inputOnly=staged&&stage===0;
    title="Where do the joules go?";scene="A motor takes in 100 J of electrical energy. Change how much reaches the load as useful work.";
    result=inputOnly?"100 J total energy in":`${useful} J ÷ 100 J × 100 = ${useful}% efficient`;
    meaning=inputOnly?"Read the entire input arrow before following the split. The incoming stream is 100 J wide.":`${useful} J raises the load, ${waste} J is dissipated, and the widths add up to the full 100 J input.`;
    controls=<Choices group="Useful output" values={["60 J","30 J","80 J"]} at={choice} select={setChoice}/>;
    graphic=<EnergyMotor useful={useful} inputOnly={inputOnly}/>;
  }else if(kind==="density"){
    const vol=[1,2,3][choice],mass=vol*3;
    title="Build a bigger sample";scene="Each identical cube measures 1 cm³ and has a mass of 3 g. Make a sample using more cubes of the same material.";
    result=`m = 3 g/cm³ × ${vol} cm³ = ${mass} g`;meaning=`Density stays at 3 g/cm³. ${vol===1?"One cube contains 3 g in 1 cm³.":"Adding cubes increases mass and volume together, not the mass per cubic centimetre."}`;
    controls=<Choices group="Sample volume" values={["1 cm³","2 cm³","3 cm³"]} at={choice} select={setChoice}/>;
    graphic=<>{Array.from({length:vol},(_,i)=><g transform={`translate(${65+61*i} 55)`} key={i}><path d="M0 14 15 0h55l-15 14z" fill="#d8ede7" stroke={TEAL} strokeWidth="2"/><path d="M55 14 70 0v48L55 62z" fill="#8abeb3" stroke={TEAL} strokeWidth="2"/><path d="M0 14h55v48H0z" fill="#b4dacf" stroke={TEAL} strokeWidth="2"/><Label x={27} y={45} anchor="middle">3 g</Label></g>)}<Label x={170} y={157} anchor="middle">{vol} cm³ of the same material</Label></>;
  }else if(kind==="expansion"){
    const warm=choice===1,gap=warm?28:24;title="Warm a metal strip";scene="This strip can expand freely. Compare a magnified particle model before and after heating. The change in spacing is exaggerated.";
    result=warm?"Same mass · larger volume · lower density":"Same particles · cooler strip";meaning=warm?"The particles vibrate more and their average spacing increases slightly. The particles themselves do not swell; no metal was added.":"In a solid, particles vibrate about fixed average positions. Compare their spacing, not the dot size, when you heat the strip.";
    controls=<Choices group="Temperature" values={["Cool","Warmed"]} at={choice} select={setChoice}/>;
    graphic=<><rect x={152-gap*4-10} y={86-gap-10} width={gap*8+20} height={gap*2+20} fill={warm?"#fae2d4":"#e3efea"} stroke={warm?CORAL:TEAL} strokeWidth="2" rx="6"/>{Array.from({length:27},(_,i)=><circle key={i} cx={152+(i%9-4)*gap} cy={86+(Math.floor(i/9)-1)*gap} r="3.4" fill={INK}/>)}<Label x={152} y={156} anchor="middle" small>{warm?"Wider average spacing":"Closer average spacing"} · same 27 particles</Label></>;
  }else if(kind==="friction"){
    const side=choice===0?1:-1;title="Which way does friction act?";scene="A block is already sliding across a stationary rough floor. Switch the direction of its motion.";
    result=choice===0?"Slides right · friction left":"Slides left · friction right";meaning="Sliding friction on this block opposes its motion relative to the floor. It acts along the contact surface, not vertically up from it.";
    controls=<Choices group="Block motion" values={["Sliding right","Sliding left"]} at={choice} select={setChoice}/>;
    graphic=<><rect x="140" y="64" width="60" height="43" fill="#c7e1d9" stroke={TEAL} strokeWidth="2"/><path d="M29 112H315" stroke={GREY} strokeWidth="3"/><Arrow x1={170} x2={170+76*side} y1={55} y2={55} color={BLUE}/><Arrow x1={170} x2={170-76*side} y1={104} y2={104} color={CORAL}/><Label x={170+65*side} y={37} anchor="middle" fill={BLUE}>motion</Label><Label x={170-65*side} y={144} anchor="middle" fill={CORAL}>friction</Label></>;
  }else if(kind==="energyGraph"){
    const end=[1,2,3][choice],v=2*end,d=end*end,x=56+64*end,y=138-15*v;
    title="Read the area below the line";scene="A trolley starts from rest and gains 2 m/s each second. Its speed–time graph is a straight line. How far has it travelled?";
    result=`Distance = ½ × ${end} s × ${v} m/s = ${d} m`;meaning="Time is the triangle’s base and speed its height. Their product has units of metres; the area is distance. The slope instead gives acceleration.";
    controls=<Choices group="Read up to" values={["1 second","2 seconds","3 seconds"]} at={choice} select={setChoice}/>;
    graphic=<><Label x={12} y={17} small>Speed (m/s)</Label><path d="M56 30v108h226" stroke={INK} strokeWidth="2" fill="none"/><path d={`M56 138L${x} ${y}V138Z`} fill="#b7dcd2"/><path d="M56 138 248 48" stroke={TEAL} strokeWidth="3"/><path d={`M${x} ${y}V138`} stroke={CORAL} strokeWidth="1.8" strokeDasharray="4 3"/><circle cx={x} cy={y} r="4.5" fill={CORAL}/>{[0,1,2,3].map(i=><g key={i}><Label x={56+64*i} y={156} anchor="middle" small>{i}</Label><Label x={43} y={142-30*i} anchor="end" small>{2*i}</Label></g>)}<Label x={298} y={158} small anchor="middle">Time (s)</Label></>;
  }else if(kind==="braking"){
    const v=[2,4,6][choice],ke=v*v,d=ke/2;
    title="How far before it stops?";scene="A 2 kg trolley brakes under the same 2 N opposing force each time. Start the clock when braking begins; there is no reaction time here.";
    result=`${ke} J ÷ 2 N = ${d} m braking distance`;meaning=`Starting at ${v} m/s gives the trolley ${ke} J of kinetic energy (½mv²). The brake removes 2 J per metre, so doubling starting speed quadruples the distance.`;
    controls=<Choices group="Starting speed" values={["2 m/s","4 m/s","6 m/s"]} at={choice} select={setChoice}/>;
    graphic=<><Label x={23} y={34}>Braking begins</Label><path d="M31 107H316" stroke={GREY} strokeWidth="2"/><rect x="28" y="65" width="31" height="22" fill="#c7e1d9" stroke={TEAL} strokeWidth="2"/><circle cx="36" cy="92" r="4" fill={INK}/><circle cx="51" cy="92" r="4" fill={INK}/><path d={`M43 101h${d*14}`} stroke={CORAL} strokeWidth="4"/><path d={`M${43+d*14} 81v31`} stroke={INK} strokeWidth="2"/>{[0,6,12,18].map(i=><g key={i}><path d={`M${43+i*14} 110v7`} stroke={GREY}/><Label x={43+i*14} y={136} anchor="middle" small>{i} m</Label></g>)}<Label x={Math.min(299,43+d*14)} y={65} anchor="middle" fill={CORAL}>{d} m</Label></>;
  }else if(kind==="radiation"){
    title="Can energy cross the gap?";scene="Two solar collectors receive equal sunlight. Compare how different surfaces absorb incoming radiation.";
    const dark=choice===0;result=dark?"Dull black · better absorber":"Shiny silver · better reflector";meaning="Sunlight can cross a vacuum by radiation; no material particles need to travel from the Sun. A dull black collector absorbs a greater fraction than a shiny one under the same conditions.";
    controls=<Choices group="Collector surface" values={["Dull black","Shiny silver"]} at={choice} select={setChoice}/>;
    graphic=<><circle cx="55" cy="82" r="23" fill="#f5c683" stroke={CORAL} strokeWidth="2"/><Label x={55} y={137} anchor="middle">Sun</Label><path d="M217 50l37 69" stroke={dark?INK:GREY} strokeWidth="9"/>{[66,81,96].map((y,i)=><Arrow key={y} x1={95} y1={y} x2={217+i*8} y2={y} color={CORAL}/>)}{!dark&&<><Arrow x1={229} y1={65} x2={256} y2={31} color={BLUE}/><Arrow x1={238} y1={81} x2={267} y2={48} color={BLUE}/></>}<Label x={236} y={147} anchor="middle">Collector</Label></>;
  }else if(kind==="steadyPower"){
    const v=[1,2,4][choice];title="How much work each second?";scene="A conveyor moves boxes at steady speed. Its motor pulls forward with 20 N against resistance.";
    result=`P = 20 N × ${v} m/s = ${20*v} W`;meaning=`In one second the belt moves ${v} m, so the motor transfers ${20*v} J. Steady speed means balanced forces, not zero motor power.`;
    controls=<Choices group="Belt speed" values={["1 m/s","2 m/s","4 m/s"]} at={choice} select={setChoice}/>;
    graphic=<><rect x="24" y="90" width="293" height="20" rx="10" fill="#d1e8e0" stroke={TEAL} strokeWidth="2"/>{[38,92,146,200,254,303].map(x=><circle key={x} cx={x} cy="100" r="5" fill={GREY}/>)}<rect x="31" y="64" width="32" height="24" rx="2" stroke={GREY} strokeDasharray="3 3" fill="none"/><rect x={31+v*55} y="64" width="32" height="24" fill="#eed1ba" stroke={CORAL} strokeWidth="2"/><Arrow x1={47} y1={132} x2={47+v*55} y2={132} color={BLUE}/><Label x={42} y={156} small>{v} m in 1 second</Label></>;
  }else if(kind==="netWork"){
    const resist=[0,5,10][choice],net=10-resist;title="Separate input work from net work";scene="A motor pulls a trolley to the right with 10 N as it moves 2 m. Choose the resistance opposing its motion.";
    result=`Net work = (10 − ${resist}) N × 2 m = ${net*2} J`;meaning=resist===10?"The motor does 20 J of work, but resistance does −20 J. The net work and change in kinetic energy are zero.":`The motor supplies 20 J; resistance removes ${2*resist} J. The remaining ${2*net} J increases the kinetic energy.`;
    controls=<Choices group="Resistance" values={["None","5 N","10 N"]} at={choice} select={setChoice}/>;
    graphic=<><rect x="137" y="72" width="65" height="36" rx="3" fill="#d1e8e0" stroke={TEAL} strokeWidth="2"/><circle cx="150" cy="113" r="5" fill={INK}/><circle cx="190" cy="113" r="5" fill={INK}/><path d="M29 120H318" stroke={GREY}/><Arrow x1={201} y1={85} x2={283} y2={85} color={TEAL}/><Label x={217} y={68} fill={TEAL}>10 N pull</Label>{resist>0&&<><Arrow x1={137} y1={85} x2={137-8.2*resist} y2={85} color={CORAL}/><Label x={121} y={68} anchor="end" fill={CORAL}>{resist} N</Label></>}<Arrow x1={134} y1={143} x2={211} y2={143} color={BLUE}/><Label x={172} y={166} anchor="middle" small>moves 2 m</Label></>;
  }else if(kind==="weight"){
    const g=[10,1.6,3.7][choice];title="Take the same mass elsewhere";scene="This bag contains 2 kg of sand. Changing the gravitational field changes its weight, not the amount of sand.";
    result=`W = 2 kg × ${g} N/kg = ${num(2*g)} N`;meaning="Length of the downward arrow represents weight. A kilogram measures mass; a newton measures force. Use the g value given in your question.";
    controls=<Choices group="Gravitational field" values={["Earth ≈ 10 N/kg","Moon ≈ 1.6 N/kg","Mars ≈ 3.7 N/kg"]} at={choice} select={setChoice}/>;
    graphic=<WeighingBench world={choice} field={g} reading={2*g}/>;
  }else if(kind==="balance"){
    const right=[2,4,6][choice],r=right*.5;title="Will the beam balance?";scene="Hang a 4 N weight 0.5 m left of a pivot. Change the right-hand weight, also 0.5 m from the pivot. Ignore the beam’s weight.";
    result=`Left: 2 N·m · Right: ${r} N·m`;meaning=right===4?"The moments cancel. The pivot also pushes up with 8 N, balancing the 8 N downward force, so both conditions for equilibrium hold.":`The ${right===2?"left":"right"} moment is larger. The beam tends to turn ${right===2?"anticlockwise":"clockwise"}, even if its pivot supports the downward loads.`;
    controls=<Choices group="Right-hand weight" values={["2 N","4 N","6 N"]} at={choice} select={setChoice}/>;
    graphic=<><path d="M34 91H309" stroke={INK} strokeWidth="7" strokeLinecap="round"/><path d="m171 94-15 24h30z" fill="#c7e1d9" stroke={TEAL} strokeWidth="2"/><Label x={171} y={139} anchor="middle" small>pivot</Label><Label x={68} y={25} anchor="middle">4 N</Label><Label x={274} y={25} anchor="middle">{right} N</Label><Arrow x1={68} y1={80-7*4} x2={68} y2={80} color={CORAL}/><Arrow x1={274} y1={80-7*right} x2={274} y2={80} color={CORAL}/><Label x={116} y={111} anchor="middle" small>0.5 m</Label><Label x={225} y={111} anchor="middle" small>0.5 m</Label></>;
  }else if(kind==="elastic"){
    const length=[96,72,48][choice],ext=96-length;
    title="Compress a spring";scene="Press an ideal spring slowly without permanently deforming it. Compare the same spring at three positions.";
    result=choice===0?"Natural length · no elastic energy":`${choice===1?"Some":"More"} energy stored elastically`;meaning="Doing work on the spring increases its elastic energy store. Release it and that energy can become kinetic energy; energy has not been created.";
    controls=<Choices group="Compression" values={["Natural length","Press halfway","Press further"]} at={choice} select={setChoice}/>;
    const spring=Array.from({length:11},(_,i)=>`${92+i*length/10},${i===0||i===10?91:i%2?69:113}`).join(" ");
    graphic=<><path d="M63 59v65m0-33h29" fill="none" stroke={GREY} strokeWidth="3"/><polyline points={spring} stroke={TEAL} strokeWidth="3" fill="none"/><path d={`M${92+length} 91 h18`} stroke={TEAL} strokeWidth="3"/><rect x={110+length} y="59" width="17" height="65" rx="3" stroke={INK} fill="#d1e8e0" strokeWidth="2"/><path d="M223 55V129" stroke={GREY} strokeDasharray="3 3"/>{ext>0&&<Arrow x1={260} y1={91} x2={136+length} y2={91} color={CORAL}/>}<Label x={64} y={155} small>fixed end</Label><Label x={228} y={155} small>pushing plate</Label></>;
  }else if(kind==="resources"){
    const types=["Coal","Wind","Uranium"], finite=choice!==1;
    title="What replenishes the source?";scene="Compare a fuel reserve with a flow of moving air. Renewable describes how the resource is replaced, not whether it is always available.";
    result=[`Coal · finite chemical fuel`,`Wind · renewable flow`,`Uranium · finite nuclear fuel`][choice];
    meaning=["Burning coal uses chemical energy. Natural coal takes far longer to form than the rate at which we use it.","Sunlight heats Earth unevenly and helps drive winds. Wind can drop today without becoming a non-renewable resource.","Fission releases energy from atomic nuclei, not a chemical reaction. The uranium in a fuel reserve is finite."][choice];
    controls=<Choices group="Choose a resource" values={types} at={choice} select={setChoice}/>;
    graphic=<><Label x={31} y={35}>{finite?"Before use":"Earlier"}</Label><Label x={211} y={35}>{finite?"After use":"Later"}</Label>{finite?[35,214].map((x,i)=><g key={x}><path d={`M${x-5} 54v70h91V54`} stroke={GREY} strokeWidth="2" fill="none"/>{Array.from({length:i===0?9:5},(_,j)=><rect key={j} x={x+(j%3)*25} y={102-Math.floor(j/3)*20} width="20" height="16" rx="3" fill={choice===0?INK:BLUE}/>)}</g>):[31,213].map((x,i)=><g key={x}>{[0,1,2].map(j=><Arrow key={j} x1={x} y1={65+21*j} x2={x+(i===1?42:75)} y2={65+21*j} color={TEAL}/>)}</g>)}<Arrow x1={144} y1={84} x2={186} y2={84} color={GREY}/><Label x={172} y={154} anchor="middle" small>{finite?"Available fuel falls as it is used":"Wind is replenished, but its speed varies"}</Label></>;
  }else if(kind==="generation"){
    title="Follow the energy to a circuit";scene="Compare direct drive, steam power and photovoltaics. Look for what crosses a gap, what turns a shaft, and what goes through a wire.";
    result=["Moving air → rotation → electricity","Fuel → heating → rotation → electricity","Sunlight → electricity","Nuclear → heating → rotation → electricity"][choice];
    meaning=["Wind pushes the blades directly. Their shaft turns the generator. A wind turbine needs no boiler or fuel-burning stage.","Fuel heats water, then steam pushes a turbine. Its shaft runs the generator; the fuel itself does not touch the blades.","Photovoltaic cells transfer energy from sunlight into an electric circuit, with no turbine or moving shaft.","In this nuclear station fission heats water. Steam turns the turbine and generator; the uranium is not burned."][choice];
    controls=<Choices group="Choose the source" values={["Wind","Fuel & steam","Sunlight","Nuclear"]} at={choice} select={setChoice}/>;
    graphic=<TurbineChain source={choice} focus={staged?stage:undefined}/>;
  }else if(kind==="particles"){
    title="What changes inside the gas?";scene="Watch the same eight particles before and after a change. The dots represent particles, not the air between them.";
    result=["Compression → less space between particles","Heating at fixed volume → higher average speed"][choice];meaning=choice===0?"A gas compresses because its particles are far apart. The particles themselves do not shrink; in a solid they are already packed closely.":"In a sealed, rigid container the gas has the same volume and particle count. Faster particles hit the walls harder and more often, increasing pressure.";
    controls=<Choices group="Change one condition" values={["Compress","Heat at fixed volume"]} at={choice} select={setChoice}/>;
    graphic=<GasChambers heated={choice===1}/>;
  }else if(kind==="fall"||kind==="coast"){
    const h=[5,2.5,0][choice],gpe=20*h,ke=100-gpe,v=Math.sqrt(ke),y=139-21*h, coaster=kind==="coast";
    title=coaster?"Let a car roll downhill":"Follow a falling ball";scene=coaster?"A 2 kg cart rolls from rest down a smooth slope starting 5 m above the bottom. Take g = 10 N/kg and ignore rolling losses.":"A 2 kg ball drops from rest at 5 m. Take g = 10 N/kg, ignore air resistance and measure height from the ground.";
    result=`${gpe} J gravitational + ${ke} J kinetic = 100 J`;meaning=choice===0?"At release the speed is zero. All 100 J is in the gravitational store of the object–Earth system.":choice===1?`Halfway down, half the energy is kinetic. Speed is about ${v.toFixed(1)} m/s, not half the final speed, because kinetic energy depends on speed squared.`:coaster?"At the bottom the cart travels at 10 m/s. Its loss of gravitational energy has gone to its kinetic store.":"Just before impact, the gravitational store is zero relative to the ground. The ball travels at 10 m/s; this model stops before the collision.";
    controls=<Choices group={coaster?"Choose a track position":"Freeze the drop"} values={["At release","Halfway",coaster?"At the bottom":"Before impact"]} at={choice} select={setChoice}/>;
    graphic=coaster?<HillsideCart stage={choice} high={gpe} moving={ke} speed={num(Number(v.toFixed(1)))}/>:<><path d="M67 34V140" fill="none" stroke={GREY} strokeDasharray="4 5"/>{[0,2.5,5].map(t=><g key={t}><path d={`M50 ${139-21*t}h12`} stroke={GREY} strokeWidth="2"/><Label x={44} y={143-21*t} anchor="end" small>{t} m</Label></g>)}<path d="M51 149h37" stroke={INK} strokeWidth="2"/><circle cx="68" cy={y} r="9" stroke={CORAL} strokeWidth="2" fill="#f8c2a4"/><Label x={106} y={39}>Gravitational</Label><Label x={315} y={39} anchor="end">{gpe} J</Label><rect x="106" y="48" width="209" height="14" fill="#e1e9e6"/><rect x="106" y="48" width={2.09*gpe} height="14" fill={TEAL}/><Label x={106} y={91}>Kinetic</Label><Label x={315} y={91} anchor="end">{ke} J</Label><rect x="106" y="100" width="209" height="14" fill="#e1e9e6"/><rect x="106" y="100" width={2.09*ke} height="14" fill={CORAL}/><Label x={106} y={149} fill={BLUE}>{v===0?"Released from rest":`Speed: ${num(Number(v.toFixed(1)))} m/s`}</Label></>;
  }else if(kind==="work"){
    const d=[2,4,0][choice],f=[10,-10,0][secondary],w=f*d,x=65+d*48;
    title="Can a push do no work?";scene="Push a trolley against a wall. Then remove the wall and compare the work when the same trolley can move.";
    result=`W = ${f} N × ${d} m = ${w} J`;meaning=d===0?"No displacement means zero work, even with a force.":secondary===2?"The force is perpendicular to the displacement. Its component along the motion is zero, so it does no work.":secondary===1?"A force opposite the displacement does negative work: it removes energy from the trolley.":"Force and displacement point the same way. Doubling the distance doubles this force’s work.";
    controls=<><Choices group="Displacement" values={["2 m","4 m","Stationary"]} at={choice} select={setChoice}/><Choices group="Applied force" values={["Along motion","Opposite","At 90°"]} at={secondary} select={setSecondary}/></>;
    graphic=<>{d===0&&<><rect x="85" y="48" width="10" height="55" fill="#b5c7c2"/><Label x={99} y={38} small>Wall</Label></>}<path d="M26 104H322" stroke={GREY} strokeWidth="2"/>{[65,113,161,209,257].map((at,i)=><g key={at}><path d={`M${at} 105v8`} stroke={GREY} strokeWidth="2"/><Label x={at} y={131} anchor="middle" small>{i} m</Label></g>)}{d!==0&&<rect x="49" y="77" width="32" height="20" rx="4" stroke={GREY} strokeDasharray="3 3" fill="none"/>}<rect x={x-16} y="77" width="32" height="20" rx="4" stroke={TEAL} strokeWidth="2" fill="#c7e1d9"/><circle cx={x-9} cy="100" r="4" fill={INK}/><circle cx={x+9} cy="100" r="4" fill={INK}/><Arrow x1={x} y1={83} x2={x+[48,-48,0][secondary]} y2={secondary===2?36:83} color={CORAL}/><Label x={x+(secondary===2?11:0)} y={secondary===2?47:63} fill={CORAL}>10 N</Label>{d>0&&<><Arrow x1={65} x2={x} y1={153} y2={153} color={BLUE}/><Label x={(65+x)/2} y={172} anchor="middle" small>moves right</Label></>}</>;
  }else if(kind==="period"){
    const n=[5,10,20][choice],t=n*1.6;title="Time the whole set";scene="A pendulum repeats steadily. Count one complete trip from the left extreme to the right and back.";
    result=`T = ${t} s ÷ ${n} = 1.6 s per cycle`;meaning="The stopwatch records the whole set. Divide by the number of complete cycles, not by the number of times the bob passes the middle.";
    controls=<><Choices group="Show a position in one cycle" values={["Start on left","Swing right","Far right","Swing left","Back at start"]} at={secondary} select={setSecondary}/><Choices group="Number of full cycles timed" values={["5 cycles","10 cycles","20 cycles"]} at={choice} select={setChoice}/></>;
    const bx=[111,150,189,150,111][secondary], by=[110,120,110,120,110][secondary], mark=["Start","¼ cycle","½ cycle","¾ cycle","1 full cycle"][secondary];
    graphic=<><path d="M89 32H218" stroke={GREY} strokeWidth="3"/><circle cx="150" cy="32" r="4" fill={INK}/><path d="M150 34l-39 76m39-76 39 76m-39-76v86" stroke={GREY} strokeDasharray="4 3"/><path d="M111 110Q150 130 189 110" fill="none" stroke={GREY}/><path d={`M150 34L${bx} ${by}`} stroke={TEAL} strokeWidth="2.5"/><circle cx={bx} cy={by} r="9" fill={TEAL}/>{(secondary===1||secondary===3)&&<Arrow x1={secondary===1?121:179} x2={secondary===1?179:121} y1={142} y2={142} color={CORAL} width={2}/>}<Label x={150} y={164} anchor="middle" fill={TEAL}>{mark}</Label><Label x={273} y={66} anchor="middle" fill={BLUE}>{t} s</Label><Label x={273} y={86} anchor="middle" small>total time</Label></>;
  }else if(kind==="powerUnits"){
    const unit=choice===0?"1 N × 1 m = 1 J":choice===1?"1 J ÷ 1 s = 1 W":"1 W = 1 kg·m²/s³";
    title="Build one watt from a push";scene="A small constant force moves a crate through one metre. Then count how much work happens each second.";
    result=unit;meaning=["A force of 1 N in the direction of 1 m of displacement does 1 J of work.","If that same 1 J of work takes exactly one second, the average power is one watt.","Substitute N = kg·m/s² into J = N·m, then divide joules by a second to obtain kg·m²/s³."][choice];
    controls=<Choices group="Unwrap the units" values={["Build a joule","Build a watt","Base units"]} at={choice} select={setChoice}/>;
    graphic=<PowerUnitStrip stage={choice}/>;
  }else{
    const t=[2,5,60][choice],p=600/t;title="Climb the same steps at different rates";scene="The same 300 N person climbs 2 m upward every time. The work against gravity stays at 600 J even when the climb takes longer.";
    result=`P = 600 J ÷ ${t} s = ${p} W`;meaning=choice===2?"Convert 1 minute to 60 seconds first: 600 ÷ 60 = 10 joules per second, or 10 W.":"Power measures how quickly the energy is transferred, not how much total work is done.";
    controls=<Choices group="Time for one climb" values={["2 seconds","5 seconds","1 minute"]} at={choice} select={setChoice}/>;
    graphic=<><path d="M25 137h16v-21h17V95h17V74h17V53h25" fill="none" stroke={INK} strokeWidth="2.5" strokeLinejoin="round"/>
      <circle cx="101" cy="26" r="5.5" fill="#efd7ad" stroke={INK} strokeWidth="1.4"/><path d="M101 32v10l-7 11m7-11 7 11m-7-17 10 3m-10-3-7 4" fill="none" stroke={TEAL} strokeWidth="2.5" strokeLinecap="round"/>
      <Arrow x1={130} y1={138} x2={130} y2={54} color={BLUE} width={1.5}/><Label x={101} y={153} small>2 m rise</Label>
      <Label x={160} y={43}>Work</Label><Label x={318} y={43} anchor="end">600 J</Label><rect x="160" y="51" width="158" height="15" fill={TEAL}/>
      <Label x={160} y={96}>Power</Label><Label x={318} y={96} anchor="end">{p} W</Label><rect x="160" y="104" width="158" height="15" fill="#e1e9e6"/><rect x="160" y="104" width={158*p/300} height="15" fill={CORAL}/><Label x={160} y={142} small>{t} s for the same rise</Label></>;
  }

  return <figure className={staged?s.staged:s.lab} data-physics-lab={kind} data-model-step={staged?stage:undefined}>
    {!staged&&<><div className={s.kicker}><span className={s.dot}/>Interactive example</div><h4 className={s.title}>{title}</h4><p className={s.scene}>{scene}</p></>}
    <svg className={s.plot} viewBox="0 0 344 180" role="img" aria-labelledby={`lab-${unique}-title lab-${unique}-desc`}><title id={`lab-${unique}-title`}>{title}</title><desc id={`lab-${unique}-desc`}>{result}. {meaning}</desc>{graphic}</svg>
    {!staged&&controls}
    {!staged&&<figcaption className={s.readout} aria-live="polite" aria-atomic="true"><strong>{result}</strong><span>{meaning}</span></figcaption>}
  </figure>;
}
