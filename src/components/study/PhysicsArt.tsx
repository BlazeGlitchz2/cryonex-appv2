import type { SceneId } from "@/lib/data/g9-british-sem1/physics-scenes";

const ink = "var(--ink)", blue = "var(--viz-blue)", gold = "var(--viz-gold)", green = "var(--viz-green)", faint = "var(--viz-rule)";
const shift = (x:number,y:number) => ({transform: `translate(${x}px,${y}px)`});
const turn = (x:number,y:number,a:number) => ({transformOrigin:`${x}px ${y}px`,transform:`rotate(${a}deg)`});
function Arrow({x,y,toX,toY,color=blue}:{x:number;y:number;toX:number;toY:number;color?:string}) {
  const length = Math.hypot(toX-x,toY-y);
  return <g transform={`translate(${x} ${y}) rotate(${Math.atan2(toY-y, toX-x)*180/Math.PI})`}>
    <path d={`M0 0 H${length-5}`} stroke={color} strokeWidth="3" strokeLinecap="round" />
    <path d={`M${length} 0 l-9 -5 v10 Z`} fill={color} />
  </g>;
}
function Label({x,y,children,color=ink,size=14}:{x:number;y:number;children:React.ReactNode;color?:string;size?:number}) {
  return <text x={x} y={y} textAnchor="middle" fontWeight="700" fontSize={size} fill={color}>{children}</text>;
}
function Guide({x,y,x2,y2,color=faint}:{x:number;y:number;x2:number;y2:number;color?:string}) {
  return <line x1={x} y1={y} x2={x2} y2={y2} stroke={color} strokeWidth="1.7" strokeDasharray="4 4" />;
}
function Door({s}:{s:number}) {
  const d = s<2 ? 60 : 240;
  return <>
    <path d="M10 80H34V53H10M298 80H330V53H298" fill={faint}/>
    <path d="M42 69H292" stroke={ink} strokeWidth="3" strokeDasharray="5 5" opacity=".4"/>
    <path d="M282 69A240 240 0 0 1 271 141" fill="none" stroke={faint} strokeWidth="2"/>
    <g style={turn(42,69,[0,4,0,12][s])}>
      <rect x="42" y="61" width="250" height="16" rx="4" fill={blue}/>
      <path d="M43 65H289" stroke="white" strokeOpacity=".42" strokeWidth="3"/>
      <circle cx="282" cy="69" r="7" fill={gold} stroke={ink} strokeWidth="1.8"/>
      <g style={shift(42+d,0)}>
        <Arrow x={0} y={18} toX={0} toY={59} color={gold}/>
        <Label x={-27} y={34} color={gold}>10 N</Label>
      </g>
    </g>
    <circle cx="42" cy="69" r="9" fill={ink}/><circle cx="42" cy="69" r="3" fill={faint}/>
    <Label x={43} y={100}>Hinge</Label>
    <path d={`M42 131v10m0 -5h${d}m0 -5v10`} stroke={ink} strokeWidth="1.6" fill="none"/>
    <Label x={42+d/2} y={159}>{d===60?"0.2 m":"0.8 m"}</Label>
    {s===1||s===3 ? <Label x={s===1?243:276} y={159} color={blue}>{s===1?"2 N m":"8 N m"}</Label> : null}
  </>;
}
function Lever({scene,s}:{scene:SceneId;s:number}) {
  const ruler = scene==="ruler", solved=scene==="solvedBeam";
  const x = ruler?120:170, left = ruler?70:solved?95:50;
  const right = ruler?170:solved?290:s<2?230:260;
  const leftValue = ruler?"4 N":solved?"24 N":"6 N";
  const rightValue = ruler?"4 N":solved?(s===3?"15 N":"F ?"):"8 N";
  const tilt = ruler?0:solved?[0,-8,-8,0][s]:[-8,-4,0,0][s];
  return <>
    <path d={`M${x} 96l-17 36h34z`} fill={faint}/>
    <g style={turn(x,94,tilt)}>
      <rect x="25" y="88" width="290" height="12" rx="4" fill={ink}/>
      {ruler && Array.from({length:11},(_,i)=><path key={i} d={`M${45+25*i} 88v6`} stroke="var(--viz-bg)" strokeWidth="2"/>)}
      <g style={turn(left,87,-tilt)} opacity={ruler?s>=2?1:0:!solved||s>0?1:0}>
        <Arrow x={left} y={38} toX={left} toY={87}/>
        <Label x={left} y={30} color={blue}>{leftValue}</Label>
      </g>
      <g opacity={s>=(solved?2:1)?1:0} style={shift(right,0)}>
        <g style={turn(0,87,-tilt)}>
          <Arrow x={0} y={38} toX={0} toY={87} color={gold}/>
          <Label x={0} y={30} color={gold}>{rightValue}</Label>
        </g>
      </g>
    </g>
    <circle cx={x} cy="94" r="6" fill="var(--viz-bg)" stroke={ink} strokeWidth="1.5"/>
    <Label x={left} y={135}>{ruler?"10 cm":solved?"0.50 m":"4 m"}</Label>
    <Label x={right} y={135}>{ruler?"50 cm":solved?"0.80 m":s<1?"":s===1?"2 m":"3 m"}</Label>
    {ruler && <Label x={x} y={115} size={12}>30</Label>}
    {!solved&&s===3&&<g><Arrow x={x} y={79} toX={x} toY={38} color={green}/><Label x={x} y={30} color={green}>{ruler?"8 N":"14 N"}</Label></g>}
    <Label x={170} y={163} color={s>=2?green:ink}>{ruler?["Support at 30 cm","50 − 30 = 20 cm","80 N cm = 80 N cm","4 + 4 = 8 N up"][s]:solved?["Pivot at the centre","24 × 0.50 = 12 N m","F × 0.80 = 12 N m","15 × 0.80 = 12 N m"][s]:["6 × 4 = 24 N m","24 N m > 16 N m","24 N m = 24 N m","6 + 8 = 14 N up"][s]}</Label>
  </>;
}

