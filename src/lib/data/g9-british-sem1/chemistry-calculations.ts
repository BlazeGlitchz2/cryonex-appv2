import type { ChemistryStep } from "./chemistry-guided-types";

export const calculationSteps: ChemistryStep[] = [
  {
    id: "calc-count",
    title: "Count molecules with a balance",
    goal: "Go from a mass you can weigh to a number of particles.",
    pages: "pp. 101–104",
    diagram: "calc-mass",
    explanation: [
      { heading: "A mole is a count", body: "A dozen means 12 items. One mole (mol) means about 6.02 × 10²³ items. Name the item: a CO₂ molecule contains three atoms, so counting molecules is not the same as counting atoms." },
      { heading: "What does one mole weigh?", body: "For CO₂, add 12 + 2 × 16 = 44. Its relative molecular mass (Mᵣ) is 44, with no unit. Its molar mass (M) is 44 g/mol: a sample weighing 44 g contains one mole. To find moles, divide the sample mass in grams by the molar mass." },
    ],
    worked: {
      prompt: "How many CO₂ molecules are in a 22 g sample?",
      steps: [
        "One mole of CO₂ has a mass of 44 g. Check the size first: 22 g is half of that.",
        "Amount = 22 g ÷ (44 g/mol) = 0.50 mol.",
        "Molecules = 0.50 × 6.02 × 10²³ = 3.01 × 10²³ before rounding.",
      ],
      answer: "About 3.0 × 10²³ CO₂ molecules (2 significant figures).",
    },
    check: {
      prompt: "In the same 0.50 mol of CO₂ molecules, how many moles of oxygen atoms are there?",
      choices: ["0.50 mol", "1.0 mol", "1.5 mol"],
      correct: 1,
      feedback: [
        "That counts whole CO₂ molecules. Look at the small ₂ on O.",
        "Each molecule carries two O atoms, so 0.50 × 2 = 1.0 mol of O atoms.",
        "Three counts all the atoms in each molecule. Only two are oxygen.",
      ],
    },
    takeaway: "Grams ÷ grams per mole = moles. Moles × Avogadro’s constant = number of specified particles.",
  },
  {
    id: "calc-formula",
    title: "Turn masses into a chemical formula",
    goal: "Find an atom ratio without mistaking a mass ratio for it.",
    pages: "pp. 104–106",
    diagram: "calc-composition",
    explanation: [
      { heading: "Why not divide the masses directly?", body: "A magnesium atom is heavier than an oxygen atom. Equal numbers of atoms need not weigh the same. Divide each element’s mass by its own molar mass before comparing. For percentages, imagine a 100 g sample: 60% means 60 g." },
      { heading: "Two different formulae", body: "Divide all mole amounts by the smallest. The simplest whole-number ratio is the empirical formula. If a ratio contains 1.5, double every part rather than rounding. For a molecular substance, divide its Mᵣ by the empirical formula mass and multiply every subscript by that factor." },
      { heading: "A crystal can contain water", body: "In MgSO₄·xH₂O, x counts water molecules per formula unit of salt. Suppose 2.46 g of crystals leaves 1.20 g of dry MgSO₄ (120 g/mol): the lost water is 1.26 g. Salt: 1.20 ÷ 120 = 0.0100 mol. Water: 1.26 ÷ 18 = 0.0700 mol. Seven waters per salt gives MgSO₄·7H₂O." },
    ],
    worked: {
      prompt: "4.00 g of pure magnesium oxide contains 2.40 g magnesium and 1.60 g oxygen. Find its empirical formula. Use Mg = 24, O = 16.",
      steps: [
        "The 4.00 g sample is 60% Mg by mass: (2.40 ÷ 4.00) × 100. That does not mean 60% of its atoms are Mg.",
        "Mg atoms: 2.40 ÷ 24 = 0.100 mol. O atoms: 1.60 ÷ 16 = 0.100 mol. Use 16 for oxygen atoms in the compound, not 32 for O₂ gas.",
        "Mg : O = 0.100 : 0.100. Divide both by 0.100 → 1 : 1.",
      ],
      answer: "MgO. This ionic solid has one Mg ion per O ion, not separate MgO molecules.",
    },
    check: {
      prompt: "A different substance consists of molecules. Its empirical formula is CH₂ and its Mᵣ is 42. What is its molecular formula? (C = 12, H = 1.)",
      choices: ["CH₂", "CH₆", "C₃H₆"],
      correct: 2,
      feedback: [
        "CH₂ gives a relative mass of 14, not 42. Find how many sets of CH₂ fit into 42.",
        "Hydrogen was tripled, but the carbon must be tripled too; the ratio stays 1 : 2.",
        "CH₂ has relative mass 14. 42 ÷ 14 = 3, so C₃H₆ contains three sets of CH₂.",
      ],
    },
    takeaway: "Masses → moles of each element → simplest whole-number ratio. A molecular formula also needs Mᵣ.",
  },
  {
    id: "calc-react",
    title: "Which reactant runs out first?",
    goal: "Use a balanced equation to predict the maximum mass of product.",
    pages: "pp. 107–110",
    diagram: "calc-ratio",
    explanation: [
      { heading: "Read the big numbers", body: "In 2Mg + O₂ → 2MgO, two moles of magnesium react with one mole of oxygen molecules. That is not 2 g plus 1 g: two moles of Mg weigh 48 g and one mole of O₂ weighs 32 g." },
      { heading: "Stop when one ingredient runs out", body: "Convert both starting masses to moles. Use the equation to work out how much of the second reactant the first one needs. If enough is available, the first can all react; any extra second reactant stays behind." },
    ],
    worked: {
      prompt: "6.00 g Mg reacts with 4.80 g O₂. Which is limiting, and how much MgO can form? Use Mg = 24, O = 16.",
      steps: [
        "Mg: 6.00 ÷ 24 = 0.250 mol. O₂: 4.80 ÷ 32 = 0.150 mol.",
        "0.250 mol Mg needs half as many moles of O₂: 0.125 mol. There is 0.150 mol O₂, so oxygen is in excess and Mg runs out first.",
        "The ratio Mg : MgO is 2 : 2. Therefore 0.250 mol Mg makes 0.250 mol MgO. Its molar mass is 24 + 16 = 40 g/mol.",
      ],
      answer: "Mg limits the reaction. The maximum MgO mass is 0.250 × 40 = 10.0 g.",
    },
    check: {
      prompt: "A fresh mixture contains 0.30 mol Mg and 0.10 mol O₂. What happens if the reaction goes to completion?",
      choices: ["0.20 mol MgO forms; Mg is left over.", "0.30 mol MgO forms; O₂ is left over.", "0.10 mol MgO forms; Mg is left over."],
      correct: 0,
      feedback: [
        "0.10 mol O₂ uses 0.20 mol Mg and makes 0.20 mol MgO. That leaves 0.10 mol Mg.",
        "To use all 0.30 mol Mg you would need 0.15 mol O₂; there is only 0.10 mol.",
        "O₂ does limit the reaction, but one mole of O₂ makes two moles of MgO, not one.",
      ],
    },
    takeaway: "Mass → moles → equation ratio → product moles → product mass. The smaller mass need not run out first.",
  },
  {
    id: "calc-percent",
    title: "Eighty percent of what?",
    goal: "Choose the right 100% reference for yield, purity and composition.",
    pages: "pp. 111–113",
    diagram: "calc-yield",
    explanation: [
      { heading: "Yield asks how much you got", body: "The theoretical yield is the most pure product the limiting reactant could make. The actual yield is the pure product obtained. Divide actual by theoretical and multiply by 100. Losing product during collection can lower the yield." },
      { heading: "Purity and composition ask different questions", body: "For purity, divide the mass of the pure substance by the mass of the whole sample, impurities included. For composition, divide the mass of one element in a pure compound by the mass of that compound. Multiply by 100 in both cases. From a formula, count every atom: the oxygen in CO₂ accounts for (2 × 16) ÷ 44 × 100 ≈ 73% of its mass." },
    ],
    worked: {
      prompt: "The equation predicts 10.0 g MgO. A student collects 8.00 g of dry, pure MgO. What is the percentage yield?",
      steps: [
        "Mark the 100% reference: 10.0 g is the maximum possible product.",
        "Compare the mass of actual product with that maximum: 8.00 ÷ 10.0 = 0.800.",
        "0.800 × 100 = 80.0. The missing 2.00 g is the shortfall, not the amount collected.",
      ],
      answer: "80.0% yield. This is not a purity result: the collected product was already specified as pure.",
    },
    check: {
      prompt: "A 12.0 g sample contains 9.0 g of the wanted solid and 3.0 g of impurities. The theoretical yield of the wanted solid was 15.0 g. Which pair is right?",
      choices: ["Purity 60%; yield 75%.", "Purity 75%; yield 60%.", "Purity 75%; yield 80%."],
      correct: 1,
      feedback: [
        "The denominators are swapped. For purity use the whole sample, 12.0 g; for yield use the predicted product, 15.0 g.",
        "Purity = 9.0 ÷ 12.0 × 100 = 75%. Yield = 9.0 ÷ 15.0 × 100 = 60%.",
        "12.0 ÷ 15.0 would count the impurities as product. Only 9.0 g is the wanted solid.",
      ],
    },
    takeaway: "Write the denominator in words before calculating: whole sample, whole pure compound, or theoretical product?",
  },
  {
    id: "calc-gas",
    title: "Measure moles of gas by volume",
    goal: "Use the gas volume rule only under its stated conditions.",
    pages: "pp. 113–115",
    diagram: "calc-volume",
    explanation: [
      { heading: "One mole, about 24 dm³", body: "At room temperature and pressure (RTP), use 24 dm³ per mole of gas, or 24 000 cm³/mol. Volume = moles × molar gas volume. At another temperature or pressure use the value given; do not apply 24 dm³/mol to a liquid or solution." },
      { heading: "When volumes follow the equation", body: "At the same temperature and pressure, equal volumes of gases contain equal numbers of particles (atoms in helium, molecules in CO₂). So gas volumes follow a balanced equation’s mole ratio: in N₂ + 3H₂ → 2NH₃, 1 dm³ of N₂ uses 3 dm³ of H₂ if both are measured under the same conditions." },
    ],
    worked: {
      prompt: "A moving piston initially holds 3.0 dm³ of CO₂ at RTP. More CO₂ is added until there is 0.50 mol in total, still at RTP. Find the final volume and its increase.",
      steps: [
        "At RTP 1 mol of gas takes up about 24 dm³. Half a mole should fill half that space.",
        "V = 0.50 mol × 24 dm³/mol = 12 dm³.",
        "The final volume is 12 dm³ (12 000 cm³). Subtract the starting volume: 12 − 3.0 = 9.0 dm³.",
      ],
      answer: "Final volume: 12 dm³. Increase: 9.0 dm³.",
    },
    check: {
      prompt: "At RTP, a syringe holds 360 cm³ of CO₂. How many moles does it contain?",
      choices: ["15 mol", "0.15 mol", "0.015 mol"],
      correct: 2,
      feedback: [
        "360 ÷ 24 mixes cm³ with dm³/mol. Either convert the gas volume or use 24 000 cm³/mol.",
        "360 cm³ is 0.360 dm³, not 3.60 dm³. A full mole would occupy 24 dm³.",
        "360 cm³ ÷ (24 000 cm³/mol) = 0.015 mol. A syringe that small contains much less than one mole.",
      ],
    },
    takeaway: "Gas at RTP: n = V ÷ 24 if V is in dm³, or V ÷ 24 000 if V is in cm³.",
  },
  {
    id: "calc-solution",
    title: "How much is dissolved in each dm³?",
    goal: "Move between mass, moles and concentration without confusing a solution with a gas.",
    pages: "pp. 115–117",
    diagram: "calc-volume",
    explanation: [
      { heading: "Look at the unit after the slash", body: "Concentration tells you how much solute (the dissolved substance) there is per volume of final solution. For g/dm³, divide grams by dm³. For mol/dm³, divide moles by dm³. Use the final volume of solution, not just the water added." },
      { heading: "Choose the direction", body: "To find concentration, c = n ÷ V. To find the moles in a portion, n = c × V. Convert cm³ to dm³ by dividing by 1 000. Diluting with water changes the concentration, not the amount of solute, if none is lost." },
    ],
    worked: {
      prompt: "A 250 cm³ solution contains 2.00 g NaOH. Find its concentration in mol/dm³ and g/dm³. Use M(NaOH) = 40.0 g/mol.",
      steps: [
        "Convert grams to moles: 2.00 ÷ 40.0 = 0.0500 mol. Convert volume: 250 cm³ ÷ 1 000 = 0.250 dm³.",
        "Mole concentration = 0.0500 ÷ 0.250 = 0.200 mol/dm³.",
        "Mass concentration = 2.00 ÷ 0.250 = 8.00 g/dm³. Check: 0.200 mol/dm³ × 40.0 g/mol gives the same 8.00 g/dm³.",
      ],
      answer: "0.200 mol/dm³ or 8.00 g/dm³. The beaker contains only a quarter of a dm³, not the full 8.00 g.",
    },
    check: {
      prompt: "Take 50.0 cm³ of the 0.200 mol/dm³ NaOH solution. How much NaOH is in this portion?",
      choices: ["0.0100 mol", "0.200 mol", "10.0 mol"],
      correct: 0,
      feedback: [
        "50.0 cm³ = 0.0500 dm³. Amount = 0.200 × 0.0500 = 0.0100 mol.",
        "0.200 mol would be the amount in a whole dm³, not this small portion.",
        "Multiplying by 50.0 without converting its unit makes the answer 1 000 times too large.",
      ],
    },
    takeaway: "For solutions, use concentration × final volume in matching units. No molar gas volume is involved.",
  },
  {
    id: "calc-titre",
    title: "Use a burette to solve for a concentration",
    goal: "Turn two readings into a volume, then use the equation to move from one solution to the other.",
    pages: "pp. 117–120",
    diagram: "calc-volume",
    explanation: [
      { heading: "Which volume is the titre?", body: "A pipette measures a known volume into the flask. A burette delivers the other solution until the indicator changes colour at the end-point. Its scale increases downwards: volume delivered (titre) = final reading − initial reading. When given repeats, average the closely agreeing accurate titres, not the rough trial." },
      { heading: "Switch substances using the ratio", body: "First find moles of the solution whose concentration is known. Use the coefficients of the balanced equation to find moles in the other solution. Divide those moles by that other solution’s volume in dm³." },
    ],
    worked: {
      prompt: "25.0 cm³ of H₂SO₄ is neutralised by 0.200 mol/dm³ NaOH. The burette reads 2.00 cm³ at first and 22.00 cm³ at the end. Find the acid concentration. 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O.",
      steps: [
        "NaOH delivered = 22.00 − 2.00 = 20.00 cm³ = 0.02000 dm³. The final reading on its own is not the titre.",
        "Moles of NaOH = 0.200 × 0.02000 = 0.00400 mol.",
        "Two moles NaOH react with one mole H₂SO₄. Acid amount = 0.00400 ÷ 2 = 0.00200 mol.",
        "Acid volume = 25.0 cm³ = 0.0250 dm³. Acid concentration = 0.00200 ÷ 0.0250.",
      ],
      answer: "0.0800 mol/dm³ H₂SO₄. The final division uses the flask’s acid volume, not the burette’s NaOH volume.",
    },
    check: {
      prompt: "New run, different acid: HCl + NaOH → NaCl + H₂O. A 10.0 cm³ sample of HCl needs 15.0 cm³ of 0.100 mol/dm³ NaOH. What is the HCl concentration?",
      choices: ["0.0750 mol/dm³", "0.100 mol/dm³", "0.150 mol/dm³"],
      correct: 2,
      feedback: [
        "This equation has a 1 : 1 ratio, not the 2 : 1 ratio from the sulfuric acid example.",
        "The mole amounts match, not the concentrations: those amounts are in different volumes.",
        "Base = 0.100 × 0.0150 = 0.00150 mol. Acid has the same amount in 0.0100 dm³, so c = 0.150 mol/dm³.",
      ],
    },
    takeaway: "Titre → moles of known solution → equation ratio → moles of unknown solution → its concentration.",
  },
];
