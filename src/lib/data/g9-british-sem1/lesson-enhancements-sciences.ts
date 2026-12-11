export interface QuickCheckQuestion {
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface LessonEnhancement {
  studyListRef: string;
  readingMinutes: number;
  subTopics: string[];
  intuition: string;
  keyTerms: Array<{ term: string; definition: string }>;
  doVsDont: Array<{ dont: string; doInstead: string; why: string }>;
  quickCheck: QuickCheckQuestion;
  secondCheck: QuickCheckQuestion;
  examTip: string;
}

export const SCIENCE_ENHANCEMENTS: Record<string, LessonEnhancement> = {
  "phys-ch4-moments": {
    studyListRef: "Subject 6 · Physics 0625 · Item 1 · p. 68–85",
    readingMinutes: 6,
    subTopics: [
      "Ch. 4 Turning effects (p. 68–85)",
      "Moment M = F × d (N m)",
      "Principle of Moments & Centre of Mass",
      "Two conditions for equilibrium",
    ],
    intuition:
      "Think of a door handle: pushing near the hinges takes huge effort, while pushing at the far edge turns the door easily because perpendicular distance from the pivot multiplies your turning effect.",
    keyTerms: [
      { term: "Moment of a force", definition: "Force × perpendicular distance from the pivot (M = F × d, unit N m)." },
      { term: "Principle of moments", definition: "In equilibrium, sum of clockwise moments = sum of anticlockwise moments about any pivot." },
      { term: "Equilibrium", definition: "Resultant force is zero AND resultant turning moment is zero." },
      { term: "Centre of mass", definition: "Single point where the whole weight of an object can be considered to act." },
    ],
    doVsDont: [
      {
        dont: "Force × distance from the ground",
        doInstead: "Force × perpendicular distance from the pivot (in m)",
        why: "Examiners penalize if you miss the word 'perpendicular' or plug distance in cm without converting.",
      },
      {
        dont: "Only say 'moments are balanced' for equilibrium",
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
    secondCheck: {
      prompt:
        "A uniform $100\\text{ cm}$ metre rule weighs $2.0\\text{ N}$ and rests on a pivot at the $30\\text{ cm}$ mark. Where does the rule's own weight act?",
      options: [
        "At $0\\text{ cm}$",
        "At $30\\text{ cm}$ (on the pivot)",
        "At $50\\text{ cm}$ ($20\\text{ cm}$ from the pivot)",
        "Weight has zero moment",
      ],
      correctIndex: 2,
      explanation:
        "A uniform rule has its centre of mass at $50\\text{ cm}$, which is $50 - 30 = 20\\text{ cm}$ to the right of the pivot, producing a clockwise moment.",
    },
    examTip:
      "Always check if the beam's own weight acts away from the pivot — look for the phrase 'uniform beam' or 'weight of rule'.",
  },
  "phys-ch5-matter": {
    studyListRef: "Subject 6 · Physics 0625 · Item 2 · p. 86–92",
    readingMinutes: 5,
    subTopics: [
      "Ch. 5 Forces and matter (excluding pressure) · p. 86–92",
      "Hooke's Law F = kx",
      "Limit of proportionality",
      "Density ρ = m / V & displacement method",
    ],
    intuition:
      "A spring behaves like a predictable ruler up to a point: double the pull, double the stretch — until you over-stretch it past its limit of proportionality and permanently bend the coils.",
    keyTerms: [
      { term: "Extension (x)", definition: "Stretched length minus original unstretched length (x = L − L₀)." },
      { term: "Spring constant (k)", definition: "Force needed per unit extension (k = F / x, unit N/m or N/cm)." },
      { term: "Limit of proportionality", definition: "Point beyond which F is no longer directly proportional to extension x." },
      { term: "Density (ρ)", definition: "Mass per unit volume (ρ = m / V, unit kg/m³ or g/cm³)." },
    ],
    doVsDont: [
      {
        dont: "Use total spring length in $F = kx$",
        doInstead: "Extension $x = \\text{new length} - \\text{original unstretched length}$",
        why: "Paper 4 and Paper 2 questions give original length first to trap careless students.",
      },
      {
        dont: "Say 'density drops when you cut a metal bar in half'",
        doInstead: "Density stays constant because both mass and volume halve together ($\\rho = m/V$)",
        why: "Examiners test whether you know density is a material property, not size-dependent.",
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
    secondCheck: {
      prompt:
        "On this Semester 1 study list (AH-AC-FM-081), which Ch. 5 topic is explicitly excluded?",
      options: ["Hooke's Law", "Limit of proportionality", "Fluid pressure", "Extension graphs"],
      correctIndex: 2,
      explanation:
        "Form AH-AC-FM-081 Item 2 specifies 'Chapter 5: Forces and matter (excluding pressure)' on p. 86–92.",
    },
    examTip:
      "Remember Ch. 5 excludes Pressure for this exam — drill extension subtractions ($L - L_0$) and density $1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3$.",
  },
  "phys-ch6-energy": {
    studyListRef: "Subject 6 · Physics 0625 · Item 3 · p. 104–124",
    readingMinutes: 6,
    subTopics: [
      "Ch. 6 Energy stores and transfers · p. 104–124",
      "Kinetic energy KE = ½mv²",
      "Gravitational potential energy GPE = mgh",
      "Conservation of energy & efficiency %",
    ],
    intuition:
      "Energy works like cash in a closed bank account: you never create or destroy a single Joule, it only moves stores — useful output plus wasted thermal dissipation always equals total input.",
    keyTerms: [
      { term: "Kinetic energy", definition: "KE = ½mv² (J); doubling speed quadruples kinetic energy." },
      { term: "Gravitational PE", definition: "GPE = mgh (J); depends on mass, field strength g, and vertical height h." },
      { term: "Conservation of energy", definition: "Energy cannot be created or destroyed, only transferred between stores." },
      { term: "Efficiency", definition: "(Useful energy output ÷ total energy input) × 100%." },
    ],
    doVsDont: [
      {
        dont: "Say 'energy is used up or disappears'",
        doInstead: "Energy is dissipated as thermal energy to the surroundings",
        why: "Cambridge mark schemes withhold B1 if wording suggests energy ceased to exist.",
      },
      {
        dont: "Forget to square velocity in $\\frac{1}{2}mv^2$",
        doInstead: "Write $\\text{KE} = \\frac{1}{2}mv^2$ first, then square $v$ carefully",
        why: "Forgetting the square on $v$ is the single most frequent Ch. 6 calculation slip.",
      },
    ],
    quickCheck: {
      prompt:
        "A motor takes $250\\text{ J}$ electrical energy and lifts a crate gaining $150\\text{ J}$ GPE. What is its efficiency?",
      options: ["$40\\%$", "$60\\%$", "$100\\%$", "$167\\%$"],
      correctIndex: 1,
      explanation:
        "Efficiency $= (150 / 250) \\times 100\\% = 60\\%$. The remaining $100\\text{ J}$ dissipates thermally.",
    },
    secondCheck: {
      prompt:
        "A $2.0\\text{ kg}$ ball moves at $3.0\\text{ m/s}$. If its speed doubles to $6.0\\text{ m/s}$, what is its new kinetic energy?",
      options: ["$18\\text{ J}$", "$36\\text{ J}$", "$9.0\\text{ J}$", "$72\\text{ J}$"],
      correctIndex: 1,
      explanation:
        "$\\text{KE} = \\frac{1}{2}(2.0)(6.0)^2 = 36\\text{ J}$ (4 times the original $9.0\\text{ J}$!).",
    },
    examTip:
      "When equating falling height to speed ($\\frac{1}{2}mv^2 = mgh$), mass $m$ cancels out completely — giving $v = \\sqrt{2gh}$.",
  },
  "phys-ch7-resources": {
    studyListRef: "Subject 6 · Physics 0625 · Item 4 · p. 125–140",
    readingMinutes: 5,
    subTopics: [
      "Ch. 7 Energy resources · p. 125–140",
      "Renewable vs non-renewable fuels",
      "Non-solar origin: nuclear, geothermal, tidal",
      "Environmental, reliability & land-use trade-offs",
    ],
    intuition:
      "Sort every energy resource by two fast questions: will it run out on a human timescale (non-renewable vs renewable), and did its energy start at the Sun?",
    keyTerms: [
      { term: "Renewable resource", definition: "Replenished naturally at or faster than the rate it is used (solar, wind, hydro, tidal, geothermal)." },
      { term: "Non-solar sources", definition: "Geothermal (Earth's core), nuclear (uranium fission), and tidal (Moon's gravity)." },
      { term: "Nuclear fission", definition: "Splitting heavy uranium/plutonium nuclei to release thermal energy without CO₂ emissions." },
      { term: "Reliability / Intermittency", definition: "Whether electricity output is continuous on demand or depends on sun/wind weather." },
    ],
    doVsDont: [
      {
        dont: "Say 'nuclear and geothermal get energy from the Sun'",
        doInstead: "State geothermal, nuclear, and tidal do NOT originate from solar radiation",
        why: "Appears almost verbatim in Cambridge Paper 2 MCQs and short structured items.",
      },
      {
        dont: "Write 'solar is bad because it pollutes'",
        doInstead: "Solar emits zero greenhouse gases during operation, but output varies with cloud/night",
        why: "Evaluations need specific reliability, cost, or visual/land points.",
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
    secondCheck: {
      prompt: "What is the primary disadvantage of fossil fuels and nuclear power compared with wind/solar?",
      options: [
        "Both depend on daily weather",
        "Both are non-renewable; fossil fuels emit $CO_2$, nuclear leaves radioactive waste",
        "Both produce zero electrical power at night",
        "Both originate from solar radiation",
      ],
      correctIndex: 1,
      explanation:
        "Fossil fuels & uranium will eventually run out, with $CO_2$ warming from fossil combustion and long-lived radioactive waste from nuclear reactors.",
    },
    examTip:
      "For 3–4 mark evaluation questions, make one clear point on renewability, one on $CO_2$/waste, and one on reliability.",
  },
  "phys-ch8-workpower": {
    studyListRef: "Subject 6 · Physics 0625 · Item 5 · p. 141–154",
    readingMinutes: 5,
    subTopics: [
      "Ch. 8 Work and power · p. 141–154",
      "Work done W = F × d (J = N m)",
      "Power P = W / t = ΔE / t (Watt = J/s)",
      "Vertical lifting work W = mgh",
    ],
    intuition:
      "Physics only counts work when a force actually shifts an object along its line of push — holding a heavy bag motionless tires your arms, yet $d = 0$ means $W = 0\\text{ J}$.",
    keyTerms: [
      { term: "Work done (W)", definition: "Force × distance moved in the direction of the force (W = Fd, unit joule J)." },
      { term: "Power (P)", definition: "Rate of doing work or transferring energy (P = W / t, unit watt W = J/s)." },
      { term: "1 Watt (W)", definition: "1 joule of energy transferred per second (1 J/s)." },
      { term: "Vertical lift force", definition: "Minimum lifting force equals weight mg (mass × gravitational field strength)." },
    ],
    doVsDont: [
      {
        dont: "Keep time in minutes inside $P = W/t$",
        doInstead: "Convert minutes $\\times 60$ into seconds before dividing",
        why: "$1\\text{ W} = 1\\text{ J/s}$, never joules per minute.",
      },
      {
        dont: "Use mass in kg directly as Force in $W = Fd$",
        doInstead: "Compute weight $W = mg$ first ($g = 9.8\\text{ N/kg}$ on 2026 papers)",
        why: "Lifting a 20 kg crate vertically requires $20 \\times 9.8 = 196\\text{ N}$, not $20\\text{ N}$.",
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
    secondCheck: {
      prompt:
        "A student holds a $40\\text{ N}$ box stationary $1.2\\text{ m}$ above the floor for $10\\text{ s}$. How much mechanical work is done on the box during those 10 seconds?",
      options: ["$480\\text{ J}$", "$48\\text{ J}$", "$0\\text{ J}$", "$4.0\\text{ J}$"],
      correctIndex: 2,
      explanation:
        "Because the box moves zero distance while held stationary ($d = 0$), mechanical work done $W = 40 \\times 0 = 0\\text{ J}$.",
    },
    examTip:
      "Write $W = Fd$ and $P = W/t$ explicitly on separate lines to secure both method marks even if arithmetic slips.",
  },
  "bio-ch4-molecules": {
    studyListRef: "Subject 5 · Biology 0610 · Item 1 · p. 68–77",
    readingMinutes: 5,
    subTopics: [
      "Ch. 4 Biological molecules · p. 68–77",
      "Monomers: glucose, amino acids, fatty acids + glycerol",
      "Food tests: Iodine, Benedict's, Biuret, Ethanol, DCPIP",
      "DNA double helix & A–T / C–G base pairing",
    ],
    intuition:
      "Macromolecules are polymers assembled from small subunits like train carriages: glucose units link into starch/glycogen, amino acids fold into proteins, and 3 fatty acids join glycerol to form lipids.",
    keyTerms: [
      { term: "Iodine test", definition: "Tests for starch: brown/orange solution turns blue-black." },
      { term: "Benedict's test", definition: "Tests for reducing sugars WITH heating: blue turns green/orange/brick-red." },
      { term: "Biuret test", definition: "Tests for protein (cold): pale blue turns lilac/purple." },
      { term: "Complementary DNA bases", definition: "Adenine pairs with Thymine (A–T); Cytosine pairs with Guanine (C–G)." },
    ],
    doVsDont: [
      {
        dont: "Confuse Benedict's (heat needed) with Biuret (cold)",
        doInstead: "State exact colour shift AND whether heating in a water bath is needed",
        why: "Omitting 'heat' on Benedict's test drops a B1 mark automatically.",
      },
      {
        dont: "Write 'starch turns purple with Iodine'",
        doInstead: "Iodine turns brown → blue-black for starch; Biuret turns blue → purple/lilac for protein",
        why: "Mixing reagent colours is the #1 Ch. 4 mark killer.",
      },
    ],
    quickCheck: {
      prompt: "Which food test requires heating in a water bath and turns brick-red if positive?",
      options: ["Iodine test", "Biuret test", "Benedict's test", "Ethanol emulsion test"],
      correctIndex: 2,
      explanation:
        "Benedict's solution tests for reducing sugars (glucose/maltose) when heated, shifting blue → green/orange/brick-red.",
    },
    secondCheck: {
      prompt: "In a DNA molecule, $22\\%$ of bases are Cytosine (C). What percentage are Adenine (A)?",
      options: ["$22\\%$", "$28\\%$", "$44\\%$", "$78\\%$"],
      correctIndex: 1,
      explanation:
        "$\\text{C} = \\text{G} = 22\\%$, totalling $44\\%$. Remaining $56\\%$ is split equally between $\\text{A}$ and $\\text{T}$, so $\\text{A} = 28\\%$.",
    },
    examTip:
      "For ethanol emulsion lipid tests: shake with ethanol FIRST to dissolve lipid, THEN pour into cold water to form a white cloudy emulsion.",
  },
  "bio-ch5-enzymes": {
    studyListRef: "Subject 5 · Biology 0610 · Item 2 · p. 83–91",
    readingMinutes: 6,
    subTopics: [
      "Ch. 5 Enzymes · p. 83–91",
      "Biological catalysts & activation energy",
      "Specificity & complementary active site",
      "Temperature kinetic rise vs denaturation & pH effects",
    ],
    intuition:
      "An enzyme works like a 3D lock and key: raising temperature makes molecules collide faster until excessive heat melts the lock's keyway permanently.",
    keyTerms: [
      { term: "Biological catalyst", definition: "Protein that speeds up chemical reactions in living cells without being used up." },
      { term: "Active site", definition: "Specific 3D pocket on an enzyme complementary in shape to one substrate." },
      { term: "Denaturation", definition: "Permanent distortion of an enzyme's active site by extreme heat or extreme pH." },
      { term: "Optimum temperature/pH", definition: "Condition where enzyme-substrate collisions produce maximum reaction rate." },
    ],
    doVsDont: [
      {
        dont: "Write 'high temperature kills the enzyme'",
        doInstead: "Active site changes shape / denatures so substrate is no longer complementary",
        why: "Enzymes are protein molecules, not living cells — 'killed' scores 0 on 0610.",
      },
      {
        dont: "Skip collision theory on the rising curve",
        doInstead: "Higher kinetic energy → faster movement → more frequent effective collisions → more ESCs",
        why: "2–3 marks on curve questions reward kinetic collision wording.",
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
        "Thermal vibration breaks bonds maintaining 3D folding, permanently changing the active site so substrate binding fails.",
    },
    secondCheck: {
      prompt: "Which protease works best at acidic pH ~2 inside the human stomach?",
      options: ["Amylase", "Pepsin", "Trypsin", "Lipase"],
      correctIndex: 1,
      explanation:
        "Pepsin has an acidic optimum (~pH 2) matching stomach HCl, whereas trypsin and amylase operate near neutral/alkaline pH.",
    },
    examTip:
      "Always pair 'complementary shape' and 'enzyme-substrate complex' in enzyme mark-scheme answers.",
  },
  "bio-ch6-plant": {
    studyListRef: "Subject 5 · Biology 0610 · Item 3 · p. 98–116",
    readingMinutes: 6,
    subTopics: [
      "Ch. 6 Plant nutrition · p. 98–116",
      "Photosynthesis balanced & word equations",
      "Leaf tissue adaptations & stomata",
      "Limiting factors: light, CO₂, temperature",
      "Nitrate & magnesium ion roles",
    ],
    intuition:
      "A leaf is engineered like a paper-thin solar factory: top waxy cuticle stops drying out, tall palisade cells pack chloroplasts right under the top skin, and spongy air spaces + stomata let $CO_2$ diffuse fast.",
    keyTerms: [
      { term: "Photosynthesis", definition: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ using light energy absorbed by chlorophyll." },
      { term: "Palisade mesophyll", definition: "Tightly packed upper leaf cells containing maximum chloroplasts near light." },
      { term: "Limiting factor", definition: "Resource in shortest supply (light, CO₂, or temperature) capping photosynthesis rate." },
      { term: "Magnesium & Nitrate ions", definition: "Magnesium builds chlorophyll (deficiency → yellow leaves); Nitrate builds amino acids/proteins." },
    ],
    doVsDont: [
      {
        dont: "Omit the balancing '6's in symbol equations",
        doInstead: "$6CO_2 + 6H_2O \\xrightarrow{\\text{light, chlorophyll}} C_6H_{12}O_6 + 6O_2$",
        why: "Missing '6' coefficients loses the [A1] balancing mark.",
      },
      {
        dont: "Swap roles of nitrate and magnesium",
        doInstead: "Nitrate → amino acids/proteins (growth); Magnesium → chlorophyll molecule",
        why: "Mineral deficiency tables are tested almost every semester.",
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
        "Adding more light no longer lifts the rate on the plateau, proving another factor ($CO_2$ or temperature) caps the reaction.",
    },
    secondCheck: {
      prompt: "Before testing a variegated leaf with iodine for starch, why is it boiled in ethanol inside a hot water bath?",
      options: [
        "To kill soil bacteria on the leaf",
        "To remove green chlorophyll so the blue-black iodine colour change is visible",
        "To convert glucose into sucrose",
        "To open the stomata wider",
      ],
      correctIndex: 1,
      explanation:
        "Boiling first softens cell membranes, and warm ethanol dissolves green chlorophyll (away from open flames since ethanol is flammable).",
    },
    examTip:
      "On limiting factor graphs: rising slope = x-axis factor is limiting; flat plateau = a DIFFERENT factor (not the x-axis) is limiting.",
  },
  "bio-ch7-human": {
    studyListRef: "Subject 5 · Biology 0610 · Item 4 · p. 127–142",
    readingMinutes: 6,
    subTopics: [
      "Ch. 7 Human nutrition · p. 127–142",
      "Balanced diet & deficiency diseases (scurvy, rickets)",
      "Alimentary canal & mechanical vs chemical digestion",
      "Enzymes: amylase, pepsin, trypsin, lipase + bile",
      "Small intestine & villi absorption adaptations",
    ],
    intuition:
      "Chemical digestion uses enzymes like molecular scissors to chop large insoluble food polymers into tiny soluble molecules able to diffuse across the 1-cell-thick villi into capillaries and lacteals.",
    keyTerms: [
      { term: "Mechanical digestion", definition: "Breaking food into smaller pieces WITHOUT chemical change (teeth, stomach churning, bile emulsification)." },
      { term: "Bile", definition: "Alkaline fluid from liver (stored in gall bladder) that neutralises HCl and emulsifies fat droplets." },
      { term: "Maltase", definition: "Enzyme on epithelial membranes splitting maltose into absorbable glucose." },
      { term: "Villi & microvilli", definition: "Finger-like small-intestine projections giving huge surface area + thin walls + rich blood supply." },
    ],
    doVsDont: [
      {
        dont: "Call bile a digestive enzyme",
        doInstead: "State bile is alkaline (neutralises acid) and physically emulsifies fats to increase surface area for lipase",
        why: "Calling bile an enzyme forfeits marks on digestive chemistry items.",
      },
      {
        dont: "Give only 1 feature for villi questions",
        doInstead: "Large surface area (microvilli) + 1-cell thin wall + dense capillary network + lacteal for fatty acids",
        why: "4-mark villi adaptation questions require 3–4 structural points tied to diffusion speed.",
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
        "Emulsification breaks large lipid globules into tiny droplets, raising surface area for lipase while neutralising stomach acid.",
    },
    secondCheck: {
      prompt: "Deficiency of which vitamin causes bleeding gums (scurvy), and which causes soft bent bones (rickets)?",
      options: [
        "Vitamin A = scurvy; Iron = rickets",
        "Vitamin C = scurvy; Vitamin D (and Calcium) = rickets",
        "Vitamin D = scurvy; Vitamin C = rickets",
        "Fibre = scurvy; Protein = rickets",
      ],
      correctIndex: 1,
      explanation:
        "Lack of Vitamin C (citrus fruits) causes scurvy; lack of Vitamin D or calcium causes rickets.",
    },
    examTip:
      "Trace every nutrient's end product cleanly: starch → maltose → glucose; protein → amino acids; lipids → fatty acids + glycerol.",
  },
  "chem-ch3-bonding": {
    studyListRef: "Subject 7 · Chemistry 0620 · Item 1 · p. 49–71",
    readingMinutes: 6,
    subTopics: [
      "Ch. 3 Chemical bonding · p. 49–71",
      "Ionic lattices & electrostatic attraction",
      "Simple covalent molecules vs giant covalent (diamond, graphite, SiO₂)",
      "Metallic bonding & delocalised electron sea",
    ],
    intuition:
      "Atoms transfer electrons to form charged ions (ionic electrostatic grip) or share outer-shell pairs (covalent molecules or giant lattices); metals pool outer electrons into a mobile 'sea' around cations.",
    keyTerms: [
      { term: "Ionic bond", definition: "Strong electrostatic attraction between oppositely charged cations and anions." },
      { term: "Covalent bond", definition: "Shared pair of outer-shell electrons between non-metal atoms." },
      { term: "Giant covalent", definition: "Strong covalent bonds throughout a 3D network (high m.p., e.g. diamond & SiO₂)." },
      { term: "Delocalised electrons", definition: "Mobile outer electrons in graphite and metals enabling electrical conductivity." },
    ],
    doVsDont: [
      {
        dont: "Say 'diamond has strong intermolecular forces'",
        doInstead: "Diamond has strong covalent bonds throughout a giant structure needing high energy to break",
        why: "Simple covalent molecules have weak intermolecular forces; giant structures have no discrete molecules.",
      },
      {
        dont: "Say molten NaCl conducts via 'free electrons'",
        doInstead: "Molten/aqueous ionic compounds conduct because IONS are free to move",
        why: "Metals use electrons; electrolytes use mobile ions.",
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
        "In graphite each carbon uses 3 of 4 outer electrons in covalent bonds, leaving the 4th delocalised along hexagonal layers.",
    },
    secondCheck: {
      prompt: "Why are most metals malleable (able to be hammered into sheets)?",
      options: [
        "They contain weak intermolecular forces",
        "Layers of positive metal ions can slide over each other while delocalised electrons hold them together",
        "Covalent bonds break and evaporate",
        "Metal atoms contain zero neutrons",
      ],
      correctIndex: 1,
      explanation:
        "Uniform layers of cations slide over one another without shattering the metallic attraction provided by the electron sea.",
    },
    examTip:
      "In dot-and-cross diagrams: ionic = brackets + charges ($[Na]^+[Cl]^-$); covalent = overlapping outer shells only.",
  },
  "chem-ch4-formulae": {
    studyListRef: "Subject 7 · Chemistry 0620 · Item 1 · p. 75–97",
    readingMinutes: 5,
    subTopics: [
      "Ch. 4 Chemical formulae and equations · p. 75–97",
      "Valency & ionic charge balancing",
      "Word → symbol equations & state symbols (s, l, g, aq)",
      "Ionic equations & removing spectator ions",
    ],
    intuition:
      "Chemical equations conserve every atom across the arrow — balance compounds by multiplying front coefficients, never altering the subscript recipe inside a formula.",
    keyTerms: [
      { term: "State symbols", definition: "(s) solid, (l) liquid pure substance, (g) gas, (aq) dissolved in water." },
      { term: "Polyatomic ions", definition: "NO₃⁻, OH⁻, SO₄²⁻, CO₃²⁻, NH₄⁺ — use brackets if count > 1." },
      { term: "Ionic equation", definition: "Shows only reacting ions/species; unchanged (aq) spectator ions cancel out." },
      { term: "Stoichiometry", definition: "Whole-number ratio of reacting moles shown by front coefficients." },
    ],
    doVsDont: [
      {
        dont: "Change $H_2O$ to $H_2O_2$ to balance oxygen",
        doInstead: "Place whole-number multipliers in front ($2H_2 + O_2 \\rightarrow 2H_2O$)",
        why: "Altering subscripts changes the chemical identity completely.",
      },
      {
        dont: "Omit brackets around polyatomic ions like $Ca(NO_3)_2$",
        doInstead: "Wrap polyatomic groups in brackets whenever the subscript is 2 or more",
        why: "$CaNO_{32}$ is wrong because the 2 applies to the whole nitrate ion.",
      },
    ],
    quickCheck: {
      prompt: "What is the correct formula for aluminium sulfate ($Al^{3+}$ and $SO_4^{2-}$)?",
      options: ["$AlSO_4$", "$Al_2SO_4$", "$Al_2(SO_4)_3$", "$Al_3(SO_4)_2$"],
      correctIndex: 2,
      explanation:
        "Charge balance to $+6 / -6$ requires $2 \\times Al^{3+}$ and $3 \\times SO_4^{2-}$, written $Al_2(SO_4)_3$.",
    },
    secondCheck: {
      prompt: "What is the net ionic equation for ANY neutralisation between strong acid and strong alkali in water?",
      options: [
        "$Na^+ + Cl^- \\rightarrow NaCl$",
        "$H^+(aq) + OH^-(aq) \\rightarrow H_2O(l)$",
        "$2H^+ + O^{2-} \\rightarrow H_2O$",
        "$H_2 + O_2 \\rightarrow H_2O$",
      ],
      correctIndex: 1,
      explanation:
        "All soluble spectator ions cancel, leaving hydrogen ions + hydroxide ions forming liquid water.",
    },
    examTip:
      "Notice aqueous solutions get $(aq)$ whereas pure water gets $(l)$ — mixing $(l)$ and $(aq)$ loses the state-symbol mark.",
  },
  "chem-ch5-calc": {
    studyListRef: "Subject 7 · Chemistry 0620 · Item 2 · p. 101–123",
    readingMinutes: 7,
    subTopics: [
      "Ch. 5 Chemical calculations · p. 101–123",
      "Relative formula mass Mr & Avogadro mole n = m / Mr",
      "Molar gas volume (24 dm³ at r.t.p.)",
      "Concentration n = cV (dm³) & empirical formula",
      "Percentage yield & limiting reactant",
    ],
    intuition:
      "One mole is simply a chemist's packet of $6.02 \\times 10^{23}$ particles whose mass in grams matches $A_r$ or $M_r$, or $24\\text{ dm}^3$ if it's any gas at room temperature and pressure.",
    keyTerms: [
      { term: "Mole formula (mass)", definition: "n = mass (g) ÷ Mr (g/mol)." },
      { term: "Concentration (c)", definition: "n = c × V, where V MUST be in dm³ (cm³ ÷ 1000)." },
      { term: "Molar gas volume", definition: "1 mole of ANY gas occupies 24 dm³ (24,000 cm³) at r.t.p." },
      { term: "Limiting reactant", definition: "Reactant completely used up first, capping the maximum product yield." },
    ],
    doVsDont: [
      {
        dont: "Keep $cm^3$ directly in $n = cV$",
        doInstead: "Divide $cm^3$ by $1000$ to get $dm^3$ first",
        why: "$c$ is in $\\text{mol/dm}^3$, so $25\\text{ cm}^3 = 0.025\\text{ dm}^3$.",
      },
      {
        dont: "Assume the larger reactant mass is in excess",
        doInstead: "Convert BOTH masses to moles and divide by equation coefficients",
        why: "Low-$M_r$ gases or reactants can have far more moles despite smaller mass.",
      },
    ],
    quickCheck: {
      prompt: "How many moles are present in $500\\text{ cm}^3$ of $0.20\\text{ mol/dm}^3$ $HCl$?",
      options: ["$100\\text{ mol}$", "$0.10\\text{ mol}$", "$0.40\\text{ mol}$", "$2.5\\text{ mol}$"],
      correctIndex: 1,
      explanation:
        "Volume $= 500/1000 = 0.50\\text{ dm}^3$. Moles $n = c \\times V = 0.20 \\times 0.50 = 0.10\\text{ mol}$.",
    },
    secondCheck: {
      prompt: "What volume does $0.25\\text{ mol}$ of carbon dioxide gas occupy at room temperature and pressure?",
      options: ["$6.0\\text{ dm}^3$", "$24\\text{ dm}^3$", "$96\\text{ dm}^3$", "$11\\text{ dm}^3$"],
      correctIndex: 0,
      explanation:
        "Volume $= \\text{moles} \\times 24\\text{ dm}^3 = 0.25 \\times 24 = 6.0\\text{ dm}^3$.",
    },
    examTip:
      "Always write $n = m/M_r$ and intermediate unrounded moles cleanly — Cambridge gives [M1] for each correct stage.",
  },
  "comb-p2-work": {
    studyListRef: "Subject 3 · Combined Sci 0653 · Physics P-2 (L2.1–2.5) · p. 556–580",
    readingMinutes: 5,
    subTopics: [
      "Physics P-2: Work and Power (Lessons 2.1–2.5)",
      "Coursebook p. 556–580",
      "Mechanical work W = Fd & KE / GPE",
      "Power P = ΔE / t & efficiency",
    ],
    intuition:
      "Combined Science P-2 links how much force times distance transfers energy ($W = Fd$) with how fast a machine performs that transfer ($P = E/t$).",
    keyTerms: [
      { term: "Work done (J)", definition: "Force (N) × distance moved along force direction (m)." },
      { term: "Power (W)", definition: "Energy transferred per second (E / t); 1 kW = 1000 W." },
      { term: "Efficiency (%)", definition: "(Useful power or energy out ÷ total in) × 100%." },
      { term: "Sankey arrow width", definition: "Proportional to amount of energy flowing in each store." },
    ],
    doVsDont: [
      {
        dont: "Mix Joules (work) with Watts (power)",
        doInstead: "Use J for Work & Energy; W (J/s) for Power",
        why: "Wrong unit symbol loses the final accuracy mark.",
      },
      {
        dont: "Plug kW directly without multiplying by 1000",
        doInstead: "Convert $2.5\\text{ kW} = 2500\\text{ W}$ at the top of working",
        why: "Unit prefix conversion slips are the #1 P-2 error.",
      },
    ],
    quickCheck: {
      prompt: "How much energy is transferred by a $2.0\\text{ kW}$ kettle running for $30\\text{ s}$?",
      options: ["$60\\text{ J}$", "$60\\,000\\text{ J}$", "$15\\text{ J}$", "$6000\\text{ J}$"],
      correctIndex: 1,
      explanation:
        "$P = 2.0\\text{ kW} = 2000\\text{ W}$. $E = P \\times t = 2000 \\times 30 = 60\\,000\\text{ J}$.",
    },
    secondCheck: {
      prompt: "A motor lifts a $50\\text{ N}$ load vertically by $4.0\\text{ m}$ in $5.0\\text{ s}$. What is its useful power?",
      options: ["$200\\text{ W}$", "$40\\text{ W}$", "$1000\\text{ W}$", "$2.5\\text{ W}$"],
      correctIndex: 1,
      explanation:
        "Work $W = 50 \\times 4.0 = 200\\text{ J}$; Power $P = 200 / 5.0 = 40\\text{ W}$.",
    },
    examTip:
      "Double-check kW → W ($\\times 1000$) and minutes → seconds ($\\times 60$) before touching your calculator.",
  },
  "comb-b45-bio": {
    studyListRef: "Subject 3 · Combined Sci 0653 · B-4 (L4.1–4.2) & B-5 (L5.1–5.3) · p. 42–52, p. 54–72",
    readingMinutes: 6,
    subTopics: [
      "B-4 Enzymes Lesson 4.1–4.2 (p. 42–52)",
      "B-5 Plant Nutrition Lesson 5.1–5.3 (p. 54–72)",
      "Enzyme specificity & denaturation",
      "Leaf layers, photosynthesis & limiting factors",
    ],
    intuition:
      "B-4 and B-5 cover two connected engines of life: enzymes inside cells driving metabolic reactions cleanly, and leaf chloroplasts capturing sunlight + $CO_2$ to synthesize glucose.",
    keyTerms: [
      { term: "Active site", definition: "Complementary pocket on an enzyme that binds a specific substrate." },
      { term: "Denatured", definition: "Heat or wrong pH permanently changes active site shape." },
      { term: "Palisade mesophyll", definition: "Upper leaf tissue packed with chloroplasts for light capture." },
      { term: "Stomata & Guard cells", definition: "Lower-surface pores allowing CO₂ in and O₂ / water vapour out." },
    ],
    doVsDont: [
      {
        dont: "Write 'enzymes die at high temperatures'",
        doInstead: "Enzymes denature — their active site changes shape permanently",
        why: "0653 mark schemes follow identical strict biology terminology to 0610.",
      },
      {
        dont: "Say palisade cells are on the bottom of the leaf",
        doInstead: "Palisade cells sit near the UPPER surface under a thin transparent epidermis",
        why: "Top position maximises sunlight capture before light scatters.",
      },
    ],
    quickCheck: {
      prompt: "Why does pepsin work fast at pH 2 in the stomach yet stop working at pH 8?",
      options: [
        "pH 2 is optimal; pH 8 denatures pepsin by changing its active site shape",
        "Pepsin gets dissolved at pH 8",
        "pH 8 freezes substrate molecules",
        "Stomach acid is an enzyme",
      ],
      correctIndex: 0,
      explanation:
        "Extreme alkaline pH 8 breaks bonds holding pepsin's active site together, so substrate binding stops.",
    },
    secondCheck: {
      prompt: "Which tissue transports water up from roots into leaf cells for photosynthesis?",
      options: ["Phloem", "Xylem", "Cuticle", "Guard cells"],
      correctIndex: 1,
      explanation:
        "Xylem vessels transport water and dissolved mineral ions upward from roots to mesophyll cells.",
    },
    examTip:
      "Know both B-4 enzyme graph labels AND B-5 leaf cross-section parts (waxy cuticle, upper epidermis, palisade, spongy, xylem/phloem, stomata).",
  },
  "comb-c34-chem": {
    studyListRef: "Subject 3 · Combined Sci 0653 · C3 (L1–3) & C4 (L1–2) · p. 303–320, p. 328–338",
    readingMinutes: 6,
    subTopics: [
      "C3 Stoichiometry Lesson 1–3 (p. 303–320)",
      "C4 Electrochemistry Lesson 1–2 (p. 328–338)",
      "Formulae, balancing & relative formula mass Mr",
      "Molten & aqueous electrolysis (PANIC / OILRIG)",
    ],
    intuition:
      "C3 teaches exact chemical accounting ($M_r$ and balanced equations), while C4 uses electricity inside a molten or aqueous electrolyte to pull positive cations to the negative cathode and negative anions to the positive anode.",
    keyTerms: [
      { term: "PANIC", definition: "Positive Anode (attracts anions, oxidation); Negative Is Cathode (attracts cations, reduction)." },
      { term: "Electrolyte", definition: "Molten or aqueous ionic compound whose free mobile ions carry charge." },
      { term: "Molten PbBr₂ products", definition: "Silvery lead forms at cathode; brown bromine vapour at anode." },
      { term: "Relative formula mass (Mr)", definition: "Sum of Ar values of all atoms in a chemical formula." },
    ],
    doVsDont: [
      {
        dont: "Write 'electrons flow through the liquid electrolyte'",
        doInstead: "Electrons flow through external wires; IONS move through the electrolyte",
        why: "Conduction mechanism contrast between wire vs liquid is heavily tested in C4.",
      },
      {
        dont: "Swap anode and cathode charges",
        doInstead: "Use PANIC: Anode is Positive (+), Cathode is Negative (−)",
        why: "Swapping electrodes reverses every electrolysis product answer.",
      },
    ],
    quickCheck: {
      prompt: "What is formed at each electrode during electrolysis of molten lead(II) bromide?",
      options: [
        "Cathode: bromine vapour · Anode: silvery lead",
        "Cathode: silvery lead · Anode: brown bromine gas",
        "Cathode: hydrogen · Anode: oxygen",
        "Nothing forms because molten ions cannot move",
      ],
      correctIndex: 1,
      explanation:
        "Positive $Pb^{2+}$ ions move to the negative cathode (gain $e^-$ → lead); negative $Br^-$ ions move to the positive anode (lose $e^-$ → bromine).",
    },
    secondCheck: {
      prompt: "Calculate the relative formula mass ($M_r$) of $CaCO_3$ ($Ca=40, C=12, O=16$).",
      options: ["$68$", "$84$", "$100$", "$116$"],
      correctIndex: 2,
      explanation:
        "$M_r = 40 + 12 + (3 \\times 16) = 40 + 12 + 48 = 100$.",
    },
    examTip:
      "Memorize PANIC + molten $PbBr_2$ vs concentrated aqueous $NaCl$ ($H_2$ at cathode, $Cl_2$ at anode) — C4 repeats this exact pair!",
  },
};
