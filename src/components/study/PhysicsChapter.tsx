import { useState } from "react";
import { PhysicsMotion } from "./PhysicsMotion";
import { ArrowRight } from "lucide-react";
import { chapterTopics } from "@/lib/data/g9-british-sem1/physics-chapter-topics";
import { PhysicsArt } from "./PhysicsArt";

export function PhysicsChapter({ id, onExplore }: { id: string; onExplore: (part: number) => void }) {
  const topics = chapterTopics[id];
  const [playing, setPlaying] = useState<string | null>(null);
  if (!topics) return null;
  return <section className="course-chapter" aria-label="Illustrated chapter">
    {topics.map(({ section, title, text, equation, figures }) => (
      <section key={section} className="course-topic">
        <h3>{section}  {title}</h3>
        <p>{text}</p>
        {equation && <div className="course-equation"><strong>Key equation</strong><p>{equation}</p></div>}
        <div className="course-figures">
          {figures.map(([scene, frame, caption, part], i) => (
            <figure key={scene+frame}>
              {playing === scene+frame ? <PhysicsMotion scene={scene}/> :
                <svg viewBox="0 0 340 176" role="img" aria-label={caption}><PhysicsArt scene={scene} s={frame}/></svg>}
              <figcaption><b>Figure {section}{String.fromCharCode(97+i)}</b>  {caption}</figcaption>
              <div className="course-links">
                <button type="button" aria-expanded={playing===scene+frame} onClick={()=>setPlaying(playing===scene+frame ? null : scene+frame)}>
                  {playing===scene+frame ? "Still picture" : "Show stages"}
                </button>
                <button type="button" onClick={()=>onExplore(part)} aria-label={`Try it · Figure ${section}${String.fromCharCode(97+i)}`}>
                  Try it <ArrowRight size={15} aria-hidden/>
                </button>
              </div>
            </figure>
          ))}
        </div>
      </section>
    ))}
    {id==="phys-ch5-matter" && <details className="course-extra">
      <summary>5.4–5.5  Pressure · Extra reading outside this term’s study list</summary>
      <Pressure/>
    </details>}
  </section>;
}

function Pressure() {
  const [depth,setDepth]=useState(2);
  const [area,setArea]=useState(2);
  return <>
    <section className="course-topic">
      <h3>5.4  Pressure in a liquid</h3>
      <p>Pressure tells you how much force acts on each unit of area. Still water pushes in every direction. The deeper you go, the more water there is above you. This is why the bottom of a dam needs to be thicker.</p>
      <figure className="course-still">
        <svg viewBox="0 0 340 166" role="img" aria-label={`A depth gauge ${depth} metres below the water surface`} fill="currentColor" fontSize="13">
          <path d="M50 15V153H236V15" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M51 24H235V152H51Z" fill="var(--viz-blue)" opacity=".16"/>
          <path d="M51 24H235" stroke="var(--viz-blue)" strokeWidth="2"/>
          <text x="58" y="17">water surface</text>
          {[1,2,3,4].map(h=><g key={h}>
            <path d={`M52 ${24+26*h}h30`} stroke="currentColor"/>
            <text x="88" y={28+26*h}>{h} m</text>
          </g>)}
          <g transform={`translate(174 ${24+26*depth})`}>
            <circle r="9" fill="var(--viz-blue)"/>
            <path d="M-30 0H-12l-5 -4m5 4-5 4M30 0H12l5 -4m-5 4 5 4M0 22V12l4 5m-4-5-4 5M0 -22V-12l4-5m-4 5-4-5" stroke="var(--viz-green)" strokeWidth="2" fill="none"/>
            <text x="75" y="4">{depth*9800} Pa</text>
          </g>
        </svg>
        <figcaption><b>Figure 5.4</b> Move the gauge. The reading shows the extra pressure from water alone.</figcaption>
      </figure>
      <label>Depth · {depth} m<input type="range" min="1" max="4" value={depth} onChange={e=>setDepth(Number(e.target.value))}/></label>
      <div className="course-equation"><strong>Key equation</strong><p>Pressure increase = density × g × depth</p></div>
      <p>One cubic metre of water has a mass of 1000 kg. Multiply by 9.8 N/kg and the depth in metres. At {depth} m the increase is 1000 × 9.8 × {depth} = {depth*9800} Pa. To find total pressure, add the air pressure at the surface.</p>
    </section>
    <section className="course-topic">
      <h3>5.5  Calculating pressure</h3>
      <p>A force spread over a wide area presses less on each square metre. One pascal (Pa) means one newton per square metre.</p>
      <figure className="course-still">
        <svg viewBox="0 0 340 120" role="img" aria-label={`A 600 newton load spread over ${area} square metres`} textAnchor="middle" fill="currentColor" fontSize="13">
          <text x="170" y="15">600 N</text>
          <path d="M167 21h6v22h5l-8 12-8-12h5Z" fill="var(--viz-green)"/>
          {Array.from({length:area},(_,i)=><g key={i} transform={`translate(${170+(i-(area-1)/2)*72} 60)`}>
            <rect x="-35" width="70" height="36" fill="var(--viz-gold)" opacity=".23" stroke="currentColor"/>
            <text y="23">{600/area} N</text><text y="52">1 m²</text>
          </g>)}
        </svg>
        <figcaption><b>Figure 5.5</b> The downward force stays fixed as the contact area changes.</figcaption>
      </figure>
      <label>Contact area · {area} m²<input type="range" min="1" max="4" value={area} onChange={e=>setArea(Number(e.target.value))}/></label>
      <div className="course-equation"><strong>Key equation</strong><p>Pressure = perpendicular force ÷ contact area</p></div>
      <p>Divide 600 N equally across {area} m². The pressure is 600 ÷ {area} = {600/area} Pa. Double the area to halve the pressure.</p>
    </section>
  </>;
}
