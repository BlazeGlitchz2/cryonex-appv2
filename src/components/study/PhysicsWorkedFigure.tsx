import { chapterOpenings } from "@/components/books/physics-reader-data";

const green = "var(--viz-green)", blue = "var(--viz-blue)", red = "var(--course-red)";
const captions: Record<string, string[]> = {
  "phys-ch4-moments": [
    "Measure each gap from the red pivot to the vertical force line.",
    "The bigger force acts on the shorter arm. The turns cancel.",
    "The upward support balances both weights without adding a turn.",
  ],
  "phys-ch5-matter": [
    "Start at the original end. Only the distance below the dashed line counts.",
    "Each additional 2 N gives 2 cm more extension along the straight line.",
    "At 8 N the measured point is 2 cm farther right than the prediction.",
  ],
  "phys-ch6-energy": [
    "The bottom line is zero height. Measure the drop vertically.",
    "The rebound reaches only six tenths of the starting height.",
    "Every part of the initial 9.8 J is accounted for.",
  ],
  "phys-ch7-resources": [
    "Each block represents one hour at 30 kW, or 30 kWh.",
    "Only four of every five units stored are delivered to the island.",
    "A noon reading leaves the total available before sunset unknown.",
  ],
  "phys-ch8-workpower": [
    "The upward force acts through the full 1.5 m rise.",
    "The slope is four times as long as the rise. One quarter of the force is enough.",
    "Each rectangle represents 900 J. Compare the work transferred each second.",
  ],
};

function Beam({step}: {step:number}) {
  return <>
    <path d="M26 70H321V79H26Z" fill="#ba9369" stroke="currentColor"/>
    <path d="M150 79l-12 20h24Z" fill={red}/>
    <path d="M42 21V69M150 21V69M294 21V69" stroke="currentColor" strokeDasharray="3 3"/>
    <path d="M42 26H294M42 26l6-3v6ZM150 26l-6-3v6ZM150 26l6-3v6ZM294 26l-6-3v6Z" stroke="currentColor"/>
    <text x="96" y="17">0.30 m</text><text x="222" y="17">0.40 m</text>
    <path fill={green} d="M39 70h6v44h5l-8 13-8-13h5ZM291 70h6v30h5l-8 13-8-13h5Z"/>
    <text x="42" y="143">12 N</text><text x="294" y="131">9 N</text>
    {step===0 && <text x="150" y="118">pivot</text>}
    {step===1 && <>
      <path d="M123 40Q95 41 95 61M89 54l6 7 6-7M177 40Q205 41 205 61M199 54l6 7 6-7" fill="none" stroke={blue} strokeWidth="2.5"/>
      <text x="95" y="117" fill={blue}>3.6 N m</text><text x="214" y="117" fill={blue}>3.6 N m</text>
    </>}
    {step===2 && <><path d="M147 69V49h-6l9-14 9 14h-6v20Z" fill={blue}/><text x="185" y="56" fill={blue}>21 N</text><text x="150" y="118">support</text></>}
  </>;
}

function Spring({step}: {step:number}) {
  if (!step) return <>
    <path d="M17 14H316" stroke="currentColor" strokeWidth="4"/>
    <path d="M14 68H323" stroke={red} strokeDasharray="4 3"/>
    {[0,2,4,6,10].map((cm,i)=><g key={cm} transform={`translate(${36+i*66},14)`}>
      <path d={"M0 0v4"+"l8 2 -16 4 8 2 ".repeat(6)+"v2"} transform={`scale(1 ${1+cm/10})`} stroke={blue} fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
      <rect x="-11" y={54+5.4*cm} width="22" height="6" fill={green}/>
      <text y={76+5.4*cm}>{cm} cm</text>
    </g>)}
  </>;
  return <>
    <path d="M55 9V116H310" fill="none" stroke="currentColor" strokeWidth="1.6"/>
    <text x="18" y="15">N</text><text x="191" y="149">extension (cm)</text>
    {[0,2,4,6,8,10].map(n=><g key={n}>
      <text x={55+22*n} y="133">{n}</text>
      {n>0 && n<=8 && <><text x="40" y={120-12*n}>{n}</text><path d={`M55 ${116-12*n}H${55+22*n}V116`} stroke="var(--viz-rule)" fill="none" strokeDasharray="3 3"/></>}
    </g>)}
    <path d="M55 116L187 44" stroke={blue} strokeWidth="2.5"/>
    {[0,2,4,6].map(n=><circle key={n} cx={55+22*n} cy={116-12*n} r="4" fill={blue}/>)}
    {step===1 ? <text x="136" y="30" fill={blue}>6 N at 6 cm</text> : <>
      <path d="M187 44L231 20H275" stroke={red} strokeWidth="2" strokeDasharray="4 3" fill="none"/>
      <circle cx="231" cy="20" r="4" stroke={red} fill="var(--color-surface)"/><circle cx="275" cy="20" r="5" fill={green}/>
      <text x="164" y="15" fill={red}>predicted</text><text x="275" y="43" fill={green}>actual</text>
    </>}
  </>;
}

