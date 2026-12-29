export interface BioMcqOption {
  letter: "A" | "B" | "C" | "D";
  text: string;
}

export interface BioMcqQuestion {
  number: number;
  paperCode: string;
  sourceLabel: string;
  prompt: string;
  image?: string;
  imageAlt?: string;
  options: [BioMcqOption, BioMcqOption, BioMcqOption, BioMcqOption];
  correct: "A" | "B" | "C" | "D";
  explanation: string;
  deep: {
    inPlainEnglish: string;
    conceptFromZero: string;
    steps: string[];
    whyRightAndWrong: string;
  };
}

export interface BioStructuredPart {
  label: string;
  marks: number;
  commandWord: string;
  prompt: string;
  markScheme: string[];
  finalAnswer: string;
  deep: {
    inPlainEnglish: string;
    conceptFromZero: string;
    steps: string[];
    watchOut: string;
  };
}

export interface BioStructuredQuestion {
  number: number;
  paperCode: string;
  title: string;
  stem: string;
  image?: string;
  imageAlt?: string;
  totalMarks: number;
  parts: BioStructuredPart[];
}

export interface BioChapterWorksheet {
  chapterNumber: number;
  objectiveId: string;
  title: string;
  studyListPages: string;
  syllabusCodes: string;
  sourceSummary: string;
  quickRules: string[];
  mcqs: BioMcqQuestion[];
  structured: BioStructuredQuestion[];
}