function Angle({s}:{s:number}) {
  return <>
    <path d="M54 140H244" stroke={blue} strokeWidth="14" strokeLinecap="round"/>
    <circle cx="54" cy="140" r="14" fill={ink}/><circle cx="54" cy="140" r="6" fill="var(--viz-bg)"/>
    <Label x={54} y={114}>Bolt</Label><Label x={148} y={167}>30 cm</Label>
    <g opacity={s>=1?1:0}><Guide x={24} y={13} x2={292} y2={168} color={gold}/><Label x={172} y={25} color={gold}>Force line</Label></g>
    <Arrow x={244} y={140} toX={166} toY={95} color={gold}/>
    <Label x={240} y={95} color={gold}>20 N</Label>
    <g opacity={s>=2?1:0}>
      <path d="M54 140L101.5 57.73 l10.4 6 -6 10.4 -10.4 -6" fill="none" stroke={green} strokeWidth="3"/>
      <Label x={48} y={73} color={green}>15 cm</Label><Label x={123} y={99} color={green}>90°</Label>
    </g>
    {s===3&&<Label x={279} y={42} color={blue}>3 N m</Label>}
  </>;
}

function Tip({s}:{s:number}) {
  const a=[0,12,21.8,34][s],rad=a*Math.PI/180;
  const x=200-28*Math.cos(rad)+70*Math.sin(rad), y=133-28*Math.sin(rad)-70*Math.cos(rad);
  return <>
    <g style={turn(200,133,a)}>
      <rect x="82" y="133" width="180" height="7" rx="3" fill={faint}/>
      <path d="M144 131V58Q144 48 161 39V21H183V39Q200 48 200 58V131Z" fill={blue} opacity=".18"/>
      <path d="M144 131V58Q144 48 161 39V21H183V39Q200 48 200 58V131Z" stroke={blue} fill="none" strokeWidth="3"/>
      <path d="M144 133H200" stroke={green} strokeWidth="6"/>
    </g>
    <circle cx={200} cy={133} r={5} fill={ink}/>
    <g style={shift(x,y)}><circle r={6} fill={gold}/><Arrow x={0} y={5} toX={0} toY={103} color={gold}/></g>
    <Label x={66} y={25}>Centre of</Label><Label x={66} y={42}>gravity</Label>
    <Guide x={103} y={37} x2={x-7} y2={y}/>
    <Label x={67} y={156} color={green}>{["Level base","Inside","At the edge","Outside"][s]}</Label>
    <Label x={287} y={100} color={gold}>Weight</Label>
  </>;
}

