"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, Download, ExternalLink, Maximize2, PlayCircle, X } from "lucide-react";
import styles from "./resources.module.css";

const media = "/study-media/physics";
const slides = [
  "Mastery and revision blueprint",
  "Measuring volume and density",
  "Force balance and Newton’s laws",
  "Energy resources and work done",
  "Thermal expansion and specific heat capacity",
  "Wave behaviour and diffraction",
  "Current, voltage and resistance",
  "Ionising radiation and decay",
  "Planning an investigation",
  "Measurement errors",
  "Spring extension and graph analysis",
  "Balancing a ruler and moments",
  "Revision checklist",
] as const;
const slideImage = (page:number) => media+"/slides/slide-"+String(page).padStart(2,"0")+".jpg";

export function SpringVideo({compact=false}:{compact?:boolean}) {
  const title=useId();
  return <section className={styles.lesson} aria-labelledby={title}>
    <div className={styles.label}><PlayCircle size={17} aria-hidden/><span>Video walkthrough · 4 min 16 sec</span></div>
    <h3 id={title}>Hooke’s law and spring extension</h3>
    {!compact&&<p>Turn measured spring lengths into extension, plot a line of best fit and use it to estimate an unknown load.</p>}
    <video className={styles.video} controls playsInline preload="metadata" poster={media+"/spring-video-poster.jpg"} aria-label="Paper 6 Hooke’s law graph walkthrough">
      <source src={media+"/hookes-law-paper-6.mp4"} type="video/mp4"/>
      <track kind="captions" src={media+"/hookes-law-paper-6.en.vtt"} srcLang="en" label="English (auto-transcribed)"/>
      Your browser cannot play this video. <a href={media+"/hookes-law-paper-6.mp4"}>Open the MP4 file.</a>
    </video>
    <div className={styles.actions}>
      <a href={media+"/hookes-law-paper-6.mp4"} download><Download size={15} aria-hidden/> Video</a>
      <a href={media+"/hookes-law-paper-6.en.vtt"} download><Download size={15} aria-hidden/> Captions</a>
    </div>
    {compact?<p>Measure the extension, not the total spring length. Then use the graph’s gradient to describe the relationship.</p>:
      <details className={styles.note}><summary>Three graph rules to remember</summary><ul>
        <li>Extension = measured length − unstretched length. Keep the units consistent.</li>
        <li>Label each axis with the quantity and unit. For extension against force, the gradient is extension per unit force; the spring constant is its reciprocal after converting length to metres.</li>
        <li>Draw the best-fit line or curve supported by the data and follow the question’s instructions for construction lines. The video gives one example; no single method guarantees all marks.</li>
      </ul></details>}
  </section>;
}

export function EnergyVideo({compact=false}:{compact?:boolean}) {
  const title=useId();
  return <section className={styles.lesson} aria-labelledby={title}>
    <div className={styles.label}><PlayCircle size={17} aria-hidden/><span>Chapter 6 Video Explanation · 5 min 00 sec</span></div>
    <h3 id={title}>Chapter 6 — Energy Stores &amp; Transfers</h3>
    {!compact&&<p>Complete visual walkthrough of Chapter 6: the 7 energy stores, 4 transfer pathways, conservation of energy, Sankey diagrams, efficiency, and GPE/KE calculations.</p>}
    <video className={styles.video} controls playsInline preload="metadata" poster={media+"/ch6-energy-video-poster.jpg"} aria-label="Chapter 6 Energy Stores and Transfers video explanation">
      <source src={media+"/ch6-energy-stores-and-transfers.mp4"} type="video/mp4"/>
      Your browser cannot play this video. <a href={media+"/ch6-energy-stores-and-transfers.mp4"}>Open the MP4 file.</a>
    </video>
    <div className={styles.actions}>
      <a href={media+"/ch6-energy-stores-and-transfers.mp4"} download="IGCSE_Physics_Chapter_6_Energy_Stores_and_Transfers.mp4"><Download size={15} aria-hidden/> Download Video (MP4)</a>
    </div>
    {compact?<p>Watch this 5-minute overview before tackling the Chapter 6 worksheet — covers stores vs transfers, Sankey efficiency, and GPE/KE equations.</p>:
      <details className={styles.note}><summary>Key Chapter 6 exam takeaways</summary><ul>
        <li>Never mix up energy stores (kinetic, GPE, chemical, elastic, nuclear, electrostatic, internal/thermal) with transfer pathways (mechanical, electrical, heating, waves/radiation).</li>
        <li>Total energy before = total energy after: E_in = E_useful + E_wasted, and Efficiency = (useful out ÷ total in) × 100%.</li>
        <li>For calculations, square v ONLY in E_k = ½mv², and use vertical height change Δh in ΔE_p = mgΔh.</li>
      </ul></details>}
  </section>;
}