export const BIOLOGY_CHAPTER_WORKSHEETS: BioChapterWorksheet[] = [
  {
    chapterNumber: 4,
    objectiveId: "bio-ch4-molecules",
    title: "Chapter 4 — Biological Molecules (Core & Extended)",
    studyListPages: "Mary Jones 4e · p. 68–77",
    syllabusCodes: "0610 · 4.1",
    sourceSummary: "Aligned with Cambridge 0610 Paper 2 MCQs & Paper 4 Extended (Biological Molecules packs)",
    quickRules: [
      "Elements: Carbohydrates & Lipids = C, H, O  |  Proteins = C, H, O, N (+ some S)",
      "Monomers: Glucose → starch/glycogen/cellulose  |  1 glycerol + 3 fatty acids → fat  |  Amino acids → protein",
      "5 Food Tests: Iodine → blue-black; Benedict's (+ 80 °C heat) → brick-red; Biuret → purple; Ethanol + water → milky white emulsion; DCPIP → colourless",
      "DNA (Extended): 2 nucleotide strands coiled in a double helix; A–T and C–G complementary base pairs",
    ],
    mcqs: [
      {
        number: 1,
        paperCode: "0610/22 Pattern",
        sourceLabel: "Elements in macromolecules",
        prompt: "Which chemical element is found in ALL proteins, but is absent from carbohydrates and lipids?",
        options: [
          { letter: "A", text: "Carbon" },
          { letter: "B", text: "Hydrogen" },
          { letter: "C", text: "Nitrogen" },
          { letter: "D", text: "Oxygen" },
        ],
        correct: "C",
        explanation: "Carbohydrates and lipids contain only C, H, and O; amino acids (and therefore all proteins) also contain nitrogen (N).",
        deep: {
          inPlainEnglish: "Pick the one element that separates proteins from carbs and fats.",
          conceptFromZero: "Every carbohydrate and lipid is made strictly from Carbon, Hydrogen, and Oxygen. Proteins add Nitrogen (from the amino group in every amino acid).",
          steps: [
            "List elements in carbohydrates & fats: C, H, O.",
            "List elements in proteins: C, H, O, N.",
            "Spot the extra element: Nitrogen (C).",
          ],
          whyRightAndWrong: "C is right because every amino acid contains nitrogen. A, B, and D (C, H, O) appear in ALL three molecule families.",
        },
      },
      {
        number: 2,
        paperCode: "0610/21 Pattern",
        sourceLabel: "Benedict's & Biuret food tests",
        prompt: "A student tests an unknown food solution. With heated Benedict's solution it turns orange-red. With cold Biuret reagent it stays blue. With iodine it stays orange-brown. Which nutrient is present?",
        options: [
          { letter: "A", text: "Protein only" },
          { letter: "B", text: "Reducing sugar only" },
          { letter: "C", text: "Starch and reducing sugar" },
          { letter: "D", text: "Starch and protein" },
        ],
        correct: "B",
        explanation: "Orange-red with heated Benedict's is positive for reducing sugar; blue Biuret and orange-brown iodine are both negative.",
        deep: {
          inPlainEnglish: "Check which of the three tests actually CHANGED colour from its starting reagent colour.",
          conceptFromZero: "Benedict's starts blue (orange-red = positive for reducing sugar). Biuret starts blue (purple = positive). Iodine starts orange-brown (blue-black = positive).",
          steps: [
            "Benedict's: blue → orange-red = POSITIVE (reducing sugar present).",
            "Biuret: stayed blue = NEGATIVE (no protein).",
            "Iodine: stayed orange-brown = NEGATIVE (no starch).",
          ],
          whyRightAndWrong: "B matches reducing sugar only. A, C, and D incorrectly include starch or protein despite negative test colours.",
        },
      },
      {
        number: 3,
        paperCode: "0610/22 Pattern",
        sourceLabel: "Ethanol emulsion test",
        prompt: "Which sequence of steps correctly tests a crushed peanut for lipids?",
        options: [
          { letter: "A", text: "Add water, boil in a water bath, then add ethanol" },
          { letter: "B", text: "Shake with ethanol, then pour the ethanol into cold distilled water" },
          { letter: "C", text: "Add Biuret reagent and look for a cloudy white precipitate" },
          { letter: "D", text: "Add DCPIP drops until the peanut oil turns purple" },
        ],
        correct: "B",
        explanation: "Lipids dissolve in ethanol first; pouring that ethanol extract into cold water precipitates tiny fat droplets as a cloudy white emulsion.",
        deep: {
          inPlainEnglish: "Order matters in the lipid test: ethanol FIRST, water SECOND, and NO heat.",
          conceptFromZero: "Fats are insoluble in water, so shaking them in water first won't dissolve them. Ethanol dissolves lipids; adding that solution to water traps microscopic oil droplets suspended in water (a milky emulsion).",
          steps: [
            "Dissolve lipid in ethanol by shaking.",
            "Pour clear ethanol liquid into cold distilled water.",
            "Observe milky-white cloudy emulsion.",
          ],
          whyRightAndWrong: "B follows the exact Cambridge method. A heats ethanol (fire hazard + wrong order); C tests protein; D tests vitamin C.",
        },
      },
      {
        number: 4,
        paperCode: "0610/23 Pattern",
        sourceLabel: "Vitamin C DCPIP test",
        prompt: "Four fruit juices are added drop-by-drop to 1 cm³ of blue DCPIP until it turns colourless. Juice P takes 5 drops, Q takes 14 drops, R takes 9 drops, S takes 20 drops. Which juice has the HIGHEST vitamin C concentration?",
        options: [
          { letter: "A", text: "Juice P" },
          { letter: "B", text: "Juice Q" },
          { letter: "C", text: "Juice R" },
          { letter: "D", text: "Juice S" },
        ],
        correct: "A",
        explanation: "A more concentrated vitamin C solution supplies the same mass of vitamin C in FEWER drops — so Juice P (5 drops) is the most concentrated.",
        deep: {
          inPlainEnglish: "Don't flip the relationship! Fewer drops needed = stronger juice.",
          conceptFromZero: "A fixed volume of DCPIP needs a fixed total amount of vitamin C to turn colourless. If a juice is packed with vitamin C, just a few drops do the job.",
          steps: [
            "Compare drop counts: P = 5, R = 9, Q = 14, S = 20.",
            "Lowest drop count = highest vitamin C concentration → Juice P.",
          ],
          whyRightAndWrong: "A is right because 5 drops is the smallest volume needed. D (20 drops) is the most dilute juice — the classic distractor trap!",
        },
      },
      {
        number: 5,
        paperCode: "0610/22 Extended",
        sourceLabel: "DNA base pairing",
        prompt: "A section of one DNA strand has the base sequence A–C–G–T–T–A. What is the complementary sequence on the opposite strand?",
        options: [
          { letter: "A", text: "A–C–G–T–T–A" },
          { letter: "B", text: "T–G–C–A–A–T" },
          { letter: "C", text: "U–G–C–A–A–U" },
          { letter: "D", text: "G–T–A–C–C–G" },
        ],
        correct: "B",
        explanation: "DNA complementary base pairing links A ↔ T and C ↔ G, turning A–C–G–T–T–A into T–G–C–A–A–T.",
        deep: {
          inPlainEnglish: "Swap every A with T, every T with A, every C with G, and every G with C.",
          conceptFromZero: "Across the two coiled strands of a DNA double helix, chemical bonds form strictly between A and T, and between C and G.",
          steps: [
            "A → T, C → G, G → C",
            "T → A, T → A, A → T",
            "Combine: T–G–C–A–A–T.",
          ],
          whyRightAndWrong: "B matches every pair cleanly. C uses U (RNA, never DNA in IGCSE); A copies the same strand; D swaps A with G wrongly.",
        },
      },
      {
        number: 6,
        paperCode: "0610/21 Extended",
        sourceLabel: "DNA base percentages",
        prompt: "A double-stranded DNA molecule contains 21% guanine (G). What percentage of its bases are thymine (T)?",
        options: [
          { letter: "A", text: "21%" },
          { letter: "B", text: "29%" },
          { letter: "C", text: "42%" },
          { letter: "D", text: "58%" },
        ],
        correct: "B",
        explanation: "G = 21% → C = 21% → C + G = 42%. Remaining A + T = 100% − 42% = 58% → T = 58% ÷ 2 = 29%.",
        deep: {
          inPlainEnglish: "Double G, subtract from 100, then divide by 2.",
          conceptFromZero: "Because every G pairs with a C and every A pairs with a T, %G always equals %C and %A always equals %T, and all four add up to 100%.",
          steps: [
            "%C = %G = 21%, so %C + %G = 42%.",
            "%A + %T = 100% − 42% = 58%.",
            "Divide by 2 because %A = %T: 58% ÷ 2 = 29%.",
          ],
          whyRightAndWrong: "B (29%) is exact. D (58%) forgets the final ÷ 2 step; A wrongly sets T = G; C is C + G combined.",
        },
      },
    ],
    structured: [
      {
        number: 1,
        paperCode: "0610/41 Extended Style",
        title: "Protein elements, monomers & root-nodule amino acid synthesis",
        stem: "Legume plants such as peas form root nodules containing nitrogen-fixing bacteria that help supply nitrogen compounds to the plant for protein synthesis.",
        image: "/books/biology-figures/ch4_41_protein.jpg",
        imageAlt: "Chain of different coloured amino acid subunits forming a protein molecule",
        totalMarks: 7,
        parts: [
          {
            label: "(a)",
            marks: 4,
            commandWord: "LIST",
            prompt: "List four chemical elements that are found in proteins.",
            markScheme: [
              "[B1] Carbon (C)",
              "[B1] Hydrogen (H)",
              "[B1] Oxygen (O)",
              "[B1] Nitrogen (N) (also accept Sulfur / S as 4th if N included)",
            ],
            finalAnswer: "Carbon, hydrogen, oxygen, and nitrogen.",
            deep: {
              inPlainEnglish: "Name the four signature elements inside every protein chain.",
              conceptFromZero: "Proteins share C, H, and O with carbohydrates and fats, plus Nitrogen (N) in every amino acid.",
              steps: [
                "Write the three organic base elements: Carbon, Hydrogen, Oxygen.",
                "Add the key protein element: Nitrogen.",
              ],
              watchOut: "Never write 'amino acids' or 'water' — the question specifically asks for chemical ELEMENTS!",
            },
          },
          {
            label: "(b)",
            marks: 3,
            commandWord: "DESCRIBE",
            prompt: "Describe how a student could test a crushed pea extract to show that it contains protein, stating the reagent and positive colour change.",
            markScheme: [
              "[B1] Add Biuret reagent (or potassium/sodium hydroxide + copper(II) sulfate)",
              "[B1] No heating required / shake gently at room temperature",
              "[B1] Colour changes from blue to purple / lilac / violet",
            ],
            finalAnswer: "Add Biuret reagent to the pea extract (cold, no heat) and shake; a positive colour change from blue to purple/lilac confirms protein.",
            deep: {
              inPlainEnglish: "Name the test, state no heat, and give BOTH starting and final colours.",
              conceptFromZero: "Biuret reagent detects peptide bonds joining amino acids in proteins.",
              steps: [
                "Name reagent: Biuret reagent.",
                "State starting colour (blue) → positive colour (purple/lilac).",
              ],
              watchOut: "Do NOT say 'heat in a water bath' — that's Benedict's test for reducing sugars!",
            },
          },
        ],
      },
      {
        number: 2,
        paperCode: "0610/42 Extended Style",
        title: "Comparing carbohydrates & describing the DNA double helix",
        stem: "Cells assemble both polysaccharides (such as starch, glycogen, and cellulose) and nucleic acids (DNA) from smaller molecular subunits.",
        image: "/books/biology-figures/ch4_42_dna.jpg",
        imageAlt: "DNA double helix showing two nucleotide strands linked by A-T and C-G base pairs",
        totalMarks: 7,
        parts: [
          {
            label: "(a)",
            marks: 3,
            commandWord: "STATE",
            prompt: "State the smaller subunit used to build starch, glycogen, and cellulose, and state ONE biological role of each of these three polysaccharides.",
            markScheme: [
              "[B1] Subunit: glucose",
              "[B1] Starch = energy store in plants; Glycogen = energy store in animals (liver/muscles)",
              "[B1] Cellulose = builds plant cell walls",
            ],
            finalAnswer: "Subunit: glucose. Starch stores energy in plants; glycogen stores energy in animals; cellulose builds plant cell walls.",
            deep: {
              inPlainEnglish: "All three giant carbs are made of glucose — only their chain shape and job differ.",
              conceptFromZero: "Plants store glucose as coiled starch and build cell walls with straight cellulose; animals store glucose as glycogen in liver and muscles.",
              steps: [
                "State monomer: glucose.",
                "Pair each polysaccharide with its organism & role.",
              ],
              watchOut: "Do not swap starch (plants) and glycogen (animals)!",
            },
          },
          {
            label: "(b)",
            marks: 4,
            commandWord: "DESCRIBE",
            prompt: "Describe the structure of a DNA molecule.",
            markScheme: [
              "[B1] Two strands coiled together to form a double helix",
              "[B1] Each strand is made of nucleotides containing bases",
              "[B1] Bonds between pairs of bases hold the two strands together",
              "[B1] Complementary base pairing: A always pairs with T, and C always pairs with G",
            ],
            finalAnswer: "DNA consists of two nucleotide strands coiled into a double helix; each strand contains bases (A, T, C, G), with bonds between complementary base pairs (A–T and C–G) holding the two strands together.",
            deep: {
              inPlainEnglish: "Hit all 4 Cambridge 0610 Supplement bullet points cleanly.",
              conceptFromZero: "Every 4-mark 'Describe the structure of DNA' question uses the exact same four syllabus bullets.",
              steps: [
                "Mention 2 strands + double helix.",
                "Mention bases on each strand.",
                "Mention bonds linking base pairs across strands.",
                "State A pairs with T, C pairs with G.",
              ],
              watchOut: "Never mention Uracil (U) — that is RNA, not DNA.",
            },
          },
        ],
      },
    ],
  },

  {
    chapterNumber: 5,
    objectiveId: "bio-ch5-enzymes",
    title: "Chapter 5 — Enzymes (Core & Extended)",
    studyListPages: "Mary Jones 4e · p. 83–91",
    syllabusCodes: "0610 · 5.1",
    sourceSummary: "Aligned with Cambridge 0610 Paper 2, 3 & 4 Extended (Enzymes Extended pack)",
    quickRules: [
      "Enzyme = protein functioning as a biological catalyst in all metabolic reactions (speeds up rate without being changed)",
      "Specificity = active site has a COMPLEMENTARY shape to its substrate → forms enzyme–substrate complex → products",
      "Temp rising → more kinetic energy → higher frequency of effective collisions → more ES complexes/sec",
      "Above optimum / extreme pH → DENATURED (active site permanently changes shape, no longer complementary). NEVER say 'dies'!",
    ],
    mcqs: [
      {
        number: 1,
        paperCode: "0610/21 Pattern",
        sourceLabel: "Enzyme definition",
        prompt: "Which row correctly describes an enzyme?",
        options: [
          { letter: "A", text: "Carbohydrate · used up during the reaction" },
          { letter: "B", text: "Lipid · speeds up reactions at any temperature" },
          { letter: "C", text: "Protein · biological catalyst not changed by the reaction" },
          { letter: "D", text: "Protein · living cell that dies above 60 °C" },
        ],
        correct: "C",
        explanation: "Enzymes are non-living protein molecules acting as biological catalysts that remain unchanged after catalysing metabolic reactions.",
        deep: {
          inPlainEnglish: "Check both halves: chemical family (protein) + catalyst rule (unchanged).",
          conceptFromZero: "Enzymes are folded amino acid chains (proteins). Because they are catalysts, they emerge intact and repeat the reaction thousands of times.",
          steps: [
            "Eliminate A (carbohydrate) and B (lipid).",
            "Eliminate D ('living cell / dies' — enzymes are molecules, never alive!).",
            "Confirm C.",
          ],
          whyRightAndWrong: "C is exact Cambridge phrasing. D is the #1 misconception examiners test.",
        },
      },
      {
        number: 2,
        paperCode: "0610/22 Pattern",
        sourceLabel: "Active site specificity",
        prompt: "Why does salivary amylase digest starch into maltose, but cannot digest egg-white protein?",
        options: [
          { letter: "A", text: "Protein molecules are smaller than starch molecules" },
          { letter: "B", text: "Amylase has an active site whose shape is complementary only to starch, not protein" },
          { letter: "C", text: "Saliva has pH 2 which denatures protein molecules" },
          { letter: "D", text: "Amylase is used up completely before reaching proteins" },
        ],
        correct: "B",
        explanation: "Enzyme specificity comes strictly from the complementary shape and fit between the active site and its specific substrate.",
        deep: {
          inPlainEnglish: "Lock-and-key: amylase's active site pocket only fits starch, never protein.",
          conceptFromZero: "Each enzyme's 3D amino acid fold creates one uniquely shaped active site. Only a substrate with a complementary shape can bind to form an enzyme–substrate complex.",
          steps: [
            "Look for 'active site' + 'complementary shape'.",
            "Select B.",
          ],
          whyRightAndWrong: "B gives the exact Extended syllabus explanation. Saliva is pH ~7 (not 2), and enzymes are never used up.",
        },
      },
      {
        number: 3,
        paperCode: "0610/22 Extended",
        sourceLabel: "Low temperature vs high temperature",
        prompt: "An enzyme solution is cooled to 2 °C for 30 minutes and then warmed back to its optimum of 37 °C. What happens to its rate of reaction?",
        options: [
          { letter: "A", text: "It stays zero because cold permanently denatured the active site" },
          { letter: "B", text: "It stays zero because the enzyme died in the cold" },
          { letter: "C", text: "It was very slow at 2 °C and returns to maximum rate at 37 °C" },
          { letter: "D", text: "It doubles compared to before cooling" },
        ],
        correct: "C",
        explanation: "Low temperature only reduces kinetic energy and collision frequency (reversible) — it does NOT denature the active site.",
        deep: {
          inPlainEnglish: "Freezing/chilling pauses traffic; boiling melts the road!",
          conceptFromZero: "At 2 °C the active site keeps its exact 3D shape; molecules just move slowly. Warming to 37 °C restores kinetic energy and full speed.",
          steps: [
            "Recall: cold = inactive (reversible), NOT denatured.",
            "Warming to optimum 37 °C restores maximum rate → C.",
          ],
          whyRightAndWrong: "C is right. A confuses chilling with overheating; B uses the forbidden word 'died'.",
        },
      },
      {
        number: 4,
        paperCode: "0610/23 Pattern",
        sourceLabel: "Inverted washing-powder graph",
        prompt: "A biological washing powder removes an egg stain in 45 min at 15 °C, 8 min at 35 °C, and 90 min at 60 °C. What is the optimum temperature?",
        options: [
          { letter: "A", text: "15 °C" },
          { letter: "B", text: "35 °C" },
          { letter: "C", text: "60 °C" },
          { letter: "D", text: "It has no optimum" },
        ],
        correct: "B",
        explanation: "Shortest time taken (8 min) = fastest reaction rate = optimum temperature (35 °C).",
        deep: {
          inPlainEnglish: "Faster enzyme = LESS time needed to clean the stain.",
          conceptFromZero: "Rate = 1 ÷ time. Whenever a table or graph measures 'time taken', the MINIMUM value marks the MAXIMUM enzyme activity!",
          steps: [
            "Compare times: 45 min (15 °C), 8 min (35 °C), 90 min (60 °C).",
            "Smallest time = 8 min → 35 °C (B).",
          ],
          whyRightAndWrong: "B is the fastest clean. C (90 min) is the slowest because the protease denatured at 60 °C!",
        },
      },
      {
        number: 5,
        paperCode: "0610/21 Extended",
        sourceLabel: "pH curve matching",
        prompt: "Enzyme X peaks at pH 2 and reaches zero by pH 6. Enzyme Y peaks at pH 8 and is inactive below pH 5. Where in the human body do X and Y act?",
        options: [
          { letter: "A", text: "X in small intestine · Y in stomach" },
          { letter: "B", text: "X in mouth · Y in stomach" },
          { letter: "C", text: "X in stomach · Y in small intestine" },
          { letter: "D", text: "X in colon · Y in oesophagus" },
        ],
        correct: "C",
        explanation: "The stomach is acidic (pH ~2 via HCl) for pepsin (X), while the duodenum/small intestine is alkaline (pH ~8 via bile/pancreatic juice) for trypsin/lipase (Y).",
        deep: {
          inPlainEnglish: "Match acidic pH 2 to the stomach and alkaline pH 8 to the small intestine.",
          conceptFromZero: "Hydrochloric acid keeps the stomach near pH 2; alkaline bile neutralises acid in the duodenum to create pH ~8.",
          steps: [
            "X optimum pH 2 → stomach (pepsin).",
            "Y optimum pH 8 → small intestine (trypsin/lipase).",
          ],
          whyRightAndWrong: "C matches both organs accurately. A reverses them.",
        },
      },
      {
        number: 6,
        paperCode: "0610/62 Paper 6",
        sourceLabel: "Lipase temperature practical",
        prompt: "In an experiment measuring how temperature affects lipase digesting milk fat, why are the milk tube and lipase tube left separately in each water bath for 5 minutes BEFORE mixing?",
        options: [
          { letter: "A", text: "To allow the lipase to denature first" },
          { letter: "B", text: "So both enzyme and substrate reach the exact target temperature before the reaction starts" },
          { letter: "C", text: "To evaporate the water from the milk" },
          { letter: "D", text: "To turn the thymolphthalein indicator acidic" },
        ],
        correct: "B",
        explanation: "Equilibrating tubes separately guarantees the entire timed reaction runs at the set water-bath temperature rather than warming up mid-measurement.",
        deep: {
          inPlainEnglish: "If you mix cold milk and cold lipase first, the reaction starts at room temperature instead of 40 °C!",
          conceptFromZero: "Controlling the independent variable accurately in Paper 6 means letting both solutions equilibrate separately before starting the stopwatch.",
          steps: [
            "Identify what happens if mixed immediately: temperature drifts during timing.",
            "Equilibrating separately ensures constant target temperature from t = 0 s → B.",
          ],
          whyRightAndWrong: "B is the standard Cambridge Paper 6 mark-scheme answer.",
        },
      },
    ],
    structured: [
      {
        number: 1,
        paperCode: "0610/41 Extended (from Enzymes Extended Q2)",
        title: "Interpreting a 3-enzyme pH graph (X, Y, Z)",
        stem: "Three digestive enzymes (X, Y, and Z) are tested across pH 0 to 12. Enzyme X peaks at pH 2 (active pH 1–7); Enzyme Y peaks at pH 7 (active pH 4–10); Enzyme Z peaks at pH 9 (active pH 6–12).",
        image: "/books/biology-figures/ch5_52_ph_graph.jpg",
        imageAlt: "Effect of pH on enzyme activity comparing acidic stomach protease at pH 2 with neutral enzymes around pH 7",
        totalMarks: 7,
        parts: [
          {
            label: "(a)",
            marks: 2,
            commandWord: "STATE",
            prompt: "State (i) the optimum pH of Enzyme Z, and (ii) ONE pH value at which BOTH enzymes X and Y are active.",
            markScheme: [
              "[B1] Optimum pH of Z = 9",
              "[B1] Any pH strictly between 4.5 and 6.5 (e.g. pH 5 or pH 6)",
            ],
            finalAnswer: "(i) pH 9; (ii) pH 5 (any value in the overlap 4.5–6.5).",
            deep: {
              inPlainEnglish: "Peak of Z gives optimum; overlap where BOTH X and Y are above zero gives the shared pH.",
              conceptFromZero: "An enzyme is active wherever its curve sits above the horizontal axis (activity > 0).",
              steps: [
                "Read Z's peak → pH 9.",
                "Find overlap of X (1–7) and Y (4–10) → 4 to 7 → pick cleanly inside (e.g. pH 5.5).",
              ],
              watchOut: "Do not pick pH 4 or pH 7 where one curve has just hit zero!",
            },
          },
          {
            label: "(b)",
            marks: 2,
            commandWord: "DESCRIBE",
            prompt: "Enzyme X is a protease. State its location and action in the human digestive system.",
            markScheme: [
              "[B1] Location: stomach",
              "[B1] Action: breaks down / digests proteins into polypeptides / amino acids",
            ],
            finalAnswer: "Location: stomach. Action: breaks down proteins into amino acids (polypeptides).",
            deep: {
              inPlainEnglish: "Optimum pH 2 immediately screams stomach protease (pepsin)!",
              conceptFromZero: "Hydrochloric acid in gastric juice gives the stomach an acidic pH ~2 tailored to pepsin.",
              steps: [
                "Link pH 2 → stomach.",
                "Link protease → breaks protein into amino acids.",
              ],
              watchOut: "Always name the SUBSTRATE (protein) AND PRODUCT (amino acids) for the action mark.",
            },
          },
          {
            label: "(c)",
            marks: 3,
            commandWord: "EXPLAIN",
            prompt: "Explain why Enzyme Y has zero activity at pH 2.",
            markScheme: [
              "[B1] pH 2 is far below / away from its optimum pH (7)",
              "[B1] Enzyme Y is denatured",
              "[B1] Active site changes shape so it is no longer complementary to the substrate (cannot form enzyme–substrate complexes)",
            ],
            finalAnswer: "pH 2 is far from Enzyme Y's optimum of pH 7, so the enzyme denatures: its active site changes shape and is no longer complementary to its substrate, preventing enzyme–substrate complexes from forming.",
            deep: {
              inPlainEnglish: "Use the 3-keyword chain: far from optimum → denatured → active site changes shape / no longer complementary.",
              conceptFromZero: "Extreme acidity disrupts chemical attractions holding the folded protein's 3D active site together.",
              steps: [
                "State pH 2 is far below optimum pH 7.",
                "State enzyme denatures.",
                "Link directly to active site shape change + loss of complementary fit.",
              ],
              watchOut: "Never say 'the acid kills the enzyme' — say **denatures**!",
            },
          },
        ],
      },
      {
        number: 2,
        paperCode: "0610/42 Extended (from Enzymes Extended Q3 & Q8)",
        title: "Temperature curve explanation & catalase action",
        stem: "Catalase is an enzyme found in living cells (such as liver and potato) that catalyses the breakdown of toxic hydrogen peroxide into water and oxygen. Its optimum temperature in humans is 37 °C and activity drops to zero by 60 °C.",
        image: "/books/biology-figures/ch5_52_temp_graph.jpg",
        imageAlt: "Effect of temperature on enzyme activity showing gradual rise to optimum near 37-40 C and sharp fall to zero",
        totalMarks: 6,
        parts: [
          {
            label: "(a)",
            marks: 4,
            commandWord: "EXPLAIN",
            prompt: "Explain the effect of increasing temperature from 15 °C to 60 °C on the rate of catalase activity.",
            markScheme: [
              "[B1] 15 °C → 37 °C: molecules gain more kinetic energy and move faster",
              "[B1] Higher frequency of effective collisions → more enzyme–substrate complexes formed per second",
              "[B1] Peak rate at optimum temperature (37 °C)",
              "[B1] Above 37 °C → 60 °C: enzyme denatures — active site permanently changes shape, no longer complementary to hydrogen peroxide, so rate falls to zero",
            ],
            finalAnswer: "From 15 °C to 37 °C (optimum), higher temperature increases kinetic energy, raising the frequency of effective collisions and enzyme–substrate complexes. Above 37 °C, catalase denatures: its active site changes shape and is no longer complementary to the substrate, so rate drops to zero at 60 °C.",
            deep: {
              inPlainEnglish: "Split your answer cleanly into TWO halves: BELOW optimum (collisions) and ABOVE optimum (denaturation).",
              conceptFromZero: "This is the single highest-frequency 4-mark question in all of IGCSE Biology 0610.",
              steps: [
                "Half 1 (15 → 37 °C): kinetic energy ↑ → faster movement → more frequent effective collisions → more ES complexes.",
                "Peak: 37 °C = optimum temperature.",
                "Half 2 (> 37 °C): denatured → active site changes shape → no longer complementary → rate falls to zero.",
              ],
              watchOut: "Never omit 'frequency of effective collisions' or 'active site no longer complementary' on Paper 4 Extended!",
            },
          },
          {
            label: "(b)",
            marks: 2,
            commandWord: "EXPLAIN",
            prompt: "Explain why catalase is described as being specific to hydrogen peroxide.",
            markScheme: [
              "[B1] Catalase has an active site with a specific 3D shape",
              "[B1] Only hydrogen peroxide has a complementary shape that fits into the active site to form an enzyme–substrate complex",
            ],
            finalAnswer: "Catalase has an active site with a specific shape that is complementary only to hydrogen peroxide, allowing only that substrate to bind and form an enzyme–substrate complex.",
            deep: {
              inPlainEnglish: "Connect specificity directly to complementary active-site geometry.",
              conceptFromZero: "Other molecules have different shapes and simply bounce off catalase's active site.",
              steps: [
                "Name 'active site' with a specific shape.",
                "State 'complementary shape and fit' to hydrogen peroxide only.",
              ],
              watchOut: "Avoid saying 'same shape' — always write **complementary shape**.",
            },
          },
        ],
      },
    ],
  },

  {
    chapterNumber: 6,
    objectiveId: "bio-ch6-plant",
    title: "Chapter 6 — Plant Nutrition (Core & Extended)",
    studyListPages: "Mary Jones 4e · p. 98–116",
    syllabusCodes: "0610 · 6.1 – 6.2",
    sourceSummary: "Aligned with Cambridge 0610 Paper 2, 4 & 6 (Photosynthesis, Leaf TS, Limiting Factors & Indicator)",
    quickRules: [
      "Balanced equation (Extended): 6CO₂ + 6H₂O —(light, chlorophyll)→ C₆H₁₂O₆ + 6O₂",
      "Mineral ions: Nitrate (NO₃⁻) → amino acids/proteins (stunted if missing); Magnesium (Mg²⁺) → chlorophyll (yellow leaves if missing)",
      "Leaf starch test: Boil in water → hot ethanol water bath (BUNSEN OFF!) → warm water rinse → iodine (blue-black)",
      "Hydrogencarbonate indicator: Bright light (low CO₂) = PURPLE  |  Balanced = RED  |  Dark (high CO₂) = YELLOW",
    ],
    mcqs: [
      {
        number: 1,
        paperCode: "0610/22 Extended",
        sourceLabel: "Balanced photosynthesis equation",
        prompt: "Which balanced chemical equation correctly represents photosynthesis?",
        options: [
          { letter: "A", text: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O" },
          { letter: "B", text: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂" },
          { letter: "C", text: "CO₂ + H₂O → C₆H₁₂O₆ + O₂" },
          { letter: "D", text: "6CO₂ + 12H₂O → C₆H₁₂O₆ + 12O₂" },
        ],
        correct: "B",
        explanation: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ has 6 C, 12 H, and 18 O on both sides.",
        deep: {
          inPlainEnglish: "Put a 6 in front of CO₂, H₂O, and O₂ — and keep raw materials on the LEFT!",
          conceptFromZero: "Photosynthesis uses carbon dioxide and water to build glucose and release oxygen.",
          steps: [
            "Check direction: CO₂ + H₂O on left (eliminates A, which is aerobic respiration!).",
            "Check atom balance: 6 C, 12 H, 18 O on both sides → B.",
          ],
          whyRightAndWrong: "B is balanced and in the right direction. A is respiration backwards; C is unbalanced; D has wrong H and O counts.",
        },
      },
      {
        number: 2,
        paperCode: "0610/21 Pattern",
        sourceLabel: "Carbohydrate transport vs storage",
        prompt: "In what form do plants mainly STORE carbohydrates inside cells, and in what form do they TRANSPORT carbohydrates through phloem?",
        options: [
          { letter: "A", text: "Store: glucose · Transport: starch" },
          { letter: "B", text: "Store: cellulose · Transport: glucose" },
          { letter: "C", text: "Store: starch · Transport: sucrose" },
          { letter: "D", text: "Store: sucrose · Transport: cellulose" },
        ],
        correct: "C",
        explanation: "Insoluble starch stores energy without upsetting osmosis; soluble sucrose travels through phloem tubes.",
        deep: {
          inPlainEnglish: "Remember: Starch = Storage (both start with ST!); Sucrose = Ships in phloem!",
          conceptFromZero: "Storage molecules must be insoluble so they stay put; transport molecules must dissolve cleanly in phloem sap.",
          steps: [
            "Storage → insoluble starch.",
            "Transport in phloem → soluble sucrose → C.",
          ],
          whyRightAndWrong: "C matches both roles. Cellulose builds cell walls, not energy stores or transport sap.",
        },
      },
      {
        number: 3,
        paperCode: "0610/23 Pattern",
        sourceLabel: "Leaf epidermis & chloroplasts",
        prompt: "Which cells in the epidermis of a dicotyledonous leaf contain chloroplasts?",
        options: [
          { letter: "A", text: "All upper epidermis cells only" },
          { letter: "B", text: "Guard cells only" },
          { letter: "C", text: "Waxy cuticle cells" },
          { letter: "D", text: "No cells in either epidermis" },
        ],
        correct: "B",
        explanation: "Ordinary upper and lower epidermal cells are transparent (no chloroplasts); ONLY paired guard cells in the epidermis contain chloroplasts.",
        deep: {
          inPlainEnglish: "Spot the famous exception in leaf anatomy: guard cells!",
          conceptFromZero: "Upper epidermal cells stay transparent so light reaches the palisade layer, while guard cells contain chloroplasts to supply energy/sugars that help open and close stomata.",
          steps: [
            "Recall ordinary epidermis = no chloroplasts.",
            "Recall guard cells sit in the epidermis AND contain chloroplasts → B.",
          ],
          whyRightAndWrong: "B is exact. D misses guard cells; C is wrong because the cuticle is a non-cellular waxy layer.",
        },
      },
      {
        number: 4,
        paperCode: "0610/22 Pattern",
        sourceLabel: "Starch leaf test safety",
        prompt: "During the starch test on a green leaf, why is the leaf heated in ethanol inside a hot water bath with the Bunsen flame turned OFF?",
        options: [
          { letter: "A", text: "To dissolve starch safely out of the leaf" },
          { letter: "B", text: "To dissolve chlorophyll safely because ethanol is flammable" },
          { letter: "C", text: "To make the waxy cuticle thicker" },
          { letter: "D", text: "To supply carbon dioxide for iodine" },
        ],
        correct: "B",
        explanation: "Hot ethanol dissolves out green chlorophyll so the iodine colour change is visible, and turning off the Bunsen prevents flammable ethanol vapour from catching fire.",
        deep: {
          inPlainEnglish: "Two jobs in one step: remove green pigment + prevent an ethanol fire!",
          conceptFromZero: "You cannot spot blue-black iodine on a dark green leaf, so chlorophyll must be dissolved in hot ethanol without an open flame nearby.",
          steps: [
            "Why ethanol? Dissolves green chlorophyll.",
            "Why flame OFF? Ethanol is flammable → B.",
          ],
          whyRightAndWrong: "B nails both reasons. Ethanol does NOT dissolve starch (starch stays locked in the leaf for iodine!).",
        },
      },
      {
        number: 5,
        paperCode: "0610/22 Extended",
        sourceLabel: "Hydrogencarbonate indicator",
        prompt: "A sealed boiling tube contains aquatic pondweed in red hydrogencarbonate indicator and is wrapped completely in black aluminium foil for 3 hours. What colour does the indicator turn, and why?",
        options: [
          { letter: "A", text: "Purple — photosynthesis removes CO₂" },
          { letter: "B", text: "Yellow — respiration releases CO₂ while photosynthesis stops" },
          { letter: "C", text: "Stays red — plants do not respire in the dark" },
          { letter: "D", text: "Blue-black — starch dissolves into the indicator" },
        ],
        correct: "B",
        explanation: "In darkness, photosynthesis stops but plant respiration continues, releasing CO₂ that acidifies the indicator from red to yellow.",
        deep: {
          inPlainEnglish: "Dark = Respiration ONLY = CO₂ builds up = acid = YELLOW.",
          conceptFromZero: "Hydrogencarbonate indicator turns yellow in high CO₂ (acidic), stays red at normal CO₂, and turns purple in low CO₂ (bright light).",
          steps: [
            "Black foil blocks all light → photosynthesis = 0.",
            "Plant still respires → releases CO₂ → higher CO₂ → yellow (B).",
          ],
          whyRightAndWrong: "B is right. A describes bright light; C forgets plants respire 24/7; D confuses indicator with iodine.",
        },
      },
      {
        number: 6,
        paperCode: "0610/21 Extended",
        sourceLabel: "Limiting factors plateau",
        prompt: "As light intensity increases at 20 °C and 0.04% CO₂, the rate of photosynthesis rises then levels off into a flat horizontal line. Adding extra CO₂ raises the flat line higher. What was the limiting factor on the first flat line?",
        options: [
          { letter: "A", text: "Light intensity" },
          { letter: "B", text: "Oxygen concentration" },
          { letter: "C", text: "Carbon dioxide concentration" },
          { letter: "D", text: "Water availability" },
        ],
        correct: "C",
        explanation: "Because increasing CO₂ directly raised the flat plateau rate, CO₂ concentration was the limiting factor on that plateau.",
        deep: {
          inPlainEnglish: "Whatever factor you add that makes the flat plateau jump UP was the bottleneck!",
          conceptFromZero: "On a flat horizontal line, the x-axis factor (light) is already in excess. Raising CO₂ increased the rate, proving CO₂ was in short supply.",
          steps: [
            "Flat line → x-axis (light) is NOT limiting.",
            "Adding CO₂ lifted the rate → CO₂ was limiting → C.",
          ],
          whyRightAndWrong: "C is proven directly by the experimental result. A only limits on the rising left slope.",
        },
      },
    ],
    structured: [
      {
        number: 1,
        paperCode: "0610/41 Style",
        title: "Leaf cross-section adaptations & mineral ion deficiencies",
        stem: "Figure 6.11 shows a transverse section through a dicotyledonous leaf adapted for high rates of photosynthesis.",
        image: "/books/biology-figures/ch6_62_leaf_ts.jpg",
        imageAlt: "Transverse section through a dicotyledonous leaf showing cuticle, epidermis, palisade, spongy mesophyll, vascular bundle, and stomata",
        totalMarks: 7,
        parts: [
          {
            label: "(a)",
            marks: 3,
            commandWord: "EXPLAIN",
            prompt: "Explain how THREE named internal structures in the leaf cross-section adapt the leaf for photosynthesis.",
            markScheme: [
              "[B1] Palisade mesophyll: tall cells near upper surface packed with chloroplasts to absorb maximum light",
              "[B1] Spongy mesophyll / air spaces: loose cells with air spaces allow rapid diffusion of CO₂ to cells",
              "[B1] Upper epidermis / waxy cuticle: transparent so light passes through (cuticle reduces water loss) OR Xylem brings water / Stomata allow CO₂ entry",
            ],
            finalAnswer: "Palisade mesophyll cells contain many chloroplasts near the top to absorb maximum light; spongy mesophyll has large air spaces for rapid CO₂ diffusion; xylem vessels bring water from roots to mesophyll cells.",
            deep: {
              inPlainEnglish: "Pick your 3 easiest layers and give STRUCTURE + FUNCTION for every single one.",
              conceptFromZero: "Examiners award marks only when you connect what the layer looks like to how it helps photosynthesis.",
              steps: [
                "Palisade → packed with chloroplasts near top → maximum light absorption.",
                "Spongy → interconnected air spaces → rapid CO₂ diffusion.",
                "Xylem (or cuticle/upper epidermis) → supplies water (or transparent to let light through).",
              ],
              watchOut: "Never just list layer names without explaining HOW each helps photosynthesis!",
            },
          },
          {
            label: "(b)",
            marks: 4,
            commandWord: "EXPLAIN",
            prompt: "A plant grows in soil lacking both nitrate ions and magnesium ions. Explain the effect of each deficiency on the plant.",
            markScheme: [
              "[B1] Nitrate ions are needed to make amino acids / proteins",
              "[B1] Lack of nitrate causes stunted / poor growth",
              "[B1] Magnesium ions are needed to make chlorophyll",
              "[B1] Lack of magnesium causes yellow leaves (chlorosis) / less light absorbed → less photosynthesis",
            ],
            finalAnswer: "Nitrate ions are needed to make amino acids and proteins, so deficiency causes stunted growth. Magnesium ions are needed to make chlorophyll, so deficiency causes yellow leaves and reduced photosynthesis.",
            deep: {
              inPlainEnglish: "Pair each ion with (1) what molecule it builds, and (2) the visible symptom.",
              conceptFromZero: "Glucose has only C, H, O — plants need soil N for proteins and soil Mg for green chlorophyll.",
              steps: [
                "Nitrate → amino acids/proteins → stunted growth.",
                "Magnesium → chlorophyll → yellow leaves (chlorosis) & less photosynthesis.",
              ],
              watchOut: "Do NOT swap nitrate and magnesium!",
            },
          },
        ],
      },
      {
        number: 2,
        paperCode: "0610/42 Extended Style",
        title: "Dual-curve limiting factor graph & glasshouse optimisation",
        stem: "Students measured the rate of photosynthesis of aquatic pondweed at 20 °C under two carbon dioxide concentrations: Curve A (0.04% CO₂) levelled off at 14 bubbles/min; Curve B (0.4% CO₂) rose higher and levelled off at 28 bubbles/min.",
        image: "/books/biology-figures/ch6_63_dual_graph.jpg",
        imageAlt: "Dual limiting factor graph comparing low and high CO2 concentration across increasing light intensity",
        totalMarks: 6,
        parts: [
          {
            label: "(a)",
            marks: 2,
            commandWord: "DEFINE",
            prompt: "Define the term limiting factor.",
            markScheme: [
              "[B1] Something present in the environment in such short supply",
              "[B1] That it restricts life processes (or restricts the rate of a reaction / photosynthesis)",
            ],
            finalAnswer: "Something present in the environment in such short supply that it restricts life processes.",
            deep: {
              inPlainEnglish: "Learn this 1-sentence Cambridge syllabus definition word-for-word.",
              conceptFromZero: "Even if all other inputs are plentiful, whichever single input is scarcest caps the overall rate.",
              steps: [
                "Write 'present in the environment in such short supply'.",
                "Finish with 'that it restricts life processes'.",
              ],
              watchOut: "Don't just give an example like 'light' when asked to DEFINE the term!",
            },
          },
          {
            label: "(b)",
            marks: 4,
            commandWord: "EXPLAIN",
            prompt: "Using the graph, explain what limits photosynthesis (i) on the rising part of Curve A, (ii) on the flat plateau of Curve A, and (iii) suggest ONE factor limiting the flat plateau of Curve B.",
            markScheme: [
              "[B1] (i) Light intensity is limiting because increasing light directly increases the rate",
              "[B1] (ii) Carbon dioxide concentration is limiting on Curve A's plateau",
              "[B1] Evidence: raising CO₂ from 0.04% to 0.4% (Curve B) doubled the plateau rate to 28 bubbles/min",
              "[B1] (iii) Temperature (limiting photosynthetic enzyme activity)",
            ],
            finalAnswer: "(i) Light intensity (rate climbs as light increases). (ii) CO₂ concentration — proven because raising CO₂ from 0.04% to 0.4% lifted the plateau from 14 to 28 bubbles/min. (iii) Temperature.",
            deep: {
              inPlainEnglish: "Slope = x-axis factor; Curve A plateau = CO₂ (proven by Curve B!); Curve B plateau = Temperature.",
              conceptFromZero: "Comparing two curves vertically at the same light intensity isolates the exact variable that changed between them.",
              steps: [
                "Rising slope → light intensity.",
                "Curve A plateau → CO₂ (quote Curve B jump from 14 → 28).",
                "Curve B plateau (plenty of light + plenty of CO₂) → temperature.",
              ],
              watchOut: "Always quote the evidence from Curve B when justifying why CO₂ limited Curve A!",
            },
          },
        ],
      },
    ],
  },

  {
    chapterNumber: 7,
    objectiveId: "bio-ch7-human",
    title: "Chapter 7 — Human Nutrition (Core & Extended)",
    studyListPages: "Mary Jones 4e · p. 127–142",
    syllabusCodes: "0610 · 7.1 – 7.5",
    sourceSummary: "Aligned with Cambridge 0610 Paper 2, 3 & 4 Extended (Human Nutrition Extended pack)",
    quickRules: [
      "Deficiencies: Vitamin C → Scurvy  |  Vitamin D / Calcium → Rickets  |  Iron → Anaemia  |  No Fibre → Constipation",
      "Bile (made in LIVER, stored in GALL BLADDER, NOT an enzyme!): (1) emulsifies fats (physical), (2) neutralises stomach HCl",
      "Enzymes: Amylase (starch→maltose), Maltase on epithelium (maltose→glucose), Pepsin pH 2 & Trypsin pH 8 (protein→amino acids), Lipase (fat→fatty acids + glycerol)",
      "Villi (ileum): microvilli huge SA, 1-cell-thick epithelium, capillaries (glucose/amino acids → hepatic portal vein), lacteal (fatty acids + glycerol)",
    ],
    mcqs: [
      {
        number: 1,
        paperCode: "0610/21 Pattern",
        sourceLabel: "Deficiency diseases",
        prompt: "Which row correctly pairs a nutrient deficiency with its disease or symptom?",
        options: [
          { letter: "A", text: "Vitamin C → Rickets" },
          { letter: "B", text: "Vitamin D → Scurvy" },
          { letter: "C", text: "Iron → Anaemia (low haemoglobin)" },
          { letter: "D", text: "Calcium → Constipation" },
        ],
        correct: "C",
        explanation: "Iron is required to build haemoglobin in red blood cells, so iron deficiency causes anaemia.",
        deep: {
          inPlainEnglish: "Check the classic vitamin/mineral pair-ups without swapping C and D!",
          conceptFromZero: "Vitamin C prevents scurvy; Vitamin D & calcium prevent rickets; iron prevents anaemia; fibre prevents constipation.",
          steps: [
            "A & B swapped Vitamin C (scurvy) and Vitamin D (rickets).",
            "D confuses calcium (bones) with fibre (constipation).",
            "C correctly links Iron → haemoglobin → anaemia.",
          ],
          whyRightAndWrong: "C is the only accurate pair.",
        },
      },
      {
        number: 2,
        paperCode: "0610/22 Pattern",
        sourceLabel: "Alimentary canal vs associated organs",
        prompt: "Through which pair of organs does food NEVER pass?",
        options: [
          { letter: "A", text: "Oesophagus and duodenum" },
          { letter: "B", text: "Liver and pancreas" },
          { letter: "C", text: "Stomach and ileum" },
          { letter: "D", text: "Colon and rectum" },
        ],
        correct: "B",
        explanation: "The liver and pancreas are associated organs that pour bile and pancreatic juice into the duodenum via ducts — food stays inside the alimentary canal.",
        deep: {
          inPlainEnglish: "Separate the food tube from the side glands!",
          conceptFromZero: "Food travels only through mouth → oesophagus → stomach → duodenum → ileum → colon → rectum → anus. It NEVER enters salivary glands, liver, gall bladder, or pancreas.",
          steps: [
            "Check each pair: A, C, D are all parts of the hollow alimentary canal.",
            "B (liver & pancreas) are external glands → B.",
          ],
          whyRightAndWrong: "B is correct. All other pairs carry food directly.",
        },
      },
      {
        number: 3,
        paperCode: "0610/22 Extended",
        sourceLabel: "Role of bile",
        prompt: "Which statement accurately describes the role of bile in human digestion?",
        options: [
          { letter: "A", text: "Bile is an enzyme made by the gall bladder that digests fats into fatty acids" },
          { letter: "B", text: "Bile is an alkaline liquid made in the liver that neutralises stomach acid and emulsifies fats" },
          { letter: "C", text: "Bile is an acid secreted by the stomach to kill bacteria" },
          { letter: "D", text: "Bile digests maltose into glucose on the ileum epithelium" },
        ],
        correct: "B",
        explanation: "Bile is made in the liver (stored in the gall bladder), is NOT an enzyme, neutralises acidic chyme from the stomach, and emulsifies fats into small droplets.",
        deep: {
          inPlainEnglish: "Spot BOTH bile traps: liver makes it (not gall bladder), and it EMULSIFIES (never chemically digests!).",
          conceptFromZero: "Bile breaks large fat globs into tiny droplets (physical digestion) and provides an alkaline duodenum pH for pancreatic enzymes.",
          steps: [
            "Reject A ('enzyme' + 'gall bladder makes' + 'digests into fatty acids' = 3 errors!).",
            "Reject C (that's HCl) and D (that's maltase).",
            "Confirm B.",
          ],
          whyRightAndWrong: "B has every detail 100% right.",
        },
      },
      {
        number: 4,
        paperCode: "0610/23 Extended",
        sourceLabel: "Two-step starch digestion",
        prompt: "Where does maltase act, and what reaction does it catalyse?",
        options: [
          { letter: "A", text: "Mouth · starch → maltose" },
          { letter: "B", text: "Stomach · protein → amino acids" },
          { letter: "C", text: "Membranes of the small-intestine epithelium · maltose → glucose" },
          { letter: "D", text: "Pancreas · fats → fatty acids + glycerol" },
        ],
        correct: "C",
        explanation: "Per 0610 Extended syllabus 7.4.6(b), maltase breaks down maltose to glucose on the membranes of the epithelium lining the small intestine.",
        deep: {
          inPlainEnglish: "Amylase finishes at maltose; maltase on the microvilli membrane finishes maltose → glucose!",
          conceptFromZero: "Starch digestion is a two-enzyme relay: amylase (mouth & duodenum) makes maltose, then membrane-bound maltase makes absorbable glucose.",
          steps: [
            "Match enzyme name: malt-ase acts on malt-ose → glucose.",
            "Locate site: epithelial membranes of the small intestine → C.",
          ],
          whyRightAndWrong: "C matches syllabus 7.4.6 word-for-word.",
        },
      },
      {
        number: 5,
        paperCode: "0610/21 Extended",
        sourceLabel: "Villus absorption plumbing",
        prompt: "Inside a villus of the ileum, which vessels transport (1) absorbed glucose and amino acids, and (2) absorbed fatty acids and glycerol?",
        options: [
          { letter: "A", text: "(1) Lacteal · (2) Blood capillaries" },
          { letter: "B", text: "(1) Blood capillaries · (2) Lacteal" },
          { letter: "C", text: "(1) Bile duct · (2) Hepatic portal vein" },
          { letter: "D", text: "(1) Pancreatic duct · (2) Lacteal" },
        ],
        correct: "B",
        explanation: "Water-soluble glucose and amino acids diffuse into blood capillaries (→ hepatic portal vein → liver); lipids (fatty acids & glycerol) enter the central lacteal.",
        deep: {
          inPlainEnglish: "Sugars & amino acids → Blood capillaries; Fats → Lacteal (think L for Lipids & Lacteal!).",
          conceptFromZero: "Each villus has an outer network of blood capillaries wrapping around a single central lymph vessel (lacteal).",
          steps: [
            "Glucose & amino acids → blood capillaries.",
            "Fatty acids & glycerol (lipids) → lacteal → B.",
          ],
          whyRightAndWrong: "B is exact. A swaps the two vessels.",
        },
      },
      {
        number: 6,
        paperCode: "0610/22 Pattern",
        sourceLabel: "Water absorption site",
        prompt: "Where in the human alimentary canal is MOST water absorbed?",
        options: [
          { letter: "A", text: "Stomach" },
          { letter: "B", text: "Oesophagus" },
          { letter: "C", text: "Small intestine" },
          { letter: "D", text: "Rectum" },
        ],
        correct: "C",
        explanation: "Syllabus 7.5.2 explicitly states: most water is absorbed from the small intestine, and some remaining water is also absorbed from the colon.",
        deep: {
          inPlainEnglish: "Watch out for the common trap! The colon absorbs SOME water, but the SMALL INTESTINE absorbs MOST of it!",
          conceptFromZero: "Because the small intestine is hugely long and lined with villi, the vast majority of water (plus digestive juices) is reabsorbed right there before residues even reach the colon.",
          steps: [
            "Recall 0610 7.5.2: MOST water = small intestine; SOME water = colon.",
            "Pick C.",
          ],
          whyRightAndWrong: "C is the exact syllabus answer. Many students mistakenly pick colon or rectum!",
        },
      },
    ],
    structured: [
      {
        number: 1,
        paperCode: "0610/41 Style (from Human Nutrition Extended Q2 & Q3)",
        title: "Balanced diet, calcium needs, scurvy vs rickets & fibre",
        stem: "Recommended daily calcium intake is 500 mg (ages 0–3), 800 mg (ages 4–8), 1300 mg (ages 9–18), 1000 mg (ages 19–50), and 1200 mg (ages 51+).",
        image: "/books/biology-figures/ch7_71_energy_chart.jpg",
        imageAlt: "Bar chart comparing daily energy requirements by age, sex, and pregnancy",
        totalMarks: 7,
        parts: [
          {
            label: "(a)",
            marks: 2,
            commandWord: "SUGGEST",
            prompt: "Suggest why teenagers aged 9–18 have the highest recommended daily calcium intake (1300 mg/day).",
            markScheme: [
              "[B1] Calcium is needed for building strong bones and teeth",
              "[B1] Teenagers are undergoing rapid growth / bone development (puberty growth spurt)",
            ],
            finalAnswer: "Teenagers are growing rapidly and building adult bone mass and teeth, which require large amounts of calcium.",
            deep: {
              inPlainEnglish: "Connect calcium's job (bones/teeth) to teenagers' rapid growth.",
              conceptFromZero: "Bone mineralisation peaks during the adolescent growth spurt, demanding maximum calcium (and vitamin D to absorb it).",
              steps: [
                "State calcium's biological role: strong bones and teeth.",
                "Link to age 9–18: rapid skeletal growth.",
              ],
              watchOut: "Always mention BOTH the role of calcium AND the rapid growth of teenagers for 2/2.",
            },
          },
          {
            label: "(b)",
            marks: 2,
            commandWord: "STATE",
            prompt: "State the specific vitamin deficiency that causes (i) scurvy and (ii) rickets.",
            markScheme: [
              "[B1] (i) Vitamin C",
              "[B1] (ii) Vitamin D",
            ],
            finalAnswer: "(i) Vitamin C; (ii) Vitamin D.",
            deep: {
              inPlainEnglish: "C = Scurvy (citrus fruits); D = Rickets (sunlight & bones).",
              conceptFromZero: "Both are core syllabus 7.1.3 facts.",
              steps: [
                "Scurvy → Vitamin C.",
                "Rickets → Vitamin D.",
              ],
              watchOut: "Do not confuse Vitamin C and Vitamin D!",
            },
          },
          {
            label: "(c)",
            marks: 3,
            commandWord: "DESCRIBE",
            prompt: "State ONE dietary source of fibre and describe the importance of fibre in the human diet.",
            markScheme: [
              "[B1] Any valid plant source: fruit, vegetables, wholemeal bread, beans, oats",
              "[B1] Adds bulk to food in the alimentary canal, stimulating peristalsis (muscle contractions)",
              "[B1] Keeps food moving along the gut and prevents constipation",
            ],
            finalAnswer: "Source: wholemeal bread (or fruit/vegetables/beans). Fibre adds bulk to stimulate peristalsis along the alimentary canal, preventing constipation.",
            deep: {
              inPlainEnglish: "Plant food source + adds bulk/peristalsis + prevents constipation.",
              conceptFromZero: "Dietary fibre is indigestible plant cellulose that gives gut muscles something firm to push against.",
              steps: [
                "Give a concrete plant source.",
                "Mention stimulating peristalsis.",
                "Mention preventing constipation.",
              ],
              watchOut: "Never say fibre provides energy!",
            },
          },
        ],
      },
      {
        number: 2,
        paperCode: "0610/42 Extended Style",
        title: "Digestion of fats & adaptations of the ileum villus",
        stem: "Figure 7.14 shows the structure of a single villus lining the small intestine (ileum), where digested nutrients are absorbed rapidly into the body.",
        image: "/books/biology-figures/ch7_74_villus_diagram.jpg",
        imageAlt: "Structure of a villus showing one-cell-thick epithelium, microvilli, blood capillaries, hepatic portal vein, and central lacteal",
        totalMarks: 7,
        parts: [
          {
            label: "(a)",
            marks: 3,
            commandWord: "EXPLAIN",
            prompt: "Explain how bile and lipase together digest a fatty meal in the duodenum.",
            markScheme: [
              "[B1] Bile neutralises acidic stomach chyme / provides optimum alkaline pH for lipase",
              "[B1] Bile physically emulsifies large fat droplets into smaller droplets, increasing surface area",
              "[B1] Lipase chemically breaks down fats into fatty acids and glycerol",
            ],
            finalAnswer: "Alkaline bile neutralises stomach acid to create optimum pH and emulsifies large fat globules into tiny droplets (increasing surface area); lipase then chemically breaks fats into fatty acids and glycerol.",
            deep: {
              inPlainEnglish: "Cover all three beats: neutralise acid + emulsify for surface area + lipase → fatty acids & glycerol.",
              conceptFromZero: "Bile prepares the fat physically and sets the pH; lipase actually breaks the chemical bonds.",
              steps: [
                "Bile job 1: alkaline neutralisation of stomach acid.",
                "Bile job 2: physical emulsification → larger surface area.",
                "Lipase job: chemical digestion → fatty acids + glycerol.",
              ],
              watchOut: "Never write 'bile breaks fat into fatty acids' — only LIPASE does that!",
            },
          },
          {
            label: "(b)",
            marks: 4,
            commandWord: "EXPLAIN",
            prompt: "Explain FOUR ways in which the structure of a villus is adapted for rapid absorption of digested food.",
            markScheme: [
              "[B1] Villi and microvilli provide a very large internal surface area",
              "[B1] Epithelium is one cell thick, giving a very short diffusion distance",
              "[B1] Dense blood capillary network carries away glucose and amino acids, maintaining a steep concentration gradient",
              "[B1] Central lacteal absorbs and transports fatty acids and glycerol",
            ],
            finalAnswer: "Villi and microvilli create a huge surface area; the one-cell-thick epithelium gives a short diffusion distance; dense capillaries carry away glucose and amino acids to maintain a steep concentration gradient; the central lacteal absorbs fatty acids and glycerol.",
            deep: {
              inPlainEnglish: "Remember the 4-part villus checklist: Surface area + 1-cell thin + Capillaries (gradient) + Lacteal (fats).",
              conceptFromZero: "Every feature of the villus solves a physics problem of diffusion: bigger area, shorter distance, steeper gradient.",
              steps: [
                "Microvilli → huge surface area.",
                "One-cell-thick epithelium → short diffusion distance.",
                "Dense capillaries → maintain concentration gradient (glucose/amino acids).",
                "Lacteal → absorbs fatty acids & glycerol.",
              ],
              watchOut: "Never say 'cell wall is one cell thick' — animal epithelial cells have NO cell wall! Say 'epithelium / wall of the villus is one cell thick'.",
            },
          },
        ],
      },
    ],
  },
];

export function getBiologyChapterWorksheet(chapterNumber: number): BioChapterWorksheet | undefined {
  return BIOLOGY_CHAPTER_WORKSHEETS.find((w) => w.chapterNumber === chapterNumber);
}

export function biologyWorksheetTotalMarks(ws: BioChapterWorksheet): number {
  return ws.mcqs.length + ws.structured.reduce((sum, q) => sum + q.totalMarks, 0);
}

/**
 * Approved server-side Fish Audio narration passage for Biology worksheet items.
 * Matches lessonId format `bio-ws-<chapter>-mcq-<num>` or `bio-ws-<chapter>-s-<num>`.
 */
export function biologyWorksheetPassage(lessonId: string, step = 0): string {
  const mcqMatch = /^bio-ws-(\d+)-mcq-(\d+)$/.exec(lessonId);
  if (mcqMatch) {
    const ws = getBiologyChapterWorksheet(Number(mcqMatch[1]));
    const q = ws?.mcqs.find((m) => m.number === Number(mcqMatch[2]));
    if (!q) return "";
    if (step === 0) {
      return `Chapter ${ws!.chapterNumber} Question ${q.number}. ${q.prompt} ${q.options.map((o) => `${o.letter}: ${o.text}.`).join(" ")}`;
    }
    if (step === 1) {
      return `Worked solution for Question ${q.number}. The correct answer is ${q.correct}. ${q.deep.inPlainEnglish} ${q.deep.conceptFromZero} ${q.deep.whyRightAndWrong}`;
    }
    return "";
  }
  const sMatch = /^bio-ws-(\d+)-s-(\d+)$/.exec(lessonId);
  if (sMatch) {
    const ws = getBiologyChapterWorksheet(Number(sMatch[1]));
    const sq = ws?.structured.find((s) => s.number === Number(sMatch[2]));
    if (!sq) return "";
    if (step === 0) {
      return `Chapter ${ws!.chapterNumber} Structured Question ${sq.number}: ${sq.title}. ${sq.stem}`;
    }
    const part = sq.parts[step - 1];
    if (!part) return "";
    return `Part ${part.label}, worth ${part.marks} marks. ${part.prompt} ${part.deep.inPlainEnglish} ${part.deep.conceptFromZero} Model answer: ${part.finalAnswer}`;
  }
  return "";
}
