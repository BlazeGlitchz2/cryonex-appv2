"use client";

import { useId } from "react";
import { Download, PlayCircle } from "lucide-react";
import s from "./BiologyChapter.module.css";

export type BioVideoChapter = 4 | 5 | 6 | 7;

interface BioVideoMeta {
  chapter: BioVideoChapter;
  duration: string;
  title: string;
  summary: string;
  src: string;
  poster: string;
  captions: string;
  downloadName: string;
  ariaLabel: string;
  takeaways: string[];
}

const BIO_VIDEOS: Record<BioVideoChapter, BioVideoMeta> = {
  4: {
    chapter: 4,
    duration: "5 min 03 sec",
    title: "Chapter 4 Video Masterclass — Biological Molecules & Food Tests",
    summary:
      "Review how small molecules build carbohydrates, fats and proteins, then follow the five food tests and DNA base pairing. Use the colour changes to interpret the samples in Section 4.3.",
    src: "/study-media/biology/ch4-biological-molecules.mp4",
    poster: "/study-media/biology/ch4-biological-molecules-poster.jpg",
    captions: "/study-media/biology/ch4-biological-molecules.vtt",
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
    captions: "/study-media/biology/ch5-enzymes.vtt",
    downloadName: "IGCSE_Biology_Chapter_5_Enzymes_Temperature_and_pH.mp4",
    ariaLabel: "Chapter 5 Enzymes, Temperature, and pH video masterclass",
    takeaways: [
      "Enzymes are folded protein biological catalysts that speed up metabolic reactions without being changed or used up.",
      "Rising temperature up to optimum = more kinetic energy → higher frequency of effective collisions → more enzyme–substrate complexes.",
      "Above optimum or at extreme pH, bonds break and the enzyme DENATURES (active site changes shape, no longer complementary — NEVER say it 'dies'!).",
    ],
  },
  6: {
    chapter: 6,
    duration: "6 min 01 sec",
    title: "Chapter 6 Video Masterclass — Plant Nutrition, Starch Test & Limiting Factors",
    summary:
      "Watch this 6-minute exam-mastery walkthrough covering all 4 high-yield Chapter 6 pillars: the balanced photosynthesis equation (6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂), nitrate & magnesium mineral deficiencies, the ethanol starch-test safety protocol, and reading limiting-factor plateau graphs.",
    src: "/study-media/biology/ch6-plant-nutrition.mp4",
    poster: "/study-media/biology/ch6-plant-nutrition-poster.jpg",
    captions: "/study-media/biology/ch6-plant-nutrition.vtt",
    downloadName: "IGCSE_Biology_Chapter_6_Plant_Nutrition_Exam_Mastery.mp4",
    ariaLabel: "Chapter 6 Plant Nutrition Exam Mastery video masterclass",
    takeaways: [
      "Equation rule: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (light & chlorophyll). Chlorophyll transfers light energy into chemical energy in carbohydrates.",
      "Mineral ions: Magnesium (Mg²⁺) makes chlorophyll (lack → yellowing of leaves); Nitrate (NO₃⁻) makes amino acids & proteins (lack → stunted growth).",
      "Starch test protocol: boil leaf in water (kill & soften) → hot ethanol in a water bath with flame OFF (remove chlorophyll safely) → warm water rinse → iodine turns brown → blue-black.",
      "Limiting factor graphs: where the curve rises, the x-axis factor is limiting; where it plateaus flat, a different factor (CO₂ or temperature) is now limiting.",
    ],
  },
  7: {
    chapter: 7,
    duration: "7 min 00 sec",
    title: "Chapter 7 Video Masterclass — Mastering Human Nutrition & Digestion",
    summary:
      "Watch this 7-minute walkthrough covering all 5 stages of human nutrition (ingestion, digestion, absorption, assimilation, egestion): balanced diet & deficiency diseases, alimentary canal organs, physical vs chemical digestion, bile vs lipase, digestive enzymes, and ileum villi adaptations.",
    src: "/study-media/biology/ch7-human-nutrition.mp4",
    poster: "/study-media/biology/ch7-human-nutrition-poster.jpg",
    captions: "/study-media/biology/ch7-human-nutrition.vtt",
    downloadName: "IGCSE_Biology_Chapter_7_Mastering_Human_Nutrition.mp4",
    ariaLabel: "Chapter 7 Mastering Human Nutrition video masterclass",
    takeaways: [
      "Deficiencies: Vitamin C → scurvy; Vitamin D / calcium → rickets; Iron → anaemia; Fibre → constipation (stimulates peristalsis).",
      "Bile is made in the liver, stored in the gall bladder, contains NO enzymes, neutralises stomach acid, and emulsifies fats (physical digestion).",
      "Chemical digestion: amylase (starch → maltose), maltase on small-intestine epithelium (maltose → glucose), pepsin (stomach, pH 2) & trypsin (duodenum, pH 8) break proteins → amino acids, lipase breaks fats → fatty acids + glycerol.",
      "Ileum villi adaptations: microvilli (large surface area), one-cell-thick epithelium (short diffusion distance), blood capillaries (glucose & amino acids), central lacteal (fatty acids & glycerol).",
    ],
  },
};

export function BiologyChapterVideo({ chapter }: { chapter: BioVideoChapter }) {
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
          <track
            kind="subtitles"
            src={meta.captions}
            srcLang="en"
            label="English"
            default
          />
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
