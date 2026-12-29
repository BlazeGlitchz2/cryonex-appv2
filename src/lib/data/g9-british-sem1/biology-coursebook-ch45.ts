import type { BioChapterGuide } from "./biology-coursebook-types";

export const BIOLOGY_CH4_AND_CH5: Record<string, BioChapterGuide> = {
  "bio-ch4-molecules": {
    id: "bio-ch4-molecules",
    chapterNumber: 4,
    title: "Biological molecules",
    pages: "p. 68–77",
    syllabusCode: "4.1",
    studyMinutes: 35,
    chapterAudioScript:
      "Chapter 4: Biological molecules. Living cells are mostly water, plus three giant organic building families — carbohydrates, lipids, and proteins — alongside DNA, which holds the genetic code. Every large biological molecule is assembled from smaller subunits: glucose builds starch, glycogen, and cellulose; one glycerol and three fatty acids build fats and oils; and twenty different amino acids fold into proteins. To detect invisible nutrients in food, Cambridge exams test five colour-change reagents: iodine turns blue-black with starch; heated Benedict's turns brick-red with reducing sugars; cold Biuret turns purple with protein; ethanol poured into water forms a cloudy white emulsion with fats; and purple DCPIP turns colourless with vitamin C. Finally, in the Extended syllabus, DNA is a double helix of two nucleotide strands joined across the middle by complementary base pairs: A always pairs with T, and C always pairs with G.",
    coreObjectives: [
      "List the chemical elements that make up carbohydrates (C, H, O), fats and oils (C, H, O), and proteins (C, H, O, N)",
      "State how large biological molecules are built from smaller subunits: starch, glycogen, and cellulose from glucose; proteins from amino acids; fats and oils from fatty acids and glycerol",
      "Describe the exact method, conditions, and colour changes for the 5 food tests: iodine (starch), Benedict's (reducing sugars), biuret (proteins), ethanol emulsion (fats and oils), and DCPIP (vitamin C)",
    ],
    extendedObjectives: [
      "Describe the structure of a DNA molecule: two strands coiled together to form a double helix, each strand made of nucleotides containing bases, with bonds between pairs of bases holding the two strands together",
      "State the complementary base-pairing rule: A always pairs with T, and C always pairs with G (and calculate missing base percentages from one given base)",
    ],
    gettingStarted: {
      hookTitle: "You are 70% water — so what makes up the rest of a living organism?",
      story:
        "If you dried out every drop of water in your body, almost everything left behind belongs to just three organic families: **carbohydrates** (quick fuel and plant walls), **lipids** (dense energy reserves and cell membranes), and **proteins** (muscles, enzymes, haemoglobin, and antibodies) — plus **DNA**, the master recipe book tucked inside every nucleus. Even better: you don't need an electron microscope to find these molecules inside real food — five simple chemical colour tests reveal them in seconds!",
      takeaway:
        "Master two things in Chapter 4 and you lock in almost every mark: (1) Which elements and tiny monomers build each big molecule, and (2) All 5 food-test reagents, heating rules, and exact starting-to-final colour changes.",
    },
    sections: [
      {
        section: "4.1",
        title: "Carbohydrates, fats and proteins",
        audioScript:
          "Section 4.1: Carbohydrates, fats, and proteins. First, carbohydrates contain carbon, hydrogen, and oxygen. Simple sugars like glucose are small hexagonal rings that dissolve in water and release energy in respiration. Plants link thousands of glucose rings into coiled chains of starch to store energy, and into straight tough chains of cellulose to build cell walls. Animals link glucose into glycogen, stored in the liver and muscles. Test for starch with orange-brown iodine solution, which turns blue-black immediately. Test for reducing sugars like glucose by adding blue Benedict's solution and heating in an 80 degrees Celsius water bath: a positive result shifts through green, yellow, and orange to a brick-red precipitate. Second, fats and oils are lipids, also made of carbon, hydrogen, and oxygen, with much less oxygen than carbohydrates. One fat molecule joins one glycerol to three fatty acids. Lipids do not dissolve in water, so for the ethanol emulsion test, shake the food with ethanol first, then pour the liquid into cold distilled water — a cloudy white emulsion shows lipid is present. Third, proteins contain carbon, hydrogen, oxygen, and nitrogen, built from long chains of twenty different amino acids folded into unique 3D shapes. Add cold blue Biuret reagent to test for protein — it turns lilac or purple. Finally, test for vitamin C using blue-purple DCPIP solution: vitamin C decolourises DCPIP until it turns completely colourless.",
        easyHook:
          "Think of large biological molecules like LEGO models: glucose, fatty acids, glycerol, and amino acids are the tiny bricks, and cells snap them together into starch, fats, and proteins — all floating inside water, life's universal solvent.",
        stepChain: {
          title: "Monomer → Polymer Map · Memorise in 10 Seconds",
          steps: [
            { label: "Carbohydrates (C, H, O)", detail: "Many hexagonal glucose rings → Starch (plant store), Glycogen (animal liver store), Cellulose (straight plant cell walls)." },
            { label: "Lipids / Fats & Oils (C, H, O)", detail: "1 Glycerol + 3 Fatty acids → energy reserve, cell membranes & thermal insulation (insoluble in water, dissolves in ethanol)." },
            { label: "Proteins (C, H, O, N)", detail: "Long folded chains of 20 different amino acids → enzymes, antibodies, haemoglobin & keratin." },
            { label: "Water (H₂O · ~70% of cells)", detail: "Solvent so reactants dissolve and collide inside cytoplasm, blood plasma, and plant xylem." },
          ],
        },
        swatchCard: {
          title: "The 5 Cambridge Food Tests · Visual Colour-Change Cheat Strip",
          subtitle: "Exam rule: ALWAYS state BOTH the starting reagent colour and the positive final colour (plus heat for Benedict's!).",
          items: [
            {
              label: "Starch",
              reagent: "Iodine solution",
              condition: "Cold (room temp)",
              fromColorName: "Orange-brown",
              fromHex: "#B45309",
              toColorName: "Blue-black",
              toHex: "#172038",
              note: "Instant colour change on potato, bread, or boiled destarched leaves.",
            },
            {
              label: "Reducing sugars (glucose)",
              reagent: "Benedict's solution",
              condition: "HEAT in 80 °C water bath",
              fromColorName: "Blue",
              fromHex: "#2563EB",
              toColorName: "Green → Orange → Brick-red",
              toHex: "#C2410C",
              note: "Colour shows concentration: green (low) → yellow → orange → brick-red precipitate (high).",
            },
            {
              label: "Proteins",
              reagent: "Biuret reagent",
              condition: "Cold (no heat)",
              fromColorName: "Pale blue",
              fromHex: "#3B82F6",
              toColorName: "Lilac / Purple",
              toHex: "#7C3AED",
              note: "Detects peptide bonds linking amino acids together.",
            },
            {
              label: "Fats & oils (lipids)",
              reagent: "Ethanol + cold water",
              condition: "Shake in ethanol → pour into water",
              fromColorName: "Clear colourless",
              fromHex: "#E2E8F0",
              toColorName: "Cloudy milky-white emulsion",
              toHex: "#F8FAFC",
              note: "Lipids dissolve in ethanol, then form tiny suspended droplets (emulsion) in water.",
            },
            {
              label: "Vitamin C",
              reagent: "DCPIP solution",
              condition: "Cold · add drop-by-drop",
              fromColorName: "Blue / Purple",
              fromHex: "#4338CA",
              toColorName: "Colourless",
              toHex: "#F1F5F9",
              note: "Fewer drops needed to decolourise DCPIP = HIGHER vitamin C concentration!",
            },
          ],
        },
        subheadings: {
          0: "Carbohydrates: simple sugars (glucose) vs giant chains (starch, glycogen, cellulose)",
          1: "Testing for carbohydrates: Iodine (starch) & Benedict's (reducing sugars)",
          2: "Fats and oils (lipids): structure, insulation & the ethanol emulsion test",
          3: "Proteins (C, H, O, N): 20 amino acids, Biuret test & DCPIP for vitamin C",
          4: "Why Water (70% of your body) is essential for every reaction",
        },
        explain: [
          "**Carbohydrates** are built from just three chemical elements: **carbon (C), hydrogen (H), and oxygen (O)**. The simplest carbohydrates are **sugars** such as **glucose** (`C₆H₁₂O₆`), which are small hexagonal molecules that dissolve in water, taste sweet, and are used directly in **respiration** to release energy. Cells join hundreds of glucose hexagons end-to-end into three huge insoluble polysaccharides: **(1) Starch** (coiled spiral energy store inside plant cells), **(2) Glycogen** (energy store inside animal liver and muscle cells), and **(3) Cellulose** (straight tough chains forming plant cell walls). Notice **WHY** storage carbs must be **insoluble**: if a potato stored soluble glucose instead of insoluble starch, water would rush in by osmosis and burst the cells — and glucose would diffuse away!",
          "Because starch and glucose look identical when dissolved or mashed in food, biologists use two separate chemical tests. For **starch**, add a few drops of **iodine solution** (cold): if starch is present, the **orange-brown** iodine turns **blue-black** immediately. For **reducing sugars** (such as glucose or maltose), add **blue Benedict's solution** and **heat in a hot water bath at about 80 °C** for 2–3 minutes. If no reducing sugar is present, it stays clear **blue**. If reducing sugar is present, an insoluble precipitate forms in a gradual colour ladder: **green** (tiny amount) → **yellow** → **orange** → **brick-red** (lots of sugar)!",
          "**Fats and oils** are grouped together as **lipids** — fats are solid at room temperature (butter, lard) and oils are liquid (olive oil). Like carbohydrates, lipids contain **C, H, and O** (with much less oxygen). Each fat molecule is built from **one glycerol molecule** attached to **three fatty acid chains**. Lipids pack more than twice as much energy per gram as carbohydrates, build **cell membranes**, and form a thick **heat-insulating** layer under the skin of cold-water mammals like Arctic bearded seals. Because lipids **do not dissolve in water** but **do dissolve in ethanol**, you test for them using the **ethanol emulsion test**: cut up the food, shake thoroughly with **ethanol**, then pour the clear ethanol extract into a clean tube of **cold distilled water** — a **cloudy, milky-white emulsion** proves fats or oils are present.",
          "**Proteins** contain four core elements: **carbon (C), hydrogen (H), oxygen (O), and nitrogen (N)** (many also contain sulfur). Every protein is a long chain assembled from **20 different kinds of amino acids**. Changing even one amino acid alters how the chain folds into its 3D shape — which is why proteins can perform so many jobs: **enzymes** (catalysts), **antibodies** (fight pathogens), **haemoglobin** (carries oxygen in red blood cells), cell membranes, and tough **keratin** in hair and nails. To test for protein, add **Biuret reagent** (no heating!): a negative test stays **blue**, while a positive test turns **lilac / purple (violet)**. Finally, test for **vitamin C** (not a carb, fat, or protein) by adding juice drop-by-drop to blue/purple **DCPIP solution** — vitamin C makes DCPIP turn **colourless**!",
          "**Water (`H₂O`) is the quiet hero of Chapter 4:** about **70–80%** of every living cell is water. Why do examiners ask about water's role as a **solvent**? Because solid molecules locked in crystals cannot bump into each other! Water dissolves enzymes, substrates, glucose, amino acids, mineral ions, and urea so **(1) metabolic reactions** can happen in cell cytoplasm, **(2) digestion** can dissolve nutrients in the gut, **(3) blood plasma and plant xylem/phloem** can transport substances around the body, and **(4) kidneys** can flush away dissolved urea in urine!",
        ],
        comparisonTable: {
          title: "Master Summary: Elements, Building Blocks & Roles of Biological Molecules",
          headers: ["Molecule", "Chemical Elements", "Smaller Subunits (Monomers)", "Main Biological Functions", "Chemical Test & Positive Colour"],
          rows: [
            ["Carbohydrates (Starch / Glycogen / Cellulose)", "C, H, O", "Many glucose molecules", "Glucose: respiration; Starch: plant store; Glycogen: animal store (liver); Cellulose: plant cell walls", "Starch: Iodine → blue-black; Reducing sugar: Benedict's + heat → brick-red"],
            ["Fats & oils (Lipids)", "C, H, O (less O)", "1 glycerol + 3 fatty acids", "Dense long-term energy store, cell membranes, thermal insulation under skin", "Ethanol + shake → pour into cold water → cloudy white emulsion"],
            ["Proteins", "C, H, O, N (+ some S)", "Long chains of 20 amino acids", "Growth & repair, enzymes, antibodies, haemoglobin, cell membranes, keratin", "Biuret reagent (cold) → lilac / purple"],
            ["Water (solvent)", "H, O (H₂O)", "Small inorganic molecules (~70% of cell mass)", "Solvent for metabolic reactions, transports dissolved nutrients in blood & xylem, cools body", "Not tested via food tests (needed as solvent for all reactions)"],
          ],
        },
        keyWords: [
          { term: "Carbohydrates", meaning: "Organic molecules containing C, H, and O — including sugars (glucose), starch, glycogen, and cellulose." },
          { term: "Lipids", meaning: "Fats (solid) and oils (liquid) made of C, H, and O; each built from 1 glycerol + 3 fatty acids." },
          { term: "Emulsion", meaning: "Tiny suspended droplets of one liquid (oil/fat) dispersed throughout another liquid (water), appearing milky white." },
          { term: "Amino acids", meaning: "Small molecules containing C, H, O, and N; 20 different types link in specific sequences to build proteins." },
          { term: "Antibodies & Pathogens", meaning: "Antibodies are proteins made by white blood cells that bind to and help destroy disease-causing pathogens." },
        ],
        practicalBox: {
          number: "4.1 & 4.4",
          title: "Experimental Skills · Safe Water-Bath Benedict's Test & Quantitative DCPIP",
          youWillNeed: [
            "Food samples cut small & crushed with distilled water",
            "Benedict's solution + 80 °C water bath (beaker over Bunsen or electric bath)",
            "Purple DCPIP solution (kept covered from air) + dropper pipettes",
            "White tile + iodine solution + clean test-tubes",
          ],
          imageSrc: "/books/biology-figures/ch4_41_waterbath.jpg",
          imageFigure: "Figure 4.5",
          imageCaption: "Always heat Benedict's mixtures inside a water bath (~80 °C) — NEVER boil directly over an open flame, which can spit scalding liquid out of the tube.",
          steps: [
            "Crush solid food into tiny pieces and shake with distilled water to dissolve any reducing sugars.",
            "Add an equal volume of blue Benedict's solution, shake, and stand the tube in an 80 °C water bath for 2–3 minutes.",
            "Record the exact colour you observe (NEVER write 'no change' — write 'stayed blue' or 'turned brick-red precipitate').",
            "For vitamin C (DCPIP): measure 1 cm³ of DCPIP into a clean tube and add fruit juice 1 drop at a time, shaking gently after each drop until the blue/purple colour disappears completely.",
          ],
          safetyNote: "Wear safety goggles when heating Benedict's or handling Biuret/ethanol. Keep ethanol strictly away from Bunsen flames (flammable!).",
          paper6Tip: "In DCPIP comparisons, the juice needing FEWEST drops to turn DCPIP colourless has the HIGHEST concentration of vitamin C. Keep drop size and volume of DCPIP constant!",
        },
        quickQuestions: [
          {
            q: "1. Give TWO similarities and ONE difference between a molecule of starch and a molecule of cellulose.",
            a: "Similarities: both are carbohydrates made of C, H, and O, and both are long insoluble chains built from many glucose molecules. Difference: starch coils into a spiral (energy store), whereas cellulose forms straight chains (builds plant cell walls).",
          },
          {
            q: "2. Which chemical element is present in ALL proteins, but NOT in carbohydrates or fats?",
            a: "Nitrogen (N). Carbohydrates and lipids contain only C, H, and O; proteins contain C, H, O, and N.",
          },
          {
            q: "3. Juice A takes 4 drops to decolourise 1 cm³ of DCPIP; Juice B takes 12 drops. Which juice has more vitamin C — and by what factor?",
            a: "Juice A contains 3 times higher concentration of vitamin C than Juice B (fewer drops needed = more concentrated vitamin C).",
          },
        ],
        examTip:
          "NEVER write 'no change' in a food-test observation table — write the actual colour you see ('remains blue', 'stays orange-brown'). And NEVER say 'clear' when you mean 'colourless' (blue copper sulfate is clear, NOT colourless!).",
      },
      {
        section: "4.2",
        title: "The structure of DNA (Extended)",
        audioScript:
          "Section 4.2: The structure of DNA. This is an Extended syllabus topic and a guaranteed source of easy marks once you learn its rules. DNA sits inside the nucleus of almost every cell and acts as a chemical instruction code telling the cell the exact order in which to link amino acids together into proteins. A DNA molecule is made of smaller subunits called nucleotides. Each nucleotide carries one of four nitrogenous bases: A, T, C, or G — you do not need to memorise their full chemical names for IGCSE. Two long chains of nucleotides wind around each other like a twisted ladder to form a double helix. Across the middle of the ladder, chemical bonds join pairs of bases together using complementary base pairing: A always pairs with T, and C always pairs with G. Because A equals T and C equals G, if an exam tells you a DNA sample has 22 percent A, then T must also be 22 percent. Together they make 44 percent, leaving 56 percent split equally between C and G — giving 28 percent C and 28 percent G.",
        easyHook:
          "Picture DNA as a twisted zipper: the two fabric side rails are chains of nucleotides, and every tooth locking across the middle snaps together strictly as A–T or C–G.",
        stepChain: {
          title: "DNA Structure in 4 Exam-Ready Steps (Extended)",
          steps: [
            { label: "1. Two coiled strands", detail: "Two long chains of nucleotides twist around each other into a double helix." },
            { label: "2. Four chemical bases", detail: "Every nucleotide carries one base letter: A, T, C, or G." },
            { label: "3. Cross-link bonds", detail: "Chemical bonds between opposite base pairs hold the two strands tightly together." },
            { label: "4. Strict A–T & C–G pairing", detail: "A always pairs with T; C always pairs with G — and the order of bases codes for amino acids in proteins!" },
          ],
        },
        reactionCards: [
          {
            title: "Complementary Base-Pairing Rule (Extended)",
            words: "A pairs ONLY with T  ·  C pairs ONLY with G  ·  %A + %T + %C + %G = 100%",
            latex: "$$\\text{A} = \\text{T}, \\quad \\text{C} = \\text{G}, \\quad \\%\\text{G} = \\frac{100\\% - 2(\\%\\text{A})}{2}$$",
            decoder: [
              "Two strands of nucleotides coil around each other to form a **double helix**.",
              "**Bonds between pairs of bases** hold the two opposite strands together like rungs on a ladder.",
              "**Complementary base pairing**: **A** always bonds with **T**; **C** always bonds with **G** (remember: **A**pples in the **T**ree, **C**ars in the **G**arage!).",
              "The exact **sequence of bases** along a gene codes for the exact **sequence of amino acids** joined to make a specific protein.",
            ],
            whyItMatters:
              "Every time a cell divides, unwinding the two strands lets each half serve as a perfect template because A only fits T and C only fits G.",
            tinyExample:
              "If a DNA sample contains 18% A: then T = 18%, so A + T = 36%. Remaining C + G = 100% − 36% = 64% → divide by 2 → C = 32% and G = 32%!",
          },
        ],
        subheadings: {
          0: "Double helix, nucleotides & complementary base pairing (A–T, C–G)",
          1: "Why DNA base sequence controls every protein in your body",
        },
        explain: [
          "**DNA** (deoxyribonucleic acid — you don't have to memorise the full spelling!) is stored inside the **nucleus** of almost every living cell (red blood cells are an exception because they have no nucleus). DNA is built from smaller units called **nucleotides**, linked into **two long strands** that coil around each other to form a **double helix**. Each nucleotide carries one of four chemical **bases**: **A, T, C, or G**. Chemical **bonds between pairs of bases** act like cross-links holding the two strands together — and they follow one strict rule called **complementary base pairing**: **A always pairs with T**, and **C always pairs with G**.",
          "Why does DNA determine almost everything about how an organism looks and works? Because the **sequence of bases** along a DNA strand acts as a digital code instructing the cell which **sequence of amino acids** to assemble to build each **protein** — including every enzyme, antibody, receptor, and structural protein in the organism!",
        ],
        keyWords: [
          { term: "Double helix", meaning: "The twisted-ladder 3D shape formed by two coiled nucleotide strands in a DNA molecule." },
          { term: "Nucleotides", meaning: "The smaller subunit molecules linked together in long chains to build DNA." },
          { term: "Base", meaning: "One of four chemical components (A, T, C, G) attached to each DNA nucleotide." },
          { term: "Complementary base pairing", meaning: "The rule that opposite DNA strands always cross-link A with T and C with G." },
        ],
        workedExample: {
          number: "4.1",
          title: "Calculating DNA base percentages & writing a complementary strand",
          problem:
            "(a) One short section of a DNA strand has the base sequence A–T–G–C–C–A–T. Write the complementary base sequence on the opposite strand. (b) A complete DNA molecule contains 28% cytosine (C). Calculate the percentage of adenine (A).",
          steps: [
            {
              heading: "Step 1 · Match every base using A ↔ T and C ↔ G",
              body: "A pairs with T, T with A, G with C, C with G, C with G, A with T, T with A → T–A–C–G–G–T–A.",
            },
            {
              heading: "Step 2 · Pair cytosine (C) with guanine (G)",
              body: "Because every C pairs with a G, %G = %C = 28%. Combined C + G = 28% + 28% = 56%.",
            },
            {
              heading: "Step 3 · Split the remaining percentage equally between A and T",
              body: "Remaining A + T = 100% − 56% = 44%. Since %A = %T, divide by 2: %A = 44% ÷ 2 = 22%.",
            },
          ],
          answer: "(a) T–A–C–G–G–T–A   ·   (b) 22% adenine (A)",
        },
        quickQuestions: [
          {
            q: "4. State FOUR structural features of a DNA molecule for 4 marks.",
            a: "(1) Two strands coiled together to form a double helix; (2) each strand contains chemicals called bases (A, T, C, G); (3) chemical bonds between pairs of bases hold the two strands together; (4) complementary base pairing: A always pairs with T and C always pairs with G.",
          },
          {
            q: "5. A DNA molecule has 31% thymine (T). Calculate the percentage of guanine (G).",
            a: "T = 31% → A = 31% → A + T = 62%. Remaining C + G = 100 − 62 = 38% → G = 38 ÷ 2 = 19%.",
          },
        ],
        examTip:
          "Never write Uracil (U) in IGCSE 0610 DNA base-pairing questions — Cambridge tests DNA strictly with A–T and C–G. And you do NOT lose marks for writing just the letters A, T, C, G!",
      },
    ],
    examPrep: [
      {
        tag: "Paper 2 & 4 · Food Tests",
        pattern: "Identify nutrients in an unknown meal from a reagent results table",
        steps: [
          "Match each reagent row cleanly: Iodine = starch; Benedict's (+ heat!) = reducing sugar; Biuret = protein; Ethanol + water = lipid; DCPIP = vitamin C.",
          "Check whether the colour CHANGED from the starting reagent colour (blue Biuret = NO protein; purple Biuret = protein present).",
          "Quote BOTH starting and ending colours if asked to describe how to carry out the test.",
        ],
        modelPhrase:
          "Add Benedict's solution and heat in a water bath at 80 °C; a colour change from blue to green, yellow, orange, or brick-red precipitate indicates reducing sugar is present.",
        watchOut: "Forgetting HEAT for Benedict's test or adding water BEFORE ethanol in the lipid emulsion test.",
        warmUp: {
          q: "A food extract turns blue-black with iodine, stays blue with Biuret, and turns brick-red with heated Benedict's. Which nutrients are present and which is absent?",
          a: "Starch AND reducing sugar are present; protein is absent.",
        },
      },
      {
        tag: "Paper 4 · Extended Elements & Monomers",
        pattern: "Link chemical elements (C, H, O, N) and monomers to polymers & root-nodule/plant protein questions",
        steps: [
          "Carbohydrates & lipids: C, H, O only. Proteins: C, H, O, N (plus sometimes sulfur S).",
          "State exact monomers: glucose → starch/glycogen/cellulose; 1 glycerol + 3 fatty acids → fat; amino acids → protein.",
          "Notice that plants get N from soil nitrate ions (NO₃⁻) to assemble amino acids into proteins!",
        ],
        modelPhrase:
          "Proteins are built from long chains of amino acids containing carbon, hydrogen, oxygen, and nitrogen.",
        watchOut: "Writing 'sugars' when the question specifically asks for the subunit of starch/glycogen/cellulose — write **glucose**!",
        warmUp: {
          q: "State the smaller molecules used to build (a) glycogen, (b) oils, and (c) antibodies.",
          a: "(a) glucose; (b) fatty acids and glycerol; (c) amino acids (antibodies are proteins!).",
        },
      },
      {
        tag: "Paper 4 Extended · DNA Structure",
        pattern: "Describe DNA double helix & calculate missing base percentages",
        steps: [
          "Recall all 4 mark-scheme points: two strands coiled into a double helix, bases on strands, bonds linking base pairs, A–T and C–G.",
          "For percentage calculations: double the given base, subtract from 100%, then divide by 2.",
          "Double-check that %A + %T + %C + %G adds up to exactly 100%!",
        ],
        modelPhrase:
          "DNA consists of two strands coiled into a double helix; chemical bonds join complementary base pairs across the strands, with A always pairing with T and C with G.",
        watchOut: "Forgetting to divide by 2 at the end (writing C + G instead of G alone!).",
        warmUp: {
          q: "If 15% of DNA bases are G, what percentage are T?",
          a: "G = 15% → C = 15% → C + G = 30% → A + T = 70% → T = 35%.",
        },
      },
    ],
    summaryRows: [
      { text: "Carbohydrates contain C, H, and O; starch, glycogen, and cellulose are large molecules built from many glucose units." },
      { text: "Starch turns orange-brown iodine solution blue-black (cold); reducing sugars turn blue Benedict's solution green/yellow/orange/brick-red when heated in a water bath." },
      { text: "Fats and oils (lipids) contain C, H, and O and are built from one glycerol molecule and three fatty acids." },
      { text: "Lipids are detected by the ethanol emulsion test: dissolve in ethanol, pour into cold water → cloudy white emulsion." },
      { text: "Proteins contain C, H, O, and N and are built from long chains of 20 different amino acids; cold Biuret reagent turns blue → lilac/purple." },
      { text: "Vitamin C decolourises purple/blue DCPIP solution to colourless (fewer drops = higher concentration)." },
      { text: "DNA is made of two strands coiled into a double helix, held together by bonds between complementary base pairs: A–T and C–G.", extended: true },
    ],
  },

  "bio-ch5-enzymes": {
    id: "bio-ch5-enzymes",
    chapterNumber: 5,
    title: "Enzymes",
    pages: "p. 83–91",
    syllabusCode: "5.1",
    studyMinutes: 35,
    chapterAudioScript:
      "Chapter 5: Enzymes. Every second, thousands of chemical reactions run inside your cells. Without help, those reactions would crawl far too slowly to keep you alive. Enzymes are folded protein molecules that act as biological catalysts — they speed up all metabolic reactions without being changed or used up. Every enzyme has a uniquely shaped pocket called its active site. Only a substrate with a complementary shape can fit inside to form an enzyme-substrate complex, convert into products, and break away so the enzyme works again. That complementary shape explains enzyme specificity: amylase digests starch, never protein. Two main factors affect enzyme speed: temperature and pH. As temperature rises toward the optimum, molecules gain kinetic energy, move faster, and make more frequent effective collisions, forming more enzyme-substrate complexes per second. Above the optimum, excess heat breaks bonds inside the protein, causing the enzyme to denature: its active site permanently changes shape so the substrate no longer fits, and the rate drops to zero. Extreme pH away from an enzyme's optimum — like pH 2 for stomach pepsin or pH 7 for amylase — also denatures the active site. Remember the golden rule: never say enzymes die, because enzymes are protein molecules, not living cells!",
    coreObjectives: [
      "Describe a catalyst as a substance that increases the rate of a chemical reaction and is not changed by the reaction",
      "Describe enzymes as proteins that are involved in all metabolic reactions, where they function as biological catalysts",
      "Explain why enzymes are essential to all living organisms in maintaining reaction rates fast enough to sustain life",
      "Describe enzyme action using the complementary shape of the active site to its substrate and the formation of products",
      "Investigate and describe how temperature and pH affect enzyme activity with reference to optimum temperature and denaturation",
    ],
    extendedObjectives: [
      "Explain enzyme action using exact terms: active site, enzyme–substrate complex, substrate, and product",
      "Explain enzyme specificity strictly in terms of the complementary shape and fit of the active site with its substrate",
      "Explain the effect of temperature on enzyme activity using kinetic energy, frequency of effective collisions, active-site shape & fit, and denaturation",
      "Explain the effect of pH on enzyme activity in terms of active-site shape & fit and denaturation",
    ],
    gettingStarted: {
      hookTitle: "Why can a baby mammal digest milk effortlessly — while millions of adults get stomach cramps from a single glass?",
      story:
        "Milk contains a sugar called **lactose**. Baby mammals produce huge amounts of a single specialist protein called **lactase** that snaps lactose apart into smaller absorbable sugars in milliseconds. In many adults, cells stop making lactase — and without that one enzyme, breaking down lactose is far too slow. Every single reaction inside your body — from digesting lunch to respiring glucose and building DNA — relies on its own custom-shaped **enzyme**!",
      takeaway:
        "Every 4-mark Cambridge enzyme question boils down to ONE 3-part chain: **kinetic energy & effective collisions** (rising slope) → **optimum** (peak) → **denatured active site changes shape & is no longer complementary** (sharp drop to zero).",
    },
    sections: [
      {
        section: "5.1",
        title: "Biological catalysts & specificity",
        audioScript:
          "Section 5.1: Biological catalysts and specificity. A catalyst is a substance that increases the rate of a chemical reaction and is not changed by the reaction. Inside living organisms, catalysts are made of folded protein molecules called enzymes. Because cells carry out thousands of metabolic reactions at body temperature, enzymes are essential to keep reaction rates fast enough to sustain life. How does an enzyme work? Folded into its 3D surface is a special dent called the active site. A substrate molecule with a complementary shape slots perfectly into the active site like a key fitting a lock, creating a temporary enzyme-substrate complex. Inside that pocket, the enzyme converts the substrate into new product molecules. The products break away, leaving the active site completely unchanged and ready for the next substrate molecule — thousands of times every second. Because every enzyme's active site has a unique 3D shape, each enzyme acts on only one specific complementary substrate. For instance, amylase only fits starch and cannot break down proteins or fats.",
        easyHook:
          "Think of an enzyme like a precision molecular lock: only one key with the exact **complementary shape** can slot in, turn, and unlock the reaction — and the lock is never used up!",
        stepChain: {
          title: "How Every Enzyme Catalyses a Reaction (Break Down OR Build Up)",
          steps: [
            { label: "1. Random collision", detail: "Substrate molecule collides with the enzyme's uniquely shaped 3D pocket (the active site)." },
            { label: "2. Complementary fit", detail: "Because their shapes are complementary (like puzzle pieces), they lock together into an enzyme–substrate complex." },
            { label: "3. Chemical change", detail: "The enzyme converts the substrate into new product(s) — either splitting a big molecule apart (e.g. starch → maltose) or joining small ones together!" },
            { label: "4. Release & reuse", detail: "Products break away; the unchanged enzyme immediately binds the next substrate thousands of times per second." },
          ],
        },
        reactionCards: [
          {
            title: "The Catalytic Cycle (4 Mark-Scheme Steps)",
            words: "Enzyme (E) + Substrate (S) → Enzyme–Substrate Complex (ES) → Enzyme (E) + Products (P)",
            latex: "$$\\text{E} + \\text{S} \\longrightarrow [\\text{E–S complex}] \\longrightarrow \\text{E} + \\text{Products}$$",
            decoder: [
              "**Substrate (S):** the starting molecule that the enzyme acts upon (e.g. starch for amylase; hydrogen peroxide for catalase).",
              "**Active site:** the uniquely shaped 3D pocket/dent on the enzyme protein.",
              "**Complementary shape:** the substrate fits snugly into the active site (NOT 'same shape' — opposite/matching shape like a puzzle piece!).",
              "**Unchanged enzyme (E):** after releasing the **products**, the exact same enzyme molecule immediately repeats the cycle.",
            ],
            whyItMatters:
              "Because enzymes are NOT used up, a tiny amount of enzyme can process millions of substrate molecules — and they work in both breakdown (catabolic) AND building (anabolic) reactions!",
          },
        ],
        subheadings: {
          0: "Catalysts, proteins & why life would stop without enzymes",
          1: "Active site, enzyme–substrate complex & lock-and-key specificity",
        },
        explain: [
          "A **catalyst** is a substance that **increases the rate of a chemical reaction and is not changed by the reaction**. Inside living organisms, biological catalysts are folded **protein** molecules called **enzymes**. Enzymes are involved in **all metabolic reactions** (every chemical reaction inside a cell — digestion, respiration, photosynthesis, DNA synthesis). Without enzymes, reactions at body temperature (37 °C) would run millions of times too slowly to sustain life. Notice how most enzyme names end in **`-ase`** and often tell you their substrate: **amyl**ase acts on starch (amylose), **lip**ase acts on lipids, **prote**ase acts on proteins, and **catal**ase breaks down toxic hydrogen peroxide (`H₂O₂ → H₂O + O₂`)!",
          "How does one protein speed up ONE exact reaction without touching anything else? Folded into each enzyme molecule is a precision 3D groove called the **active site**. Only a **substrate** molecule with a **complementary shape** can slot snugly into that active site, forming a temporary **enzyme–substrate complex**. While bound, chemical bonds are stressed so the substrate converts cleanly into **product** molecules. The products leave the active site, and the **unchanged** enzyme immediately grabs another substrate. This exact **complementary shape and fit** explains **enzyme specificity** — why washing powder needs protease for blood/egg stains AND lipase for grease stains, because protease's active site is NOT complementary to fat!",
        ],
        keyWords: [
          { term: "Catalyst", meaning: "A substance that increases the rate of a chemical reaction without being permanently changed by it." },
          { term: "Enzyme", meaning: "A protein molecule involved in all metabolic reactions that functions as a biological catalyst." },
          { term: "Substrate", meaning: "The specific starting molecule upon which an enzyme acts." },
          { term: "Active site", meaning: "The specific 3D pocket on an enzyme whose shape is complementary to its substrate." },
          { term: "Enzyme–substrate complex", meaning: "The temporary structure formed when a substrate binds into the enzyme's active site." },
          { term: "Complementary", meaning: "Having matching opposite shapes that fit together precisely (like two interlocking puzzle pieces)." },
        ],
        quickQuestions: [
          {
            q: "1. Explain why removing both fat stains and protein stains from clothes requires a washing powder containing TWO different enzymes.",
            a: "Enzymes are specific because each has an active site with a unique shape complementary to only ONE substrate. Lipase has an active site complementary to fats (not proteins), while protease has an active site complementary to proteins (not fats).",
          },
          {
            q: "2. Why does a student lose marks if they write 'the enzyme and substrate have the same shape'?",
            a: "Two identical shapes do not interlock! You must state that the active site and substrate have **complementary shapes** so the substrate fits into the active site.",
          },
        ],
        examTip:
          "Look at the naming trap: NEVER say the substrate has the 'same shape' as the active site — always write **complementary shape** and mention **enzyme–substrate complex** for Extended marks!",
      },
      {
        section: "5.2",
        title: "Factors that affect enzymes: Temperature & pH",
        audioScript:
          "Section 5.2: Factors that affect enzymes — temperature and pH. Picture the temperature graph as an asymmetric hill: it rises steadily to a peak, then plunges steeply down to zero. At low temperatures near zero degrees Celsius, molecules have very little kinetic energy, so enzymes and substrates move slowly and rarely collide — the enzyme is inactive, NOT denatured, and warming it back up restores activity. As temperature increases toward the optimum, molecules gain kinetic energy, move faster, and make more frequent effective collisions, forming more enzyme-substrate complexes per second. At the optimum temperature — around 37 degrees Celsius for human enzymes, or 75 degrees Celsius for hot-spring bacteria — reaction rate hits its maximum. Above the optimum, excessive thermal vibrations snap the bonds holding the enzyme's 3D shape. The enzyme denatures: its active site permanently changes shape so the substrate no longer fits, and reaction rate crashes to zero. Now look at pH: each enzyme works best at its own optimum pH — acidic pH 2 for stomach pepsin, neutral pH 7 for salivary amylase, and alkaline pH 8 to 9 for intestinal enzymes. Moving pH too high or too low disrupts bonds in the protein, changes the shape of the active site, and denatures the enzyme. Never write that enzymes die — always write that they denature!",
        easyHook:
          "Cold slows molecules down like traffic in snow (reversible!). Too much heat or wrong pH melts the shape of the keyhole itself (**denaturation** — permanent!).",
        stepChain: {
          title: "The 3-Zone Temperature Story + pH Rule",
          steps: [
            { label: "Zone 1 · Cold (0–15 °C)", detail: "Low kinetic energy → slow movement → rare collisions. Active site is STILL INTACT (inactive, NOT denatured!)." },
            { label: "Zone 2 · Warming to Optimum (~37 °C)", detail: "More kinetic energy → faster movement → higher frequency of effective collisions → maximum enzyme–substrate complexes/sec." },
            { label: "Zone 3 · Too Hot (> Optimum)", detail: "Violent vibrations snap protein bonds → DENATURED: active site permanently changes shape, no longer complementary → rate crashes to 0." },
            { label: "pH Shift (Too Acidic / Alkaline)", detail: "Moving away from optimum pH (pepsin pH 2, amylase pH 7, trypsin pH 8.5) disrupts charges → active site changes shape (denatures)." },
          ],
        },
        subheadings: {
          0: "Effect of temperature: kinetic energy, collisions, optimum & denaturation",
          1: "Effect of pH: why stomach pepsin loves pH 2 while amylase prefers pH 7",
          2: "Investigating enzymes in Paper 6: catalase discs, lipase & buffers",
        },
        explain: [
          "**Temperature controls BOTH speed and shape (Figure 5.4):** Notice the classic asymmetric curve — a gradual slope UP, then a cliff-edge drop DOWN! **(1) Low temperature (0–15 °C):** molecules have very little **kinetic energy**, moving sluggishly with few collisions per second. Crucially, the enzyme is **NOT denatured** — it is just slow (inactive), so warming it back up works fine! **(2) Rising to the optimum:** higher temperature gives enzyme and substrate molecules **more kinetic energy**, so they move faster and undergo a higher **frequency of effective collisions**, forming more **enzyme–substrate complexes** per second. **(3) Optimum temperature:** maximum rate of reaction (~37 °C for human enzymes, though hot-spring bacteria enzymes can peak at 75 °C!). **(4) Above the optimum:** strong heat vibrations break bonds holding the enzyme's delicate 3D shape. The enzyme **denatures** — its **active site permanently changes shape** so the substrate is **no longer complementary** and cannot fit, crashing the rate to zero!",
          "**pH controls active-site shape too (Figure 5.5):** Most enzymes have a sharp, roughly symmetrical bell curve centred on their **optimum pH** — usually around neutral **pH 7** (e.g. salivary amylase). However, specialist digestive enzymes evolved for extreme organs: stomach protease (**pepsin**) has an optimum near **pH 2** (hydrochloric acid!), whereas small-intestine enzymes like **trypsin** and **lipase** peak in slightly alkaline **pH 8–9**. Moving pH too far above OR below an enzyme's optimum disrupts chemical attractions holding the protein folds in place, causing the **active site to change shape (denature)** so the substrate no longer fits.",
          "**Reading Paper 6 & Past-Paper Enzyme Graphs (WATCH THE Y-AXIS!):** Sometimes Cambridge plots **Rate of reaction** on the y-axis (peak = highest point = optimum!), while other times they plot **Time taken for stain/starch to disappear** on the y-axis (like biological washing powder graphs!). When the y-axis is **TIME TAKEN**, the **LOWEST valley** on the graph is the FASTEST reaction (= the optimum temperature!). And in practicals like catalase (which decomposes `2H₂O₂ → 2H₂O + O₂`, making foam and lifting soaked filter-paper discs) or lipase (which makes **fatty acids** that lower pH and turn alkaline blue **thymolphthalein** colourless), use a **buffer solution** to hold pH constant and a **thermostatically controlled water bath** to hold temperature constant!",
        ],
        comparisonTable: {
          title: "Cold vs Too Hot vs Extreme pH · Never Confuse Them in an Exam!",
          headers: ["Condition", "What happens to molecules?", "Active site shape?", "Reversible?", "Mark-scheme verdict"],
          rows: [
            ["Very cold (e.g. 5 °C)", "Low kinetic energy → slow movement → very few effective collisions", "Unchanged (still complementary!)", "YES — warming restores full rate", "Inactive / slow — NEVER say denatured!"],
            ["Optimum (e.g. 37 °C / optimum pH)", "High kinetic energy + intact active sites → maximum effective collisions per second", "Perfect complementary fit", "N/A (peak speed)", "Maximum rate of enzyme–substrate complex formation"],
            ["Too hot (above optimum, e.g. 65 °C)", "Excess kinetic energy breaks bonds holding 3D protein structure", "Changed / distorted — NO LONGER complementary", "NO (irreversible)", "DENATURED — NEVER say 'enzyme died'!"],
            ["Wrong pH (far from optimum)", "Acid/alkali disrupts bonds maintaining protein 3D structure", "Changed / distorted — NO LONGER complementary", "Usually NO", "DENATURED — substrate cannot bind active site"],
          ],
        },
        keyWords: [
          { term: "Optimum temperature / pH", meaning: "The exact temperature or pH at which an enzyme works at its maximum reaction rate." },
          { term: "Effective collisions", meaning: "Collisions between enzyme and substrate with enough energy and correct alignment to bind at the active site." },
          { term: "Denatured", meaning: "Permanent loss of an enzyme's 3D shape so its active site changes shape and is no longer complementary to its substrate." },
          { term: "Buffer solution", meaning: "A solution that keeps pH constant even when acidic or alkaline products are formed." },
        ],
        workedExample: {
          number: "5.1",
          title: "Scoring a full 4/4 on a Temperature vs Enzyme Rate Graph (Paper 4)",
          problem:
            "Enzyme A has maximum activity at 37 °C and zero activity at 45 °C. Explain the effect of increasing temperature from 10 °C to 45 °C on the rate of reaction of Enzyme A. [4]",
          steps: [
            {
              heading: "Step 1 · 10 °C to 37 °C (Kinetic energy + collisions) [2 marks]",
              body: "As temperature increases up to 37 °C, enzyme and substrate molecules gain more kinetic energy and move faster. This increases the frequency of effective collisions, forming more enzyme–substrate complexes per second.",
            },
            {
              heading: "Step 2 · Identify the peak (Optimum) [1 mark]",
              body: "37 °C is the optimum temperature where reaction rate is highest.",
            },
            {
              heading: "Step 3 · Above 37 °C to 45 °C (Denaturation + active site shape) [2 marks]",
              body: "Above 37 °C, high thermal energy causes the enzyme to denature: its active site permanently changes shape so it is no longer complementary to the substrate, fewer complexes form, and rate falls to zero at 45 °C.",
            },
          ],
          answer:
            "Higher temperature up to 37 °C (optimum) increases kinetic energy → more frequent effective collisions → more enzyme–substrate complexes. Above 37 °C, the enzyme denatures as its active site changes shape and is no longer complementary to the substrate, so rate falls to zero.",
        },
        practicalBox: {
          number: "5.1 & 5.2",
          title: "Experimental Skills · Catalase Filter-Disc (pH) & Lipase Water-Bath (Temp)",
          youWillNeed: [
            "Buffer solutions (e.g. pH 5.6, 6.2, 6.8, 7.4, 8.0) + hydrogen peroxide (H₂O₂)",
            "Celery/potato catalase extract + uniform filter paper squares + forceps + stopwatch",
            "For lipase temp test: milk + sodium carbonate (alkali) + thymolphthalein (blue → colourless) + water baths",
          ],
          imageSrc: "/books/biology-figures/ch5_52_catalase_disc.jpg",
          imageFigure: "Figure 5.6",
          imageCaption: "Catalase pH practical: dip a uniform filter-paper square in catalase, push it to the bottom of buffered H₂O₂, and time how quickly O₂ bubbles lift it to the surface (shorter time = faster rate!).",
          steps: [
            "In Experimental Skills 5.1 (pH): keep temperature, H₂O₂ concentration, volume, and paper-disc size CONSTANT; vary only the buffer pH.",
            "Measure time taken for the disc to float to the top; repeat 3 times at each pH and calculate the mean (rate = 1 ÷ time).",
            "In Experimental Skills 5.2 (Temperature): place milk + sodium carbonate + blue thymolphthalein tubes AND separate lipase tubes into each water bath for 5 minutes FIRST so both reach the target temperature before mixing!",
            "Time how long the blue alkaline solution takes to turn colourless as lipase breaks fats into acidic fatty acids.",
          ],
          safetyNote: "Hydrogen peroxide and sodium carbonate irritate eyes and skin — wear safety goggles throughout.",
          paper6Tip: "WHY equilibrate enzyme and substrate tubes SEPARATELY in the water bath for 5 minutes before mixing? So the reaction starts at the exact target temperature instead of gradually warming up mid-timing! (Classic 2-mark Paper 6 question!)",
        },
        quickQuestions: [
          {
            q: "3. Look at a graph with 'Time taken to remove stain (minutes)' on the y-axis that drops to a minimum of 7 minutes at 35 °C, then climbs to 100 minutes at 60 °C. What is the optimum temperature, and why does time rise between 40 °C and 60 °C?",
            a: "Optimum temperature = 35 °C (shortest time = fastest reaction!). Between 40 °C and 60 °C, enzymes denature (active sites change shape, no longer complementary to stain substrates), so the reaction slows dramatically and takes much longer.",
          },
          {
            q: "4. Why does boiling an enzyme solution before an experiment act as a valid control?",
            a: "Boiling permanently denatures the enzyme, proving that any reaction seen in the unboiled tube was caused by active enzyme action rather than by heat or chemicals alone.",
          },
        ],
        examTip:
          "ABSOLUTE BAN: NEVER write 'enzymes die' or 'enzymes get killed'! Enzymes are non-living protein molecules — they **denature** (active site changes shape, no longer complementary).",
      },
    ],
    examPrep: [
      {
        tag: "Enzymes Extended · Q2 & Q5",
        pattern: "Match enzymes X, Y, Z on a multi-curve pH graph to stomach, mouth & small intestine",
        steps: [
          "Read each curve's PEAK directly down to the x-axis to get its optimum pH.",
          "Match organ pH: Stomach (pepsin) ≈ pH 1.5–2; Mouth (salivary amylase) ≈ pH 6.7–7; Small intestine (trypsin/lipase) ≈ pH 8–9.",
          "For 'pH where BOTH X and Y are active', pick any pH value inside the overlap where BOTH curves are strictly above zero!",
        ],
        modelPhrase:
          "Enzyme X is pepsin (protease) acting in the acidic stomach (optimum pH 2) to break down proteins into amino acids; enzyme Y is amylase from salivary glands breaking starch into maltose.",
        watchOut: "Picking the peak of X when asked where BOTH X and Y are active — check that BOTH curves are above the x-axis at your chosen pH!",
        warmUp: {
          q: "On Fig. 2.1, Enzyme X is active from pH 1 to pH 7 and Enzyme Y is active from pH 4 to pH 10. State one pH where BOTH are active and one pH where Y is completely denatured.",
          a: "Both active: any value between pH 4.5 and 6.5 (e.g. pH 5.5). Y completely denatured: pH 0–3 or pH 11–12 (where Y's curve hits 0).",
        },
      },
      {
        tag: "Enzymes Extended · Q3",
        pattern: "Compare two enzymes A and B on a temperature graph using quoted data [4 marks]",
        steps: [
          "Quote BOTH optimum temperatures directly with units (e.g. Enzyme A peaks at 35 °C; Enzyme B peaks at 75 °C).",
          "Quote the active temperature range of each (A: 0–45 °C; B: 40–90 °C) and compare maximum height/rate.",
          "State one similarity (both show rising rate to an optimum followed by steeper drop to zero) + one difference (A works at lower temperatures; B works at higher temperatures).",
        ],
        modelPhrase:
          "Both enzymes reach the same peak rate and drop steeply after their optimum, but Enzyme A has a lower optimum (35 °C, active 0–45 °C) whereas Enzyme B has a higher optimum (75 °C, active 40–90 °C).",
        watchOut: "Forgetting to quote ACTUAL NUMBERS with °C units when the prompt says 'Use data from Fig. 2.1 to support your answer'!",
        warmUp: {
          q: "Enzyme A stops working at 45 °C while Enzyme B peaks at 75 °C. Which enzyme most likely comes from a hot-spring bacterium?",
          a: "Enzyme B — its protein bonds stay stable up to 75 °C without denaturing.",
        },
      },
      {
        tag: "Enzymes Extended · Q4(d)",
        pattern: "Read inverted 'Time taken' vs Temperature graphs (washing powder / starch disappearance)",
        steps: [
          "CHECK THE Y-AXIS LABEL FIRST: if it says 'time taken', LOWER on the graph = FASTER enzyme!",
          "Find the lowest valley point on the curve for the optimum temperature.",
          "Explain the upward climb past the optimum as denaturation → slower reaction → longer time required.",
        ],
        modelPhrase:
          "Optimum temperature is at the minimum time taken (fastest rate). Above 40 °C, enzymes denature so their active sites change shape and stain removal takes progressively longer.",
        watchOut: "Choosing 60 °C (the highest point!) as the optimum when the y-axis is 'time taken' — 60 °C took 100 minutes, the SLOWEST!",
        warmUp: {
          q: "At 20 °C a stain takes 65 min to clear; at 35 °C it takes 7 min; at 50 °C it takes 60 min. At which temperature is enzyme activity highest?",
          a: "35 °C — it cleared the stain in the shortest time (7 minutes).",
        },
      },
    ],
    summaryRows: [
      { text: "A catalyst increases the rate of a chemical reaction without being changed by the reaction." },
      { text: "Enzymes are proteins that act as biological catalysts in all metabolic reactions, keeping reaction rates fast enough to sustain life." },
      { text: "Each enzyme has a uniquely shaped active site complementary to its specific substrate; binding forms an enzyme–substrate complex and releases products.", extended: true },
      { text: "Increasing temperature up to the optimum raises kinetic energy → more frequent effective collisions → more enzyme–substrate complexes per second.", extended: true },
      { text: "Above the optimum temperature or at extreme pH, enzymes denature: the active site permanently changes shape and is no longer complementary to the substrate.", extended: true },
      { text: "Low temperature makes enzymes inactive (slow collisions, reversible) — it does NOT denature them, and enzymes NEVER 'die'." },
    ],
  },
};