function Plumb({s}:{s:number}) {
  const a=s<2?0:43;
  return <>
    <g style={turn(170,91,a)}>
      <rect x={108} y={35} width={124} height={112} rx={6} fill={blue} fillOpacity=".13" stroke={blue} strokeWidth="2"/>
      <circle cx={170} cy={41} r={5} fill={ink}/>
      <circle cx={136} cy={54.4} r={5} fill={ink}/>
      <path d="M170 41V146" opacity={s>=1?1:0} stroke={blue} strokeWidth={3}/>
    </g>
    <path d="M170 41V158" stroke={gold} strokeWidth={2} strokeDasharray="4 3"/>
    <circle cx={170} cy={159} r={7} fill={gold}/>
    <Label x={53} y={81}>Hanging</Label><Label x={53} y={99}>string</Label>
    {s===3 && <><circle cx={170} cy={91} r={7} fill={green}/><Label x={275} y={133} color={green}>Centre</Label><Guide x={179} y={94} x2={244} y2={125}/></>}
  </>;
}

function Coil({x,extra,wire=false}:{x:number;extra:number;wire?:boolean}) {
  const y=88+extra;
  return <>
    <rect x={x-30} y={20} width="60" height="7" rx="2" fill={ink}/>
    <g style={{transformOrigin:`${x}px 27px`,transform:`scaleY(${(61+extra)/61})`}}>
      <path d={wire?`M${x} 27V88`:`M${x} 27v4`+"l12 2 -24 4 12 2 ".repeat(6)+"v9"}
        stroke={blue} fill="none" strokeWidth="2.8" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </g>
    <rect x={x-16} y={y} width={32} height={6} rx="2" fill={gold}/>
  </>;
}
function Spring({s,scene}:{s:number;scene:SceneId}) {
  const pair=scene==="stiffness"||scene==="recovery", recovery=scene==="recovery";
  if(pair){
    const left=(recovery?[0,36,0,0]:[0,24,24,12])[s], right=(recovery?[0,36,18,18]:[0,48,48,24])[s];
    return <>
      <Guide x={25} y={88} x2={311} y2={88}/><Coil x={83} extra={left}/><Coil x={244} extra={right} wire={recovery}/>
      <Label x={83} y={15}>{recovery?"Spring":"A"}</Label><Label x={244} y={15}>{recovery?"Wire":"B"}</Label>
      <Label x={165} y={51} size={13} color={blue}>{recovery?["Start","Pull","Release","Check"][s]:["0 N","6 N","6 N","3 N"][s]}</Label>
      <Label x={83} y={161}>{recovery?["Original","Longer","Returns","0 cm left"][s]:["0 cm","3 cm","200 N/m","1.5 cm"][s]}</Label>
      <Label x={244} y={161}>{recovery?["Original","Longer","Still longer","+2.4 cm"][s]:["0 cm","6 cm","100 N/m","3 cm"][s]}</Label>
    </>;
  }
  const solved=scene==="solvedSpring", extra=(solved?[0,5,5,5]:[0,3,3,6])[s], y=88+5*extra;
  return <>
    <Coil x={118} extra={5*extra}/><Guide x={61} y={88} x2={222} y2={88}/>
    <path d="M195 28V128" stroke={ink} strokeWidth={2}/>
    {Array.from({length:21},(_,i)=><path key={i} d={`M195 ${28+i*5}h${i%2?5:9}`} stroke={ink} strokeWidth="1.4"/>)}
    <Label x={227} y={32}>0 cm</Label><Label x={234} y={84}>12 cm</Label>
    <g opacity={extra?1:0}>
      <rect x={177} y={88} width={9} height={5*extra} fill={green} rx={3}/>
      <Label x={237} y={y+5} color={green}>{extra+12} cm</Label>
      <g style={shift(118,y+6)}><Arrow x={0} y={0} toX={0} toY={24} color={gold}/><Label x={-34} y={18} color={gold}>{solved?"20 N":extra===3?"6 N":"Load"}</Label></g>
    </g>
    <Label x={180} y={168} color={blue}>{solved?["Start at 12 cm","17 − 12 = 5 cm","20 N ÷ 5 cm","4 N/cm"][s]:["Original length","New length: 15 cm","Extra: 3 cm","Extra: 6 cm"][s]}</Label>
  </>;
}

