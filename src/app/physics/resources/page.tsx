import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Download, ExternalLink, PlayCircle } from "lucide-react";
import { SpringRecall } from "./spring-recall";
import styles from "./resources.module.css";

export const metadata: Metadata = {
  title: "Physics video and revision deck · Cryonex Study",
  description: "Watch the spring extension graph walkthrough, revisit the physics revision slides and test your understanding.",
  robots: { index: false, follow: false },
};

const media = "/study-media/physics";

export default function PhysicsResourcesPage() {
  return (
    <main className={styles.page}>
      <nav className={styles.nav} aria-label="Physics study navigation">
        <Link href="/books/physics-david-sang-3e"><ArrowLeft size={17} aria-hidden /> Physics book</Link>
        <Link href="/physics/worksheets">Physics notebook <ArrowRight size={17} aria-hidden /></Link>
      </nav>

      <header className={styles.heading}>
        <p className={styles.eyebrow}>IGCSE 0625 / Revision materials</p>
        <h1>Watch it. Draw it.<br />Recall it.</h1>
        <p>Use the graph walkthrough to practise Paper 6, then open the revision presentation to check the wider physics syllabus.</p>
      </header>

      <div className={styles.columns}>
        <section className={styles.lesson} aria-labelledby="video-title">
          <div className={styles.label}><PlayCircle size={18} aria-hidden /><span>Video walkthrough · 4 min 16 sec</span></div>
          <h2 id="video-title">Hooke’s law and spring extension</h2>
          <p>Turn measured spring lengths into extension, plot a line of best fit and use it to estimate an unknown load.</p>
          <video className={styles.video} controls playsInline preload="metadata" poster={media + "/spring-video-poster.jpg"} aria-label="Paper 6 Hooke’s law graph walkthrough">
            <source src={media + "/hookes-law-paper-6.mp4"} type="video/mp4" />
            <track kind="captions" src={media + "/hookes-law-paper-6.en.vtt"} srcLang="en" label="English (auto-transcribed)" />
            Your browser cannot play this video. <a href={media + "/hookes-law-paper-6.mp4"}>Open the MP4 file.</a>
          </video>
          <div className={styles.actions}>
            <a href={media + "/hookes-law-paper-6.mp4"} download><Download size={16} aria-hidden /> Download video</a>
            <a href={media + "/hookes-law-paper-6.en.vtt"} download><Download size={16} aria-hidden /> Download captions</a>
          </div>
          <details className={styles.note}>
            <summary>Three graph rules to remember</summary>
            <ul>
              <li>Extension = measured length − unstretched length. Keep the units consistent.</li>
              <li>Label each axis with the quantity and unit. For extension against force, the gradient is extension per unit force; the spring constant is its reciprocal after converting length to metres.</li>
              <li>Draw the best-fit line or curve supported by the data and follow the question’s instructions for construction lines. The video gives one example; no single method guarantees all marks.</li>
            </ul>
          </details>
          <div className={styles.practice}>
            <SpringRecall />
          </div>
        </section>

        <aside className={styles.deck} aria-labelledby="deck-title">
          <div className={styles.label}><BookOpen size={18} aria-hidden /><span>Revision deck · 13 slides</span></div>
          <img className={styles.cover} src={media + "/blueprint-cover.jpg"} alt="Cover of the Cambridge IGCSE Physics mastery and revision blueprint" width={768} height={432} loading="lazy" />
          <h2 id="deck-title">Physics Mastery & Revision Blueprint</h2>
          <p>A presentation covering density, forces, energy, thermal physics, waves, circuits, radiation, practical planning, measurement errors, graphs and moments.</p>
          <div className={styles.deckActions}>
            <a className={styles.primary} href={media + "/physics-mastery-blueprint.pdf"} target="_blank" rel="noopener noreferrer">Open presentation <ExternalLink size={16} aria-hidden /></a>
            <a href={media + "/physics-mastery-blueprint.pdf"} download><Download size={16} aria-hidden /> Download PDF</a>
          </div>
          <p className={styles.caution}>Your supplied revision materials are supplementary, not an official Cambridge mark scheme or a guarantee of exam marks. Check your specific school exam scope before revising the whole deck.</p>
          <Link className={styles.labLink} href="/physics/lab">Try the interactive physics diagrams <ArrowRight size={18} aria-hidden /></Link>
        </aside>
      </div>
    </main>
  );
}
