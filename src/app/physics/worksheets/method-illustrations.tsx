/** Original instructional drafts with a consistent 344 × 180 viewbox and in-scene labels. */
import type { ReactNode } from "react";
const ink="#253b44", slate="#6b827e", green="#126661", blue="#315680", orange="#9e4c27", brown="#805831", brass="#d8b486";
const r=(n:number)=>Number(n.toFixed(3));
function Txt({x,y,t,color=ink,size=13,align="start"}:{x:number;y:number;t:ReactNode;color?:string;size?:number;align?:"start"|"middle"|"end"}){
  return <text x={x} y={y} textAnchor={align} fill={color} fontSize={size} fontWeight="720" fontFamily="system-ui,sans-serif">{t}</text>;
}
function Force({from,to,color=orange,weight=2.3}:{from:[number,number];to:[number,number];color?:string;weight?:number}){
  const [x,y]=to, a=Math.atan2(y-from[1],x-from[0]),h=Math.min(8,Math.hypot(y-from[1],x-from[0])*.52),w1=[r(x-h*Math.cos(a-.52)),r(y-h*Math.sin(a-.52))],w2=[r(x-h*Math.cos(a+.52)),r(y-h*Math.sin(a+.52))];
  return <path d={`M${from.join(" ")}L${to.join(" ")}M${w1.join(" ")}L${to.join(" ")}L${w2.join(" ")}`} fill="none" stroke={color} strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round"/>;
}
function Tag({x,y,t,fill="#e2ece5",color=green}:{x:number;y:number;t:string;fill?:string;color?:string}){
  const w=t.length*6.55+15;
  return <><rect x={x-w/2} y={y-14} width={w} height="20" rx="4" fill={fill}/><Txt x={x} y={y} t={t} align="middle" color={color} size={11}/></>;
}
export function DoorPlan({stage,distance}:{stage:number;distance:number}){
  const x=stage===0?107:248, turns=stage!==2;
  return <>
    <path d="M14 28h46v84H14zm257 0h59v84h-59z" fill="#e3e9e3"/>
    <path d="M14 54h46m-46 26h46m211-26h59m-59 26h59M42 29v26m0 27v28m255-81v26m0 27v28" stroke="#bbc9c0" strokeWidth="1.1"/>
    <path d="M14 111h46m211 0h59" stroke="#7f9690" strokeWidth="4"/>
    <path d="M271 111 A211 211 0 0 1 265.6 158.5" fill="none" stroke="#92a6a0" strokeDasharray="5 4" opacity=".6"/>
    {turns&&<><path d="M60 111L265.6 158.5" stroke={green} strokeOpacity=".43" strokeWidth="9" strokeDasharray="4 4"/><Force from={[281,115]} to={[275,142]} color={green} weight={1.8}/><Txt x={268} y={151} color={green} t="Opens" size={12}/></>}
    <path d="M60 104H272v14H60z" fill="#e0b984" stroke={brown} strokeWidth="1.8"/>
    <path d="M67 108h161m-157 5h141" stroke="#a77849" strokeWidth="1" opacity=".65"/>
    <circle cx="60" cy="111" r="6" fill={ink} stroke="#f5f8f4" strokeWidth="1.4"/><circle cx="248" cy="111" r="5" fill="#7c643d" stroke="#ffe2ab" strokeWidth="1.4"/>
    <Txt x={26} y={126} t="Hinge" size={12}/><Txt x={270} y={43} t="Top view" size={11}/>
    {turns?<>
      <path d={`M${x} 56V163`} stroke={orange} strokeWidth="1.1" strokeDasharray="4 4"/>
      <Force from={[x,57]} to={[x,101]}/><Txt x={x+9} y={64} t="5 N" color={orange}/>
      <path d={`M60 147H${x}m-7 0v-7m-35 7h0`} fill="none" stroke={green} strokeWidth="2"/>
      <Txt x={(60+x)/2} y={171} t={distance+" m"} color={green} size={13} align="middle"/>
    </>:<>
      <path d="M61 111H315" stroke={orange} strokeDasharray="4 3"/>
      <Force from={[317,111]} to={[256,111]}/><Txt x={286} y={96} t="5 N" color={orange}/>
      <Tag x={171} y={155} t="Through the hinge: no turn" fill="#fae8d2" color={orange}/>
    </>}
  </>;
}
export function EnergyMotor({useful,inputOnly}:{useful:number;inputOnly?:boolean}){
  const waste=100-useful, k=.55, a=r(useful*k), b=r(waste*k), y=53, mid=y+a, bottom=y+55, x=144;
  return <>
    <path d="M14 53h132v55H14Z" fill="#47666c"/>
    <Txt x={18} y={42} t="100 J input"/>
    <g transform="translate(-24 0)"><path d="M110 119h53l6 5H104z" fill="#728784"/>
    <rect x="112" y="111" width="52" height="10" rx="3" fill="#7e9b94" stroke={ink} strokeWidth="1.1"/>
    <circle cx="138" cy="91" r="15" fill="#bcd0ce" stroke={ink} strokeWidth="1.4"/><path d="M132 90l5-7v6h6l-5 9v-6z" fill={ink}/>
    <Txt x={138} y={145} t="Motor" align="middle" size={12}/></g>
    {inputOnly?<><Txt x={175} y={79} t="Read the whole" size={12}/><Txt x={175} y={96} t="incoming arrow" size={12}/></>:<>
      <path d={`M${x} ${y}H266V${y-4}L286 ${y+a/2}L266 ${mid+4}V${mid}H${x}Z`} fill={green}/>
      <path d={`M${x} ${mid}Q${x+b} ${mid} ${x+b} ${bottom}V143h4l-${b/2+4} 12-${b/2+4}-12h4v-${143-bottom}Z`} fill={orange}/>
      <Txt x={224} y={41} t={useful+" J useful"} color={green} align="middle"/>
      <path d="M292 82V52h31v53m-18-54v35m-11 7 11-7 11 7" fill="none" stroke="#566973" strokeWidth="1.5"/><rect x="294" y="93" width="22" height="15" fill="#ecc895" stroke={brown} strokeWidth="1.3"/>
      <Txt x={306} y={124} t="Load" align="middle" size={12}/>
      <Txt x={x+(b/2)} y={173} t={waste+" J dissipated"} color={orange} align="middle"/>
    </>}
  </>;
}

