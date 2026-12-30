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
      hookTitle:
        "Diamond is the hardest natural substance on Earth, yet graphite in your pencil slides onto paper — both are 100% pure carbon!",
      story:
        "Why does table salt (`NaCl`) melt at 801 °C while water (`H₂O`) boils at just 100 °C? Why does copper wire bend without snapping and carry electricity, while solid salt blocks electricity until you dissolve or melt it? Every physical property in Chemistry — melting point, hardness, conductivity, malleability — comes straight from **how atoms arrange and share, transfer, or delocalise their outer electrons**.",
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
          "Non-metal + non-metal = **SHARE** electrons (covalent). Melting or boiling a simple molecule NEVER breaks the strong covalent bonds inside it — it only separates whole molecules by overcoming **weak intermolecular forces**!",
        analogy:
          "Imagine pairs of dancers holding hands tightly (strong covalent bonds inside each molecule), drifting loosely near other pairs on a dance floor (weak intermolecular forces between molecules). Pushing two pairs apart takes almost no energy — and nobody lets go of their partner's hand!",
        markSchemeTraps: [
          {
            wrong: "Simple molecular compounds have low boiling points because covalent bonds are weak.",
            right:
              "Simple molecular compounds have low boiling points because there are weak intermolecular forces between molecules, which require little energy to overcome.",
            why: "Covalent bonds themselves are VERY strong! Saying covalent bonds are weak is an automatic 0 marks on Cambridge Paper 4.",
          },
          {
            wrong: "Covalent molecules do not conduct electricity because they have no electrons.",
            right:
              "Simple molecular substances do not conduct electricity because they have no free-moving ions or delocalised electrons (the molecules are neutral).",
            why: "Molecules definitely have electrons — those electrons are locked in shells and covalent bonds, not free to move.",
          },
          {
            wrong: "Leaving out unshared (lone) outer-shell electrons on Cl, O, or N in dot-and-cross diagrams.",
            right:
              "Show EVERY outer-shell electron (both shared pairs in the overlap AND unshared lone pairs outside the overlap).",
            why: "Cambridge deducts a mark if O in H₂O/CO₂, N in NH₃/N₂, or Cl in Cl₂/HCl is missing its unshared outer electrons!",
          },
        ],
        stepChain: {
          title: "How to Draw ANY Dot-and-Cross Covalent Diagram in 4 Steps",
          steps: [
            {
              label: "1. Count outer electrons",
              detail: "Use the Group number: H = 1, C (IV) = 4, N (V) = 5, O (VI) = 6, Cl (VII) = 7.",
            },
            {
              label: "2. Count electrons needed",
              detail: "H needs 1 (full shell = 2). C needs 4, N needs 3, O needs 2, Cl needs 1 (full shell = 8).",
            },
            {
              label: "3. Overlap & share pairs",
              detail: "Put 1 dot + 1 cross per bond in the overlap: 1 pair = single (–), 2 pairs = double (=), 3 pairs = triple (≡).",
            },
            {
              label: "4. Add lone pairs & count!",
              detail: "Draw leftover outer electrons outside the overlap. Verify EVERY circle totals 2 (H) or 8 (all others)!",
            },
          ],
        },
        subheadings: {
          0: "Elements, compounds and mixtures (Core foundation)",
          1: "How covalent bonds form: single, double & triple bonds",
          2: "Why simple molecular compounds have low MP/BP & never conduct",
        },
        explain: [
          "Before bonding, lock down the three classification words Cambridge tests on Paper 2: an **element** contains only **one type of atom** (e.g. `O₂`, `Fe`, `C`); a **compound** contains **two or more different elements chemically bonded together** in fixed proportions (e.g. `H₂O`, `CO₂`, `NaCl`), with completely different properties from its elements; a **mixture** contains two or more substances **not chemically bonded** together (e.g. air, salt water), so it melts/boils over a *range* of temperatures and can be separated by physical methods like filtration or distillation.",
          "A **covalent bond** forms when a pair of outer-shell electrons is **shared** between two **non-metal** atoms so both reach a stable **noble-gas electronic configuration** (`2` for H, `8` for other non-metals). **Core 6 molecules** (all single bonds): `H₂`, `Cl₂` (3 lone pairs per Cl), `HCl`, `H₂O` (2 single bonds + 2 lone pairs on O), `NH₃` (3 single bonds + 1 lone pair on N), and `CH₄` (4 single bonds). **Extended 5 molecules**: `CH₃OH` (methanol — C bonded to 3 H and 1 O, O bonded to 1 H with 2 lone pairs), `C₂H₄` (ethene — `C=C` double bond = 2 shared pairs + 4 `C–H` single bonds), `O₂` (`O=O` double bond + 2 lone pairs per O), `CO₂` (`O=C=O` two double bonds + 2 lone pairs per O), and `N₂` (`N≡N` triple bond = 3 shared pairs = 6 shared electrons + 1 lone pair per N).",
          "Simple molecular substances (`CH₄`, `CO₂`, `H₂O`, `Cl₂`, `NH₃`) have two universal exam properties. **(1) Low melting and boiling points (volatile):** inside each molecule, covalent bonds are very strong, but **between** separate molecules there are only **weak intermolecular forces**. Melting or boiling only overcomes these weak intermolecular forces — NOT the covalent bonds — so very little heat energy is needed. *(Bonus trend: larger molecules like `I₂` have slightly stronger intermolecular forces than tiny `Cl₂`, so boiling point rises slightly down Group VII.)* **(2) Do NOT conduct electricity (solid, liquid, or gas):** simple molecules are electrically neutral and have **no free-moving ions or delocalised electrons** to carry charge.",
        ],
        comparisonTable: {
          title: "All 11 Must-Know IGCSE 0620 Covalent Molecules (Core & Extended)",
          headers: ["Molecule", "Formula", "Shared Pairs (Bonds)", "Lone Pairs to Draw", "Tier"],
          rows: [
            ["Hydrogen", "H₂", "1 single (H–H)", "None (each H has 2)", "Core"],
            ["Chlorine / HCl", "Cl₂, HCl", "1 single (Cl–Cl, H–Cl)", "3 lone pairs on each Cl", "Core"],
            ["Water", "H₂O", "2 single (H–O–H)", "2 lone pairs on O", "Core"],
            ["Ammonia", "NH₃", "3 single (3 N–H)", "1 lone pair on N", "Core"],
            ["Methane", "CH₄", "4 single (4 C–H)", "None on C or H", "Core"],
            ["Methanol", "CH₃OH", "All single (3 C–H, C–O, O–H)", "2 lone pairs on O", "Extended"],
            ["Ethene", "C₂H₄", "1 C=C double + 4 C–H single", "None", "Extended"],
            ["Oxygen", "O₂", "1 double (O=O)", "2 lone pairs on each O", "Extended"],
            ["Carbon dioxide", "CO₂", "2 double (O=C=O)", "2 lone pairs on each O", "Extended"],
            ["Nitrogen", "N₂", "1 triple (N≡N · 6 shared e⁻)", "1 lone pair on each N", "Extended"],
          ],
        },
        workedExample: {
          number: "3.1",
          title: "Drawing Carbon Dioxide (CO₂) & Explaining Its Low Sublimation Point",
          problem:
            "(a) Draw a dot-and-cross diagram for carbon dioxide, `CO₂`, showing outer-shell electrons only [2]. (b) Explain why `CO₂` is a gas at room temperature [2].",
          steps: [
            {
              heading: "Step 1 — Count outer electrons & bonds needed",
              body: "Carbon (Group IV) has 4 outer electrons → needs 4 more. Each oxygen (Group VI) has 6 outer electrons → needs 2 more. So C shares 2 pairs with each O (two double bonds: `O=C=O`).",
            },
            {
              heading: "Step 2 — Place electrons & verify total = 8",
              body: "Each C–O overlap gets 2 dots (from C) + 2 crosses (from O) = 4 electrons. Put each oxygen's remaining 4 outer electrons (2 lone pairs) outside the overlap. Check: left O = 4+4 = 8, C = 4+4 = 8, right O = 4+4 = 8!",
            },
            {
              heading: "Step 3 — Link structure → force → energy (for part b)",
              body: "State structure (`simple molecular`), name the force (`weak intermolecular forces between molecules`), and state energy (`require little energy to overcome`).",
            },
          ],
          answer:
            "(a) Two double bonds (4 electrons in each C–O overlap) + 2 unshared pairs on each O [2]. (b) CO₂ has a simple molecular structure with weak intermolecular forces between molecules [1], which require little energy to overcome [1].",
        },
        keyWords: [
          {
            term: "Covalent bond",
            meaning: "A bond formed when a pair of outer-shell electrons is shared between two non-metal atoms.",
          },
          {
            term: "Intermolecular forces",
            meaning: "Weak forces of attraction between separate simple molecules (overcome during melting/boiling).",
          },
          {
            term: "Element / Compound / Mixture",
            meaning: "Element = 1 type of atom; Compound = ≥2 elements chemically bonded; Mixture = not chemically bonded.",
          },
          {
            term: "Double / Triple bond",
            meaning: "2 shared pairs (4 e⁻, e.g. O₂, CO₂, C₂H₄) or 3 shared pairs (6 e⁻, N₂) between two atoms.",
          },
        ],
        quickQuestions: [
          {
            q: "1. How many electrons are shared in total in one molecule of nitrogen (`N₂`) and how many lone pairs remain?",
            a: "Nitrogen forms a **triple covalent bond** (`N≡N`) = **3 shared pairs** = **6 shared electrons**, plus **1 lone pair (2 electrons)** on each N atom.",
          },
          {
            q: "2. Explain why methane (`CH₄`) has a boiling point of −161 °C and does not conduct electricity (3 marks).",
            a: "Methane has a **simple molecular structure** with **weak intermolecular forces** between molecules [1] that require **little energy to overcome** [1]. It does not conduct because molecules are neutral with **no free-moving ions or delocalised electrons** [1].",
          },
          {
            q: "3. Why does ethene (`C₂H₄`) have a double bond between its two carbon atoms?",
            a: "Each C has 4 outer electrons and bonds to 2 H atoms (using 2 e⁻); sharing the remaining 2 e⁻ from each C gives a **`C=C` double bond (4 shared e⁻)** so both carbons reach 8 outer electrons.",
          },
        ],
        lessonSummary: {
          title: "Lesson 3.1 Summary · Covalent Bonding in 30 Seconds",
          bullets: [
            "**Non-metal + non-metal** share pairs of outer electrons to get a full noble-gas shell (`2` for H, `8` for C, N, O, Cl).",
            "**Single** = 1 pair (`H₂, Cl₂, HCl, H₂O, NH₃, CH₄, CH₃OH`); **Double** = 2 pairs (`O₂, CO₂, C₂H₄`); **Triple** = 3 pairs (`N₂`).",
            "**Low MP/BP:** weak **intermolecular forces** between molecules need little energy to overcome (strong covalent bonds stay intact!).",
            "**Never conducts electricity:** neutral molecules → no mobile ions and no delocalised electrons.",
          ],
          goldenRule:
            "NEVER say 'covalent bonds are weak' — ALWAYS write 'weak intermolecular forces between molecules require little energy to overcome'!",
        },
        examTip:
          "Count EVERY circle on your dot-and-cross diagram before moving on: **2** electrons in H, **8** electrons in C, N, O, F, Cl. Missing lone pairs on O, N, or Cl costs 1 mark every time!",
      },
      {
        section: "3.2",
        title: "Ions and ionic bonding",
        audioScript:
          "Section 3.2: Ions and ionic bonding. When a metal reacts with a non-metal, electrons are transferred, never shared. Metal atoms in Groups 1, 2, and 3 lose their outer-shell electrons to form positively charged ions called cations, such as Na plus, Mg 2 plus, and Al 3 plus. Non-metal atoms in Groups 5, 6, and 7 gain electrons to fill their outer shell and form negatively charged ions called anions, such as Cl minus, O 2 minus, and N 3 minus. An ionic bond is the strong electrostatic attraction between these oppositely charged ions. In solid ionic compounds like sodium chloride, millions of positive and negative ions pack into a regular three-dimensional alternating arrangement called a giant ionic lattice. Because strong electrostatic attractions act in all directions throughout the lattice, a large amount of energy is needed to break them, giving ionic compounds high melting and boiling points. For electrical conductivity, remember the two-state rule: solid ionic compounds do NOT conduct electricity because their ions are fixed in position and cannot move; molten or aqueous ionic compounds DO conduct electricity because the ions are free to move and carry charge.",
        easyHook:
          "Metal + non-metal = **TRANSFER** electrons! Metals **LOSE** electrons → **POSITIVE** cations (memory trick: *ca+ion* has a `+` sign!). Non-metals **GAIN** electrons → **NEGATIVE** anions.",
        analogy:
          "A solid ionic crystal is a packed stadium where every charged fan is bolted into their seat (no current can flow). Melt it or dissolve it in water, and everyone stands up and walks freely — now mobile charged **ions** carry electricity!",
        markSchemeTraps: [
          {
            wrong: "Molten sodium chloride conducts electricity because it has free-moving electrons.",
            right:
              "Molten or aqueous ionic compounds conduct electricity because their IONS are free to move and carry charge.",
            why: "Ionic compounds conduct using mobile IONS, NEVER free electrons! Writing 'electrons' loses the mark immediately.",
          },
          {
            wrong: "Ionic bonds are strong intermolecular forces between ionic molecules.",
            right:
              "Ionic compounds form a giant ionic lattice held together by strong electrostatic attractions between oppositely charged ions.",
            why: "Ionic compounds have NO molecules and NO intermolecular forces!",
          },
          {
            wrong: "Drawing ionic dot-and-cross diagrams with overlapping circles or missing charges.",
            right:
              "Draw SEPARATE ions inside square brackets `[ ]` with the charge outside the top-right corner (`+`, `2+`, `−`, `2−`).",
            why: "Overlapping circles mean sharing (covalent)! Ionic diagrams require separate bracketed ions showing transferred electrons.",
          },
        ],
        stepChain: {
          title: "Ionic Bonding & Properties in 4 Exam Steps",
          steps: [
            {
              label: "1. Metal loses outer e⁻",
              detail: "Group I → +1 (Na⁺), Group II → +2 (Mg²⁺), Group III → +3 (Al³⁺). Full inner shell exposed!",
            },
            {
              label: "2. Non-metal gains e⁻",
              detail: "Group VII → −1 (Cl⁻), Group VI → −2 (O²⁻), Group V → −3 (N³⁻). Outer shell reaches 8!",
            },
            {
              label: "3. Giant 3D ionic lattice",
              detail: "Regular alternating 3D arrangement of + and − ions held by strong electrostatic attraction in all directions.",
            },
            {
              label: "4. High MP + Conditional conduction",
              detail: "Lots of energy needed to break strong electrostatic forces → high MP. Conducts ONLY molten or (aq) via mobile ions.",
            },
          ],
        },
        subheadings: {
          0: "How cations & anions form (electron transfer + dot-and-cross rules)",
          1: "The giant ionic lattice: why MP/BP is high & why ionic solids are brittle",
          2: "Electrical conductivity: solid vs molten vs aqueous",
        },
        explain: [
          "An **ionic bond** is a **strong electrostatic attraction between oppositely charged ions** (memorise this word-for-word Cambridge definition!). Metals have 1, 2, or 3 outer electrons, so it is far easier to **lose** them to expose a full inner shell, forming positive **cations** (`Na: 2,8,1 → Na⁺: [2,8]⁺`; `Mg: 2,8,2 → Mg²⁺: [2,8]²⁺`). Non-metals in Groups V–VII have 5, 6, or 7 outer electrons, so they **gain** electrons to complete their outer shell of 8, forming negative **anions** (`Cl: 2,8,7 → Cl⁻: [2,8,8]⁻`; `O: 2,6 → O²⁻: [2,8]²⁻`). When drawing ionic dot-and-cross diagrams: **(1)** NEVER overlap circles, **(2)** put **square brackets `[ ]`** around each ion with the charge top-right, **(3)** mark the transferred electron(s) on the anion using the **metal's symbol** (e.g. a dot among crosses), and **(4)** include the ratio multiplier if needed (`[Mg]²⁺` and `2 [Cl]⁻` for `MgCl₂`).",
          "Solid ionic compounds do NOT exist as pairs of ions — billions of alternating cations and anions pack tightly into a regular 3D **giant ionic lattice**. Because **strong electrostatic forces of attraction** act in every direction throughout the entire lattice, a **large amount of thermal energy** is required to overcome them — giving ionic compounds **high melting and boiling points** (`NaCl` melts at `801 °C`; `MgO` melts at `2852 °C` because `Mg²⁺` and `O²⁻` carry double the charge of `Na⁺` and `Cl⁻`, creating even stronger electrostatic attraction!). Ionic crystals are also **brittle**: hammering shifts a layer so like charges (`+` next to `+`, `−` next to `−`) align and strongly repel, shattering the crystal.",
          "Electrical conductivity requires **charged particles that are free to move**. In a **solid** ionic compound, the ions are held in **fixed positions** in the lattice and can only vibrate — so solid ionic compounds **do NOT conduct electricity**. When **melted (molten)** or **dissolved in water (aqueous, `(aq)`)**, the giant lattice breaks apart so the **ions are free to move** and carry electric charge through the liquid to the electrodes!",
        ],
        comparisonTable: {
          title: "Simple Molecular Covalent vs Giant Ionic Lattice (Paper 2 & 4 Classic)",
          headers: ["Property", "Simple Molecular (H₂O, CO₂, CH₄)", "Giant Ionic Lattice (NaCl, MgO, MgCl₂)"],
          rows: [
            ["Elements involved", "Non-metal + non-metal", "Metal + non-metal"],
            ["Electrons", "Shared in pairs", "Transferred (metal loses → non-metal gains)"],
            ["Particles present", "Neutral molecules", "Positive cations & negative anions"],
            ["Forces overcome on melting", "Weak intermolecular forces", "Strong electrostatic attractions between ions"],
            ["Melting & boiling points", "Low (gases, liquids, low-MP solids)", "High (crystalline solids at r.t.p.)"],
            ["Conducts when solid?", "No (no free charged particles)", "No (ions fixed in lattice, cannot move)"],
            ["Conducts molten / aqueous?", "No (molecules stay neutral)", "YES (ions are free to move!)"],
          ],
        },
        workedExample: {
          number: "3.2",
          title: "Electron Transfer in Magnesium Chloride (MgCl₂) & Conductivity",
          problem:
            "Describe, in terms of electrons, what happens when magnesium (`2,8,2`) reacts with chlorine (`2,8,7`) to form magnesium chloride [3]. Explain why solid `MgCl₂` does not conduct electricity, but aqueous `MgCl₂` does [2].",
          steps: [
            {
              heading: "Step 1 — State exact electrons lost & gained",
              body: "Each magnesium atom loses **2 outer-shell electrons** to form a `Mg²⁺` ion (`2,8`).",
            },
            {
              heading: "Step 2 — Match stoichiometry (two Cl atoms!)",
              body: "**Two** chlorine atoms each gain **1 electron** to form two `Cl⁻` ions (`2,8,8`), held together by strong electrostatic attraction.",
            },
            {
              heading: "Step 3 — Solid vs aqueous conductivity",
              body: "Solid: ions are **fixed in position** in the lattice and cannot move. Aqueous: lattice breaks up so **ions are free to move** and carry charge.",
            },
          ],
          answer:
            "Each Mg atom loses 2 electrons to form Mg²⁺ [1]; two Cl atoms each gain 1 electron to form two Cl⁻ ions [1]; oppositely charged ions attract electrostatically [1]. Solid MgCl₂ has fixed ions [1]; in MgCl₂(aq), ions are free to move [1].",
        },
        keyWords: [
          { term: "Ionic bond", meaning: "Strong electrostatic attraction between oppositely charged ions." },
          {
            term: "Cation / Anion",
            meaning: "Cation = positive ion (metal lost e⁻); Anion = negative ion (non-metal gained e⁻).",
          },
          {
            term: "Giant ionic lattice",
            meaning: "Regular 3D repeating arrangement of alternating positive and negative ions.",
          },
        ],
        quickQuestions: [
          {
            q: "1. Explain why solid magnesium oxide does not conduct electricity, but molten magnesium oxide does (2 marks).",
            a: "In solid MgO, the **ions are fixed in position** in the lattice and cannot move [1]. When molten, the **ions are free to move** and carry charge [1].",
          },
          {
            q: "2. Give the electronic configurations of the ions formed in sodium oxide (`Na₂O`). (`Na = 2,8,1`; `O = 2,6`)",
            a: "Two `Na⁺` ions each with **`2,8`**, and one `O²⁻` ion with **`2,8`** (two Na atoms each transfer 1 electron to one O atom).",
          },
        ],
        lessonSummary: {
          title: "Lesson 3.2 Summary · Ionic Bonding in 30 Seconds",
          bullets: [
            "**Metal + non-metal** → electrons **transferred** (metal loses → `+` cation; non-metal gains → `−` anion).",
            "**Definition:** Strong **electrostatic attraction between oppositely charged ions** in a **giant ionic lattice**.",
            "**High MP/BP:** lots of energy needed to break strong electrostatic attractions acting in all directions.",
            "**Conductivity:** solid = **NO** (ions fixed); molten / `(aq)` = **YES** (**ions** free to move — NEVER say electrons!).",
          ],
          goldenRule:
            "Ionic dot-and-cross = SEPARATE ions + SQUARE BRACKETS + CHARGES outside top-right (`[Na]⁺ [Cl]⁻`)!",
        },
        examTip:
          "Whenever a question says 'describe the formation of MgCl₂ / Na₂O in terms of electrons', ALWAYS state the exact **number of atoms** AND **number of electrons** transferred!",
      },
      {
        section: "3.3",
        title: "Giant structures (Diamond, Graphite, SiO₂ & Metals)",
        audioScript:
          "Section 3.3: Giant structures. First, giant covalent structures contain billions of non-metal atoms joined by strong covalent bonds throughout a huge lattice, so all three have very high melting points. In diamond, each carbon atom forms four strong covalent bonds in a rigid tetrahedral structure — making diamond extremely hard for cutting tools, with no free electrons so it does not conduct electricity. In graphite, each carbon atom forms only three strong covalent bonds arranged in flat hexagonal layers; weak forces between layers let them slide over each other, making graphite soft and slippery as a lubricant and in pencils, while the fourth outer electron from each carbon is delocalised and free to move along the layers to conduct electricity — ideal for electrodes. In the Extended syllabus, silicon four oxide — sand and quartz — has a giant covalent tetrahedral lattice just like diamond, where each silicon atom bonds to four oxygen atoms and each oxygen bonds to two silicon atoms, making it very hard with a high melting point and no electrical conductivity. Finally, metallic bonding is the electrostatic attraction between positive metal ions arranged in a regular giant lattice and a sea of delocalised electrons. Delocalised electrons move freely to conduct electricity, and regular layers of positive ions can slide over each other without breaking the metallic bond, making pure metals malleable and ductile.",
        easyHook:
          "Carbon has 4 outer electrons: **Diamond uses all 4** (hard insulator); **Graphite uses 3** and leaves the **4th free to roam** (slippery conductor!). **SiO₂** mirrors diamond (each Si→4 O, each O→2 Si). **Metals** = regular positive ions in a **sea of delocalised electrons**!",
        analogy:
          "Diamond is a 3D jungle gym welded in every direction (impossible to slide). Graphite is a stack of playing cards with marbles rolling between sheets (sheets slide easily, and delocalised electrons zip across). A metal is rows of ball bearings floating in glue (rows slide smoothly without snapping!).",
        markSchemeTraps: [
          {
            wrong: "Graphite is soft because the covalent bonds between layers are weak.",
            right:
              "Graphite is soft because there are weak forces of attraction between the layers of carbon atoms, allowing the layers to slide over each other.",
            why: "There are NO covalent bonds between graphite layers — strong covalent bonds exist ONLY inside each hexagonal layer!",
          },
          {
            wrong: "Metals conduct electricity because positive metal ions move through the wire.",
            right:
              "Metals conduct electricity because delocalised electrons are free to move throughout the giant metallic lattice.",
            why: "Metal ions stay vibrating in place; it is the DELOCALISED ELECTRONS that carry electric current!",
          },
          {
            wrong: "Saying silicon(IV) oxide (SiO₂) is a simple molecule like CO₂.",
            right:
              "SiO₂ has a GIANT COVALENT tetrahedral lattice (similar to diamond), whereas CO₂ is a simple molecular gas!",
            why: "Even though their formulae look alike (CO₂ vs SiO₂), SiO₂ is a hard high-MP solid (sand/quartz) while CO₂ is a gas!",
          },
        ],
        stepChain: {
          title: "All 4 Giant Structures Compared at a Glance",
          steps: [
            {
              label: "Diamond (C · 4 bonds/C)",
              detail: "Rigid 3D tetrahedral giant covalent lattice → extremely hard (cutting tools), very high MP, insulator (no free e⁻).",
            },
            {
              label: "Graphite (C · 3 bonds/C)",
              detail: "Hexagonal layers + weak forces between layers (slides → lubricant) + 1 delocalised e⁻/C (conducts → electrodes).",
            },
            {
              label: "Silicon(IV) oxide (SiO₂ · Ext.)",
              detail: "Each Si bonded to 4 O; each O bonded to 2 Si → tetrahedral giant covalent like diamond (hard, high MP, insulator).",
            },
            {
              label: "Metals (e.g. Cu, Fe · Ext.)",
              detail: "Regular layers of positive ions in a sea of delocalised e⁻ → malleable/ductile (layers slide) & conduct (free e⁻).",
            },
          ],
        },
        subheadings: {
          0: "Giant covalent structures: Diamond & Graphite (Core)",
          1: "Silicon(IV) oxide (SiO₂) — the diamond twin (Extended)",
          2: "Metallic bonding: why metals conduct & bend without snapping (Extended)",
        },
        explain: [
          "**Giant covalent structures** (macromolecules) contain billions of non-metal atoms locked together by **many strong covalent bonds** throughout a massive 3D lattice — so ALL three have **very high melting and boiling points** (huge amounts of energy are needed to break thousands of strong covalent bonds) and are **insoluble in water**. **(1) Diamond:** every carbon atom forms **4** strong covalent bonds to 4 other carbon atoms in a rigid **tetrahedral** lattice. All 4 outer electrons are locked in bonds → **does not conduct electricity**; rigid 3D bonding makes it **extremely hard** → used in **cutting tools and drill tips**. **(2) Graphite:** every carbon atom forms only **3** strong covalent bonds in flat **hexagonal layers**. Between layers there are only **weak forces of attraction**, so layers **slide easily over each other** → soft and slippery, used as a **lubricant** and in pencils. Crucially, the **4th outer electron** on every carbon atom is **delocalised** and free to move along the layers → **conducts electricity** (plus very high MP & inert) → used for **electrodes**.",
          "**Silicon(IV) oxide (`SiO₂`, sand / quartz — Extended)** is a classic Paper 4 comparison question! Unlike `CO₂` (simple molecular gas), `SiO₂` is a **giant covalent structure** with a **tetrahedral** arrangement almost identical to diamond: **each silicon atom is covalently bonded to 4 oxygen atoms**, and **each oxygen atom is covalently bonded to 2 silicon atoms** (giving the empirical ratio `1 Si : 2 O` = `SiO₂`). Just like diamond, `SiO₂` is **very hard**, has a **very high melting point** (many strong covalent bonds to break), and **does not conduct electricity** (no delocalised electrons or mobile ions).",
          "**Metallic bonding (Extended)** is defined word-for-word as the **electrostatic attraction between the positive ions in a giant metallic lattice and a ‘sea’ of delocalised electrons**. Because outer electrons leave their metal atoms to move freely throughout the lattice, metals have three signature properties: **(1) Good electrical conductivity** — **delocalised electrons** are free to move through the structure and carry electric charge. **(2) Malleable (hammered into sheets) & ductile (drawn into wires)** — because the positive metal ions are arranged in **regular layers**, the **layers can slide over each other** when a force is applied while the sea of delocalised electrons keeps attracting the ions so the metallic bond does not break! **(3) High melting points** — strong electrostatic attraction between positive ions and delocalised electrons requires lots of energy to overcome.",
        ],
        comparisonTable: {
          title: "Giant Covalent & Metallic Structures · Exam Properties Matrix",
          headers: ["Structure", "Exact Bonding Detail", "Conducts Electricity?", "Melting Point", "Key Exam Uses & Reasons"],
          rows: [
            ["Diamond (C)", "Each C bonded to 4 C (tetrahedral)", "No (all 4 e⁻ in bonds)", "Very high (>3550 °C)", "Cutting tools / drill bits (extremely hard)"],
            ["Graphite (C)", "Each C bonded to 3 C (hexagonal layers)", "YES (1 delocalised e⁻ per C)", "Very high (>3600 °C)", "Lubricant (layers slide) & Electrodes (conducts + high MP)"],
            ["Silicon(IV) oxide (SiO₂)", "Each Si → 4 O; each O → 2 Si (tetrahedral)", "No (no delocalised e⁻)", "Very high (1710 °C)", "Sand / glass / sandpaper (hard, like diamond)"],
            ["Metals (Cu, Fe, Al)", "Regular layers of positive ions + sea of delocalised e⁻", "YES (delocalised e⁻ move)", "High", "Wires (conducts + ductile), sheets (malleable — layers slide)"],
          ],
        },
        workedExample: {
          number: "3.3",
          title: "Comparing Graphite, Silicon(IV) Oxide & Copper (6-Mark Synthesis)",
          problem:
            "(a) State TWO similarities in structure/properties between diamond and silicon(IV) oxide [2]. (b) Explain why copper is both a good electrical conductor and malleable [3].",
          steps: [
            {
              heading: "Step 1 — Diamond vs SiO₂ similarities",
              body: "Both have **giant covalent tetrahedral structures** with many strong covalent bonds → both are very hard, have very high melting points, and do not conduct electricity.",
            },
            {
              heading: "Step 2 — Copper conductivity",
              body: "Copper has **delocalised electrons** that are **free to move** throughout the lattice and carry charge.",
            },
            {
              heading: "Step 3 — Copper malleability",
              body: "Copper consists of **regular layers of positive metal ions** that can **slide over each other** without breaking the metallic bond.",
            },
          ],
          answer:
            "(a) Both have giant covalent tetrahedral lattices / both have very high melting points / both are very hard / neither conducts electricity (any 2) [2]. (b) Delocalised electrons are free to move to conduct electricity [1]; positive ions are arranged in regular layers [1] that can slide over each other when hammered [1].",
        },
        keyWords: [
          {
            term: "Giant covalent structure",
            meaning: "A huge 3D network of non-metal atoms held together by many strong covalent bonds.",
          },
          {
            term: "Delocalised electrons",
            meaning: "Outer electrons not fixed to one atom, free to move through graphite layers or a metal lattice.",
          },
          {
            term: "Metallic bonding",
            meaning: "Electrostatic attraction between positive ions in a giant metallic lattice and a sea of delocalised electrons.",
          },
          {
            term: "Malleable / Ductile",
            meaning: "Malleable = can be hammered into sheets; Ductile = can be drawn into wires (because regular ion layers slide).",
          },
        ],
        quickQuestions: [
          {
            q: "1. Give TWO reasons why graphite is used for electrodes AND one reason it is used as a lubricant (3 marks).",
            a: "Electrodes: graphite has **delocalised electrons** free to move and conduct electricity [1] AND a **very high melting point** (giant covalent) [1]. Lubricant: **weak forces between layers** allow layers to slide over each other [1].",
          },
          {
            q: "2. How many atoms is each silicon atom bonded to, and how many atoms is each oxygen atom bonded to, in `SiO₂`?",
            a: "Each silicon atom is bonded to **4** oxygen atoms, and each oxygen atom is bonded to **2** silicon atoms.",
          },
        ],
        lessonSummary: {
          title: "Lesson 3.3 Summary · Giant Structures in 30 Seconds",
          bullets: [
            "**Diamond:** each C → **4** C (tetrahedral) → very hard, very high MP, insulator (cutting tools).",
            "**Graphite:** each C → **3** C (hexagonal layers) → weak forces between layers slide (lubricant) + 4th e⁻ delocalised (conducts → electrodes).",
            "**SiO₂ (Ext.):** each Si → **4** O, each O → **2** Si → giant tetrahedral lattice just like diamond (hard, high MP, insulator).",
            "**Metals (Ext.):** regular layers of `+` ions in a **sea of delocalised e⁻** → malleable (layers slide) & conduct (free e⁻).",
          ],
          goldenRule:
            "Graphite conducts via **delocalised electrons**; Metals conduct via **delocalised electrons**; Molten/(aq) salts conduct via **mobile IONS**!",
        },
        examTip:
          "Always state the EXACT bond count: Diamond = **4** bonds/C; Graphite = **3** bonds/C; `SiO₂` = each Si → **4** O, each O → **2** Si.",
      },
    ],
    formulaDeepDive: [
      {
        name: "Covalent Bond Count Rule (How Many Bonds an Atom Forms)",
        tier: "Core & Extended",
        latex: "$$\\text{Bonds needed} = \\text{Full outer shell} - \\text{Group number}$$",
        plainEquation: "Bonds needed = 8 − Group number  (or 2 − 1 = 1 for Hydrogen)",
        symbols: [
          { symbol: "Full outer shell", meaning: "Stable noble-gas outer shell electron count", unit: "2 (H) or 8 (C, N, O, F, Cl)" },
          { symbol: "Group number", meaning: "Number of outer-shell electrons an atom starts with", unit: "IV=4, V=5, VI=6, VII=7" },
          { symbol: "1 Bond", meaning: "1 shared pair = 2 electrons (Double = 4 e⁻; Triple = 6 e⁻)", unit: "pairs / e⁻" },
        ],
        rearrangements: [
          "Total shared electrons = number of bonds × 2",
          "Unshared (lone) outer electrons = Group number − number of bonds",
        ],
        whenToUse: "Before drawing ANY covalent dot-and-cross diagram (H₂O, NH₃, CH₄, O₂, CO₂, N₂, C₂H₄, CH₃OH).",
        workedMini: "Nitrogen (Group V): 8 − 5 = 3 bonds → N≡N triple bond (6 shared e⁻) + (5 − 3) = 2 unshared e⁻ (1 lone pair) on each N.",
        trap: "Forgetting to draw the remaining unshared lone pairs on O (2 pairs), N (1 pair), or Cl (3 pairs) loses 1 mark!",
      },
      {
        name: "Ion Charge Rule (Predicting Metal Cations & Non-Metal Anions)",
        tier: "Core & Extended",
        latex: "$$\\text{Ion charge} = \\text{Protons } (p^+) - \\text{Electrons } (e^-)$$",
        plainEquation: "Metals (Gr I–III): +Group #   |   Non-metals (Gr V–VII): Group # − 8",
        symbols: [
          { symbol: "p⁺", meaning: "Atomic (proton) number — NEVER changes during bonding!", unit: "protons" },
          { symbol: "e⁻", meaning: "Electrons left after losing (metal) or gaining (non-metal)", unit: "electrons" },
          { symbol: "Cation / Anion", meaning: "More p⁺ than e⁻ = positive (+); more e⁻ than p⁺ = negative (−)", unit: "charge (+1, +2, −1, −2...)" },
        ],
        rearrangements: [
          "Group I → +1 (Na⁺, K⁺)  |  Group II → +2 (Mg²⁺, Ca²⁺)  |  Group III → +3 (Al³⁺)",
          "Group V → −3 (N³⁻)  |  Group VI → −2 (O²⁻, S²⁻)  |  Group VII → −1 (F⁻, Cl⁻, Br⁻)",
        ],
        whenToUse: "Whenever predicting ion charges, electron configurations after transfer, or drawing ionic dot-and-cross brackets.",
        workedMini: "Mg (12 p⁺, 2,8,2) loses 2 e⁻ → 10 e⁻ → 12 − 10 = +2 (Mg²⁺). Cl (17 p⁺, 2,8,7) gains 1 e⁻ → 18 e⁻ → 17 − 18 = −1 (Cl⁻).",
        trap: "Losing NEGATIVE electrons makes an ion POSITIVE — never think 'lost = minus'!",
      },
      {
        name: "Giant Covalent Bond Ratios (Diamond vs Graphite vs SiO₂)",
        tier: "Core & Extended",
        latex: "$$\\text{Free } e^- \\text{ per C} = 4 - \\text{bonds formed} \\qquad \\text{SiO}_2 \\text{ ratio} = \\frac{1\\text{ Si (4 bonds)}}{2\\text{ O (2 bonds each)}}$$",
        plainEquation: "Diamond: 4−4 = 0 free e⁻  |  Graphite: 4−3 = 1 delocalised e⁻/C  |  SiO₂: Si(4):O(2) = 1:2",
        symbols: [
          { symbol: "4", meaning: "Carbon (Group IV) outer-shell electrons available for bonding", unit: "electrons" },
          { symbol: "Delocalised e⁻", meaning: "Unbonded outer electron free to move along graphite layers", unit: "charge carrier" },
          { symbol: "Si : O = 1 : 2", meaning: "Each Si bonds to 4 O; each O bridges 2 Si → empirical formula SiO₂", unit: "atom ratio" },
        ],
        rearrangements: [
          "Diamond: 4 bonds/C → 0 free e⁻ → hard insulator",
          "Graphite: 3 bonds/C → 1 free e⁻/C + weak forces between layers → slippery conductor",
        ],
        whenToUse: "Explaining WHY graphite conducts while diamond/SiO₂ do not, and why sand has the formula SiO₂.",
        workedMini: "In SiO₂, every Si needs 4 bonds and every O needs 2 bonds, so 1 Si links with 4 half-shared O atoms (4 × ½ = 2 O) → formula SiO₂.",
        trap: "Never say there are 'weak covalent bonds between graphite layers' — write 'weak forces of attraction between layers'!",
      },
    ],
    mustMemorise: [
      {
        category: "Word-for-Word Cambridge Definitions (100% Tested)",
        badge: "EXACT PHRASING",
        items: [
          {
            label: "Covalent bond",
            fact: "A pair of outer-shell electrons shared between two non-metal atoms to achieve a noble-gas configuration.",
          },
          {
            label: "Ionic bond",
            fact: "A strong electrostatic attraction between oppositely charged ions.",
            hint: "Must include BOTH 'strong electrostatic attraction' AND 'oppositely charged ions'!",
          },
          {
            label: "Metallic bond",
            fact: "The electrostatic attraction between the positive ions in a giant metallic lattice and a ‘sea’ of delocalised electrons.",
            extended: true,
          },
        ],
      },
      {
        category: "The 4-Structure Master Decision Table",
        badge: "GUARANTEED PAPER 2 & 4",
        items: [
          {
            label: "Simple molecular (H₂O, CO₂, CH₄, Cl₂)",
            fact: "Low MP/BP (weak intermolecular forces between molecules → little energy to overcome). NEVER conducts.",
          },
          {
            label: "Giant ionic (NaCl, MgO, MgCl₂)",
            fact: "High MP/BP (strong electrostatic attractions in 3D lattice). Conducts ONLY molten or (aq) via MOBILE IONS.",
          },
          {
            label: "Diamond vs Graphite vs SiO₂",
            fact: "Diamond: 4 bonds/C (hard insulator). Graphite: 3 bonds/C (sliding layers + delocalised e⁻ conductor). SiO₂: each Si→4 O, each O→2 Si (like diamond).",
            extended: true,
          },
          {
            label: "Metals (Cu, Fe, Al)",
            fact: "High MP. Conducts solid & liquid via DELOCALISED ELECTRONS. Malleable/ductile because regular layers of positive ions slide.",
            extended: true,
          },
        ],
      },
      {
        category: "Instant Zero-Mark Phrases — NEVER Write These!",
        badge: "TRAP SHIELD",
        items: [
          {
            label: "Trap #1: 'Covalent bonds are weak'",
            fact: "NO! Write: 'Weak intermolecular forces BETWEEN molecules require little energy to overcome.'",
          },
          {
            label: "Trap #2: 'Molten salt conducts via free electrons'",
            fact: "NO! Write: 'Molten/aqueous ionic compounds conduct because their IONS are free to move.'",
          },
          {
            label: "Trap #3: 'Weak covalent bonds between graphite layers'",
            fact: "NO! Write: 'Weak forces of attraction between the layers of carbon atoms allow layers to slide.'",
          },
          {
            label: "Trap #4: 'SiO₂ is a simple molecule like CO₂'",
            fact: "NO! SiO₂ is a GIANT COVALENT tetrahedral lattice like diamond (very high MP).",
            extended: true,
          },
        ],
      },
    ],
    examPrep: [
      {
        tag: "Paper 4 · Structure & Melting Point",
        pattern: "Explain why substance X has a high melting point while substance Y has a low melting point",
        steps: [
          "Name the exact structure of each: giant ionic / giant covalent vs simple molecular.",
          "Name the exact force overcome on melting: strong electrostatic attractions between ions / many strong covalent bonds vs weak intermolecular forces.",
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
        pattern: "Identify which particles conduct electricity in solid NaCl, molten NaCl, graphite, and copper",
        steps: [
          "Solid NaCl: does NOT conduct (ions are fixed in the lattice and cannot move).",
          "Molten / aqueous NaCl: conducts via mobile IONS.",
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
      {
        tag: "Paper 2 & 4 · Unknown Substance Deduction Table",
        pattern: "Given a table of melting points and solid/liquid conductivity, deduce the bonding type of A, B, C, D",
        steps: [
          "Low MP + conducts neither solid nor molten → Simple molecular covalent.",
          "High MP + conducts ONLY molten/(aq) (NOT solid) → Giant ionic lattice.",
          "Very high MP + conducts neither → Giant covalent (diamond / SiO₂).",
          "High MP + conducts BOTH solid and liquid → Metal (or Graphite if very high MP & layered).",
        ],
        modelPhrase:
          "Substance B is giant ionic because it has a high melting point and conducts electricity only when molten or dissolved in water.",
        watchOut: "If a substance conducts as a SOLID, it CANNOT be ionic — it must be a metal or graphite!",
        warmUp: {
          q: "Substance Q melts at 770 °C, does not conduct when solid, but conducts when molten. What is its structure?",
          a: "**Giant ionic lattice** (high MP + conducts only when molten because ions become free to move).",
        },
      },
    ],
    chapterSummaryCard: {
      bigPicture:
        "All physical properties in Chapter 3 follow ONE chain: **Elements involved → Electron behaviour (Share / Transfer / Delocalise) → Lattice type → Force strength & mobile charge carriers → Melting point & Conductivity**.",
      keyEquations: [
        "Non-metal + Non-metal → Covalent (Share e⁻)",
        "Metal + Non-metal → Ionic (Transfer e⁻ → + & − ions)",
        "Metal only → Metallic (+ ions + sea of delocalised e⁻)",
      ],
      lessonLinks: [
        {
          section: "3.1",
          title: "Simple Covalent",
          takeaway: "Shared pairs (single/double/triple); weak intermolecular forces → low MP/BP, never conducts.",
        },
        {
          section: "3.2",
          title: "Giant Ionic",
          takeaway: "Electron transfer → 3D lattice of +/− ions; high MP; conducts molten/(aq) via mobile ions.",
        },
        {
          section: "3.3",
          title: "Giant Covalent & Metals",
          takeaway: "Diamond (4/C), Graphite (3/C + free e⁻), SiO₂ (4:2), Metals (sliding ion layers + sea of e⁻).",
        },
      ],
    },
    summaryRows: [
      { text: "Elements contain one type of atom; compounds contain two or more elements chemically bonded; mixtures are not chemically bonded." },
      { text: "Covalent bonds are formed when non-metal atoms share pairs of outer-shell electrons (H₂, Cl₂, H₂O, CH₄, NH₃, HCl)." },
      { text: "Complex covalent molecules include double bonds (O₂, CO₂, C₂H₄), single bonds (CH₃OH), and a triple bond (N₂).", extended: true },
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
      hookTitle: "One wrong subscript turns harmless water (`H₂O`) into corrosive hydrogen peroxide (`H₂O₂`)!",
      story:
        "Chemists worldwide read `2Mg(s) + O₂(g) → 2MgO(s)` and instantly know the exact substances, their physical states, and the exact atom ratio — no matter what language they speak. Chapter 4 gives you the three core tools tested on **every single Chemistry paper**: writing rock-solid formulae, balancing symbol & ionic equations, and calculating relative formula mass ($M_r$).",
      takeaway:
        "Three non-negotiable rules: (1) **Balance charges to zero** (use brackets for >1 compound ion!), (2) **Never touch subscripts** when balancing an equation, and (3) **$M_r$ = sum of every $A_r$** inside the formula (multiply brackets, ADD hydrated water!).",
    },
    sections: [
      {
        section: "4.1",
        title: "Chemical names and formulae",
        audioScript:
          "Section 4.1: Chemical names and formulae. To write the formula of an ionic compound, total positive charge must cancel total negative charge to zero. Use the swap-and-drop shortcut, then simplify if both numbers share a common factor. For example, magnesium is 2 plus and chloride is 1 minus, giving M g C l 2. Magnesium 2 plus and oxide 2 minus swap to 2 and 2, which simplifies to M g O. When a compound contains a compound ion — hydroxide O H minus, nitrate N O 3 minus, carbonate C O 3 two minus, sulfate S O 4 two minus, or ammonium N H 4 plus — you MUST put brackets around the ion if you need two or more of it. So aluminium 3 plus with sulfate 2 minus gives A l 2 bracket S O 4 bracket 3. Roman numerals on transition metals tell you their exact positive charge: iron two is F e 2 plus, iron three is F e 3 plus, copper two is C u 2 plus. Finally, know the difference between molecular formula — the actual number of atoms of each element in one molecule, like C 6 H 12 O 6 for glucose — and empirical formula — the simplest whole-number ratio of atoms, which for glucose is C H 2 O.",
        easyHook:
          "Use **Swap-and-Drop** on ion charges, **simplify** (`2:2 → 1:1`), and ALWAYS wrap compound ions in **brackets `( )`** if you need more than one!",
        analogy:
          "Balancing ion charges is like levelling a balance scale with `+1`, `+2`, `+3` coins on the left and `−1`, `−2`, `−3` weights on the right — add whole ions until total charge equals ZERO!",
        markSchemeTraps: [
          {
            wrong: "Calcium hydroxide is CaOH₂.",
            right: "Calcium hydroxide is Ca(OH)₂.",
            why: "Without brackets, CaOH₂ means 1 Ca, 1 O, and 2 H instead of TWO hydroxide (`OH⁻`) ions!",
          },
          {
            wrong: "Iron(III) oxide is Fe₃O.",
            right: "Iron(III) oxide is Fe₂O₃.",
            why: "The Roman numeral `(III)` is the CHARGE of the iron ion (`Fe³⁺`), NOT the number of iron atoms!",
          },
          {
            wrong: "Writing O or Cl instead of O₂ or Cl₂ when oxygen or chlorine gas reacts alone.",
            right: "All 7 diatomic elements are ALWAYS written in pairs when uncombined: H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂.",
            why: "Uncombined diatomic elements exist as 2-atom molecules; writing bare `O` or `H` breaks every equation!",
          },
        ],
        stepChain: {
          title: "Write ANY Ionic Formula in 4 Bulletproof Steps",
          steps: [
            {
              label: "1. Write both ion charges",
              detail: "Group I = +1, II = +2, III = +3; Group VII = −1, VI = −2, V = −3; Transition = Roman numeral (e.g. Fe³⁺).",
            },
            {
              label: "2. Swap the charge numbers",
              detail: "Al³⁺ and SO₄²⁻ → swap 3 and 2 so 2 × (+3) = +6 cancels 3 × (−2) = −6.",
            },
            {
              label: "3. Simplify the ratio",
              detail: "Mg²⁺ and O²⁻ → 2 : 2 simplifies to 1 : 1 → MgO (never Mg₂O₂!).",
            },
            {
              label: "4. Bracket compound ions",
              detail: "If >1 of OH⁻, NO₃⁻, CO₃²⁻, SO₄²⁻, or NH₄⁺ is needed, wrap in brackets: Al₂(SO₄)₃, Ca(NO₃)₂.",
            },
          ],
        },
        subheadings: {
          0: "Periodic Table ion charges, Roman numerals & the 5 compound ions",
          1: "The 7 diatomic elements & naming rules (-ide vs -ate)",
          2: "Molecular formula vs empirical formula (Extended)",
        },
        explain: [
          "Every ionic compound is electrically **neutral** overall: total positive charge = total negative charge. Read simple ion charges straight off the Periodic Table: **Group I → `+1`**, **Group II → `+2`**, **Group III → `+3`**, **Group V → `−3`**, **Group VI → `−2`**, **Group VII → `−1`**. Memorise these **5 compound ions** (100% tested on 0620): **Hydroxide (`OH⁻`)**, **Nitrate (`NO₃⁻`)**, **Carbonate (`CO₃²⁻`)**, **Sulfate (`SO₄²⁻`)**, and **Ammonium (`NH₄⁺`)**, plus three fixed-charge extras: **Hydrogen (`H⁺`)**, **Silver (`Ag⁺`)**, and **Zinc (`Zn²⁺`)**. Transition metals use **Roman numerals** to tell you their charge: copper(II) = `Cu²⁺`, iron(II) = `Fe²⁺`, iron(III) = `Fe³⁺`, lead(II) = `Pb²⁺`.",
          "Memorise the **7 diatomic elements** using **“Have No Fear Of Ice Cold Beer”** (`H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂`) — whenever any of these 7 appears as a free element in an equation, it MUST have a subscript `2`! Also spot the **name-ending code**: **`-ide`** means ONLY two elements (e.g. sodium sulf**ide** = `Na₂S`, iron(II) chlor**ide** = `FeCl₂`, except hydrox**ide** = `OH⁻`); **`-ate`** means oxygen is bonded in a compound ion (e.g. sodium sulf**ate** = `Na₂SO₄`, calcium carbon**ate** = `CaCO₃`, potassium nitr**ate** = `KNO₃`).",
          "For **Extended**, distinguish two exact definitions: **(1) Molecular formula** — shows the **actual number** of atoms of each element present in one molecule (e.g. glucose `C₆H₁₂O₆`, ethane `C₂H₆`, hydrogen peroxide `H₂O₂`, ethene `C₂H₄`). **(2) Empirical formula** — shows the **simplest whole-number ratio** of the different atoms or ions in a compound (divide every subscript by their highest common factor: `C₆H₁₂O₆ → CH₂O`; `C₂H₆ → CH₃`; `H₂O₂ → HO`; `C₂H₄ → CH₂`). Because ionic compounds form giant lattices rather than molecules, their formulae (`NaCl`, `MgO`, `Al₂O₃`) are ALWAYS empirical formulae!",
        ],
        comparisonTable: {
          title: "The 5 Must-Memorise Compound Ions + Fixed Transition Ions",
          headers: ["Ion Name", "Formula & Charge", "Example Salt", "Balanced Formula"],
          rows: [
            ["Hydroxide", "OH⁻ (−1)", "Calcium hydroxide (Ca²⁺ + OH⁻)", "Ca(OH)₂"],
            ["Nitrate", "NO₃⁻ (−1)", "Copper(II) nitrate (Cu²⁺ + NO₃⁻)", "Cu(NO₃)₂"],
            ["Carbonate", "CO₃²⁻ (−2)", "Sodium carbonate (Na⁺ + CO₃²⁻)", "Na₂CO₃"],
            ["Sulfate", "SO₄²⁻ (−2)", "Aluminium sulfate (Al³⁺ + SO₄²⁻)", "Al₂(SO₄)₃"],
            ["Ammonium", "NH₄⁺ (+1)", "Ammonium sulfate (NH₄⁺ + SO₄²⁻)", "(NH₄)₂SO₄"],
            ["Silver / Zinc", "Ag⁺ (+1) · Zn²⁺ (+2)", "Silver nitrate / Zinc chloride", "AgNO₃ / ZnCl₂"],
          ],
        },
        workedExample: {
          number: "4.1",
          title: "Writing Tricky Ionic Formulae & Empirical Formula Reduction",
          problem:
            "(a) Deduce the chemical formula of iron(III) sulfate [1] and ammonium carbonate [1]. (b) Propene has molecular formula `C₃H₆` and ethanoic acid is `C₂H₄O₂`. State the empirical formula of each [2].",
          steps: [
            {
              heading: "Step 1 — Iron(III) sulfate",
              body: "Roman numeral `(III)` → `Fe³⁺`. Sulfate → `SO₄²⁻`. Swap 3 and 2 → 2 `Fe³⁺` (+6) and 3 `SO₄²⁻` (−6) → wrap `SO₄` in brackets: `Fe₂(SO₄)₃`.",
            },
            {
              heading: "Step 2 — Ammonium carbonate",
              body: "Ammonium → `NH₄⁺`. Carbonate → `CO₃²⁻`. Need two `NH₄⁺` (+2) to cancel one `CO₃²⁻` (−2) → wrap `NH₄` in brackets: `(NH₄)₂CO₃`.",
            },
            {
              heading: "Step 3 — Divide subscripts by HCF for empirical formulae",
              body: "`C₃H₆` ÷ 3 → `CH₂`. `C₂H₄O₂` ÷ 2 → `CH₂O`.",
            },
          ],
          answer: "(a) Fe₂(SO₄)₃ and (NH₄)₂CO₃   ·   (b) CH₂ and CH₂O",
        },
        keyWords: [
          {
            term: "Molecular formula",
            meaning: "Shows the actual number of atoms of each element in one molecule.",
          },
          {
            term: "Empirical formula",
            meaning: "Shows the simplest whole-number ratio of the different atoms or ions in a compound.",
          },
          {
            term: "Compound ion",
            meaning: "A group of covalently bonded atoms carrying an overall charge (OH⁻, NO₃⁻, CO₃²⁻, SO₄²⁻, NH₄⁺).",
          },
          {
            term: "Diatomic element",
            meaning: "An element existing as 2-atom molecules: H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂.",
          },
        ],
        quickQuestions: [
          {
            q: "1. Write the chemical formulae for (a) iron(III) chloride, (b) magnesium hydroxide, and (c) aluminium oxide.",
            a: "(a) `FeCl₃` (`Fe³⁺` + 3 `Cl⁻`); (b) `Mg(OH)₂` (`Mg²⁺` + 2 `OH⁻`); (c) `Al₂O₃` (2 `Al³⁺` + 3 `O²⁻`).",
          },
          {
            q: "2. Give the empirical formula of butane (`C₄H₁₀`) and glucose (`C₆H₁₂O₆`).",
            a: "Butane: **`C₂H₅`** (÷2); Glucose: **`CH₂O`** (÷6).",
          },
        ],
        lessonSummary: {
          title: "Lesson 4.1 Summary · Names & Formulae in 30 Seconds",
          bullets: [
            "**Swap-and-drop** ion charges, **simplify** (`Mg²⁺ + O²⁻ → MgO`), and **bracket** compound ions when >1 (`Ca(OH)₂`, `Al₂(SO₄)₃`).",
            "Memorise **5 compound ions** (`OH⁻, NO₃⁻, CO₃²⁻, SO₄²⁻, NH₄⁺`), **Ag⁺/Zn²⁺**, and **7 diatomics** (`H₂ N₂ O₂ F₂ Cl₂ Br₂ I₂`).",
            "**Roman numerals** (`Fe(III)`) give the metal's positive **charge** (`Fe³⁺`), NOT the atom count!",
            "**Molecular** = actual atoms per molecule (`C₆H₁₂O₆`); **Empirical** = simplest whole-number ratio (`CH₂O`).",
          ],
          goldenRule: "More than one compound ion? NO brackets = NO mark (`Ca(OH)₂`, NEVER `CaOH₂`)!",
        },
        examTip:
          "Spot `-ide` vs `-ate`: `-ide` usually means ONLY two elements (`Na₂S` = sodium sulf**ide**); `-ate` means oxygen is included (`Na₂SO₄` = sodium sulf**ate**)!",
      },
      {
        section: "4.2",
        title: "Chemical equations for reactions",
        audioScript:
          "Section 4.2: Chemical equations for reactions. Because atoms are neither created nor destroyed in a chemical reaction, the number of atoms of each element on the left-hand reactant side must equal the number on the right-hand product side. To balance a symbol equation, ONLY place large coefficients in front of chemical formulae — never change small subscripts! Always save lone elements like O 2 or H 2 until last. Add the four state symbols in lowercase brackets: s for solid, l for liquid, g for gas, and a q for aqueous solution dissolved in water. Remember that pure water is l for liquid, not a q! In the Extended syllabus, write ionic equations in three steps: first, write the full balanced symbol equation with state symbols; second, split only the aqueous ionic compounds into separate ions — keep solids, liquids, and gases intact; third, cancel identical spectator ions appearing on both sides. For every acid plus alkali neutralisation, the ionic equation simplifies to H plus aqueous plus O H minus aqueous gives H 2 O liquid.",
        easyHook:
          "NEVER touch small subscripts! Only put **big numbers in front**, balance **Metals → Non-metals → H → O** (save lone `O₂` / `H₂` for last!), and remember pure `H₂O` is **`(l)`**, NEVER `(aq)`!",
        analogy:
          "Balancing an equation is like buying sealed Lego kits: you can put 2 or 3 whole boxes on the table (`2H₂O`), but you are strictly forbidden from opening a box to snap off a brick (`H₂O₂`)!",
        markSchemeTraps: [
          {
            wrong: "Writing H₂O(aq) for water produced in neutralisation.",
            right: "Always write H₂O(l) — pure water is a liquid, not dissolved in water.",
            why: "Examiners deduct the state-symbol mark immediately if water is labelled `(aq)`.",
          },
          {
            wrong: "Splitting precipitates like AgCl(s) or gases like CO₂(g) into ions in an ionic equation.",
            right:
              "ONLY split aqueous `(aq)` ionic compounds (and aqueous strong acids) into ions; keep solids `(s)`, liquids `(l)`, and gases `(g)` intact!",
            why: "In a precipitate or covalent gas/liquid, particles are bonded together, not free hydrated ions.",
          },
          {
            wrong: "Forgetting to check TOTAL CHARGE balance on an ionic equation (e.g. Fe + Ag⁺ → Fe²⁺ + Ag).",
            right: "Balance BOTH atoms AND total charge: `Fe(s) + 2Ag⁺(aq) → Fe²⁺(aq) + 2Ag(s)` (+2 left = +2 right!).",
            why: "An ionic equation with unbalanced charges violates conservation of electrons and loses the balancing mark.",
          },
        ],
        stepChain: {
          title: "Write ANY Ionic Equation (Extended) in 4 Clean Steps",
          steps: [
            {
              label: "1. Balanced symbol equation",
              detail: "Write full balanced equation with state symbols: AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq).",
            },
            {
              label: "2. Split ONLY (aq) ionic species",
              detail: "Ag⁺(aq) + NO₃⁻(aq) + Na⁺(aq) + Cl⁻(aq) → AgCl(s) + Na⁺(aq) + NO₃⁻(aq). Keep (s)/(l)/(g) whole!",
            },
            {
              label: "3. Cancel spectator ions",
              detail: "Cross out identical ions on both sides (Na⁺ and NO₃⁻ did not change at all!).",
            },
            {
              label: "4. Check atoms AND charge!",
              detail: "Ag⁺(aq) + Cl⁻(aq) → AgCl(s). Atoms: 1 Ag, 1 Cl both sides. Charge: (+1)+(−1) = 0 both sides!",
            },
          ],
        },
        reactionCards: [
          {
            title: "3 Guaranteed Extended Ionic Equations (100% Exam Classics)",
            words: "Neutralisation · Precipitation · Metal Displacement",
            latex:
              "$$\\text{H}^+(aq) + \\text{OH}^-(aq) \\rightarrow \\text{H}_2\\text{O}(l) \\quad | \\quad \\text{Ag}^+(aq) + \\text{Cl}^-(aq) \\rightarrow \\text{AgCl}(s) \\quad | \\quad \\text{Zn}(s) + \\text{Cu}^{2+}(aq) \\rightarrow \\text{Zn}^{2+}(aq) + \\text{Cu}(s)$$",
            decoder: [
              "**Acid + Alkali neutralisation:** ALWAYS simplifies to `H⁺(aq) + OH⁻(aq) → H₂O(l)` regardless of which acid (`HCl`, `H₂SO₄`, `HNO₃`) or alkali (`NaOH`, `KOH`) you use!",
              "**Precipitation (e.g. `AgCl`, `BaSO₄`, `PbI₂`):** Only the two aqueous ions combining to make the insoluble solid `(s)` appear.",
              "**Metal / Halogen displacement:** The more reactive element loses/gains electrons while the spectator anion (`SO₄²⁻`, `NO₃⁻`, `K⁺`) cancels out!",
            ],
            whyItMatters:
              "At least one of these three ionic equations appears on nearly every Paper 4 Extended exam worth 2–3 marks (formulae + balancing + state symbols).",
          },
        ],
        subheadings: {
          0: "Balancing symbol equations (the M-N-H-O order) & the 4 state symbols",
          1: "Writing ionic equations & spotting spectator ions (Extended)",
        },
        explain: [
          "A balanced symbol equation obeys the **law of conservation of mass**: atoms are rearranged, never created or destroyed, so the count of each element on the left (reactants) MUST equal the right (products). Use the **M–N–H–O order** to balance fast without going in circles: **(1) Metals** first, **(2) Non-metals** (keep unchanged compound ions like `SO₄²⁻` or `NO₃⁻` as single blocks!), **(3) Hydrogen**, **(4) Oxygen** last (especially standalone `O₂` or `H₂`!). Always add lowercase **state symbols** when asked: **`(s)`** = solid / precipitate / insoluble metal, **`(l)`** = pure liquid (`H₂O(l)`, `Br₂(l)`, molten salts), **`(g)`** = gas (`H₂`, `O₂`, `CO₂`, `NH₃`), **`(aq)`** = aqueous solution dissolved in water (all dilute acids, alkalis, soluble salts).",
          "In **Extended**, an **ionic equation** removes **spectator ions** (aqueous ions that sit unchanged on both sides of the arrow) to spotlight the exact chemical reaction happening. Golden split rule: **SPLIT** soluble ionic compounds `(aq)` and aqueous acids (`HCl(aq) → H⁺ + Cl⁻`; `H₂SO₄(aq) → 2H⁺ + SO₄²⁻`); **NEVER SPLIT** solids `(s)`, pure liquids `(l)` like `H₂O(l)`, gases `(g)` like `CO₂(g)` or `H₂(g)`, or insoluble precipitates like `AgCl(s)` and `BaSO₄(s)`. For acid + carbonate (`2H⁺(aq) + CO₃²⁻(aq) → H₂O(l) + CO₂(g)`), notice `H₂O(l)` and `CO₂(g)` stay completely intact!",
        ],
        workedExample: {
          number: "4.2",
          title: "Balancing & Deriving an Ionic Equation with State Symbols",
          problem:
            "(a) Balance: `__ Fe₂O₃(s) + __ CO(g) → __ Fe(l) + __ CO₂(g)` [1]. (b) Write the balanced ionic equation, including state symbols, for aqueous barium chloride reacting with aqueous sodium sulfate to form insoluble barium sulfate precipitate [3].",
          steps: [
            {
              heading: "Step 1 — Balance part (a)",
              body: "2 Fe on left → put `2` before Fe. Each CO gains 1 O to become CO₂; `Fe₂O₃` donates 3 O atoms → need `3 CO` and `3 CO₂`. Check: 2 Fe, 3 C, 6 O on both sides!",
            },
            {
              heading: "Step 2 — Full equation for part (b)",
              body: "`BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2NaCl(aq)`.",
            },
            {
              heading: "Step 3 — Split (aq) & cancel spectators",
              body: "`Ba²⁺ + 2Cl⁻ + 2Na⁺ + SO₄²⁻ → BaSO₄(s) + 2Na⁺ + 2Cl⁻`. Cancel `2Na⁺` and `2Cl⁻`!",
            },
          ],
          answer: "(a) Fe₂O₃(s) + 3CO(g) → 2Fe(l) + 3CO₂(g)   ·   (b) Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)",
        },
        keyWords: [
          { term: "State symbols", meaning: "(s) solid, (l) liquid, (g) gas, (aq) aqueous solution dissolved in water." },
          {
            term: "Spectator ions",
            meaning: "Aqueous ions unchanged on both sides of a reaction; cancelled when writing an ionic equation.",
          },
          {
            term: "Precipitate",
            meaning: "An insoluble solid `(s)` formed when two aqueous solutions are mixed.",
          },
        ],
        quickQuestions: [
          {
            q: "1. Balance: `__ Al(s) + __ HCl(aq) → __ AlCl₃(aq) + __ H₂(g)`.",
            a: "`2Al(s) + 6HCl(aq) → 2AlCl₃(aq) + 3H₂(g)` (check: 2 Al, 6 H, 6 Cl on both sides).",
          },
          {
            q: "2. Write the ionic equation (with state symbols) for `Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)`.",
            a: "Cancel spectator `2Cl⁻(aq)` → **`Mg(s) + 2H⁺(aq) → Mg²⁺(aq) + H₂(g)`** (charge: +2 left = +2 right!).",
          },
        ],
        lessonSummary: {
          title: "Lesson 4.2 Summary · Equations & Ionic Equations in 30 Seconds",
          bullets: [
            "**Balancing:** big coefficients in front ONLY (never touch subscripts); go **Metals → Non-metals → H → O**.",
            "**State symbols:** `(s)` solid/precipitate, `(l)` pure liquid (`H₂O(l)` NEVER `(aq)`!), `(g)` gas, `(aq)` dissolved in water.",
            "**Ionic equations (Ext.):** split ONLY `(aq)` ionic compounds/acids; keep `(s)`, `(l)`, `(g)` whole; cancel **spectator ions**.",
            "**Double-check BOTH** atom balance AND total electric charge balance on every ionic equation!",
          ],
          goldenRule: "Pure water is ALWAYS `H₂O(l)` — and NEVER split `(s)`, `(l)`, or `(g)` in an ionic equation!",
        },
        examTip:
          "Always verify BOTH **atom balance** AND **charge balance** on ionic equations — e.g. `Fe(s) + 2Ag⁺(aq) → Fe²⁺(aq) + 2Ag(s)` has `+2` on both sides!",
      },
      {
        section: "4.3",
        title: "Relative masses of atoms and molecules",
        audioScript:
          "Section 4.3: Relative masses of atoms and molecules. Because individual atoms are impossibly tiny, chemists compare their masses to a standard atom: carbon-12. Relative atomic mass, A r, is the average mass of the isotopes of an element compared to one-twelfth of the mass of an atom of carbon-12. You always read A r from the Periodic Table provided on your exam paper — never guess it! Relative molecular mass, M r, is the sum of the relative atomic masses of all the atoms in a molecule, and for ionic compounds we use the same calculation and call it relative formula mass. Watch out for brackets and water of crystallisation! In calcium nitrate, C a bracket N O 3 bracket 2, multiply everything inside the brackets by two: one calcium plus two nitrogens plus six oxygens equals 164. In hydrated copper two sulfate, C u S O 4 dot 5 H 2 O, add the M r of C u S O 4 to five times the M r of water — the dot means PLUS, never multiply!",
        easyHook:
          "$M_r$ is an **atom shopping bill**: multiply EVERY atom inside brackets `( )`, watch for elements written twice (`NH₄NO₃`), and remember the dot in hydrated salts (`CuSO₄·5H₂O`) means **ADD `+ 5 × 18`**, NEVER multiply!",
        analogy:
          "Calculating $M_r$ is like weighing a backpack holding 1 textbook (`Ca = 40`) plus 2 identical lunchboxes (`(NO₃)₂`, each weighing `14 + 3×16 = 62`) → `40 + 2(62) = 164`!",
        markSchemeTraps: [
          {
            wrong: "Calculating Mᵣ of CuSO₄·5H₂O by multiplying 160 × 90 = 14 400.",
            right: "Add the water of crystallisation: Mᵣ = 160 + (5 × 18) = 250.",
            why: "The dot `·` in hydrated salt formulae means chemically attached water molecules — you ADD their mass, never multiply!",
          },
          {
            wrong: "Writing units like 'g' or 'kg' on Aᵣ or Mᵣ (e.g. Mᵣ = 44 g).",
            right: "Relative atomic mass (Aᵣ) and relative molecular/formula mass (Mᵣ) have NO units (just write Mᵣ = 44).",
            why: "Aᵣ and Mᵣ are relative ratios compared to 1/12th of a ¹²C atom, so they are dimensionless numbers.",
          },
          {
            wrong: "Forgetting the second N in NH₄NO₃ or second C/H/O in CH₃COOH.",
            right: "List every element's total atom count first: `NH₄NO₃` has **2 N**, 4 H, 3 O; `CH₃COOH` has **2 C, 4 H, 2 O**.",
            why: "Skipping a repeated element in a structural formula is the #1 careless arithmetic slip on Paper 2 & 4.",
          },
        ],
        stepChain: {
          title: "Calculate ANY Mᵣ or % Composition in 4 Zero-Error Steps",
          steps: [
            {
              label: "1. Count every atom",
              detail: "Expand brackets & repeated elements: in Al₂(SO₄)₃ → Al = 2, S = 1×3 = 3, O = 4×3 = 12.",
            },
            {
              label: "2. Read exact Aᵣ values",
              detail: "Take Aᵣ straight from the exam Periodic Table (e.g. Al = 27, S = 32, O = 16, Cl = 35.5, Cu = 64).",
            },
            {
              label: "3. Multiply & sum (ADD dot water!)",
              detail: "(2×27) + (3×32) + (12×16) = 54 + 96 + 192 = 342 (NO units!). For `·xH₂O`, ADD `x × 18`.",
            },
            {
              label: "4. % by mass of an element",
              detail: "% element = (total Aᵣ of that element ÷ Mᵣ of compound) × 100.",
            },
          ],
        },
        reactionCards: [
          {
            title: "Percentage by Mass & Water of Crystallisation Formulae",
            words: "Element % Composition & Hydrated Salt Mᵣ",
            latex:
              "$$\\%\\text{ of element} = \\frac{\\text{number of atoms} \\times A_r}{M_r} \\times 100 \\qquad M_r(\\text{Salt}\\cdot x\\text{H}_2\\text{O}) = M_r(\\text{Salt}) + (x \\times 18)$$",
            decoder: [
              "**No units on $A_r$ or $M_r$:** they are pure ratios compared to 1/12th of a $^{12}\\text{C}$ atom.",
              "**$M_r(\\text{H}_2\\text{O}) = 18$:** memorise `18` so hydrated salts like `CuSO₄·5H₂O` (`160 + 90 = 250`) take 3 seconds!",
              "**Check all % sum to 100%:** great instant self-check in Paper 4 calculations.",
            ],
            whyItMatters:
              "Calculating $M_r$ accurately is Step 0 of every single mole calculation in Chapter 5 — one mistake here cascades through the whole question!",
          },
        ],
        workedExample: {
          number: "4.3",
          title: "Mᵣ of Ammonium Nitrate (NH₄NO₃) & Hydrated Copper(II) Sulfate",
          problem:
            "(a) Calculate the relative formula mass ($M_r$) of ammonium nitrate, $\\text{NH}_4\\text{NO}_3$, and the percentage by mass of nitrogen [3]. (b) Calculate the $M_r$ of hydrated copper(II) sulfate, $\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}$ [2]. ($A_r$: Cu = 64, S = 32, O = 16, N = 14, H = 1)",
          steps: [
            {
              heading: "Step 1 — Count EVERY atom in NH₄NO₃",
              body: "Notice N appears TWICE! Total atoms: **2 N**, **4 H**, **3 O**.",
            },
            {
              heading: "Step 2 — Sum Aᵣ values & find % N",
              body: "$M_r = (2 \\times 14) + (4 \\times 1) + (3 \\times 16) = 28 + 4 + 48 = 80$. $\\%\\text{ N} = (28 \\div 80) \\times 100 = 35\\%$.",
            },
            {
              heading: "Step 3 — Hydrated salt CuSO₄·5H₂O (dot = ADD!)",
              body: "`CuSO₄` = $64 + 32 + (4 \\times 16) = 160$. `5H₂O` = $5 \\times 18 = 90$. Total $M_r = 160 + 90 = 250$.",
            },
          ],
          answer: "(a) Mᵣ = 80; 35% nitrogen   ·   (b) Mᵣ = 250 (no units!)",
        },
        subheadings: {
          0: "Exact Cambridge definitions of Aᵣ & Mᵣ (the ¹²C standard)",
          1: "Handling brackets, repeated elements & hydrated salts (`·xH₂O`)",
        },
        explain: [
          "**Relative atomic mass ($A_r$)** is defined word-for-word as the **average mass of the isotopes of an element compared to 1/12th of the mass of an atom of $^{12}\\text{C}$** (carbon-12). Notice why it says *average mass of the isotopes*: chlorine is 75% $^{35}\\text{Cl}$ and 25% $^{37}\\text{Cl}$, so its $A_r$ is `35.5`! **Relative molecular mass ($M_r$)** is the **sum of the relative atomic masses of all the atoms in a molecule**; for giant ionic compounds (which have no molecules), we calculate it identically and call it **relative formula mass** (still written $M_r$). Neither $A_r$ nor $M_r$ has units.",
          "Three exam patterns trip students up on $M_r$: **(1) Brackets** — in `Ca(NO₃)₂`, the subscript `2` multiplies BOTH N and O: `40 + 2×14 + 6×16 = 164`; **(2) Repeated elements** — in `NH₄NO₃` or `CH₃COOH`, combine all atoms of each element first; **(3) Hydrated salts (water of crystallisation)** — the dot in `CuSO₄·5H₂O` or `Na₂CO₃·10H₂O` means water molecules are trapped in the crystal lattice, so **ADD** `x × 18` to the anhydrous salt's $M_r$!",
        ],
        keyWords: [
          {
            term: "Relative atomic mass (Aᵣ)",
            meaning: "Average mass of the isotopes of an element compared to 1/12th of the mass of an atom of carbon-12.",
          },
          {
            term: "Relative molecular / formula mass (Mᵣ)",
            meaning: "Sum of the relative atomic masses of all atoms in a molecule or formula unit (no units).",
          },
          {
            term: "Water of crystallisation",
            meaning: "Water molecules chemically bound in a hydrated crystal (e.g. `·5H₂O`); ADD `x × 18` when finding Mᵣ.",
          },
        ],
        quickQuestions: [
          {
            q: "1. Calculate the $M_r$ of hydrated sodium carbonate, `Na₂CO₃·10H₂O` ($A_r$: Na = 23, C = 12, O = 16, H = 1).",
            a: "`Na₂CO₃` = $(2\\times 23) + 12 + (3\\times 16) = 106$. `10H₂O` = $10 \\times 18 = 180$. Total $M_r = 106 + 180 =$ **286**.",
          },
          {
            q: "2. Calculate the percentage by mass of oxygen in calcium carbonate (`CaCO₃`, $M_r = 100$, $A_r(\\text{O}) = 16$).",
            a: "Total O mass = $3 \\times 16 = 48$. $\\%\\text{ O} = (48 \\div 100) \\times 100 =$ **48%**.",
          },
        ],
        lessonSummary: {
          title: "Lesson 4.3 Summary · Relative Masses in 30 Seconds",
          bullets: [
            "**$A_r$:** average isotopic mass compared to **1/12th of a $^{12}\\text{C}$ atom** (read from Periodic Table, NO units!).",
            "**$M_r$:** sum of all $A_r$ values in the formula (relative formula mass for ionic compounds, NO units!).",
            "**Brackets `( )`:** multiply EVERY element inside; **Hydrated dot `·xH₂O`:** **ADD** `x × 18`!",
            "**% by mass** = `(atoms × Aᵣ ÷ Mᵣ) × 100`.",
          ],
          goldenRule: "The dot in `CuSO₄·5H₂O` means PLUS (`160 + 5×18 = 250`), NEVER multiply — and $A_r$/$M_r$ have NO units!",
        },
        examTip:
          "Always circle repeated elements (like the two N's in `NH₄NO₃` or two O's in `CH₃COOH`) before adding — instant protection against the #1 $M_r$ slip!",
      },
    ],
    formulaDeepDive: [
      {
        name: "Ionic Charge-Balance Formula (Zero Net Charge Rule)",
        tier: "Extended",
        latex: "$$(n_{\\text{cation}} \\times q_+) + (n_{\\text{anion}} \\times q_-) = 0$$",
        plainEquation: "Total positive charge + Total negative charge = 0  (Swap-and-drop → simplify → bracket)",
        symbols: [
          { symbol: "n_cation, n_anion", meaning: "Subscripts showing how many of each ion are in the formula", unit: "whole numbers" },
          { symbol: "q₊", meaning: "Positive charge on metal or NH₄⁺ ion (Roman numeral for transition metals)", unit: "+1, +2, +3" },
          { symbol: "q₋", meaning: "Negative charge on non-metal or compound anion (OH⁻, NO₃⁻, CO₃²⁻, SO₄²⁻)", unit: "−1, −2, −3" },
        ],
        rearrangements: [
          "Swap magnitudes: Aˣ⁺ + Bʸ⁻ → A_y B_x, then divide both subscripts by their highest common factor (HCF)",
          "Compound ion rule: if subscript > 1, wrap the whole ion in brackets: Ca(OH)₂, Al₂(SO₄)₃, (NH₄)₂CO₃",
        ],
        whenToUse: "Writing the formula of ANY ionic salt, oxide, hydroxide, nitrate, carbonate, sulfate, or ammonium compound.",
        workedMini: "Iron(III) sulfate: Fe³⁺ (+3) and SO₄²⁻ (−2) → 2(+3) + 3(−2) = +6 − 6 = 0 → Fe₂(SO₄)₃.",
        trap: "Writing CaOH₂ instead of Ca(OH)₂, or not simplifying Mg₂O₂ to MgO!",
      },
      {
        name: "Relative Molecular / Formula Mass (Mᵣ) & Hydrated Salt Formula",
        tier: "Core & Extended",
        latex: "$$M_r = \\sum (\\text{atom count} \\times A_r) \\qquad M_r(\\text{Salt}\\cdot x\\text{H}_2\\text{O}) = M_r(\\text{Salt}) + (x \\times 18)$$",
        plainEquation: "Mᵣ = sum of every atom's Aᵣ  (NO units!)  ·  Hydrated dot `·xH₂O` means ADD x × 18",
        symbols: [
          { symbol: "Aᵣ", meaning: "Relative atomic mass from Periodic Table (compared to 1/12th of ¹²C)", unit: "NO units" },
          { symbol: "Mᵣ", meaning: "Relative molecular mass (covalent) or relative formula mass (ionic)", unit: "NO units" },
          { symbol: "x × 18", meaning: "Mass of x molecules of water of crystallisation (Mᵣ of H₂O = 2×1 + 16 = 18)", unit: "NO units" },
        ],
        rearrangements: [
          "Brackets (XY_a)_b → multiply EVERY subscript inside by b: e.g. Ca(NO₃)₂ = 1 Ca + 2 N + 6 O",
          "Finding x in a hydrated salt: x = [Mᵣ(hydrated) − Mᵣ(anhydrous)] ÷ 18",
        ],
        whenToUse: "Step 0 of almost every quantitative Chemistry question — calculating Mᵣ before finding moles or % composition.",
        workedMini: "CuSO₄·5H₂O: CuSO₄ = 64 + 32 + 4(16) = 160; 5H₂O = 5 × 18 = 90; Total Mᵣ = 160 + 90 = 250.",
        trap: "Multiplying by 5×18 instead of ADDING, or writing 'g' after Mᵣ (Aᵣ and Mᵣ are dimensionless ratios)!",
      },
      {
        name: "Percentage by Mass of an Element in a Compound",
        tier: "Core & Extended",
        latex: "$$\\%\\text{ by mass} = \\frac{\\text{number of atoms of element} \\times A_r}{M_r\\text{ of compound}} \\times 100$$",
        plainEquation: "% element = (Total Aᵣ of that element ÷ Mᵣ of whole compound) × 100",
        symbols: [
          { symbol: "number of atoms", meaning: "Total count of that element in the formula (watch repeated elements!)", unit: "integer" },
          { symbol: "Aᵣ", meaning: "Relative atomic mass of the target element", unit: "no units" },
          { symbol: "Mᵣ", meaning: "Relative formula/molecular mass of the entire compound", unit: "no units" },
        ],
        rearrangements: [
          "Mass of element in a sample = (% by mass ÷ 100) × total mass of compound",
          "Quick check: percentages of ALL elements in a compound MUST add up to 100%!",
        ],
        whenToUse: "Fertiliser % nitrogen questions (NH₄NO₃, (NH₄)₂SO₄), ore % metal questions (Fe₂O₃), or % water in hydrated salts.",
        workedMini: "% N in NH₄NO₃ (Mᵣ = 80): there are TWO N atoms (2 × 14 = 28) → (28 ÷ 80) × 100 = 35%.",
        trap: "Missing the second N atom in NH₄NO₃ (giving 17.5% instead of 35%)!",
      },
    ],
    mustMemorise: [
      {
        category: "The 5 Compound Ions & Special Charges (100% On Every Exam!)",
        badge: "MUST MEMORISE",
        items: [
          { label: "Hydroxide", fact: "OH⁻ (charge −1) → e.g. Ca(OH)₂, NaOH" },
          { label: "Nitrate", fact: "NO₃⁻ (charge −1) → e.g. Mg(NO₃)₂, AgNO₃" },
          { label: "Carbonate", fact: "CO₃²⁻ (charge −2) → e.g. Na₂CO₃, CaCO₃" },
          { label: "Sulfate", fact: "SO₄²⁻ (charge −2) → e.g. Al₂(SO₄)₃, H₂SO₄" },
          { label: "Ammonium", fact: "NH₄⁺ (charge +1) → e.g. NH₄Cl, (NH₄)₂SO₄" },
          { label: "Fixed Metal Charges & Roman Numerals", fact: "Ag⁺, Zn²⁺, H⁺ (always fixed) · Fe(II)=Fe²⁺, Fe(III)=Fe³⁺, Cu(II)=Cu²⁺", extended: true },
        ],
      },
      {
        category: "7 Diatomic Elements & 4 State Symbols",
        badge: "EQUATION ESSENTIALS",
        items: [
          {
            label: "7 Diatomic Elements",
            fact: "H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂ — 'Have No Fear Of Ice Cold Beer' (ALWAYS pair when alone!)",
          },
          {
            label: "4 State Symbols",
            fact: "(s) solid/precipitate · (l) pure liquid (H₂O is ALWAYS (l)!) · (g) gas · (aq) dissolved in water",
          },
          {
            label: "Neutralisation Ionic Equation",
            fact: "H⁺(aq) + OH⁻(aq) → H₂O(l) (true for EVERY acid + soluble alkali!)",
            extended: true,
          },
          {
            label: "Precipitation Ionic Equation",
            fact: "Ag⁺(aq) + Cl⁻(aq) → AgCl(s) · Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)",
            extended: true,
          },
        ],
      },
      {
        category: "Word-for-Word Definitions (Paper 4 Marks)",
        badge: "EXACT PHRASING",
        items: [
          {
            label: "Relative atomic mass (Aᵣ)",
            fact: "The average mass of the isotopes of an element compared to 1/12th of the mass of an atom of ¹²C.",
          },
          {
            label: "Relative molecular / formula mass (Mᵣ)",
            fact: "The sum of the relative atomic masses of all the atoms in a molecule / formula unit (no units).",
          },
          {
            label: "Empirical vs Molecular formula",
            fact: "Empirical = simplest whole-number ratio of atoms/ions. Molecular = actual number of atoms of each element in 1 molecule.",
            extended: true,
          },
        ],
      },
    ],
    examPrep: [
      {
        tag: "Paper 2 & 4 · Ionic Formula Deduction",
        pattern: "Write the formula of a salt containing a transition metal or compound ion",
        steps: [
          "Write both ion charges (Roman numeral = metal charge; recall OH⁻, NO₃⁻, CO₃²⁻, SO₄²⁻, NH₄⁺).",
          "Swap-and-drop, simplify common factors (`2:2 → 1:1`), and wrap any compound ion taken >1 time in brackets.",
        ],
        modelPhrase: "Aluminium sulfate: Al³⁺ and SO₄²⁻ balance as Al₂(SO₄)₃.",
        watchOut: "Forgetting brackets on `Ca(OH)₂`, `Mg(NO₃)₂`, `(NH₄)₂CO₃`, or `Al₂(SO₄)₃`.",
        warmUp: {
          q: "Write the formula of iron(III) sulfate.",
          a: "`Fe³⁺` and `SO₄²⁻` → **`Fe₂(SO₄)₃`**.",
        },
      },
      {
        tag: "Paper 4 Extended · Writing Ionic Equations",
        pattern: "Write the ionic equation with state symbols for neutralisation, precipitation, or displacement",
        steps: [
          "Write the balanced symbol equation with `(s), (l), (g), (aq)`.",
          "Split ONLY `(aq)` ionic compounds and acids; leave `(s), (l), (g)` intact.",
          "Cancel identical spectator ions and check BOTH atom balance AND total charge balance.",
        ],
        modelPhrase: "Cu²⁺(aq) + 2OH⁻(aq) → Cu(OH)₂(s) (charge: +2 − 2 = 0 on both sides).",
        watchOut: "Writing `H₂O(aq)` instead of `H₂O(l)` or splitting insoluble solids like `Cu(OH)₂(s)`!",
        warmUp: {
          q: "Write the ionic equation with state symbols for `H₂SO₄(aq) + 2KOH(aq) → K₂SO₄(aq) + 2H₂O(l)`.",
          a: "Cancel `2K⁺` and `SO₄²⁻`, then simplify `2H⁺ + 2OH⁻ → 2H₂O` to **`H⁺(aq) + OH⁻(aq) → H₂O(l)`**!",
        },
      },
      {
        tag: "Paper 2 & 4 · Mᵣ of Brackets & Hydrated Salts",
        pattern: "Calculate Mᵣ of a compound with brackets or water of crystallisation (`·xH₂O`) and % by mass",
        steps: [
          "Multiply every atom inside brackets by the outside subscript.",
          "For `·xH₂O`, calculate the anhydrous salt Mᵣ, then ADD `x × 18`.",
          "For % by mass: `(total Aᵣ of target element ÷ Mᵣ) × 100`.",
        ],
        modelPhrase: "Mᵣ(CuSO₄·5H₂O) = 64 + 32 + 64 + (5 × 18) = 250.",
        watchOut: "Multiplying by `5 × 18` instead of ADDING, or writing units like `g` on $M_r$!",
        warmUp: {
          q: "Calculate the Mᵣ of magnesium nitrate, `Mg(NO₃)₂` ($A_r$: Mg = 24, N = 14, O = 16).",
          a: "$24 + (2 \\times 14) + (6 \\times 16) = 24 + 28 + 96 =$ **148**.",
        },
      },
    ],
    chapterSummaryCard: {
      bigPicture:
        "Chapter 4 is the grammar of Chemistry 0620: **Ion charges give exact formulae (4.1) → Balanced equations + state symbols & spectator-ion cancellation describe reactions (4.2) → $A_r$ & $M_r$ turn formulae into numbers ready for moles (4.3)**.",
      keyEquations: [
        "5 Compound Ions: OH⁻ · NO₃⁻ · CO₃²⁻ · SO₄²⁻ · NH₄⁺",
        "7 Diatomics: H₂ · N₂ · O₂ · F₂ · Cl₂ · Br₂ · I₂",
        "Mᵣ(Salt·xH₂O) = Mᵣ(Salt) + (x × 18)  ·  % = (atoms × Aᵣ ÷ Mᵣ) × 100",
      ],
      lessonLinks: [
        {
          section: "4.1",
          title: "Formulae & Ions",
          takeaway: "Swap-and-drop charges, simplify, bracket >1 compound ion; empirical = simplest ratio, molecular = actual.",
        },
        {
          section: "4.2",
          title: "Equations & Ionic Eq.",
          takeaway: "Balance via front coefficients only; H₂O is (l); split only (aq) ionic compounds & cancel spectator ions.",
        },
        {
          section: "4.3",
          title: "Aᵣ, Mᵣ & % Mass",
          takeaway: "Aᵣ relative to 1/12 of ¹²C; Mᵣ = sum of Aᵣ (no units); dot in hydrated salts means ADD x×18.",
        },
      ],
    },
    summaryRows: [
      { text: "Ionic formulae balance total positive and negative charges; use brackets when >1 compound ion (OH⁻, NO₃⁻, CO₃²⁻, SO₄²⁻, NH₄⁺) is present.", extended: true },
      { text: "Transition metal Roman numerals (Fe(II), Fe(III), Cu(II)) give the ion charge; 7 diatomic elements are H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂." },
      { text: "Molecular formula shows the actual number of atoms per molecule; empirical formula shows the simplest whole-number ratio.", extended: true },
      { text: "Balance symbol equations using coefficients in front only (never change subscripts) and use state symbols (s), (l), (g), (aq)." },
      { text: "Ionic equations split only (aq) ionic compounds and cancel unchanged spectator ions (check both atom & charge balance).", extended: true },
      { text: "Aᵣ is average isotopic mass relative to 1/12th of ¹²C; Mᵣ is the sum of all Aᵣ values in the formula (no units); hydrated `·xH₂O` means ADD x×18." },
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
      hookTitle:
        "You can't count 602,000,000,000,000,000,000,000 atoms one by one — so chemists count them by weighing them!",
      story:
        "Just like a bakery packs eggs by the **dozen** (12), chemists pack atoms, molecules, and ions by the **mole** ($6.02 \\times 10^{23}$). Once you convert ANY solid mass, gas volume, or solution volume into **moles**, the balanced chemical equation tells you the exact recipe ratio for every single calculation on Paper 4!",
      takeaway:
        "The entire chapter runs on **3 Mole Pathways**: (1) Solid/mass: $n = \\frac{m}{M_r}$, (2) Gas at r.t.p.: $n = \\frac{V}{24\\text{ dm}^3}$, (3) Solution: $n = c \\times V(\\text{dm}^3)$ (divide $\\text{cm}^3 \\div 1000$ FIRST!).",
    },
    sections: [
      {
        section: "5.1",
        title: "The mole and Avogadro's constant",
        audioScript:
          "Section 5.1: The mole and Avogadro's constant. One mole of any substance contains six point zero two times ten to the twenty-three particles — atoms, molecules, or ions. The mass of one mole of a substance in grams is numerically equal to its relative atomic or formula mass M r — for example, one mole of water weighs 18 grams and one mole of calcium carbonate weighs 100 grams. Use the core triangle: moles equals mass in grams divided by M r, and mass equals moles times M r. To find an empirical formula from masses or percentages, make a clean four-row table: row one, mass or percentage of each element; row two, divide each by its A r to get moles; row three, divide every mole value by the smallest one; row four, if you see point five, multiply all numbers by two to get whole numbers. Finally, to find a molecular formula from an empirical formula and the given M r, divide the given M r by the mass of the empirical formula, then multiply every subscript by that whole number.",
        easyHook:
          "One mole = **$6.02 \\times 10^{23}$ particles** = **$M_r$ in grams**. Empirical formula 4-row table: **Mass/% → ÷ $A_r$ → ÷ Smallest → Whole ratio!**",
        analogy:
          "Weighing 1 mole of atoms is like a bank weighing a sealed bag of coins instead of counting them: if 1 coin weighs 12 g, a 24 g bag holds 2 coins — no counting required!",
        markSchemeTraps: [
          {
            wrong: "Dividing by Mᵣ of a diatomic gas (e.g. O₂ = 32) when finding an empirical formula from % oxygen.",
            right:
              "ALWAYS divide by the relative ATOMIC mass Aᵣ (O = 16, H = 1, N = 14, Cl = 35.5) in empirical formula tables!",
            why: "An empirical formula counts individual ATOMS of each element inside the compound, never diatomic gas molecules.",
          },
          {
            wrong: "Rounding 1.5 up to 2 in an empirical formula ratio (e.g. Fe₁O₁.₅ → FeO₂).",
            right: "Multiply ALL numbers in the ratio by 2: Fe₁O₁.₅ × 2 → Fe₂O₃ (and .33/.67 → ×3; .25/.75 → ×4)!",
            why: "1.5 is halfway between 1 and 2 — rounding it gives the wrong compound and 0 marks!",
          },
          {
            wrong: "Forgetting to convert kg or tonnes to grams before dividing by Mᵣ.",
            right: "ALWAYS convert mass into GRAMS first: `1 kg = 1000 g` (`× 10³`); `1 tonne = 1 000 000 g` (`× 10⁶`).",
            why: "Molar mass is in `g/mol`, so mass MUST be in grams!",
          },
        ],
        stepChain: {
          title: "Empirical → Molecular Formula in 4 Guaranteed Steps",
          steps: [
            {
              label: "1. Mass or % of each element",
              detail: "Treat % directly as grams out of 100 g (e.g. 70% Fe, 30% O → 70 g Fe, 30 g O).",
            },
            {
              label: "2. Divide by Aᵣ → moles",
              detail: "Use atomic mass Aᵣ from Periodic Table (Fe = 56, O = 16 — NEVER 32 for O!).",
            },
            {
              label: "3. Divide by smallest → ratio",
              detail: "If you see .5 → multiply ALL by 2; .33/.67 → ×3; .25/.75 → ×4 to get clean integers.",
            },
            {
              label: "4. Scale to molecular formula",
              detail: "Factor k = (given Mᵣ) ÷ (empirical mass); multiply every subscript by k!",
            },
          ],
        },
        reactionCards: [
          {
            title: "Core Mole–Mass & Avogadro Formulae (Extended)",
            words: "Moles = Mass (g) ÷ Molar Mass (Mᵣ)  ·  Particles = n × 6.02 × 10²³",
            latex:
              "$$n = \\frac{m}{M_r} \\qquad m = n \\times M_r \\qquad N = n \\times 6.02 \\times 10^{23}$$",
            decoder: [
              "**n (mol):** amount of substance in moles.",
              "**m (g):** mass in **grams** (`kg × 1000`; `tonnes × 10⁶`).",
              "**Mᵣ (g/mol):** molar mass — numerically equal to $A_r$ or $M_r$.",
              "**6.02 × 10²³:** Avogadro's constant — number of atoms, molecules, or ions in **1 mole** of any substance.",
            ],
            whyItMatters:
              "Almost every Paper 4 calculation starts with `n = m ÷ Mᵣ` for the very first `[M1]` mark, and empirical formula questions are worth 3–4 guaranteed marks!",
          },
        ],
        workedExample: {
          number: "5.1",
          title: "Empirical Formula (.5 Trick) & Molecular Formula Scaling",
          problem:
            "(a) An iron oxide contains 70.0% iron and 30.0% oxygen by mass. Find its empirical formula ($A_r$: Fe = 56, O = 16) [3]. (b) A hydrocarbon has empirical formula `CH₂` and $M_r = 56$. Find its molecular formula [2].",
          steps: [
            {
              heading: "Step 1 — Divide % by Aᵣ to get moles",
              body: "Fe: $70.0 \\div 56 = 1.25\\text{ mol}$; O: $30.0 \\div 16 = 1.875\\text{ mol}$.",
            },
            {
              heading: "Step 2 — Divide by smallest (1.25) & fix the .5!",
              body: "Fe: $1.25 \\div 1.25 = 1$; O: $1.875 \\div 1.25 = 1.5$. Spot `.5` → multiply BOTH by 2 → `Fe₂O₃`!",
            },
            {
              heading: "Step 3 — Scale empirical `CH₂` to molecular formula",
              body: "Empirical mass of `CH₂` = $12 + 2 = 14$. Multiplier $k = 56 \\div 14 = 4$ → `C₄H₈`.",
            },
          ],
          answer: "(a) Empirical formula = Fe₂O₃   ·   (b) Molecular formula = C₄H₈",
        },
        subheadings: {
          0: "Why chemists use the mole & Avogadro's constant (6.02 × 10²³)",
          1: "Finding empirical formulae (incl. water of crystallisation x) & molecular formulae",
        },
        explain: [
          "Atoms are far too light to weigh individually, so chemists group them into bundles called **moles (`mol`)**. **One mole** of ANY substance contains exactly **$6.02 \\times 10^{23}$ particles** (**Avogadro's constant**) — whether those particles are atoms (`C`), molecules (`H₂O`), or formula units (`NaCl`). The beauty of the mole is that **1 mole weighs its $A_r$ or $M_r$ in grams** (its **molar mass**, in `g/mol`): 1 mol of carbon weighs `12 g`, 1 mol of water weighs `18 g`, and 1 mol of `CaCO₃` weighs `100 g` — ALL three contain the exact same $6.02 \\times 10^{23}$ particles! From the triangle $n = \\frac{m}{M_r}$, you can immediately find moles (`m ÷ Mᵣ`), mass (`n × Mᵣ`), or molar mass (`m ÷ n`).",
          "To deduce an **empirical formula** from experimental mass or percentage data, NEVER guess — draw the 4-row table (`Element → Mass/% → ÷ Aᵣ = moles → ÷ smallest → whole ratio`). Watch for two Paper 4 variations: **(1) Finding missing oxygen mass** — if 1.60 g of metal oxide is formed from 1.12 g of metal, subtract first (`1.60 − 1.12 = 0.48 g` of O)! **(2) Finding `x` in a hydrated salt (`MgSO₄·xH₂O`)** — treat `MgSO₄` (`Mᵣ = 120`) and `H₂O` (`Mᵣ = 18`) as two blocks: divide anhydrous salt mass by `120`, divide water mass lost on heating by `18`, then divide by the smaller mole value to get `x`! Finally, to turn any empirical formula into a **molecular formula**, divide the given $M_r$ by the empirical formula mass (`k = Mᵣ ÷ emp mass`) and multiply every subscript by `k`.",
        ],
        comparisonTable: {
          title: "Empirical Formula Decimal-to-Multiplier Cheat Sheet",
          headers: ["Ratio You Calculate", "What to Do", "Example Conversion"],
          rows: [
            ["1 : 1.02 or 1 : 1.98", "Tiny rounding error → round to nearest integer", "1 : 1.98 → 1 : 2 (AB₂)"],
            ["1 : 1.50 (ends in .5)", "Multiply ALL numbers by 2", "Fe₁O₁.₅ × 2 → Fe₂O₃"],
            ["1 : 1.33 or 1 : 1.67 (.33 / .67)", "Multiply ALL numbers by 3", "X₁Y₁.₃₃ × 3 → X₃Y₄"],
            ["1 : 1.25 or 1 : 1.75 (.25 / .75)", "Multiply ALL numbers by 4", "X₁Y₁.₂₅ × 4 → X₄Y₅"],
          ],
        },
        keyWords: [
          {
            term: "Mole (mol)",
            meaning: "Unit of amount of substance; 1 mole contains 6.02 × 10²³ particles (Avogadro's constant).",
          },
          {
            term: "Avogadro's constant",
            meaning: "6.02 × 10²³ particles per mole (atoms, molecules, or ions).",
          },
          {
            term: "Molar mass",
            meaning: "Mass of 1 mole of a substance in g/mol (numerically equal to Aᵣ or Mᵣ).",
          },
        ],
        quickQuestions: [
          {
            q: "1. Calculate the number of moles in 25.0 g of calcium carbonate (`CaCO₃`, $M_r = 100$) and the number of formula units present.",
            a: "$n = 25.0 \\div 100 =$ **0.25 mol**; particles $= 0.25 \\times 6.02 \\times 10^{23} =$ **$1.505 \\times 10^{23}$**.",
          },
          {
            q: "2. Heating 4.92 g of hydrated `MgSO₄·xH₂O` leaves 2.40 g of anhydrous `MgSO₄` ($M_r = 120$). Find `x`.",
            a: "Water lost = $4.92 - 2.40 = 2.52\\text{ g}$. $n(\\text{MgSO}_4) = 2.40 \\div 120 = 0.02\\text{ mol}$; $n(\\text{H}_2\\text{O}) = 2.52 \\div 18 = 0.14\\text{ mol}$. Ratio = $0.14 \\div 0.02 =$ **7** → `MgSO₄·7H₂O`!",
          },
        ],
        lessonSummary: {
          title: "Lesson 5.1 Summary · The Mole & Empirical Formula in 30 Seconds",
          bullets: [
            "**1 mole** = **$6.02 \\times 10^{23}$ particles** = **$M_r$ in grams** → **$n = m \\div M_r$** (mass MUST be in **grams**!).",
            "**Empirical formula table:** `Mass/% → ÷ Aᵣ → ÷ smallest → whole ratio` (`.5 → ×2`, `.33/.67 → ×3`, NEVER divide by `O₂ = 32`!).",
            "**Molecular formula:** $k = M_r \\div \\text{empirical mass}$, then multiply every subscript by $k$.",
            "**Hydrated salt `x`:** `n(anhydrous salt) : n(water lost ÷ 18)` → divide by smallest!",
          ],
          goldenRule: "ALWAYS divide by ATOMIC mass $A_r$ (`O = 16`, NOT `32`) in empirical formula tables — and NEVER round `.5`!",
        },
        examTip:
          "Keep **3–4 significant figures** during intermediate mole steps and only round your final answer — premature rounding loses the final accuracy mark!",
      },
      {
        section: "5.2",
        title: "The mole and chemical equations",
        audioScript:
          "Section 5.2: The mole and chemical equations. Use the universal three-step bridge for every reacting mass or gas volume calculation. Step one: find the moles of the known substance using mass divided by M r, or gas volume divided by 24 decimetres cubed at r t p. Step two: use the balanced equation's big coefficients to find the moles of the unknown substance. Step three: convert moles into the required unit — multiply by M r for mass in grams, or multiply by 24 decimetres cubed for gas volume at r t p. Remember: one mole of ANY gas at room temperature and pressure occupies 24 decimetres cubed, or 24,000 centimetres cubed — regardless of its M r! For limiting reactants, calculate the moles of BOTH reactants and compare against the equation ratio: whichever reactant runs out first is the limiting reactant and decides the exact amount of product formed; the other is in excess. Finally, memorise two percentage formulas: percentage yield equals actual yield divided by theoretical yield times 100, and percentage purity equals mass of pure substance divided by total mass of impure sample times 100.",
        easyHook:
          "**3-Step Stoichiometry Bridge:** Known → **Moles** → **Equation Ratio** → Target Mass/Gas! And at r.t.p., **1 mol of ANY gas = $24\\text{ dm}^3$** ($24\\,000\\text{ cm}^3$) — regardless of its $M_r$!",
        analogy:
          "Limiting reactant is like making cheese sandwiches (2 bread slices + 1 cheese slice): with 10 slices of bread and 3 slices of cheese, cheese is the **limiting reactant** (max 3 sandwiches!) and 4 bread slices sit **in excess**!",
        markSchemeTraps: [
          {
            wrong: "Assuming the reactant with the smaller MASS (in grams) is automatically the limiting reactant.",
            right:
              "ALWAYS convert BOTH reactants to MOLES and compare against the balanced equation mole ratio!",
            why: "A light reactant like `H₂` ($M_r = 2$) can have far MORE moles than a heavier reactant like `O₂` ($M_r = 32$)!",
          },
          {
            wrong: "Using 24 instead of 24 000 when gas volume is given in cm³.",
            right: "Match units strictly: use `24` for `dm³` OR `24 000` for `cm³` (or divide `cm³ ÷ 1000` first).",
            why: "Mixing `cm³` with `24 dm³` makes your answer 1000× too large!",
          },
          {
            wrong: "Putting theoretical yield on top of actual yield (giving a % yield > 100%).",
            right: "% yield = (actual yield ÷ theoretical yield) × 100 — always ≤ 100%!",
            why: "In real lab experiments you always lose some product (side reactions, incomplete reaction, transfer/filtration loss).",
          },
        ],
        stepChain: {
          title: "The Universal 4-Step Reacting Mass, Gas & Yield Pipeline",
          steps: [
            {
              label: "1. Known → Moles",
              detail: "Solid: n = m ÷ Mᵣ  |  Gas at r.t.p.: n = V(dm³) ÷ 24 (or V(cm³) ÷ 24 000).",
            },
            {
              label: "2. Equation Mole Ratio",
              detail: "Read ONLY the big balancing coefficients (e.g. 2Mg + O₂ → 2MgO gives 2 : 1 : 2).",
            },
            {
              label: "3. Moles → Target Unit",
              detail: "Mass = n × Mᵣ (g)  |  Gas volume at r.t.p. = n × 24 dm³ (or × 24 000 cm³).",
            },
            {
              label: "4. % Yield or % Purity",
              detail: "% yield = (actual ÷ theoretical) × 100  |  % purity = (pure mass ÷ impure mass) × 100.",
            },
          ],
        },
        reactionCards: [
          {
            title: "Gas Volume (r.t.p.), % Yield & % Purity Master Equations",
            words: "1 mol ANY gas at r.t.p. = 24 dm³ (24 000 cm³)",
            latex:
              "$$V_{\\text{gas}} = n \\times 24\\text{ dm}^3 \\qquad \\%\\text{ yield} = \\frac{\\text{actual yield}}{\\text{theoretical yield}} \\times 100 \\qquad \\%\\text{ purity} = \\frac{\\text{mass of pure substance}}{\\text{total mass of impure sample}} \\times 100$$",
            decoder: [
              "**24 dm³ (24 000 cm³):** molar gas volume at room temperature & pressure (r.t.p., 20 °C, 1 atm) — same for `H₂`, `CO₂`, `NH₃`, `Cl₂`!",
              "**Gas-to-gas shortcut:** Because equal moles of gas occupy equal volumes at r.t.p., gas volume ratio = equation mole ratio (`2H₂ + O₂ → 2H₂O(g)`: `40 cm³ H₂` reacts with `20 cm³ O₂`)!",
              "**% yield:** theoretical yield ALWAYS comes from the 3-step mole bridge; actual yield is given in the question.",
              "**% purity:** work backwards from the product (e.g. gas collected) to find pure reactant mass, then divide by the impure sample mass × 100.",
            ],
            whyItMatters:
              "These equations appear on virtually EVERY Paper 4 Extended stoichiometry question worth 4–6 marks!",
          },
        ],
        workedExample: {
          number: "5.2",
          title: "Limiting Reactant, Gas Volume at r.t.p. & % Yield",
          problem:
            "Magnesium reacts with excess or limited hydrochloric acid: $\\text{Mg}(s) + 2\\text{HCl}(aq) \\rightarrow \\text{MgCl}_2(aq) + \\text{H}_2(g)$. $2.40\\text{ g}$ of Mg ($A_r = 24$) is added to a solution containing $0.150\\text{ mol}$ of HCl. (a) Identify the limiting reactant [2]. (b) Calculate the volume of $\\text{H}_2$ gas formed at r.t.p. in $\\text{dm}^3$ [2].",
          steps: [
            {
              heading: "Step 1 — Calculate moles of BOTH reactants",
              body: "$n(\\text{Mg}) = 2.40 \\div 24 = 0.100\\text{ mol}$. Given: $n(\\text{HCl}) = 0.150\\text{ mol}$.",
            },
            {
              heading: "Step 2 — Compare against equation ratio (1 Mg : 2 HCl)",
              body: "To react ALL $0.100\\text{ mol}$ of Mg, we would need $2 \\times 0.100 = 0.200\\text{ mol}$ of HCl. We only have $0.150\\text{ mol}$ of HCl → **HCl runs out first (limiting reactant)**; Mg is in excess!",
            },
            {
              heading: "Step 3 — Use ONLY the limiting reactant to find H₂ gas volume",
              body: "Ratio `2 HCl : 1 H₂` → $n(\\text{H}_2) = 0.150 \\div 2 = 0.0750\\text{ mol}$. Volume at r.t.p. $= 0.0750 \\times 24 = 1.80\\text{ dm}^3$ (or $1800\\text{ cm}^3$).",
            },
          ],
          answer: "(a) HCl is the limiting reactant (0.150 mol < 0.200 mol needed)   ·   (b) 1.80 dm³ of H₂",
        },
        subheadings: {
          0: "Reacting masses & the 3-step mole bridge (never jump g → g!)",
          1: "Limiting reactants vs excess reactants (how to prove it for 2 marks)",
          2: "Molar gas volume (24 dm³ at r.t.p.), % yield & % purity",
        },
        explain: [
          "The big coefficients in a balanced equation NEVER represent grams — they represent **moles**! In `2Mg + O₂ → 2MgO`, `2 moles` of Mg react with `1 mole` of `O₂` to make `2 moles` of `MgO`. So NEVER jump directly from grams of A to grams of B: always cross the **3-Step Mole Bridge** (`Known → Moles of A → Equation Ratio → Moles of B → Target Mass or Gas Volume`). *(In Core simple proportion questions without moles, scale masses directly from the equation's total $M_r$ masses, e.g. `100 g CaCO₃ → 56 g CaO + 44 g CO₂`.)*",
          "Whenever a question gives quantities of **TWO reactants**, it is a **limiting reactant** question! Prove which reactant is limiting in 3 clean lines: **(1)** find moles of Reactant A and Reactant B; **(2)** use the equation ratio to calculate how many moles of B are *required* to react with all of A; **(3)** compare required vs available — whichever runs out first is the **limiting reactant**, and you MUST use the **limiting reactant's moles** (NEVER the excess reactant!) to calculate the product!",
          "At **room temperature and pressure (r.t.p., 20 °C, 1 atm)**, **1 mole of ANY gas occupies exactly $24\\text{ dm}^3$ ($24\\,000\\text{ cm}^3$)** — whether it is tiny `H₂` or heavy `CO₂`! Finally, know why real reactions rarely hit 100% yield (reversible/incomplete reaction, side reactions, loss of product during filtration or pouring) and distinguish **% yield** (`actual ÷ theoretical × 100`) from **% purity** (`pure mass ÷ impure sample mass × 100`).",
        ],
        keyWords: [
          {
            term: "Limiting reactant",
            meaning: "The reactant completely used up first; it controls the maximum amount of product formed.",
          },
          {
            term: "Molar gas volume",
            meaning: "Volume of 1 mole of ANY gas at r.t.p. = 24 dm³ (24 000 cm³).",
          },
          {
            term: "Percentage yield",
            meaning: "(Actual yield ÷ theoretical yield) × 100.",
          },
          {
            term: "Percentage purity",
            meaning: "(Mass of pure substance ÷ total mass of impure sample) × 100.",
          },
        ],
        quickQuestions: [
          {
            q: "1. Calcium carbonate decomposes: `CaCO₃(s) → CaO(s) + CO₂(g)`. What volume of `CO₂` (in `dm³` at r.t.p.) is made from 10.0 g of `CaCO₃` ($M_r = 100$)?",
            a: "$n(\\text{CaCO}_3) = 10.0 \\div 100 = 0.10\\text{ mol}$ → 1:1 ratio → $n(\\text{CO}_2) = 0.10\\text{ mol}$ → $V = 0.10 \\times 24 =$ **2.4 dm³**.",
          },
          {
            q: "2. A reaction has a theoretical yield of 12.0 g, and a student collects 9.6 g. Calculate the percentage yield.",
            a: "$(9.6 \\div 12.0) \\times 100 =$ **80%**.",
          },
          {
            q: "3. A 5.0 g impure limestone sample contains 4.2 g of pure `CaCO₃`. Calculate its percentage purity.",
            a: "$(4.2 \\div 5.0) \\times 100 =$ **84%**.",
          },
        ],
        lessonSummary: {
          title: "Lesson 5.2 Summary · Stoichiometry, Gases & Yield in 30 Seconds",
          bullets: [
            "**3-Step Bridge:** `Known → Moles (÷Mᵣ or ÷24) → Equation Ratio → Target (×Mᵣ or ×24)`.",
            "**Molar gas volume:** 1 mol of ANY gas at r.t.p. = **$24\\text{ dm}^3$ ($24\\,000\\text{ cm}^3$)**.",
            "**Limiting reactant:** convert BOTH reactants to moles, check ratio — ONLY the limiting reactant sets product yield!",
            "**% yield** = `(actual ÷ theoretical) × 100` · **% purity** = `(pure mass ÷ impure sample mass) × 100`.",
          ],
          goldenRule: "ALWAYS label `Step 1: Moles`, `Step 2: Ratio`, `Step 3: Target` — Cambridge awards error-carried-forward marks!",
        },
        examTip:
          "Never use the excess reactant's moles to compute product mass/volume — always circle the **limiting reactant** first and build Steps 2 & 3 from it!",
      },
      {
        section: "5.3",
        title: "Moles and solution chemistry",
        audioScript:
          "Section 5.3: Moles and solution chemistry. Concentration measures how much solute is dissolved in one decimetre cubed of solution. In Core, concentration in grams per decimetre cubed equals mass in grams divided by volume in decimetres cubed. In Extended, concentration in moles per decimetre cubed equals moles divided by volume in decimetres cubed — so moles equals concentration times volume! The number one rule in solution chemistry: volume MUST be in decimetres cubed, so ALWAYS divide centimetres cubed by 1,000 first! To convert between the two concentration units, multiply moles per decimetre cubed by M r to get grams per decimetre cubed. For titration calculations, run the exact same three-step bridge: step one, calculate moles of the known solution using c times V in decimetres cubed; step two, use the balanced equation mole ratio to find moles of the unknown solution; step three, divide by the unknown volume in decimetres cubed to get its concentration!",
        easyHook:
          "**ALWAYS divide $\\text{cm}^3$ by 1000** to get $\\text{dm}^3$ FIRST! Then run **$n = c \\times V$** (`mol = mol/dm³ × dm³`), and convert **`mol/dm³ × Mᵣ = g/dm³`**!",
        analogy:
          "Concentration is like juice-squash strength: 2 scoops of syrup in 1 litre (`1 dm³`) tastes twice as strong as 2 scoops in 2 litres!",
        markSchemeTraps: [
          {
            wrong: "Plugging 25.0 cm³ directly into n = c × V without dividing by 1000.",
            right: "Convert FIRST: V = 25.0 ÷ 1000 = 0.0250 dm³, then n = c × 0.0250.",
            why: "Forgetting `÷ 1000` is the #1 mark-losing mistake on every IGCSE titration question!",
          },
          {
            wrong: "Ignoring a 1 : 2 mole ratio in H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O.",
            right: "Check the balanced equation! 1 mol H₂SO₄ reacts with 2 mol NaOH → `n(H₂SO₄) = n(NaOH) ÷ 2`.",
            why: "Diprotic acids like `H₂SO₄` need TWICE as many moles of `NaOH` as `HCl` does.",
          },
          {
            wrong: "Dividing by Mᵣ instead of multiplying by Mᵣ when converting mol/dm³ → g/dm³.",
            right: "Think `mass = n × Mᵣ`: so `g/dm³ = mol/dm³ × Mᵣ` (and `mol/dm³ = g/dm³ ÷ Mᵣ`)!",
            why: "Since `1 mol` weighs `Mᵣ` grams, `c mol/dm³` weighs `c × Mᵣ g/dm³`.",
          },
        ],
        stepChain: {
          title: "Solve ANY Titration Calculation in 4 Clean Steps",
          steps: [
            {
              label: "1. Convert BOTH volumes → dm³",
              detail: "Divide cm³ by 1000 immediately (e.g. 25.0 cm³ = 0.0250 dm³; 20.0 cm³ = 0.0200 dm³).",
            },
            {
              label: "2. Known moles (n = c × V)",
              detail: "Start with the solution whose concentration AND volume are both given!",
            },
            {
              label: "3. Equation mole ratio",
              detail: "Use the big coefficients from the balanced equation (e.g. 2 NaOH : 1 H₂SO₄ → ÷ 2).",
            },
            {
              label: "4. Unknown concentration",
              detail: "c = n ÷ V(dm³) in mol/dm³ — multiply by Mᵣ if the question asks for g/dm³!",
            },
          ],
        },
        reactionCards: [
          {
            title: "Solution Concentration & Unit Conversion Equations",
            words: "Core (g/dm³) + Extended (mol/dm³) + Titration Bridge",
            latex:
              "$$c(\\text{g/dm}^3) = \\frac{m(\\text{g})}{V(\\text{dm}^3)} \\qquad n = c \\times V(\\text{dm}^3) \\qquad V(\\text{dm}^3) = \\frac{V(\\text{cm}^3)}{1000} \\qquad c(\\text{g/dm}^3) = c(\\text{mol/dm}^3) \\times M_r$$",
            decoder: [
              "**Core concentration (`g/dm³`):** mass of solute in grams ÷ volume in `dm³`.",
              "**Extended concentration (`mol/dm³`):** moles of solute ÷ volume in `dm³` (`n = c × V`).",
              "**Mandatory unit rule:** `1 dm³ = 1000 cm³` → ALWAYS divide `cm³` by `1000` before calculating!",
              "**Converting units:** `mol/dm³ × Mᵣ → g/dm³` and `g/dm³ ÷ Mᵣ → mol/dm³`.",
            ],
            whyItMatters:
              "Titration calculations are worth 3–5 marks on almost every Paper 4 Extended exam — and follow the exact same 4-step template every time!",
          },
        ],
        workedExample: {
          number: "5.3",
          title: "Acid–Alkali Titration (2 : 1 Ratio + Unit Conversion to g/dm³)",
          problem:
            "$25.0\\text{ cm}^3$ of $0.200\\text{ mol/dm}^3$ $\\text{NaOH}(aq)$ is neutralised by $20.0\\text{ cm}^3$ of dilute $\\text{H}_2\\text{SO}_4(aq)$: $2\\text{NaOH} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}$. Calculate the concentration of $\\text{H}_2\\text{SO}_4$ in (a) $\\text{mol/dm}^3$ and (b) $\\text{g/dm}^3$ ($M_r = 98$).",
          steps: [
            {
              heading: "Step 1 — Convert volume to dm³ & find known moles",
              body: "$V(\\text{NaOH}) = 25.0 \\div 1000 = 0.0250\\text{ dm}^3$ → $n(\\text{NaOH}) = 0.200 \\times 0.0250 = 0.00500\\text{ mol}$.",
            },
            {
              heading: "Step 2 — Equation mole ratio (2 NaOH : 1 H₂SO₄)",
              body: "$n(\\text{H}_2\\text{SO}_4) = 0.00500 \\div 2 = 0.00250\\text{ mol}$.",
            },
            {
              heading: "Step 3 — Concentration in mol/dm³",
              body: "$V(\\text{H}_2\\text{SO}_4) = 20.0 \\div 1000 = 0.0200\\text{ dm}^3$ → $c = 0.00250 \\div 0.0200 = 0.125\\text{ mol/dm}^3$.",
            },
            {
              heading: "Step 4 — Convert mol/dm³ → g/dm³ (× Mᵣ)",
              body: "$c(\\text{g/dm}^3) = 0.125 \\times 98 = 12.25\\text{ g/dm}^3$.",
            },
          ],
          answer: "(a) 0.125 mol/dm³   ·   (b) 12.25 g/dm³",
        },
        subheadings: {
          0: "Concentration in g/dm³ (Core) vs mol/dm³ (Extended)",
          1: "How titration works & why we use pipette + burette + concordant titres",
        },
        explain: [
          "**Concentration** measures the amount of solute dissolved in **`1 dm³` (`1000 cm³`)** of solution. In **Core**, concentration is measured in **`g/dm³`** (`mass in g ÷ volume in dm³`). In **Extended**, chemists use molar concentration in **`mol/dm³`** (`moles ÷ volume in dm³`, rearranged as **`n = c × V`**). Because `1 mole` weighs `Mᵣ` grams, converting between them is effortless: **`mol/dm³ × Mᵣ = g/dm³`**, and **`g/dm³ ÷ Mᵣ = mol/dm³`**.",
          "In a **titration**, you measure a fixed volume (usually `25.0 cm³`) of one solution into a conical flask using a **pipette**, add 2–3 drops of indicator (like methyl orange or thymolphthalein), and add the second solution slowly from a **burette** until the exact end-point colour change. Repeat until you get **concordant titres** (within `0.2 cm³`), average them, convert BOTH `cm³` volumes to `dm³` (`÷ 1000`), and run the 4-step titration bridge!",
        ],
        keyWords: [
          {
            term: "Concentration (mol/dm³)",
            meaning: "Number of moles of solute dissolved in 1 dm³ (1000 cm³) of solution.",
          },
          {
            term: "Concentration (g/dm³)",
            meaning: "Mass of solute (in grams) dissolved in 1 dm³ of solution (= mol/dm³ × Mᵣ).",
          },
          {
            term: "Titration",
            meaning: "Lab method using a pipette and burette to find the exact volume of one solution needed to react completely with another.",
          },
        ],
        quickQuestions: [
          {
            q: "1. Convert $0.50\\text{ mol/dm}^3$ sodium hydroxide (`NaOH`, $M_r = 40$) into $\\text{g/dm}^3$.",
            a: "$0.50 \\times 40 =$ **20 g/dm³**.",
          },
          {
            q: "2. How many moles of HCl are in $50.0\\text{ cm}^3$ of $0.40\\text{ mol/dm}^3$ hydrochloric acid?",
            a: "$V = 50.0 \\div 1000 = 0.050\\text{ dm}^3$ → $n = 0.40 \\times 0.050 =$ **0.020 mol**.",
          },
        ],
        lessonSummary: {
          title: "Lesson 5.3 Summary · Solution Chemistry & Titrations in 30 Seconds",
          bullets: [
            "**Rule #1:** ALWAYS convert **`cm³ → dm³`** by dividing by **1000** FIRST!",
            "**Core:** `c (g/dm³) = mass (g) ÷ V (dm³)` · **Extended:** **`n = c × V (dm³)`**.",
            "**Unit bridge:** `mol/dm³ × Mᵣ = g/dm³` (and `g/dm³ ÷ Mᵣ = mol/dm³`).",
            "**Titration 4-step:** `cm³ ÷ 1000 → n(known) = c × V → equation ratio → c(unknown) = n ÷ V(dm³)`.",
          ],
          goldenRule: "Write `÷ 1000` next to EVERY `cm³` value before touching your calculator!",
        },
        examTip:
          "Write `÷ 1000` right beside every `cm³` volume on your exam paper — guaranteed shield against the 1000× titration trap!",
      },
    ],
    formulaDeepDive: [
      {
        name: "1. Mass–Mole Formula (Solids & Liquids)",
        tier: "Extended",
        latex: "$$n = \\frac{m}{M_r}$$",
        plainEquation: "Moles (mol) = Mass in grams (g) ÷ Molar mass (g/mol)",
        symbols: [
          { symbol: "n", meaning: "Amount of substance in moles", unit: "mol" },
          { symbol: "m", meaning: "Mass of substance — MUST be in grams!", unit: "g  (kg × 1000; tonnes × 10⁶)" },
          { symbol: "Mᵣ", meaning: "Molar mass (numerically equal to Aᵣ or Mᵣ from Periodic Table)", unit: "g/mol" },
        ],
        rearrangements: [
          "Find mass: m = n × Mᵣ",
          "Find molar mass / identify unknown element: Mᵣ = m ÷ n",
        ],
        whenToUse: "ANY time a question gives or asks for mass in grams, kg, or tonnes — this is Step 1 of every reacting-mass calculation.",
        workedMini: "How many moles in 25.0 g of CaCO₃ (Mᵣ = 100)? n = 25.0 ÷ 100 = 0.250 mol. Mass of 0.40 mol CO₂ (Mᵣ = 44)? m = 0.40 × 44 = 17.6 g.",
        trap: "Forgetting to convert kg → g (×1000) or tonnes → g (×10⁶) before dividing by Mᵣ!",
      },
      {
        name: "2. Avogadro's Constant Formula (Counting Particles)",
        tier: "Extended",
        latex: "$$N = n \\times 6.02 \\times 10^{23}$$",
        plainEquation: "Number of particles = Moles × 6.02 × 10²³",
        symbols: [
          { symbol: "N", meaning: "Exact count of particles (atoms, molecules, or ions)", unit: "particles (no unit)" },
          { symbol: "n", meaning: "Amount of substance in moles", unit: "mol" },
          { symbol: "6.02 × 10²³", meaning: "Avogadro's constant — particles in exactly 1 mole of anything", unit: "mol⁻¹" },
        ],
        rearrangements: [
          "Find moles from particle count: n = N ÷ (6.02 × 10²³)",
          "Atoms inside molecules: N(atoms) = N(molecules) × atoms per molecule (e.g. ×3 for H₂O or CO₂)",
        ],
        whenToUse: "Whenever a question asks 'how many atoms / molecules / ions are present?' or gives a huge number like 3.01 × 10²³.",
        workedMini: "Molecules in 0.50 mol H₂O = 0.50 × 6.02 × 10²³ = 3.01 × 10²³ molecules (and 3 × 3.01 × 10²³ = 9.03 × 10²³ total atoms!).",
        trap: "Confusing number of MOLECULES with number of ATOMS — check whether the question says 'molecules of CO₂' or 'atoms in CO₂'!",
      },
      {
        name: "3. Molar Gas Volume Formula (Gases at r.t.p.)",
        tier: "Extended",
        latex: "$$V(\\text{dm}^3) = n \\times 24 \\qquad \\text{or} \\qquad V(\\text{cm}^3) = n \\times 24\\,000$$",
        plainEquation: "Gas Volume (dm³) = Moles × 24   |   Moles = Gas Volume (dm³) ÷ 24",
        symbols: [
          { symbol: "V", meaning: "Volume of ANY gas measured at r.t.p. (20 °C, 1 atm)", unit: "dm³ (or cm³)" },
          { symbol: "n", meaning: "Moles of gas", unit: "mol" },
          { symbol: "24 dm³", meaning: "Volume of 1 mole of ANY gas at r.t.p. (= 24 000 cm³) — independent of Mᵣ!", unit: "dm³/mol" },
        ],
        rearrangements: [
          "Moles from dm³: n = V(dm³) ÷ 24",
          "Moles from cm³: n = V(cm³) ÷ 24 000  (or convert cm³ ÷ 1000 → dm³ first!)",
        ],
        whenToUse: "Whenever ANY gas (H₂, CO₂, O₂, NH₃, Cl₂) volume is given or asked at room temperature and pressure (r.t.p.).",
        workedMini: "Volume of 0.15 mol CO₂ at r.t.p.: V = 0.15 × 24 = 3.6 dm³ (= 3600 cm³). Moles in 480 cm³ H₂: n = 480 ÷ 24 000 = 0.020 mol.",
        trap: "Dividing cm³ by 24 instead of 24 000 (makes your answer 1000× too big!), or trying to use Mᵣ for gas volume!",
      },
      {
        name: "4. Solution Molar Concentration & Titration Formula",
        tier: "Extended",
        latex: "$$n = c \\times V(\\text{dm}^3) \\qquad V(\\text{dm}^3) = \\frac{V(\\text{cm}^3)}{1000}$$",
        plainEquation: "Moles (mol) = Concentration (mol/dm³) × Volume in dm³",
        symbols: [
          { symbol: "n", meaning: "Moles of dissolved solute", unit: "mol" },
          { symbol: "c", meaning: "Molar concentration of the solution", unit: "mol/dm³" },
          { symbol: "V(dm³)", meaning: "Solution volume strictly in decimetres cubed (1 dm³ = 1000 cm³)", unit: "dm³" },
        ],
        rearrangements: [
          "Find concentration: c = n ÷ V(dm³)",
          "Find volume needed: V(dm³) = n ÷ c  (multiply by 1000 to convert back to cm³!)",
        ],
        whenToUse: "EVERY titration question and EVERY aqueous acid/alkali/salt solution calculation.",
        workedMini: "25.0 cm³ of 0.200 mol/dm³ NaOH → V = 25.0 ÷ 1000 = 0.0250 dm³ → n = 0.200 × 0.0250 = 0.00500 mol.",
        trap: "Plugging cm³ straight into n = c × V without dividing by 1000 — the #1 mark-killer on Paper 4!",
      },
      {
        name: "5. Mass Concentration & Concentration Unit Converter",
        tier: "Core & Extended",
        latex: "$$c(\\text{g/dm}^3) = \\frac{m(\\text{g})}{V(\\text{dm}^3)} = c(\\text{mol/dm}^3) \\times M_r$$",
        plainEquation: "g/dm³ = mass (g) ÷ V (dm³)   |   mol/dm³ × Mᵣ = g/dm³",
        symbols: [
          { symbol: "c(g/dm³)", meaning: "Mass of solute dissolved per 1 dm³ of solution (Core & Extended)", unit: "g/dm³" },
          { symbol: "c(mol/dm³)", meaning: "Moles of solute dissolved per 1 dm³ of solution (Extended)", unit: "mol/dm³" },
          { symbol: "Mᵣ", meaning: "Molar mass of the dissolved solute", unit: "g/mol" },
        ],
        rearrangements: [
          "Convert mol/dm³ → g/dm³: multiply by Mᵣ",
          "Convert g/dm³ → mol/dm³: divide by Mᵣ",
          "Find mass dissolved in solution: m(g) = c(g/dm³) × V(dm³)",
        ],
        whenToUse: "Core concentration questions (g/dm³) and the final part of Paper 4 titrations ('calculate the concentration in g/dm³').",
        workedMini: "0.125 mol/dm³ H₂SO₄ (Mᵣ = 98) → 0.125 × 98 = 12.25 g/dm³. Reverse: 20 g/dm³ NaOH (Mᵣ = 40) → 20 ÷ 40 = 0.50 mol/dm³.",
        trap: "Dividing by Mᵣ instead of multiplying when going from mol/dm³ to g/dm³! Remember: mass = moles × Mᵣ.",
      },
      {
        name: "6. Empirical → Molecular Formula Scaling Formula",
        tier: "Extended",
        latex: "$$n_i = \\frac{m_i}{A_{r,i}} \\qquad k = \\frac{M_r(\\text{given})}{M_r(\\text{empirical formula})}$$",
        plainEquation: "Row 1: Mass/% → Row 2: ÷ Aᵣ → Row 3: ÷ smallest → Row 4: × integer  |  Molecular = k × Empirical",
        symbols: [
          { symbol: "m_i", meaning: "Mass in g (or % treated directly as g out of 100 g) of each element", unit: "g or %" },
          { symbol: "Aᵣ,i", meaning: "Relative ATOMIC mass of each element (O = 16, N = 14, H = 1)", unit: "g/mol" },
          { symbol: "k", meaning: "Whole-number multiplier scaling empirical formula up to molecular formula", unit: "integer (1, 2, 3...)" },
        ],
        rearrangements: [
          "Decimal fixers: .5 → ×2 all;  .33 or .67 → ×3 all;  .25 or .75 → ×4 all",
          "Water of crystallisation x in Salt·xH₂O: x = n(H₂O lost) ÷ n(anhydrous salt)",
        ],
        whenToUse: "Whenever given % composition or reacting masses of elements and asked for empirical and/or molecular formula.",
        workedMini: "Empirical CH₂ (mass = 14) with Mᵣ = 56 → k = 56 ÷ 14 = 4 → Molecular formula = C₄H₈.",
        trap: "Dividing % oxygen by O₂ (32) instead of atomic O (16), or rounding 1.5 up to 2 instead of multiplying all by 2!",
      },
      {
        name: "7. Percentage Yield & Percentage Purity Formulae",
        tier: "Extended",
        latex: "$$\\%\\text{ yield} = \\frac{\\text{actual yield}}{\\text{theoretical yield}} \\times 100 \\qquad \\%\\text{ purity} = \\frac{\\text{mass of pure substance}}{\\text{total mass of impure sample}} \\times 100$$",
        plainEquation: "% Yield = (Actual ÷ Theoretical) × 100   |   % Purity = (Pure mass ÷ Impure mass) × 100",
        symbols: [
          { symbol: "actual yield", meaning: "Mass of product actually collected in the lab (given in question)", unit: "g (or kg/tonnes)" },
          { symbol: "theoretical yield", meaning: "Maximum mass calculated from the 3-step mole bridge (assuming 100% conversion)", unit: "same unit as actual" },
          { symbol: "pure / impure mass", meaning: "Pure reactant mass (worked backwards from product moles) vs starting dirty sample", unit: "g" },
        ],
        rearrangements: [
          "Find actual yield from % yield: actual = (% yield ÷ 100) × theoretical yield",
          "Find pure mass from % purity: pure mass = (% purity ÷ 100) × impure sample mass",
        ],
        whenToUse: "Use % yield for PRODUCT efficiency (how much was made); use % purity for STARTING SAMPLE quality (how clean the ore/rock was).",
        workedMini: "Theoretical = 12.0 g, actual = 9.6 g → % yield = (9.6 ÷ 12.0) × 100 = 80%. 4.2 g pure CaCO₃ in 5.0 g limestone → % purity = (4.2 ÷ 5.0) × 100 = 84%.",
        trap: "Flipping the fraction upside down (getting >100%) — BOTH % yield and % purity MUST always be ≤ 100%!",
      },
    ],
    mustMemorise: [
      {
        category: "The 6 Must-Memorise Equations (100% On Paper 4!)",
        badge: "FORMULA VAULT",
        items: [
          { label: "Solid / Mass ↔ Moles", fact: "n = mass (g) ÷ Mᵣ   |   mass (g) = n × Mᵣ", extended: true },
          { label: "Particles ↔ Moles", fact: "N = n × 6.02 × 10²³  (Avogadro's constant)", extended: true },
          { label: "Gas Volume at r.t.p. ↔ Moles", fact: "V (dm³) = n × 24   |   V (cm³) = n × 24 000", extended: true },
          { label: "Solution (Titration) ↔ Moles", fact: "n = c (mol/dm³) × V (dm³)   |   c = n ÷ V (dm³)", extended: true },
          { label: "Concentration Conversion", fact: "c (g/dm³) = mass (g) ÷ V (dm³) = c (mol/dm³) × Mᵣ" },
          { label: "% Yield & % Purity", fact: "% yield = (actual ÷ theoretical) × 100   |   % purity = (pure mass ÷ impure mass) × 100", extended: true },
        ],
      },
      {
        category: "Two Sacred Constants & Mandatory Unit Conversions",
        badge: "NEVER FORGET",
        items: [
          { label: "Avogadro's constant", fact: "1 mole = 6.02 × 10²³ particles (atoms, molecules, or ions)", extended: true },
          { label: "Molar gas volume at r.t.p.", fact: "1 mole of ANY gas at r.t.p. = 24 dm³ = 24 000 cm³ (never use Mᵣ!)", extended: true },
          { label: "Volume conversion", fact: "cm³ → dm³ : DIVIDE by 1000   |   dm³ → cm³ : MULTIPLY by 1000" },
          { label: "Mass conversion", fact: "kg → g : × 1000   |   tonnes → g : × 1 000 000 (10⁶)" },
        ],
      },
      {
        category: "Empirical Formula & Limiting Reactant Rules",
        badge: "GUARANTEED MARKS",
        items: [
          { label: "Empirical 4-row order", fact: "Mass/% → ÷ Aᵣ (NOT diatomic Mᵣ!) → ÷ smallest → whole ratio", extended: true },
          { label: "Decimal multipliers", fact: ".5 → ×2  ·  .33 / .67 → ×3  ·  .25 / .75 → ×4  (NEVER round .5!)", extended: true },
          { label: "Molecular formula step", fact: "k = (given Mᵣ) ÷ (empirical formula mass) → multiply every subscript by k", extended: true },
          { label: "Limiting reactant rule", fact: "Find moles of BOTH reactants, check equation ratio — ONLY the limiting reactant controls product yield!", extended: true },
        ],
      },
    ],
    examPrep: [
      {
        tag: "Paper 4 · 3-Step Mole Bridge",
        pattern: "Calculate reacting mass or gas volume at r.t.p. from a balanced equation",
        steps: [
          "Convert known quantity to moles (`m ÷ Mᵣ` or `V(dm³) ÷ 24`).",
          "Apply the balanced equation mole ratio (big coefficients ONLY).",
          "Convert moles back to the requested unit (`× Mᵣ` for grams, `× 24` for `dm³` gas).",
        ],
        modelPhrase: "n(known) = ..., mole ratio = ..., target mass/volume = ... (with units!).",
        watchOut: "Mixing `cm³` with `24 dm³`, or forgetting to multiply/divide by the equation ratio!",
        warmUp: {
          q: "What volume (in dm³) do 0.25 moles of oxygen gas occupy at r.t.p.?",
          a: "$0.25 \\times 24 =$ **6.0 dm³**.",
        },
      },
      {
        tag: "Paper 4 · Acid–Alkali Titration (4–5 Marks)",
        pattern: "Given volume & concentration of solution A and volume of solution B, find concentration of B",
        steps: [
          "Divide BOTH `cm³` volumes by `1000` to get `dm³`.",
          "Find `n(known) = c × V(dm³)`.",
          "Use equation mole ratio (watch for `2NaOH : 1H₂SO₄`!), then `c(unknown) = n ÷ V(dm³)` (and `× Mᵣ` if `g/dm³` asked).",
        ],
        modelPhrase: "V = 25.0/1000 = 0.0250 dm³; n = c × V; ratio 2:1; c = n / V(dm³).",
        watchOut: "Forgetting `÷ 1000` for `cm³ → dm³`, or missing a `1 : 2` diprotic acid ratio!",
        warmUp: {
          q: "25.0 cm³ of 0.10 mol/dm³ HCl neutralises 20.0 cm³ of NaOH (`1:1`). Find `[NaOH]`.",
          a: "$n(\\text{HCl}) = 0.10 \\times 0.025 = 0.0025\\text{ mol} = n(\\text{NaOH})$. $c = 0.0025 \\div 0.020 =$ **0.125 mol/dm³**.",
        },
      },
      {
        tag: "Paper 4 · Empirical Formula & Limiting Reactant",
        pattern: "Deduce empirical/molecular formula from % composition OR prove which reactant is limiting",
        steps: [
          "Empirical: divide mass/% by `Aᵣ` (never `O₂ = 32`), divide by smallest, multiply if `.5`/`.33`, scale by `Mᵣ ÷ emp mass`.",
          "Limiting: find moles of BOTH reactants, calculate moles of B needed for all of A, identify which runs out first.",
        ],
        modelPhrase: "Because only X mol is present and Y mol is required, substance B is the limiting reactant.",
        watchOut: "Rounding `1.5` to `2` instead of multiplying the whole ratio by `2`!",
        warmUp: {
          q: "A compound has 0.20 mol C and 0.30 mol H. What is its empirical formula?",
          a: "Divide by 0.20 → `C₁H₁.₅` → multiply by 2 → **`C₂H₃`**!",
        },
      },
    ],
    chapterSummaryCard: {
      bigPicture:
        "Every single calculation in Chapter 5 enters the **Central Mole Hub (`n`)** from Mass (`÷Mᵣ`), Gas (`÷24 dm³`), or Solution (`c × V`), crosses the **Balanced Equation Ratio**, and exits to the target unit (plus `% yield` or `% purity`)!",
      keyEquations: [
        "n = m ÷ Mᵣ   ·   N = n × 6.02 × 10²³",
        "V_gas (r.t.p.) = n × 24 dm³ (24 000 cm³)",
        "n = c × V(dm³)   ·   cm³ ÷ 1000 = dm³   ·   mol/dm³ × Mᵣ = g/dm³",
      ],
      lessonLinks: [
        {
          section: "5.1",
          title: "Mole & Empirical Formula",
          takeaway: "1 mol = 6.02×10²³ = Mᵣ g; empirical = Mass/% → ÷Aᵣ → ÷smallest → whole ratio (×k for molecular).",
        },
        {
          section: "5.2",
          title: "Equations, Gases & Yield",
          takeaway: "3-step mole bridge; 1 mol gas = 24 dm³ at r.t.p.; limiting reactant controls yield; % yield & % purity.",
        },
        {
          section: "5.3",
          title: "Solution & Titrations",
          takeaway: "ALWAYS ÷1000 (cm³→dm³) first; n = c × V; ratio; c = n ÷ V; ×Mᵣ converts mol/dm³ → g/dm³.",
        },
      ],
    },
    summaryRows: [
      { text: "1 mole contains 6.02 × 10²³ particles (Avogadro's constant) and has mass equal to Aᵣ or Mᵣ in grams.", extended: true },
      { text: "n = mass (g) ÷ Mᵣ connects mass and moles; empirical formula follows Mass/% → ÷ Aᵣ → ÷ smallest → whole ratio (.5 → ×2).", extended: true },
      { text: "Molecular formula multiplies empirical subscripts by k = (given Mᵣ ÷ empirical formula mass).", extended: true },
      { text: "1 mole of ANY gas at room temperature and pressure (r.t.p.) occupies 24 dm³ (24 000 cm³).", extended: true },
      { text: "The limiting reactant runs out first and determines theoretical yield; % yield = (actual ÷ theoretical) × 100 and % purity = (pure ÷ impure) × 100.", extended: true },
      { text: "Concentration in g/dm³ = mass ÷ V(dm³); in mol/dm³, n = c × V(dm³) — ALWAYS divide cm³ by 1000 first, and multiply mol/dm³ × Mᵣ to get g/dm³!" },
    ],
  },
};
