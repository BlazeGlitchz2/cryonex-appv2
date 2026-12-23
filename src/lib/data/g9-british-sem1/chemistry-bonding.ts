import type { ChemistryStep } from "./chemistry-guided-types";

// References are printed pages of the assigned Harwood, Lodge & Millington fifth edition.
export const bondingSteps: ChemistryStep[] = [
  {
    id: "bond-sharing",
    title: "Count the shared pairs in a molecule",
    goal: "Draw an outer-shell dot-and-cross diagram and account for every electron.",
    pages: "pp. 49–55",
    diagram: "bond-covalent",
    explanation: [
      { heading: "One type of atom or more?", body: "O₂ is a molecule but also an element: both atoms are oxygen. H₂O is a compound: its different elements are chemically bonded in a fixed ratio. Water mixed with oxygen is a mixture: the amounts can vary and the substances can be separated physically." },
      { heading: "What goes in the overlap?", body: "A single covalent bond is one pair of electrons shared by two atoms. Both positive nuclei attract the shared electrons. Draw the outer electrons of one atom as dots and the other’s as crosses: they are all electrons. A pair outside an overlap belongs to just one atom; it is a lone pair." },
      { heading: "Check each shell", body: "In these simple molecules, H counts 2 electrons in its full shell. C, N, O and Cl each count 8, including every shared pair touching that atom. O=O has two shared pairs; N≡N has three. One line in a displayed formula stands for two electrons, not one." },
    ],
    worked: {
      prompt: "Build NH₃ from a nitrogen atom with five outer electrons and three H atoms with one each. What should be on your diagram?",
      steps: [
        "Start with eight electrons in total: five dots from N and three crosses from the H atoms.",
        "Put N in the middle. Place a dot and a cross in each of the three N–H overlaps. That uses six electrons.",
        "Place the remaining two dots together on N, outside the overlaps. N now counts eight electrons; each H counts two.",
      ],
      answer: "Three single N–H bonds and one lone pair on N. The drawing contains eight distinct outer electrons.",
    },
    check: {
      prompt: "Each oxygen contributes six outer electrons to O₂. After drawing its double bond, what belongs outside the overlap?",
      choices: ["One lone pair on each O", "Two lone pairs on each O", "Four lone pairs on each O"],
      correct: 1,
      feedback: [
        "One pair on each O accounts for only four of the eight electrons left after drawing the bond.",
        "Yes. Of 12 outer electrons, four are in the double bond. The remaining eight make two lone pairs on each O.",
        "That would put 16 electrons outside the bond alone. There are only 12 outer electrons altogether.",
      ],
    },
    takeaway: "Count shared electrons once for the entire drawing, but count the shared pair towards both atoms’ shells.",
  },
  {
    id: "bond-molecules",
    title: "What pulls apart when a substance boils?",
    goal: "Distinguish the bonds inside a molecule from the attractions between molecules.",
    pages: "pp. 55–56",
    diagram: "bond-covalent",
    explanation: [
      { heading: "Zoom in twice", body: "Inside one CO₂ molecule, the atoms are joined by strong covalent bonds: O=C=O. Zoom out to see a neighbour. The attraction across the gap from one molecule to the next is an intermolecular force. It is much weaker than a C=O bond." },
      { heading: "Follow the molecules", body: "Heating a simple molecular substance can move its molecules further apart without pulling the atoms apart. Relatively little energy is needed to overcome the weak intermolecular forces, so melting and boiling points are generally low. Pure substances such as methane have no mobile ions or delocalised electrons to carry current." },
    ],
    worked: {
      prompt: "At ordinary atmospheric pressure, a piece of dry ice changes straight to CO₂ gas. Are fewer C=O bonds present in the gas made from it?",
      steps: [
        "Pick one molecule in the solid. Its carbon atom has a double bond to each of its two oxygen atoms.",
        "Follow it into the gas. It has moved away from neighbours but is still O=C=O.",
        "The change from solid straight to gas is sublimation. Energy overcomes attractions between molecules, not their internal bonds.",
      ],
      answer: "No. Each molecule still has two C=O double bonds; only the separation between molecules has changed.",
    },
    check: {
      prompt: "Pure liquid bromine boils. Which description fits the vapour just above the liquid?",
      choices: ["Individual Br atoms: the Br–Br bonds broke.", "Br⁺ and Br⁻ ions: the electron pairs transferred.", "Br₂ molecules: they moved apart without breaking their bonds."],
      correct: 2,
      feedback: [
        "Splitting a Br₂ molecule would be a chemical change. Boiling separates one Br₂ molecule from another.",
        "Boiling does not transfer electrons between bromine atoms or make ions.",
        "Yes. Each molecule remains Br₂. It is the forces between neighbouring molecules that are overcome.",
      ],
    },
    takeaway: "For a simple molecular substance, say which attraction is overcome and where it acts: between molecules.",
  },
  {
    id: "bond-transfer",
    title: "Where does an ion’s charge come from?",
    goal: "Track transferred electrons, assign charges and distinguish the transfer from the bond.",
    pages: "pp. 57–60",
    diagram: "bond-ionic",
    explanation: [
      { heading: "Keep the nucleus still", body: "A neutral atom has equal numbers of positive protons and negative electrons. If sodium loses one electron, its 11 protons now outnumber its 10 electrons: Na⁺. Chlorine gains that electron: 17 protons and 18 electrons give Cl⁻. No protons have moved." },
      { heading: "First transfer, then attraction", body: "Transfer produces a positive ion (cation) and a negative ion (anion). The ionic bond is the strong electrostatic attraction between oppositely charged ions. In a dot-and-cross diagram draw the ions separately in brackets, with charges outside. The negative ion’s outer shell shows where the transferred electrons came from." },
    ],
    worked: {
      prompt: "A magnesium atom has shells 2,8,2. Fluorine has 2,7. How many fluorine atoms gain electrons from one Mg atom?",
      steps: [
        "Mg loses its two outer electrons and becomes Mg²⁺ with shells 2,8.",
        "Each F needs one electron to complete its outer shell. Two F atoms each gain one and become two F⁻ ions, each with shells 2,8.",
        "Check the charges: (+2) + (−1) + (−1) = 0. Each fluoride ion has seven original outer electrons and one from Mg.",
      ],
      answer: "Two fluorine atoms. The ion ratio is 1 Mg²⁺ to 2 F⁻, so the formula is MgF₂.",
    },
    check: {
      prompt: "Sodium has shells 2,8,1 and sulfur has 2,8,6. Which transfer gives all the resulting ions full outer shells?",
      choices: ["Two Na atoms each lose one electron to one S atom.", "One Na atom loses two electrons to one S atom.", "One S atom loses two electrons to two Na atoms."],
      correct: 0,
      feedback: [
        "Yes. The two Na⁺ ions each have shells 2,8. The S²⁻ ion has 2,8,8, and the three charges add to zero.",
        "One Na atom has only one electron in its outer shell. Two separate Na atoms supply the two required electrons.",
        "S needs to gain two electrons to complete its outer shell, not lose them. Sodium loses its outer electron.",
      ],
    },
    takeaway: "Losing negative charge makes an ion positive. Gaining negative charge makes it negative.",
  },
  {
    id: "bond-lattice",
    title: "Why does a salt conduct only in certain states?",
    goal: "Use a repeating lattice and the movement of its ions to explain properties.",
    pages: "pp. 59–60, 62; practice p. 71",
    diagram: "bond-ionic",
    explanation: [
      { heading: "A crystal, not a packet of molecules", body: "Solid NaCl contains a repeating three-dimensional arrangement of oppositely charged ions: a giant ionic lattice. NaCl gives the ion ratio, not a separate NaCl molecule. Strong attractions extend throughout the lattice, so melting requires a lot of energy." },
      { heading: "Fixed is not the same as uncharged", body: "In a solid, the ions vibrate about fixed positions; they cannot flow through the crystal. When the salt melts, or when a soluble salt dissolves in water, the ions are free to move and can carry electric current. The charge carriers are ions, not electrons." },
      { heading: "Why a crystal can crack", body: "If a force shifts one layer of the crystal, like charges can line up. Those ions repel, splitting the crystal. Strong attractions and brittleness are compatible: strength describes the original arrangement; repulsion explains the crack after the shift." },
    ],
    worked: {
      prompt: "A sample of potassium bromide does not conduct as a solid. It conducts when molten, then stops again when it cools and solidifies. Have its charges disappeared?",
      steps: [
        "Track a K⁺ ion. It is charged in all three observations.",
        "In the melt, K⁺ and Br⁻ ions can move through the sample when a voltage is applied.",
        "After freezing, the same ions are fixed in a new solid lattice. They can no longer transport charge through the sample.",
      ],
      answer: "The charges never disappear. Conductivity changes because the ions are mobile only in the melt during this test.",
    },
    check: {
      prompt: "A student says water makes solid NaCl conduct by creating charged particles. What correction is needed?",
      choices: ["Water releases mobile electrons from the sodium metal in salt.", "The solid already contains ions; dissolving frees them to move.", "The salt remains in fixed layers and water pushes charge through them."],
      correct: 1,
      feedback: [
        "There is no sodium metal in NaCl. The moving particles in its solution are ions.",
        "Yes. Na⁺ and Cl⁻ already existed in the crystal. It is their mobility in the solution that changes.",
        "A dissolved salt no longer has a fixed lattice. The ions move through the solution.",
      ],
    },
    takeaway: "For a current to flow, charged particles must be able to travel. Solid NaCl has charged ions, but they cannot travel through the crystal.",
  },
  {
    id: "bond-networks",
    title: "Same carbon atoms, different materials",
    goal: "Explain hardness, sliding and conductivity from the pattern of covalent bonds.",
    pages: "pp. 63–64; practice pp. 66, 71",
    diagram: "bond-structures",
    explanation: [
      { heading: "Diamond: four neighbours", body: "Each carbon forms four strong covalent bonds in a tetrahedral arrangement. The bonds continue in three dimensions: there are no separate diamond molecules. Deforming the network means breaking strong bonds. Diamond is very hard and lacks mobile electrons to conduct electricity." },
      { heading: "Graphite: three neighbours", body: "Each carbon bonds to three others in a sheet of hexagons. The fourth outer electron is delocalised: it can move along the sheet and carry charge. Attractions between sheets are weak, so whole sheets can slide while the strong bonds within them stay intact." },
      { heading: "Quartz is a network too", body: "In silicon(IV) oxide, each Si bonds to four O atoms, and each O links two Si atoms. SiO₂ gives a ratio, not a little O=Si=O molecule. Its strong three-dimensional network explains its hardness and high melting point. It has no mobile charge carriers." },
    ],
    worked: {
      prompt: "Why does a pencil leave graphite on paper without the graphite’s carbon network falling apart into individual atoms?",
      steps: [
        "Trace three bonds from a carbon atom. Those strong bonds stay inside its sheet.",
        "Pressing the pencil against paper makes neighbouring sheets slide past one another; weak attractions between sheets can be overcome.",
        "Small pieces of the sheets rub off onto the paper. The carbon atoms in each piece remain bonded.",
      ],
      answer: "Writing separates layers at weak attractions; it does not require breaking the strong covalent bonds throughout each layer.",
    },
    check: {
      prompt: "A pure solid is hard, does not conduct electricity and contains silicon and oxygen in a 1:2 ratio. Which model fits all three clues?",
      choices: ["Separate SiO₂ molecules with weak attractions between them", "Layers of silicon and oxygen with a mobile electron per atom", "A three-dimensional Si–O network with no mobile charge carriers"],
      correct: 2,
      feedback: [
        "Weak attractions between independent molecules would not explain a hard giant solid. The ratio alone does not show molecules.",
        "Mobile electrons would allow the solid to conduct, which conflicts with the observation.",
        "Yes. Strong covalent bonds throughout the Si–O network explain hardness, and there are no mobile charge carriers to conduct current.",
      ],
    },
    takeaway: "Ask what must move: sliding graphite sheets is easy; breaking the covalent network is not.",
  },
  {
    id: "bond-metals",
    title: "How can a wire bend and still conduct?",
    goal: "Name the charge carrier in a metal and explain why its shape can change.",
    pages: "pp. 65–68; practice p. 71",
    diagram: "bond-structures",
    explanation: [
      { heading: "Two parts to the metal model", body: "A solid metal contains a regular lattice of positive metal ions and delocalised outer electrons. Delocalised means not tied to one ion. Metallic bonding is the electrostatic attraction between the positive ions and those electrons." },
      { heading: "Bending is different from conducting", body: "During bending, layers of ions can slide while their attraction to the surrounding electrons remains. A malleable metal can be shaped into sheets; a ductile one can be drawn into wire. During electrical conduction, it is electrons that move through the metal, not the positive ions." },
    ],
    worked: {
      prompt: "A copper strip is bent into a curve, not snapped. It still lights a lamp when connected in a complete circuit. Explain both observations.",
      steps: [
        "For bending, follow a layer of positive ions. It shifts relative to the next layer, but the attraction to delocalised electrons still holds the piece together.",
        "For the circuit, follow the electrons instead. They can move through the solid strip when a voltage is applied.",
      ],
      answer: "Sliding layers explain the change of shape. Mobile delocalised electrons explain the current in the bent strip.",
    },
    check: {
      prompt: "Solid copper and molten NaCl both conduct. Which particles carry current in each?",
      choices: ["Delocalised electrons in copper; mobile ions in molten NaCl", "Positive ions in copper; delocalised electrons in molten NaCl", "Delocalised electrons in both materials"],
      correct: 0,
      feedback: [
        "Yes. A solid metal conducts without its ions travelling through it. The molten salt conducts because its ions can travel.",
        "This reverses the carriers. Copper’s ions occupy lattice sites during conduction; salt ions are mobile in the melt.",
        "The melt contains Na⁺ and Cl⁻, not a sea of delocalised electrons.",
      ],
    },
    takeaway: "For any conductivity question, finish the sentence: the moving charge carriers are ____.",
  },
];
