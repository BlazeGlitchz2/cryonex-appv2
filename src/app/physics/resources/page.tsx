import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SpringRecall } from "./spring-recall";
import { SpringVideo, EnergyVideo, EnergyResourcesVideo, RevisionDeck } from "./physics-media";
import styles from "./resources.module.css";

export const metadata: Metadata = {
  title: "Physics video and revision deck · Cryonex Study",
  description: "Watch the spring extension graph walkthrough, revisit the physics revision slides and test your understanding.",
  robots: { index: false, follow: false },
};

export default function PhysicsResourcesPage() {
  return <main className={styles.page}>
    <nav className={styles.nav} aria-label="Physics study navigation">
      <Link href="/books/physics-david-sang-3e"><ArrowLeft size={17} aria-hidden/> Physics book</Link>
      <Link href="/physics/worksheets">Physics notebook <ArrowRight size={17} aria-hidden/></Link>
    </nav>
    <header className={styles.heading}>
      <p className={styles.eyebrow}>IGCSE 0625 / Revision materials</p>
      <h1>Watch it. Draw it.<br/>Recall it.</h1>
      <p>Use the graph walkthrough to practise Paper 6, then browse the revision presentation to check the wider physics syllabus.</p>
    </header>
    <div className={styles.columns}>
      <div className={styles.mediaColumn}><EnergyVideo/><EnergyResourcesVideo/><SpringVideo/><div className={styles.recallCard}><SpringRecall/></div></div>
      <RevisionDeck/>
    </div>
  </main>;
}