export function EnergyResourcesVideo({compact=false}:{compact?:boolean}) {
  const title=useId();
  return <section className={styles.lesson} aria-labelledby={title}>
    <div className={styles.label}><PlayCircle size={17} aria-hidden/><span>Chapter 7 Video Explanation · 5 min 37 sec</span></div>
    <h3 id={title}>Chapter 7 — Energy Resources (The Energy Equation)</h3>
    {!compact&&<p>Visual walkthrough of Chapter 7: renewable vs non-renewable resources, how power stations generate electricity, the 3 non-solar resources (GeT Nuclear), and nuclear fission vs fusion.</p>}
    <video className={styles.video} controls playsInline preload="metadata" poster={media+"/ch7-energy-resources-poster.jpg"} aria-label="Chapter 7 Energy Resources video explanation">
      <source src={media+"/ch7-energy-resources.mp4"} type="video/mp4"/>
      Your browser cannot play this video. <a href={media+"/ch7-energy-resources.mp4"}>Open the MP4 file.</a>
    </video>
    <div className={styles.actions}>
      <a href={media+"/ch7-energy-resources.mp4"} download="IGCSE_Physics_Chapter_7_Energy_Resources.mp4"><Download size={15} aria-hidden/> Download Video (MP4)</a>
    </div>
    {compact?<p>Watch this 5½-minute Chapter 7 video before answering the Energy Resources worksheet — covers renewability, solar origins, reliability, and nuclear fusion vs fission.</p>:
      <details className={styles.note}><summary>Key Chapter 7 exam takeaways</summary><ul>
        <li><strong>3 Non-Solar Resources (GeT Nuclear):</strong> Geothermal, Tidal, Nuclear — every other resource traces back to radiation from the Sun.</li>
        <li><strong>Solar backup 2-mark rule:</strong> Solar output is intermittent (falls on cloudy days / zero at night), so backup power stations or battery storage are needed for continuous supply.</li>
        <li><strong>Fission vs Fusion:</strong> Power stations split heavy uranium nuclei (fission); the Sun joins light hydrogen nuclei (fusion).</li>
      </ul></details>}
  </section>;
}

/** Raster pages from the supplied PDF make slide navigation portable across Safari and Chrome.
 * The exact original PDF remains available to open or download. */
export function RevisionDeck({initialSlide=1,compact=false}:{initialSlide?:number;compact?:boolean}){
  const [page,setPage]=useState(Math.min(slides.length,Math.max(1,initialSlide)));
  const [enlarged,setEnlarged]=useState(false);
  const dialog=useRef<HTMLDialogElement>(null);
  const title=useId(), label=useId();
  const caption=slides[page-1];
  function showPage(next:number){setPage(Math.min(slides.length,Math.max(1,next)));}
  return <section className={styles.deck} aria-labelledby={title}>
    <div className={styles.label}><BookOpen size={17} aria-hidden/><span>Revision presentation · 13 slides</span></div>
    <h3 id={title}>Physics Mastery &amp; Revision Blueprint</h3>
    <figure className={styles.slideFigure}>
      <img className={styles.cover} src={slideImage(page)} alt={`Slide ${page}: ${caption}`} width={1600} height={900} loading="eager"/>
      <figcaption aria-live="polite">{page}/{slides.length} · {caption}</figcaption>
    </figure>
    <div className={styles.slideNav} aria-label="Presentation controls">
      <button type="button" aria-label="Previous slide" disabled={page===1} onClick={()=>showPage(page-1)}><ChevronLeft size={19} aria-hidden/></button>
      <label className={styles.slidePicker}><span className={styles.srOnly}>Choose a slide</span><select value={page} onChange={e=>showPage(Number(e.currentTarget.value))}>{slides.map((title,i)=><option key={i} value={i+1}>{i+1}. {title}</option>)}</select></label>
      <button type="button" aria-label="Next slide" disabled={page===slides.length} onClick={()=>showPage(page+1)}><ChevronRight size={19} aria-hidden/></button>
      <button type="button" aria-label="Enlarge current slide" onClick={()=>{setEnlarged(true);dialog.current?.showModal()}}><Maximize2 size={17} aria-hidden/></button>
    </div>
    <dialog className={styles.slideDialog} ref={dialog} aria-labelledby={label} onClose={()=>setEnlarged(false)}>
      <div className={styles.slideDialogHead}><strong id={label}>{page}/{slides.length} · {caption}</strong><button type="button" onClick={()=>dialog.current?.close()} aria-label="Close enlarged slide"><X size={21} aria-hidden/></button></div>
      <div className={styles.enlargedSlide} tabIndex={0} aria-label="Enlarged page; scroll to read the full slide">
        {enlarged&&<img src={slideImage(page)} width={1600} height={900} alt={`Slide ${page}: ${caption}`}/>}
      </div>
      <p>Scroll horizontally on a small screen to read the slide at a larger size.</p>
    </dialog>
    <div className={styles.actions}>
      <a href={media+"/physics-mastery-blueprint.pdf"} target="_blank" rel="noopener noreferrer">Open full PDF <ExternalLink size={14} aria-hidden/></a>
      <a href={media+"/physics-mastery-blueprint.pdf"} download><Download size={15} aria-hidden/> Download</a>
    </div>
    {!compact&&<><p className={styles.caution}>Your supplied revision materials are supplementary, not an official Cambridge mark scheme or a guarantee of exam marks. Check your specific school exam scope before revising the whole deck.</p>
      <Link className={styles.labLink} href="/physics/lab">Try the interactive physics diagrams <ArrowRight size={18} aria-hidden/></Link></>}
  </section>;
}
