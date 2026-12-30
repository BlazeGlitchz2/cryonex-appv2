"use client";

import { useId } from "react";
import { Download, PlayCircle } from "lucide-react";
import s from "./BiologyChapter.module.css";

export type ChemVideoChapter = 3 | 4 | 5;

interface ChemVideoMeta {
  chapter: ChemVideoChapter;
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

const CHEM_VIDEOS: Record<ChemVideoChapter, ChemVideoMeta> = {
  3: {
    chapter: 3,
    duration: "5 min 16 sec",
    title: "Chapter 3 Video Masterclass — Mastering Chemical Bonding & Giant Structures",
    summary:
      "Watch this 5-minute visual guide covering covalent sharing (single, double, triple bonds), weak intermolecular forces vs strong ionic lattices, diamond, graphite, silicon(IV) oxide (SiO₂), and metallic bonding.",
    src: "/study-media/chemistry/ch3-chemical-bonding.mp4",
    poster: "/study-media/chemistry/ch3-chemical-bonding-poster.jpg",
    captions: "/study-media/chemistry/ch3-chemical-bonding.vtt",
    downloadName: "IGCSE_Chemistry_Chapter_3_Mastering_Chemical_Bonding.mp4",
    ariaLabel: "Chapter 3 Mastering Chemical Bonding video masterclass",
    takeaways: [
      "Simple molecular substances have low melting/boiling points due to WEAK intermolecular forces between molecules (never say covalent bonds are weak!).",
      "Ionic compounds have high melting points (giant ionic lattice) and conduct electricity ONLY when molten or aqueous (mobile IONS).",
      "Diamond = 4 bonds/C (hard insulator); Graphite = 3 bonds/C + weak forces between sliding layers + delocalised e⁻ (conducts); SiO₂ = tetrahedral like diamond.",
      "Metals = regular layers of positive metal ions in a sea of delocalised electrons → malleable (layers slide) and conduct electricity (delocalised e⁻).",
    ],
  },
  4: {
    chapter: 4,
    duration: "8 min 51 sec",
    title: "Chapter 4 Video Masterclass — Decoding Chemical Formulae & Equations",
    summary:
      "Watch this 9-minute masterclass on the grammar of Chemistry: ion charges, Roman numerals, the 5 compound ions (OH⁻, NO₃⁻, CO₃²⁻, SO₄²⁻, NH₄⁺), swap-and-drop brackets, balancing symbol equations with state symbols, ionic equations, and Mᵣ.",
    src: "/study-media/chemistry/ch4-chemical-formulae.mp4",
    poster: "/study-media/chemistry/ch4-chemical-formulae-poster.jpg",
    captions: "/study-media/chemistry/ch4-chemical-formulae.vtt",
    downloadName: "IGCSE_Chemistry_Chapter_4_Chemical_Formulae_and_Equations.mp4",
    ariaLabel: "Chapter 4 Decoding Chemical Formulae and Equations video masterclass",
    takeaways: [
      "Balance ionic charges to zero and ALWAYS wrap compound ions in brackets when >1 is needed (e.g. Ca(OH)₂, Al₂(SO₄)₃, (NH₄)₂CO₃).",
      "When balancing equations, put big coefficients in FRONT only — never touch small subscripts! Pure water is always H₂O(l).",
      "Ionic equations (Extended): split ONLY (aq) ionic compounds and cancel unchanged spectator ions (e.g. H⁺(aq) + OH⁻(aq) → H₂O(l)).",
      "Mᵣ is the sum of all Aᵣ values (no units); hydrated dot ·5H₂O means ADD + 5 × 18.",
    ],
  },
  5: {
    chapter: 5,
    duration: "5 min 03 sec",
    title: "Chapter 5 Video Masterclass — Mastering Chemical Calculations & Moles",
    summary:
      "Watch this 5-minute walkthrough locking in every Paper 4 mole calculation: Avogadro's constant (6.02 × 10²³), n = m/Mᵣ, empirical & molecular formulae, reacting masses, limiting reactants, molar gas volume (24 dm³ at r.t.p.), % yield/% purity, and titrations (n = c × V).",
    src: "/study-media/chemistry/ch5-chemical-calculations.mp4",
    poster: "/study-media/chemistry/ch5-chemical-calculations-poster.jpg",
    captions: "/study-media/chemistry/ch5-chemical-calculations.vtt",
    downloadName: "IGCSE_Chemistry_Chapter_5_Chemical_Calculations.mp4",
    ariaLabel: "Chapter 5 Chemical Calculations and Moles video masterclass",
    takeaways: [
      "Three Mole Equations: Solid n = m ÷ Mᵣ  |  Gas at r.t.p. n = V(dm³) ÷ 24  |  Solution n = c × V(dm³).",
      "ALWAYS divide cm³ by 1000 to get dm³ BEFORE using n = c × V or V ÷ 24!",
      "Empirical formula: Mass/% → ÷ Aᵣ → ÷ smallest → whole-number ratio (×2 if .5, ×3 if .33).",
      "Limiting reactant: compare moles ÷ equation coefficient (never just grams!). % yield = (actual ÷ theoretical) × 100.",
    ],
  },
};

export function ChemistryChapterVideo({ chapter }: { chapter: ChemVideoChapter }) {
  const titleId = useId();
  const meta = CHEM_VIDEOS[chapter];

  return (
    <section
      id={`chem-video-${chapter}`}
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
