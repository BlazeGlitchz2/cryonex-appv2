import type { BioChapterGuide } from "./biology-coursebook-types";

export type ChemChapterGuide = BioChapterGuide;

export const CHEMISTRY_CHAPTER_ORDER = [
  "chem-ch3-bonding",
  "chem-ch4-formulae",
  "chem-ch5-calc",
] as const;

export const CHEMISTRY_COURSEBOOK_GUIDES: Record<string, ChemChapterGuide> = {
  "chem-ch3-bonding": {
    id: "chem-ch3-bonding",
    chapterNumber: 3,
    title: "Chemical bonding",
    pages: "p. 49–71",
    syllabusCode: "2.4 – 2.7",
    studyMinutes: 45,
    chapterAudioScript:
      "Chapter 3: Chemical bonding. Atoms bond so they can achieve a stable full outer electron shell like the noble gases. There are three main types of chemical bonding to master for Cambridge IGCSE Chemistry 0620. First, covalent bonding happens between non-metal atoms that share pairs of outer-shell electrons, forming simple molecules like water, methane, ammonia, chlorine, carbon dioxide, and ethene. Simple molecular substances have low melting and boiling points because only weak intermolecular forces between molecules need to be overcome, and they do not conduct electricity because they have no free-moving charged particles. Second, ionic bonding happens between metals and non-metals: metal atoms lose outer electrons to become positive cations, and non-metal atoms gain electrons to become negative anions, held together by strong electrostatic forces of attraction in a giant ionic lattice. Ionic compounds have high melting points and conduct electricity only when molten or dissolved in water, when their ions are free to move. Third, giant covalent structures — diamond, graphite, and silicon four oxide — have huge networks of strong covalent bonds giving very high melting points, while graphite conducts electricity using delocalised electrons between sliding layers. Finally, metallic bonding is the electrostatic attraction between positive metal ions in a regular lattice and a sea of delocalised electrons, making metals malleable and great conductors of heat and electricity.",
    coreObjectives: [
      "Describe the differences between elements, mixtures and compounds",
      "Describe the formation of covalent bonds in simple molecules (H₂, Cl₂, H₂O, CH₄, NH₃, HCl) as sharing a pair of outer-shell electrons",
      "Describe the formation of positive ions (cations) and negative ions (anions), and define an ionic bond as a strong electrostatic attraction between oppositely charged ions",
      "Relate the properties of simple molecular and ionic compounds (melting/boiling points and electrical conductivity) to their structure and bonding",
      "Describe the giant covalent structures of diamond and graphite and relate their structures to their uses",
    ],
    extendedObjectives: [
      "Draw dot-and-cross diagrams for more complex covalent molecules (CH₃OH, C₂H₄, O₂, CO₂, N₂) and ionic compounds between Group I–VII metals and non-metals",
      "Explain the properties of simple molecular and ionic compounds in terms of weak intermolecular forces vs strong electrostatic forces in a giant ionic lattice",
      "Describe the giant covalent structure of silicon(IV) oxide (SiO₂) and compare its similarity to diamond",
      "Describe metallic bonding as the electrostatic attraction between positive ions in a giant metallic lattice and a sea of delocalised electrons, and explain why metals are malleable and conduct electricity",
    ],
    gettingStarted: {
      hookTitle: "Diamond is the hardest natural substance on Earth, yet graphite in your pencil slides onto paper — both are 100% pure carbon!",
      story:
        "Why does table salt (`NaCl`) melt at 801 °C while water (`H₂O`) boils at just 100 °C? Why does copper wire bend without snapping and carry electricity, while solid salt blocks electricity until you dissolve it? Every physical property in Chemistry — melting point, hardness, conductivity, malleability — comes straight from **how atoms arrange and share, transfer, or delocalise their outer electrons**.",
      takeaway:
        "Master the 4 structure families in Chapter 3: (1) **Simple molecular covalent** (weak intermolecular forces), (2) **Giant ionic lattice** (strong electrostatic attraction between ions), (3) **Giant covalent** (diamond, graphite, SiO₂), and (4) **Giant metallic** (positive ions + sea of delocalised electrons).",
    },
    sections: [
      {
        section: "3.1",
        title: "Non-metallic substances and covalent bonding",
        audioScript:
          "Section 3.1: Non-metallic substances and covalent bonding. When two non-metal atoms bond, neither wants to lose electrons completely, so they share pairs of outer-shell electrons to achieve full outer shells like noble gases. One shared pair of electrons is a single covalent bond, as in hydrogen, chlorine, hydrogen chloride, water, ammonia, and methane. In the Extended syllabus, atoms can also share two pairs to form a double covalent bond, as in oxygen, carbon dioxide, and ethene, or three pairs to form a triple covalent bond in nitrogen gas. Crucial exam rule for properties: inside each molecule, the covalent bonds are very strong, but between separate molecules there are only weak intermolecular forces. When you melt or boil water or methane, you do not break covalent bonds — you only overcome those weak intermolecular forces, which takes very little energy. That is why simple molecular substances have low melting and boiling points and are often gases or liquids at room temperature. They also do not conduct electricity because the molecules are neutral and contain no free-moving electrons or ions.",
        easyHook:
          "Non-metal + non-metal = **SHARE** electrons (covalent). Melting a simple molecule NEVER breaks the strong covalent bonds inside it — it only separates whole molecules by overcoming **weak intermolecular forces**!",
        analogy:
          "Imagine two friends holding hands tightly (strong covalent bond), while standing loosely next to other pairs in a room (weak intermolecular forces). It takes almost no effort to pull two pairs apart across the room without anyone letting go of their partner's hand!",
        markSchemeTraps: [
          {
            wrong: "Simple molecular compounds have low boiling points because covalent bonds are weak.",
            right: "Simple molecular compounds have low boiling points because there are weak intermolecular forces between molecules, which require little energy to overcome.",
            why: "Covalent bonds themselves are VERY strong! Saying covalent bonds are weak is an automatic 0 marks on Cambridge Paper 4.",
          },
          {
            wrong: "Covalent molecules do not conduct electricity because they have no electrons.",
            right: "Simple molecular substances do not conduct electricity because they have no free-moving ions or delocalised electrons (the molecules are neutral).",
            why: "Molecules definitely have electrons — those electrons are just locked in shells and covalent bonds, not free to move.",
          },
        ],
        stepChain: {
          title: "How to Draw Any Dot-and-Cross Covalent Diagram in 4 Steps",
          steps: [
            { label: "1. Count outer electrons", detail: "Use Group number: H = 1, C (Gr IV) = 4, N (Gr V) = 5, O (Gr VI) = 6, Cl (Gr VII) = 7." },
            { label: "2. Count electrons needed", detail: "H needs 1 more (full shell = 2); C needs 4, N needs 3, O needs 2, Cl needs 1 (full shell = 8)." },
            { label: "3. Overlap & share pairs", detail: "Put one dot from atom A and one cross from atom B in each overlap region (1 pair = single bond, 2 pairs = double, 3 pairs = triple)." },
            { label: "4. Add unshared lone pairs", detail: "Draw remaining outer electrons on the outside of each circle so every atom totals 2 (H) or 8!" },
          ],
        },
        subheadings: {
          0: "Single, double and triple covalent bonds",
          1: "Properties of simple molecular compounds",
        },
        explain: [
          "A **covalent bond** is formed when a pair of outer-shell electrons is **shared** between two **non-metal** atoms, giving both atoms the stable outer-shell electronic configuration of a noble gas. **Core molecules** to draw cleanly: `H₂` (1 single bond), `Cl₂` (1 single bond, 3 non-bonding pairs on each Cl), `HCl`, `H₂O` (2 single bonds + 2 non-bonding pairs on O), `NH₃` (3 single bonds + 1 non-bonding pair on N), and `CH₄` (4 single bonds). **Extended molecules**: `CH₃OH` (methanol, all single bonds), `C₂H₄` (ethene, `C=C` double bond), `O₂` (`O=O` double bond), `CO₂` (`O=C=O`, two double bonds), and `N₂` (`N≡N` triple bond).",
          "Simple molecular substances (like `CO₂`, `CH₄`, `H₂O`, `Cl₂`) share two classic exam properties: **(1) Low melting and boiling points** — although the covalent bonds *inside* each molecule are strong, the **intermolecular forces** *between* separate molecules are **weak** and require very little thermal energy to overcome. **(2) Poor electrical conductivity** — simple molecules carry no overall electric charge and contain **no mobile ions or delocalised electrons** to carry current.",
        ],
        comparisonTable: {
          title: "Must-Know IGCSE 0620 Covalent Molecules (Core & Extended)",
          headers: ["Molecule", "Formula", "Bonds Shared", "Tier"],
          rows: [
            ["Hydrogen / Chlorine / HCl", "H₂, Cl₂, HCl", "1 single bond (1 shared pair)", "Core"],
            ["Water / Ammonia / Methane", "H₂O, NH₃, CH₄", "2, 3, or 4 single bonds", "Core"],
            ["Oxygen / Carbon dioxide", "O₂, CO₂", "Double bond O=O; two double bonds O=C=O", "Extended"],
            ["Ethene / Methanol", "C₂H₄, CH₃OH", "C=C double + 4 C–H; all single bonds in CH₃OH", "Extended"],
            ["Nitrogen", "N₂", "1 triple bond N≡N (3 shared pairs)", "Extended"],
          ],
        },
        keyWords: [
          { term: "Covalent bond", meaning: "A bond formed when a pair of electrons is shared between two non-metal atoms." },
          { term: "Intermolecular forces", meaning: "Weak forces of attraction between separate simple molecules." },
          { term: "Element / Compound / Mixture", meaning: "Element: one type of atom; Compound: two or more elements chemically bonded; Mixture: substances not chemically bonded." },
        ],
        quickQuestions: [
          {
            q: "1. How many electrons are shared in total in one molecule of nitrogen (`N₂`)?",
            a: "Nitrogen forms a **triple covalent bond** (`N≡N`) = **3 shared pairs** = **6 shared electrons**.",
          },
          {
            q: "2. Explain why methane (`CH₄`) is a gas at room temperature (2 marks).",
            a: "Methane has a **simple molecular structure** with **weak intermolecular forces** between molecules [B1], which require **little energy to overcome** [B1].",
          },
        ],
        examTip:
          "Always check your dot-and-cross diagram by counting the total dots + crosses inside EACH atom's circle: **2** for hydrogen, **8** for C, N, O, F, Cl!",
      },
      {
        section: "3.2",
        title: "Ions and ionic bonding",
        audioScript:
          "Section 3.2: Ions and ionic bonding. When a metal reacts with a non-metal, electrons are transferred, never shared. Metal atoms in Groups 1, 2, and 3 lose their outer-shell electrons to form positively charged ions called cations, such as Na plus, Mg 2 plus, and Al 3 plus. Non-metal atoms in Groups 5, 6, and 7 gain electrons to fill their outer shell and form negatively charged ions called anions, such as Cl minus, O 2 minus, and N 3 minus. An ionic bond is the strong electrostatic attraction between these oppositely charged ions. In solid ionic compounds like sodium chloride, millions of positive and negative ions pack into a regular three-dimensional alternating arrangement called a giant ionic lattice. Because strong electrostatic attractions act in all directions throughout the lattice, a large amount of energy is needed to break them, giving ionic compounds high melting and boiling points. For electrical conductivity, remember the two-state rule: solid ionic compounds do NOT conduct electricity because their ions are fixed in position and cannot move; molten or aqueous ionic compounds DO conduct electricity because the ions are free to move and carry charge.",
        easyHook:
          "Metal + non-metal = **TRANSFER** electrons! Metals **LOSE** electrons → **POSITIVE** cations (think: *ca+ion* has a `+` sign!). Non-metals **GAIN** electrons → **NEGATIVE** anions.",
        analogy:
          "A solid ionic crystal is like a packed football stadium where every fan is locked in their seat (no current can flow). Melt it or dissolve it in water, and everyone stands up and walks around freely — now the charged ions carry electricity!",
        markSchemeTraps: [
          {
            wrong: "Molten sodium chloride conducts electricity because it has free-moving electrons.",
            right: "Molten or aqueous ionic compounds conduct electricity because their IONS are free to move and carry charge.",
            why: "Ionic compounds conduct using mobile IONS, NEVER free electrons! Writing 'electrons' instead of 'ions' loses the mark immediately.",
          },
          {
            wrong: "Ionic bonds are strong intermolecular forces between molecules.",
            right: "Ionic compounds have a giant ionic lattice held together by strong electrostatic forces of attraction between oppositely charged ions.",
            why: "Ionic compounds do NOT form molecules and do NOT have intermolecular forces!",
          },
        ],
        stepChain: {
          title: "Ionic Bonding & Properties in 4 Exam Steps",
          steps: [
            { label: "1. Metal loses electrons", detail: "Group I loses 1e⁻ (+1), Group II loses 2e⁻ (+2), Group III loses 3e⁻ (+3) → positive cation." },
            { label: "2. Non-metal gains electrons", detail: "Group VII gains 1e⁻ (−1), Group VI gains 2e⁻ (−2), Group V gains 3e⁻ (−3) → negative anion." },
            { label: "3. Giant ionic lattice", detail: "Alternating positive and negative ions held by strong electrostatic attraction in all directions." },
            { label: "4. High MP + Conditional conduction", detail: "Lots of energy needed to break strong ionic bonds → high MP. Conducts ONLY when molten or dissolved (ions free to move)." },
          ],
        },
        subheadings: {
          0: "Forming cations, anions and dot-and-cross diagrams",
          1: "Giant ionic lattice properties (melting point & conductivity)",
        },
        explain: [
          "An **ionic bond** is a **strong electrostatic attraction between oppositely charged ions**. When sodium (`2,8,1`) reacts with chlorine (`2,8,7`), sodium transfers its 1 outer electron to chlorine: sodium becomes `Na⁺` (`2,8`) and chlorine becomes `Cl⁻` (`2,8,8`). For magnesium chloride (`MgCl₂`), magnesium (`2,8,2`) loses 2 electrons — one to each of **two** chlorine atoms — giving `Mg²⁺` and two `Cl⁻` ions. In dot-and-cross diagrams of ionic compounds, ALWAYS put **square brackets `[ ]`** around each ion and write the **charge** (`+`, `2+`, `−`, `2−`) outside the top-right corner, showing the transferred electron(s) with the metal's symbol!",
          "Solid ionic compounds form a **giant ionic lattice** — a regular 3D repeating arrangement of alternating positive and negative ions. This structure explains two key properties: **(1) High melting and boiling points** — strong electrostatic forces of attraction between oppositely charged ions throughout the giant lattice require a **large amount of energy** to overcome. **(2) Electrical conductivity** — **solid** ionic compounds are **insulators** because the ions are fixed in the lattice and cannot move; when **molten (liquid)** or **dissolved in water (aqueous)**, the lattice breaks down so **ions are free to move** and carry electric charge.",
        ],
        comparisonTable: {
          title: "Simple Molecular Covalent vs Giant Ionic Lattice",
          headers: ["Property", "Simple Molecular (e.g. H₂O, CO₂)", "Giant Ionic Lattice (e.g. NaCl, MgO)"],
          rows: [
            ["Particles present", "Neutral molecules", "Positive cations & negative anions"],
            ["Forces overcome on melting", "Weak intermolecular forces", "Strong electrostatic attractions between ions"],
            ["Melting & boiling points", "Low (gases / liquids / low-MP solids)", "High (crystalline solids at room temp)"],
            ["Conducts when solid?", "No (no free charged particles)", "No (ions fixed in lattice, cannot move)"],
            ["Conducts when molten / aqueous?", "No (molecules remain neutral)", "YES (ions are free to move!)"],
          ],
        },
        keyWords: [
          { term: "Ionic bond", meaning: "Strong electrostatic attraction between oppositely charged ions." },
          { term: "Cation / Anion", meaning: "Cation = positive ion (lost electrons); Anion = negative ion (gained electrons)." },
          { term: "Giant ionic lattice", meaning: "Regular three-dimensional arrangement of alternating positive and negative ions." },
        ],
        quickQuestions: [
          {
            q: "3. Explain why solid magnesium oxide does not conduct electricity, but molten magnesium oxide does (2 marks).",
            a: "In solid MgO, the **ions are fixed in position** in the lattice and cannot move [B1]. When molten, the **ions are free to move** and carry charge [B1].",
          },
        ],
        examTip:
          "Never forget square brackets `[ ]` and ion charges (`+`, `2+`, `−`, `2−`) on ionic dot-and-cross diagrams — examiners deduct a mark if charges are missing!",
      },
      {
        section: "3.3",
        title: "Giant structures (Diamond, Graphite, SiO₂ & Metals)",
        audioScript:
          "Section 3.3: Giant structures. First, giant covalent structures contain billions of non-metal atoms joined by strong covalent bonds throughout a huge lattice, so all three have very high melting points. In diamond, each carbon atom forms four strong covalent bonds in a rigid tetrahedral structure — making diamond extremely hard for cutting tools, with no free electrons so it does not conduct electricity. In graphite, each carbon atom forms only three strong covalent bonds arranged in flat hexagonal layers; weak forces between layers let them slide over each other, making graphite soft and slippery as a lubricant and in pencils, while the fourth outer electron from each carbon is delocalised and free to move along the layers to conduct electricity — ideal for electrodes. In the Extended syllabus, silicon four oxide — sand and quartz — has a giant covalent tetrahedral lattice just like diamond, where each silicon atom bonds to four oxygen atoms and each oxygen bonds to two silicon atoms, making it very hard with a high melting point and no electrical conductivity. Finally, metallic bonding is the electrostatic attraction between positive metal ions arranged in a regular giant lattice and a sea of delocalised electrons. Delocalised electrons move freely to conduct electricity, and regular layers of positive ions can slide over each other without breaking the metallic bond, making pure metals malleable and ductile.",
        easyHook:
          "Carbon has 4 outer electrons: **Diamond uses all 4** (hard insulator); **Graphite uses 3** and leaves the **4th free to roam** (slippery conductor!). **Metals** sit positive ions in a **sea of delocalised electrons**!",
        analogy:
          "Diamond is a 3D jungle gym bolted in every direction (impossible to slide). Graphite is a stack of playing cards with marbles rolling between the sheets (sheets slide easily, and delocalised electrons zip across).",
        markSchemeTraps: [
          {
            wrong: "Graphite is soft because the covalent bonds between layers are weak.",
            right: "Graphite is soft because there are weak forces of attraction between the layers of carbon atoms, allowing the layers to slide over each other.",
            why: "There are NO covalent bonds between graphite layers — covalent bonds are ONLY inside each hexagonal layer!",
          },
          {
            wrong: "Metals conduct electricity because metal ions move through the wire.",
            right: "Metals conduct electricity because delocalised electrons are free to move throughout the metallic lattice.",
            why: "Metal ions stay vibrating in the lattice; it is the delocalised ELECTRONS that flow as electric current!",
          },
        ],
        stepChain: {
          title: "Compare All 4 Giant Structures at a Glance",
          steps: [
            { label: "Diamond (C, 4 bonds)", detail: "Giant tetrahedral lattice → extremely hard (cutting tools), very high MP, insulator (no free e⁻)." },
            { label: "Graphite (C, 3 bonds)", detail: "Hexagonal layers + weak forces between layers (slides → lubricant) + 1 delocalised e⁻ per C (conducts → electrodes)." },
            { label: "Silicon(IV) oxide (SiO₂, Ext.)", detail: "Each Si bonded to 4 O, each O to 2 Si → giant tetrahedral lattice like diamond (very hard, high MP, insulator)." },
            { label: "Metals (Ext.)", detail: "Regular layers of positive ions in a sea of delocalised electrons → malleable (layers slide) & conduct electricity (free e⁻)." },
          ],
        },
        subheadings: {
          0: "Diamond, graphite and silicon(IV) oxide (giant covalent)",
          1: "Metallic bonding & properties of metals (Extended)",
        },
        explain: [
          "**Giant covalent structures** have huge networks of atoms linked by strong covalent bonds, giving them **very high melting and boiling points**: **(1) Diamond** — each carbon atom is covalently bonded to **4** other carbon atoms in a rigid 3D tetrahedral lattice → extremely hard (used in **cutting tools / drill tips**) and does **not** conduct electricity (no free electrons). **(2) Graphite** — each carbon atom bonds to **3** others in flat hexagonal **layers**; **weak forces between layers** let layers slide easily (used as a **lubricant** and pencil leads), while the 4th outer electron on each carbon is **delocalised** and moves freely to **conduct electricity** (used as **electrodes**). **(3) Silicon(IV) oxide (`SiO₂`, Extended)** — each Si atom bonds to **4** O atoms and each O bonds to **2** Si atoms in a giant tetrahedral lattice very similar to diamond → hard, very high melting point, does not conduct electricity.",
          "**Metallic bonding (Extended)** is the **electrostatic attraction between the positive ions in a giant metallic lattice and a ‘sea’ of delocalised electrons**. This explains two essential properties of metals: **(1) Good electrical conductivity** — the **delocalised electrons** are free to move throughout the structure and carry charge. **(2) Malleability and ductility** — because the positive metal ions are arranged in **regular layers**, the **layers can slide over each other** when hammered or drawn into wire while the sea of delocalised electrons keeps the metallic bond intact.",
        ],
        comparisonTable: {
          title: "Giant Covalent & Metallic Structures · Exam Properties Matrix",
          headers: ["Structure", "Bonding Detail", "Conducts Electricity?", "Key Property & Use"],
          rows: [
            ["Diamond", "Each C bonded to 4 C (tetrahedral)", "No (no delocalised e⁻)", "Extremely hard → cutting tools; very high MP"],
            ["Graphite", "Each C bonded to 3 C (hexagonal layers)", "YES (1 delocalised e⁻ per C)", "Layers slide (weak forces between layers) → lubricant & electrodes"],
            ["Silicon(IV) oxide (SiO₂)", "Each Si bonded to 4 O; each O to 2 Si", "No (no delocalised e⁻)", "Similar to diamond: very hard, very high MP"],
            ["Metals (e.g. Cu, Fe)", "Positive metal ions + sea of delocalised e⁻", "YES (delocalised e⁻ move)", "Malleable & ductile (regular layers of ions slide)"],
          ],
        },
        keyWords: [
          { term: "Giant covalent structure", meaning: "A huge 3D network of non-metal atoms held together by strong covalent bonds." },
          { term: "Delocalised electrons", meaning: "Outer electrons that are not fixed to one atom and are free to move through graphite or a metal." },
          { term: "Metallic bonding", meaning: "Electrostatic attraction between positive metal ions in a regular lattice and a sea of delocalised electrons." },
        ],
        quickQuestions: [
          {
            q: "4. Give TWO reasons why graphite is used for electrodes AND one reason it is used as a lubricant.",
            a: "Electrodes: graphite has **delocalised electrons** that move to conduct electricity AND a **very high melting point** (giant covalent). Lubricant: **weak forces between layers** allow layers to slide over each other.",
          },
        ],
        examTip:
          "Always state the EXACT bond count: Diamond = **4** bonds per C; Graphite = **3** bonds per C; SiO₂ = each Si bonded to **4** O, each O bonded to **2** Si.",
      },
    ],
    examPrep: [
      {
        tag: "Paper 4 · Structure & Melting Point",
        pattern: "Explain why substance X has a high melting point while substance Y has a low melting point",
        steps: [
          "Identify the structure of each: giant ionic / giant covalent vs simple molecular.",
          "Name the exact force overcome on melting: strong electrostatic forces between ions / strong covalent bonds vs weak intermolecular forces.",
          "Link to energy: 'requires a large amount of energy to overcome' vs 'requires little energy to overcome'.",
        ],
        modelPhrase:
          "Magnesium oxide has a giant ionic lattice with strong electrostatic attractions between oppositely charged ions that require a large amount of energy to overcome, whereas carbon dioxide has a simple molecular structure with weak intermolecular forces between molecules.",
        watchOut: "Never say 'covalent bonds are weak' when explaining simple molecules!",
        warmUp: {
          q: "Why does diamond have a much higher melting point than chlorine (Cl₂)?",
          a: "Diamond has a **giant covalent structure** with many **strong covalent bonds** needing lots of energy to break; chlorine has a **simple molecular structure** with **weak intermolecular forces** between molecules needing little energy to overcome.",
        },
      },
      {
        tag: "Paper 4 · Conductivity Comparison",
        pattern: "Compare electrical conductivity of solid NaCl, molten NaCl, graphite, and copper",
        steps: [
          "Solid NaCl: does NOT conduct (ions fixed in lattice).",
          "Molten/aqueous NaCl: conducts via mobile IONS.",
          "Graphite & Copper: conduct via mobile DELOCALISED ELECTRONS.",
        ],
        modelPhrase:
          "Molten ionic compounds conduct electricity because their ions are free to move, whereas metals and graphite conduct because delocalised electrons are free to move.",
        watchOut: "Never mix up mobile **ions** (ionic liquids/solutions) with **delocalised electrons** (metals & graphite)!",
        warmUp: {
          q: "Which particles carry electric current in (a) solid copper wire, and (b) aqueous sodium chloride?",
          a: "(a) **Delocalised electrons**; (b) **Mobile ions** (`Na⁺` and `Cl⁻`).",
        },
      },
    ],
    summaryRows: [
      { text: "Covalent bonds are formed when non-metal atoms share pairs of outer-shell electrons (H₂, Cl₂, H₂O, CH₄, NH₃, HCl)." },
      { text: "Complex covalent molecules include double bonds (O₂, CO₂, C₂H₄) and a triple bond (N₂).", extended: true },
      { text: "Simple molecular substances have low melting/boiling points due to weak intermolecular forces and do not conduct electricity." },
      { text: "Ionic bonds are strong electrostatic attractions between oppositely charged ions (metal cations + non-metal anions) in a giant ionic lattice." },
      { text: "Ionic compounds have high melting points and conduct electricity only when molten or aqueous (when ions are free to move)." },
      { text: "Diamond (4 bonds/C, hard insulator), graphite (3 bonds/C, sliding layers + delocalised e⁻), and silicon(IV) oxide (SiO₂, giant tetrahedral) are giant covalent structures.", extended: true },
      { text: "Metallic bonding is the electrostatic attraction between positive metal ions in a regular lattice and a sea of delocalised electrons, explaining conductivity and malleability.", extended: true },
    ],
  },

  "chem-ch4-formulae": {
    id: "chem-ch4-formulae",
    chapterNumber: 4,
    title: "Chemical formulae and equations",
    pages: "p. 75–97",
    syllabusCode: "3.1 – 3.2",
    studyMinutes: 40,
    chapterAudioScript:
      "Chapter 4: Chemical formulae and equations. This chapter is the grammar of Chemistry — get formulae and balancing right, and every equation question becomes easy marks. First, in Section 4.1, deduce ionic formulae so total positive charge equals total negative charge. Memorise the five essential compound ions: hydroxide O H minus, nitrate N O 3 minus, carbonate C O 3 two minus, sulfate S O 4 two minus, and ammonium N H 4 plus. Always use brackets when you need more than one compound ion, such as C a bracket O H bracket 2 for calcium hydroxide or A l 2 bracket S O 4 bracket 3 for aluminium sulfate. Also distinguish molecular formula — the actual number of atoms of each element in one molecule — from empirical formula — the simplest whole-number ratio of atoms. Second, in Section 4.2, balance symbol equations by placing large coefficients ONLY in front of formulae — never change small subscripts inside a formula! Add state symbols: s for solid, l for liquid, g for gas, and a q for aqueous solution. In the Extended syllabus, write ionic equations by splitting aqueous ionic compounds into ions and cancelling unchanged spectator ions. Third, in Section 4.3, calculate relative atomic mass A r and relative molecular or formula mass M r by adding up the A r values of every atom in the formula.",
    coreObjectives: [
      "State the formulae of elements and simple compounds and deduce formulae from models or diagrams",
      "Construct word equations and balanced symbol equations, including state symbols (s), (l), (g), (aq)",
      "Define relative atomic mass (Aᵣ) and relative molecular mass (Mᵣ) / relative formula mass, and calculate Mᵣ from Aᵣ values",
    ],
    extendedObjectives: [
      "Deduce the formula of an ionic compound from the charges on its ions, including compound ions (OH⁻, NO₃⁻, CO₃²⁻, SO₄²⁻, NH₄⁺) and transition metal Roman numerals (e.g. Fe²⁺, Fe³⁺, Cu²⁺)",
      "Define and distinguish molecular formula and empirical formula",
      "Construct balanced ionic equations with state symbols by removing spectator ions",
    ],
    gettingStarted: {
      hookTitle: "One wrong subscript turns harmless water (`H₂O`) into bleach-like hydrogen peroxide (`H₂O₂`)!",
      story:
        "Chemists worldwide read `2Mg(s) + O₂(g) → 2MgO(s)` and instantly know the exact substances, their physical states, and the exact atom ratio — no matter what language they speak. Chapter 4 gives you the three core tools you will use on **every single Chemistry paper**: writing rock-solid formulae, balancing symbol & ionic equations, and calculating relative formula mass ($M_r$).",
      takeaway:
        "Three non-negotiable rules: (1) **Balance charges** (with brackets for compound ions!), (2) **Never touch subscripts** when balancing an equation, and (3) **$M_r$ = sum of every $A_r$** inside the formula (multiply everything inside brackets!).",
    },
    sections: [
      {
        section: "4.1",
        title: "Chemical names and formulae",
        audioScript:
          "Section 4.1: Chemical names and formulae. To write the formula of an ionic compound, total positive charge must cancel total negative charge to zero. Use the swap-and-drop shortcut, then simplify if both numbers share a common factor. For example, magnesium is 2 plus and chloride is 1 minus, giving M g C l 2. Magnesium 2 plus and oxide 2 minus swap to 2 and 2, which simplifies to M g O. When a compound contains a compound ion — hydroxide O H minus, nitrate N O 3 minus, carbonate C O 3 two minus, sulfate S O 4 two minus, or ammonium N H 4 plus — you MUST put brackets around the ion if you need two or more of it. So aluminium 3 plus with sulfate 2 minus gives A l 2 bracket S O 4 bracket 3. Roman numerals on transition metals tell you their exact positive charge: iron two is F e 2 plus, iron three is F e 3 plus, copper two is C u 2 plus. Finally, know the difference between molecular formula — the actual number of atoms of each element in one molecule, like C 6 H 12 O 6 for glucose — and empirical formula — the simplest whole-number ratio of atoms, which for glucose is C H 2 O.",
        easyHook:
          "Use **Swap-and-Drop** on ion charges, **simplify** the ratio (`2:2 → 1:1`), and ALWAYS wrap compound ions in **brackets `( )`** if you need more than one!",
        analogy:
          "Balancing ion charges is like making a scale level with +1, +2, +3 coins on the left and −1, −2, −3 weights on the right — you keep adding whole coins until the total equals zero!",
        markSchemeTraps: [
          {
            wrong: "Calcium hydroxide is CaOH₂.",
            right: "Calcium hydroxide is Ca(OH)₂.",
            why: "Without brackets, CaOH₂ means 1 Ca, 1 O, and 2 H instead of TWO hydroxide (OH⁻) ions!",
          },
          {
            wrong: "Iron(III) oxide is Fe₃O.",
            right: "Iron(III) oxide is Fe₂O₃.",
            why: "The Roman numeral (III) is the CHARGE of the iron ion (Fe³⁺), NOT the number of iron atoms!",
          },
        ],
        stepChain: {
          title: "Write Any Ionic Formula in 4 Bulletproof Steps",
          steps: [
            { label: "1. Write both ion charges", detail: "Group I = +1, II = +2, III = +3; Group VII = −1, VI = −2, V = −3; Transition = Roman numeral (e.g. Fe³⁺)." },
            { label: "2. Swap the numbers", detail: "Al³⁺ and SO₄²⁻ → swap 3 and 2 so 2 × (+3) = +6 cancels 3 × (−2) = −6." },
            { label: "3. Simplify if possible", detail: "Mg²⁺ and O²⁻ → 2:2 simplifies to 1:1 → MgO (never Mg₂O₂!)." },
            { label: "4. Bracket compound ions", detail: "If you need >1 of OH⁻, NO₃⁻, CO₃²⁻, SO₄²⁻, or NH₄⁺, wrap in brackets: Al₂(SO₄)₃, Ca(NO₃)₂." },
          ],
        },
        subheadings: {
          0: "Ion charges, Roman numerals & the 5 compound ions",
          1: "Molecular formula vs empirical formula (Extended)",
        },
        explain: [
          "Every ionic compound is electrically **neutral** overall: total positive charge = total negative charge. Memorise the **5 compound ions** tested constantly on Cambridge 0620: **Hydroxide (`OH⁻`)**, **Nitrate (`NO₃⁻`)**, **Carbonate (`CO₃²⁻`)**, **Sulfate (`SO₄²⁻`)**, and **Ammonium (`NH₄⁺`)**, plus **Zinc (`Zn²⁺`)** and **Silver (`Ag⁺`)**. Transition metals use **Roman numerals** to state their ion charge: iron(II) = `Fe²⁺`, iron(III) = `Fe³⁺`, copper(II) = `Cu²⁺`. Also remember the **7 diatomic elements** (`H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂`) — always written as pairs when alone!",
          "For **Extended**: the **molecular formula** shows the **actual number** of atoms of each element in one molecule (e.g. ethane `C₂H₆`, glucose `C₆H₁₂O₆`, hydrogen peroxide `H₂O₂`). The **empirical formula** shows the **simplest whole-number ratio** of the different atoms or ions in a compound (e.g. ethane → `CH₃`, glucose → `CH₂O`, hydrogen peroxide → `HO`). Ionic compounds are ALWAYS represented by their empirical formula because they form giant lattices, not molecules.",
        ],
        comparisonTable: {
          title: "The 5 Must-Memorise Compound Ions + Examples",
          headers: ["Ion Name", "Formula & Charge", "Example Compound", "Correct Formula"],
          rows: [
            ["Hydroxide", "OH⁻", "Calcium hydroxide (Ca²⁺ + OH⁻)", "Ca(OH)₂"],
            ["Nitrate", "NO₃⁻", "Magnesium nitrate (Mg²⁺ + NO₃⁻)", "Mg(NO₃)₂"],
            ["Carbonate", "CO₃²⁻", "Sodium carbonate (Na⁺ + CO₃²⁻)", "Na₂CO₃"],
            ["Sulfate", "SO₄²⁻", "Aluminium sulfate (Al³⁺ + SO₄²⁻)", "Al₂(SO₄)₃"],
            ["Ammonium", "NH₄⁺", "Ammonium sulfate (NH₄⁺ + SO₄²⁻)", "(NH₄)₂SO₄"],
          ],
        },
        keyWords: [
          { term: "Molecular formula", meaning: "Shows the actual number of atoms of each element in one molecule." },
          { term: "Empirical formula", meaning: "Shows the simplest whole-number ratio of the different atoms or ions in a compound." },
          { term: "Diatomic molecule", meaning: "A molecule made of two atoms covalently bonded (H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂)." },
        ],
        quickQuestions: [
          {
            q: "1. Write the chemical formulae for (a) iron(III) chloride, (b) ammonium carbonate, and (c) copper(II) nitrate.",
            a: "(a) `FeCl₃` (`Fe³⁺` + 3 `Cl⁻`); (b) `(NH₄)₂CO₃` (2 `NH₄⁺` + `CO₃²⁻`); (c) `Cu(NO₃)₂` (`Cu²⁺` + 2 `NO₃⁻`).",
          },
        ],
        examTip:
          "Spot `-ide` vs `-ate`: `-ide` usually means ONLY two elements (e.g. sodium sulf**ide** = `Na₂S`); `-ate` means oxygen is included (sodium sulf**ate** = `Na₂SO₄`)!",
      },
      {
        section: "4.2",
        title: "Chemical equations for reactions",
        audioScript:
          "Section 4.2: Chemical equations for reactions. Because atoms are neither created nor destroyed in a chemical reaction, the number of atoms of each element on the left-hand reactant side must equal the number on the right-hand product side. To balance a symbol equation, ONLY place large coefficients in front of chemical formulae — never change small subscripts! Always save lone elements like O 2 or H 2 until last. Add the four state symbols in lowercase brackets: s for solid, l for liquid, g for gas, and a q for aqueous solution dissolved in water. Remember that pure water is l for liquid, not a q! In the Extended syllabus, write ionic equations in three steps: first, write the full balanced symbol equation with state symbols; second, split only the aqueous ionic compounds into separate ions — keep solids, liquids, and gases intact; third, cancel identical spectator ions appearing on both sides. For every acid plus alkali neutralisation, the ionic equation simplifies to H plus aqueous plus O H minus aqueous gives H 2 O liquid.",
        easyHook:
          "NEVER touch small subscripts! Only put **big numbers in front**, balance **metals → non-metals → H → O** (save lone `O₂` / `H₂` for last!), and remember pure `H₂O` is **`(l)`**, NEVER `(aq)`!",
        analogy:
          "Think of balancing an equation like packing identical Lego kits: you can buy 2 or 3 whole boxes (`2H₂O`), but you are never allowed to open a box and snap off a brick (`H₂O₂`)!",
        markSchemeTraps: [
          {
            wrong: "Writing H₂O(aq) for water produced in neutralisation.",
            right: "Always write H₂O(l) — pure water is a liquid, not dissolved in water.",
            why: "Examiners deduct the state-symbol mark immediately if water is labelled (aq).",
          },
          {
            wrong: "Splitting precipitates like AgCl(s) or gases like CO₂(g) into ions in an ionic equation.",
            right: "ONLY split aqueous (aq) ionic compounds into ions; leave solids (s), liquids (l), and gases (g) intact.",
            why: "In a precipitate or covalent gas/liquid, the particles are bonded together, not free hydrated ions.",
          },
        ],
        stepChain: {
          title: "Write Any Ionic Equation (Extended) in 4 Clean Steps",
          steps: [
            { label: "1. Balanced symbol equation", detail: "Include state symbols: AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)." },
            { label: "2. Split ONLY (aq) ionic compounds", detail: "Ag⁺ + NO₃⁻ + Na⁺ + Cl⁻ → AgCl(s) + Na⁺ + NO₃⁻." },
            { label: "3. Cancel spectator ions", detail: "Cross out identical ions on both sides (Na⁺ and NO₃⁻ did not change!)." },
            { label: "4. Check atoms AND total charge", detail: "Ag⁺(aq) + Cl⁻(aq) → AgCl(s). Left charge = +1 + (−1) = 0; Right = 0!" },
          ],
        },
        reactionCards: [
          {
            title: "Two Guaranteed Extended Ionic Equations",
            words: "Neutralisation & Silver Halide Precipitation",
            latex: "$$\\text{H}^+(aq) + \\text{OH}^-(aq) \\rightarrow \\text{H}_2\\text{O}(l) \\qquad \\text{Ag}^+(aq) + \\text{Cl}^-(aq) \\rightarrow \\text{AgCl}(s)$$",
            decoder: [
              "**Acid + Alkali neutralisation:** Always simplifies to `H⁺(aq) + OH⁻(aq) → H₂O(l)` regardless of which acid or soluble alkali is used!",
              "**Precipitation:** Only the two aqueous ions that combine to form the solid `(s)` appear in the ionic equation.",
              "**Spectator ions:** Aqueous ions that appear completely unchanged on both sides are cancelled out.",
            ],
            whyItMatters:
              "Both equations appear repeatedly on Paper 4 Extended worth 2–3 marks (1 mark for formulae, 1 mark for balancing, 1 mark for state symbols).",
          },
        ],
        subheadings: {
          0: "Balancing symbol equations & state symbols",
          1: "Writing ionic equations by removing spectator ions (Extended)",
        },
        explain: [
          "A balanced symbol equation obeys the **conservation of mass**: the total number of atoms of each element on the reactant side equals the total on the product side. Balance in order: **(1)** metals/main atoms first, **(2)** polyatomic groups if unchanged on both sides, **(3)** hydrogen and oxygen last. State symbols: **`(s)`** = solid / precipitate, **`(l)`** = pure liquid (e.g. `H₂O(l)`, `Br₂(l)`), **`(g)`** = gas, **`(aq)`** = dissolved in water (aqueous solution).",
          "In **Extended**, an **ionic equation** strips away **spectator ions** to show only the particles that actually react. For example, `Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)` splits into `Zn(s) + Cu²⁺(aq) + SO₄²⁻(aq) → Zn²⁺(aq) + SO₄²⁻(aq) + Cu(s)`. Cancelling `SO₄²⁻(aq)` leaves: **`Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)`** — notice both atoms AND total charge (+2 on left, +2 on right) balance!",
        ],
        keyWords: [
          { term: "State symbols", meaning: "(s) solid, (l) liquid, (g) gas, (aq) aqueous solution dissolved in water." },
          { term: "Spectator ions", meaning: "Ions present in solution that remain completely unchanged during a reaction and are cancelled from the ionic equation." },
        ],
        quickQuestions: [
          {
            q: "2. Balance: `__ Fe₂O₃(s) + __ CO(g) → __ Fe(l) + __ CO₂(g)`.",
            a: "`Fe₂O₃(s) + 3CO(g) → 2Fe(l) + 3CO₂(g)` (2 Fe, 3 C, 6 O on both sides).",
          },
        ],
        examTip:
          "Always check BOTH **atom balance** AND **total charge balance** on an ionic equation — e.g. `Fe(s) + 2Ag⁺(aq) → Fe²⁺(aq) + 2Ag(s)` has +2 on both sides!",
      },
      {
        section: "4.3",
        title: "Relative masses of atoms and molecules",
        audioScript:
          "Section 4.3: Relative masses of atoms and molecules. Because individual atoms are impossibly tiny, chemists compare their masses to a standard atom: carbon-12. Relative atomic mass, A r, is the average mass of the isotopes of an element compared to one-twelfth of the mass of an atom of carbon-12. You always read A r from the Periodic Table provided on your exam paper — never guess it! Relative molecular mass, M r, is the sum of the relative atomic masses of all the atoms in a molecule, and for ionic compounds we use the same calculation and call it relative formula mass. Watch out for brackets and water of crystallisation! In calcium nitrate, C a bracket N O 3 bracket 2, multiply everything inside the brackets by two: one calcium plus two nitrogens plus six oxygens equals 164. In hydrated copper two sulfate, C u S O 4 dot 5 H 2 O, add the M r of C u S O 4 to five times the M r of water — the dot means PLUS, never multiply!",
        easyHook:
          "$M_r$ is just an **atom shopping bill**: multiply inside brackets `( )`, and remember the dot in hydrated salts (`CuSO₄·5H₂O`) means **ADD** `+ 5 × 18`, NEVER multiply!",
        analogy:
          "Calculating $M_r$ is like weighing a grocery bag containing 1 apple (`Ca = 40`) and 2 identical lunchboxes (`(NO₃)₂`, each holding 1 N + 3 O = 62) → `40 + 2(62) = 164`!",
        markSchemeTraps: [
          {
            wrong: "Calculating Mᵣ of CuSO₄·5H₂O by multiplying 160 × 90 = 14 400.",
            right: "Add the water of crystallisation: Mᵣ = 160 + (5 × 18) = 250.",
            why: "The dot `·` in hydrated salt formulae means chemically attached water molecules — you ADD their mass, never multiply!",
          },
          {
            wrong: "Writing units like 'g' or 'kg' on Mᵣ (e.g. Mᵣ = 44 g).",
            right: "Relative atomic mass (Aᵣ) and relative molecular/formula mass (Mᵣ) have NO units (just write Mᵣ = 44).",
            why: "Aᵣ and Mᵣ are relative ratios compared to 1/12 of a ¹²C atom, so they are dimensionless numbers.",
          },
        ],
        stepChain: {
          title: "Calculate Any Mᵣ or % Composition in 4 Steps",
          steps: [
            { label: "1. List every element & count", detail: "In Al₂(SO₄)₃: Al = 2, S = 1×3 = 3, O = 4×3 = 12." },
            { label: "2. Read Aᵣ from Periodic Table", detail: "Al = 27, S = 32, O = 16 (use the exact values on your exam Periodic Table!)." },
            { label: "3. Multiply & sum", detail: "(2×27) + (3×32) + (12×16) = 54 + 96 + 192 = 342." },
            { label: "4. % by mass (if asked)", detail: "% of element = (total Aᵣ of that element ÷ Mᵣ) × 100." },
          ],
        },
        workedExample: {
          number: "4.1",
          title: "Relative Formula Mass & % Nitrogen in Ammonium Nitrate (NH₄NO₃)",
          problem: "Calculate (a) the relative formula mass ($M_r$) of ammonium nitrate, $\\text{NH}_4\\text{NO}_3$, and (b) the percentage by mass of nitrogen. ($A_r$: N = 14, H = 1, O = 16)",
          steps: [
            { heading: "Count every atom carefully", body: "Notice N appears TWICE! Total atoms: 2 N, 4 H, 3 O." },
            { heading: "Sum Aᵣ values", body: "Mᵣ = (2 × 14) + (4 × 1) + (3 × 16) = 28 + 4 + 48 = 80." },
            { heading: "Percentage by mass of N", body: "% N = (28 ÷ 80) × 100 = 35%." },
          ],
          answer: "(a) Mᵣ = 80   ·   (b) 35% nitrogen",
        },
        subheadings: {
          0: "Relative atomic mass (Aᵣ) & relative formula mass (Mᵣ)",
        },
        explain: [
          "**Relative atomic mass ($A_r$)** is the **average mass of the isotopes of an element compared to 1/12th of the mass of an atom of $^{12}\\text{C}$**. **Relative molecular mass ($M_r$)** is the sum of the relative atomic masses of all the atoms in a molecule (called **relative formula mass** for ionic compounds, calculated in the exact same way). Neither $A_r$ nor $M_r$ has units.",
        ],
        keyWords: [
          { term: "Relative atomic mass (Aᵣ)", meaning: "Average mass of the isotopes of an element compared to 1/12th of the mass of an atom of carbon-12." },
          { term: "Relative molecular/formula mass (Mᵣ)", meaning: "Sum of the relative atomic masses of all atoms in a molecule or formula unit." },
        ],
        quickQuestions: [
          {
            q: "3. Calculate the Mᵣ of hydrated sodium carbonate, `Na₂CO₃·10H₂O` ($A_r$: Na = 23, C = 12, O = 16, H = 1).",
            a: "`Na₂CO₃` = (2×23) + 12 + (3×16) = 106. `10H₂O` = 10 × 18 = 180. Total $M_r$ = 106 + 180 = **286**.",
          },
        ],
        examTip:
          "Double-check formulas where the same element appears twice (like `NH₄NO₃` or `CH₃COOH`) — missing the second atom is the #1 arithmetic error!",
      },
    ],
    examPrep: [
      {
        tag: "Paper 2 & 4 · Formula Deduction",
        pattern: "Write the formula of a salt containing a transition metal or compound ion",
        steps: [
          "Write both ion charges (Roman numeral = metal charge; recall OH⁻, NO₃⁻, CO₃²⁻, SO₄²⁻, NH₄⁺).",
          "Swap-and-drop, simplify ratio, and put brackets around any compound ion taken more than once.",
        ],
        modelPhrase: "Aluminium sulfate: Al³⁺ and SO₄²⁻ balance as Al₂(SO₄)₃.",
        watchOut: "Forgetting brackets on `Ca(OH)₂`, `Mg(NO₃)₂`, or `Al₂(SO₄)₃`.",
        warmUp: {
          q: "Write the formula of iron(III) sulfate.",
          a: "`Fe³⁺` and `SO₄²⁻` → **`Fe₂(SO₄)₃`**.",
        },
      },
    ],
    summaryRows: [
      { text: "Ionic formulae balance total positive and negative charges; use brackets when >1 compound ion (OH⁻, NO₃⁻, CO₃²⁻, SO₄²⁻, NH₄⁺) is present.", extended: true },
      { text: "Molecular formula shows the actual number of atoms per molecule; empirical formula shows the simplest whole-number ratio.", extended: true },
      { text: "Balance symbol equations using coefficients in front only (never change subscripts) and use state symbols (s), (l), (g), (aq)." },
      { text: "Ionic equations split only (aq) ionic compounds and cancel unchanged spectator ions.", extended: true },
      { text: "Aᵣ is average isotopic mass relative to 1/12th of ¹²C; Mᵣ is the sum of all Aᵣ values in the formula (no units)." },
    ],
  },

  "chem-ch5-calc": {
    id: "chem-ch5-calc",
    chapterNumber: 5,
    title: "Chemical calculations",
    pages: "p. 101–123",
    syllabusCode: "3.3 (Core & Extended)",
    studyMinutes: 50,
    chapterAudioScript:
      "Chapter 5: Chemical calculations. Every quantitative question on Cambridge IGCSE Chemistry 0620 revolves around ONE central bridge: the mole. In Section 5.1, one mole of any substance contains Avogadro's constant — six point zero two times ten to the twenty-three particles. Moles equals mass in grams divided by molar mass M r. To find an empirical formula from mass or percentage data, follow the four-line table: write mass or percentage, divide by A r to get moles, divide all by the smallest mole value, and multiply if needed to get whole numbers. To turn an empirical formula into a molecular formula, divide the given M r by the empirical formula mass. In Section 5.2, connect reacting masses through three steps: convert known mass to moles, use the balanced equation mole ratio, then convert moles back to mass. Remember limiting reactants: the reactant with fewer required moles runs out first and controls the amount of product made! For gases at room temperature and pressure, one mole of ANY gas occupies 24 decimetres cubed — or 24,000 centimetres cubed. Also memorise percentage yield — actual yield divided by theoretical yield times 100 — and percentage purity — mass of pure substance divided by total impure mass times 100. Finally, in Section 5.3, solution concentration in moles per decimetre cubed equals moles divided by volume in decimetres cubed — ALWAYS divide centimetres cubed by 1,000 first!",
    coreObjectives: [
      "Calculate reacting masses in simple proportions using relative formula masses (Mᵣ)",
      "Calculate solution concentration in g/dm³ (mass in g ÷ volume in dm³) and convert cm³ to dm³ (÷ 1000)",
    ],
    extendedObjectives: [
      "State that the mole (mol) is the unit of amount of substance and one mole contains 6.02 × 10²³ particles (Avogadro's constant)",
      "Use n = mass ÷ Mᵣ to calculate moles, masses, empirical formulae, molecular formulae, and identify limiting reactants",
      "Use the molar gas volume of 24 dm³ (24 000 cm³) at room temperature and pressure (r.t.p.) in calculations",
      "Use n = c × V (concentration in mol/dm³ and volume in dm³) for titration calculations, and calculate percentage yield and percentage purity",
    ],
    gettingStarted: {
      hookTitle: "You can't count 602,000,000,000,000,000,000,000 atoms one by one — so chemists count them by weighing them!",
      story:
        "Just like a bakery packs eggs by the **dozen** (12), chemists pack atoms, molecules, and ions by the **mole** ($6.02 \\times 10^{23}$). Once you convert any mass, gas volume, or solution volume into **moles**, the balanced chemical equation tells you the exact recipe ratio for every single calculation on Paper 4!",
      takeaway:
        "The entire chapter comes down to **3 Mole Equations**: (1) Solid/mass: $n = \\frac{m}{M_r}$, (2) Gas at r.t.p.: $n = \\frac{V}{24\\text{ dm}^3}$, (3) Solution: $n = c \\times V$ (with $V$ in $\\text{dm}^3$!).",
    },
    sections: [
      {
        section: "5.1",
        title: "The mole and Avogadro's constant",
        audioScript:
          "Section 5.1: The mole and Avogadro's constant. One mole of any substance contains six point zero two times ten to the twenty-three particles — atoms, molecules, or ions. The mass of one mole of a substance in grams is numerically equal to its relative atomic or formula mass M r — for example, one mole of water weighs 18 grams and one mole of calcium carbonate weighs 100 grams. Use the core triangle: moles equals mass in grams divided by M r, and mass equals moles times M r. To find an empirical formula from masses or percentages, make a clean four-row table: row one, mass or percentage of each element; row two, divide each by its A r to get moles; row three, divide every mole value by the smallest one; row four, if you see point five, multiply all numbers by two to get whole numbers. Finally, to find a molecular formula from an empirical formula and the given M r, divide the given M r by the mass of the empirical formula, then multiply every subscript by that whole number.",
        easyHook:
          "One mole = **$6.02 \\times 10^{23}$ particles** = **$M_r$ in grams**. Empirical formula recipe: **Mass → ÷ $A_r$ → ÷ Smallest → Whole ratio!**",
        analogy:
          "Weighing 1 mole of atoms is like a bank weighing a bag of coins instead of counting them: if 1 coin weighs 12 g, you instantly know a 24 g bag holds 2 coins — no counting required!",
        markSchemeTraps: [
          {
            wrong: "Dividing by Mᵣ of a diatomic gas (e.g. O₂ = 32) when finding an empirical formula from % oxygen.",
            right: "ALWAYS divide by the relative ATOMIC mass Aᵣ (O = 16, H = 1, N = 14) in empirical formula tables!",
            why: "An empirical formula counts individual ATOMS of each element inside the compound, never diatomic gas molecules.",
          },
          {
            wrong: "Rounding 1.5 up to 2 in an empirical formula ratio (e.g. Fe₁O₁.₅ → FeO₂).",
            right: "Multiply ALL numbers in the ratio by 2: Fe₁O₁.₅ × 2 → Fe₂O₃!",
            why: "1.5 is NOT close to a whole number — multiplying by 2 gives the true whole-number ratio (and 1.33 → ×3).",
          },
        ],
        stepChain: {
          title: "Empirical → Molecular Formula in 4 Exact Steps",
          steps: [
            { label: "1. Mass or % of each element", detail: "Treat % directly as grams out of 100 g (e.g. 40% C = 40 g C)." },
            { label: "2. Divide by Aᵣ → moles", detail: "Use exact Periodic Table Aᵣ values (C = 12, H = 1, O = 16)." },
            { label: "3. Divide by smallest → ratio", detail: "If you get .5, multiply all by 2; if .33/.67, multiply all by 3." },
            { label: "4. Scale to molecular formula", detail: "Factor k = (given Mᵣ) ÷ (empirical mass); multiply every subscript by k." },
          ],
        },
        reactionCards: [
          {
            title: "Core Mole–Mass Formula (Extended)",
            words: "Moles = Mass (g) ÷ Molar Mass (Mᵣ)",
            latex: "$$n = \\frac{m}{M_r} \\qquad m = n \\times M_r \\qquad N = n \\times 6.02 \\times 10^{23}$$",
            decoder: [
              "**n:** amount of substance in moles (`mol`).",
              "**m:** mass in **grams** (`g`) — convert kg to g (`× 1000`) or tonnes to g (`× 10⁶`) if needed!",
              "**Mᵣ:** relative atomic/molecular/formula mass in `g/mol`.",
            ],
            whyItMatters:
              "Every single Paper 4 quantitative question starts with `n = m ÷ Mᵣ` for the very first `[M1]` mark.",
          },
        ],
        workedExample: {
          number: "5.1",
          title: "Empirical & Molecular Formula of a Hydrocarbon",
          problem: "A hydrocarbon contains 80.0% carbon and 20.0% hydrogen by mass. Its relative molecular mass ($M_r$) is 30. Find its empirical and molecular formulae. ($A_r$: C = 12, H = 1)",
          steps: [
            { heading: "Divide % by Aᵣ", body: "C: 80.0 ÷ 12 = 6.67 mol; H: 20.0 ÷ 1 = 20.0 mol." },
            { heading: "Divide by smallest (6.67)", body: "C: 6.67 ÷ 6.67 = 1; H: 20.0 ÷ 6.67 = 3.0 → Empirical formula = CH₃." },
            { heading: "Find molecular formula", body: "Empirical mass of CH₃ = 12 + 3 = 15. Factor = 30 ÷ 15 = 2 → Molecular formula = C₂H₆." },
          ],
          answer: "Empirical formula = CH₃   ·   Molecular formula = C₂H₆",
        },
        subheadings: {
          0: "Avogadro's constant, molar mass & empirical/molecular formulae",
        },
        explain: [
          "One **mole (`mol`)** is the amount of substance that contains **$6.02 \\times 10^{23}$ particles** (**Avogadro's constant**). The mass of 1 mole of a substance is its **molar mass** (numerically equal to its $A_r$ or $M_r$, in `g/mol`). Using $n = \\frac{m}{M_r}$, you can convert between mass and moles and deduce **empirical** and **molecular** formulae from experimental mass or percentage data.",
        ],
        keyWords: [
          { term: "Mole (mol)", meaning: "Unit of amount of substance; 1 mole contains 6.02 × 10²³ particles (Avogadro's constant)." },
          { term: "Molar mass", meaning: "Mass of 1 mole of a substance in g/mol (numerically equal to Aᵣ or Mᵣ)." },
        ],
        quickQuestions: [
          {
            q: "1. Calculate the number of moles in 25.0 g of calcium carbonate (`CaCO₃`, $M_r = 100$).",
            a: "$n = 25.0 \\div 100 =$ **0.25 mol**.",
          },
        ],
        examTip:
          "Never round intermediate mole values too early — keep **3–4 significant figures** during your working, then round your final answer cleanly!",
      },
      {
        section: "5.2",
        title: "The mole and chemical equations",
        audioScript:
          "Section 5.2: The mole and chemical equations. Use the universal three-step bridge for every reacting mass or gas volume calculation. Step one: find the moles of the known substance using mass divided by M r, or gas volume divided by 24 decimetres cubed at r t p. Step two: use the balanced equation's big coefficients to find the moles of the unknown substance. Step three: convert moles into the required unit — multiply by M r for mass in grams, or multiply by 24 decimetres cubed for gas volume at r t p. Remember: one mole of ANY gas at room temperature and pressure occupies 24 decimetres cubed, or 24,000 centimetres cubed — regardless of its M r! For limiting reactants, calculate the moles of BOTH reactants and compare against the equation ratio: whichever reactant runs out first is the limiting reactant and decides the exact amount of product formed; the other is in excess. Finally, memorise two percentage formulas: percentage yield equals actual yield divided by theoretical yield times 100, and percentage purity equals mass of pure substance divided by total mass of impure sample times 100.",
        easyHook:
          "**3-Step Stoichiometry Bridge:** Known → **Moles** → **Equation Ratio** → Target Mass/Gas! And at r.t.p., **1 mol of ANY gas = $24\\text{ dm}^3$** ($24\\,000\\text{ cm}^3$)!",
        analogy:
          "Limiting reactant is like making sandwiches (2 slices of bread + 1 cheese slice): with 10 slices of bread and 3 slices of cheese, cheese is the **limiting reactant** (you only make 3 sandwiches) and 4 slices of bread are **in excess**!",
        markSchemeTraps: [
          {
            wrong: "Assuming the reactant with the smaller MASS (in grams) is automatically the limiting reactant.",
            right: "ALWAYS convert BOTH reactants to MOLES and divide by their equation coefficients to find the limiting reactant!",
            why: "A reactant with a tiny Mᵣ (like H₂ = 2) can have far MORE moles than a heavier reactant (like O₂ = 32)!",
          },
          {
            wrong: "Using 24 instead of 24 000 when gas volume is given in cm³.",
            right: "Match units: use 24 for dm³ OR 24 000 for cm³ (or divide cm³ by 1000 first).",
            why: "Mixing cm³ with 24 dm³ makes your answer 1000× too large!",
          },
        ],
        stepChain: {
          title: "Reacting Mass, Gas Volume & % Yield Pipeline",
          steps: [
            { label: "1. Known → Moles", detail: "Solid: n = m ÷ Mᵣ  |  Gas at r.t.p.: n = V(dm³) ÷ 24 (or V(cm³) ÷ 24 000)." },
            { label: "2. Equation Ratio", detail: "Use ONLY the big balancing numbers (e.g. 2Mg : 1O₂ → ratio 2:1)." },
            { label: "3. Moles → Target", detail: "Mass = n × Mᵣ  |  Gas volume at r.t.p. = n × 24 dm³." },
            { label: "4. % Yield or % Purity", detail: "% yield = (actual ÷ theoretical) × 100  |  % purity = (pure mass ÷ impure mass) × 100." },
          ],
        },
        reactionCards: [
          {
            title: "Gas Volume, % Yield & % Purity Equations (Extended)",
            words: "Molar Gas Volume at r.t.p. + Yield & Purity",
            latex: "$$V_{\\text{gas}} = n \\times 24\\text{ dm}^3 \\qquad \\%\\text{ yield} = \\frac{\\text{actual}}{\\text{theoretical}} \\times 100 \\qquad \\%\\text{ purity} = \\frac{\\text{pure mass}}{\\text{impure mass}} \\times 100$$",
            decoder: [
              "**24 dm³ (24 000 cm³):** volume of 1 mole of ANY gas at room temperature & pressure (r.t.p., 20 °C, 1 atm).",
              "**% yield:** always ≤ 100% (real reactions lose product during filtering, transfer, or incomplete reaction).",
              "**% purity:** find pure mass from stoichiometry first, then divide by the original impure sample mass.",
            ],
            whyItMatters:
              "These three formulas appear in almost every Paper 4 stoichiometry question.",
          },
        ],
        workedExample: {
          number: "5.2",
          title: "Reacting Mass & Gas Volume at r.t.p.",
          problem: "Calcium carbonate decomposes on heating: $\\text{CaCO}_3(s) \\rightarrow \\text{CaO}(s) + \\text{CO}_2(g)$. Calculate the volume of $\\text{CO}_2$ gas (in $\\text{dm}^3$ at r.t.p.) produced from $10.0\\text{ g}$ of $\\text{CaCO}_3$ ($M_r = 100$).",
          steps: [
            { heading: "Step 1 — Moles of CaCO₃", body: "n(CaCO₃) = 10.0 ÷ 100 = 0.100 mol." },
            { heading: "Step 2 — Equation mole ratio", body: "1 CaCO₃ : 1 CO₂ → n(CO₂) = 0.100 mol." },
            { heading: "Step 3 — Volume of CO₂ at r.t.p.", body: "V = 0.100 × 24 = 2.4 dm³." },
          ],
          answer: "2.4 dm³ of CO₂ (or 2400 cm³)",
        },
        subheadings: {
          0: "Reacting masses, limiting reactants & molar gas volume",
        },
        explain: [
          "The coefficients in a balanced equation give the exact **mole ratio** of reactants and products. When quantities of TWO reactants are given, calculate moles of both to identify the **limiting reactant** (the one that runs out first and determines the maximum **theoretical yield** of product). At **room temperature and pressure (r.t.p.)**, **1 mole of any gas occupies $24\\text{ dm}^3$ ($24\\,000\\text{ cm}^3$)**.",
        ],
        keyWords: [
          { term: "Limiting reactant", meaning: "The reactant that is completely used up first and limits the amount of product formed." },
          { term: "Molar gas volume", meaning: "Volume occupied by 1 mole of any gas at r.t.p. = 24 dm³ (24 000 cm³)." },
          { term: "Percentage yield", meaning: "(Actual yield ÷ theoretical yield) × 100." },
        ],
        quickQuestions: [
          {
            q: "2. A reaction has a theoretical yield of 12.0 g, and a student collects 9.6 g. Calculate the percentage yield.",
            a: "$(9.6 \\div 12.0) \\times 100 =$ **80%**.",
          },
        ],
        examTip:
          "Show EVERY step clearly (`Step 1: moles`, `Step 2: ratio`, `Step 3: answer`) — even if you slip on arithmetic, Cambridge awards error-carried-forward `[M1]` marks!",
      },
      {
        section: "5.3",
        title: "Moles and solution chemistry",
        audioScript:
          "Section 5.3: Moles and solution chemistry. Concentration measures how much solute is dissolved in one decimetre cubed of solution. In Core, concentration in grams per decimetre cubed equals mass in grams divided by volume in decimetres cubed. In Extended, concentration in moles per decimetre cubed equals moles divided by volume in decimetres cubed — so moles equals concentration times volume! The number one rule in solution chemistry: volume MUST be in decimetres cubed, so ALWAYS divide centimetres cubed by 1,000 first! To convert between the two concentration units, multiply moles per decimetre cubed by M r to get grams per decimetre cubed. For titration calculations, run the exact same three-step bridge: step one, calculate moles of the known solution using c times V in decimetres cubed; step two, use the balanced equation mole ratio to find moles of the unknown solution; step three, divide by the unknown volume in decimetres cubed to get its concentration!",
        easyHook:
          "**ALWAYS divide $\\text{cm}^3$ by 1000** to get $\\text{dm}^3$ FIRST! Then use **$n = c \\times V$** (`mol = mol/dm³ × dm³`), and convert `mol/dm³ × Mᵣ = g/dm³`!",
        analogy:
          "Concentration is like how strong your juice squash is: 2 spoons of syrup in 1 litre (`1 dm³`) is twice as concentrated as 2 spoons in 2 litres!",
        markSchemeTraps: [
          {
            wrong: "Plugging 25.0 cm³ directly into n = c × V without dividing by 1000.",
            right: "Convert first: V = 25.0 ÷ 1000 = 0.0250 dm³, then n = c × 0.0250.",
            why: "Forgetting ÷ 1000 is the #1 mark-losing mistake on every titration calculation!",
          },
          {
            wrong: "Ignoring a 1:2 mole ratio in H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O.",
            right: "Check the balanced equation! 1 mol H₂SO₄ reacts with 2 mol NaOH (so n(H₂SO₄) = n(NaOH) ÷ 2).",
            why: "Diprotic acids like H₂SO₄ need TWICE as many moles of NaOH as HCl does.",
          },
        ],
        stepChain: {
          title: "Solve Any Titration Calculation in 4 Steps",
          steps: [
            { label: "1. Convert BOTH volumes to dm³", detail: "Divide cm³ by 1000 immediately (e.g. 25.0 cm³ = 0.0250 dm³)." },
            { label: "2. Known moles (n = c × V)", detail: "Use the solution whose concentration AND volume are both given." },
            { label: "3. Equation mole ratio", detail: "Read the big coefficients from the balanced equation (e.g. 1 H₂SO₄ : 2 NaOH)." },
            { label: "4. Unknown concentration", detail: "c = n ÷ V(dm³) in mol/dm³ (multiply by Mᵣ if asked for g/dm³!)." },
          ],
        },
        reactionCards: [
          {
            title: "Solution Concentration & Unit Conversion",
            words: "Moles = Concentration × Volume (dm³)",
            latex: "$$n = c \\times V(\\text{dm}^3) \\qquad V(\\text{dm}^3) = \\frac{V(\\text{cm}^3)}{1000} \\qquad c(\\text{g/dm}^3) = c(\\text{mol/dm}^3) \\times M_r$$",
            decoder: [
              "**c (mol/dm³):** molar concentration of solution.",
              "**V (dm³):** volume in decimetres cubed (`1 dm³ = 1000 cm³`).",
              "**g/dm³ conversion:** multiply `mol/dm³` by `Mᵣ` (or divide `g/dm³` by `Mᵣ` to get `mol/dm³`).",
            ],
            whyItMatters:
              "Titration calculations are worth 3–5 marks on almost every Paper 4 Extended exam!",
          },
        ],
        workedExample: {
          number: "5.3",
          title: "Acid–Alkali Titration (1 : 2 Mole Ratio)",
          problem: "$25.0\\text{ cm}^3$ of $0.200\\text{ mol/dm}^3$ $\\text{NaOH}(aq)$ is neutralised by $20.0\\text{ cm}^3$ of dilute $\\text{H}_2\\text{SO}_4(aq)$: $2\\text{NaOH} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}$. Calculate the concentration of $\\text{H}_2\\text{SO}_4$ in $\\text{mol/dm}^3$ and $\\text{g/dm}^3$ ($M_r = 98$).",
          steps: [
            { heading: "Step 1 — Moles of NaOH", body: "V = 25.0 ÷ 1000 = 0.0250 dm³ → n(NaOH) = 0.200 × 0.0250 = 0.00500 mol." },
            { heading: "Step 2 — Equation ratio (2 : 1)", body: "n(H₂SO₄) = 0.00500 ÷ 2 = 0.00250 mol." },
            { heading: "Step 3 — Concentration of H₂SO₄", body: "V = 20.0 ÷ 1000 = 0.0200 dm³ → c = 0.00250 ÷ 0.0200 = 0.125 mol/dm³." },
            { heading: "Step 4 — Convert to g/dm³", body: "0.125 × 98 = 12.25 g/dm³." },
          ],
          answer: "0.125 mol/dm³  (or 12.25 g/dm³)",
        },
        subheadings: {
          0: "Concentration (g/dm³ & mol/dm³) and titration calculations",
        },
        explain: [
          "**Concentration** can be expressed in **$\\text{g/dm}^3$** (mass of solute in grams ÷ volume in $\\text{dm}^3$) or **$\\text{mol/dm}^3$** (moles of solute ÷ volume in $\\text{dm}^3$). Because laboratory pipettes and burettes measure in **$\\text{cm}^3$**, always convert to **$\\text{dm}^3$** by dividing by **1000** before using $n = c \\times V$.",
        ],
        keyWords: [
          { term: "Concentration (mol/dm³)", meaning: "Number of moles of solute dissolved in 1 dm³ (1000 cm³) of solution." },
          { term: "Titration", meaning: "Experimental method using a burette and pipette to find the exact volume of one solution needed to react completely with another." },
        ],
        quickQuestions: [
          {
            q: "3. Convert $0.50\\text{ mol/dm}^3$ sodium hydroxide (`NaOH`, $M_r = 40$) into $\\text{g/dm}^3$.",
            a: "$0.50 \\times 40 =$ **20 g/dm³**.",
          },
        ],
        examTip:
          "Write `÷ 1000` next to every `cm³` value on the exam paper before touching your calculator — guaranteed protection against the 1000× trap!",
      },
    ],
    examPrep: [
      {
        tag: "Paper 4 · 3-Step Mole Bridge",
        pattern: "Calculate reacting mass, gas volume at r.t.p., or titration concentration",
        steps: [
          "Convert known quantity to moles (`m ÷ Mᵣ`, `V ÷ 24`, or `c × V/1000`).",
          "Apply the balanced equation mole ratio.",
          "Convert moles back to the requested unit (`× Mᵣ`, `× 24`, or `÷ V/1000`).",
        ],
        modelPhrase: "Moles of known = ..., mole ratio = ..., target quantity = ... (with correct units!).",
        watchOut: "Forgetting `÷ 1000` for `cm³ → dm³`, or ignoring a `1 : 2` equation ratio!",
        warmUp: {
          q: "What volume (in dm³) do 0.25 moles of oxygen gas occupy at r.t.p.?",
          a: "$0.25 \\times 24 =$ **6.0 dm³**.",
        },
      },
    ],
    summaryRows: [
      { text: "1 mole contains 6.02 × 10²³ particles (Avogadro's constant) and has mass equal to Aᵣ or Mᵣ in grams.", extended: true },
      { text: "n = mass (g) ÷ Mᵣ connects mass and moles; empirical formula follows Mass → ÷ Aᵣ → ÷ smallest → whole ratio.", extended: true },
      { text: "1 mole of ANY gas at room temperature and pressure (r.t.p.) occupies 24 dm³ (24 000 cm³).", extended: true },
      { text: "The limiting reactant runs out first and determines the theoretical yield; % yield = (actual ÷ theoretical) × 100.", extended: true },
      { text: "Concentration in g/dm³ = mass ÷ V(dm³); in mol/dm³, n = c × V(dm³) — ALWAYS divide cm³ by 1000 first!" },
    ],
  },
};
