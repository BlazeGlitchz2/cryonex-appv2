export interface BiologyBookFigure {
  src: string;
  figure: string;
  caption: string;
  wide?: boolean;
  /** True for white-background Cambridge textbook diagrams so dark mode wraps them cleanly */
  paperFrame?: boolean;
  /** 0-based index of the `explain` paragraph this figure sits directly underneath */
  afterParagraph?: number;
}

export interface BiologyChapterVisuals {
  hero: {
    src: string;
    alt: string;
    caption: string;
  };
  gettingStarted?: BiologyBookFigure | BiologyBookFigure[];
  sections: Record<string, BiologyBookFigure[]>;
}

/**
 * Authentic Cambridge IGCSE Biology (4th Edition, Mary Jones & Geoff Jones) visual plates.
 * Extracted cleanly at HD resolution in `public/books/biology-figures/` and matched directly
 * to each section's exact explanatory paragraphs.
 */
export const BIOLOGY_BOOK_VISUALS: Record<string, BiologyChapterVisuals> = {
  "bio-ch4-molecules": {
    hero: {
      src: "/books/biology-figures/ch4_hero.jpg",
      alt: "Negative blue and positive brick-red Benedict's reagent test tubes showing chemical detection of reducing sugars",
      caption: "Biological molecules & biochemical food tests",
    },
    gettingStarted: {
      src: "/books/biology-figures/ch4_41_benedicts.jpg",
      figure: "Figure 4.4",
      caption:
        "Biochemical colour tests let biologists see invisible molecules inside food: green shows a small amount of reducing sugar; brick-red shows a large amount.",
      paperFrame: true,
      wide: true,
    },
    sections: {
      "4.1": [
        {
          src: "/books/biology-figures/ch4_41_glucose.jpg",
          figure: "Figure 4.1",
          caption:
            "Glucose (C₆H₁₂O₆) is a small, soluble simple sugar whose atoms form a neat hexagonal ring.",
          paperFrame: true,
          afterParagraph: 0,
        },
        {
          src: "/books/biology-figures/ch4_41_starch.jpg",
          figure: "Figure 4.2",
          caption:
            "Starch is built by joining hundreds of glucose hexagons end-to-end into a coiled, insoluble storage chain in plant cells.",
          paperFrame: true,
          afterParagraph: 0,
        },
        {
          src: "/books/biology-figures/ch4_41_iodine.jpg",
          figure: "Figure 4.3",
          caption:
            "Iodine solution test for starch: orange-brown iodine drops immediately turn dark blue-black on the cut potato.",
          afterParagraph: 1,
        },
        {
          src: "/books/biology-figures/ch4_41_benedicts.jpg",
          figure: "Figure 4.4",
          caption:
            "Benedict's test for reducing sugars (heated at ~80 °C): blue turns green (low sugar), yellow, orange, or brick-red precipitate (high sugar).",
          paperFrame: true,
          afterParagraph: 1,
        },
        {
          src: "/books/biology-figures/ch4_41_fat.jpg",
          figure: "Figure 4.6",
          caption:
            "A fat (lipid) molecule is assembled from one glycerol molecule joined to three long fatty acid chains.",
          paperFrame: true,
          wide: true,
          afterParagraph: 2,
        },
        {
          src: "/books/biology-figures/ch4_41_emulsion.jpg",
          figure: "Figure 4.7",
          caption:
            "Ethanol emulsion test: shaking food in ethanol and pouring into cold water produces a cloudy, milky-white emulsion when lipids are present.",
          afterParagraph: 2,
        },
        {
          src: "/books/biology-figures/ch4_41_seal.jpg",
          figure: "Figure 4.8",
          caption:
            "Arctic bearded seals store a thick layer of fat under their skin — acting as both a dense energy reserve and a thermal insulating blanket.",
          afterParagraph: 2,
        },
        {
          src: "/books/biology-figures/ch4_41_protein.jpg",
          figure: "Figure 4.9",
          caption:
            "Proteins are long folded chains made from 20 different amino acids (containing C, H, O, and N). The exact sequence determines the protein's 3D shape.",
          paperFrame: true,
          afterParagraph: 3,
        },
        {
          src: "/books/biology-figures/ch4_41_biuret.jpg",
          figure: "Figure 4.10",
          caption:
            "Biuret test for proteins (no heating needed): stays blue when no protein is present (left), turns lilac/purple when protein is present (right).",
          paperFrame: true,
          afterParagraph: 3,
        },
      ],
      "4.2": [
        {
          src: "/books/biology-figures/ch4_42_dna.jpg",
          figure: "Figure 4.11",
          caption:
            "DNA consists of two nucleotide strands coiled into a double helix, held across the middle by complementary base pairs: A always pairs with T, and C always pairs with G.",
          paperFrame: true,
          wide: true,
          afterParagraph: 0,
        },
      ],
    },
  },

  "bio-ch5-enzymes": {
    hero: {
      src: "/books/biology-figures/ch5_hero.jpg",
      alt: "3D molecular model of an orange folded protein enzyme binding a small blue complementary substrate molecule",
      caption: "Protein biological catalysts & active-site specificity",
    },
    gettingStarted: {
      src: "/books/biology-figures/ch5_gs_guanaco.jpg",
      figure: "Figure 5.1",
      caption:
        "Young mammals digest milk sugar using the enzyme lactase. Without enough lactase, the lactose reaction happens far too slowly — showing why life depends on specific enzymes.",
      wide: true,
    },
    sections: {
      "5.1": [
        {
          src: "/books/biology-figures/ch5_51_mechanism.jpg",
          figure: "Figure 5.3",
          caption:
            "How an enzyme catalyses a reaction: substrate fits the complementary active site to form an enzyme–substrate complex, products break away, and the unchanged enzyme is reused.",
          paperFrame: true,
          wide: true,
          afterParagraph: 1,
        },
      ],
      "5.2": [
        {
          src: "/books/biology-figures/ch5_52_temp_graph.jpg",
          figure: "Figure 5.4",
          caption:
            "Effect of temperature on enzyme activity: rising kinetic energy speeds collisions up to the optimum (~37–40 °C), then high heat denatures the active site so rate plunges steeply to zero.",
          paperFrame: true,
          afterParagraph: 0,
        },
        {
          src: "/books/biology-figures/ch5_52_ph_graph.jpg",
          figure: "Figure 5.5",
          caption:
            "Effect of pH on enzyme activity: stomach protease (pepsin) works best at acidic pH 2, while most enzymes (such as salivary amylase) peak near neutral pH 7–7.5.",
          paperFrame: true,
          afterParagraph: 1,
        },
        {
          src: "/books/biology-figures/ch5_52_liver_foam.jpg",
          figure: "Figure 5.10",
          caption:
            "Catalase inside raw liver rapidly breaks down toxic hydrogen peroxide (H₂O₂) into harmless water and foaming oxygen bubbles.",
          paperFrame: true,
          afterParagraph: 2,
        },
      ],
    },
  },

  "bio-ch6-plant": {
    hero: {
      src: "/books/biology-figures/ch6_hero.jpg",
      alt: "Sunlight streaming through a lush green forest canopy acting as a living carbohydrate factory",
      caption: "Photosynthesis, leaf anatomy & limiting factors",
    },
    gettingStarted: {
      src: "/books/biology-figures/ch6_61_starch_cells.jpg",
      figure: "Figure 6.5",
      caption:
        "Potato tuber cells stained with iodine under a microscope: the dark blue-black granules are stored starch grains built from glucose made in sunlit leaves.",
      wide: true,
    },
    sections: {
      "6.1": [
        {
          src: "/books/biology-figures/ch6_61_starch_cells.jpg",
          figure: "Figure 6.5",
          caption:
            "Plants convert excess soluble glucose into insoluble starch grains for long-term storage without upsetting cell osmosis.",
          afterParagraph: 1,
        },
        {
          src: "/books/biology-figures/ch6_61_magnesium.jpg",
          figure: "Figure 6.7",
          caption:
            "Magnesium deficiency (chlorosis): without Mg²⁺ ions, the plant cannot build green chlorophyll, so leaves turn yellow and photosynthesise poorly.",
          afterParagraph: 2,
        },
      ],
      "6.2": [
        {
          src: "/books/biology-figures/ch6_62_leaf_external.jpg",
          figure: "Figure 6.8",
          caption:
            "External leaf adaptations: a broad, flat lamina intercepts maximum sunlight, while branching veins support the blade and deliver water via xylem.",
          paperFrame: true,
          afterParagraph: 0,
        },
        {
          src: "/books/biology-figures/ch6_62_leaf_ts.jpg",
          figure: "Figure 6.11",
          caption:
            "Transverse section (TS) of a dicotyledonous leaf showing all 10 Cambridge 0610 exam layers — from waxy cuticle and palisade mesophyll down to spongy air spaces, vascular bundle, and guard cells.",
          paperFrame: true,
          wide: true,
          afterParagraph: 1,
        },
        {
          src: "/books/biology-figures/ch6_62_leaf_micro.jpg",
          figure: "Figure 6.13",
          caption:
            "Light micrograph (×400) of a real tea leaf cross-section: notice the densely packed vertical palisade cells under the upper epidermis and loose air spaces below.",
          paperFrame: true,
          afterParagraph: 2,
        },
        {
          src: "/books/biology-figures/ch6_62_stomata.jpg",
          figure: "Figure 6.14",
          caption:
            "Micrograph of the lower epidermis showing paired green guard cells surrounding each stoma pore — the ONLY epidermal cells containing chloroplasts.",
          paperFrame: true,
          afterParagraph: 2,
        },
        {
          src: "/books/biology-figures/ch6_62_palisade_cell.jpg",
          figure: "Figure 6.15",
          caption:
            "How raw materials reach chloroplasts inside a palisade cell: CO₂ diffuses through stomata and air spaces, water moves by osmosis from xylem vessels, and sunlight passes straight through the transparent upper layers.",
          paperFrame: true,
          wide: true,
          afterParagraph: 3,
        },
      ],
      "6.3": [
        {
          src: "/books/biology-figures/ch6_63_variegated.jpg",
          figure: "Figure 6.18",
          caption:
            "Investigating chlorophyll: only the green chlorophyll-containing zone of a variegated leaf turns blue-black with iodine; the white border stays brown.",
          paperFrame: true,
          afterParagraph: 0,
        },
        {
          src: "/books/biology-figures/ch6_63_light_mask.jpg",
          figure: "Figure 6.19",
          caption:
            "Investigating light: after destarching for 24–48 h in the dark, a black paper mask blocks light from one strip so only exposed leaf areas make starch.",
          paperFrame: true,
          afterParagraph: 0,
        },
        {
          src: "/books/biology-figures/ch6_63_koh_co2.jpg",
          figure: "Figure 6.20",
          caption:
            "Investigating CO₂: potassium hydroxide (KOH) absorbs carbon dioxide inside the sealed right flask, preventing starch formation compared with the distilled-water control.",
          paperFrame: true,
          wide: true,
          afterParagraph: 0,
        },
        {
          src: "/books/biology-figures/ch6_63_hc_indicator.jpg",
          figure: "Figure 6.22",
          caption:
            "Hydrogencarbonate indicator experiment: bright light → rapid CO₂ uptake → purple; foil-wrapped dark tube → respiration only → high CO₂ → yellow; no plant control → stays red.",
          paperFrame: true,
          wide: true,
          afterParagraph: 1,
        },
        {
          src: "/books/biology-figures/ch6_63_light_graph.jpg",
          figure: "Figure 6.23",
          caption:
            "Light intensity limiting-factor curve: between A and B light limits the rate (rising line); between B and C the flat plateau proves CO₂ or temperature is now limiting.",
          paperFrame: true,
          afterParagraph: 2,
        },
        {
          src: "/books/biology-figures/ch6_63_co2_graph.jpg",
          figure: "Figure 6.24",
          caption:
            "Carbon dioxide concentration graph: adding more CO₂ raises photosynthesis until light intensity or temperature caps the rate.",
          paperFrame: true,
          afterParagraph: 2,
        },
        {
          src: "/books/biology-figures/ch6_63_dual_graph.jpg",
          figure: "Figure 6.25",
          caption:
            "Reading a two-curve exam graph: raising CO₂ from curve A (low) to curve B (high) lifts the plateau — proving CO₂ was the limiting factor on curve A's flat section!",
          paperFrame: true,
          wide: true,
          afterParagraph: 3,
        },
      ],
    },
  },

  "bio-ch7-human": {
    hero: {
      src: "/books/biology-figures/ch7_hero.jpg",
      alt: "Balanced selection of protein-rich and nutrient-dense whole foods including fish, eggs, legumes, peas, and poultry",
      caption: "Balanced diet, physical & chemical digestion, and villus absorption",
    },
    gettingStarted: {
      src: "/books/biology-figures/ch7_71_carbs.jpg",
      figure: "Figure 7.3",
      caption:
        "Every bite of bread, fish, or butter starts as large insoluble macromolecules that must be physically crushed, chemically broken into tiny soluble monomers, and absorbed across microscopic villi.",
      wide: true,
    },
    sections: {
      "7.1": [
        {
          src: "/books/biology-figures/ch7_71_energy_chart.jpg",
          figure: "Figure 7.2",
          caption:
            "Daily energy requirements vary with age, sex, growth, physical activity, and pregnancy — teenage males and active adults need the highest daily energy intake.",
          paperFrame: true,
          afterParagraph: 0,
        },
        {
          src: "/books/biology-figures/ch7_71_carbs.jpg",
          figure: "Figure 7.3",
          caption:
            "Carbohydrate-rich foods (bread, rice, pasta, potatoes, oats) supply rapid chemical energy for respiration.",
          afterParagraph: 1,
        },
        {
          src: "/books/biology-figures/ch7_71_protein.jpg",
          figure: "Figure 7.5",
          caption:
            "Protein-rich foods (fish, eggs, poultry, beans, peas) supply amino acids for growth, tissue repair, enzymes, and antibodies.",
          afterParagraph: 1,
        },
      ],
      "7.2": [
        {
          src: "/books/biology-figures/ch7_72_stages.jpg",
          figure: "Figure 7.7",
          caption:
            "The four headline stages along the alimentary canal — Ingestion, Digestion, Absorption, and Egestion — followed by Assimilation inside body cells.",
          paperFrame: true,
          wide: true,
          afterParagraph: 0,
        },
        {
          src: "/books/biology-figures/ch7_72_digestive_system.jpg",
          figure: "Figure 7.8",
          caption:
            "The complete human digestive system: trace the continuous alimentary canal (mouth → oesophagus → stomach → duodenum & ileum → colon & rectum → anus) and spot the 4 associated organs food NEVER passes through (salivary glands, liver, gall bladder, pancreas).",
          paperFrame: true,
          wide: true,
          afterParagraph: 1,
        },
      ],
      "7.3": [
        {
          src: "/books/biology-figures/ch7_73_tooth_structure.jpg",
          figure: "Figure 7.10",
          caption:
            "Internal structure of an incisor tooth: rock-hard enamel covers dentine and living pulp (containing nerves and blood vessels), anchored in jawbone by cement and fibres.",
          paperFrame: true,
          afterParagraph: 0,
        },
        {
          src: "/books/biology-figures/ch7_73_tooth_types.jpg",
          figure: "Figure 7.11",
          caption:
            "Four human tooth types for physical digestion: chisel incisors bite/cut, pointed canines tear, and wide uneven premolars & molars crush and grind to increase surface area.",
          paperFrame: true,
          afterParagraph: 0,
        },
        {
          src: "/books/biology-figures/ch7_73_digestion_summary.jpg",
          figure: "Figure 7.12",
          caption:
            "Master visual map of physical + chemical digestion: follow butter (fat), fish (protein), and bread (starch) from physical breakdown & bile emulsification all the way down to absorbable fatty acids + glycerol, amino acids, and glucose!",
          paperFrame: true,
          wide: true,
          afterParagraph: 2,
        },
      ],
      "7.4": [
        {
          src: "/books/biology-figures/ch7_74_villi_sem.jpg",
          figure: "Figure 7.13",
          caption:
            "Scanning electron micrograph of thousands of finger-like villi lining the small intestine (ileum), creating a massive internal surface area for rapid absorption.",
          afterParagraph: 0,
        },
        {
          src: "/books/biology-figures/ch7_74_villus_diagram.jpg",
          figure: "Figure 7.14",
          caption:
            "Structure of a single villus: one-cell-thick epithelium topped with microvilli, dense blood capillaries draining to the hepatic portal vein (glucose & amino acids), and a central lacteal (fatty acids & glycerol).",
          paperFrame: true,
          wide: true,
          afterParagraph: 1,
        },
      ],
    },
  },
};