function Graph({s}:{s:number}) {
  const points=[[48,134],[132,84],[174,59],[258,34]];
  return <>
    <path d="M48 25V134H310" stroke={ink} strokeWidth={2} fill="none"/>
    <Label x={66} y={16}>Force (N)</Label><Label x={212} y={171}>Extension (cm)</Label>
    {[0,1,2,3,4,5,6].map(v=><Label key={v} x={48+42*v} y={150} size={12}>{v}</Label>)}
    {[2,4,6,8].map(v=><Label key={v} x={31} y={139-12.5*v} size={12}>{v}</Label>)}
    <path d="M48 134L174 59" stroke={blue} strokeWidth="4" fill="none" pathLength="3" strokeDasharray="3" style={{strokeDashoffset:s===0?3:s===1?1:0}}/>
    <g opacity={s===3?1:0}><path d="M174 59Q212 36 258 34" stroke={gold} strokeWidth="4" fill="none"/><Guide x={174} y={59} x2={216} y2={34} color={blue}/></g>
    <Guide x={points[s][0]} y={points[s][1]} x2={points[s][0]} y2={134}/><Guide x={48} y={points[s][1]} x2={points[s][0]} y2={points[s][1]}/>
    <circle cx={points[s][0]} cy={points[s][1]} r={5} fill={gold}/>
  </>;
}
function Falling({s,drag}:{s:number;drag:boolean}) {
  const total=drag?50:98, height=[total,total/2,0,0][s];
  const motion=drag?[0,23,45,0][s]:[0,49,98,98][s];
  const heat=total-height-motion;
  const values=[height,motion,heat];
  return <>
    <Guide x={32} y={30} x2={103} y2={30}/>
    <path d="M32 153H105" stroke={ink} strokeWidth="4" strokeLinecap="round"/>
    <circle cx={69} cy={[30,85,140,140][s]} r={12} fill={gold}/>
    <Label x={70} y={174} size={12}>{drag?["Raised","Falling","Impact","Still"][s]:["5 m","2.5 m","0 m","9.9 m/s"][s]}</Label>
    {values.map((v,i)=><g key={i} transform={`translate(119,${10+i*49})`}>
      <Label x={66} y={16} size={13}>{["Height","Movement","Surroundings"][i]}</Label>
      <Label x={174} y={16}>{v} J</Label>
      <rect x={6} y={23} width={192} height={11} rx={4} fill={faint} opacity=".36"/>
      <rect x={6} y={23} width={192*v/total} height={11} rx={4} fill={[blue,green,gold][i]}/>
    </g>)}
    <Label x={216} y={171} color={blue}>Total: {total} J</Label>
  </>;
}

function Trolley({x,y}:{x:number;y:number}) {
  return <g style={shift(x,y)}>
    <rect x={-29} y={-35} width={58} height={26} fill={blue} rx={6}/>
    <Label x={0} y={-17} color="var(--viz-bg)" size={13}>2 kg</Label>
    {[-18,18].map(cx=><circle key={cx} cx={cx} cy={-6} r={6} fill={ink}/>)}
  </g>;
}
function Speed({s}:{s:number}) {
  const count=[0,3,6,6][s];
  return <>
    <path d="M20 116H186" stroke={ink} strokeWidth={2}/>
    <Trolley x={[52,92,142,142][s]} y={115}/>
    <Label x={98} y={40} color={blue}>{count} m/s</Label>
    <g opacity={s?1:0}><Arrow x={53} y={58} toX={s===1?99:145} toY={58}/></g>
    {Array.from({length:36},(_,i)=>{
      const x=i%6,y=Math.floor(i/6), color=x<3&&y<3?blue:green;
      return <rect key={i} x={212+x*17} y={31+y*17} width={15} height={15} rx="2" fill={color} opacity={x<count&&y<count?1:.12}/>;
    })}
    <path d="M262 27V137 M209 81H317" stroke={gold} strokeWidth={2.5} opacity={s===3?1:0}/>
    <Label x={170} y={163}>{["At rest: 0 J","1 × 3 × 3 = 9 J","1 × 6 × 6 = 36 J","Four groups of 9 J"][s]}</Label>
  </>;
}

