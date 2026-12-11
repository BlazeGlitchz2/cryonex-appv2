export interface BookSectionNote {
  section: string;
  pages?: string;
  summary: string;
}

export interface MemorizeVerse {
  line: number;
  hemistich1: string;
  hemistich2: string;
  vocab: string;
}

export interface BookWalkthrough {
  bookTitle: string;
  chapterLabel: string;
  sections: BookSectionNote[];
  examinerNote?: string;
  memorizeVerses?: MemorizeVerse[];
}

export const BOOK_WALKTHROUGHS: Record<string, BookWalkthrough> = {
  /* ---------------- PHYSICS 0625 ---------------- */
  "phys-ch4-moments": {
    bookTitle: "Physics for Cambridge IGCSE (3rd Ed) — David Sang, Mike Follows & Sheila Tarpey",
    chapterLabel: "Ch. 4 Turning effects (p. 68–85)",
    sections: [
      {
        section: "4.1 The moment of a force",
        pages: "p. 68–72",
        summary:
          "A force can twist or turn an object about a pivot (fulcrum). The turning effect is the moment: $M = F \\times d$ (in $\\text{N m}$), where $d$ is the perpendicular distance from the pivot to the line of action of the force, directed clockwise or anticlockwise.",
      },
      {
        section: "4.2 Calculating moments",
        pages: "p. 73–79",
        summary:
          "By the Principle of Moments, when an object is in equilibrium, $\\sum M_{\\text{cw}} = \\sum M_{\\text{acw}}$ about any pivot AND resultant force $= 0$. A uniform beam's weight acts vertically downward at its exact geometric midpoint.",
      },
      {
        section: "4.3 Stability and centre of gravity",
        pages: "p. 80–85",
        summary:
          "Use the plumb-line suspension method from two or three points to locate the centre of gravity of an irregular lamina. Lowering the centre of gravity and widening the base increases stability; an object topples when the vertical line from its centre of gravity falls outside its base.",
      },
    ],
    examinerNote:
      "Never forget the beam's own weight when the pivot is off-centre, and always state 'perpendicular distance from the pivot' in definitions.",
  },

  "phys-ch5-matter": {
    bookTitle: "Physics for Cambridge IGCSE (3rd Ed) — David Sang, Mike Follows & Sheila Tarpey",
    chapterLabel: "Ch. 5 Forces and matter (excl. pressure · p. 86–92)",
    sections: [
      {
        section: "5.1 Forces acting on solids",
        pages: "p. 86–87",
        summary:
          "Tensile (stretching), compressive (squashing), and bending forces change a solid's size or shape. An elastically deformed solid returns to its original length when the load is removed; plastic deformation leaves a permanent change.",
      },
      {
        section: "5.2 Stretching springs",
        pages: "p. 88–89",
        summary:
          "Measure unstretched length $L_0$ and loaded length $L$ at eye level against a metre rule to find extension $x = L - L_0$, then plot load $F$ against extension $x$ (or $x$ against $F$).",
      },
      {
        section: "5.3 The limit of proportionality and the spring constant",
        pages: "p. 90–92",
        summary:
          "Up to the limit of proportionality, Hooke's Law applies: $F = kx$, giving a straight line through the origin on an $F$-$x$ graph whose gradient equals the spring constant $k = F/x$ (in $\\text{N/m}$ or $\\text{N/cm}$).",
      },
      {
        section: "Study List Scope Exclusion",
        summary:
          "Sections 5.4 Pressure ($p = F/A$) and 5.5 Calculating pressure ($p = \\rho g h$) are explicitly excluded from Semester 1 per official Study List AH-AC-FM-081.",
      },
    ],
    examinerNote:
      "Subtract $L_0$ before using $F = kx$ — plugging total stretched length $L$ instead of extension $x$ is the #1 Ch. 5 mark killer.",
  },

  "phys-ch6-energy": {
    bookTitle: "Physics for Cambridge IGCSE (3rd Ed) — David Sang, Mike Follows & Sheila Tarpey",
    chapterLabel: "Ch. 6 Energy stores and transfers (p. 103–122)",
    sections: [
      {
        section: "6.1 Energy stores",
        pages: "p. 103–107",
        summary:
          "The syllabus recognises kinetic, gravitational potential, chemical, elastic (strain), nuclear, electrostatic, and internal (thermal) energy stores within objects or systems.",
      },
      {
        section: "6.2 Energy transfers",
        pages: "p. 108–111",
        summary:
          "Energy shifts between stores via four pathways: mechanical working (force acting through distance), electrical working (electric current), heating (temperature difference), and radiation (light, infrared, or sound waves).",
      },
      {
        section: "6.3 Conservation of energy",
        pages: "p. 112–116",
        summary:
          "Total energy is conserved in every closed system. Sankey diagrams draw arrow widths proportional to energy amounts, showing useful output splitting from energy dissipated to the thermal store of surroundings.",
      },
      {
        section: "6.4 Energy calculations",
        pages: "p. 117–122",
        summary:
          "Apply $E_k = \\frac{1}{2}mv^2$, $\\Delta E_p = mg\\Delta h$, and $\\text{efficiency} = \\frac{\\text{useful energy output}}{\\text{total energy input}} \\times 100\\%$ (or using power ratios).",
      },
    ],
    examinerNote:
      "In $E_k = \\frac{1}{2}mv^2$, remember to square $v$ only — not $\\frac{1}{2}m$ — and keep $m$ in $\\text{kg}$ and $v$ in $\\text{m/s}$.",
  },

  "phys-ch7-resources": {
    bookTitle: "Physics for Cambridge IGCSE (3rd Ed) — David Sang, Mike Follows & Sheila Tarpey",
    chapterLabel: "Ch. 7 Energy resources (p. 123–140)",
    sections: [
      {
        section: "7.1 The energy we use",
        pages: "p. 123–134",
        summary:
          "Compare renewable resources (solar, wind, hydroelectric, wave, tidal, geothermal, biofuels) and non-renewables (coal, oil, natural gas, nuclear fission) across reliability, start-up time, $\\text{CO}_2$/waste impact, and turbine–generator electricity generation.",
      },
      {
        section: "7.2 Energy from the Sun",
        pages: "p. 135–140",
        summary:
          "Nuclear fusion of hydrogen into helium in the Sun supplies solar cells/panels and drives wind, hydro, wave, biofuels, and ancient fossil fuels. The ONLY three non-solar resources are nuclear, geothermal, and tidal.",
      },
    ],
    examinerNote:
      "Solar cells generate electricity directly (photovoltaic) without a turbine; fossil fuel, nuclear, hydro, wind, and geothermal stations all turn a turbine + generator.",
  },

  "phys-ch8-workpower": {
    bookTitle: "Physics for Cambridge IGCSE (3rd Ed) — David Sang, Mike Follows & Sheila Tarpey",
    chapterLabel: "Ch. 8 Work and power (p. 141–154)",
    sections: [
      {
        section: "8.1 Doing work",
        pages: "p. 141–143",
        summary:
          "Mechanical work is done only when a force moves an object in the direction of the force. Carrying a bag horizontally at constant height does zero mechanical work against its vertical weight.",
      },
      {
        section: "8.2 Calculating work done",
        pages: "p. 144–147",
        summary:
          "Work done equals energy transferred: $W = Fd = \\Delta E$ ($1\\text{ J} = 1\\text{ N m}$). Lifting mass $m$ vertically through height $h$ requires $W = mgh$.",
      },
      {
        section: "8.3 Power & 8.4 Calculating power",
        pages: "p. 148–154",
        summary:
          "Power is the rate of doing work or transferring energy: $P = \\frac{W}{t} = \\frac{\\Delta E}{t}$, measured in watts ($1\\text{ W} = 1\\text{ J/s}$). Always convert time from minutes to seconds first.",
      },
    ],
    examinerNote:
      "If mass in $\\text{kg}$ is given instead of force on a staircase question, multiply by $g = 9.8\\text{ N/kg}$ (or $10\\text{ N/kg}$ if stated) to get weight before $W = Fh$.",
  },

  /* ---------------- BIOLOGY 0610 ---------------- */
  "bio-ch4-molecules": {
    bookTitle: "Biology for Cambridge IGCSE (4th Ed) — Mary Jones & Geoff Jones",
    chapterLabel: "Ch. 4 Biological molecules (p. 68–77)",
    sections: [
      {
        section: "4.1 Carbohydrates, fats and proteins",
        pages: "p. 68–74",
        summary:
          "Carbohydrates and fats contain C, H, and O; proteins also contain N. Glucose monomers join into starch, glycogen, or cellulose; 3 fatty acids + 1 glycerol form fats/oils; amino acids form proteins. Food tests: Iodine (starch → blue-black), Benedict's heated (reducing sugar → brick-red), Biuret (protein → purple), Ethanol emulsion (lipids → cloudy white), DCPIP (vitamin C → decolourises).",
      },
      {
        section: "4.2 The structure of DNA",
        pages: "p. 75–77",
        summary:
          "DNA consists of two strands coiled into a double helix with cross-links formed by complementary base pairs: A always pairs with T, and C always pairs with G. The base sequence codes for the amino acid sequence in proteins.",
      },
    ],
    examinerNote:
      "State both the negative (blue/clear/brown) and positive colour change in food-test questions, and mention heating to $80\\,^{\\circ}\\text{C}$ for Benedict's test.",
  },

  "bio-ch5-enzymes": {
    bookTitle: "Biology for Cambridge IGCSE (4th Ed) — Mary Jones & Geoff Jones",
    chapterLabel: "Ch. 5 Enzymes (p. 78–92)",
    sections: [
      {
        section: "5.1 Biological catalysts",
        pages: "p. 78–82",
        summary:
          "Enzymes are proteins that function as biological catalysts, speeding up chemical reactions in cells without being chemically changed or used up. Substrate molecules fit into a specific complementary active site (lock-and-key model) to form an enzyme–substrate complex.",
      },
      {
        section: "5.2 Factors that affect enzymes",
        pages: "p. 83–92",
        summary:
          "Below the optimum temperature, molecules have low kinetic energy so effective collisions are infrequent. Above optimum temperature or at extreme pH (e.g. pepsin at pH 2 vs amylase at pH 7), bonds break, altering the active site shape so the substrate no longer fits — irreversible denaturation.",
      },
    ],
    examinerNote:
      "Never write 'enzymes die at high temperatures' — enzymes are protein molecules, not living organisms; say 'denatured because the active site permanently changes shape'.",
  },

  "bio-ch6-plant": {
    bookTitle: "Biology for Cambridge IGCSE (4th Ed) — Mary Jones & Geoff Jones",
    chapterLabel: "Ch. 6 Plant nutrition (p. 93–115)",
    sections: [
      {
        section: "6.1 Making carbohydrates using light energy",
        pages: "p. 93–98",
        summary:
          "Chlorophyll transfers light energy into chemical energy in glucose: $6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\to \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$. Glucose is used in respiration, stored as starch, transported as sucrose, built into cellulose cell walls, and combined with nitrate ions (amino acids) or magnesium ions (chlorophyll).",
      },
      {
        section: "6.2 Leaves",
        pages: "p. 99–104",
        summary:
          "Leaf adaptations include thin broad lamina, transparent upper cuticle/epidermis, chloroplast-rich palisade mesophyll, air spaces in spongy mesophyll for $\\text{CO}_2$ diffusion, stomata with guard cells, xylem for water, and phloem for sucrose.",
      },
      {
        section: "6.3 Factors affecting photosynthesis",
        pages: "p. 105–115",
        summary:
          "Investigations using pondweed bubbles and hydrogencarbonate indicator (purple = low $\\text{CO}_2$, red = normal, yellow = high $\\text{CO}_2$) show light intensity, $\\text{CO}_2$ concentration, and temperature act as limiting factors; when a rate graph flattens, another factor is limiting.",
      },
    ],
    examinerNote:
      "Remember the two mineral requirements explicitly tested: nitrate ions for making amino acids/proteins, and magnesium ions for making chlorophyll.",
  },

  "bio-ch7-human": {
    bookTitle: "Biology for Cambridge IGCSE (4th Ed) — Mary Jones & Geoff Jones",
    chapterLabel: "Ch. 7 Human nutrition (p. 127–142)",
    sections: [
      {
        section: "7.1 Diet",
        pages: "p. 127–131",
        summary:
          "A balanced diet supplies carbohydrates, lipids, proteins, vitamins C (deficiency → scurvy) & D (rickets), mineral ions calcium (bones/teeth) & iron (haemoglobin/anaemia), dietary fibre (peristalsis), and water in appropriate proportions.",
      },
      {
        section: "7.2 The human digestive system",
        pages: "p. 132–134",
        summary:
          "Follow the alimentary canal (mouth, oesophagus, stomach, duodenum, ileum, colon, rectum, anus) and associated glands (salivary glands, liver producing bile stored in gall bladder, pancreas secreting pancreatic juice).",
      },
      {
        section: "7.3 Digestion",
        pages: "p. 135–138",
        summary:
          "Physical digestion (teeth, stomach churning, bile salts emulsifying large fat drops into tiny droplets to increase surface area) pairs with chemical digestion: amylase (starch → maltose), maltase (maltose → glucose), pepsin/trypsin (proteins → amino acids), and lipase (lipids → fatty acids + glycerol). Stomach HCl kills pathogens and gives pH 2 for pepsin; bile neutralises chyme in the duodenum.",
      },
      {
        section: "7.4 Absorption and assimilation",
        pages: "p. 139–142",
        summary:
          "Small intestine villi and microvilli maximise surface area, with one-cell-thick epithelium, dense blood capillaries (absorbing glucose and amino acids to the hepatic portal vein), and lacteals (absorbing fatty acids and glycerol). Most water is absorbed in the small intestine and remainder in the colon.",
      },
    ],
    examinerNote:
      "Be crystal clear: bile is NOT an enzyme and does not chemically digest fats — it emulsifies fats physically and provides alkaline pH for pancreatic lipase.",
  },

  /* ---------------- CHEMISTRY 0620 ---------------- */
  "chem-ch3-bonding": {
    bookTitle: "Chemistry for Cambridge IGCSE (5th Ed) — Harwood, Millington & Lodge",
    chapterLabel: "Ch. 3 Chemical bonding (p. 49–71)",
    sections: [
      {
        section: "3.1 Elements, compounds & ionic bonding",
        pages: "p. 49–55",
        summary:
          "Metals lose outer electrons to non-metals forming positive cations and negative anions held by strong electrostatic forces in a regular giant ionic lattice. High m.p./b.p. (much energy needed to overcome strong attractions); conducts electricity only when molten or aqueous because ions are free to move.",
      },
      {
        section: "3.2 Simple covalent molecules",
        pages: "p. 56–62",
        summary:
          "Non-metals share pairs of outer electrons (single, double, or triple bonds as in $\\text{H}_2, \\text{Cl}_2, \\text{H}_2\\text{O}, \\text{CH}_4, \\text{NH}_3, \\text{CO}_2, \\text{N}_2$). Low m.p./b.p. because only weak intermolecular forces — NOT strong covalent bonds — are broken on melting/boiling.",
      },
      {
        section: "3.3 Giant covalent structures (macromolecules)",
        pages: "p. 63–66",
        summary:
          "Diamond (each C forms 4 tetrahedral bonds → very hard, non-conductor), graphite (each C forms 3 bonds in hexagonal layers with 1 delocalised electron per C → conducts electricity and layers slide as lubricant), and silicon(IV) oxide $\\text{SiO}_2$ (tetrahedral lattice, high m.p.).",
      },
      {
        section: "3.4 Metallic bonding",
        pages: "p. 67–71",
        summary:
          "A giant lattice of positive metal ions surrounded by a sea of delocalised electrons. Mobile electrons carry current/heat, and layers of cations slide over one another without breaking metallic attraction, explaining malleability and ductility.",
      },
    ],
    examinerNote:
      "State clearly: covalent simple molecules conduct nothing because they have NO free electrons or mobile ions; melting boils down to breaking weak intermolecular forces.",
  },

  "chem-ch4-formulae": {
    bookTitle: "Chemistry for Cambridge IGCSE (5th Ed) — Harwood, Millington & Lodge",
    chapterLabel: "Ch. 4 Chemical formulae and equations (p. 72–100)",
    sections: [
      {
        section: "4.1 Chemical names and formulae",
        pages: "p. 72–79",
        summary:
          "Deduce ionic formulae by balancing total positive and negative charges (cross-over valencies + brackets around polyatomic ions such as $\\text{OH}^-, \\text{NO}_3^-, \\text{CO}_3^{2-}, \\text{SO}_4^{2-}, \\text{NH}_4^+$) and use Roman numerals for variable oxidation states like $\\text{Fe}^{3+}$ in $\\text{Fe}_2\\text{O}_3$.",
      },
      {
        section: "4.2 Word, balanced symbol & ionic equations",
        pages: "p. 80–89",
        summary:
          "Balance symbol equations only by placing whole-number coefficients in front of formulae (never alter subscripts), add state symbols $(s), (l), (g), (aq)$, and cancel spectator ions to write net ionic equations.",
      },
      {
        section: "4.3 Relative masses & empirical formula",
        pages: "p. 90–100",
        summary:
          "Calculate $M_r$ by summing $A_r$ values, percentage by mass of an element, and empirical formula by dividing mass or percentage of each element by its $A_r$, then dividing all values by the smallest mole number.",
      },
    ],
    examinerNote:
      "Always write brackets when a compound needs more than one polyatomic ion: $\\text{Ca(OH)}_2$, never $\\text{CaOH}_2$.",
  },

  "chem-ch5-calc": {
    bookTitle: "Chemistry for Cambridge IGCSE (5th Ed) — Harwood, Millington & Lodge",
    chapterLabel: "Ch. 5 Chemical calculations (p. 101–123)",
    sections: [
      {
        section: "5.1 The mole & Avogadro's constant",
        pages: "p. 101–104",
        summary:
          "One mole contains $6.02 \\times 10^{23}$ particles (atoms, molecules, or ions). Convert mass to moles using $n = \\frac{m}{M_r}$ (or $A_r$ for elements).",
      },
      {
        section: "5.2 Reacting masses & limiting reactants",
        pages: "p. 105–111",
        summary:
          "Use balanced equation coefficients as mole ratios. To spot the limiting reactant, calculate moles of each reactant and divide by its equation coefficient — the smaller value is limiting.",
      },
      {
        section: "5.3 Molar gas volume",
        pages: "p. 112–114",
        summary:
          "At room temperature and pressure (r.t.p.), $1\\text{ mol}$ of any gas occupies $24\\text{ dm}^3$ ($24\\,000\\text{ cm}^3$), so $V = n \\times 24\\text{ dm}^3$.",
      },
      {
        section: "5.4 Solution concentration, titrations, % yield & % purity",
        pages: "p. 115–123",
        summary:
          "Apply $n = c \\times V$ with $V$ converted from $\\text{cm}^3$ to $\\text{dm}^3$ ($\\div 1000$). Also calculate $\\%\\text{ yield} = \\frac{\\text{actual}}{\\text{theoretical}} \\times 100$ and $\\%\\text{ purity} = \\frac{\\text{mass of pure substance}}{\\text{total sample mass}} \\times 100$.",
      },
    ],
    examinerNote:
      "Titration volumes are given in $\\text{cm}^3$ ($25.0\\text{ cm}^3$); divide by $1000$ before multiplying by concentration in $\\text{mol/dm}^3$.",
  },

  /* ---------------- COMBINED SCIENCE 0653 ---------------- */
  "comb-p2-work": {
    bookTitle: "Cambridge IGCSE Combined & Co-ordinated Sciences — Coursebook",
    chapterLabel: "P-2 Work, Energy and Power (L2.1–L2.5 · p. 556–580)",
    sections: [
      {
        section: "L2.1–L2.2 Work, Kinetic & Potential Energy",
        pages: "p. 556–564",
        summary:
          "Work done $W = Fd$ ($1\\text{ J} = 1\\text{ N m}$). Calculate kinetic energy $E_k = \\frac{1}{2}mv^2$ and change in gravitational potential energy $\\Delta E_p = mg\\Delta h$ using energy conservation.",
      },
      {
        section: "L2.3–L2.4 Energy Resources & Efficiency",
        pages: "p. 565–573",
        summary:
          "Trace Sankey diagrams and calculate $\\text{efficiency} = \\frac{\\text{useful output}}{\\text{total input}} \\times 100\\%$. Compare renewable vs fossil/nuclear resources and recognise non-solar origins (nuclear, geothermal, tidal).",
      },
      {
        section: "L2.5 Power",
        pages: "p. 574–580",
        summary:
          "Power is the rate of transferring energy or doing work: $P = \\frac{W}{t} = \\frac{\\Delta E}{t}$ in Watts ($\\text{J/s}$).",
      },
    ],
    examinerNote:
      "In P-2 multi-step questions, compute $W = mgh$ first and divide by time in seconds to get mechanical power in watts.",
  },

  "comb-b45-bio": {
    bookTitle: "Cambridge IGCSE Combined & Co-ordinated Sciences — Coursebook",
    chapterLabel: "B-4 Enzymes & B-5 Plant Nutrition (p. 54–78)",
    sections: [
      {
        section: "B-4 Enzymes (4.1–4.2)",
        pages: "p. 54–62",
        summary:
          "Enzymes are protein catalysts with a complementary active site that binds substrate molecules. Kinetic energy increases reaction rate up to optimum temperature; extreme heat or pH denatures the active site permanently.",
      },
      {
        section: "B-5 Plant Nutrition (5.1–5.3)",
        pages: "p. 63–78",
        summary:
          "State $6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\to \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$, leaf tissue roles (palisade mesophyll, spongy air spaces, stomata, xylem/phloem), the 4-step starch leaf test (boil water → hot ethanol → rinse → iodine), and light/$\text{CO}_2$/temperature limiting factors.",
      },
    ],
    examinerNote:
      "When describing the starch leaf test, mention turning off the Bunsen flame before heating ethanol because ethanol is flammable.",
  },

  "comb-c34-chem": {
    bookTitle: "Cambridge IGCSE Combined & Co-ordinated Sciences — Coursebook",
    chapterLabel: "C3 Stoichiometry (L1–3) & C4 Electrochemistry (L1–2 · p. 303–320)",
    sections: [
      {
        section: "C3 Stoichiometry (L1–L3)",
        summary:
          "Construct chemical formulae from ion charges/valencies, balance symbol equations with state symbols $(s), (l), (g), (aq)$, compute $M_r$, and relate reacting masses via balanced mole ratios.",
      },
      {
        section: "C4 Electrochemistry (L1–L2)",
        pages: "p. 303–320",
        summary:
          "Electrolysis decomposes molten or aqueous ionic compounds (electrolytes) using direct current and inert graphite/platinum electrodes. Follow PANIC (Positive Anode, Negative Is Cathode): cations gain electrons at the cathode ($\\text{Pb}^{2+} + 2e^- \\to \\text{Pb}$), anions lose electrons at the anode ($2\\text{Br}^- \\to \\text{Br}_2 + 2e^-$ brown fumes).",
      },
    ],
    examinerNote:
      "State that ions move in the electrolyte whereas electrons move only through the external circuit wires and electrodes.",
  },

  /* ---------------- ENGLISH 0500 ---------------- */
  "eng-reading": {
    bookTitle: "Cambridge IGCSE First Language English 0500 — Coursebook & Revision Pack",
    chapterLabel: "Paper 1 Reading Comprehension (Explicit & Implicit)",
    sections: [
      {
        section: "Q1(a)–(e) Explicit Retrieval & Own Words",
        summary:
          "Scan the specified paragraph range for exact facts. When the prompt says 'use your own words', paraphrase key verbs and nouns accurately rather than lifting phrases verbatim.",
      },
      {
        section: "Q2 Implicit Inference & Evidence",
        summary:
          "Read between the lines for unstated feelings, motives, or attitudes; anchor every inference to a concise 2–5 word embedded quotation from the exact passage section.",
      },
    ],
    examinerNote:
      "One distinct point per mark: if a comprehension sub-question carries 3 marks, verify you have 3 separate points from the text.",
  },

  "eng-vocab": {
    bookTitle: "Cambridge IGCSE First Language English 0500 — Coursebook & Worksheets",
    chapterLabel: "Vocabulary in Context (Meaning Substitution)",
    sections: [
      {
        section: "Context-Clue Method",
        summary:
          "Read the sentence before, the target sentence, and the sentence after. Substitute your definition back into the original slot to confirm the meaning and tone match seamlessly.",
      },
      {
        section: "Grammatical Part-of-Speech Matching",
        summary:
          "Match the exact word class and tense of the target word (noun → noun phrase, adverb → adverbial, past verb → past verb) and never reuse the root word inside your definition.",
      },
    ],
    examinerNote:
      "Give ONE sharp, precise synonym or short phrase rather than a vague three-option list like 'kind of happy / maybe proud'.",
  },

  "eng-figurative": {
    bookTitle: "Cambridge IGCSE First Language English 0500 — Coursebook (Q2d Writer's Effect)",
    chapterLabel: "Figurative Language & Literary Effect",
    sections: [
      {
        section: "Imagery Devices Toolkit",
        summary:
          "Spot metaphors, similes, personification, pathetic fallacy, alliteration, sibilance, and hyperbole without merely label-spotting.",
      },
      {
        section: "PQEE Analytical Structure",
        summary:
          "Write Point → short Quote (1–4 words) → Explain the literal meaning AND specific word connotations → evaluate Effect on the reader / atmosphere in the context of the passage.",
      },
    ],
    examinerNote:
      "Examiners cap generic 'this makes the reader want to read on' comments at 1/3; always unpack what the exact image makes you picture or feel.",
  },

  "eng-grammar": {
    bookTitle: "Al-Hussan G9 English 0500 — Grammar & Punctuation Worksheets",
    chapterLabel: "Colons, Semicolons & Dangling / Misplaced Modifiers",
    sections: [
      {
        section: "Colons (:) vs Semicolons (;)",
        summary:
          "Use a colon AFTER a complete independent clause to introduce a list, explanation, or dramatic detail. Use a semicolon to link two closely related complete sentences without 'and/but' (never splice two clauses with a comma).",
      },
      {
        section: "Dangling & Misplaced Modifiers",
        summary:
          "Place an introductory participial or prepositional phrase immediately before the noun it logically describes ('Walking into the lab, we smelled ozone' — NOT 'Walking into the lab, the beaker shattered').",
      },
    ],
    examinerNote:
      "Check both sides of a semicolon: if either half cannot stand alone as a sentence, replace the semicolon with a comma or rewrite.",
  },

  "eng-writing": {
    bookTitle: "Cambridge IGCSE First Language English 0500 — Directed / Functional Writing",
    chapterLabel: "Email Writing & Informal Letters",
    sections: [
      {
        section: "Format, Register & Audience",
        summary:
          "Emails include an informative Subject line, warm greeting ('Hi Omar,'), conversational yet accurate contractions, and clear sign-off; informal letters use a warm conversational tone tailored to a friend or relative.",
      },
      {
        section: "Three-Bullet Development & Paragraphing",
        summary:
          "Give balanced space to every bullet prompt in the task box using logical paragraphing, vivid specific details, and varied punctuation (including well-placed colons or semicolons).",
      },
    ],
    examinerNote:
      "Missing even one bullet prompt drops Content marks sharply — tick off each prompt bullet in your plan before drafting.",
  },

  /* ---------------- MATHEMATICS 0580 ---------------- */
  "math-ch3-angles": {
    bookTitle: "Cambridge IGCSE Mathematics Core and Extended — Karen Morrison & Nick Hamshaw",
    chapterLabel: "Ch. 3.1–3.4 & 3.6 Lines, Angles, Polygons & Constructions (Ex 3.1–3.7 · p. 77–97)",
    sections: [
      {
        section: "3.1 Lines and angles (Ex 3.1–3.2 · p. 77–81)",
        summary:
          "Apply $180^{\\circ}$ on a straight line, $360^{\\circ}$ around a point, vertically opposite equal angles, and parallel-line rules: Alternate (Z, equal), Corresponding (F, equal), and Co-interior/Allied (C, sum to $180^{\\circ}$).",
      },
      {
        section: "3.2–3.3 Triangles & Quadrilaterals (Ex 3.3–3.5)",
        summary:
          "Isosceles base angles are equal; exterior angle of a triangle equals the sum of the two opposite interior angles; quadrilateral angles sum to $360^{\\circ}$ with parallelogram opposite angles equal and diagonals bisecting.",
      },
      {
        section: "3.4 Polygons & 3.6 Constructions (Ex 3.6–3.7)",
        summary:
          "For an $n$-sided polygon: interior sum $= (n - 2)\\times 180^{\\circ}$ and exterior sum $= 360^{\\circ}$; for regular polygons, each exterior angle $= 360^{\\circ}/n$ and interior $+ \\text{exterior} = 180^{\\circ}$. Keep compass construction arcs clearly visible.",
      },
    ],
    examinerNote:
      "Finding $n$ via $360^{\\circ} \\div (180^{\\circ} - \\text{interior})$ is twice as fast and avoids algebra errors on regular polygon questions.",
  },

  "math-ch3-circles": {
    bookTitle: "Cambridge IGCSE Mathematics Core and Extended — Karen Morrison & Nick Hamshaw",
    chapterLabel: "Ch. 3.5 Circles, Arcs & Sectors (Ex 3.8–3.9 · p. 98–102)",
    sections: [
      {
        section: "3.5 Circle Parts, Circumference & Area (Ex 3.8)",
        pages: "p. 98–100",
        summary:
          "Identify radius, diameter, chord, tangent, arc, sector, and segment. Apply $C = \\pi d = 2\\pi r$ and $A = \\pi r^2$, checking whether diameter or radius was given.",
      },
      {
        section: "3.5 Arc Length, Sector Area & Perimeter (Ex 3.9)",
        pages: "p. 101–102",
        summary:
          "Use the sector fraction $\\frac{\\theta}{360}$: $\\text{Arc} = \\frac{\\theta}{360}\\times 2\\pi r$ and $\\text{Sector Area} = \\frac{\\theta}{360}\\times \\pi r^2$. Always calculate $\\text{Sector Perimeter} = \\text{Arc} + 2r$.",
      },
    ],
    examinerNote:
      "Leave intermediate values to at least 4–5 significant figures before rounding final answers to 3 s.f. (or leave exact in $\\pi$ if requested).",
  },

  "math-ch5-fractions": {
    bookTitle: "Cambridge IGCSE Mathematics Core and Extended — Karen Morrison & Nick Hamshaw",
    chapterLabel: "Ch. 5.1–5.3 Fractions & Percentages (Ex 5.1–5.11 · p. 152–170)",
    sections: [
      {
        section: "5.1–5.2 Equivalent & Operations on Fractions (Ex 5.1–5.5)",
        pages: "p. 152–160",
        summary:
          "Always turn mixed numbers into improper fractions first. Use a common denominator for $+$ and $-$, cancel cross-factors for $\\times$, and Keep–Change–Flip for $\\div$.",
      },
      {
        section: "5.3 Percentages, Compound Change & Reverse % (Ex 5.6–5.11)",
        pages: "p. 161–170",
        summary:
          "Express percentage change as a single decimal multiplier ($+15\\% \\to \\times 1.15$, $-20\\% \\to \\times 0.80$), use $P(1 + r/100)^n$ for compound interest, and solve reverse percentages by dividing: $\\text{Original} = \\text{Final} \\div \\text{multiplier}$.",
      },
    ],
    examinerNote:
      "In non-calculator Paper 1/2 fraction steps, show conversion to improper fractions and every intermediate step explicitly for [M1] marks.",
  },

  "math-ch5-stdform": {
    bookTitle: "Cambridge IGCSE Mathematics Core and Extended — Karen Morrison & Nick Hamshaw",
    chapterLabel: "Ch. 5.4 Standard Form (Ex 5.12–5.14 · p. 171–176)",
    sections: [
      {
        section: "5.4 Writing Numbers in Standard Form (Ex 5.12)",
        pages: "p. 171–173",
        summary:
          "Express every number as $A \\times 10^n$ with strict bounds $1 \\le A < 10$ and integer $n$ (positive $n$ for numbers $\\ge 10$, negative $n$ for decimals $< 1$).",
      },
      {
        section: "5.4 Calculating & Ordering in Standard Form (Ex 5.13–5.14)",
        pages: "p. 174–176",
        summary:
          "To multiply/divide, operate on $A$ parts and add/subtract powers of $10$, then re-normalise if $A \\ge 10$ or $A < 1$. To add/subtract, match both powers of $10$ first.",
      },
    ],
    examinerNote:
      "Never leave an answer like $32 \\times 10^4$ — adjust immediately to $3.2 \\times 10^5$ so you keep the final accuracy [A1] mark.",
  },

  /* ---------------- ICT 0417 ---------------- */
  "ict-ch4-networks": {
    bookTitle: "Cambridge IGCSE ICT (3rd Ed) — Graham Brown & David Watson",
    chapterLabel: "Ch. 4.2 Network issues and communication (p. 87–98)",
    sections: [
      {
        section: "Network Security & Backups",
        pages: "p. 87–90",
        summary:
          "Defend against hacking, phishing, and malware/viruses using firewalls (filtering incoming/outgoing packets), anti-malware software, encryption (scrambling data with keys), and regular encrypted off-site/cloud backups.",
      },
      {
        section: "Authentication Methods",
        pages: "p. 90–93",
        summary:
          "Compare user IDs + strong passwords, magnetic/smart cards, biometrics (fingerprint, retina, iris, face recognition), zero-login, and two-factor/multi-factor authentication (2FA: something you know + something you have/are).",
      },
      {
        section: "Intranet vs Internet, Cloud & Conferencing",
        pages: "p. 93–98",
        summary:
          "An intranet is a private internal network using web protocols; the internet is global and public. Evaluate cloud computing/storage pros (remote access, scalable) vs cons (connection dependency, data-protection risk), plus audio/video/web conferencing setups.",
      },
    ],
    examinerNote:
      "Always pair any network security discussion question with clear contrasts: password strength vs 2FA, and encryption protecting data in transit even if intercepted.",
  },

  "ict-ch5-micro": {
    bookTitle: "Cambridge IGCSE ICT (3rd Ed) — Graham Brown & David Watson",
    chapterLabel: "Ch. 5.1 Microprocessor-controlled devices in the home (p. 99–109)",
    sections: [
      {
        section: "Labour-Saving Appliances & Smart Controls",
        pages: "p. 99–104",
        summary:
          "White goods (washing machines, dishwashers, microwaves) and smart-home devices (thermostats, lighting, burglar alarms) use embedded sensors + microprocessors to automate cycles and allow remote smartphone scheduling.",
      },
      {
        section: "Positive & Negative Effects on Lifestyle",
        pages: "p. 105–109",
        summary:
          "Benefits: increased leisure time, energy/money savings via automated shutoff, remote monitoring security. Drawbacks: sedentary lifestyle/reduced fitness, loss of household skills (deskilling), privacy/hacking vulnerabilities, high purchase/repair cost, and e-waste.",
      },
    ],
    examinerNote:
      "Divide your 6-mark ICT evaluation answer into two balanced sides: 3 specific advantages and 3 specific disadvantages linked to the scenario.",
  },

  "ict-ch18-db": {
    bookTitle: "Cambridge IGCSE ICT (3rd Ed) — Graham Brown & David Watson",
    chapterLabel: "Ch. 18 Databases (p. 359–383)",
    sections: [
      {
        section: "Tables, Records, Fields & Data Types",
        pages: "p. 359–365",
        summary:
          "Each table stores entities (records = rows, fields = columns) using exact data types: Alphanumeric/Text (names, phone numbers with leading zeros), Numeric (integer/decimal), Currency, Date/Time, and Boolean/Logical (Yes/No).",
      },
      {
        section: "Primary Keys, Foreign Keys & Flat vs Relational",
        pages: "p. 366–371",
        summary:
          "A Primary Key (PK) uniquely identifies every record in a table; linking a PK into another table as a Foreign Key (FK) builds a relational database that eliminates duplicate data entry and update anomalies.",
      },
      {
        section: "Forms, Queries & Reports",
        pages: "p. 372–383",
        summary:
          "Build validated data-entry forms, filter records with queries (`>`, `<`, `>=`, `AND`, `OR`, `NOT`, wildcards `*`), and format reports with grouping, sorting, and calculated fields (`SUM`, `COUNT`, `AVG`).",
      },
    ],
    examinerNote:
      "Never store telephone numbers or ZIP/ID codes starting with `0` as Numeric — always set their data type to Alphanumeric/Text.",
  },

  /* ---------------- BUSINESS STUDIES ---------------- */
  "bus-ch4-objectives": {
    bookTitle: "Cambridge International AS and A Level Business — Peter Stimpson & Alastair Farquharson",
    chapterLabel: "Ch. 4 Business objectives (p. 47–58)",
    sections: [
      {
        section: "4.1–4.2 Why set objectives & SMART criteria",
        pages: "p. 47–51",
        summary:
          "Objectives give direction, motivate staff, and evaluate performance. Effective objectives are SMART: Specific, Measurable, Achievable, Realistic (Relevant), and Time-bound (e.g. 'Increase net profit by 8% within 12 months').",
      },
      {
        section: "4.3 Hierarchy of objectives",
        pages: "p. 51–53",
        summary:
          "Corporate Aims → Mission Statement → Corporate (Strategic) Objectives → Divisional/Departmental (Tactical) Objectives → Individual targets. Every tier translates broad purpose into measurable action.",
      },
      {
        section: "4.4–4.6 Factors, Conflicts & CSR / Triple Bottom Line",
        pages: "p. 54–58",
        summary:
          "Business size, ownership, market stage, and external shocks reshape objectives (survival during recession vs growth/profit). Resolve stakeholder conflicts and integrate CSR alongside the Triple Bottom Line: Profit, People, and Planet.",
      },
    ],
    examinerNote:
      "Quote numbers and timeframes from the case study whenever turning a vague aim like 'do better' into a SMART objective.",
  },

  "bus-ch5-hrm": {
    bookTitle: "Cambridge International AS and A Level Business — Peter Stimpson & Alastair Farquharson",
    chapterLabel: "Ch. 5 Human Resource Management (p. 61–80)",
    sections: [
      {
        section: "5.1 Purpose of HRM & Workforce Planning",
        pages: "p. 61–64",
        summary:
          "Forecast the right number of employees with the required skills at the right time, monitoring labour turnover and labour productivity.",
      },
      {
        section: "5.2 Recruitment & Selection",
        pages: "p. 65–72",
        summary:
          "Job Analysis produces two distinct documents: Job Description (tasks, responsibilities, hours, pay of the role) vs Person Specification (qualifications, skills, experience of the ideal candidate). Weigh internal vs external recruitment, shortlisting, and interviews.",
      },
      {
        section: "5.3 Training, Contracts, Dismissal & Redundancy",
        pages: "p. 73–80",
        summary:
          "Compare Induction, On-the-job, and Off-the-job training; employment contracts (full-time, part-time, temporary, zero-hours); and distinguish Dismissal (fault/misconduct) from Redundancy (role no longer exists, no fault of employee).",
      },
    ],
    examinerNote:
      "Never confuse Job Description (about the JOB) with Person Specification (about the PERSON applying) — examiners test this difference almost every paper.",
  },

  "bus-ch6-org": {
    bookTitle: "Cambridge International AS and A Level Business — Peter Stimpson & Alastair Farquharson",
    chapterLabel: "Ch. 6 Organisation and Management (p. 81–99)",
    sections: [
      {
        section: "6.1 Organisation Structures, Span & Chain of Command",
        pages: "p. 81–88",
        summary:
          "Tall structures have long chains of command and narrow spans of control; flat structures (or delayering) widen spans of control, speed up communication, and increase delegation — provided managers still retain overall accountability.",
      },
      {
        section: "6.2 Centralisation vs Decentralisation",
        pages: "p. 89–91",
        summary:
          "Centralisation keeps authority at head office for consistent branding and rapid crisis decisions; decentralisation empowers local branches to respond quickly to local customers and motivates managers.",
      },
      {
        section: "6.3 Management Functions & Leadership Styles",
        pages: "p. 92–99",
        summary:
          "Henri Fayol's 5 management functions (Planning, Organising, Commanding, Coordinating, Controlling) alongside 4 leadership styles: Autocratic (crisis/unskilled staff), Democratic (skilled teams/creativity), Paternalistic (welfare focus), and Laissez-faire (research/design specialists).",
      },
    ],
    examinerNote:
      "In evaluation questions, justify which leadership style fits THAT specific case business rather than claiming Democratic is always best.",
  },

  /* ---------------- FRENCH 0520 ---------------- */
  "fr-verbs-partitifs": {
    bookTitle: "Cambridge IGCSE French 0520 — Unité 1 & Unité 2 Grammar",
    chapterLabel: "Verbes manger, boire, prendre & Articles partitifs",
    sections: [
      {
        section: "Present Tense Stems (-ger, irregular boire/prendre)",
        summary:
          "Watch spelling in `manger` → `nous mangeons`; stem shifts in `boire` (`je bois, nous buvons, ils boivent`) and `prendre` (`je prends, nous prenons, ils prennent`).",
      },
      {
        section: "Partitive vs Negative vs Preference Verbs",
        summary:
          "Affirmative uses `du` (m.s), `de la` (f.s), `de l'` (vowel/h), `des` (pl.). After `ne...pas`, ALL four collapse to `de / d'`. With preference verbs (`aimer, adorer, préférer, détester`), ALWAYS keep definite articles `le / la / l' / les`.",
      },
    ],
    examinerNote:
      "Never write `J'aime du fromage` — preference verbs take `le/la/les` even in the negative (`Je n'aime pas le fromage`).",
  },

  "fr-aliments-corps": {
    bookTitle: "Cambridge IGCSE French 0520 — Unité 1 & Unité 2 Vocabulary",
    chapterLabel: "Les aliments, les repas & avoir mal à + parties du corps",
    sections: [
      {
        section: "Les quatre repas & aliments clés",
        summary:
          "Master daily meals (`le petit-déjeuner, le déjeuner, le goûter, le dîner`) with gender-matched foods (`le pain, le beurre, la confiture, l'eau minérale, les légumes`).",
      },
      {
        section: "Exprimer la douleur: avoir mal à",
        summary:
          "Combine conjugated `avoir mal` + `à` + definite article contraction: `au` (m.s: `au dos`), `à la` (f.s: `à la gorge`), `à l'` (vowel: `à l'estomac`), `aux` (pl: `aux yeux / aux dents`).",
      },
    ],
    examinerNote:
      "Remember `les dents` is feminine plural and `les yeux` is plural — both take `aux` (`J'ai mal aux dents`).",
  },

  "fr-demonstratifs": {
    bookTitle: "Cambridge IGCSE French 0520 — Unité 2 Grammar",
    chapterLabel: "Adjectifs démonstratifs (ce, cet, cette, ces)",
    sections: [
      {
        section: "Four-Form Agreement Matrix",
        summary:
          "Choose solely by gender and number of the following noun: `ce` (m.s consonant: `ce fruit`), `cet` (m.s vowel/silent h: `cet ananas, cet hôpital`), `cette` (ALL f.s nouns including vowels: `cette orange`), `ces` (ALL plurals).",
      },
      {
        section: "Book Tip: Contrasting with -ci and -là",
        summary:
          "Attach `-ci` (closer / this) and `-là` (farther / that) with a hyphen after the noun to contrast two items: `Je préfère ce sandwich-ci à ce gâteau-là.`",
      },
    ],
    examinerNote:
      "Never use `cet` before a feminine word starting with a vowel — `cette` is strictly required for every feminine singular noun.",
  },

  "fr-writing-repas": {
    bookTitle: "Cambridge IGCSE French 0520 — Unité 1–2 Guided Production",
    chapterLabel: "Production écrite : Vos repas et votre forme (4 questions)",
    sections: [
      {
        section: "Questions 1–2: Repas principaux & Boissons",
        summary:
          "Answer using time markers (`Le matin...`, `À midi...`, `Le soir...`), accurate partitive articles (`du poulet, de l'eau`), and opinions (`car c'est délicieux / sain`).",
      },
      {
        section: "Questions 3–4: Grignotage & En pleine forme",
        summary:
          "Include at least one clean negative (`Je ne mange pas de bonbons entre les repas`) and give reasons for staying fit (`Je fais du sport trois fois par semaine et je dors huit heures`).",
      },
    ],
    examinerNote:
      "Tick off all 4 Study List bullet prompts explicitly and verify past/present tense consistency before counting words.",
  },

  /* ---------------- URDU 0539 ---------------- */
  "urdu-tafheem": {
    bookTitle: "Cambridge IGCSE Urdu as a Second Language 0539",
    chapterLabel: "ان دیکھی عبارت — تفہیم (Unseen Reading Comprehension)",
    sections: [
      {
        section: "1. عبارت کا سرسری اور باریک مطالعہ",
        summary:
          "پہلے تمام سوالات پڑھیں، پھر عبارت میں کلیدی الفاظ (نام، اسباب، نتائج، اعداد و شمار) نشان زد کریں۔ ہر جواب صرف دی گئی عبارت کے حقائق پر مبنی ہونا چاہیے۔",
      },
      {
        section: "2. مختصر اور اپنے الفاظ میں جواب نویسی",
        summary:
          "سوال کے نمبروں کے مطابق الگ نکات لکھیں (مثلاً 3 نمبر = 3 واضح نکات) اور پورے پیراگراف جوں کے توں نقل کرنے سے گریز کریں۔",
      },
    ],
    examinerNote:
      "کبھی بھی متن سے باہر کی ذاتی معلومات شامل نہ کریں؛ تفہیم کے نمبر صرف تحریر میں موجود دلائل پر ملتے ہیں۔",
  },

  "urdu-mazmoon": {
    bookTitle: "Cambridge IGCSE Urdu as a Second Language 0539",
    chapterLabel: "مضمون نویسی (Unseen Essay Writing)",
    sections: [
      {
        section: "1. چار پیراگراف کا مضبوط ڈھانچہ",
        summary:
          "تعارف (موضوع کی اہمیت)، 2 تا 3 درمیانی پیراگراف (ہر ایک میں دلیل + عملی مثال)، اور متوازن اختتام۔ ہر اہم نکتے کے لیے نیا پیراگراف شروع کریں۔",
      },
      {
        section: "2. ربط کے الفاظ اور گرامر کی صحت",
        summary:
          "عمدہ ربط کے الفاظ (`چنانچہ، مزید برآں، اس کے برعکس، آخر کار`) استعمال کریں اور آخر میں 'نے'، 'کا/کی/کے' اور تذکیر و تانیث کی تصحیح کریں۔",
      },
    ],
    examinerNote:
      "مضمون شروع کرنے سے پہلے 2 منٹ میں 3–4 نکات کا خاکہ بنا لینا تکرار سے بچاتا ہے اور پیراگرافنگ بہتر بناتا ہے۔",
  },

  /* ---------------- ARABIC (لغتي الجميلة / الخالدة) ---------------- */
  "ar-reading-salman": {
    bookTitle: "لغتي الجميلة / الخالدة — الصف الثالث المتوسط (طبعة 2026)",
    chapterLabel: "الوحدة الثانية: أعلام معاصرون · الملك سلمان (ص 122–132) + دين الكريم",
    sections: [
      {
        section: "أ) الفهم القرائي: الملك سلمان بن عبد العزيز ملك الحزم والعزم",
        pages: "ص 122–132",
        summary:
          "يركّز نص الكتاب على مكانة خادم الحرمين الإقليمية والدولية، والجمع بين الحزم في حماية الأمن والعدل والعزم في البناء والتنمية، ومسيرته في إمارة الرياض، ومركز الملك سلمان للإغاثة والأعمال الإنسانية، وعنايته بالتاريخ والعلماء. أهم المفردات: الحزم (الجد والقرار الحاسم)، العزم (الإرادة الثابتة)، أعلام (شخصيات بارزة)، الدبلوماسية (إدارة العلاقات الدولية بحكمة)، الإغاثة (عون المنكوبين).",
      },
      {
        section: "ب) نص خارجي للفهم والاستيعاب (Unseen Passage)",
        summary:
          "تحديد الفكرة الرئيسة والفرعية، استنباط مرادف الكلمة وضدها من السياق المباشر، واستخراج التعليل أو النتيجة من النص بدقة دون افتراضات خارجية.",
      },
      {
        section: "ج) النص الشعري: دين الكريم (المقنع الكندي)",
        summary:
          "المطلوب في قائمة AH-AC-FM-081 حفظ أول خمسة أبيات ضبطاً وكتابةً، مع المفردات وأسئلة الدرس كاملة. يفخر الشاعر أنه لا يستدين لترفٍ بل لسدّ حقوق قومه وإكرام الضيف، ولا يبدّل الفقرُ أو الغنى أخلاقه.",
      },
    ],
    memorizeVerses: [
      {
        line: 1,
        hemistich1: "يُعَاتِبُني فِي الدَّيْنِ قَوْمِي وَإِنَّمَا",
        hemistich2: "دُيُونِيَ فِي أَشْيَاءَ تُكْسِبُهُمْ حَمْدَا",
        vocab: "يُعاتبني: يلومني برفق | تُكسبهم حمداً: تجلب لهم الثناء والذكر الحسن",
      },
      {
        line: 2,
        hemistich1: "أَلَمْ يَرَ قَوْمِي كَيْفَ أُوسِرُ مَرَّةً",
        hemistich2: "وَأُعْسِرُ حَتَّى تَبْلُغَ الْعُسْرَةُ الْجَهْدَا",
        vocab: "أُوسِر: أستغني وتتسع حالي | أُعْسِر: أفتقر وتضيق حالي | الجَهد: المشقة الشديدة",
      },
      {
        line: 3,
        hemistich1: "أَسُدُّ بِهِ مَا قَدْ أَخَلُّوا وَضَيَّعُوا",
        hemistich2: "ثُغُورَ حُقُوقٍ مَا أَطَاقُوا لَهَا سَدَّا",
        vocab: "أَخَلُّوا: قصّروا وتركوا | ثغور حقوق: مواضع الخلل في الواجبات | ما أطاقوا: لم يستطيعوا",
      },
      {
        line: 4,
        hemistich1: "فَمَا زَادَنِي الْإِقْتَارُ مِنْهُمْ تَقَرُّبًا",
        hemistich2: "وَلَا زَادَنِي فَضْلُ الْغِنَى مِنْهُمْ بُعْدَا",
        vocab: "الإقتار: ضيق العيش والفقر | فضل الغنى: سعة المال وزيادته",
      },
      {
        line: 5,
        hemistich1: "وَفِي جَفْنَةٍ مَا يُغْلَقُ الْبَابُ دُونَهَا",
        hemistich2: "مُكَلَّلَةً لَحْمًا مُدَفَّقَةً ثَرْدَا",
        vocab: "جَفْنة: قصعة كبيرة للطعام | مُكلَّلة: مملوءة ومزينة | مُدفَّقة ثرداً: غنية بالثريد رمز الكرم",
      },
    ],
    examinerNote:
      "تدرّب على كتابة الأبيات الخمسة من «دين الكريم» غيباً مع ضبط الهمزات (إنّما، أُوسر، أُعسر، الإقتار) وتاء التأنيث والهاء.",
  },

  "ar-hal-tamyeez": {
    bookTitle: "لغتي الجميلة / الخالدة — الصف الثالث المتوسط (طبعة 2026)",
    chapterLabel: "الوظيفة النحوية: الحال (ص 72–78) والتمييز (ص 170–175)",
    sections: [
      {
        section: "الحال وأنواعها وشروطها",
        pages: "ص 72–78",
        summary:
          "اسم نكرة منصوب يبيّن هيئة صاحبه المعرفة عند وقوع الفعل، ويجيب عن سؤال «كيف؟». يأتي مفردةً (دخل الفائزون مسرورين) أو جملة اسمية/فعلية (بشرط رابط كالواو والضمير) أو شبه جملة.",
      },
      {
        section: "التمييز الملفوظ والملحوظ",
        pages: "ص 170–175",
        summary:
          "اسم نكرة منصوب يزيل إبهام مفردٍ قبله (ملفوظ: عدد 11–99، وزن، كيل، مساحة مثل: اشتريت عشرين كتاباً) أو إبهام نسبةٍ في الجملة (ملحوظ: غالباً بعد ازداد، طاب، نعم، وأفعل التفضيل مثل: أنا أكثرُ منك علماً).",
      },
    ],
    examinerNote:
      "علامة نصب جمع المؤنث السالم هي الكسرة نيابة عن الفتحة (`عادت الطالباتُ مسروراتٍ`).",
  },

  "ar-shart-tafdeel": {
    bookTitle: "لغتي الجميلة / الخالدة — الصف الثالث المتوسط (طبعة 2026)",
    chapterLabel: "الأسلوب اللغوي: الشرط (ص 96–101) والتفضيل (ص 165–169)",
    sections: [
      {
        section: "أسلوب الشرط وأركانه الثلاثة",
        pages: "ص 96–101",
        summary:
          "يتكون من: أداة الشرط + فعل الشرط + جواب الشرط. الأدوات الجازمة لفعلين (إنْ، مَنْ، ما، متى، أينما) تجزم الفعل بالسكون أو حذف حرف العلة أو حذف النون؛ والأدوات غير الجازمة (إذا، لو، لولا) تفيد الربط دون جزم.",
      },
      {
        section: "أسلوب التفضيل وصياغته",
        pages: "ص 165–169",
        summary:
          "يتكون من: المفضَّل + اسم التفضيل (على وزن أفعل للمذكر وفعلى للمؤنث مثل أكبر/كبرى) + المفضَّل عليه. إذا فقد الفعل شرطاً (كالدلالة على لون أو كان غير ثلاثي) نأتي بمصدره منصوباً بعد «أشد / أكثر» مثل: أشدُّ ازدحاماً.",
      },
    ],
    examinerNote:
      "انتبه في أسلوب الشرط الجازم لعدم ترك حرف العلة في الفعل المعتل (`مَنْ يسعَ ينلْ` لا `يسعى`).",
  },

  "ar-alif-layyinah": {
    bookTitle: "لغتي الجميلة / الخالدة — الصف الثالث المتوسط (طبعة 2026)",
    chapterLabel: "الرسم الإملائي: الألف اللينة في الأفعال غير الثلاثية (ص 153–158)",
    sections: [
      {
        section: "القاعدة العامة: الألف المقصورة (ى)",
        pages: "ص 153–156",
        summary:
          "تُكتب الألف اللينة في نهاية كل فعل غير ثلاثي (رباعي أو خماسي أو سداسي) على صورة ياء غير منقوطة (ى) مهما كان أصلها، مثل: اهتدى، استدعى، ارتضى، صلى، أعطى.",
      },
      {
        section: "الاستثناء الوحيد: الألف القائمة (ا) قبلها ياء",
        pages: "ص 157–158",
        summary:
          "إذا سُبقت الألف اللينة في الفعل غير الثلاثي بحرف ياء فإنها تُكتب قائمة (ا) كراهة اجتماع ياءين: أحيا، استحيا، يتزيا. ويُستثنى الاسم العلم (يحيى) للتمييز عن الفعل (يحيا).",
      },
    ],
    examinerNote:
      "لا تبحث عن أصل الألف (واو أو ياء) في الفعل غير الثلاثي؛ انظر فقط: هل سبقتها ياء؟ نعم → قائمة (ا)، لا → مقصورة (ى).",
  },

  "ar-tabeer": {
    bookTitle: "لغتي الجميلة / الخالدة — الصف الثالث المتوسط (طبعة 2026)",
    chapterLabel: "التعبير الكتابي (من 150 إلى 200 كلمة)",
    sections: [
      {
        section: "تخطيط الموضوع وعناصره",
        summary:
          "عنوان مناسب، مقدمة مشوّقة تمهد للموضوع، عرض في فقرات مترابطة (كل فقرة لفكرة مدعومة بآية أو حديث أو مثال واقعي)، ثم خاتمة تلخص النتيجة والتوصية.",
      },
      {
        section: "جودة اللغة والترقيم والعدّ",
        summary:
          "التزم بحد الكلمات (150–200 كلمة، نحو 14–18 سطراً)، ووظّف علامات الترقيم (، . : ؟ « ») مع توظيف أساليب الدرس كالشرط والتفضيل والحال والتمييز والهمزات السليمة.",
      },
    ],
    examinerNote:
      "تجنّب الحشو والتكرار لتصل لـ 150 كلمة؛ أضف شاهداً أو تشبيهاً ومثالاً عملياً في كل فقرة من صلب الموضوع.",
  },

  /* ---------------- ASL (العربية لغير الناطقين بها) ---------------- */
  "asl-lesson9": {
    bookTitle: "العربية لغير الناطقين بها — الصف التاسع (الكتاب المدرسي)",
    chapterLabel: "الدرس التاسع: عادات صحية مفيدة (ص 70–77)",
    sections: [
      {
        section: "مفردات العادات الصحية والحوار",
        pages: "ص 70–73",
        summary:
          "أهم مفردات الدرس: الغذاء المتوازن، ممارسة الرياضة، النوم المبكر، النظافة الشخصية، تجنّب الوجبات السريعة، وشرب الماء الكافي.",
      },
      {
        section: "التراكيب اللغوية وتقديم النصيحة",
        pages: "ص 74–77",
        summary:
          "التعبير عن النصيحة باستخدام (ينبغي أن + المضارع المنصوب / يجب عليك أن...) مع الفهم السياقي لأسئلة الدرس.",
      },
    ],
    examinerNote:
      "تذكّر أن تُجيب عن أسئلة الدرس بجمل عربية تامة تبدأ بضمير المخاطب أو فعل النصيحة المناسب.",
  },

  "asl-lesson10": {
    bookTitle: "العربية لغير الناطقين بها — الصف التاسع (الكتاب المدرسي)",
    chapterLabel: "الدرس العاشر: أميرة البحار السبعة (ص 78–85)",
    sections: [
      {
        section: "عناصر القصة: الشخصيات والأحداث",
        pages: "ص 78–81",
        summary:
          "تحديد الشخصيات الرئيسة، والزمان والمكان البحري، وتدرج الأحداث من البداية الهادئة إلى ذروة المغامرة والعقدة.",
      },
      {
        section: "الحل، العبرة ومفردات الدرس",
        pages: "ص 82–85",
        summary:
          "تفسير مفردات القصة من السياق، واستخلاص القيم والعبر التربوية (الشجاعة، التعاون، احترام البحر وحماية البيئة البحرية) للإجابة عن أسئلة الكتاب.",
      },
    ],
    examinerNote:
      "في أسئلة استنتاج العبرة، اذكر القيمة المستفادة واربطها بموقف محدد من أحداث القصة.",
  },
};

export function getBookWalkthrough(objectiveId: string): BookWalkthrough | null {
  return BOOK_WALKTHROUGHS[objectiveId] ?? null;
}