export function HillsideCart({stage,high,moving,speed}:{stage:number;high:number;moving:number;speed:string}){
  const p=[[50,42],[128,88],[204,134]][stage];
  return <>
    <path d="M42 40H62L194 132h25v19H40z" fill="#d9e6d6"/>
    <path d="M35 40h27l132 92h25" stroke="#315c54" strokeWidth="5" strokeLinecap="round" fill="none"/>
    <path d="M43 40v92m-4-92h8m-8 46h8m-8 46h8" stroke={slate} strokeWidth="1.5" strokeDasharray="3 3"/>
    <Txt x={37} y={44} t="5 m" align="end" size={11}/>
    <Txt x={37} y={91} t="2.5 m" align="end" size={11}/>
    <Txt x={37} y={138} t="0 m" align="end" size={11}/>
    <path d={`M46 ${p[1]-2}H${Math.max(46,p[0]-13)}`} stroke={green} strokeWidth="1.5" strokeDasharray="4 3"/>
    {[0,1,2].filter(i=>i!==stage).map(i=><circle key={i} cx={[50,128,204][i]} cy={[40,86,132][i]} r="5" fill="#f5f8f1" stroke="#8da098" strokeDasharray="2 2"/>)}
    <g transform={`translate(${p[0]} ${p[1]}) rotate(${stage===1?35:0})`}><path d="M-16-6v-12h8l5-8H9l9 9v10z" fill="#e7b47f" stroke={brown} strokeWidth="1.7"/><path d="M-4-18l4-5h8l5 5z" fill="#abcdd0"/><circle cx="-9" cy="-7" r="5" fill={ink} stroke="#eff6f1" strokeWidth="1"/><circle cx="11" cy="-7" r="5" fill={ink} stroke="#eff6f1" strokeWidth="1"/></g>
    <Txt x={228} y={35} t="Gravitational" color={green} size={12}/><Txt x={322} y={53} align="end" t={high+" J"}/>
    <rect x="229" y="60" width="93" height="12" rx="2" fill="#dce7e0"/><rect x="229" y="60" width={.93*high} height="12" rx="2" fill={green}/>
    <Txt x={228} y={94} t="Kinetic" color={orange} size={12}/><Txt x={322} y={111} align="end" t={moving+" J"}/>
    <rect x="229" y="118" width="93" height="12" rx="2" fill="#dce7e0"/><rect x="229" y="118" width={.93*moving} height="12" rx="2" fill={orange}/>
    <Txt x={49} y={166} t={speed+" m/s"} color={blue}/>
    <Txt x={322} y={166} t="Total: 100 J" align="end"/>
  </>;
}

