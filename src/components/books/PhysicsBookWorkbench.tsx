"use client";
import Link from "next/link";
import { ArrowUp, ArrowRight } from "lucide-react";
import { InlinePhysicsBench } from "@/app/physics/lab/physics-bench";
import { RevisionDeck, SpringVideo } from "@/app/physics/resources/physics-media";
import s from "./PhysicsBookWorkbench.module.css";

/** Always open in the normal reading view, with the actual media and interactive
 * controls, not navigation cards. Focus mode only hides the chapter outline, not these essential physics resources. */
export function PhysicsBookWorkbench({onRead}:{onRead?:()=>void}){
  return <section className={s.workbench} aria-labelledby="physics-study-workshop">
    <header className={s.heading}>
      <div><p className={s.kicker}>Paper 6 &amp; core concepts</p><h2 id="physics-study-workshop">Physics study workshop</h2><p>Watch the practical, turn through the revision slides, then change a variable in the live diagram.</p></div>
      <div className={s.headingActions}>{onRead&&<button type="button" onClick={onRead}>Read current chapter <ArrowUp size={15} aria-hidden/></button>}<Link href="/physics/worksheets#chapter-4">5 Chapter Worksheets (Ch 4–8) <ArrowRight size={15} aria-hidden/></Link></div>
    </header>
    <div className={s.media}>
      <SpringVideo compact/>
      <RevisionDeck compact initialSlide={11}/>
    </div>
    <p className={s.sourceNote}>Your supplied revision materials: supplementary to the school syllabus, not an official marking guide. <Link href="/physics/resources">Try the Paper 6 recall quiz.</Link></p>
    <section className={s.live} aria-labelledby="physics-live-diagrams">
      <header className={s.liveHead}><div><p className={s.kicker}>Explore a model</p><h3 id="physics-live-diagrams">Live physics diagrams</h3></div><Link href="/physics/lab">Full visual lab <ArrowRight size={15} aria-hidden/></Link></header>
      <InlinePhysicsBench/>
    </section>
  </section>;
}