function Efficiency({s,power}:{s:number;power:boolean}) {
  if(power) return <>
    <Label x={170} y={28}>Input: 500 W</Label>
    {Array.from({length:10},(_,i)=><rect key={i} x={25+i*29} y={60} width={s?26:29} height="40" rx={s?4:0}
      fill={s>=2&&i<3?green:s===3&&i>=3?gold:blue} style={shift(0,s>=2&&i<3?-12:0)}/>)}
    <Label x={170} y={130} color={green}>{["All input","Each share = 50 W","3 shares = 150 W","150 W useful"][s]}</Label>
    {s===3&&<Label x={170} y={156} color={gold}>350 W elsewhere</Label>}
  </>;
  return <>
    <path d="M14 42H120V122H14Z" fill={blue}/>
    <Label x={66} y={88} color="var(--viz-bg)">200 J</Label>
    <g opacity={s>=1?1:0}>
      <path d="M120 42Q153 42 194 32H290V25L321 42 290 59V52H194Q153 62 120 62Z" fill={green}/>
      <Label x={234} y={21} color={green}>Light: 50 J</Label>
    </g>
    <g opacity={s>=2?1:0}>
      <path d="M120 62Q160 62 197 78H290V70L321 108 290 146V138H197Q160 122 120 122Z" fill={gold}/>
      <Label x={236} y={114} color="var(--viz-bg)">Heat: 150 J</Label>
    </g>
    {s===3&&<Label x={170} y={163}>50 ÷ 200 × 100 = 25%</Label>}
  </>;
}

