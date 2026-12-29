"use client";

import { useId } from "react";
import { Download, PlayCircle } from "lucide-react";
import s from "./BiologyChapter.module.css";

interface BioVideoMeta {
  chapter: 4 | 5;
  duration: string;
  title: string;
  summary: string;
  src: string;
  poster: string;
  downloadName: string;
  ariaLabel: string;
  takeaways: string[];
}

const BIO_VIDEOS: Record<4 | 5, BioVideoMeta> = {
  4: {
    chapter: 4,
    duration: "5 min 03 sec",
    title: "Chapter 4 Video Masterclass — Biological Molecules & Food Tests",
    summary:
      "Watch this 5-minute visual walkthrough before revising Section 4.1–4.2: covers C/H/O/N elements, glucose → starch/glycogen/cellulose, fats (glycerol + 3 fatty acids), proteins (20 amino acids), all 5 biochemical food tests, and DNA A–T / C–G base pairing.",
    src: "/study-media/biology/ch4-biological-molecules.mp4",
    poster: "/study-media/biology/ch4-biological-molecules-poster.jpg",
    downloadName: "IGCSE_Biology_Chapter_4_Biological_Molecules_and_Food_Tests.mp4",
    ariaLabel: "Chapter 4 Biological Molecules and Food Tests video masterclass",
    takeaways: [
      "Elements rule: Carbohydrates & Lipids = C, H, O; Proteins add Nitrogen (C, H, O, N).",
      "Always state BOTH starting colour and final positive colour for food tests — and NEVER forget 80 °C water-bath heat for Benedict's.",
      "DNA double helix (Extended): A pairs strictly with T, and C pairs strictly with G across two nucleotide strands.",
    ],
  },
  5: {
    chapter: 5,
    duration: "4 min 31 sec",
    title: "Chapter 5 Video Masterclass — Biological Catalysts, Temperature & pH",
    summary:
      "Watch this 4½-minute visual guide to lock in every Chapter 5 mark: active-site lock-and-key specificity, enzyme–substrate complexes, kinetic energy & effective collisions, optimum temperature & pH, and permanent denaturation.",
    src: "/study-media/biology/ch5-enzymes.mp4",
    poster: "/study-media/biology/ch5-enzymes-poster.jpg",
    downloadName: "IGCSE_Biology_Chapter_5_Enzymes_Temperature_and_pH.mp4",
    ariaLabel: "Chapter 5 Enzymes, Temperature, and pH video masterclass",
    takeaways: [
      "Enzymes are folded protein biological catalysts that speed up metabolic reactions without being changed or used up.",
      "Rising temperature up to optimum = more kinetic energy → higher frequency of effective collisions → more enzyme–substrate complexes.",
      "Above optimum or at extreme pH, bonds break and the enzyme DENATURES (active site changes shape, no longer complementary — NEVER say it 'dies'!).",
    ],
  },
};

export function BiologyChapterVideo({ chapter }: { chapter: 4 | 5 }) {
  const titleId = useId();
  const meta = BIO_VIDEOS[chapter];

  return (
    <section
      id={`bio-video-${chapter}`}
      className={s.videoCard}
      aria-labelledby={titleId}
    >
      <div className={s.videoBar}>
        <span className={s.videoBarTitle}>
          <PlayCircle size={16} aria-hidden="true" />
          <span>Chapter {chapter} Video Explanation · {meta.duration}</span>
        </span>
        <a
          href={meta.src}
          download={meta.downloadName}
          className={s.videoDownload}
        >
          <Download size={14} aria-hidden="true" />
          <span>Download MP4</span>
        </a>
      </div>

      <div className={s.videoBody}>
        <h3 id={titleId} className={s.videoHeading}>{meta.title}</h3>
        <p className={s.videoSummary}>{meta.summary}</p>
        <video
          className={s.videoPlayer}
          controls
          playsInline
          preload="metadata"
          poster={meta.poster}
          aria-label={meta.ariaLabel}
        >
          <source src={meta.src} type="video/mp4" />
          Your browser cannot play this video.{" "}
          <a href={meta.src}>Open the MP4 file.</a>
        </video>
        <details className={s.videoNotes}>
          <summary>Key exam takeaways from this video</summary>
          <ul>
            {meta.takeaways.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
