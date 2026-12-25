import type { ReactNode } from "react";
import s from "./worksheet.module.css";

const green="#35843a", red="#d13a31", blue="var(--nb-blue)";

function Arrow({x,y,dx=0,dy=35}:{x:number;y:number;dx?:number;dy?:number}) {
  return <g transform={`translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/Math.PI})`}>
    <path d={`M0 -2H${Math.hypot(dx,dy)-9}v-4l10 6-10 6v-4H0Z`} fill={green}/>
  </g>;
}

// Diagram distances use the same common pivot. Labels give the measurements to use.
function Beam({loads,gaps,pivot=0}: {loads:[x:number,label:string,up?:boolean][];gaps:string[];pivot?:number}) {
  const marks = [...new Set([pivot,...loads.map(([x])=>x)])].sort((a,b)=>a-b);
  const X=(x:number)=>38+264*(x-marks[0])/(marks[marks.length-1]-marks[0]);
  return <>
    <rect x="16" y="73" width="308" height="8" fill="#b59370" stroke="currentColor"/>
    <path d={`M${X(pivot)} 81l-10 17h20Z`} fill={red}/>
    {marks.map((x,i)=><g key={x}>
      <path d={`M${X(x)} 22V${loads.some(([mark,,up])=>mark===x && up) ? 27 : 71}`} stroke="currentColor" strokeDasharray="3 3" opacity=".65"/>
      {i>0 && <><path d={`M${X(marks[i-1])} 24H${X(x)}`} stroke="currentColor"/>
        <text x={(X(marks[i-1])+X(x))/2} y="16">{gaps[i-1]}</text></>}
    </g>)}
    {loads.map(([x,force,up])=><g key={x}>
      <Arrow x={X(x)} y={up ? 73:81} dy={up?-30:34}/>
      <text x={X(x)} y={up?37:132}>{force}</text>
    </g>)}
  </>;
}

function Ramp({base,height,force}:{base:string;height:string;force:string}) {
  return <>
    <path d="M11 124H265V31Z" fill={blue} fillOpacity=".07" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M251 124v-14h14" stroke="currentColor" fill="none"/>
    <g transform="translate(123 83) rotate(-20)">
      <rect x="-26" y="-34" width="52" height="34" fill="#cb9652" stroke="currentColor"/>
      <path d="M-22 -30l44 26M22 -30l-44 26" stroke="#745236" strokeWidth="2"/>
      <Arrow x={26} y={-17} dx={68} dy={0}/>
      <text x="58" y="-28">{force}</text>
      <text x="8" y="21">{base}</text>
    </g>
    <text x="302" y="82">{height}</text>
  </>;
}

function Height({from,to,up=false}:{from:string;to:string;up?:boolean}) {
  return <>
    <path d="M70 29H268M70 108H268" stroke="currentColor" strokeDasharray="4 3"/>
    <path d="M53 29v79m-5-79h10m-10 79h10" stroke="currentColor"/>
    <circle cx="142" cy="19" r="10" fill={blue} opacity={up ? .28 : 1}/>
    <circle cx="142" cy="98" r="10" fill={blue} opacity={up ? 1 : .28}/>
    <Arrow x={142} y={up?84:35} dy={up?-49:49}/>
    <text x="221" y="20">{from}</text><text x="221" y="98">{to}</text>
    <text x="205" y="65">{up?"rising":"falling"}</text>
    <text x="109" y="132">vertical distance</text>
  </>;
}

function Split({input,useful,other,share}:{input:string;useful:string;other:string;share:number}) {
  const h=60*share;
  return <>
    <path fill={green} d={`M14 28H230V20L251 ${28+h/2} 230 ${36+h}V${28+h}H14Z`}/>
    <path fill={blue} opacity=".8" d={`M14 ${28+h}H118Q${178-h} ${28+h} ${178-h} 103V108h7l-${37-h/2} 20-${37-h/2} -20h7V88H14Z`}/>
    <text x="62" y="17">{input}</text><text x="293" y={34+h/2}>{useful}</text><text x="242" y="120">{other}</text>
  </>;
}

