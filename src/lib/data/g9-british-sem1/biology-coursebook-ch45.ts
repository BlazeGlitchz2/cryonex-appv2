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
      hookTitle: "Why can a slice of bread give more than one positive food test?",
      story:
        "Bread starts with flour. A grain stores starch for the growing seedling, but it also contains proteins. Milling the grain mixes these substances together. You can test separate crumbs from the same slice to find evidence for each.",
      takeaway:
        "For each molecule, ask what it is made of, how its structure helps it work and which observation would show that it is present.",
    },
    sections: [
      {
        section: "4.1",
        title: "Carbohydrates, fats and proteins",
        audioScript:
          "Section 4.1: Carbohydrates, fats, and proteins. First, carbohydrates contain carbon, hydrogen, and oxygen. Simple sugars like glucose are small hexagonal rings that dissolve in water and release energy in respiration. Plants link thousands of glucose rings into coiled chains of starch to store energy, and into straight tough chains of cellulose to build cell walls. Animals link glucose into glycogen, stored in the liver and muscles. Test for starch with orange-brown iodine solution, which turns blue-black immediately. Test for reducing sugars like glucose by adding blue Benedict's solution and heating in an 80 degrees Celsius water bath: a positive result shifts through green, yellow, and orange to a brick-red precipitate. Second, fats and oils are lipids, also made of carbon, hydrogen, and oxygen, with much less oxygen than carbohydrates. One fat molecule joins one glycerol to three fatty acids. Lipids do not dissolve in water, so for the ethanol emulsion test, shake the food with ethanol first, then pour the liquid into cold distilled water — a cloudy white emulsion shows lipid is present. Third, proteins contain carbon, hydrogen, oxygen, and nitrogen, built from long chains of twenty different amino acids folded into unique 3D shapes. Add cold blue Biuret reagent to test for protein — it turns lilac or purple. Finally, test for vitamin C using blue-purple DCPIP solution: vitamin C decolourises DCPIP until it turns completely colourless.",
        easyHook:
          "A potato stores starch in its cells and builds their walls from cellulose. Both start with glucose. How does the same small sugar do two different jobs?",
        analogy:
          "Take a length of yarn. Wind it into a compact ball to store it, or lay many lengths side by side and weave a strong fabric. Plants link glucose in different ways. Some starch chains coil, while straight cellulose chains line up to make strong fibres.",
        markSchemeTraps: [
          {
            wrong: "Starch is made of carbon, hydrogen and oxygen atoms.",
            right: "Many glucose molecules join to form starch.",
            why: "A question about smaller molecules asks for the repeating unit. The elements alone also describe fats and oils.",
          },
          {
            wrong: "Fat is a chain of fatty acids.",
            right: "One glycerol molecule joins to three fatty acid molecules to form a fat molecule.",
            why: "Both building blocks matter. This fixed arrangement differs from a chain of repeating units.",
          },
          {
            wrong: "Add water and look for a white solid.",
            right: "Shake the food with ethanol, then add the clear extract to water. A white emulsion forms if fat is present.",
            why: "Ethanol extracts the lipid. Water makes it separate into droplets that scatter light. A precipitate would be a solid.",
          },
        ],
        stepChain: {
          title: "From small molecules to cell structures",
          steps: [
            { label: "Carbohydrates (C, H, O)", detail: "Glucose units form starch in plant stores, glycogen in liver and muscles, and cellulose in plant cell walls." },
            { label: "Lipids / Fats & Oils (C, H, O)", detail: "One glycerol and three fatty acids form a fat molecule. Fat stores energy and reduces heat loss." },
            { label: "Proteins (C, H, O, N)", detail: "Amino acids join in a particular order. Chains fold to form proteins such as antibodies and enzymes." },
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
              note: "Try potato or bread. A fully destarched leaf leaves iodine orange-brown.",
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
          0: "How can glucose form both a store and a wall?",
          1: "Two carbohydrates, two tests",
          2: "Why does fat make water look cloudy?",
          3: "How a chain becomes a working protein",
          4: "What does the number of drops tell you?",
          5: "Why cells need a solvent",
        },
        explain: [
          "**Glucose** is a small, soluble sugar made of carbon, hydrogen and oxygen (`C₆H₁₂O₆`). Cells use it in respiration to release energy. Many glucose molecules, or **monomers**, can join into a large **polymer**. Plants store glucose as insoluble **starch**. This keeps the concentration of dissolved particles low, so less water enters by osmosis than if the same amount of glucose were free. Animals store **glycogen** in liver and muscle cells. In plant cell walls, straight **cellulose** chains form strong fibres that resist stretching when water enters.",
          "Test separate portions of the food. Add **iodine solution** to one. A change from orange-brown to **blue-black** shows starch is present. Add blue **Benedict’s solution** to the other and heat in a hot water bath. A **reducing sugar**, such as glucose or maltose, reacts with the reagent to form a coloured solid called a **precipitate**. With the same volumes and heating conditions, a green result indicates less reducing sugar than a brick-red result. Starch alone gives a positive iodine test and leaves Benedict’s solution blue.",
          "**Fats and oils** contain carbon, hydrogen and oxygen. Each molecule consists of **one glycerol** joined to **three fatty acids**. Fat stores more energy per gram than carbohydrate. Under a seal’s skin, it also slows heat loss to cold water. To detect fat, shake the food with **ethanol**, which dissolves the fat. Add the clear extract to water. Fat is insoluble in water, so tiny droplets form and scatter light. This produces the **milky-white emulsion** shown below.",
          "**Amino acids** contain nitrogen as well as carbon, hydrogen and oxygen. Cells select from 20 common types and link them with **peptide bonds**. The order of the amino acids determines how a chain folds. Its shape helps a protein do a particular job, such as binding oxygen in haemoglobin or binding a substrate in an enzyme. **Biuret reagent** detects peptide bonds. It changes from blue to lilac or purple with protein and stays blue with a solution of free amino acids.",
          "Add fruit juice one drop at a time to **DCPIP**. Vitamin C turns the blue dye **colourless**. Use equal volumes of the same DCPIP solution and the same drop size for each juice. The same amount of vitamin C is needed to reach the end point each time. A juice that needs fewer drops supplies that amount in a smaller volume, so its vitamin C concentration is higher.",
          "A **solvent** is a liquid in which other substances dissolve. Glucose dissolved in the water of blood plasma travels from the small intestine to cells. Inside cells, dissolved molecules can move and collide with enzymes, allowing reactions to take place. In plants, water carries dissolved mineral ions from roots to leaves in the xylem.",
        ],
        comparisonTable: {
          title: "Master Summary: Elements, Building Blocks & Roles of Biological Molecules",
          headers: ["Molecule", "Chemical Elements", "Smaller molecules", "Main Biological Functions", "Chemical Test & Positive Colour"],
          rows: [
            ["Carbohydrates (Starch / Glycogen / Cellulose)", "C, H, O", "Many glucose molecules", "Glucose: respiration; Starch: plant store; Glycogen: animal store (liver); Cellulose: plant cell walls", "Starch: Iodine → blue-black; Reducing sugar: Benedict's + heat → brick-red"],
            ["Fats & oils (Lipids)", "C, H, O (less O)", "1 glycerol + 3 fatty acids", "Long-term energy store and insulation under the skin", "Ethanol + shake → pour into cold water → cloudy white emulsion"],
            ["Proteins", "C, H, O, N (+ some S)", "Amino acids joined in a chain", "Growth & repair, enzymes, antibodies, haemoglobin, cell membranes, keratin", "Biuret reagent (cold) → lilac / purple"],
            ["Water (solvent)", "H, O (H₂O)", "Water is itself a small molecule", "Solvent for metabolic reactions, transports dissolved nutrients in blood & xylem, cools body", "Not tested via food tests (needed as solvent for all reactions)"],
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
            a: "Juice A contains about three times the concentration of vitamin C in juice B. With equal drops, the ratio is 12 ÷ 4 = 3.",
          },
        ],
        examTip:
          "Read the noun in the question. For the **elements** in a protein give carbon, hydrogen, oxygen and nitrogen. For the **smaller molecules** that form it give amino acids.",
      },
      {
        section: "4.2",
        title: "The structure of DNA (Extended)",
        audioScript:
          "Section 4.2: The structure of DNA. This is an Extended syllabus topic and a guaranteed source of easy marks once you learn its rules. DNA sits inside the nucleus of almost every cell and acts as a chemical instruction code telling the cell the exact order in which to link amino acids together into proteins. A DNA molecule is made of smaller subunits called nucleotides. Each nucleotide carries one of four nitrogenous bases: A, T, C, or G — you do not need to memorise their full chemical names for IGCSE. Two long chains of nucleotides wind around each other like a twisted ladder to form a double helix. Across the middle of the ladder, chemical bonds join pairs of bases together using complementary base pairing: A always pairs with T, and C always pairs with G. Because A equals T and C equals G, if an exam tells you a DNA sample has 22 percent A, then T must also be 22 percent. Together they make 44 percent, leaving 56 percent split equally between C and G — giving 28 percent C and 28 percent G.",
        easyHook:
          "If one DNA strand reads A–C–C–T, you can work out every base opposite it. What makes that possible?",
        analogy:
          "Imagine a zip with two kinds of teeth. A round peg fits only a round socket, and a square peg fits only a square socket. If you lose one half, each tooth on the remaining half tells you exactly which partner to put back. One DNA strand guides the assembly of the other in the same way.",
        markSchemeTraps: [
          {
            wrong: "DNA is a spiral strand.",
            right: "Two strands coil around each other to form a double helix.",
            why: "A spiral could be a single coil. A double helix requires two strands.",
          },
          {
            wrong: "The bases hold the DNA together.",
            right: "Bonds between pairs of bases hold the two strands together.",
            why: "Identify what links the bases and where those links act. Each pair spans the gap between the strands.",
          },
          {
            wrong: "If A is 30%, C must be 40%.",
            right: "In double-stranded DNA, C is (100% − 30% − 30%) ÷ 2 = 20%.",
            why: "T accounts for another 30%. The remaining 40% is shared equally by C and G.",
          },
        ],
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
              "Before a cell divides, complementary pairing allows each existing strand to guide the formation of a new one.",
            tinyExample:
              "If a DNA sample contains 18% A: then T = 18%, so A + T = 36%. Remaining C + G = 100% − 36% = 64% → divide by 2 → C = 32% and G = 32%!",
          },
        ],
        subheadings: {
          0: "Look along a strand, then across the gap",
          1: "How does a strand guide copying?",
          2: "Why the order of the letters matters",
          3: "Count both strands before using percentages",
        },
        explain: [
          "Most DNA in a typical plant or animal cell is in its nucleus. Each **strand** is a chain of small units called **nucleotides**. Each nucleotide carries one base, A, T, C or G. The sides of the ladder in the diagram represent the two chains. Each rung contains a pair of bases. **Bonds between paired bases** hold the two strands together. The ladder twists into a **double helix**.",
          "Pair each letter with its partner directly across the gap. **A pairs with T** and **C pairs with G**. Opposite A–C–C–T you would place **T–G–G–A**. Before cell division the strands separate. Free nucleotides pair with the exposed bases, then join into new strands. Each original strand provides a pattern, or **template**, for its new partner.",
          "A **gene** is a length of DNA. In a gene that codes for a protein, the order of bases determines the order in which amino acids join. Changing one base can change an amino acid. That can alter the way the protein folds and, in an enzyme, whether a substrate still fits its active site.",
          "One strand might contain **A–A–A–C** and no T at all. Its partner must read **T–T–T–G**. Count all eight bases and you find three A and three T, one C and one G. Every pair contributes one of each partner. This is why the percentage rule works for a **whole double-stranded molecule**, even when it fails for one strand alone.",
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
          "For a sequence question, match each letter across the gap. For a percentage question, first check whether the data describe **both strands together**.",
      },
      {
        section: "4.3",
        title: "Interpreting food test results",
        audioScript:
          "Section 4.3. Interpreting food test results. You have a crushed biscuit and want to know what it contains. Use a fresh portion for each test. First check the method. Heat a known glucose solution with Benedict's solution in a water bath. This positive control should give a coloured precipitate. Treat distilled water in exactly the same way. This negative control should stay blue. If both controls work, look at the biscuit extract. An orange precipitate shows that a reducing sugar is present. It cannot tell you which reducing sugar. If iodine turns blue-black in a separate portion, the biscuit also contains starch. In an exam, record the colour you saw in the observations column. Put the name of the substance you detected in the conclusion column.",
        easyHook:
          "A biscuit extract stays blue after heating with Benedict’s solution. Does that settle whether it contains reducing sugar? Look at the other tubes first.",
        analogy:
          "Imagine trying a new battery tester. Check it with a fresh battery and a flat one. If both readings say flat, you would question the tester before throwing away your batteries. Known samples do the same job for a food test.",
        markSchemeTraps: [
          {
            wrong: "Observation: reducing sugar present.",
            right: "The blue solution formed an orange precipitate on heating.",
            why: "An observation reports what you saw. The nutrient you identify from that change belongs in the conclusion.",
          },
          {
            wrong: "A positive Benedict’s test proves the biscuit contains glucose.",
            right: "The biscuit contains a reducing sugar.",
            why: "Maltose would give a positive result too. This test cannot distinguish between the two sugars.",
          },
          {
            wrong: "Distilled water proves the reagent works.",
            right: "Heat Benedict’s solution with a known glucose solution as a positive control.",
            why: "A failed reagent could also stay blue in water. A known reducing sugar should produce a visible change.",
          },
        ],
        stepChain: {
          title: "How to check an unknown food",
          steps: [
            { label: "Separate", detail: "Use a fresh portion and a clean tube for each test so reagents cannot interfere." },
            { label: "Check", detail: "Run known positive and negative samples under the same conditions." },
            { label: "Observe", detail: "Record the starting colour, final colour and any solid or cloudiness." },
            { label: "Conclude", detail: "Use each result to name the substance detected. A mixed food can give several positive results." },
          ],
        },
        subheadings: {
          0: "What if all three tubes stay blue?",
          1: "Can a biscuit contain starch and reducing sugar?",
        },
        explain: [
          "Use three labelled tubes containing equal volumes of **glucose solution**, **distilled water** and **biscuit extract**. Add equal volumes of Benedict’s solution and heat together for the same time in a hot water bath. Glucose should give a coloured precipitate. If even the glucose tube stays blue, check the reagent and bath temperature, then repeat the test. You cannot yet draw a conclusion about the biscuit.",
          "Suppose both controls give the expected results and the biscuit extract forms an orange precipitate. You have detected **reducing sugar**. Now add iodine solution to a fresh portion of crushed biscuit. A blue-black colour shows **starch** is present too. Each test detects a different substance, so both conclusions can be true.",
        ],
        comparisonTable: {
          title: "A valid set of results for one biscuit",
          headers: ["Sample", "Test", "Observation", "Conclusion"],
          rows: [
            ["Glucose solution", "Benedict’s and heat", "Blue to brick-red precipitate", "Positive control worked"],
            ["Distilled water", "Benedict’s and heat", "Remained blue", "Negative control worked"],
            ["Biscuit extract", "Benedict’s and heat", "Blue to orange precipitate", "Reducing sugar detected"],
            ["Fresh biscuit sample", "Iodine solution", "Orange-brown to blue-black", "Starch detected"],
          ],
        },
        keyWords: [
          { term: "Positive control", meaning: "A sample known to contain the substance being tested for. It checks that the method can detect it." },
          { term: "Negative control", meaning: "A sample known to lack the substance. An unexpected positive result can reveal contamination." },
          { term: "Precipitate", meaning: "An insoluble solid that forms in a solution during a chemical reaction." },
        ],
        quickQuestions: [
          {
            q: "6. The water control forms a red precipitate. Can you trust a red result in the biscuit tube?",
            a: "No. The negative control should remain blue. Contamination could explain both results. Repeat with clean apparatus and fresh solutions.",
          },
          {
            q: "7. Both controls worked. Another food gave an orange-brown iodine result and a purple Biuret result. What can you conclude?",
            a: "Protein was detected. No starch was detected. The iodine result tells you nothing about reducing sugars.",
          },
        ],
        examTip:
          "Use **no reducing sugar detected** for a valid negative result. A small amount could be below the level this test can detect.",
      },
    ],
    examPrep: [
      {
        tag: "Paper 2 & 4 · Food Tests",
        pattern: "Identify nutrients in an unknown meal from a reagent results table",
        steps: [
          "Match each reagent row cleanly: Iodine = starch; Benedict's (+ heat!) = reducing sugar; Biuret = protein; Ethanol + water = lipid; DCPIP = vitamin C.",
          "Check whether the colour CHANGED from the starting reagent colour (blue Biuret = no protein detected, purple Biuret = protein detected).",
          "Quote BOTH starting and ending colours if asked to describe how to carry out the test.",
        ],
        modelPhrase:
          "Add Benedict's solution and heat in a water bath at 80 °C; a colour change from blue to green, yellow, orange, or brick-red precipitate indicates reducing sugar is present.",
        watchOut: "Forgetting HEAT for Benedict's test or adding water BEFORE ethanol in the lipid emulsion test.",
        warmUp: {
          q: "A food extract turns blue-black with iodine, stays blue with Biuret, and turns brick-red with heated Benedict's. Which nutrients were detected?",
          a: "Starch and reducing sugar were detected. No protein was detected.",
        },
      },
      {
        tag: "Paper 4 · Extended Elements & Monomers",
        pattern: "Link chemical elements (C, H, O, N) and monomers to polymers & root-nodule/plant protein questions",
        steps: [
          "Carbohydrates & lipids: C, H, O only. Proteins: C, H, O, N (plus sometimes sulfur S).",
          "Name the building blocks: glucose → starch/glycogen/cellulose; 1 glycerol + 3 fatty acids → fat; amino acids → protein.",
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
      { text: "Proteins contain C, H, O and N. Chains of amino acids fold into specific shapes. Biuret reagent turns from blue to lilac or purple." },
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
        "The sugar in milk is **lactose**. Cells lining the small intestine make **lactase**, an enzyme that splits lactose into two smaller sugars that can be absorbed. Many people make less lactase as they grow older. More lactose then reaches the large intestine, where bacteria break it down and produce gas.",
      takeaway:
        "Trace what happens to one substrate molecule. Then ask how changing conditions affect the number of molecules converted each second.",
    },
    sections: [
      {
        section: "5.1",
        title: "Biological catalysts & specificity",
        audioScript:
          "Section 5.1: Biological catalysts and specificity. A catalyst is a substance that increases the rate of a chemical reaction and is not changed by the reaction. Inside living organisms, catalysts are made of folded protein molecules called enzymes. Because cells carry out thousands of metabolic reactions at body temperature, enzymes are essential to keep reaction rates fast enough to sustain life. How does an enzyme work? Folded into its 3D surface is a special dent called the active site. A substrate molecule with a complementary shape slots perfectly into the active site like a key fitting a lock, creating a temporary enzyme-substrate complex. Inside that pocket, the enzyme converts the substrate into new product molecules. The products break away, leaving the active site completely unchanged and ready for the next substrate molecule — thousands of times every second. Because every enzyme's active site has a unique 3D shape, each enzyme acts on only one specific complementary substrate. For instance, amylase only fits starch and cannot break down proteins or fats.",
        easyHook:
          "A drop of lactase can break down many molecules of milk sugar. Why does the lactase last while the sugar disappears?",
        analogy:
          "Think of a pencil sharpener. A pencil slides into its shaped opening, but a broad marker cannot. The pencil changes and the shavings fall away. The sharpener is ready for another pencil. An enzyme also selects what fits and releases the products, but the change it makes is chemical.",
        markSchemeTraps: [
          {
            wrong: "The enzyme is used up as it reacts.",
            right: "The enzyme remains unchanged at the end of the reaction.",
            why: "The substrate is converted into products. Once they leave, the active site can bind another substrate.",
          },
          {
            wrong: "The substrate and enzyme have the same shape.",
            right: "The active site has a shape complementary to the substrate.",
            why: "Specificity depends on the fit between the substrate and one part of the enzyme.",
          },
          {
            wrong: "The substrate collides and becomes a product.",
            right: "The substrate binds to the active site to form an enzyme–substrate complex.",
            why: "A collision can end with the molecules bouncing apart. Binding explains the temporary step before products form.",
          },
        ],
        stepChain: {
          title: "How Every Enzyme Catalyses a Reaction (Break Down OR Build Up)",
          steps: [
            { label: "1. Random collision", detail: "Substrate molecule collides with the enzyme's uniquely shaped 3D pocket (the active site)." },
            { label: "2. Complementary fit", detail: "Because their shapes are complementary (like puzzle pieces), they lock together into an enzyme–substrate complex." },
            { label: "3. Chemical change", detail: "The enzyme converts the substrate into new product(s) — either splitting a big molecule apart (e.g. starch → maltose) or joining small ones together!" },
            { label: "4. Release & reuse", detail: "Products leave the active site. The unchanged enzyme can bind another substrate." },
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
          0: "Why do cells need catalysts?",
          1: "Follow one molecule through the active site",
          2: "Why would adding more amylase make no difference?",
          3: "What makes the reaction slow down?",
        },
        explain: [
          "A reaction’s **rate** tells you how much substrate is used or how much product forms per unit time. Hydrogen peroxide forms during metabolism and can damage cells if it builds up. It breaks down slowly by itself. **Catalase** speeds up this reaction, producing water and oxygen fast enough to protect the cell. A **catalyst** increases reaction rate and is unchanged at the end. **Enzymes** are proteins that act as biological catalysts.",
          "Start with **lactose**, the sugar in milk. This is the **substrate**. It moves at random until it collides with a lactase molecule in a suitable orientation. Its shape fits a small region of lactase called the **active site**. The two bind to form a temporary **enzyme–substrate complex**. With the substrate held in position, the reaction needs less energy to get started. Lactose reacts with water to form two **products**, glucose and galactose. Both leave. The same lactase molecule can now bind another lactose molecule.",
          "Amylase and lactose can collide, but the active site of amylase is **not complementary** to lactose. The substrate cannot bind in the position needed for the reaction. Extra amylase increases the number of collisions without producing the right complex. This is **specificity**. For the same reason, a detergent needs a protease for egg protein and a lipase for grease.",
          "Imagine a fixed amount of lactase in milk at a steady temperature and pH. At first, lactose molecules are plentiful. As more are converted into products, fewer remain to collide with active sites. Fewer complexes form each second, so the reaction slows. If adding more lactose restarts the reaction, you have evidence that **active enzyme remains**.",
        ],
        keyWords: [
          { term: "Catalyst", meaning: "A substance that increases the rate of a chemical reaction without being permanently changed by it." },
          { term: "Enzyme", meaning: "A protein that acts as a biological catalyst. Metabolism depends on many different enzymes." },
          { term: "Substrate", meaning: "The specific starting molecule upon which an enzyme acts." },
          { term: "Active site", meaning: "The specific 3D pocket on an enzyme whose shape is complementary to its substrate." },
          { term: "Enzyme–substrate complex", meaning: "The temporary structure formed when a substrate binds into the enzyme's active site." },
          { term: "Complementary", meaning: "Having matching opposite shapes that fit together precisely (like two interlocking puzzle pieces)." },
        ],
        quickQuestions: [
          {
            q: "1. Explain why removing both fat stains and protein stains from clothes requires a washing powder containing TWO different enzymes.",
            a: "A lipase active site is complementary to fat molecules. Protein molecules cannot bind there. A protease has a differently shaped active site that binds the protein and helps break it down.",
          },
          {
            q: "2. Why does a student lose marks if they write 'the enzyme and substrate have the same shape'?",
            a: "Two identical shapes do not interlock! You must state that the active site and substrate have **complementary shapes** so the substrate fits into the active site.",
          },
        ],
        examTip:
          "For a question about **specificity**, name the substrate, identify the active site and describe their fit. For a question about **reuse**, explain what happens after the products leave.",
      },
      {
        section: "5.2",
        title: "Factors that affect enzymes: Temperature & pH",
        audioScript:
          "Section 5.2: Factors that affect enzymes — temperature and pH. Picture the temperature graph as an asymmetric hill: it rises steadily to a peak, then plunges steeply down to zero. At low temperatures near zero degrees Celsius, molecules have very little kinetic energy, so enzymes and substrates move slowly and rarely collide — the enzyme is inactive, NOT denatured, and warming it back up restores activity. As temperature increases toward the optimum, molecules gain kinetic energy, move faster, and make more frequent effective collisions, forming more enzyme-substrate complexes per second. At the optimum temperature — around 37 degrees Celsius for human enzymes, or 75 degrees Celsius for hot-spring bacteria — reaction rate hits its maximum. Above the optimum, excessive thermal vibrations snap the bonds holding the enzyme's 3D shape. The enzyme denatures: its active site permanently changes shape so the substrate no longer fits, and reaction rate crashes to zero. Now look at pH: each enzyme works best at its own optimum pH — acidic pH 2 for stomach pepsin, neutral pH 7 for salivary amylase, and alkaline pH 8 to 9 for intestinal enzymes. Moving pH too high or too low disrupts bonds in the protein, changes the shape of the active site, and denatures the enzyme. Never write that enzymes die — always write that they denature!",
        easyHook:
          "Two tubes of amylase work slowly. One has been chilled and the other boiled. If both return to 37 °C, which one can digest starch again?",
        analogy:
          "Imagine a sorting machine that takes coins through a narrow slot. A slow conveyor delivers few coins each minute. Speeding it up helps, until heat warps the slot. Now even a stream of coins cannot pass through. Temperature affects both how often molecules meet and how well they fit.",
        markSchemeTraps: [
          {
            wrong: "The cold has denatured the enzyme.",
            right: "At low temperatures, molecules have less kinetic energy and collide less frequently.",
            why: "Cooling usually leaves the active site intact. Warming can restore the rate.",
          },
          {
            wrong: "Heat kills the enzyme.",
            right: "The enzyme denatures and its active site loses its complementary shape.",
            why: "An enzyme is a protein. Even frequent collisions produce fewer complexes when the substrate no longer fits.",
          },
          {
            wrong: "An enzyme always works best at pH 7.",
            right: "Pepsin has an optimum near pH 2 in the stomach.",
            why: "Read the peak for the enzyme shown. Acidic conditions favour pepsin but reduce salivary amylase activity.",
          },
        ],
        stepChain: {
          title: "The 3-Zone Temperature Story + pH Rule",
          steps: [
            { label: "Zone 1 · Cold (0–15 °C)", detail: "Less kinetic energy means fewer effective collisions per second. Active sites keep their shape." },
            { label: "Zone 2 · Warming to Optimum (~37 °C)", detail: "More kinetic energy → faster movement → higher frequency of effective collisions → maximum enzyme–substrate complexes/sec." },
            { label: "Zone 3 · Too Hot (> Optimum)", detail: "As more enzyme molecules denature, fewer active sites fit the substrate. The rate falls." },
            { label: "pH Shift (Too Acidic / Alkaline)", detail: "Each enzyme has an optimum pH. Extremes can disrupt the bonds that maintain the shape of its active site." },
          ],
        },
        subheadings: {
          0: "Why the temperature curve rises and then falls",
          1: "Why pepsin and amylase peak at different pH values",
          2: "How to measure the effect of pH",
          3: "Why a low point can show the fastest rate",
          4: "How to tell slowing from denaturation",
        },
        explain: [
          "Below the **optimum**, warming gives enzyme and substrate molecules more **kinetic energy**. They move faster and collide more frequently. More collisions lead to binding, so more **enzyme–substrate complexes** form per second. The rate reaches a maximum at the optimum temperature. With further heating, bonds maintaining the folded protein shape break. More enzyme molecules **denature**. Their active sites change shape and no longer fit the substrate. Molecules still move rapidly, but fewer collisions lead to binding. The rate falls.",
          "A pH below 7 is acidic, 7 is neutral and above 7 is alkaline. **Pepsin** works fastest in acidic stomach contents near pH 2. **Salivary amylase** works fastest near pH 7. Moving away from an enzyme’s optimum can alter the charges in its active site, reducing binding. An **extreme pH** can disrupt bonds that maintain the protein’s shape and denature the enzyme. A small fall in activity alone does not show permanent damage.",
          "**Catalase** breaks down hydrogen peroxide (`2H₂O₂ → 2H₂O + O₂`). Oxygen bubbles attach to a disc soaked in catalase and lift it to the surface. Compare discs of the same size at the same depth, temperature and peroxide concentration. Use a different **buffer** to maintain each chosen pH. Where oxygen forms fastest, the disc rises soonest. Repeat each measurement to see how much the times vary.",
          "Read the vertical axis first. If it shows **rate**, find the highest point. If it shows **time to reach the same end point**, find the lowest point. For example, two discs take 20 s and 40 s to rise. Their relative rates are `1 ÷ 20 = 0.050 s⁻¹` and `1 ÷ 40 = 0.025 s⁻¹`. The first reaction is twice as fast. A short time means the same change happened more quickly.",
          "Bring the chilled and previously boiled amylase samples to the same temperature and pH. Give each an equal amount of fresh starch. The chilled sample should recover because its active sites retained their shape. The boiled sample should show little or no activity because its active sites have changed shape. Cooling it again does not restore their fit.",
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
          { term: "Buffer solution", meaning: "A solution that resists changes in pH when small amounts of acid or alkali are added." },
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
              heading: "Read the peak before explaining the fall",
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
            a: "Boiling denatures the enzyme. Cool the boiled sample to the test temperature before adding substrate. Comparing it with an unboiled sample under identical conditions shows how much reaction occurs without active enzyme.",
          },
        ],
        examTip:
          "Quote the optimum **from the graph** with the correct units. Explain the rising slope using effective collisions per second and the falling slope using the loss of active sites that fit the substrate.",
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
          "Enzyme X is pepsin, a protease that breaks proteins into shorter peptides in the acidic stomach (optimum near pH 2). Enzyme Y is salivary amylase, which breaks starch down into maltose.",
        watchOut: "Picking the peak of X when asked where BOTH X and Y are active — check that BOTH curves are above the x-axis at your chosen pH!",
        warmUp: {
          q: "On Fig. 2.1, Enzyme X is active from pH 1 to pH 7 and Enzyme Y is active from pH 4 to pH 10. State one pH where BOTH are active and one pH where Y shows no activity.",
          a: "Both enzymes are active at pH 5.5. Y shows no activity at pH 2. A rate of zero alone cannot establish whether the change is permanent.",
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
      { text: "High temperatures and extreme pH can denature an enzyme. Its active site changes shape so the substrate no longer fits.", extended: true },
      { text: "Cooling reduces the frequency of effective collisions. Warming can restore activity because the active site has kept its shape." },
    ],
  },
};
