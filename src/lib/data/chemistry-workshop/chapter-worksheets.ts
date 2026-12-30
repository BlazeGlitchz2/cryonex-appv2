import type { BioChapterWorksheet } from "@/lib/data/biology-workshop/types";

export type ChemChapterWorksheet = BioChapterWorksheet;

export const CHEMISTRY_CHAPTER_WORKSHEETS: ChemChapterWorksheet[] = [
  {
    chapterNumber: 3,
    objectiveId: "chem-ch3-bonding",
    title: "Chapter 3 — Chemical Bonding (0620 Past-Paper Pack)",
    studyListPages: "Cambridge 5e · p. 49–71",
    syllabusCodes: "0620 · 2.4 – 2.7 (Core & Extended)",
    sourceSummary: "High-yield Cambridge IGCSE 0620 Paper 2 & Paper 4 bonding, lattice, and conductivity patterns",
    recommendedMinutes: 40,
    examPatterns: [
      {
        title: "Structure & Melting Point Comparison Table",
        frequency: "Very High (90%+)",
        marks: "1–4 marks",
        howToSpot: "Table of melting point + solid/molten conductivity asking which row is ionic, simple molecular, giant covalent, or metallic.",
        examinerTrap: "Saying 'covalent bonds are weak' for simple molecules — always say 'weak intermolecular forces between molecules'!",
      },
      {
        title: "Conductivity Particle Distinction (Ions vs Electrons)",
        frequency: "Core Guaranteed",
        marks: "2–3 marks",
        howToSpot: "Compare solid NaCl, molten NaCl, graphite, and copper wire.",
        examinerTrap: "Saying molten NaCl conducts via 'free electrons' (WRONG — molten/aqueous ionic compounds conduct via mobile IONS!).",
      },
      {
        title: "Diamond, Graphite & Silicon(IV) Oxide (SiO₂)",
        frequency: "Very High (90%+)",
        marks: "3–5 marks",
        howToSpot: "Asked why graphite is soft/conducts while diamond/SiO₂ is hard/insulating.",
        examinerTrap: "Saying 'covalent bonds between layers' in graphite (NO — weak forces between layers!).",
      },
      {
        title: "Metallic Bonding & Malleability (Extended)",
        frequency: "High (75%+)",
        marks: "2–4 marks",
        howToSpot: "Define metallic bonding and explain why metals bend without snapping.",
        examinerTrap: "Forgetting BOTH parts: 'regular layers of positive metal ions slide over each other' + 'sea of delocalised electrons'.",
      },
    ],
    quickRules: [
      "Simple covalent: weak intermolecular forces → low MP/BP, never conducts",
      "Giant ionic lattice: strong electrostatic attraction (+ ↔ −) → high MP; conducts ONLY when molten or (aq) via mobile IONS",
      "Diamond (4 bonds/C, hard insulator) · Graphite (3 bonds/C, sliding layers + delocalised e⁻) · SiO₂ (Si→4O, O→2Si, like diamond)",
      "Metallic bonding: electrostatic attraction between positive ions in a regular lattice and a sea of delocalised electrons",
    ],
    mcqs: [
      {
        number: 1,
        paperCode: "0620/22/M/J · Pattern",
        sourceLabel: "Structure-property matrix",
        prompt: "Which row correctly describes the melting point and electrical conductivity of an ionic compound such as sodium chloride?",
        tableHeaders: ["Row", "Melting point", "Conducts when solid", "Conducts when molten"],
        options: [
          { letter: "A", text: "Low | No | No", cols: ["Low", "No", "No"] },
          { letter: "B", text: "High | Yes | Yes", cols: ["High", "Yes", "Yes"] },
          { letter: "C", text: "High | No | Yes", cols: ["High", "No", "Yes"] },
          { letter: "D", text: "Low | No | Yes", cols: ["Low", "No", "Yes"] },
        ],
        correct: "C",
        explanation: "Ionic compounds have high melting points (strong electrostatic attraction in a giant lattice), do NOT conduct when solid (ions fixed), and DO conduct when molten (ions free to move).",
        deep: {
          inPlainEnglish: "Ionic = High MP, Solid NO, Molten YES.",
          conceptFromZero: "A giant ionic lattice holds alternating positive and negative ions tightly until melted or dissolved.",
          steps: ["High melting point eliminates A and D.", "Solid ions cannot move → eliminates B.", "Row C matches all three columns."],
          whyRightAndWrong: "C is ionic; A is simple molecular; B is a metal or graphite.",
        },
      },
      {
        number: 2,
        paperCode: "0620/21/O/N · Pattern",
        sourceLabel: "Shared electrons in N₂ & CO₂",
        prompt: "How many electrons are shared in total in one molecule of carbon dioxide (CO₂) and one molecule of nitrogen (N₂)?",
        tableHeaders: ["Row", "Shared electrons in CO₂", "Shared electrons in N₂"],
        options: [
          { letter: "A", text: "4 | 3", cols: ["4", "3"] },
          { letter: "B", text: "4 | 6", cols: ["4", "6"] },
          { letter: "C", text: "8 | 3", cols: ["8", "3"] },
          { letter: "D", text: "8 | 6", cols: ["8", "6"] },
        ],
        correct: "D",
        explanation: "CO₂ has two double bonds (O=C=O = 4 pairs = 8 shared electrons); N₂ has one triple bond (N≡N = 3 pairs = 6 shared electrons).",
        deep: {
          inPlainEnglish: "Count PAIRS first, then multiply by 2 for ELECTRONS!",
          conceptFromZero: "Each covalent line represents 1 shared pair = 2 electrons.",
          steps: ["O=C=O has 4 lines → 4 × 2 = 8 shared electrons.", "N≡N has 3 lines → 3 × 2 = 6 shared electrons."],
          whyRightAndWrong: "D counts electrons (8 and 6); A confuses pairs with electrons.",
        },
      },
      {
        number: 3,
        paperCode: "0620/23/M/J · Pattern",
        sourceLabel: "Simple molecular boiling point",
        prompt: "Methane (CH₄) boils at −162 °C. Which statement correctly explains why methane has a very low boiling point?",
        options: [
          { letter: "A", text: "The covalent bonds between carbon and hydrogen atoms are weak" },
          { letter: "B", text: "The intermolecular forces between methane molecules are weak" },
          { letter: "C", text: "Methane contains no delocalised electrons" },
          { letter: "D", text: "Methane has a giant covalent lattice with sliding layers" },
        ],
        correct: "B",
        explanation: "Boiling methane only overcomes weak intermolecular forces between separate CH₄ molecules; the strong C–H covalent bonds inside each molecule do not break.",
        deep: {
          inPlainEnglish: "Low BP in simple molecules = weak intermolecular forces, NEVER weak covalent bonds!",
          conceptFromZero: "Intermolecular forces act between separate molecules and require very little thermal energy to overcome.",
          steps: ["CH₄ is a simple covalent molecule.", "Boiling separates whole CH₄ molecules.", "Match to B."],
          whyRightAndWrong: "B is the exact Cambridge [B1] wording; A is the #1 exam trap.",
        },
      },
      {
        number: 4,
        paperCode: "0620/22/O/N · Pattern",
        sourceLabel: "Graphite vs Diamond",
        prompt: "Which row correctly compares the bonding and electrical conductivity of diamond and graphite?",
        tableHeaders: ["Row", "Bonds per C in diamond", "Bonds per C in graphite", "Conducts electricity"],
        options: [
          { letter: "A", text: "4 | 3 | Graphite only", cols: ["4", "3", "Graphite only"] },
          { letter: "B", text: "3 | 4 | Diamond only", cols: ["3", "4", "Diamond only"] },
          { letter: "C", text: "4 | 3 | Both diamond and graphite", cols: ["4", "3", "Both diamond and graphite"] },
          { letter: "D", text: "4 | 4 | Neither", cols: ["4", "4", "Neither"] },
        ],
        correct: "A",
        explanation: "Diamond has 4 covalent bonds per C (no free electrons); graphite has 3 covalent bonds per C leaving 1 delocalised electron per carbon atom to conduct electricity.",
        deep: {
          inPlainEnglish: "Diamond = 4 bonds (insulator); Graphite = 3 bonds + 1 free electron (conductor).",
          conceptFromZero: "Carbon is in Group IV so it has 4 outer-shell electrons.",
          steps: ["Diamond uses all 4 outer electrons in bonds.", "Graphite uses 3, leaving 1 delocalised electron.", "Row A matches."],
          whyRightAndWrong: "A is exact; B swaps diamond and graphite.",
        },
      },
      {
        number: 5,
        paperCode: "0620/21/M/J · Pattern",
        sourceLabel: "Silicon(IV) oxide (Extended)",
        prompt: "Which statement about the structure and properties of silicon(IV) oxide (SiO₂) is correct?",
        options: [
          { letter: "A", text: "It is a simple covalent molecule with a low melting point" },
          { letter: "B", text: "Each silicon atom is bonded to four oxygen atoms and each oxygen atom is bonded to two silicon atoms" },
          { letter: "C", text: "It conducts electricity when solid because it contains delocalised electrons" },
          { letter: "D", text: "It is a giant ionic lattice made of Si⁴⁺ and O²⁻ ions" },
        ],
        correct: "B",
        explanation: "Silicon(IV) oxide has a giant covalent tetrahedral lattice similar to diamond: each Si bonds to 4 O atoms and each O bonds to 2 Si atoms.",
        deep: {
          inPlainEnglish: "SiO₂ = giant covalent tetrahedral lattice (like diamond), NOT a gas like CO₂!",
          conceptFromZero: "Every Si forms 4 covalent bonds and every O forms 2 covalent bonds in a continuous 3D network.",
          steps: ["Recall SiO₂ is sand/quartz — hard, very high MP, insulator.", "Match exact bond ratio Si→4O, O→2Si in B."],
          whyRightAndWrong: "B is the exact Extended syllabus statement.",
        },
      },
      {
        number: 6,
        paperCode: "0620/22/F/M · Pattern",
        sourceLabel: "Metallic bonding & malleability",
        prompt: "Why are pure metals such as copper malleable?",
        options: [
          { letter: "A", text: "The covalent bonds between metal atoms are weak" },
          { letter: "B", text: "Regular layers of positive metal ions can slide over each other" },
          { letter: "C", text: "Metal atoms share pairs of outer electrons in simple molecules" },
          { letter: "D", text: "Positive and negative ions attract each other in a rigid ionic lattice" },
        ],
        correct: "B",
        explanation: "In a pure metal, positive ions sit in regular layers inside a sea of delocalised electrons; when hammered, the layers slide over each other without breaking the metallic bond.",
        deep: {
          inPlainEnglish: "Pure metal = neat layers of positive ions that slide cleanly!",
          conceptFromZero: "The delocalised electron sea acts like flexible glue holding the shifted layers together.",
          steps: ["Identify malleable = can be hammered into shape without shattering.", "Choose B: regular layers of positive ions slide."],
          whyRightAndWrong: "B is exact; D describes brittle ionic lattices.",
        },
      },
      {
        number: 7,
        paperCode: "0620/23/O/N · Pattern",
        sourceLabel: "Ion electron configuration",
        prompt: "Magnesium is in Group II (2,8,2) and oxygen is in Group VI (2,6). What happens when magnesium reacts with oxygen to form magnesium oxide (MgO)?",
        options: [
          { letter: "A", text: "Each Mg atom shares two electrons with one O atom" },
          { letter: "B", text: "Each Mg atom loses two electrons to form Mg²⁺ and each O atom gains two electrons to form O²⁻" },
          { letter: "C", text: "Each Mg atom gains two electrons to form Mg²⁻ and each O atom loses two electrons to form O²⁺" },
          { letter: "D", text: "Each Mg atom loses one electron to form Mg⁺ and each O atom gains one electron to form O⁻" },
        ],
        correct: "B",
        explanation: "Magnesium (metal) loses 2 outer electrons to achieve 2,8 (Mg²⁺), and oxygen (non-metal) gains those 2 electrons to achieve 2,8 (O²⁻).",
        deep: {
          inPlainEnglish: "Metal loses → positive; Non-metal gains → negative.",
          conceptFromZero: "2,8,2 loses 2 → 2,8 (Mg²⁺); 2,6 gains 2 → 2,8 (O²⁻).",
          steps: ["Mg + O = metal + non-metal → ionic transfer (eliminates A).", "Mg loses 2e⁻ (+2), O gains 2e⁻ (−2) → B."],
          whyRightAndWrong: "B has the right transfer direction and exact charges.",
        },
      },
      {
        number: 8,
        paperCode: "0620/21/M/J · Pattern",
        sourceLabel: "Conducting particles",
        prompt: "Which row correctly identifies the mobile particles that carry electric current in copper wire and in molten lead(II) bromide?",
        tableHeaders: ["Row", "Copper wire", "Molten lead(II) bromide"],
        options: [
          { letter: "A", text: "Delocalised electrons | Delocalised electrons", cols: ["Delocalised electrons", "Delocalised electrons"] },
          { letter: "B", text: "Mobile ions | Mobile ions", cols: ["Mobile ions", "Mobile ions"] },
          { letter: "C", text: "Delocalised electrons | Mobile ions", cols: ["Delocalised electrons", "Mobile ions"] },
          { letter: "D", text: "Mobile ions | Delocalised electrons", cols: ["Mobile ions", "Delocalised electrons"] },
        ],
        correct: "C",
        explanation: "Metals (copper) conduct via delocalised electrons; molten ionic compounds (lead(II) bromide) conduct via mobile ions (Pb²⁺ and Br⁻).",
        deep: {
          inPlainEnglish: "Metals & graphite = electrons; Molten/aqueous ionic = ions!",
          conceptFromZero: "Any electrical conductor needs mobile charged particles — either electrons or ions.",
          steps: ["Copper is a metal → delocalised electrons.", "Molten PbBr₂ is ionic → mobile ions.", "Row C."],
          whyRightAndWrong: "C gets both right; A and D mix up electrons and ions.",
        },
      },
    ],
    structured: [
      {
        number: 1,
        paperCode: "0620/42 · Extended Structure & Bonding",
        title: "Comparing Ionic MgO and Covalent CO₂",
        stem: "Magnesium oxide (MgO) melts at 2852 °C, whereas carbon dioxide (CO₂) sublimes at −78 °C.",
        totalMarks: 7,
        parts: [
          {
            label: "(a)",
            marks: 4,
            commandWord: "Explain",
            prompt: "Explain, in terms of structure and bonding, why magnesium oxide has a much higher melting point than carbon dioxide.",
            markScheme: [
              "[B1] MgO has a giant ionic lattice",
              "[B1] Strong electrostatic forces of attraction between oppositely charged ions (Mg²⁺ and O²⁻) require a large amount of energy to overcome",
              "[B1] CO₂ has a simple molecular structure",
              "[B1] Weak intermolecular forces between CO₂ molecules require little energy to overcome",
            ],
            finalAnswer: "MgO has a giant ionic lattice with strong electrostatic attractions between oppositely charged ions that need a large amount of energy to overcome. CO₂ has a simple molecular structure with weak intermolecular forces between molecules that need very little energy to overcome.",
            deep: {
              inPlainEnglish: "Always hit 4 points: (1) MgO structure, (2) strong ionic attraction + lots of energy, (3) CO₂ structure, (4) weak intermolecular forces + little energy.",
              conceptFromZero: "Melting point depends on the strength of the forces overcome when particles separate.",
              steps: ["Name MgO's structure & force.", "Name CO₂'s structure & force.", "Compare the energy needed."],
              watchOut: "NEVER write 'CO₂ has weak covalent bonds'!",
            },
          },
          {
            label: "(b)",
            marks: 3,
            commandWord: "Explain",
            prompt: "Explain why solid magnesium oxide does not conduct electricity, whereas molten magnesium oxide and solid copper both conduct electricity.",
            markScheme: [
              "[B1] Solid MgO: ions are fixed in position in the lattice and cannot move",
              "[B1] Molten MgO: ions are free to move and carry charge",
              "[B1] Solid copper: delocalised electrons are free to move throughout the metallic lattice",
            ],
            finalAnswer: "In solid MgO, the ions are fixed in the lattice and cannot move. When molten, the ions are free to move and carry charge. In solid copper, delocalised electrons are free to move through the metallic lattice.",
            deep: {
              inPlainEnglish: "Three states, three crisp reasons: fixed ions → mobile ions → delocalised electrons.",
              conceptFromZero: "Current requires mobile charged particles.",
              steps: ["State why solid MgO fails.", "State why molten MgO works (ions).", "State why copper works (delocalised electrons)."],
              watchOut: "Do not say copper ions move or molten MgO has free electrons.",
            },
          },
        ],
      },
      {
        number: 2,
        paperCode: "0620/41 · Extended Giant Covalent",
        title: "Diamond, Graphite & Silicon(IV) Oxide",
        stem: "Diamond and graphite are both giant covalent structures of carbon. Silicon(IV) oxide (SiO₂) is also a giant covalent substance.",
        totalMarks: 6,
        parts: [
          {
            label: "(a)",
            marks: 4,
            commandWord: "Explain",
            prompt: "Explain why graphite is soft and conducts electricity, whereas diamond is very hard and does not conduct electricity.",
            markScheme: [
              "[B1] Graphite: each C bonded to 3 C in layers with weak forces between layers so layers slide over each other (soft)",
              "[B1] Graphite: 1 delocalised electron per carbon atom is free to move to conduct electricity",
              "[B1] Diamond: each C bonded to 4 C in a rigid 3D tetrahedral lattice (very hard)",
              "[B1] Diamond: no delocalised/free electrons (all 4 outer electrons used in bonding) so it does not conduct",
            ],
            finalAnswer: "In graphite, each carbon forms 3 bonds in hexagonal layers held by weak forces so layers slide (soft), and the 4th electron per carbon is delocalised to conduct electricity. In diamond, each carbon forms 4 strong bonds in a rigid tetrahedral lattice (very hard) with no free electrons.",
            deep: {
              inPlainEnglish: "Hit BOTH hardness AND conductivity for BOTH graphite and diamond (4 marks = 4 clear links).",
              conceptFromZero: "Carbon has 4 outer electrons: 4 bonds in diamond, 3 bonds + 1 free electron in graphite.",
              steps: ["Graphite layers + weak forces → soft.", "Graphite delocalised e⁻ → conducts.", "Diamond 4 bonds tetrahedral → hard.", "Diamond no free e⁻ → insulator."],
              watchOut: "Never say weak covalent bonds between graphite layers.",
            },
          },
          {
            label: "(b)",
            marks: 2,
            commandWord: "Describe",
            prompt: "Describe the bonding in silicon(IV) oxide (SiO₂) and state ONE physical property it shares with diamond.",
            markScheme: [
              "[B1] Giant covalent tetrahedral structure where each Si atom is bonded to 4 O atoms and each O atom is bonded to 2 Si atoms",
              "[B1] Very high melting point / very hard / does not conduct electricity (any 1)",
            ],
            finalAnswer: "SiO₂ has a giant covalent tetrahedral lattice in which each Si is bonded to 4 O atoms and each O is bonded to 2 Si atoms. Like diamond, it has a very high melting point (and is very hard / does not conduct electricity).",
            deep: {
              inPlainEnglish: "Si→4O, O→2Si + giant covalent tetrahedral + same properties as diamond.",
              conceptFromZero: "Silicon is in Group IV just like carbon.",
              steps: ["State the exact 4:2 covalent bond arrangement.", "State one shared property."],
              watchOut: "Do not describe SiO₂ as a simple molecule like CO₂.",
            },
          },
        ],
      },
      {
        number: 3,
        paperCode: "0620/43 · Extended Metallic Bonding",
        title: "Metallic Bonding in Aluminium",
        stem: "Aluminium is used to make overhead electrical cables and thin kitchen foil.",
        totalMarks: 5,
        parts: [
          {
            label: "(a)",
            marks: 2,
            commandWord: "Describe",
            prompt: "Describe the bonding in a metal such as aluminium.",
            markScheme: [
              "[B1] Giant metallic lattice of positive metal ions (Al³⁺) in regular layers",
              "[B1] Electrostatic attraction between the positive ions and a sea of delocalised electrons",
            ],
            finalAnswer: "Metallic bonding is the strong electrostatic attraction between positive aluminium ions arranged in a regular giant lattice and a sea of delocalised electrons.",
            deep: {
              inPlainEnglish: "Positive ions in a regular lattice + electrostatic attraction to a sea of delocalised electrons.",
              conceptFromZero: "Metal atoms release their outer electrons into a shared delocalised sea.",
              steps: ["Name positive ions in a regular lattice.", "Name electrostatic attraction to the sea of delocalised electrons."],
              watchOut: "Say 'positive metal ions', NOT 'metal atoms'!",
            },
          },
          {
            label: "(b)",
            marks: 3,
            commandWord: "Explain",
            prompt: "Explain why aluminium can be rolled into thin foil and used for electrical cables.",
            markScheme: [
              "[B1] Malleable (for foil): regular layers of positive ions can slide over each other",
              "[B1] Metallic bond stays intact (held by the sea of delocalised electrons)",
              "[B1] Good electrical conductor (for cables): delocalised electrons are free to move and carry charge",
            ],
            finalAnswer: "Aluminium is malleable because regular layers of positive ions can slide over each other without breaking the metallic bond. It conducts electricity because its delocalised electrons are free to move throughout the lattice.",
            deep: {
              inPlainEnglish: "Foil = malleable (layers slide); Cables = conducts (delocalised electrons move).",
              conceptFromZero: "Always link each use back to the metallic lattice model.",
              steps: ["Explain malleability via sliding layers.", "Explain conductivity via delocalised electrons."],
              watchOut: "Never say ions move to conduct electricity in a solid metal.",
            },
          },
        ],
      },
    ],
  },

  {
    chapterNumber: 4,
    objectiveId: "chem-ch4-formulae",
    title: "Chapter 4 — Chemical Formulae & Equations (0620 Past-Paper Pack)",
    studyListPages: "Cambridge 5e · p. 75–97",
    syllabusCodes: "0620 · 3.1 – 3.2 (Core & Extended)",
    sourceSummary: "High-yield Cambridge IGCSE 0620 formula writing, compound ions, balancing, ionic equations & Mᵣ",
    recommendedMinutes: 35,
    examPatterns: [
      {
        title: "Compound Ion & Roman Numeral Formulae",
        frequency: "Core Guaranteed",
        marks: "1–3 marks",
        howToSpot: "Asked for formula of aluminium sulfate, iron(III) oxide, calcium hydroxide, or ammonium carbonate.",
        examinerTrap: "Forgetting brackets on `Ca(OH)₂` or `Al₂(SO₄)₃`, or thinking iron(III) means `Fe₃`!",
      },
      {
        title: "Balancing Symbol Equations & State Symbols",
        frequency: "Very High (90%+)",
        marks: "2–3 marks",
        howToSpot: "Incomplete equation with blanks or asked to write a balanced symbol equation with state symbols.",
        examinerTrap: "Writing `H₂O(aq)` instead of `H₂O(l)`, or changing subscripts inside a formula.",
      },
      {
        title: "Ionic Equations & Spectator Ions (Extended)",
        frequency: "Very High (90%+)",
        marks: "2–3 marks",
        howToSpot: "Precipitation (`AgCl(s)`, `BaSO₄(s)`), neutralisation (`H⁺ + OH⁻ → H₂O`), or displacement.",
        examinerTrap: "Splitting `(s)`, `(l)`, or `(g)` into ions — ONLY split `(aq)` ionic compounds!",
      },
      {
        title: "Relative Formula Mass (Mᵣ) with Brackets & Hydrates",
        frequency: "High (75%+)",
        marks: "1–3 marks",
        howToSpot: "Calculate Mᵣ of `Ca(NO₃)₂`, `NH₄NO₃`, or `CuSO₄·5H₂O`.",
        examinerTrap: "Multiplying instead of adding `5H₂O`, or missing the second N in `NH₄NO₃`!",
      },
    ],
    quickRules: [
      "5 Compound Ions: OH⁻, NO₃⁻, CO₃²⁻, SO₄²⁻, NH₄⁺ — ALWAYS use brackets if taken more than once!",
      "Roman numeral = positive charge on the metal ion (Fe(II) = Fe²⁺, Fe(III) = Fe³⁺, Cu(II) = Cu²⁺)",
      "Balancing: big coefficients in front ONLY; pure water is H₂O(l), NEVER (aq)",
      "Ionic equations: split ONLY (aq) ionic compounds, cancel spectator ions, check atoms AND total charge",
    ],
    mcqs: [
      {
        number: 1,
        paperCode: "0620/22/M/J · Pattern",
        sourceLabel: "Compound ion brackets",
        prompt: "What is the correct chemical formula of aluminium sulfate, formed from Al³⁺ and SO₄²⁻ ions?",
        options: [
          { letter: "A", text: "AlSO₄" },
          { letter: "B", text: "Al₂SO₄" },
          { letter: "C", text: "Al₂(SO₄)₃" },
          { letter: "D", text: "Al₃(SO₄)₂" },
        ],
        correct: "C",
        explanation: "Two Al³⁺ ions give +6 charge and three SO₄²⁻ ions give −6 charge, balancing to Al₂(SO₄)₃.",
        deep: {
          inPlainEnglish: "Swap 3 and 2 → Al₂(SO₄)₃, with brackets around SO₄.",
          conceptFromZero: "Total positive charge must equal total negative charge.",
          steps: ["Al³⁺ (+3) and SO₄²⁻ (−2).", "2(+3) + 3(−2) = 0 → Al₂(SO₄)₃."],
          whyRightAndWrong: "C balances charges with brackets; D swapped in the wrong direction.",
        },
      },
      {
        number: 2,
        paperCode: "0620/21/O/N · Pattern",
        sourceLabel: "Roman numeral formula",
        prompt: "Which row gives the correct formulae for iron(III) oxide and calcium hydroxide?",
        tableHeaders: ["Row", "Iron(III) oxide", "Calcium hydroxide"],
        options: [
          { letter: "A", text: "Fe₃O | CaOH₂", cols: ["Fe₃O", "CaOH₂"] },
          { letter: "B", text: "Fe₂O₃ | Ca(OH)₂", cols: ["Fe₂O₃", "Ca(OH)₂"] },
          { letter: "C", text: "FeO₃ | Ca(OH)₂", cols: ["FeO₃", "Ca(OH)₂"] },
          { letter: "D", text: "Fe₂O₃ | CaOH", cols: ["Fe₂O₃", "CaOH"] },
        ],
        correct: "B",
        explanation: "Iron(III) is Fe³⁺ with O²⁻ → Fe₂O₃. Calcium is Ca²⁺ with OH⁻ → Ca(OH)₂.",
        deep: {
          inPlainEnglish: "(III) = 3+ charge; hydroxide = OH⁻ in brackets!",
          conceptFromZero: "Transition metal Roman numerals give the positive ion charge.",
          steps: ["Fe³⁺ + O²⁻ → Fe₂O₃.", "Ca²⁺ + 2 OH⁻ → Ca(OH)₂."],
          whyRightAndWrong: "B gets both right; A misses brackets and misreads (III).",
        },
      },
      {
        number: 3,
        paperCode: "0620/22/F/M · Pattern",
        sourceLabel: "Empirical vs molecular formula",
        prompt: "Glucose has the molecular formula C₆H₁₂O₆. What is the empirical formula of glucose?",
        options: [
          { letter: "A", text: "C₆H₁₂O₆" },
          { letter: "B", text: "C₃H₆O₃" },
          { letter: "C", text: "CH₂O" },
          { letter: "D", text: "C₂H₄O₂" },
        ],
        correct: "C",
        explanation: "Divide all subscripts (6, 12, 6) by their greatest common factor (6) to get the simplest whole-number ratio: CH₂O.",
        deep: {
          inPlainEnglish: "Empirical = simplest whole-number ratio!",
          conceptFromZero: "6 : 12 : 6 divides cleanly by 6 → 1 : 2 : 1 → CH₂O.",
          steps: ["Find HCF of 6, 12, 6 = 6.", "Divide each subscript by 6 → CH₂O."],
          whyRightAndWrong: "C is fully simplified; B and D can still be divided further.",
        },
      },
      {
        number: 4,
        paperCode: "0620/23/M/J · Pattern",
        sourceLabel: "Balancing symbol equations",
        prompt: "When the equation `x Al(s) + y O₂(g) → z Al₂O₃(s)` is balanced with the smallest whole numbers, what are x, y, and z?",
        tableHeaders: ["Row", "x", "y", "z"],
        options: [
          { letter: "A", text: "2 | 3 | 1", cols: ["2", "3", "1"] },
          { letter: "B", text: "4 | 3 | 2", cols: ["4", "3", "2"] },
          { letter: "C", text: "2 | 3 | 2", cols: ["2", "3", "2"] },
          { letter: "D", text: "4 | 2 | 2", cols: ["4", "2", "2"] },
        ],
        correct: "B",
        explanation: "4Al + 3O₂ → 2Al₂O₃ balances 4 Al atoms and 6 O atoms on both sides.",
        deep: {
          inPlainEnglish: "Balance O₂ (2) and O₃ (3) to 6 oxygens first: 3O₂ → 2Al₂O₃, then 4Al!",
          conceptFromZero: "LCM of 2 and 3 is 6.",
          steps: ["Put 2 in front of Al₂O₃ (6 O, 4 Al).", "Put 3 in front of O₂ (6 O) and 4 in front of Al (4 Al)."],
          whyRightAndWrong: "B balances all atoms cleanly.",
        },
      },
      {
        number: 5,
        paperCode: "0620/21/M/J · Pattern",
        sourceLabel: "Neutralisation ionic equation",
        prompt: "Which ionic equation represents the neutralisation of any strong acid with any soluble alkali?",
        options: [
          { letter: "A", text: "H⁺(aq) + OH⁻(aq) → H₂O(aq)" },
          { letter: "B", text: "H⁺(aq) + OH⁻(aq) → H₂O(l)" },
          { letter: "C", text: "2H⁺(aq) + O²⁻(aq) → H₂O(l)" },
          { letter: "D", text: "Na⁺(aq) + Cl⁻(aq) → NaCl(aq)" },
        ],
        correct: "B",
        explanation: "Acid (H⁺) + alkali (OH⁻) produces liquid water: H⁺(aq) + OH⁻(aq) → H₂O(l).",
        deep: {
          inPlainEnglish: "Watch the state symbol: pure water is ALWAYS (l), never (aq)!",
          conceptFromZero: "Spectator ions (like Na⁺ and Cl⁻) cancel out on both sides.",
          steps: ["Check formula: H⁺ + OH⁻ → H₂O.", "Check state symbol of water: (l) → B."],
          whyRightAndWrong: "B has the right formula and state symbol; A fails on H₂O(aq).",
        },
      },
      {
        number: 6,
        paperCode: "0620/22/O/N · Pattern",
        sourceLabel: "Hydrated salt Mᵣ",
        prompt: "What is the relative formula mass (Mᵣ) of hydrated copper(II) sulfate, CuSO₄·5H₂O? (Aᵣ: Cu = 64, S = 32, O = 16, H = 1)",
        options: [
          { letter: "A", text: "160" },
          { letter: "B", text: "178" },
          { letter: "C", text: "250" },
          { letter: "D", text: "14 400" },
        ],
        correct: "C",
        explanation: "CuSO₄ = 64 + 32 + (4 × 16) = 160; 5H₂O = 5 × 18 = 90; total Mᵣ = 160 + 90 = 250.",
        deep: {
          inPlainEnglish: "Dot `·5H₂O` means PLUS 5 × 18 = +90!",
          conceptFromZero: "H₂O has Mᵣ = 2 + 16 = 18.",
          steps: ["CuSO₄ = 160.", "5 × 18 = 90.", "160 + 90 = 250."],
          whyRightAndWrong: "C adds cleanly; D fell into the multiply trap (160 × 90).",
        },
      },
      {
        number: 7,
        paperCode: "0620/23/O/N · Pattern",
        sourceLabel: "Mᵣ with brackets",
        prompt: "What is the relative formula mass (Mᵣ) of calcium nitrate, Ca(NO₃)₂? (Aᵣ: Ca = 40, N = 14, O = 16)",
        options: [
          { letter: "A", text: "102" },
          { letter: "B", text: "150" },
          { letter: "C", text: "164" },
          { letter: "D", text: "204" },
        ],
        correct: "C",
        explanation: "NO₃ = 14 + (3 × 16) = 62; Ca(NO₃)₂ = 40 + (2 × 62) = 164.",
        deep: {
          inPlainEnglish: "Multiply BOTH N and O₃ inside the brackets by 2!",
          conceptFromZero: "Ca(NO₃)₂ contains 1 Ca, 2 N, and 6 O atoms.",
          steps: ["1 Ca = 40.", "2 N = 28.", "6 O = 96.", "40 + 28 + 96 = 164."],
          whyRightAndWrong: "C multiplies everything inside brackets; B forgot to double N.",
        },
      },
      {
        number: 8,
        paperCode: "0620/21/O/N · Pattern",
        sourceLabel: "Spectator ions",
        prompt: "When aqueous barium chloride reacts with aqueous sodium sulfate, white barium sulfate precipitates: BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2NaCl(aq). Which ions are the spectator ions?",
        options: [
          { letter: "A", text: "Ba²⁺ and SO₄²⁻" },
          { letter: "B", text: "Na⁺ and Cl⁻" },
          { letter: "C", text: "Ba²⁺ and Cl⁻" },
          { letter: "D", text: "Na⁺ and SO₄²⁻" },
        ],
        correct: "B",
        explanation: "Na⁺(aq) and Cl⁻(aq) remain unchanged in solution on both sides, while Ba²⁺(aq) and SO₄²⁻(aq) combine to form solid BaSO₄(s).",
        deep: {
          inPlainEnglish: "Spectators stay (aq) on BOTH sides — they just watch!",
          conceptFromZero: "The solid precipitate BaSO₄(s) tells you Ba²⁺ and SO₄²⁻ actually reacted.",
          steps: ["Identify the solid product: BaSO₄(s).", "The remaining ions (Na⁺ and Cl⁻) are spectators → B."],
          whyRightAndWrong: "B names the unchanged ions; A are the reacting ions.",
        },
      },
    ],
    structured: [
      {
        number: 1,
        paperCode: "0620/42 · Formulae & Ionic Equations",
        title: "Deduce Formulae & Construct an Ionic Equation",
        stem: "A student mixes aqueous silver nitrate, AgNO₃(aq), with aqueous magnesium chloride, MgCl₂(aq), forming a white precipitate of silver chloride, AgCl(s), and aqueous magnesium nitrate.",
        totalMarks: 7,
        parts: [
          {
            label: "(a)",
            marks: 2,
            commandWord: "Write",
            prompt: "Write the chemical formula of magnesium nitrate (from Mg²⁺ and NO₃⁻) and ammonium sulfate (from NH₄⁺ and SO₄²⁻).",
            markScheme: [
              "[B1] Mg(NO₃)₂",
              "[B1] (NH₄)₂SO₄",
            ],
            finalAnswer: "Mg(NO₃)₂ and (NH₄)₂SO₄",
            deep: {
              inPlainEnglish: "Balance charges to zero and bracket compound ions taken twice.",
              conceptFromZero: "Mg²⁺ needs 2 NO₃⁻; SO₄²⁻ needs 2 NH₄⁺.",
              steps: ["Mg²⁺ + 2NO₃⁻ → Mg(NO₃)₂.", "2NH₄⁺ + SO₄²⁻ → (NH₄)₂SO₄."],
              watchOut: "Missing brackets loses the mark immediately.",
            },
          },
          {
            label: "(b)",
            marks: 2,
            commandWord: "Write",
            prompt: "Write the balanced symbol equation (with state symbols) for the reaction between aqueous silver nitrate and aqueous magnesium chloride.",
            markScheme: [
              "[B1] Correct formulae and balancing: 2AgNO₃ + MgCl₂ → 2AgCl + Mg(NO₃)₂",
              "[B1] All state symbols correct: 2AgNO₃(aq) + MgCl₂(aq) → 2AgCl(s) + Mg(NO₃)₂(aq)",
            ],
            finalAnswer: "2AgNO₃(aq) + MgCl₂(aq) → 2AgCl(s) + Mg(NO₃)₂(aq)",
            deep: {
              inPlainEnglish: "2 Cl in MgCl₂ needs 2 AgCl, which needs 2 AgNO₃.",
              conceptFromZero: "Balance Cl and NO₃ groups cleanly using big coefficients only.",
              steps: ["Write all four formulae.", "Put 2 in front of AgNO₃ and AgCl.", "Add (aq), (aq), (s), (aq)."],
              watchOut: "Do not write AgCl₂ — silver is Ag⁺ so silver chloride is AgCl!",
            },
          },
          {
            label: "(c)",
            marks: 3,
            commandWord: "Construct",
            prompt: "Construct the balanced ionic equation (with state symbols) for this precipitation reaction and name the spectator ions.",
            markScheme: [
              "[B1] Ag⁺(aq) + Cl⁻(aq) → AgCl(s) (correct formulae & charges)",
              "[B1] Correct state symbols (aq), (aq), (s)",
              "[B1] Spectator ions: Mg²⁺ and NO₃⁻",
            ],
            finalAnswer: "Ag⁺(aq) + Cl⁻(aq) → AgCl(s); spectator ions are Mg²⁺ and NO₃⁻.",
            deep: {
              inPlainEnglish: "Simplify 2Ag⁺ + 2Cl⁻ → 2AgCl down to 1:1:1!",
              conceptFromZero: "Always write ionic equations in the simplest whole-number ratio.",
              steps: ["Split all (aq) salts; leave AgCl(s) intact.", "Cancel Mg²⁺ and 2NO₃⁻.", "Divide by 2 → Ag⁺(aq) + Cl⁻(aq) → AgCl(s)."],
              watchOut: "Always simplify `2Ag⁺ + 2Cl⁻ → 2AgCl` to `Ag⁺ + Cl⁻ → AgCl`.",
            },
          },
        ],
      },
      {
        number: 2,
        paperCode: "0620/41 · Relative Formula Mass",
        title: "Percentage Nitrogen in Fertilisers",
        stem: "Ammonium nitrate, NH₄NO₃, and urea, CO(NH₂)₂, are both used as nitrogen fertilisers. (Aᵣ: C = 12, H = 1, N = 14, O = 16)",
        totalMarks: 5,
        parts: [
          {
            label: "(a)",
            marks: 2,
            commandWord: "Calculate",
            prompt: "Calculate the relative formula mass (Mᵣ) of ammonium nitrate (NH₄NO₃) and urea (CO(NH₂)₂).",
            markScheme: [
              "[B1] Mᵣ(NH₄NO₃) = (2×14) + (4×1) + (3×16) = 80",
              "[B1] Mᵣ(CO(NH₂)₂) = 12 + 16 + 2×(14 + 2) = 60",
            ],
            finalAnswer: "NH₄NO₃ = 80; CO(NH₂)₂ = 60",
            deep: {
              inPlainEnglish: "Watch the TWO nitrogens in both formulae!",
              conceptFromZero: "Count every atom inside and outside brackets carefully.",
              steps: ["NH₄NO₃: 2N + 4H + 3O = 28 + 4 + 48 = 80.", "CO(NH₂)₂: 1C + 1O + 2N + 4H = 12 + 16 + 28 + 4 = 60."],
              watchOut: "Never write 'g' on Mᵣ!",
            },
          },
          {
            label: "(b)",
            marks: 3,
            commandWord: "Calculate",
            prompt: "Calculate the percentage by mass of nitrogen in urea, CO(NH₂)₂, to 1 decimal place.",
            markScheme: [
              "[M1] Total mass of N in 1 formula unit = 2 × 14 = 28",
              "[M1] % N = (28 ÷ 60) × 100",
              "[A1] 46.7%",
            ],
            finalAnswer: "46.7%",
            deep: {
              inPlainEnglish: "(Total N ÷ Mᵣ) × 100 = (28 ÷ 60) × 100 = 46.7%.",
              conceptFromZero: "Both N atoms contribute to % nitrogen.",
              steps: ["Mass of N = 2 × 14 = 28.", "28 ÷ 60 × 100 = 46.666... → 46.7%."],
              watchOut: "Round cleanly to 1 decimal place (46.7, not 46.6!).",
            },
          },
        ],
      },
      {
        number: 3,
        paperCode: "0620/43 · Displacement & Balancing",
        title: "Metal Displacement Ionic Equation",
        stem: "Zinc powder reacts with aqueous copper(II) sulfate to form aqueous zinc sulfate and solid copper.",
        totalMarks: 5,
        parts: [
          {
            label: "(a)",
            marks: 2,
            commandWord: "Write",
            prompt: "Write the balanced symbol equation with state symbols for this reaction.",
            markScheme: [
              "[B1] Zn + CuSO₄ → ZnSO₄ + Cu",
              "[B1] State symbols: Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)",
            ],
            finalAnswer: "Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)",
            deep: {
              inPlainEnglish: "Metals alone are (s); dissolved sulfates are (aq).",
              conceptFromZero: "Both Zn²⁺ and Cu²⁺ have a 2+ charge so the ratio is 1:1.",
              steps: ["Write formulae.", "Add (s), (aq), (aq), (s)."],
              watchOut: "Check that solid metals have (s), not (aq).",
            },
          },
          {
            label: "(b)",
            marks: 3,
            commandWord: "Construct",
            prompt: "Write the ionic equation with state symbols and identify the spectator ion.",
            markScheme: [
              "[B1] Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)",
              "[B1] Correct state symbols and balanced +2 charge on both sides",
              "[B1] Spectator ion: SO₄²⁻",
            ],
            finalAnswer: "Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s); spectator ion is SO₄²⁻.",
            deep: {
              inPlainEnglish: "Cancel SO₄²⁻(aq) from both sides; keep solid Zn(s) and Cu(s) uncharged!",
              conceptFromZero: "Atoms in solid metals have 0 charge; dissolved ions carry +2.",
              steps: ["Split CuSO₄(aq) and ZnSO₄(aq).", "Cancel SO₄²⁻.", "Check charge: 0 + (+2) = (+2) + 0."],
              watchOut: "Never put a charge on solid metal atoms Zn(s) or Cu(s)!",
            },
          },
        ],
      },
    ],
  },

  {
    chapterNumber: 5,
    objectiveId: "chem-ch5-calc",
    title: "Chapter 5 — Chemical Calculations & Moles (0620 Past-Paper Pack)",
    studyListPages: "Cambridge 5e · p. 101–123",
    syllabusCodes: "0620 · 3.3 (Core & Extended)",
    sourceSummary: "High-yield Cambridge IGCSE 0620 Paper 2 & Paper 4 mole, gas volume, empirical formula, limiting reactant & titration packs",
    recommendedMinutes: 45,
    examPatterns: [
      {
        title: "Empirical & Molecular Formula from % Data",
        frequency: "Very High (90%+)",
        marks: "3–5 marks",
        howToSpot: "Given % by mass of C, H, O (or metal + O) and Mᵣ, asked for empirical then molecular formula.",
        examinerTrap: "Rounding 1.5 to 2 instead of multiplying all numbers by 2, or dividing by O₂ (32) instead of O (16)!",
      },
      {
        title: "Reacting Mass + Gas Volume at r.t.p. (24 dm³)",
        frequency: "Very High (90%+)",
        marks: "3–5 marks",
        howToSpot: "Mass of solid carbonate/metal reacting with acid, asked for volume of CO₂ or H₂ at r.t.p.",
        examinerTrap: "Confusing dm³ (× 24) with cm³ (× 24 000)!",
      },
      {
        title: "Titration Concentration Calculation (n = c × V)",
        frequency: "Core Guaranteed",
        marks: "3–5 marks",
        howToSpot: "25.0 cm³ of alkali neutralised by X cm³ of acid with balanced equation.",
        examinerTrap: "Forgetting to divide cm³ by 1000, or ignoring a 2:1 mole ratio (e.g. H₂SO₄ + 2NaOH)!",
      },
      {
        title: "Limiting Reactant, % Yield & % Purity",
        frequency: "High (75%+)",
        marks: "3–5 marks",
        howToSpot: "Given masses of TWO reactants, or asked for % yield / % purity of an impure sample.",
        examinerTrap: "Picking the smaller mass in grams instead of comparing MOLES ÷ coefficient!",
      },
    ],
    quickRules: [
      "Solid/Mass: n = mass (g) ÷ Mᵣ  |  1 mole = 6.02 × 10²³ particles",
      "Gas at r.t.p.: n = V(dm³) ÷ 24  (or V(cm³) ÷ 24 000) — ANY gas!",
      "Solution: n = c (mol/dm³) × V(dm³) — ALWAYS divide cm³ ÷ 1000 FIRST! c(g/dm³) = c(mol/dm³) × Mᵣ",
      "% yield = (actual ÷ theoretical) × 100  |  % purity = (pure mass ÷ impure mass) × 100",
    ],
    mcqs: [
      {
        number: 1,
        paperCode: "0620/22/M/J · Pattern",
        sourceLabel: "Molar gas volume at r.t.p.",
        prompt: "What volume does 8.8 g of carbon dioxide gas (CO₂, Mᵣ = 44) occupy at room temperature and pressure (r.t.p.)?",
        options: [
          { letter: "A", text: "2.4 dm³" },
          { letter: "B", text: "4.8 dm³" },
          { letter: "C", text: "12.0 dm³" },
          { letter: "D", text: "48.0 dm³" },
        ],
        correct: "B",
        explanation: "n(CO₂) = 8.8 ÷ 44 = 0.20 mol; V = 0.20 × 24 = 4.8 dm³.",
        deep: {
          inPlainEnglish: "Mass → ÷ 44 → × 24 = 4.8 dm³!",
          conceptFromZero: "1 mol of any gas at r.t.p. occupies 24 dm³.",
          steps: ["n = 8.8 ÷ 44 = 0.20 mol.", "V = 0.20 × 24 = 4.8 dm³."],
          whyRightAndWrong: "B is exact; A halved it, D missed the decimal point.",
        },
      },
      {
        number: 2,
        paperCode: "0620/21/O/N · Pattern",
        sourceLabel: "Solution moles (cm³ → dm³)",
        prompt: "How many moles of NaOH are dissolved in 25.0 cm³ of 0.40 mol/dm³ NaOH(aq)?",
        options: [
          { letter: "A", text: "0.010 mol" },
          { letter: "B", text: "0.10 mol" },
          { letter: "C", text: "1.0 mol" },
          { letter: "D", text: "10.0 mol" },
        ],
        correct: "A",
        explanation: "V = 25.0 ÷ 1000 = 0.0250 dm³; n = c × V = 0.40 × 0.0250 = 0.010 mol.",
        deep: {
          inPlainEnglish: "ALWAYS divide cm³ by 1000 before multiplying by concentration!",
          conceptFromZero: "n = c × V(dm³).",
          steps: ["25.0 ÷ 1000 = 0.0250 dm³.", "0.40 × 0.0250 = 0.010 mol."],
          whyRightAndWrong: "A converts to dm³; D forgot ÷ 1000 (1000× too big!).",
        },
      },
      {
        number: 3,
        paperCode: "0620/22/F/M · Pattern",
        sourceLabel: "Empirical formula ratio",
        prompt: "An oxide of iron contains 0.20 mol of Fe atoms and 0.30 mol of O atoms. What is its empirical formula?",
        options: [
          { letter: "A", text: "FeO" },
          { letter: "B", text: "FeO₂" },
          { letter: "C", text: "Fe₂O₃" },
          { letter: "D", text: "Fe₃O₂" },
        ],
        correct: "C",
        explanation: "Divide by 0.20 → Fe₁O₁.₅ → multiply both by 2 → Fe₂O₃.",
        deep: {
          inPlainEnglish: "1 : 1.5 → NEVER round 1.5! Multiply both by 2 → 2 : 3 → Fe₂O₃.",
          conceptFromZero: "Empirical formula must be the simplest WHOLE-number ratio.",
          steps: ["0.20 ÷ 0.20 = 1; 0.30 ÷ 0.20 = 1.5.", "Multiply both by 2 → Fe₂O₃."],
          whyRightAndWrong: "C scales 1:1.5 cleanly; B wrongly rounded 1.5 to 2.",
        },
      },
      {
        number: 4,
        paperCode: "0620/23/M/J · Pattern",
        sourceLabel: "Molecular from empirical formula",
        prompt: "A compound has empirical formula CH₂ and relative molecular mass Mᵣ = 56. What is its molecular formula? (Aᵣ: C = 12, H = 1)",
        options: [
          { letter: "A", text: "C₂H₄" },
          { letter: "B", text: "C₃H₆" },
          { letter: "C", text: "C₄H₈" },
          { letter: "D", text: "C₅H₁₀" },
        ],
        correct: "C",
        explanation: "Empirical mass of CH₂ = 12 + 2 = 14. Factor = 56 ÷ 14 = 4 → C₄H₈.",
        deep: {
          inPlainEnglish: "Divide given Mᵣ by empirical mass (56 ÷ 14 = 4), then multiply subscripts by 4!",
          conceptFromZero: "Molecular formula = k × (empirical formula).",
          steps: ["Mass of CH₂ = 14.", "56 ÷ 14 = 4.", "4 × CH₂ = C₄H₈."],
          whyRightAndWrong: "C has Mᵣ = 48 + 8 = 56.",
        },
      },
      {
        number: 5,
        paperCode: "0620/21/M/J · Pattern",
        sourceLabel: "Limiting reactant",
        prompt: "Magnesium burns in oxygen: 2Mg(s) + O₂(g) → 2MgO(s). If 0.40 mol of Mg is mixed with 0.30 mol of O₂, which reactant is limiting and how many moles of MgO form?",
        tableHeaders: ["Row", "Limiting reactant", "Moles of MgO formed"],
        options: [
          { letter: "A", text: "Mg | 0.40 mol", cols: ["Mg", "0.40 mol"] },
          { letter: "B", text: "O₂ | 0.60 mol", cols: ["O₂", "0.60 mol"] },
          { letter: "C", text: "Mg | 0.20 mol", cols: ["Mg", "0.20 mol"] },
          { letter: "D", text: "O₂ | 0.30 mol", cols: ["O₂", "0.30 mol"] },
        ],
        correct: "A",
        explanation: "0.40 mol Mg only needs 0.20 mol O₂ (2:1 ratio). Since 0.30 mol O₂ is available, O₂ is in excess and Mg is limiting → 0.40 mol Mg forms 0.40 mol MgO.",
        deep: {
          inPlainEnglish: "Compare moles ÷ coefficient: Mg = 0.40÷2 = 0.20; O₂ = 0.30÷1 = 0.30 → Mg is smaller (limiting)!",
          conceptFromZero: "The limiting reactant controls the exact moles of product.",
          steps: ["0.40 mol Mg needs 0.20 mol O₂ (< 0.30 available) → Mg limits.", "2 Mg : 2 MgO (1:1) → 0.40 mol MgO."],
          whyRightAndWrong: "A correctly identifies Mg as limiting and 1:1 ratio to MgO.",
        },
      },
      {
        number: 6,
        paperCode: "0620/22/O/N · Pattern",
        sourceLabel: "Concentration unit conversion",
        prompt: "A solution of hydrochloric acid (HCl, Mᵣ = 36.5) has concentration 0.20 mol/dm³. What is its concentration in g/dm³?",
        options: [
          { letter: "A", text: "0.0055 g/dm³" },
          { letter: "B", text: "7.3 g/dm³" },
          { letter: "C", text: "18.25 g/dm³" },
          { letter: "D", text: "182.5 g/dm³" },
        ],
        correct: "B",
        explanation: "c(g/dm³) = c(mol/dm³) × Mᵣ = 0.20 × 36.5 = 7.3 g/dm³.",
        deep: {
          inPlainEnglish: "mol/dm³ → g/dm³: just multiply by Mᵣ!",
          conceptFromZero: "Every 1 mole of HCl weighs 36.5 g, so 0.20 mol weighs 0.20 × 36.5 = 7.3 g.",
          steps: ["0.20 × 36.5 = 7.3 g/dm³."],
          whyRightAndWrong: "B multiplies cleanly; D divided instead of multiplying.",
        },
      },
      {
        number: 7,
        paperCode: "0620/23/O/N · Pattern",
        sourceLabel: "Percentage yield",
        prompt: "In an experiment, the theoretical yield of copper(II) sulfate crystals is 25.0 g, but a student obtains 21.0 g. What is the percentage yield?",
        options: [
          { letter: "A", text: "16.0%" },
          { letter: "B", text: "84.0%" },
          { letter: "C", text: "96.0%" },
          { letter: "D", text: "119.0%" },
        ],
        correct: "B",
        explanation: "% yield = (actual ÷ theoretical) × 100 = (21.0 ÷ 25.0) × 100 = 84.0%.",
        deep: {
          inPlainEnglish: "Actual on top, theoretical on bottom, times 100 — always ≤ 100%!",
          conceptFromZero: "Percentage yield measures efficiency of product recovery.",
          steps: ["21.0 ÷ 25.0 = 0.84.", "0.84 × 100 = 84.0%."],
          whyRightAndWrong: "B is exact; D inverted the fraction (>100% is a red flag!).",
        },
      },
      {
        number: 8,
        paperCode: "0620/21/O/N · Pattern",
        sourceLabel: "Avogadro's constant",
        prompt: "How many molecules are present in 0.50 mol of water (H₂O)? (Avogadro's constant = 6.02 × 10²³ mol⁻¹)",
        options: [
          { letter: "A", text: "3.01 × 10²³" },
          { letter: "B", text: "6.02 × 10²³" },
          { letter: "C", text: "9.03 × 10²³" },
          { letter: "D", text: "1.20 × 10²⁴" },
        ],
        correct: "A",
        explanation: "Number of molecules = n × Avogadro's constant = 0.50 × 6.02 × 10²³ = 3.01 × 10²³.",
        deep: {
          inPlainEnglish: "Half a mole = half of 6.02 × 10²³ = 3.01 × 10²³ molecules!",
          conceptFromZero: "N = n × 6.02 × 10²³.",
          steps: ["0.50 × 6.02 × 10²³ = 3.01 × 10²³."],
          whyRightAndWrong: "A is exact; C multiplied by 3 atoms per molecule instead of counting molecules.",
        },
      },
    ],
    structured: [
      {
        number: 1,
        paperCode: "0620/42 · Empirical & Molecular Formula",
        title: "Deduce Empirical & Molecular Formula of Compound X",
        stem: "Compound X is an organic acid containing 40.0% carbon, 6.7% hydrogen, and 53.3% oxygen by mass. Its relative molecular mass (Mᵣ) is 60. (Aᵣ: C = 12, H = 1, O = 16)",
        totalMarks: 6,
        parts: [
          {
            label: "(a)",
            marks: 4,
            commandWord: "Calculate",
            prompt: "Calculate the empirical formula of compound X. Show all working.",
            markScheme: [
              "[M1] Divide % by Aᵣ: C = 40.0/12 = 3.33; H = 6.7/1 = 6.70; O = 53.3/16 = 3.33",
              "[M1] Divide all by smallest (3.33)",
              "[M1] Ratio = 1 : 2 : 1",
              "[A1] Empirical formula = CH₂O",
            ],
            finalAnswer: "CH₂O",
            deep: {
              inPlainEnglish: "4-row table: % → ÷ Aᵣ → ÷ smallest → CH₂O.",
              conceptFromZero: "Treat % as grams in 100 g of compound.",
              steps: ["C: 40/12 = 3.33; H: 6.7/1 = 6.7; O: 53.3/16 = 3.33.", "÷ 3.33 gives 1 : 2.01 : 1 → CH₂O."],
              watchOut: "Divide O by 16 (atomic mass), NEVER 32!",
            },
          },
          {
            label: "(b)",
            marks: 2,
            commandWord: "Deduce",
            prompt: "Deduce the molecular formula of compound X (Mᵣ = 60).",
            markScheme: [
              "[M1] Empirical formula mass of CH₂O = 12 + 2 + 16 = 30; factor = 60 ÷ 30 = 2",
              "[A1] Molecular formula = C₂H₄O₂",
            ],
            finalAnswer: "C₂H₄O₂",
            deep: {
              inPlainEnglish: "60 ÷ 30 = 2 → double every subscript in CH₂O → C₂H₄O₂.",
              conceptFromZero: "Molecular formula is a whole-number multiple of the empirical formula.",
              steps: ["Mᵣ(CH₂O) = 30.", "60 ÷ 30 = 2 → C₂H₄O₂."],
              watchOut: "Always show the empirical mass calculation (30) for the [M1] mark.",
            },
          },
        ],
      },
      {
        number: 2,
        paperCode: "0620/41 · Titration Stoichiometry",
        title: "Acid–Alkali Titration Calculation",
        stem: "25.0 cm³ of 0.160 mol/dm³ aqueous sodium hydroxide, NaOH(aq), is exactly neutralised by 20.0 cm³ of dilute sulfuric acid, H₂SO₄(aq): 2NaOH(aq) + H₂SO₄(aq) → Na₂SO₄(aq) + 2H₂O(l).",
        totalMarks: 6,
        parts: [
          {
            label: "(a)",
            marks: 2,
            commandWord: "Calculate",
            prompt: "Calculate the number of moles of NaOH in 25.0 cm³ of 0.160 mol/dm³ NaOH(aq).",
            markScheme: [
              "[M1] Volume in dm³ = 25.0 ÷ 1000 = 0.0250 dm³",
              "[A1] n(NaOH) = 0.160 × 0.0250 = 0.00400 mol (4.00 × 10⁻³ mol)",
            ],
            finalAnswer: "0.00400 mol",
            deep: {
              inPlainEnglish: "Divide cm³ by 1000 first, then multiply by concentration.",
              conceptFromZero: "n = c × V(dm³).",
              steps: ["V = 0.0250 dm³.", "n = 0.160 × 0.0250 = 0.00400 mol."],
              watchOut: "Never skip ÷ 1000!",
            },
          },
          {
            label: "(b)",
            marks: 1,
            commandWord: "Deduce",
            prompt: "Use the balanced equation to deduce the number of moles of H₂SO₄ that reacted.",
            markScheme: [
              "[B1] 2 NaOH : 1 H₂SO₄ → n(H₂SO₄) = 0.00400 ÷ 2 = 0.00200 mol",
            ],
            finalAnswer: "0.00200 mol",
            deep: {
              inPlainEnglish: "2:1 ratio → divide NaOH moles by 2!",
              conceptFromZero: "1 mol H₂SO₄ neutralises 2 mol NaOH.",
              steps: ["0.00400 ÷ 2 = 0.00200 mol."],
              watchOut: "Do not multiply by 2 by mistake!",
            },
          },
          {
            label: "(c)",
            marks: 3,
            commandWord: "Calculate",
            prompt: "Calculate the concentration of the sulfuric acid in (i) mol/dm³ and (ii) g/dm³ (Mᵣ of H₂SO₄ = 98).",
            markScheme: [
              "[M1] V(H₂SO₄) = 20.0 ÷ 1000 = 0.0200 dm³",
              "[A1] c = 0.00200 ÷ 0.0200 = 0.100 mol/dm³",
              "[A1] c in g/dm³ = 0.100 × 98 = 9.8 g/dm³",
            ],
            finalAnswer: "(i) 0.100 mol/dm³  ·  (ii) 9.8 g/dm³",
            deep: {
              inPlainEnglish: "c = n ÷ V(dm³), then × 98 for g/dm³.",
              conceptFromZero: "Convert 20.0 cm³ to 0.0200 dm³ before dividing.",
              steps: ["0.00200 ÷ 0.0200 = 0.100 mol/dm³.", "0.100 × 98 = 9.8 g/dm³."],
              watchOut: "Keep units crystal clear on both answers.",
            },
          },
        ],
      },
      {
        number: 3,
        paperCode: "0620/43 · Gas Volume & % Purity",
        title: "Impure Limestone & CO₂ Gas Volume at r.t.p.",
        stem: "A 6.00 g sample of impure limestone (containing CaCO₃ and unreactive impurities) reacts with excess dilute hydrochloric acid: CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g). Exactly 1200 cm³ of CO₂ gas is collected at r.t.p. (Mᵣ of CaCO₃ = 100).",
        totalMarks: 5,
        parts: [
          {
            label: "(a)",
            marks: 2,
            commandWord: "Calculate",
            prompt: "Calculate the number of moles of CO₂ collected at r.t.p.",
            markScheme: [
              "[M1] V = 1200 ÷ 1000 = 1.20 dm³ (or use 1200 ÷ 24 000)",
              "[A1] n(CO₂) = 1.20 ÷ 24 = 0.0500 mol",
            ],
            finalAnswer: "0.0500 mol",
            deep: {
              inPlainEnglish: "1200 cm³ ÷ 24 000 cm³ = 0.0500 mol!",
              conceptFromZero: "1 mol gas at r.t.p. = 24 dm³ = 24 000 cm³.",
              steps: ["1200 ÷ 24 000 = 0.0500 mol."],
              watchOut: "Never divide 1200 cm³ by 24 without converting to dm³!",
            },
          },
          {
            label: "(b)",
            marks: 3,
            commandWord: "Calculate",
            prompt: "Calculate the mass of pure CaCO₃ in the sample and the percentage purity of the limestone.",
            markScheme: [
              "[M1] 1:1 mole ratio → n(CaCO₃) = 0.0500 mol → mass of pure CaCO₃ = 0.0500 × 100 = 5.00 g",
              "[M1] % purity = (5.00 ÷ 6.00) × 100",
              "[A1] 83.3%",
            ],
            finalAnswer: "Pure CaCO₃ = 5.00 g  ·  Percentage purity = 83.3%",
            deep: {
              inPlainEnglish: "Pure mass = 0.0500 × 100 = 5.00 g; % purity = (5.00 ÷ 6.00) × 100 = 83.3%.",
              conceptFromZero: "Only the pure CaCO₃ produces CO₂ gas.",
              steps: ["n(CaCO₃) = 0.0500 mol.", "m = 0.0500 × 100 = 5.00 g.", "(5.00 ÷ 6.00) × 100 = 83.3%."],
              watchOut: "Put pure mass on top and total impure sample mass (6.00 g) on bottom!",
            },
          },
        ],
      },
    ],
  },
];

