import type { BiologyChapterVisuals } from "./biology-book-visuals";

export const CHEMISTRY_BOOK_VISUALS: Record<string, BiologyChapterVisuals> = {
  "chem-ch3-bonding": {
    hero: {
      src: "/books/chemistry-figures/ch3-hero.jpg",
      alt: "Cambridge IGCSE Chemistry 5th Edition Chapter 3 opener — sparkling diamond crystals illustrating giant covalent bonding",
      caption: "Chapter 3 opener — diamond crystals (giant covalent bonding).",
    },
    sections: {},
  },
  "chem-ch4-formulae": {
    hero: {
      src: "/books/chemistry-figures/ch4-hero.jpg",
      alt: "Cambridge IGCSE Chemistry 5th Edition Chapter 4 opener — chemical symbols and equations",
      caption: "Chapter 4 opener — chemical formulae and balanced equations.",
    },
    sections: {},
  },
  "chem-ch5-calc": {
    hero: {
      src: "/books/chemistry-figures/ch5-hero.jpg",
      alt: "Cambridge IGCSE Chemistry 5th Edition Chapter 5 opener — stoichiometry and chemical calculations",
      caption: "Chapter 5 opener — the mole and quantitative chemistry.",
    },
    sections: {},
  },
};
