import type { ReactNode } from "react";

export type BiologySceneId = "bio-ch4-molecules" | "bio-ch5-enzymes" | "bio-ch6-plant" | "bio-ch7-human";
const ink="#183747", teal="#126758", sand="#935613", plum="#793959", blue="#216786";
function Line({d, color=ink, width=2.5, dash=false}:{d:string;color?:string;width?:number;dash?:boolean}) {
  return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash?"4 5":undefined} strokeLinejoin="round" strokeLinecap="round"/>;
}
function Label({x,y,children, color=ink, anchor="middle"}:{x:number;y:number;children:ReactNode;color?:string;anchor?:"start"|"middle"|"end"}) {
  return <text x={x} y={y} textAnchor={anchor} fill={color} fontSize="15" fontWeight="650">{children}</text>;
}
function DNA({n}:{n:number}) {
  const bases=["A","C","T","G"], partners=["T","G","A","C"];
  const reveals=[0,1,4,4][n];
  return <>
    <Label x={68} y={23}>Strand 1</Label><Label x={215} y={23}>Strand 2</Label>
    <Line d="M55 40V161 M237 40V161" width={5}/>
    {bases.map((b,i)=>{
      const y=48+i*34; const highlight=n===3 && (i===1||i===3);
      return <g key={b}>
        {highlight&&<rect x="37" y={y-15} width="218" height="30" rx="9" fill="#ffefc5" stroke={sand} strokeDasharray="4 3"/>}
        <rect x="61" y={y-12} width="36" height="24" rx="6" fill={teal}/>
        <Label x={79} y={y+5} color="white">{b}</Label>
        {i<reveals ? <><Line d={`M101 ${y}H190`} color={plum} dash/>
          <rect x="195" y={y-12} width="36" height="24" rx="6" fill={plum}/>
          <Label x={213} y={y+5} color="white">{partners[i]}</Label></> :
          <><rect x="195" y={y-12} width="36" height="24" rx="6" stroke={plum} strokeDasharray="3 3" fill="white"/>
          <Label x={213} y={y+5} color={plum}>?</Label></>}
      </g>;
    })}
  </>;
}
function Enzyme({n}:{n:number}) {
  const hot=n===3; const y=n===1?94:47;
  return <>
    <Label x={144} y={24}>{["One substrate","Substrate fits","Two products","Same substrate"][n]}</Label>
    {n===2 ? <>
      <path d="M72 52h29v29H88L72 66Z" fill="#dfaa56" stroke={sand} strokeWidth="2"/>
      <path d="M187 52h29v14l-16 15h-13Z" fill="#dfaa56" stroke={sand} strokeWidth="2"/>
      <Line d="m111 86-12-12m0 7v-7h7m74 12 12-12m-7 0h7v7" color={sand}/>
    </> : <g transform={`translate(0 ${y})`}>
      <path d="M115 0h58v13l-16 16h-26l-16-16Z" fill="#edba72" stroke={sand} strokeWidth="2.3"/>
      <Line d="M144 3v22" color={sand} dash/>
    </g>}
    <path d={hot?"M46 107Q56 74 88 91Q120 110 129 99Q137 88 148 94Q158 99 175 90Q209 71 233 111Q253 157 212 160H77Q36 160 46 107Z":"M46 107Q55 78 82 90L114 94v13l17 18h26l17-18V94l25-4Q224 83 237 111Q253 157 212 160H77Q36 160 46 107Z"} fill={hot?"#e9cfdc":"#b5dfce"} stroke={hot?plum:teal} strokeWidth="3"/>
    {n===0&&<Line d="M144 80v20m-5-6 5 6 5-6" color={sand}/>}
    {hot&&<><Line d="m139 80 10 10m0-10-10 10" color={plum}/><Label x={145} y={146} color={plum}>Changed groove</Label></>}
    {n!==3&&<Label x={145} y={149} color={teal}>Enzyme</Label>}
  </>;
}
function Leaf({n}:{n:number}) {
  return <>
    <rect x="28" y="64" width="230" height="19" rx="7" fill="#edf6dd" stroke={teal}/>
    {Array.from({length:12},(_,i)=><rect key={i} x={31+19*i} y="84" width="17" height="27" rx="6" fill="#a3cfa7" stroke={teal}/>)}
    <rect x="29" y="113" width="229" height="32" fill="#edf5e6" stroke={teal}/>
    {[[42,121],[68,135],[99,120],[125,134],[159,120],[188,135],[215,118],[242,135]].map(([x,y])=><ellipse key={x} cx={x} cy={y} rx="10" ry="5" fill="#a3cfa7" stroke={teal}/>)}
    <Line d="M29 146h101m26 0h101" color={teal} width={5}/>
    <ellipse cx="109" cy="127" rx="11" ry="6" fill="#a8d7eb" stroke={blue} strokeWidth="2"/>
    {n===0&&<>
      <Label x={146} y={24} color={sand}>Light energy</Label>
      {[92,145,198].map(x=><g key={x}><Line d={`M${x} 35v56m-5-7 5 7 5-7`} color={sand} width={3}/></g>)}
    </>}
    {n===1&&<><Label x={144} y={173} color={plum}>CO₂ enters a pore</Label>
      <Line d="M143 156v-28q0-11 15-14l18-7m-9-1 9 1-4 8" color={plum} width={3}/>
      <circle cx="142" cy="140" r="3" fill={plum}/></>}
    {n===2&&<><Label x={142} y={25} color={blue}>Water from the roots</Label>
      <Line d="M18 127H99" color={blue} dash/><Line d="M108 125q6-13 18-19l8-5m-8 0 8 0-3 8" color={blue} width={3}/>
      <Label x={96} y={171} color={blue}>Xylem = water tube</Label></>}
    {n===3&&<><Label x={144} y={24} color={teal}>Glucose is made here</Label>
      <Line d="M168 32l-28 49m1-8-1 8 8-3" color={teal} width={3}/>
      <rect x="123" y="83" width="19" height="28" rx="5" fill="#507e4c" stroke={ink}/>
      <Line d="M135 111q11 8 9 23v22m-5-6 5 6 5-6" color={plum}/><Label x={146} y={173} color={plum}>O₂ can leave</Label></>}
    {(n===0||n===2)&&<Label x={214} y={136} color={teal}>Leaf</Label>}
  </>;
}
function Gut({n}:{n:number}) {
  return <>
    <path d="M17 156h70V91c0-83 110-83 110 0v65h73" stroke={sand} strokeWidth="7" strokeLinejoin="round" fill="#f8e6cb"/>
    <path d="M102 156V95c0-55 79-57 79 0v61" stroke={plum} strokeWidth="7" fill="none"/>
    <Line d="M143 156V84" color={teal} width={10}/>
    {n===0&&<><Label x={38} y={47}>Gut</Label><Label x={143} y={19}>Villus</Label>
      <Line d="M153 23l-6 10" color={sand} />
      {[48,66,38].map((x,i)=><circle key={x} cx={x} cy={74+i*17} r="6" stroke={plum} fill="#d8a6bb"/>)}
      <Label x={143} y={177}>Absorbed? Not yet.</Label></>}
    {n===1&&<><Label x={67} y={23} color={plum}>Glucose</Label>
      <circle cx="70" cy="97" r="5" fill={plum}/><Line d="M43 105h57m-6-5 6 5-6 5" color={plum} width={3}/>
      <Line d="M102 110v27m-4-6 4 6 4-6" color={plum}/><Label x={143} y={177} color={plum}>Into a blood capillary</Label></>}
    {n===2&&<><Label x={221} y={24} color={teal}>Fat route</Label>
      <Line d="M249 100h-50m7-5-7 5 7 5" color={teal} width={3}/>
      <rect x="189" y="92" width="15" height="17" rx="5" fill="#f4bc63" stroke={sand}/>
      <Line d="M187 110l-41 15m4-6-4 6 8 1M143 129v20m-4-5 4 5 4-5" color={teal} width={2.5}/>
      <Label x={143} y={177} color={teal}>Into the lacteal</Label></>}
    {n===3&&<><Label x={145} y={19}>A short crossing</Label>
      <path d="M86 95v46" fill="none" stroke={sand} strokeWidth="8"/>
      {[95,104,113,122,131,140].map(y=><Line key={y} d={`M82 ${y}h8`} color="white" width={1}/>)}
      <Line d="M41 117h56m-6-5 6 5-6 5" color={plum} width={3}/>
      <Label x={143} y={177}>Lining: one cell thick</Label></>}
  </>;
}
export function BiologyProcessScene({id,step,label}:{id:BiologySceneId;step:number;label:string}) {
  return <svg viewBox="0 0 288 184" role="img" aria-label={label} className="mx-auto block h-auto w-full max-w-[480px] rounded-xl" fontFamily="system-ui,sans-serif">
    <rect width="288" height="184" rx="13" fill="#f3f8f4"/>
    {id==="bio-ch4-molecules"?<DNA n={step}/>:id==="bio-ch5-enzymes"?<Enzyme n={step}/>:id==="bio-ch6-plant"?<Leaf n={step}/>:<Gut n={step}/>}
  </svg>;
}