function Crate({x,y,label}:{x:number;y:number;label:string}) {
  return <g style={shift(x,y)}>
    <rect x="-34" y="-42" width="68" height="42" rx="5" fill={blue}/>
    <path d="M-30 -38L30 -4M-30 -4L30 -38" stroke="var(--viz-bg)" opacity=".18" strokeWidth="4"/>
    <Label x={0} y={-16} size={13} color="var(--viz-bg)">{label}</Label>
  </g>;
}
function Work({s}:{s:number}) {
  const x=s===0?119:265;
  return <>
    <path d="M60 128H316" stroke={ink} strokeWidth={3}/>
    <Guide x={119} y={75} x2={119} y2={137}/>
    <g opacity={s===2?1:0}><rect x="291" y="18" width="22" height="110" fill={faint}/><Label x={300} y={15}>Wall</Label></g>
    <g opacity={s===2?0:1}><Crate x={x} y={s===3?100:126} label={s===3?"Bag":"Crate"}/></g>
    <g style={shift(s===2?328:x,0)} opacity={s===3?0:1}>
      <Arrow x={-100} y={106} toX={-36} toY={106} color={gold}/>
      <Label x={-72} y={90} color={gold}>80 N</Label>
    </g>
    {s===3?<><Arrow x={265} y={56} toX={265} toY={13} color={gold}/><Label x={201} y={25} color={gold}>Support</Label></>:null}
    <g opacity={s===1||s===3?1:0}><Arrow x={120} y={48} toX={260} toY={48} color={green}/><Label x={139} y={39} color={green}>{s===1?"5 m":"Walk"}</Label></g>
    <Label x={170} y={161}>{["At the start","80 N × 5 m = 400 J","80 N × 0 m = 0 J","Travel upwards: 0 m"][s]}</Label>
  </>;
}
function Lift({s,crane}:{s:number;crane:boolean}) {
  const x=crane?144:[193,193,44,193][s], y=crane?[140,99,58,58][s]:[140,58,140,58][s];
  return <>
    <path d="M9 141H312" stroke={ink} strokeWidth="3"/>
    <Guide x={139} y={58} x2={292} y2={58}/>
    {crane?<><path d="M98 8H191" stroke={ink} strokeWidth="6" strokeLinecap="round"/>
      <line x1={144} y1={8} x2={144} y2={y-42} stroke={ink} strokeWidth={2.5}/>
      <Label x={57} y={30} color={blue}>3,920 N</Label></>:
      <><path d="M193 58H247V141" stroke={green} strokeWidth={4} fill="none"/>
        <path d="M44 140L193 58" stroke={green} strokeWidth="4" opacity={s>=2?1:0}/><Label x={59} y={28} color={blue}>49 N</Label></>}
    <Crate x={x} y={y} label={crane?"400 kg":"5 kg"}/>
    <path d="M274 58h12m-6 0v83m-6 0h12" fill="none" stroke={ink} strokeWidth="2"/>
    <Label x={308} y={104}>{crane?12:2} m</Label>
    <Label x={170} y={164}>{crane?["At ground level","6 m → 23,520 J","12 m → 47,040 J","47,040 J ÷ 15 s = 3,136 W"][s]:["Start at the floor","Direct lift: 98 J","Try the ramp","Same gain: 98 J"][s]}</Label>
  </>;
}
function Stairs({s}:{s:number}) {
  return <>
    {[0,1].map(i=>{
      const t=s===0?0:i===1&&s===1 ? .5 : 1;
      return <g key={i} transform={`translate(${i*168},0)`}>
        <Label x={86} y={20} color={i?gold:blue}>{i?"Walker":"Runner"}</Label>
        <path d="M8 139h34v-16h25v-16h25V91h25V75h43" stroke={ink} strokeWidth="3" fill="none"/>
        <g style={shift(26+t*108,137-t*64)}>
          <circle cx="0" cy="-34" r="6" fill={i?gold:blue}/>
          <path d="M0 -27V-13L-8 0M0 -13L9 0M-10 -16L0 -23L10 -18" fill="none" stroke={i?gold:blue} strokeWidth="4" strokeLinecap="round"/>
        </g>
        <Label x={85} y={163}>{s===0?"500 N":s===1?i?"1.5 m in 5 s":"3 m in 5 s":s===2?i?"3 m in 10 s":"Finished":i?"150 W":"300 W"}</Label>
      </g>;
    })}
  </>;
}
type IconName = "Sun"|"Wind"|"Water"|"Turbine"|"Light"|"Panel"|"Battery"|"School"|"Boiler"|"Steam"|"Current"|"Cart"|"Hot cup"|"Air"|"Hand"|"Sunlight"|"Generator";
function Icon({name,x,y,s,dim=false}:{name:IconName;x:number;y:number;s:number;dim?:boolean}) {
  const art = () => {
    switch(name) {
      case "Sun": case "Sunlight": return <g style={turn(0,0,s*25)}><circle r="19" fill={gold}/>{Array.from({length:8},(_,i)=><path key={i} d="M0 -26V-34" transform={`rotate(${i*45})`} stroke={gold} strokeWidth="4" strokeLinecap="round"/>)}</g>;
      case "Turbine":return <><path d="M0 35V-5" stroke={ink} strokeWidth="4"/><g style={turn(0,-5,s*130)}>{[0,120,240].map(a=><path key={a} d="M0 -5L-5 -28L1 -40L5 -24Z" transform={`rotate(${a} 0 -5)`} fill={blue}/>)}</g><circle cy="-5" r={6} fill={ink}/></>;
      case "Light":return <><circle cy="-6" r="22" fill={gold}/><path d="M-10 19H10 M-7 26H7" stroke={ink} strokeWidth="5"/><path d="M-7 -9 L0 5 L7 -9" stroke="var(--viz-bg)" strokeWidth="3" fill="none"/></>;
      case "Panel": return <><path d="M0 23V36M-12 36H12" stroke={ink} strokeWidth="4"/><rect x="-32" y="-23" width="64" height="46" rx="5" fill={blue}/><path d="M-10 -23V23M10 -23V23M-32 -8H32M-32 8H32" stroke="var(--viz-bg)" strokeWidth="2"/></>;
      case "Battery":return <><rect x="-30" y="-19" width="60" height="38" rx="4" fill="none" stroke={ink} strokeWidth={3}/><rect x="30" y="-7" width="5" height="14" fill={ink}/>{[0,1,2].map(i=><rect key={i} x={-25+i*18} y="-14" width="14" height="28" rx="1" fill={green} opacity={i<[0,3,1,0][s]?1:.15}/>)}</>;
      case "School":return <><rect x="-27" y="-14" width="54" height="44" rx="2" fill={ink}/><path d="M-34 -14L0 -36L34 -14Z" fill={blue}/><path d="M-16 -3v12M0 -3v12M16 -3v12" stroke={gold} strokeWidth="8"/></>;
      case "Boiler":case "Hot cup": return <><rect x="-22" y="-7" width="44" height="37" rx="8" fill={gold}/><path d="M-13 -12Q-21 -22 -11 -32M0 -12Q-8 -22 2 -32M13 -12Q5 -22 15 -32" stroke={gold} strokeWidth="3" fill="none"/></>;
      case "Water":return <>{[0,1,2].map(i=><path key={i} d={`M-32 ${i*12-10}q8 -12 16 0t16 0t16 0t16 0`} stroke={blue} strokeWidth={4} fill="none"/>)}</>;
      case "Steam": case "Air": case "Wind": return <g style={shift(s*2,0)}>{[-1,0,1].map(i=><path key={i} d={`M-31 ${i*14}h45q16 0 7 -10`} stroke={blue} strokeWidth="3.5" strokeLinecap="round" fill="none"/>)}</g>;
      case "Cart": return <Trolley x={0} y={20}/>;
      case "Hand": return <path d="M-30 22V-4Q-30 -11 -22 -10L-4 -5V-29Q-4 -37 3 -33L8 -8H21Q33 -8 28 1L20 22Z" fill={gold}/>;
      default: return <><circle r="30" stroke={green} strokeWidth="3" fill="none"/><path d="M2 -24L-14 3H-2L-6 23L15 -3H4L9 -24Z" fill={green}/></>;
    }
  };
  return <g transform={`translate(${x} ${y})`}><g opacity={dim ? .25 : 1}>{art()}</g><Label x={0} y={58} size={13}>{name}</Label></g>
}
function Transfer({scene,s}:{scene:SceneId;s:number}) {
  const house=scene==="school", station=scene==="steam", routes=scene==="transfers";
  const icons:IconName[][]=routes?[["Hand","Cart"],["Battery","Light"],["Hot cup","Air"],["Sun","Panel"]]:
   house?[["Panel","Battery","School"],["Panel","Battery","School"],["Panel","Battery","School"],["Panel","Battery","School"]]:
   station?[["Boiler","Steam","Turbine"],["Steam","Turbine","Generator"],["Water","Turbine","Generator"],["Sun","Panel","Current"]]:
   [["Sun","Wind","Turbine"],["Wind","Turbine","Generator"],["Turbine","Generator","Light"],["Wind","Turbine","Light"]];
  const labels=routes?["Force and movement","Electric current","Heating","Light waves"]:house?["Daytime supply","Store the surplus","Night: battery supplies","Empty: backup needed"]:station?["Heat water","Steam drives blades","Water drives blades","No moving blades"]:["Uneven heating","Blades turn","Current flows","Wind after sunset"];
  return <>
    <Label x={170} y={22} color={blue}>{labels[s]}</Label>
    {icons[s].map((name,i)=><Icon key={name} name={name} x={routes?65+210*i:54+116*i} y={89} s={s}
       dim={house&&(i===0&&s>=2||i===1&&s===0||i===2&&s===3)}/>)}
    {routes?<Arrow x={107} y={89} toX={235} toY={89} color={green}/>:<>
      <g opacity={house&&s>=2 ? .15 : 1}><Arrow x={94} y={89} toX={132} toY={89} color={green}/></g>
      <g opacity={house&&s===3 ? .15 : 1}><Arrow x={209} y={89} toX={248} toY={89} color={green}/></g>
    </>}
    <path d="M44 164H296" stroke={faint} strokeWidth="3" strokeLinecap="round"/>
    {!(house&&s===3) && <circle key={s} className="energy-pulse" cx={house&&s===2?210:routes?112:96} cy={89} r={5} fill={green} style={{"--travel":routes?"116px":"26px"} as React.CSSProperties}/>}
    <circle cx={44+84*s} cy={164} r={6} fill={green}/>
  </>;
}

