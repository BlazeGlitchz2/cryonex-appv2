export interface LessonEnhancement {
  intuition: string;
  doVsDont: Array<{ dont: string; doInstead: string; why: string }>;
  quickCheck: {
    prompt: string;
    options: [string, string, string, string];
    correctIndex: 0 | 1 | 2 | 3;
    explanation: string;
  };
  examTip: string;
}

export const SCIENCE_ENHANCEMENTS: Record<string, LessonEnhancement> = {
  "phys-ch4-moments": {
    intuition:
      "Think of a door handle: pushing near the hinges takes huge effort, while pushing at the far edge turns the door easily because distance from the pivot multiplies your turning effect.",
    doVsDont: [
      {
        dont: "Force × distance from the ground",
        doInstead: "Force × perpendicular distance from the pivot (in m)",
        why: "Examiners penalize if you miss the word 'perpendicular' or plug distance in cm without converting.",
      },
      {
        dont: "Only say 'moments are balanced'",
        doInstead: "Sum of clockwise moments = sum of anticlockwise moments AND resultant force = 0",
        why: "Both conditions are needed for a 2-mark equilibrium definition question.",
      },
    ],
    quickCheck: {
      prompt:
        "A spanner applies $15\\text{ N}$ perpendicularly at $0.20\\text{ m}$ from a nut. What is the moment?",
      options: ["$75\\text{ N m}$", "$3.0\\text{ N m}$", "$300\\text{ N cm}$", "$0.013\\text{ N m}$"],
      correctIndex: 1,
      explanation:
        "$M = F \\times d = 15\\text{ N} \\times 0.20\\text{ m} = 3.0\\text{ N m}$. Keep distance in metres for SI units.",
    },
    examTip:
      "Remember that the weight of a uniform beam acts at its exact geometric midpoint (50 cm on a 100 cm rule), not always where the pivot sits!",
  },
  "phys-ch5-matter": {
    intuition:
      "A spring behaves like a predictable rubber ruler up to a point: double the pull, double the stretch — until you over-stretch it past its limit and permanently bend the metal coils.",
    doVsDont: [
      {
        dont: "Use total spring length in $F = kx$",
        doInstead: "Extension $x = \\text{new length} - \\text{original unstretched length}$",
        why: "Paper 4 and Paper 2 questions almost always give original length first to trap careless students.",
      },
      {
        dont: "Say 'density changes with size'",
        doInstead: "Pure material density stays constant because $\\rho = m/V$ scales together",
        why: "Examiners test whether you know density is an intensive material property.",
      },
    ],
    quickCheck: {
      prompt:
        "A spring has unstretched length $12\\text{ cm}$ and stretches to $18\\text{ cm}$ under a $3.0\\text{ N}$ load. What is its spring constant $k$?",
      options: ["$0.17\\text{ N/cm}$", "$0.25\\text{ N/cm}$", "$0.50\\text{ N/cm}$", "$18\\text{ N/cm}$"],
      correctIndex: 2,
      explanation:
        "Extension $x = 18 - 12 = 6\\text{ cm}$. Then $k = F/x = 3.0 / 6 = 0.50\\text{ N/cm}$.",
    },
    examTip:
      "Notice Ch. 5 questions exclude Fluid Pressure on this Semester 1 study list — focus purely on Hooke's Law and $\\rho = m/V$.",
  },
  "phys-ch6-energy": {
    intuition:
      "Energy works like cash in a closed bank account: you never create or destroy a single Joule, it only moves accounts — some buys useful motion, the rest leaks away as thermal heat to the air.",
    doVsDont: [
      {
        dont: "Say 'energy is used up or lost'",
        doInstead: "Energy is dissipated as thermal energy to the surroundings",
        why: "Cambridge mark schemes deduct B1 marks if you imply energy disappeared.",
      },
      {
        dont: "Calculate efficiency over 100%",
        doInstead: "Verify Useful Output < Total Input before dividing",
        why: "Efficiency can never exceed 100% due to conservation of energy.",
      },
    ],
    quickCheck: {
      prompt:
        "A motor takes $250\\text{ J}$ electrical energy and lifts a crate by gaining $150\\text{ J}$ gravitational potential energy. What is its efficiency?",
      options: ["$40\\%$", "$60\\%$", "$100\\%$", "$167\\%$"],
      correctIndex: 1,
      explanation:
        "Efficiency $= (150 / 250) \\times 100\\% = 60\\%$. The remaining $100\\text{ J}$ is wasted as thermal/sound energy.",
    },
    examTip:
      "In falling-object questions, equating $\\frac{1}{2}mv^2 = mgh$ cancels mass $m$ completely!",
  },
  "phys-ch7-resources": {
    intuition:
      "Think of energy sources by two questions: will we run out within a human lifetime (renewable vs non-renewable), and did its energy originally come from the Sun?",
    doVsDont: [
      {
        dont: "Say 'nuclear and geothermal come from the Sun'",
        doInstead: "State geothermal, nuclear, and tidal do NOT originate from solar radiation",
        why: "This exact 1-mark distinction appears in multiple Paper 2 MCQs.",
      },
      {
        dont: "Write 'solar is bad because it causes pollution'",
        doInstead: "Solar has no greenhouse emissions in use, but output is intermittent/weather-dependent",
        why: "Examiners look for specific reliability vs emissions trade-offs.",
      },
    ],
    quickCheck: {
      prompt: "Which set contains ONLY energy resources whose energy does NOT originally come from the Sun?",
      options: [
        "Wind, biomass, solar",
        "Geothermal, nuclear, tidal",
        "Hydroelectric, coal, waves",
        "Natural gas, wind, oil",
      ],
      correctIndex: 1,
      explanation:
        "Geothermal (Earth's core), nuclear (fission of uranium), and tidal (Moon's gravity) do not derive from the Sun.",
    },
    examTip:
      "When evaluating power stations for 3 marks, give 1 mark on emissions, 1 on renewability, and 1 on reliability or land impact.",
  },
  "phys-ch8-workpower": {
    intuition:
      "Work is only done when a force actually moves something in the direction it pushes — holding a heavy backpack motionless tires your muscles, but in physics $d = 0$ so $W = 0\\text{ J}$.",
    doVsDont: [
      {
        dont: "Keep time in minutes inside $P = W/t$",
        doInstead: "Convert minutes $\\times 60$ to seconds before dividing",
        why: "$1\\text{ W} = 1\\text{ J/s}$, never J/min.",
      },
      {
        dont: "Mix up mass (kg) with weight (N)",
        doInstead: "Multiply $W = mg$ ($g \\approx 9.8$ or $10\\text{ N/kg}$) before computing $W = Fd$",
        why: "Lifting a 20 kg box vertically uses force = weight ($\\approx 200\\text{ N}$), not 20 N.",
      },
    ],
    quickCheck: {
      prompt:
        "A crane does $48\\,000\\text{ J}$ of work lifting steel beams in $1.0\\text{ minute}$. What is its power output?",
      options: ["$48\\,000\\text{ W}$", "$800\\text{ W}$", "$2880\\text{ W}$", "$80\\text{ W}$"],
      correctIndex: 1,
      explanation:
        "Convert $1.0\\text{ min} = 60\\text{ s}$. Power $P = W/t = 48\\,000 / 60 = 800\\text{ W}$.",
    },
    examTip:
      "Work done lifting vertically ($F \\times h = mgh$) equals gravitational potential energy gained — write that formula first to lock in [M1].",
  },
  "bio-ch4-molecules": {
    intuition:
      "Large biological polymers are like Lego walls built from small repeating bricks: glucose bricks build starch/glycogen, amino acid bricks build proteins, and fatty acids + glycerol build fats.",
    doVsDont: [
      {
        dont: "Confuse Benedict's (heat needed) with Biuret (cold)",
        doInstead: "State exact colour change AND whether heating is required",
        why: "Heating a Benedict's tube to brick-red gets full marks; omitting heat drops B1.",
      },
      {
        dont: "Write 'starch turns blue-black with Biuret'",
        doInstead: "Iodine tests starch (brown → blue-black); Biuret tests protein (blue → lilac/purple)",
        why: "Reagent–biomolecule mismatches are the #1 Ch.4 mark killer.",
      },
    ],
    quickCheck: {
      prompt:
        "Which food test requires heating in a water bath and turns brick-red if positive?",
      options: ["Iodine test", "Biuret test", "Benedict's test", "Ethanol emulsion test"],
      correctIndex: 2,
      explanation:
        "Benedict's solution tests for reducing sugars (like glucose) when heated, shifting from blue to green/orange/brick-red.",
    },
    examTip:
      "In the ethanol emulsion test for lipids, state BOTH adding ethanol and then pouring into cold water to form a cloudy white emulsion.",
  },
  "bio-ch5-enzymes": {
    intuition:
      "An enzyme is a precision 3D lock and the substrate is its single matching key. Warm it gently and collisions speed up; overheat it and the metal keyway melts out of shape permanently.",
    doVsDont: [
      {
        dont: "Write 'high heat kills the enzyme'",
        doInstead: "Active site changes shape so substrate can no longer fit (denatured)",
        why: "Enzymes are proteins, not living organisms — 'killed' gets 0 marks on 0610.",
      },
      {
        dont: "Forget to explain the rising slope below optimum",
        doInstead: "Higher kinetic energy → more frequent effective collisions → more enzyme-substrate complexes",
        why: "Examiners award 2–3 marks specifically for kinetic collision phrasing.",
      },
    ],
    quickCheck: {
      prompt: "Why does enzyme activity drop sharply above $50^\\circ\\text{C}$?",
      options: [
        "The enzyme dies from heat exhaustion",
        "Substrates freeze and stop colliding",
        "The active site is denatured and no longer complementary to the substrate",
        "All products turn back into reactants",
      ],
      correctIndex: 2,
      explanation:
        "Excessive thermal vibration breaks bonds holding the 3D protein shape, permanently changing the active site so substrate binding fails.",
    },
    examTip:
      "Always pair the words 'complementary shape' and 'enzyme-substrate complex' in every enzyme explanation.",
  },
  "bio-ch6-plant": {
    intuition:
      "A leaf is a solar factory: thin so sunlight penetrates fast, waxy cuticle on top to stop drying out, palisade cells packed at the top for light, and stomata underneath letting $CO_2$ diffuse in.",
    doVsDont: [
      {
        dont: "Give only the word equation when asked for balanced symbol equation",
        doInstead: "$6CO_2 + 6H_2O \\xrightarrow{\\text{light, chlorophyll}} C_6H_{12}O_6 + 6O_2$",
        why: "Missing the four '6' balancing numbers loses [A1] in symbol questions.",
      },
      {
        dont: "Ignore magnesium vs nitrate mineral roles",
        doInstead: "Nitrate ions → amino acids/proteins for growth; Magnesium ions → chlorophyll",
        why: "Mineral deficiency tables appear almost every exam cycle.",
      },
    ],
    quickCheck: {
      prompt:
        "When photosynthesis rate flattens out as light intensity increases, what is true on the flat plateau?",
      options: [
        "Light is still the only limiting factor",
        "Another factor like $CO_2$ concentration or temperature is now limiting",
        "The plant ran out of chlorophyll permanently",
        "Respiration stopped completely",
      ],
      correctIndex: 1,
      explanation:
        "Adding more light no longer increases rate on the plateau, proving another factor ($CO_2$ or temperature) is capping the speed.",
    },
    examTip:
      "On limiting-factor graphs, state the factor on the x-axis during the rising line, and a DIFFERENT factor during the flat plateau.",
  },
  "bio-ch7-human": {
    intuition:
      "Chemical digestion uses enzymes like molecular scissors to snip insoluble polymers small enough to slip through the 1-cell-thick villi wall straight into your bloodstream.",
    doVsDont: [
      {
        dont: "Call bile an enzyme",
        doInstead: "Bile is an alkaline non-enzyme fluid that neutralises stomach acid & emulsifies fats",
        why: "Calling bile an enzyme triggers an instant zero on that marking point.",
      },
      {
        dont: "List only 'large surface area' for villi",
        doInstead: "Microvilli (large SA) + 1-cell thick wall (short diffusion) + dense capillary network + lacteal",
        why: "4-mark villi adaptation questions require 3–4 structural points linked to function.",
      },
    ],
    quickCheck: {
      prompt: "How does emulsification by bile speed up lipase digestion?",
      options: [
        "Bile directly breaks ester bonds inside lipids",
        "Bile breaks large fat globules into tiny droplets, increasing surface area for lipase",
        "Bile turns proteins into amino acids",
        "Bile lowers pH to 2 inside the duodenum",
      ],
      correctIndex: 1,
      explanation:
        "Emulsification is mechanical breakdown into smaller droplets, giving lipase a much larger surface area to act on while neutralising acid.",
    },
    examTip:
      "Memorize what happens to ALL 3 nutrients: starch → maltose → glucose; protein → amino acids; lipids → fatty acids + glycerol.",
  },
  "chem-ch3-bonding": {
    intuition:
      "Ionic bonding is an electrostatic handshake after one atom transfers electrons to another; covalent bonding is two non-metals sharing electron pairs to both reach full outer shells.",
    doVsDont: [
      {
        dont: "Say 'diamond has strong intermolecular forces'",
        doInstead: "Diamond has strong covalent bonds throughout a giant macromolecular lattice",
        why: "Simple molecular structures have weak intermolecular forces; giant structures break full covalent bonds.",
      },
      {
        dont: "Say ionic compounds conduct using 'free electrons'",
        doInstead: "Ionic compounds conduct when molten/aqueous because IONS are free to move",
        why: "Metals use delocalised electrons; electrolytes use mobile ions.",
      },
    ],
    quickCheck: {
      prompt: "Why does graphite conduct electricity while diamond does not?",
      options: [
        "Graphite contains metallic sodium ions",
        "Each carbon in graphite bonds to 3 others, leaving 1 delocalised electron free to move between layers",
        "Diamond has weaker covalent bonds",
        "Graphite has a giant ionic lattice",
      ],
      correctIndex: 1,
      explanation:
        "Graphite forms hexagonal layers where 3 of 4 outer electrons bond covalently and the 4th is delocalised along layers.",
    },
    examTip:
      "In dot-and-cross diagrams, always show square brackets and charges ($[Na]^+$ and $[Cl]^-$) for ionic compounds, and overlapping rings for covalent.",
  },
  "chem-ch4-formulae": {
    intuition:
      "Chemical equations balance atoms like a two-pan scale — you may adjust big multiplier numbers in front, never change small formula subscripts inside a molecule.",
    doVsDont: [
      {
        dont: "Change $H_2O$ to $H_2O_2$ to balance oxygen",
        doInstead: "Place stoichiometric coefficients in front, e.g. $2H_2 + O_2 \\rightarrow 2H_2O$",
        why: "Changing subscripts alters the chemical substance completely.",
      },
      {
        dont: "Forget state symbols when requested",
        doInstead: "Include $(s), (l), (g), (aq)$ clearly below or beside each species",
        why: "Omitted state symbols automatically lose the final [B1] mark.",
      },
    ],
    quickCheck: {
      prompt: "What is the correct formula for aluminium sulfate ($Al^{3+}$ and $SO_4^{2-}$)?",
      options: ["$AlSO_4$", "$Al_2SO_4$", "$Al_2(SO_4)_3$", "$Al_3(SO_4)_2$"],
      correctIndex: 2,
      explanation:
        "To balance $+3$ and $-2$ to $+6/-6$, you need $2 \\times Al^{3+}$ and $3 \\times SO_4^{2-}$, giving $Al_2(SO_4)_3$.",
    },
    examTip:
      "Drop spectator ions completely when asked for an ionic equation — only species changing state or bonding stay.",
  },
  "chem-ch5-calc": {
    intuition:
      "A mole is simply a chemist's counting box ($6.02 \\times 10^{23}$ particles) whose mass in grams happens to match the atom's $A_r$ or $M_r$ on the Periodic Table.",
    doVsDont: [
      {
        dont: "Keep solution volume in $cm^3$ inside $n = cV$",
        doInstead: "Divide $cm^3$ by $1000$ to convert into $dm^3$ first",
        why: "Concentration is measured in $mol/dm^3$, so $25\\text{ cm}^3 = 0.025\\text{ dm}^3$.",
      },
      {
        dont: "Pick the larger reactant mass blindly as excess",
        doInstead: "Convert BOTH masses to moles and check against the balanced ratio",
        why: "Smaller mass can still be in excess if its $M_r$ is small!",
      },
    ],
    quickCheck: {
      prompt: "How many moles are present in $500\\text{ cm}^3$ of $0.20\\text{ mol/dm}^3$ $HCl$?",
      options: ["$100\\text{ mol}$", "$0.10\\text{ mol}$", "$0.40\\text{ mol}$", "$2.5\\text{ mol}$"],
      correctIndex: 1,
      explanation:
        "Volume $= 500/1000 = 0.50\\text{ dm}^3$. Moles $n = c \\times V = 0.20 \\times 0.50 = 0.10\\text{ mol}$.",
    },
    examTip:
      "Always show the formula $n = m / M_r$ on line 1 so even an arithmetic slip preserves your method mark.",
  },
  "comb-p2-work": {
    intuition:
      "Combined Science P-2 merges work done, energy transfer, and power rate: lifting twice as high doubles work; lifting in half the time doubles power.",
    doVsDont: [
      {
        dont: "Confuse Joules (energy/work) with Watts (power)",
        doInstead: "Use $J$ for Work & Energy and $W$ ($J/s$) for Power",
        why: "Writing $800\\text{ J}$ instead of $800\\text{ W}$ drops the final accuracy unit mark.",
      },
      {
        dont: "Forget to convert kW or kJ before substituting",
        doInstead: "Convert $1\\text{ kW} = 1000\\text{ W}$ and $1\\text{ kJ} = 1000\\text{ J}$",
        why: "Unit prefix slips are the fastest way to lose an easy 3-mark calculation.",
      },
    ],
    quickCheck: {
      prompt: "How much energy is transferred by a $2.0\\text{ kW}$ kettle running for $30\\text{ s}$?",
      options: ["$60\\text{ J}$", "$60\\,000\\text{ J}$", "$15\\text{ J}$", "$6000\\text{ J}$"],
      correctIndex: 1,
      explanation:
        "$P = 2.0\\text{ kW} = 2000\\text{ W}$. $E = P \\times t = 2000 \\times 30 = 60\\,000\\text{ J}$ ($60\\text{ kJ}$).",
    },
    examTip:
      "Show unit conversions explicitly on top of your working so examiners can see $2000\\text{ W}$ immediately.",
  },
  "comb-b45-bio": {
    intuition:
      "Combined B4–B5 connects food tests with how enzymes break down those exact molecules inside an optimal temperature and pH window.",
    doVsDont: [
      {
        dont: "Test starch using Biuret reagent",
        doInstead: "Use Iodine for starch and Biuret for protein",
        why: "Combined Paper 4 frequently gives a mixed food sample table testing two reagents.",
      },
      {
        dont: "Say enzymes work slower above 50°C because 'they get tired'",
        doInstead: "Active site denatures (loses complementary shape)",
        why: "Exact mark-scheme wording earns full credit on both 0610 and 0653.",
      },
    ],
    quickCheck: {
      prompt: "Which food test turns lilac/purple immediately at room temperature?",
      options: ["Iodine on bread", "Benedict's on glucose", "Biuret on egg white", "Ethanol on oil"],
      correctIndex: 2,
      explanation:
        "Egg white is rich in protein; Biuret reagent shifts from blue to purple/lilac without heating.",
    },
    examTip:
      "Check whether the question gives an enzyme curve with pH or Temperature on the x-axis before describing optimum.",
  },
  "comb-c34-chem": {
    intuition:
      "Combined C3–C4 combines periodic structure & bonding with balancing equations cleanly: metals lose outer electrons to become cations, non-metals gain or share.",
    doVsDont: [
      {
        dont: "Say simple covalent molecules have high melting points",
        doInstead: "Weak intermolecular forces need little thermal energy to overcome",
        why: "Strong bonds INSIDE molecules don't break when boiling water or methane.",
      },
      {
        dont: "Invent non-existent diatomic/monatomic ratios",
        doInstead: "Remember $H_2, N_2, O_2, F_2, Cl_2, Br_2, I_2$ are diatomic in equations",
        why: "Writing $Cl$ instead of $Cl_2$ ruins equation balancing marks.",
      },
    ],
    quickCheck: {
      prompt: "Why do simple covalent substances like $CH_4$ have low boiling points?",
      options: [
        "Covalent bonds inside $CH_4$ are weak",
        "Intermolecular forces between $CH_4$ molecules are weak and need little energy to overcome",
        "It conducts electricity in gas phase",
        "Carbon has no outer electrons",
      ],
      correctIndex: 1,
      explanation:
        "Boiling separates molecules from each other, breaking only weak intermolecular forces while strong C–H covalent bonds stay intact.",
    },
    examTip:
      "Check Group number = number of outer-shell electrons; Period number = number of occupied electron shells.",
  },
};