function Bounce({step}: {step:number}) {
  if (step===2) return <>
    <text x="170" y="26">9.8 J before impact</text>
    <rect x="20" y="45" width="180" height="43" fill={green}/><rect x="200" y="45" width="120" height="43" fill="#a64515"/>
    <g fill="white"><text x="110" y="71">5.88 J</text><text x="260" y="71">3.92 J</text></g>
    <text x="110" y="110">rebound</text><text x="260" y="110">heat and sound</text>
  </>;
  return <>
    <path d="M18 132H321M30 32V132M25 32H35" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M30 32H132M90 32V124" stroke={blue} strokeDasharray="4 3" fill="none"/>
    <circle cx="90" cy="22" r="10" fill={blue}/>
    <path d="M87 60h6v34h5l-8 12-8-12h5Z" fill={green}/>
    <text x="55" y="83">2 m</text><text x="135" y="25">9.8 J</text><text x="169" y="148">floor · 0 m</text>
    {step===1 && <>
      <ellipse cx="90" cy="127" rx="14" ry="5" fill={blue}/>
      <path d="M90 126Q148 38 210 62M210 72H292V132" stroke={green} strokeWidth="2" strokeDasharray="4 3" fill="none"/>
      <circle cx="210" cy="62" r="10" fill={green}/><text x="210" y="39">5.88 J</text><text x="259" y="107">1.2 m</text>
    </>}
  </>;
}

function Island({ step }: {step:number}) {
  if (step===2) return <>
    <path d="M40 15V112H315M40 112Q159 -69 275 112" stroke="currentColor" strokeWidth="1.6" fill="none" strokeDasharray="4 3"/>
    <rect x="40" y="85" width="275" height="27" fill={blue} opacity=".18"/>
    <circle cx="158" cy="22" r="7" fill="#e4880b"/><text x="228" y="22">100 kW peak</text>
    <text x="165" y="68">How much surplus?</text><text x="184" y="104">30 kW demand</text>
    <text x="54" y="132">sunrise</text><text x="158" y="132">noon</text><text x="274" y="132">sunset</text>
  </>;
  return <>
    <text x="170" y="29">{step===0 ? "10 hours of darkness" : "375 kWh in"}</text>
    {Array.from({length:10},(_,i)=><rect key={i} x={20+i*30} y="46" width="28" height="46" fill={step===0?blue:i<8?green:"#a64515"}/>)}
    {step===0 ? <text x="170" y="118">10 × 30 kWh = 300 kWh</text> : <>
      <text x="130" y="117">300 kWh out</text><text x="288" y="117">75 lost</text>
    </>}
  </>;
}

function Ramp({step}:{step:number}) {
  if (step===2) return <>
    <text x="170" y="17">Equal work · 900 J each</text>
    <rect x="73" y="28" width="60" height="75" fill={green}/><rect x="73" y="113" width="240" height="18.75" fill={blue}/>
    <text x="38" y="69">Lift</text><text x="38" y="127">Ramp</text>
    <text x="215" y="69">300 W for 3 s</text><text x="193" y="127" fill="white">75 W for 12 s</text>
  </>;
  return <>
    <path d="M22 130H322M255 70H322M255 70V130" stroke="currentColor" fill="none" strokeWidth="2"/>
    <text x="290" y="106">1.5 m</text>
    <g transform={step===0?"translate(165 71)":"translate(113 106.7) rotate(-14.48)"}>
      <rect x="-26" y="-36" width="52" height="28" fill="#ae8257" stroke="currentColor"/>
      <circle cx="-16" cy="-5" r="5" fill="currentColor"/><circle cx="16" cy="-5" r="5" fill="currentColor"/>
      {step===1 && <><path d="M27 -25h54v-5l12 8-12 8v-5H27Z" fill={green}/><text x="58" y="-35">150 N</text></>}
    </g>
    {step===1 ? <><path d="M22.62 130L255 70" stroke={blue} strokeWidth="3"/><text x="180" y="115">6 m ramp</text></> :
      <><path d="M162 130V86h-5l8-12 8 12h-5v44Z" fill={green}/><text x="105" y="103">600 N up</text><path d="M194 70H255" stroke={blue} strokeDasharray="3 3"/></>}
  </>;
}

const drawings = [Beam, Spring, Bounce, Island, Ramp];
export function PhysicsWorkedFigure({id,step}:{id:string;step:number}) {
  const caption=captions[id]?.[step];
  if (!caption) return null;
  const chapter=chapterOpenings[id].number;
  const Drawing=drawings[chapter-4];
  return <figure className="course-worked">
    <svg viewBox="0 0 340 154" role="img" aria-label={caption} fill="currentColor" textAnchor="middle" fontSize="13">
      <Drawing step={step}/>
    </svg>
    <figcaption><b>Example {chapter} · Step {step+1}</b>  {caption}</figcaption>
  </figure>;
}