function Origins({s}:{s:number}) {
  return <>
    <Label x={170} y={21}>{["Solar fusion","Geothermal heat","Tidal gravity","Nuclear fission"][s]}</Label>
    {s===0||s===3?<g>
      {[70,270].map((x,i)=><g key={i}>
        <circle cx={x} cy={89} r={22} fill={blue}/><circle cx={x+9} cy={84} r={8} fill="var(--viz-bg)" opacity=".7"/>
        <Arrow x={s===0?x+(i?-29:29):170+(i?42:-42)} y={89} toX={s===0?170+(i?42:-42):x+(i?-29:29)} toY={89} color={gold}/>
      </g>)}
      <circle cx={170} cy={89} r={35} fill={gold}/>
      <Label x={170} y={154}>{s===0?"Light nuclei join":"A heavy nucleus splits"}</Label>
    </g>:s===1?<g>
      <path d="M46 91H294V156H46Z" fill={gold} opacity=".3"/>
      <path d="M46 91H294" stroke={green} strokeWidth="5"/>
      <path d="M122 43V134H212V43" stroke={blue} strokeWidth="9" fill="none"/>
      <Arrow x={98} y={48} toX={98} toY={119}/><Arrow x={238} y={120} toX={238} toY={45} color={gold}/>
      <Label x={104} y={39}>Cool</Label><Label x={230} y={39}>Hot</Label><Label x={170} y={152}>Heat inside Earth</Label>
    </g>:<g>
      <ellipse cx={111} cy={90} rx={80} ry={43} fill={blue} fillOpacity=".26" stroke={blue} strokeWidth="2"/>
      <circle cx={111} cy={90} r={36} fill={green}/><circle cx={278} cy={90} r={20} fill={ink}/>
      <Arrow x={197} y={90} toX={248} toY={90} color={gold}/>
      <Label x={111} y={158}>Ocean tides</Label><Label x={278} y={158}>Moon</Label>
    </g>}
  </>;
}