export function TurbineChain({source,focus}:{source:number;focus?:number}){
  const steam=source===1||source===3;
  return <>
    <path d="M15 123H329" stroke="#a5b6af" strokeWidth="1.4"/>
    {source===0?<><path d="M28 72h36m-38 9h34m-31 9h45" stroke={blue} strokeWidth="2.5" strokeLinecap="round"/><path d="M124 79v44m-4 0h12" fill="none" stroke={ink} strokeWidth="2.5"/></>:steam?<g opacity={focus===undefined||focus===0?1:.58}>
      <rect x="22" y="45" width="86" height="73" rx="7" fill="#dfe9e5" stroke="#52746e" strokeWidth="2"/><path d="M23 72q14-5 27 0t26 0t31 0v34H23z" fill="#accbd8"/>
      <path d="M51 104c-6-7-4-13 0-18l5 6 6-11c11 9 12 16 6 23z" fill={source===3?blue:orange}/><path d="M73 96h22m-19-4q-3-4 0-8m8 6q-4-4 0-9" stroke="#687d79" strokeWidth="1.4" fill="none"/><Txt x={66} y={64} t="Water" align="middle" size={12}/>
      <path d="M108 48h34v27h14" stroke="#658d8a" strokeWidth="10" fill="none" strokeLinejoin="round"/><Force from={[108,48]} to={[137,48]} color="#def1ed" weight={1.5}/><Txt x={130} y={33} t="Steam" align="middle" color={blue} size={12}/>
      </g>:<><circle cx="62" cy="65" r="17" fill="#f7ce90" stroke={orange} strokeWidth="1.6"/><Force from={[87,75]} to={[140,92]} color={orange} weight={1.5}/><Force from={[84,88]} to={[136,106]} color={orange} weight={1.5}/></>}
    <g opacity={focus===undefined||focus===1?1:.59}>
    {source===2?<g stroke="#2c6684" strokeWidth="1.7" fill="#78a9c0"><path d="M151 72h60l-9 48h-60z"/><path d="M171 72l-9 48m29-48-9 48m-36-24h60" stroke="#d0ecf0"/></g>:<g transform={`translate(${steam?174:122} 82)`}><circle r="28" fill="#d6e5de" stroke={green} strokeWidth="2"/>{[0,60,120,180,240,300].map(a=><path key={a} transform={`rotate(${a})`} d="M2-2Q0-18 9-23l2 10L6 1z" fill="#77a59b" stroke={green} strokeWidth="1.1"/>)}<circle r="5" fill={ink}/></g>}
    </g>
    <g opacity={focus===undefined||focus===2?1:.59}>
    {source!==2?<><path d={`M${steam?197:151} 82H246`} stroke="#5d827c" strokeWidth="7"/><path d={`M${steam?201:155} 82H247`} stroke="#dce7e3" strokeWidth="1.3" strokeDasharray="4 3"/><rect x="247" y="69" width="47" height="32" rx="4" fill="#b1c6d6" stroke={blue} strokeWidth="2"/><path d="M255 97h29m-28-6v-12m7 12v-12m7 12v-12m7 12v-12m7 12v-12" stroke={blue} strokeWidth="1" opacity=".66"/><path d="M294 84h24v15" fill="none" stroke={orange} strokeWidth="2"/></>:<><path d="M207 94h57v-8h9m-6 10v13h-62" fill="none" stroke={blue} strokeWidth="2"/><circle cx="282" cy="86" r="10" fill="#f2cf7b" stroke={orange} strokeWidth="1.8"/><path d="M280 98h5" stroke={orange} strokeWidth="3"/></>}
    </g>
    <Txt x={source===0?55:65} y={149} t={["Wind","Boiler","Sunlight","Fission"][source]} align="middle" size={12}/>
    <Txt x={source===0?130:173} y={149} t={["Rotor","Steam turbine","Solar panel","Steam turbine"][source]} align="middle" size={12}/>
    <Txt x={275} y={149} t={source===2?"Circuit":"Generator"} align="middle" size={12}/>
    {focus!==undefined&&<Txt x={172} y={172} t={["Heat makes steam","Steam pushes the blades","The shaft turns the generator"][focus]} align="middle" color={green} size={12}/>}
  </>;
}
export function GasChambers({heated}:{heated:boolean}){
  const pos=[[.16,.17,-.6,-.8],[.42,.34,.9,-.42],[.68,.16,.15,.9],[.8,.42,-.88,-.3],[.29,.68,.6,.7],[.58,.74,.87,-.49],[.76,.81,-.76,.63],[.12,.86,-.2,-.98]];
  return <>
    {[0,1].map(i=>{const left=i===0?26:199, outer=117,hot=i===1&&heated,compressed=i===1&&!heated,w=compressed?74:outer;
    return <g key={i}>
      <Txt x={left} y={25} t={i===0?"Before":heated?"Heater on":"Piston in"}/>
      <rect x={left} y="43" width={outer} height="86" rx="4" fill="#eef3ed" stroke="#a0b7af" strokeWidth="1.5"/>
      <path d={`M${left+3} 43h${w-3}v86h-${w-3}q-3 0-3-4v-78q0-4 3-4z`} fill={hot?"#f5decc":"#dbebe2"} stroke={hot?orange:green} strokeWidth="1.7"/>
      <path d={`M${left+w} 42v88m0-44h${outer-w}`} stroke={ink} strokeWidth="3.5"/>
      {pos.map(([px,py,vx,vy],j)=>{const x=r(left+11+(w-22)*px),y=r(54+64*py),len=hot?12:6;
        return <g key={j}><Force from={[x,y]} to={[r(x+vx*len),r(y+vy*len)]} color={hot?orange:"#678981"} weight={hot?1.5:.9}/><circle cx={x} cy={y} r="3.3" fill={ink}/></g>;
      })}
      {hot&&<path d={`M${left+15} 135q6 8 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0`} stroke={orange} strokeWidth="2" fill="none"/>}
      {compressed&&<Force from={[left+111,77]} to={[left+80,77]} color={orange}/>}
      <Txt x={left+58} y={158} t={i===0?"8 particles":compressed?"Same 8 · less room":"Same 8 · faster"} size={12} align="middle"/>
      </g>;
    })}
    <Force from={[150,86]} to={[185,86]} color={blue}/>
  </>;
}
export function WeighingBench({world,field,reading}:{world:number;field:number;reading:number}){
  const names=["Earth","Moon","Mars"], colors=["#c6dec8","#c8d0d1","#e6c7a7"], y=r(94+field*4.4);
  return <>
    <path d="M8 177q62-68 166-39 109-33 163 38z" fill={colors[world]}/>
    {world===1?<path d="M35 160q33-18 58-10m131 0q40-10 73 10" stroke="#89969a" fill="none" strokeWidth="2"/>:<path d="M38 162 72 145l43 15m118 0 38-18 32 20" stroke={world===0?"#92ab8d":"#a7795f"} fill="none" strokeWidth="2"/>}
    <path d="M100 24h45v8h-45z M121 32v14" fill="#82968f" stroke="#43625f" strokeWidth="2"/>
    <path d="M110 65v-11q0-11 11-11t11 11v12" fill="none" stroke={brown} strokeWidth="3"/>
    <path d="M98 61h46l9 34H91z" fill={brass} stroke={brown} strokeWidth="2"/>
    <Txt x={122} y={84} t="2 kg" align="middle"/>
    <Force from={[122,96]} to={[122,y]} color={orange}/>
    <Txt x={136} y={y} t={Number(reading.toFixed(2))+" N"} color={orange}/>
    <Txt x={226} y={39} t={names[world]} size={16}/><Txt x={226} y={62} t={field+" N/kg"} color={blue}/>
    <Txt x={225} y={95} t="Same bag." size={12}/><Txt x={225} y={112} t="Different pull." size={12}/>
  </>;
}
export function PowerUnitStrip({stage}:{stage:number}){
  return <>
    {stage===2?<>
      <Tag x={79} y={50} t="Newton: N" fill="#dfebe4"/><Tag x={260} y={50} t="kg·m/s²" fill="#dfebe4"/>
      <Txt x={172} y={49} t="=" align="middle"/>
      <Tag x={79} y={96} t="Joule: N·m" fill="#ebeadf"/><Tag x={260} y={96} t="kg·m²/s²" fill="#ebeadf"/>
      <Txt x={172} y={95} t="=" align="middle"/><Tag x={79} y={142} t="Watt: J/s" fill="#f6e4d4" color={orange}/><Tag x={260} y={142} t="kg·m²/s³" fill="#f6e4d4" color={orange}/><Txt x={172} y={141} t="=" align="middle"/>
      <Force from={[306,57]} to={[306,77]} color={green} weight={1.5}/><Force from={[306,102]} to={[306,123]} color={orange} weight={1.5}/>
    </>:<>
      <path d="M23 117H321" stroke={slate} strokeWidth="1.6"/>
      <path d="M58 76h47v37H58z" fill="none" stroke="#91a19d" strokeDasharray="3 3" strokeWidth="1.6"/>
      <path d="M138 76h47v37h-47zm0 0 47 37m0-37-47 37" fill={brass} stroke={brown} strokeWidth="1.7"/>
      <Force from={[157,53]} to={[221,53]} color={orange}/><Txt x={154} y={42} t="1 N" color={orange}/>
      <path d="M80 145h81m-81-4v8m81-8v8" stroke={green} strokeWidth="1.7"/><Txt x={121} y={166} t="1 m travelled" align="middle" color={green} size={12}/>
      {stage===1?<><circle cx="264" cy="83" r="27" fill="#e3ede6" stroke={green} strokeWidth="2.4"/><path d="M254 49h20m-10 0v7m0 27V65" fill="none" stroke={green} strokeWidth="2"/><Txt x={264} y={102} t="1 s" align="middle" color={green}/><Txt x={264} y={149} t="1 J in 1 second" align="middle" size={12}/></>:<Txt x={260} y={95} align="middle" t="1 J of work" color={blue}/>}
    </>}
  </>;
}