export function getChemistryChapterWorksheet(chapterNumber: number): ChemChapterWorksheet | undefined {
  return CHEMISTRY_CHAPTER_WORKSHEETS.find((w) => w.chapterNumber === chapterNumber);
}

export function chemistryWorksheetTotalMarks(ws: ChemChapterWorksheet): number {
  return ws.mcqs.length + ws.structured.reduce((sum, q) => sum + q.totalMarks, 0);
}

/**
 * Approved server-side Fish Audio narration passage for Chemistry worksheet items.
 * Matches lessonId format `chem-ws-<chapter>-mcq-<num>` or `chem-ws-<chapter>-s-<num>`.
 */
export function chemistryWorksheetPassage(lessonId: string, step = 0): string {
  const mcqMatch = /^chem-ws-(\d+)-mcq-(\d+)$/.exec(lessonId);
  if (mcqMatch) {
    const ws = getChemistryChapterWorksheet(Number(mcqMatch[1]));
    const q = ws?.mcqs.find((m) => m.number === Number(mcqMatch[2]));
    if (!q) return "";
    if (step === 0) {
      return `Chemistry Chapter ${ws!.chapterNumber} Question ${q.number}. ${q.prompt}`;
    }
    if (step === 1) {
      return `Worked solution for Question ${q.number}. The correct answer is ${q.correct}. ${q.deep.inPlainEnglish} ${q.deep.conceptFromZero} ${q.deep.whyRightAndWrong}`;
    }
    return "";
  }
  const sMatch = /^chem-ws-(\d+)-s-(\d+)$/.exec(lessonId);
  if (sMatch) {
    const ws = getChemistryChapterWorksheet(Number(sMatch[1]));
    const sq = ws?.structured.find((s) => s.number === Number(sMatch[2]));
    if (!sq) return "";
    if (step === 0) {
      return `Chemistry Chapter ${ws!.chapterNumber} Structured Question ${sq.number}: ${sq.title}. ${sq.stem}`;
    }
    const part = sq.parts[step - 1];
    if (!part) return "";
    return `Part ${part.label}, worth ${part.marks} marks. ${part.prompt} ${part.deep.inPlainEnglish} Model answer: ${part.finalAnswer}`;
  }
  return "";
}