function Catalogue({s}:{s:number}) {
  const groups=[["Kinetic","Height"],["Elastic","Chemical"],["Charge","Nuclear"],["Internal"]];
  return <>
    {groups.map((g,i)=><g key={i} opacity={i<=s?1:.2}>
      <rect x={8+i*82} y="113" width={76} height={49} fill={s===i?green:faint} rx="6"/>
      {g.map((v,k)=><Label key={v} x={46+i*82} y={133+k*18} color={s===i?"var(--viz-bg)":ink} size={12}>{v}</Label>)}
    </g>)}
    {s===0?<><path d="M65 94L260 43" stroke={ink} strokeWidth="3"/>
      <g transform="rotate(-15 160 68)"><Trolley x={160} y={68}/></g><Arrow x={196} y={38} toX={244} toY={26}/></>:s===1?
      <><g transform="translate(0,-4)"><Coil x={92} extra={-22}/></g><g transform="translate(246 56)"><rect x="-32" y="-20" width="64" height="40" rx="8" stroke={ink} fill="none" strokeWidth="3"/><Label x={0} y={6}>−    +</Label></g></>:s===2?
      <><circle cx="58" cy="56" r="18" fill={gold}/><circle cx="133" cy="56" r="18" fill={blue}/><Label x={58} y={61} color="var(--viz-bg)">+</Label><Label x={133} y={61} color="var(--viz-bg)">−</Label>
      {[0,1,2,3,4,5].map(i=><circle key={i} cx={242+20*Math.cos(i*1.047)} cy={56+20*Math.sin(i*1.047)} r={13} fill={i%2?gold:blue}/>)}</>:
      <><rect x={110} y={13} width={120} height={82} rx="8" fill="none" stroke={ink} strokeWidth="2"/>{Array.from({length:12},(_,i)=><g key={i}><circle cx={126+(i%4)*27} cy={32+Math.floor(i/4)*21} r={6} fill={gold}/><path d={`M${134+(i%4)*27} ${32+Math.floor(i/4)*21}l7 -6`} stroke={gold} strokeWidth="2"/></g>)}</>}
  </>;
}
export function PhysicsArt({scene,s}:{scene:SceneId;s:number}) {
  switch (scene) {
    case "catalogue": return <g key={s} className="motion-compare"><Catalogue s={s}/></g>;
    case "door": return <Door s={s}/>;
    case "angle": return <Angle s={s}/>;
    case "beam": case "ruler": case "solvedBeam": return <Lever s={s} scene={scene}/>;
    case "tip": return <Tip s={s}/>;
    case "plumb": return <Plumb s={s}/>;
    case "stretch": case "solvedSpring": case "stiffness": case "recovery": return <Spring scene={scene} s={s}/>;
    case "graph": return <Graph s={s}/>;
    case "drop": case "stores": return <Falling s={s} drag={scene==="stores"}/>;
    case "speed": return <Speed s={s}/>;
    case "split": case "fraction": return <Efficiency s={s} power={scene==="fraction"}/>;
    case "work": return <Work s={s}/>;
    case "crane": case "lift": return <Lift s={s} crane={scene==="crane"}/>;
    case "stairs": return <Stairs s={s}/>;
    case "transfers": case "wind": case "steam": case "school": return <Transfer scene={scene} s={s}/>;
    case "origins": return <g key={s} className="motion-compare"><Origins s={s}/></g>;
    default: { const unreachable: never = scene; return unreachable; }
  }
}
