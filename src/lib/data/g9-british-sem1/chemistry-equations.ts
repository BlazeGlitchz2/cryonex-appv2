import type { ChemistryStep } from "./chemistry-guided-types";

// Page numbers refer to the printed Cambridge coursebook, not the PDF viewer.
export const equationSteps: ChemistryStep[] = [
  {
    id: "formula-model",
    title: "Read a formula from a drawing",
    goal: "Tell the actual atom count in a molecule from its simplest ratio.",
    pages: "pp. 75–78",
    diagram: "formula-charge",
    explanation: [
      { heading: "Read the letters first", body: "Each element symbol begins with a capital letter. Co is one symbol (cobalt); CO is two symbols (carbon and oxygen). A small number at the bottom belongs to the symbol just before it. No number means one." },
      { heading: "Count one whole molecule", body: "In a drawing, each labelled atom counts once. The lines joining atoms are bonds, not extra atoms. A molecular formula keeps the actual count. An empirical formula gives the simplest whole-number ratio." },
      { heading: "If you are given bonds instead", body: "Valency tells you how many bonds an atom typically makes in a simple molecule. For example, nitrogen can make three single bonds and each hydrogen makes one. Putting one H at the end of each bond gives NH₃, not N₃H." },
      { heading: "Names give clues", body: "In many two-element compounds, the second name ends in -ide. In names such as carbon monoxide and carbon dioxide, mono- means one oxygen and di- means two. Their formulae are CO and CO₂: one small number changes the substance." },
    ],
    worked: {
      prompt: "One hydrogen peroxide molecule looks like H–O–O–H. What are its molecular and empirical formulae?",
      steps: [
        "Put a finger on the left H and move along the chain: H, O, O, H. That is two H atoms and two O atoms.",
        "Write those counts unchanged for the molecular formula: H₂O₂.",
        "For the empirical formula only, divide both counts by two: 2 : 2 becomes 1 : 1. Leave out the ones.",
      ],
      answer: "Molecular: H₂O₂. Empirical: HO. HO gives the ratio, not the contents of a whole peroxide molecule.",
    },
    check: {
      prompt: "A drawing of one molecule contains 2 carbon atoms, 4 hydrogen atoms and 2 oxygen atoms. Which pair is correct?",
      choices: ["Molecular CH₂O; empirical C₂H₄O₂", "Molecular C₂H₄O₂; empirical CH₂O", "Molecular C₂H₄O₂; empirical CHO"],
      correct: 1,
      feedback: [
        "Those labels are reversed. A molecular formula records every atom in this one molecule.",
        "Yes. Keep 2 : 4 : 2 for the molecule; divide all three numbers by 2 for the ratio 1 : 2 : 1.",
        "Simplify by the same factor for every element. The four hydrogen atoms become two, not one.",
      ],
    },
    takeaway: "Count the atoms for a molecular formula. Simplify the counts only if asked for the empirical formula.",
  },
  {
    id: "formula-charges",
    title: "Make the charges add to zero",
    goal: "Choose the smallest numbers of positive and negative ions that make a neutral compound.",
    pages: "pp. 79–82",
    diagram: "formula-charge",
    explanation: [
      { heading: "Top right is charge", body: "An ion is a particle with an electrical charge. A neutral atom that loses electrons becomes positive; gaining electrons makes it negative. Mg²⁺ means one magnesium ion with charge +2, not two magnesium atoms. Cl⁻ carries −1." },
      { heading: "Which signs should I use?", body: "For common simple ions, Group 1 metals form +1 ions and Group 2 metals form +2 ions. Halogens such as chlorine form −1 ions; oxygen forms O²⁻. Noble-gas atoms are neutral and do not normally form simple ions. Read any charges the question gives you." },
      { heading: "Match totals, not numbers of ions", body: "An ionic solid is a repeating arrangement, not a collection of molecules. Its formula gives the smallest whole-number ratio of ions with zero net charge. If a diagram represents 4 Mg²⁺ for 8 Cl⁻, reduce 4 : 8 to 1 : 2. Write the positive ion first and leave the charge signs off: MgCl₂." },
    ],
    worked: {
      prompt: "What is the formula of aluminium oxide if its ions are Al³⁺ and O²⁻?",
      steps: [
        "One of each gives (+3) + (−2) = +1. That does not cancel.",
        "Count in threes and twos. The first total both can reach is six: two Al³⁺ ions give +6 and three O²⁻ ions give −6.",
        "Check by adding each ion: (+3) + (+3) + (−2) + (−2) + (−2) = 0. The counts are 2 Al to 3 O.",
      ],
      answer: "Al₂O₃. The 2 and 3 now count ions; they are not charges.",
    },
    check: {
      prompt: "Mg²⁺ and O²⁻ form magnesium oxide. Which formula gives the simplest neutral ratio?",
      choices: ["Mg₂O₂", "MgO₂", "MgO"],
      correct: 2,
      feedback: [
        "This ratio is neutral but not the simplest. Divide both counts by two.",
        "One magnesium ion gives +2, but two oxide ions give −4. Their sum is not zero.",
        "Yes. (+2) + (−2) = 0, so one ion of each is enough.",
      ],
    },
    takeaway: "Charge is written high; atom or ion count is written low. In a neutral formula, positive and negative charges cancel.",
  },
  {
    id: "formula-group",
    title: "Keep a charged group together",
    goal: "Use brackets when more than one copy of a whole ion is needed.",
    pages: "pp. 76, 79–82",
    diagram: "formula-charge",
    explanation: [
      { heading: "One ion can contain several atoms", body: "Nitrate, NO₃⁻, contains one nitrogen and three oxygen atoms but carries only one negative charge overall. Other groups to recognise are hydroxide OH⁻, carbonate CO₃²⁻, sulfate SO₄²⁻ and ammonium NH₄⁺." },
      { heading: "What a bracket multiplies", body: "Keep the formula inside the brackets unchanged. In (NO₃)₂, the outside 2 doubles both N and O: 2 nitrogen atoms and 6 oxygen atoms. If you need just one nitrate, leave the brackets off, as in NaNO₃." },
      { heading: "Read the charge in the name", body: "Some metals can form ions with different charges. In iron(III) hydroxide, III tells you that one iron ion is Fe³⁺. It does not mean there are three iron atoms." },
    ],
    worked: {
      prompt: "Calcium is Ca²⁺ and nitrate is NO₃⁻. Write calcium nitrate and count its atoms.",
      steps: [
        "One calcium gives +2. One nitrate gives −1, so use two whole nitrates: +2 − 1 − 1 = 0.",
        "Write Ca once, put NO₃ inside brackets and write a small 2 outside: Ca(NO₃)₂.",
        "Open the brackets in your head: Ca | NO₃ | NO₃. Count 1 Ca, 2 N and 6 O.",
      ],
      answer: "Ca(NO₃)₂. Do not write CaNO₆: it would have only one nitrogen atom.",
    },
    check: {
      prompt: "Iron(III) hydroxide contains Fe³⁺ and OH⁻. Which formula is neutral and preserves hydroxide?",
      choices: ["Fe(OH)₃", "FeOH₃", "Fe₃OH"],
      correct: 0,
      feedback: [
        "Yes. Three whole hydroxide ions give −3, cancelling the single Fe³⁺.",
        "The 3 after H repeats only H. You need three O atoms as well, so bracket OH.",
        "III is the charge on one iron ion. Three Fe³⁺ ions would carry +9, not +3.",
      ],
    },
    takeaway: "First balance the charges of whole ions. Then place repeated groups inside brackets.",
  },
  {
    id: "formula-balance-and-states",
    title: "Turn words into a balanced equation",
    goal: "Keep each formula fixed and change only how many units appear on each side.",
    pages: "pp. 83–86",
    diagram: "formula-balance",
    explanation: [
      { heading: "First, tell the story in words", body: "The starting substances are reactants. The substances made are products. Put reactants to the left of → and products to the right. The + between substances means “and”; the arrow means “forms”." },
      { heading: "Then count each element separately", body: "Atoms are rearranged, not made or lost. A number in front of a formula multiplies everything after it in that formula. For example, 2H₂O contains 4 H and 2 O. Changing H₂O to H₂O₂ would give a different substance." },
      { heading: "Add the physical states", body: "(s) is solid, (l) is liquid, (g) is gas and (aq) means dissolved in water. Liquid water is H₂O(l), but sodium chloride dissolved in it is NaCl(aq). The state label never multiplies an atom count." },
    ],
    worked: {
      prompt: "Solid magnesium reacts with oxygen gas to form solid magnesium oxide. Write the equation with states.",
      steps: [
        "Write the names, then swap them for formulae: magnesium + oxygen → magnesium oxide becomes Mg + O₂ → MgO. Oxygen gas has two atoms per molecule.",
        "Left: 1 Mg, 2 O. Right: 1 Mg, 1 O. Put a 2 in front of MgO. The right now has 2 Mg and 2 O.",
        "Put a 2 in front of Mg on the left too. The front 2 in 2Mg counts two magnesium atoms; the front 2 in 2MgO counts two formula units. Both sides now have 2 Mg and 2 O.",
      ],
      answer: "2Mg(s) + O₂(g) → 2MgO(s)",
    },
    check: {
      prompt: "Which balanced equation correctly describes hydrogen gas reacting with chlorine gas to make hydrogen chloride gas?",
      choices: ["H₂(g) + Cl₂(g) → HCl(g)", "H₂(g) + Cl₂(g) → H₂Cl₂(g)", "H₂(g) + Cl₂(g) → 2HCl(g)"],
      correct: 2,
      feedback: [
        "Count the product side: one H and one Cl. Each count must match the two on the left.",
        "This changes the product formula. Hydrogen chloride is HCl; repeat it with a front number.",
        "Yes. Two HCl molecules contain two H and two Cl atoms, matching the reactants.",
      ],
    },
    takeaway: "Balance with big numbers in front, never little ones inside. Check every element on both sides.",
  },
  {
    id: "formula-ionic-equation",
    title: "Show only the ions that change",
    goal: "Remove spectator ions without losing atoms or charge.",
    pages: "pp. 86–87",
    diagram: "formula-ionic",
    explanation: [
      { heading: "What changed in the beaker?", body: "Imagine mixing two clear solutions and seeing a solid appear. An insoluble solid formed from a solution is called a precipitate. Some dissolved ions went into the solid; other ions stayed in the water." },
      { heading: "Write what is present", body: "Represent dissolved soluble salts as separate ions. Keep a precipitate together and labelled (s); keep liquid water as H₂O(l). The label (aq) alone does not mean that every dissolved substance is ionic." },
      { heading: "Cross out exact matches only", body: "An ion with the same formula, charge and state on both sides is a spectator: its chemical form has not changed. After cancelling equal amounts of each spectator, check both atom counts and total charge." },
    ],
    worked: {
      prompt: "Silver nitrate solution and sodium chloride solution produce a silver chloride precipitate. What changed?",
      steps: [
        "Start with the full equation: AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq).",
        "Show the particles: Ag⁺(aq) + NO₃⁻(aq) + Na⁺(aq) + Cl⁻(aq) → AgCl(s) + Na⁺(aq) + NO₃⁻(aq).",
        "Na⁺(aq) and NO₃⁻(aq) each appear unchanged on both sides. Remove them. AgCl(s) stays together: it is the new solid.",
      ],
      answer: "Ag⁺(aq) + Cl⁻(aq) → AgCl(s). One Ag and one Cl on both sides; charge +1 − 1 = 0 on the left and 0 on the right.",
    },
    check: {
      prompt: "In HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l), which equation remains after spectators are removed?",
      choices: ["Na⁺(aq) + Cl⁻(aq) → NaCl(s)", "H⁺(aq) + OH⁻(aq) → H₂O(l)", "H⁺(aq) + O²⁻(aq) → H₂O(l)"],
      correct: 1,
      feedback: [
        "No solid sodium chloride forms here. Na⁺ and Cl⁻ remain dissolved and are the spectators.",
        "Yes. H⁺ and OH⁻ form water; Na⁺ and Cl⁻ stay unchanged in solution.",
        "The alkali supplies hydroxide, OH⁻, not oxide, O²⁻. Your equation must conserve H atoms and charge.",
      ],
    },
    takeaway: "Cancel only what stays the same. A dissolved ion becoming part of a solid is not a spectator.",
  },
  {
    id: "formula-relative-mass",
    title: "Build a relative mass from the formula",
    goal: "Count every atom before adding its contribution to the total.",
    pages: "pp. 87–91",
    diagram: "calc-mass",
    explanation: [
      { heading: "Look up Aᵣ, not the atomic number", body: "Relative atomic mass (Aᵣ) compares the average mass of an element’s atoms with one twelfth of the mass of a carbon-12 atom. It includes the abundances of the isotopes, so it need not be a whole number. Aᵣ is a ratio and has no unit." },
      { heading: "Add one contribution per element", body: "For a molecule, call the total its relative molecular mass (Mᵣ). For an ionic solid, call it relative formula mass: there is a formula unit, not a discrete molecule. Both are found by adding count × Aᵣ for every element. Neither total is in grams." },
      { heading: "The dot in a hydrate means include the water", body: "Water of crystallisation is water in the crystal structure. In CuSO₄·5H₂O, count one CuSO₄ plus five entire water molecules. Using Cu = 64, S = 32, O = 16 and H = 1 gives 160 + 5 × 18 = 250." },
    ],
    worked: {
      prompt: "Using C = 12 and O = 16, find the relative molecular mass of carbon dioxide, CO₂.",
      steps: [
        "Separate its atom counts: 1 carbon atom and 2 oxygen atoms.",
        "Carbon contributes 1 × 12 = 12. Oxygen contributes 2 × 16 = 32.",
        "Add the contributions: 12 + 32 = 44.",
      ],
      answer: "Mᵣ(CO₂) = 44, with no unit.",
    },
    check: {
      prompt: "What is the relative formula mass of Ca(OH)₂? Use Ca = 40, O = 16 and H = 1.",
      choices: ["74", "57", "58"],
      correct: 0,
      feedback: [
        "Yes. 40 + 2 × (16 + 1) = 74.",
        "57 counts only one hydroxide group. The outside 2 repeats the whole OH.",
        "58 doubles only H. Count 2 oxygen atoms and 2 hydrogen atoms.",
      ],
    },
    takeaway: "Unpack brackets and any water of crystallisation. Count first, multiply second, add last.",
  },
  {
    id: "formula-reacting-mass",
    title: "Scale an equation to the mass you have",
    goal: "Turn balanced coefficients into mass ratios rather than treating them as grams.",
    pages: "pp. 89–93",
    diagram: "calc-ratio",
    explanation: [
      { heading: "Two ratios that mean different things", body: "In 2Mg + O₂ → 2MgO, the coefficients 2 : 1 : 2 count particles or formula units, not grams. Convert each part to a mass by multiplying its coefficient by its relative mass." },
      { heading: "Read a mass change", body: "A crucible containing a metal can get heavier when the metal reacts with oxygen from the air. If only oxygen was gained and no solid was lost, subtract the starting mass from the final mass to find how much oxygen joined the metal." },
      { heading: "Why the balance still works", body: "Using Mg = 24 and O = 16 gives 2 × 24 : 1 × 32 : 2 × 40, or 48 : 32 : 80 by mass. So 48 g of Mg combines with 32 g of O₂ to make 80 g of MgO. Total mass stays the same; the extra product mass comes from oxygen." },
    ],
    worked: {
      prompt: "If 7.2 g of magnesium reacts completely with enough oxygen, what mass of magnesium oxide forms?",
      steps: [
        "From the balanced equation, 48 g Mg corresponds to 80 g MgO.",
        "Compare the actual magnesium with the reference magnesium: 7.2 ÷ 48 = 0.15. Use the same scale factor for the product.",
        "80 g × 0.15 = 12 g MgO. Check the oxygen gained: 12 − 7.2 = 4.8 g. That matches 32 g × 0.15.",
      ],
      answer: "12 g MgO forms. It weighs more than the magnesium alone because it contains oxygen too.",
    },
    check: {
      prompt: "N₂ + 3H₂ → 2NH₃. If 7 g of nitrogen reacts completely with enough hydrogen, how much ammonia forms? Use N = 14 and H = 1.",
      choices: ["14 g", "4.25 g", "8.5 g"],
      correct: 2,
      feedback: [
        "The 1 : 2 ratio counts molecules, not grams. First find the masses for N₂ and 2NH₃.",
        "17 is the relative mass of one NH₃. Include the front 2: the reference product mass is 34 g, not 17 g.",
        "Yes. 28 g N₂ makes 34 g NH₃. Since 7 g is one quarter of 28 g, it makes 34 ÷ 4 = 8.5 g.",
      ],
    },
    takeaway: "Coefficient × relative mass gives the reference mass ratio. Scale both sides by the same factor.",
  },
];