function Climber() {
  return <>
    <path d="M44 8V123M44 78H302" stroke="currentColor" strokeWidth="2"/>
    <g fill={blue}><circle cx="278" cy="64" r="12"/>
      <path d="M51 78H177L249 70M228 71L247 48 267 43" stroke={blue} strokeWidth="10" strokeLinecap="round" fill="none"/></g>
    <path d="M248 78L208 9" stroke={red} strokeWidth="2"/>
    <path d="M218 78a30 30 0 0 1 15 -26" stroke={red} strokeWidth="1.8" fill="none"/>
    <Arrow x={248} y={78} dx={-24} dy={-41.57}/>
    <Arrow x={197} y={78} dy={34}/>
    <circle cx="44" cy="78" r="5" fill={red}/>
    <text x="81" y="57">feet</text><text x="169" y="22">rope</text>
    <text x="200" y="60">60°</text><text x="239" y="107">weight</text>
    <path d="M44 102H189M44 122H248M248 85V93M248 111V124" stroke="currentColor" fill="none" strokeDasharray="3 3"/>
    <text x="110" y="98">0.90 m</text><text x="145" y="137">1.2 m</text>
  </>;
}

function SpeedPlot() {
  return <>
    <path d="M48 28V111H311" fill="none" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M48 111L281 29V111Z" fill={blue} fillOpacity=".16"/>
    <path d="M48 111L281 29" stroke={blue} strokeWidth="3"/>
    <path d="M48 29H281V111" fill="none" stroke="currentColor" strokeDasharray="4 4"/>
    <text x="74" y="15">speed (m/s)</text><text x="24" y="34">5.9</text><text x="35" y="124">0</text>
    <text x="281" y="127">0.60</text><text x="161" y="128">time (s)</text>
    <text x="208" y="95" fill={blue}>distance</text>
  </>;
}

