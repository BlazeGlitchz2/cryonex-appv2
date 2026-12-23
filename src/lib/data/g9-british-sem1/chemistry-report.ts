export const CHEMISTRY_REPORT = [
  {
    id: "particles", title: "Particles & states", takeaway: "What changes when ice melts? The particles stay the same. Their arrangement and movement change.",
    notes: [
      ["Solid", "Particles are close and vibrate around fixed positions. A solid keeps its shape and volume. A crystalline solid has a regular lattice; not all solids do."],
      ["Liquid", "Particles are close but can slide past each other. A liquid flows and takes the shape of its container. Its volume stays about the same."],
      ["Gas", "Particles are far apart and move rapidly in random directions. A gas fills the available space and can be compressed because there is room between the particles."],
      ["Heat & changes of state", "Heating normally increases average particle kinetic energy. At the melting or boiling point of a pure substance, added energy overcomes attractions instead of increasing temperature until the phase change finishes. The reverse changes are freezing and condensation."],
      ["Skip the liquid", "Dry ice (CO₂) changes straight from solid to gas: sublimation. Frost can form when water vapour goes straight to solid: deposition."],
      ["Why ice floats", "In ice, water molecules form an open arrangement. The same mass takes up more space than in liquid water, making ice less dense."],
    ],
  },
  {
    id: "bonding", title: "Bonding & structure", takeaway: "Why is diamond hard while graphite slides? Look at how carbon atoms are connected.",
    notes: [
      ["Ionic", "In a typical metal–non-metal compound, electrons transfer. Metal atoms lose electrons to form positive ions; non-metal atoms gain them to form negative ions. Strong attraction holds the giant ionic lattice together, as in NaCl. This takes a lot of energy to melt. It conducts when molten or dissolved because the ions can move, but not when solid."],
      ["Simple molecular", "Non-metal atoms share pairs of electrons. Methane (CH₄), water (H₂O) and ammonia (NH₃) have strong covalent bonds inside molecules. Melting or boiling usually overcomes the much weaker forces between molecules, not the bonds inside them. Simple molecular substances typically have low melting and boiling points and do not conduct in pure form."],
      ["Giant covalent", "In diamond each carbon bonds to four others in a rigid 3D network. In graphite each carbon bonds to three others in a sheet. Weak attractions between sheets let them slide; delocalised electrons carry charge along the sheets."],
      ["The full-shell model", "A full outer shell helps predict many simple ions and covalent structures. It is a model for common cases, not a rule that every compound obeys."],
    ],
  },
  {
    id: "formulae", title: "Formulae & equations", takeaway: "Subscripts tell you what a substance is. Coefficients tell you how many units of it take part.",
    notes: [
      ["Molecular vs empirical formula", "Propene’s molecular formula C₃H₆ gives the actual atom counts. Its empirical formula CH₂ gives the simplest whole-number ratio. From masses, divide each element’s mass by its relative atomic mass. Divide the mole amounts by the smallest, then scale to whole numbers if needed."],
      ["Writing ionic formulae", "One Ca²⁺ needs two NO₃⁻ ions: (+2) + 2(−1) = 0. Write Ca(NO₃)₂. Use brackets around a polyatomic ion when there is more than one of it."],
      ["Balancing equations", "Start with Mg + O₂ → MgO. Put 2 before MgO to match the two oxygen atoms, then 2 before Mg to match magnesium. The final equation is 2Mg + O₂ → 2MgO. Each side now has two Mg and two O atoms."],
    ],
  },
  {
    id: "moles", title: "Moles & calculations", takeaway: "Convert to moles → use the equation’s ratio → convert to the requested unit.",
    notes: [
      ["What a mole counts", "One mole contains about 6.02 × 10²³ specified particles. About 12 g of carbon-12 contains one mole of carbon atoms."],
      ["From mass", "n = m ÷ M: divide mass in g by molar mass in g/mol. Add the relative atomic masses to find Mᵣ. Mᵣ has no units, but has the same numerical value as molar mass in g/mol."],
      ["From gas volume", "At room temperature and pressure, n = V ÷ 24 when volume is in dm³, or V ÷ 24,000 when it is in cm³. Example: 120 cm³ ÷ 24,000 cm³/mol = 0.0050 mol."],
      ["From concentration", "c = n ÷ V with concentration in mol/dm³. Divide cm³ by 1,000 to get dm³. Example: 0.020 mol in 100 cm³ is 0.020 ÷ 0.100 = 0.20 mol/dm³."],
      ["Worked reaction", "How much MgO comes from 4.8 g Mg with excess oxygen? Use Aᵣ(Mg) = 24 and Aᵣ(O) = 16. First, 4.8 ÷ 24 = 0.20 mol Mg. The equation 2Mg + O₂ → 2MgO gives a 1:1 Mg-to-MgO ratio. Finally, 0.20 × 40 = 8.0 g MgO."],
    ],
  },
  {
    id: "energy", title: "Energy changes", takeaway: "Check where energy goes. A warmer test tube means energy moved to the surroundings.",
    notes: [
      ["Exothermic", "Energy transfers to the surroundings, which warm up. Products are lower in energy than reactants; ΔH is negative."],
      ["Endothermic", "Energy transfers from the surroundings, which cool down. Products are higher in energy than reactants; ΔH is positive."],
      ["Breaking and making bonds", "Breaking bonds costs energy; making bonds releases it. Estimate ΔH as energy to break the bonds minus energy released forming the new bonds. An exothermic reaction still has an activation energy barrier."],
    ],
  },
  {
    id: "electrolysis", title: "Electrolysis & redox", takeaway: "In electrolysis, mobile ions carry charge through the electrolyte. What forms depends on whether it’s molten or contains water.",
    notes: [
      ["Cathode (−): reduction", "Positive ions move to the cathode and can gain electrons. In molten lead(II) bromide: Pb²⁺ + 2e⁻ → Pb."],
      ["Anode (+): oxidation", "Negative ions move to the anode and can lose electrons. In molten lead(II) bromide: 2Br⁻ → Br₂ + 2e⁻."],
      ["Aqueous solutions: inert electrodes", "Water can take part. For typical IGCSE examples, a metal less reactive than hydrogen (like copper) is deposited at the cathode; otherwise hydrogen forms. At the anode, concentrated sodium chloride solution gives chlorine, but dilute sodium chloride solution gives oxygen. Check the concentration and electrode material before applying those examples."],
      ["OIL RIG", "Oxidation Is Loss; Reduction Is Gain (of electrons). Oxidation number rises in oxidation and falls in reduction. In oxygen-transfer examples, gaining oxygen is oxidation and losing oxygen is reduction. Both happen together in a redox reaction."],
    ],
  },
  {
    id: "practical", title: "Graphs & exam skills", takeaway: "A graph shows the trend. An exam answer does exactly what the command word asks.",
    notes: [
      ["Axes and scale", "Usually put what you change on the horizontal axis and what you measure on the vertical axis. Include quantity and units: Time / s and Volume / cm³, for example. Use equal steps and choose a scale like 0.25, 0.5, 1 or 2 units per large square when it fits."],
      ["Getting a best fit", "Plot small crosses. Use a straight best-fit line or a smooth curve as appropriate, not a zigzag between points unless requested. Plot an anomalous point but don’t let a clear anomaly pull the fit away from the trend."],
      ["State / Give", "Give the fact directly: ‘The product at the cathode is hydrogen.’"],
      ["Explain", "Connect the reason to the result: ‘Molten sodium chloride conducts because its ions can move and carry charge.’"],
      ["Sketch", "Show the general shape and key labels. Add numbers if the question asks for them."],
    ],
  },
  {
    id: "routine", title: "Six-step study routine", takeaway: "Try short, spaced sessions where you recall the answer before looking. Next-day review is a useful prompt, not a deadline.",
    notes: [
      ["1. Work during the lesson", "Fill in key equations and predict why things happen instead of only copying notes."],
      ["2. Recall the next day", "Close the notes. Recall two ideas and solve one short problem, then check. Return to your mistakes after a few days. There is no universal ‘lose 90% after 24 hours’ rule."],
      ["3. Climb the topical ladder", "Start with one skill, build up to multi-step past-paper questions, then mix topics."],
      ["4. Get feedback", "Show your working to a teacher or compare it with a mark scheme. Note whether the error was method, words, units or arithmetic."],
      ["5. Mix old and new", "Try a cumulative check roughly once a month. Include an old mistake and something new."],
      ["6. Try a timed paper", "Practise at the real paper length. If time allows, leave 5–10 minutes to check units, significant figures and unanswered parts."],
    ],
  },
] as const;

export const CHEMISTRY_REPORT_CHECKS = [
  ["Why can a gas be compressed?", "Its particles are far apart and can be pushed closer together without shrinking the particles themselves."],
  ["Why does graphite conduct while diamond doesn’t?", "Graphite has mobile delocalised electrons along the sheets. Diamond has no mobile charge carriers in its normal pure form."],
  ["What is the empirical formula of C₄H₈?", "CH₂. Divide both subscripts by their highest common factor, 4."],
  ["How many moles are in 150 cm³ of gas at r.t.p.?", "150 ÷ 24,000 = 0.00625 mol."],
  ["The surroundings got warmer. What sign is ΔH?", "Negative. The reaction transferred energy to the surroundings."],
  ["What forms at the cathode in concentrated sodium chloride solution?", "Hydrogen with inert electrodes. Water can take part; the product is not sodium."],
  ["What extra work does ‘explain’ require?", "Link a reason to a result. Don’t just report what you saw."],
  ["Before rereading, how can you turn revision into active recall?", "Close the notes, answer a question from memory, then check your answer and revisit mistakes later."],
] as const;