const figures: Record<string,[ReactNode,string]> = {
  "4-1":[<><rect x="24" y="39" width="292" height="13" fill="#bc8c51"/>{[46,108,232,294].map(x=><Arrow key={x} x={x} y={53} dy={20}/>)}<circle cx="170" cy="45" r="5" fill={red}/><Arrow x={170} y={51} dy={60}/><text x="170" y="29">balance point</text><text x="170" y="131">combined weight</text></>,"The long arrow represents the combined pull on the whole ruler."],
  "4-4":[<Beam loads={[[-1,"P"],[1,"Q"],[2,"R"]]} gaps={["x","y","z"]}/>,"The distance to R includes both gaps to the right of the pivot."],
  "4-5":[<Beam loads={[[-1,"Q"],[0,"P",true],[1,"R"],[2,"S"]]} gaps={["a","a","a"]}/>,"The support pushes up at the red pivot."],
  "4-18":[<Beam loads={[[-2,"P"],[-1,"Q",true],[1,"R"]]} gaps={["d − b","b","a"]}/>,"Read each force from the pivot. The gap to P is d."],
  "4-27":[<Beam loads={[[-20,"?"],[-5,"0.50 N"],[15,"3.5 N"]]} gaps={["15 cm","5 cm","15 cm"]}/>,"The rod and counterweight both pull down on the left."],
  "4-30":[<Beam loads={[[20,"1 N",true],[40,"W"],[60,"1 N",true]]} gaps={["20 cm","20 cm","20 cm"]}/>,"The three arrows are 20, 40 and 60 cm from the left pivot. The last 20 cm of rod is omitted."],
  "5-7":[<Beam loads={[[1.7,"60 N"]]} gaps={["1.7 m"]}/>,"The right side turns down."],
  "5-8":[<Beam loads={[[-.45,"23 kg"],[1.7,"60 N"]]} gaps={["d","1.7 m"]}/>,"Convert the mass on the left to its weight before multiplying."],
  "5-12":[<Climber/>,"Use the feet as pivot. The rope makes a 60° angle with the horizontal."],
  "5-13":[<Beam loads={[[1.8,"1100 N"]]} gaps={["1.8 m"]}/>,"The diver’s weight acts to the right of the support."],
  "5-14":[<Beam loads={[[-1.2,"62 N"],[.4,"W"]]} gaps={["1.2 m","0.40 m"]}/>,"The spring and platform turn the board in opposite directions."],
  "5-15":[<Beam loads={[[-42,"block"],[25,"3.9 N"]]} gaps={["42 cm","25 cm"]}/>,"The given 3.9 N belongs to the cylinder on the right."],
  "5-16":[<Beam loads={[[20,"60 N"]]} gaps={["20 cm"]}/>,"The downward push is at right angles to the handle."],
  "6-19":[<Split input="100 J" useful="20 J light" other="80 J heating" share={.2}/>,"The arrow widths show how the 100 J splits."],
  "6-20":[<Split input="500 MJ" useful="220 MJ" other="other transfers" share={.44}/>,"The top branch is the electricity delivered each second."],
  "6-23":[<Split input="1200 J" useful="75%" other="wasted" share={.75}/>,"The remaining quarter of the arrow turns down."],
  "6-27":[<Split input="800 kW" useful="280 kW" other="other transfers" share={.35}/>,"The straight branch is power reaching the grid."],
  "7-5":[<Split input="100%" useful="motion" other="70% heating" share={.3}/>,"The two branches together make the whole input."],
  "7-6":[<Split input="100%" useful="70%" other="30% heating" share={.7}/>,"The electric car directs the wider branch into motion."],
  "7-12":[<Split input="2000 W" useful="1500 W" other="wasted power" share={.75}/>,"The heater delivers useful heat along the straight branch."],
  "7-14":[<Height from="180 m" to="0 m" up/>,"Measure how far the water rises."],
  "8-21":[<Height from="4.0 m" to="0 m" up/>,"Raise the 2.5 kg parcel against gravity."],
  "8-22":[<Height from="5.0 m" to="0 m"/>,"Follow the stone down to the ground."],
  "8-26":[<Height from="10 m" to="4.0 m"/>,"Both levels are above the water. Subtract to find the drop."],
  "9-1":[<Height from="1.4 m" to="0 m"/>,"The ball falls down to the floor. Its direction reverses after impact."],
  "9-2":[<SpeedPlot/>,"The triangle’s base is time. Its height is speed."],
  "9-5":[<Height from="0.32 m" to="0 m"/>,"Measure the vertical drop between the pendulum’s two positions."],
  "9-6":[<Height from="40 m" to="0 m"/>,"Only the skier’s change in height enters the calculation."],
  "9-7":[<Height from="3.6 m" to="0 m"/>,"Take the top of the post as zero height."],
  "10-9":[<Ramp base="2.6 m" height="2.1 m" force="push"/>,"The weight acts vertically. Use the rise for work against gravity."],
  "10-12":[<Ramp base="length l" height="d" force="friction F"/>,"The object slides down the ramp. Friction points up the surface."],
  "10-19":[<Ramp base="5.0 m" height="2.0 m" force="pull"/>,"The slope length and vertical rise measure different distances."],
  "10-22":[<><path d="M25 102H315" stroke="currentColor"/><rect x="107" y="59" width="85" height="42" fill="#b28658"/><Arrow x={192} y={80} dx={120} dy={0}/><Arrow x={107} y={80} dx={-48} dy={0}/><text x="250" y="62">30 N pull</text><text x="65" y="54">12 N friction</text><text x="187" y="128">10 m to the right</text></>,"Subtract the shorter backward force from the forward force."],
  "11-3":[<Height from="4.5 m" to="0 m" up/>,"The books start at the bottom of the stairs."],
  "11-5":[<Ramp base="8.0 m" height="3.0 m" force="190 N"/>,"The worker pulls along 8 m. The crate rises only 3 m."],
  "11-7":[<Height from="6.0 m" to="0 m" up/>,"The load moves up. Its weight still pulls down."],
  "12-23":[<Height from="6.0 m" to="0 m" up/>,"The pump raises the water in 10 seconds."],
  "12-25":[<Split input="400 W" useful="65%" other="wasted power" share={.65}/>,"Read the useful share across the top."],
  "13-5":[<Height from="18 m" to="0 m" up/>,"The lift raises 640 kg through 18 m in 15 seconds."],
  "13-6":[<Height from="6.0 m" to="0 m" up/>,"Use the stairway’s vertical height."],
};

export function QuestionFigure({sheet,index}:{sheet:number;index:number}) {
  const entry=figures[`${sheet}-${index+1}`];
  if(!entry) return null;
  const [drawing,caption]=entry;
  return <figure className={s.questionFigure}>
    <svg viewBox="0 0 340 143" role="img" aria-label={caption} fill="currentColor" fontSize="13" textAnchor="middle">{drawing}</svg>
    <figcaption>{caption} <small>Sketch, not to scale.</small></figcaption>
  </figure>;
}
