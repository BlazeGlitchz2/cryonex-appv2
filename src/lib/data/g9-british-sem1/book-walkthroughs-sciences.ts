export interface BookSectionExample {
  question: string;
  solution: string;
}

export interface BookSectionNote {
  section: string;
  pages?: string;
  summary: string;
  keyIdeas: string[];
  miniExample?: BookSectionExample;
  commonMistake?: string;
}

export interface MemorizeVerse {
  line: number;
  hemistich1: string;
  hemistich2: string;
  vocab: string;
}

export interface StepByStepLesson {
  stepTitle: string;
  plainExplain: string;
  checkYourself?: string;
}

export interface FormulaDecoderItem {
  symbol: string;
  standsFor: string;
  unit: string;
  plainMeaning: string;
}

export interface ZeroToMasteryGuide {
  bigPicture: string;
  stepByStep: StepByStepLesson[];
  formulaDecoder?: FormulaDecoderItem[];
  howToSolveSteps: string[];
}

export interface BookWalkthrough {
  bookTitle: string;
  chapterLabel: string;
  sections: BookSectionNote[];
  examinerNote?: string;
  memorizeVerses?: MemorizeVerse[];
  zeroToMastery?: ZeroToMasteryGuide;
}

export const SCIENCE_WALKTHROUGHS: Record<string, BookWalkthrough> = {
  /* ---------------- PHYSICS 0625 ---------------- */
  "phys-ch4-moments": {
    bookTitle: "Physics for Cambridge IGCSE (3rd Ed) — David Sang, Mike Follows & Sheila Tarpey",
    chapterLabel: "Ch. 4 Turning effects · 0625 [1.5.2] (p. 68–85)",
    sections: [
      {
        section: "4.1 The moment of a force (Core)",
        pages: "p. 68–72",
        summary:
          "A force applied away from a fixed pivot creates a turning effect called a moment. Pushing with the same force further from the hinge produces a larger turning effect, which is why door handles and long spanners sit far from the pivot.",
        keyIdeas: [
          "Formula: $\\text{moment} = F \\times d$, measured in newton metres ($\\text{N m}$) or $\\text{N cm}$.",
          "Distance $d$ must be the **perpendicular distance** from the pivot to the line of action of the force — never a slanted edge distance.",
          "Describe direction explicitly as **clockwise (CW)** or **anticlockwise (ACW)** about the named pivot.",
        ],
        miniExample: {
          question:
            "A mechanic pulls at $90^{\\circ}$ on a wrench $0.35\\text{ m}$ from the bolt with a force of $40\\text{ N}$. Calculate the moment.",
          solution:
            "$M = F \\times d = 40\\text{ N} \\times 0.35\\text{ m} = 14\\text{ N m}$ clockwise (or anticlockwise depending on turn direction).",
        },
        commonMistake:
          "Writing $M = \\text{force} \\times \\text{distance}$ without the word 'perpendicular' loses the [B1] definition mark.",
      },
      {
        section: "4.2 Calculating moments & equilibrium (Core & Extended)",
        pages: "p. 73–79",
        summary:
          "To balance a beam horizontally, two opposing moments must cancel out around any chosen pivot, and the upward pivot reaction must balance all downward weights. This is the Principle of Moments.",
        keyIdeas: [
          "Principle of Moments: for an object in equilibrium, $\\sum M_{\\text{cw}} = \\sum M_{\\text{acw}}$ about any pivot.",
          "Two conditions for full equilibrium: (1) **zero resultant force** (upward forces = downward forces) AND (2) **zero resultant turning moment**.",
          "A **uniform beam** has its entire weight acting vertically downward at its exact geometric midpoint ($50\\text{ cm}$ on a $100\\text{ cm}$ rule).",
        ],
        miniExample: {
          question:
            "A uniform $100\\text{ cm}$ metre rule weighing $2.0\\text{ N}$ balances horizontally on a pivot at the $30\\text{ cm}$ mark when a block hangs from the $10\\text{ cm}$ mark. Find the block's weight $W$ and the upward pivot reaction $R$.",
          solution:
            "The rule's weight acts at its midpoint ($50\\text{ cm}$), which is $50 - 30 = 20\\text{ cm}$ right of the pivot (CW). Block is $30 - 10 = 20\\text{ cm}$ left of the pivot (ACW). By Principle of Moments: $W \\times 20 = 2.0 \\times 20 \\implies W = 2.0\\text{ N}$. Equilibrium vertical forces give pivot reaction $R = 2.0 + 2.0 = 4.0\\text{ N}$.",
        },
        commonMistake:
          "Measuring beam weight distance from the ruler end instead of from the pivot, or forgetting the beam's own weight when pivoted off-centre.",
      },
      {
        section: "4.3 Stability and centre of gravity (Core & Extended)",
        pages: "p. 80–85",
        summary:
          "The centre of gravity (CoG) is the single point where the total weight of an object may be considered to act. Its position relative to the support base determines whether a tilted object falls back upright or topples over.",
        keyIdeas: [
          "To find the CoG of an irregular card lamina: hang it freely from two separate pinholes, hang a plumb line from each pinhole, draw the vertical lines, and mark where they intersect.",
          "An object is more stable when it has a **wider base** and a **lower centre of gravity** (e.g. racing cars, Bunsen burner weighted base).",
          "Toppling condition: an object topples when the **vertical line downward from its centre of gravity falls outside its base**.",
        ],
        miniExample: {
          question:
            "Explain why passengers are forbidden to stand on the upper deck of a double-decker bus during a steep tilt test.",
          solution:
            "Standing passengers on the top deck raise the bus's **centre of gravity**. When tilted sideways, the vertical line through the raised CoG is more likely to fall **outside the wheel base**, creating a net toppling moment so the bus overturns at a smaller tilt angle.",
        },
        commonMistake:
          "Explaining toppling by saying 'it gets too heavy' instead of tracking the vertical line through the CoG relative to the pivot edge of the base.",
      },
    ],
    examinerNote:
      "Never forget the beam's own weight when the pivot is off-centre, and always state 'perpendicular distance from the pivot' in definitions.",
    zeroToMastery: {
      bigPicture:
        "Push a heavy door right beside its hinges and it barely budges. Push the handle at the far edge and it swings effortlessly with the exact same push. That turning power of a force around a hinge or see-saw pivot is called a moment — and once you learn how moments cancel out, balancing beams, cranes, and toppling buses all work on one simple rule.",
      stepByStep: [
        {
          stepTitle: "1. What is a pivot and a turning effect?",
          plainExplain:
            "Every time an object twists or swings around a fixed point, that point is the **pivot** (fulcrum). The turning effect produced by a push or pull is the **moment** of that force. Bigger force OR bigger distance from the pivot gives a bigger turning effect.",
          checkYourself:
            "Why do mechanics use a long spanner on a rusted nut? Larger distance $d$ multiplies the same hand push $F$ into a much bigger moment.",
        },
        {
          stepTitle: "2. Clockwise vs Anticlockwise — made foolproof",
          plainExplain:
            "Put your finger directly on the pivot dot in your mind. Follow the force arrow and see which way the beam would spin around your finger: turning the same way a clock hand moves is **clockwise (CW)**; turning the opposite way is **anticlockwise (ACW)**. Note: pushing **down** on the right side turns CW, while pushing **down** on the left side turns ACW!",
        },
        {
          stepTitle: "3. Calculating & rearranging M = F × d",
          plainExplain:
            "Multiply the force $F$ by the **perpendicular ($90^{\\circ}$) distance** $d$ from the pivot to the line of action of the force: $M = F \\times d$. If distance is given in $\\text{cm}$, divide by $100$ to get metres for $\\text{N m}$ (or keep $\\text{cm}$ only if working in $\\text{N cm}$ consistently). Rearrange to find missing force $F = \\frac{M}{d}$ or missing distance $d = \\frac{M}{F}$.",
          checkYourself:
            "A $20\\text{ N}$ force acts $25\\text{ cm}$ ($0.25\\text{ m}$) from a nut: $M = 20 \\times 0.25 = 5.0\\text{ N m}$.",
        },
        {
          stepTitle: "4. Balancing beams, the hidden beam weight & pivot reaction R",
          plainExplain:
            "When a beam balances level (in **equilibrium**), two rules hold simultaneously: (1) total clockwise moments equal total anticlockwise moments ($\\sum M_{\\text{cw}} = \\sum M_{\\text{acw}}$), AND (2) upward forces equal downward forces ($F_{\\text{net}} = 0$). Whenever a beam is **uniform**, its own weight pulls vertically downward at its exact geometric centre ($50\\text{ cm}$ on a $100\\text{ cm}$ metre rule) — ALWAYS measure $d$ from the **pivot**, not from $0\\text{ cm}$!",
          checkYourself:
            "If a $2.0\\text{ N}$ ruler holds a $3.0\\text{ N}$ block horizontally, the pivot pushes upward with reaction $R = 2.0 + 3.0 = 5.0\\text{ N}$.",
        },
        {
          stepTitle: "5. Centre of gravity & why objects topple",
          plainExplain:
            "Imagine concentrating an object's whole weight at one single balance point — that point is its **centre of gravity (CoG)**. A wide base and low CoG keep objects rock-steady. When an object tilts, draw a vertical arrow straight down from its CoG: as soon as that vertical line falls **outside the base**, weight creates an unopposed toppling moment and it tips over.",
        },
      ],
      formulaDecoder: [
        {
          symbol: "$M$",
          standsFor: "Moment of a force",
          unit: "$\\text{N m}$ (or $\\text{N cm}$)",
          plainMeaning: "How strongly a force twists an object about a chosen pivot.",
        },
        {
          symbol: "$F$",
          standsFor: "Applied force",
          unit: "$\\text{N}$ (newton)",
          plainMeaning: "Size of the push, pull, or weight acting on the object.",
        },
        {
          symbol: "$d$",
          standsFor: "Perpendicular distance",
          unit: "$\\text{m}$ (convert $\\text{cm} \\div 100$)",
          plainMeaning: "Shortest $90^{\\circ}$ gap from the pivot to the force arrow.",
        },
        {
          symbol: "$R$",
          standsFor: "Pivot reaction force",
          unit: "$\\text{N}$",
          plainMeaning: "Upward support force from the fulcrum (= sum of all downward loads).",
        },
      ],
      howToSolveSteps: [
        "Sketch a clean straight beam line, mark the **pivot triangle**, and draw ALL downward arrows — including the uniform beam's weight at its midpoint if the pivot is off-centre.",
        "Calculate every **distance from the pivot** ($|x_{\\text{force}} - x_{\\text{pivot}}|$) and tag each force arrow **CW** or **ACW**.",
        "Set Total CW moments = Total ACW moments, substitute numbers, and solve for the unknown force or distance.",
        "If asked for the support force at the pivot, simply balance vertical forces: total upward $R$ = total downward weights.",
      ],
    },
  },

  "phys-ch5-matter": {
    bookTitle: "Physics for Cambridge IGCSE (3rd Ed) — David Sang, Mike Follows & Sheila Tarpey",
    chapterLabel: "Ch. 5 Forces and matter (excl. pressure) · 0625 [1.5.1] (p. 86–92)",
    sections: [
      {
        section: "5.1 Forces acting on solids (Core)",
        pages: "p. 86–87",
        summary:
          "Forces do more than accelerate objects — opposing pairs of forces can stretch (tensile), squash (compressive), or bend a solid. Whether a material recovers depends on how far it was deformed.",
        keyIdeas: [
          "At least **two forces** are needed to change shape without accelerating the object (one pulls/pushes while the clamp holds the other end).",
          "**Elastic deformation:** the object returns completely to its original shape and length once the load is removed.",
          "**Plastic deformation:** intermolecular bonds slip permanently so the object remains bent or stretched after unloading.",
        ],
        miniExample: {
          question:
            "A student loads a copper wire from $0\\text{ N}$ to $25\\text{ N}$, then removes the masses and finds its final length is $2.4\\text{ cm}$ longer than $L_0$. Classify the deformation and justify.",
          solution:
            "The wire underwent **plastic deformation** because it did **not** return to its original length $L_0$ after removing the deforming load (elastic limit was exceeded).",
        },
        commonMistake:
          "Confusing 'doesn't bounce back' with stiffness — stiffness is spring constant $k$, whereas returning to original length is elasticity.",
      },
      {
        section: "5.2 Stretching springs (Core practical)",
        pages: "p. 88–89",
        summary:
          "To investigate how load affects a spring accurately, you measure the change in length — not the ruler reading alone — while eliminating parallax errors at eye level.",
        keyIdeas: [
          "Record the unstretched original length $L_0$ before adding any slotted masses.",
          "After each added load $F = mg$, wait for the spring to become stationary, read length $L$ horizontally at eye level (using a set square or pointer pin), and compute extension $x = L - L_0$.",
          "Plot **load $F$ on the $y$-axis** against **extension $x$ on the $x$-axis** so gradient gives $k$ directly.",
        ],
        miniExample: {
          question:
            "A spring has unstretched length $12.0\\text{ cm}$. Hanging a $6.0\\text{ N}$ load stretches it to $16.5\\text{ cm}$. What total length is expected with $10.0\\text{ N}$ (within Hooke's law)?",
          solution:
            "First find extension at $6.0\\text{ N}$: $x_1 = 16.5 - 12.0 = 4.5\\text{ cm}$. Spring constant $k = 6.0 / 4.5 = 1.333\\text{ N/cm}$. Extension at $10.0\\text{ N}$: $x_2 = 10.0 / 1.333 = 7.5\\text{ cm}$. Total length $= 12.0 + 7.5 = 19.5\\text{ cm}$.",
        },
        commonMistake:
          "Forgetting to add $L_0$ back at the end when the question asks for total length, OR failing to subtract $L_0$ at the start.",
      },
      {
        section: "5.3 Limit of proportionality & spring constant k (Extended)",
        pages: "p. 90–92",
        summary:
          "In the straight-line region from the origin of a load–extension graph, extension is directly proportional to stretching force (Hooke's Law). Past the limit of proportionality, the graph curves as extra load produces disproportionately large stretch.",
        keyIdeas: [
          "**Hooke's Law:** $F = kx$, where $F$ is load ($\\text{N}$), $k$ is spring constant ($\\text{N/m}$ or $\\text{N/cm}$), and $x$ is extension.",
          "Limit of proportionality: exact point where the $F$–$x$ graph ceases to be a straight line through the origin.",
          "Stiffer springs have a steeper $F$–$x$ gradient (higher $k$); two springs in parallel halve extension for the same load, whereas in series they double extension.",
        ],
        miniExample: {
          question:
            "On a load–extension graph, the straight section through $(0, 0)$ ends at $(x = 4.0\\text{ cm}, F = 12.0\\text{ N})$ and curves above $12.0\\text{ N}$. Calculate $k$ in $\\text{N/m}$ and state the limit of proportionality.",
          solution:
            "Convert extension: $x = 4.0\\text{ cm} = 0.040\\text{ m}$. Spring constant $k = \\frac{F}{x} = \\frac{12.0}{0.040} = 300\\text{ N/m}$. The limit of proportionality occurs at $F = 12.0\\text{ N}$ (extension $4.0\\text{ cm}$), where proportionality breaks down.",
        },
        commonMistake:
          "On a graph with extension $x$ plotted on the $y$-axis and load $F$ on the $x$-axis, gradient equals $1/k$, NOT $k$. Always read axis labels.",
      },
      {
        section: "Study List Scope Exclusion",
        summary:
          "Official Study List AH-AC-FM-081 explicitly specifies Chapter 5 excluding pressure — sections 5.4 and 5.5 are excluded from this Semester 1 exam.",
        keyIdeas: [
          "Sections 5.4 Pressure ($p = F/A$) and 5.5 Calculating pressure ($p = \\rho g h$) are **excluded** from Grade 9 Semester 1.",
          "Focus all Ch. 5 practice strictly on elastic/plastic behaviour, measuring extension $x = L - L_0$, $F = kx$, and limit of proportionality.",
          "Pressure appears only in later terms once Ch. 5 extension mastery is locked.",
        ],
      },
    ],
    examinerNote:
      "Subtract $L_0$ before using $F = kx$ — plugging total stretched length $L$ instead of extension $x$ is the #1 Ch. 5 mark killer.",
    zeroToMastery: {
      bigPicture:
        "Imagine stretching a rubber band versus bending a metal paperclip. One snaps straight back; the other stays permanently crooked. Chapter 5 teaches how forces stretch and squash solids, why springs act like precision force gauges up to an exact limit, and why subtracting original length before calculating $F = kx$ is the one habit that saves almost every mark.",
      stepByStep: [
        {
          stepTitle: "1. Why stretching needs TWO forces — Elastic vs Plastic",
          plainExplain:
            "If you pull a loose spring lying on a table with a single force, it just slides across the table! To change an object's **shape or length**, at least **two opposing forces** must pull or push against each other (your hanging mass pulls down while the clamp holds the top). Solids that snap back to original length are **elastic**; solids that stay permanently deformed are **plastic**.",
        },
        {
          stepTitle: "2. Original length L0, total length L, and Extension x",
          plainExplain:
            "Before hanging weights, a spring already has a resting length — say $L_0 = 10.0\\text{ cm}$. When you hang a weight, it stretches to $L = 14.0\\text{ cm}$. Notice the spring did NOT stretch $14\\text{ cm}$ — it only grew by $x = L - L_0 = 14.0 - 10.0 = 4.0\\text{ cm}$. That change in length ($x$) is called **extension**.",
          checkYourself:
            "If a $15\\text{ cm}$ spring reaches $21\\text{ cm}$ under load, what goes into Hooke's Law? Only extension $x = 21 - 15 = 6\\text{ cm}$!",
        },
        {
          stepTitle: "3. What Hooke's Law (F = kx) means in plain English",
          plainExplain:
            "**Directly proportional** means if you hang $2\\times$ as much load, the extension $x$ doubles; hang $3\\times$ load and $x$ triples. Zero load gives zero extension, so on a graph of Load $F$ vs Extension $x$, Hooke's Law appears as a **straight line passing right through the origin** $(0, 0)$.",
        },
        {
          stepTitle: "4. What spring constant k tells you & how to rearrange",
          plainExplain:
            "The spring constant $k$ tells you how stiff a spring is — specifically **how many newtons of force are needed to stretch it by $1\\text{ metre}$ (or $1\\text{ cm}$)**. A massive car-suspension spring has a huge $k$, whereas a clickable pen spring has a tiny $k$. Use $k = \\frac{F}{x}$ and $x = \\frac{F}{k}$ (divide extension in $\\text{cm}$ by $100$ first if $\\text{N/m}$ is required).",
        },
        {
          stepTitle: "5. Limit of proportionality + official 2026 Scope Note",
          plainExplain:
            "Keep adding weights and eventually the metal coils begin unbending permanently. At that exact bend on the load–extension graph — the **limit of proportionality** — the line stops being straight and curves upward/sideways as extension grows faster per extra newton. **Note for this Semester 1 exam:** Sections 5.4 and 5.5 (Pressure) are **excluded** per AH-AC-FM-081.",
        },
      ],
      formulaDecoder: [
        {
          symbol: "$L_0$",
          standsFor: "Original unstretched length",
          unit: "$\\text{cm}$ or $\\text{m}$",
          plainMeaning: "Resting ruler length measured with zero load hanging.",
        },
        {
          symbol: "$L$",
          standsFor: "Loaded total length",
          unit: "$\\text{cm}$ or $\\text{m}$",
          plainMeaning: "New overall spring length while weight hangs on it.",
        },
        {
          symbol: "$x$",
          standsFor: "Extension ($L - L_0$)",
          unit: "$\\text{m}$ (or $\\text{cm}$)",
          plainMeaning: "Extra stretch added — ALWAYS plug this (never $L$) into Hooke's Law.",
        },
        {
          symbol: "$F$",
          standsFor: "Stretching load (force)",
          unit: "$\\text{N}$",
          plainMeaning: "Downward pull weight ($W = m \\times 9.8$) attached to the spring.",
        },
        {
          symbol: "$k$",
          standsFor: "Spring constant",
          unit: "$\\text{N/m}$ or $\\text{N/cm}$",
          plainMeaning: "Stiffness gradient equal to force required per unit extension.",
        },
      ],
      howToSolveSteps: [
        "Find $L_0$ (the length when $F = 0\\text{ N}$) in the question text or data table.",
        "Subtract $L_0$ from every loaded length: $x = L - L_0$ (convert $\\text{cm} \\div 100 \\to \\text{m}$ if $\\text{N/m}$ is asked).",
        "Use a clean point ON the straight-line region from $(0,0)$ to calculate $k = \\frac{F}{x}$.",
        "To predict a new total length under another load $F_2$: calculate $x_2 = \\frac{F_2}{k}$, then **add $L_0$ back** ($L_{\\text{new}} = L_0 + x_2$).",
      ],
    },
  },

  "phys-ch6-energy": {
    bookTitle: "Physics for Cambridge IGCSE (3rd Ed) — David Sang, Mike Follows & Sheila Tarpey",
    chapterLabel: "Ch. 6 Energy stores and transfers · 0625 [1.7.1] (p. 103–122)",
    sections: [
      {
        section: "6.1 Energy stores (Core — exact 7 syllabus stores)",
        pages: "p. 103–107",
        summary:
          "The 2026–2028 Cambridge 0625 syllabus classifies all stored energy into **exactly seven named stores** rather than vague labels. Using the exact syllabus wording protects every [B1] energy-chain mark.",
        keyIdeas: [
          "Motion & position stores (3): **kinetic** (moving mass), **gravitational potential** (raised height), **elastic (strain)** (stretched/compressed object).",
          "Matter & field stores (4): **chemical** (fuels, food, cells), **internal (thermal)** (temperature/particles), **nuclear** (atomic nuclei), and **electrostatic** (separated electric charges).",
          "Sound and light are **NOT** stores — they are wave radiation/mechanical pathways transferring energy between stores.",
        ],
        miniExample: {
          question:
            "State the useful energy store and transfer pathway change when a battery powers an electric scooter accelerating up a ramp.",
          solution:
            "Energy transfers from the battery's **chemical** store via **electrical working** (and **mechanical working** in the motor) into the **kinetic** store and **gravitational potential** store of the scooter, while friction heats the **internal (thermal)** store of bearings and air.",
        },
        commonMistake:
          "Listing 'magnetic', 'light', or 'heat' energy stores on 2026 scripts — Cambridge 0625 specifies **7 stores** (`internal (thermal)` instead of heat; waves are transfers, not stores).",
      },
      {
        section: "6.2 Energy transfers & 6.3 Conservation of energy (Core & Extended)",
        pages: "p. 108–116",
        summary:
          "Energy is never created or destroyed — it moves between stores along four transfer pathways while keeping total system energy strictly constant. Sankey diagrams visually track where every joule goes.",
        keyIdeas: [
          "Four transfer pathways: **mechanical working** (forces), **electrical working** (electric current), **heating** (conduction/convection/IR), and **radiation** (EM waves / sound).",
          "In a **Sankey diagram**, arrow width is drawn strictly to scale proportional to energy/power; useful output stays horizontal while wasted energy (usually warming surroundings) branches downward.",
          "Friction always dissipates kinetic energy into the **internal (thermal) store of the surroundings**, lowering mechanical efficiency.",
        ],
        miniExample: {
          question:
            "An LED streetlamp receives $400\\text{ J}$ via electrical working each second and transfers $140\\text{ J}$ usefully by visible light radiation. Calculate wasted thermal energy per second and efficiency.",
          solution:
            "By conservation of energy: wasted internal (thermal) energy $= 400 - 140 = 260\\text{ J}$ per second. Efficiency $= \\frac{140}{400} \\times 100\\% = 35\\%$.",
        },
        commonMistake:
          "Drawing Sankey diagram arrows with arbitrary widths instead of counting grid squares to match the joule ratio.",
      },
      {
        section: "6.4 Energy calculations & efficiency (Extended)",
        pages: "p. 117–122",
        summary:
          "Conservation lets you equate lost gravitational potential energy directly to gained kinetic energy when air resistance is negligible, and compute percentage efficiency from useful versus total input.",
        keyIdeas: [
          "Kinetic energy: $E_k = \\frac{1}{2}mv^2$ ($m$ in $\\text{kg}$, $v$ in $\\text{m/s}$, answer in $\\text{J}$).",
          "Change in GPE: $\\Delta E_p = mg\\Delta h$ ($g = 9.8\\text{ N/kg}$ unless stated otherwise).",
          "Efficiency: $\\text{efficiency} = \\frac{\\text{useful energy output}}{\\text{total energy input}} \\times 100\\%$ (or replace energy with power in watts).",
        ],
        miniExample: {
          question:
            "A $2.0\\text{ kg}$ stone drops $5.0\\text{ m}$ from rest (neglect air resistance, $g = 9.8\\text{ m/s}^2$). Find its impact speed $v$.",
          solution:
            "$\\Delta E_p = mg\\Delta h = 2.0 \\times 9.8 \\times 5.0 = 98\\text{ J}$. Since all GPE becomes $E_k$: $\\frac{1}{2}(2.0)v^2 = 98 \\implies v^2 = 98 \\implies v = \\sqrt{98} \\approx 9.9\\text{ m/s}$.",
        },
        commonMistake:
          "Leaving efficiency above $100\\%$ or forgetting to take the square root at the final step of $v = \\sqrt{2E_k/m}$.",
      },
    ],
    examinerNote:
      "Notice mass cancels in $mgh = \\frac{1}{2}mv^2 \\implies v = \\sqrt{2gh}$, so falling speed without drag is independent of mass.",
    zeroToMastery: {
      bigPicture:
        "Think of energy like money that never gets created or destroyed — it simply moves from one bank account to another. Cambridge 0625 (2026) recognises **7 official bank accounts (stores)** and **4 couriers (transfer pathways)** that move money between them. When energy spreads out to warm the surrounding air, we call it wasted thermal energy — and Sankey diagrams show that split visually.",
      stepByStep: [
        {
          stepTitle: "1. The exact 7 official 2026 Energy Stores ('bank accounts')",
          plainExplain:
            "Every form of stored energy fits into one of these 7 names: (1) **Kinetic** — anything moving; (2) **Gravitational potential (GPE)** — anything lifted high; (3) **Chemical** — food, petrol, batteries; (4) **Elastic (strain)** — stretched spring or bow; (5) **Nuclear** — energy locked inside atomic nuclei; (6) **Electrostatic** — separated +/- charges; (7) **Internal (thermal)** — hotter vibrating particles. Do NOT write 'heat' or 'magnetic' as a store!",
        },
        {
          stepTitle: "2. The 4 Energy Transfer Pathways ('couriers')",
          plainExplain:
            "How does energy move between stores? Only along 4 pathways: (1) **Mechanical working** (a force pushing/lifting over distance); (2) **Electrical working** (current flowing in a circuit); (3) **Heating** (flowing from hotter to cooler object); (4) **Radiation** (light, infrared, or sound waves). Why aren't light or sound stores? Because waves travel across a room to carry energy from A to B — they cannot sit in a jar.",
        },
        {
          stepTitle: "3. Conservation of energy & Sankey diagrams",
          plainExplain:
            "Energy can change stores and spread out, yet **Total energy in = Total energy out** always. A **Sankey diagram** draws an input arrow whose thickness matches total energy. Useful output stays straight; wasted energy (almost always going to the **internal (thermal) store of the surroundings**) bends down. Count grid squares across arrow thickness to read energy ratios cleanly.",
        },
        {
          stepTitle: "4. Step-by-step calculations: GPE = mgΔh and KE = ½mv²",
          plainExplain:
            "GPE gained or lost when height changes by $\\Delta h$: multiply mass $\\times$ gravitational strength ($9.8\\text{ N/kg}$) $\\times$ vertical height change ($\\Delta E_p = mg\\Delta h$). Kinetic energy of a moving mass: square ONLY speed $v$ first, then multiply by $\\frac{1}{2}m$ ($E_k = \\frac{1}{2}mv^2$). On frictionless drops, all lost GPE converts to KE, letting you rearrange $v = \\sqrt{\\frac{2E_k}{m}}$.",
          checkYourself:
            "A $2\\text{ kg}$ cart rolls at $5\\text{ m/s}$: square $5^2 = 25$ FIRST, then $\\frac{1}{2} \\times 2 \\times 25 = 25\\text{ J}$ (not $(0.5\\times 2\\times 5)^2$!).",
        },
        {
          stepTitle: "5. Efficiency — how little gets wasted",
          plainExplain:
            "Efficiency measures what percentage of your paid input turned into useful output rather than unwanted heat: $\\text{eff} = \\frac{\\text{useful output}}{\\text{total input}} \\times 100\\%$. Efficiency can never beat $100\\%$ because you cannot get out more energy than you put in.",
        },
      ],
      formulaDecoder: [
        {
          symbol: "$E_k$",
          standsFor: "Kinetic energy store",
          unit: "$\\text{J}$ (joule)",
          plainMeaning: "Motion energy stored in any moving mass.",
        },
        {
          symbol: "$v$",
          standsFor: "Speed",
          unit: "$\\text{m/s}$",
          plainMeaning: "Squared in $\\frac{1}{2}mv^2$: doubling speed multiplies $E_k$ by $4$.",
        },
        {
          symbol: "$\\Delta E_p$",
          standsFor: "Change in GPE",
          unit: "$\\text{J}$",
          plainMeaning: "Energy gained on lifting or released on falling through height $\\Delta h$.",
        },
        {
          symbol: "$g$",
          standsFor: "Gravitational field strength",
          unit: "$9.8\\text{ N/kg}$ (2026 Earth)",
          plainMeaning: "Gravitational pull per kilogram near Earth's surface.",
        },
        {
          symbol: "$\\text{eff}$",
          standsFor: "Percentage efficiency",
          unit: "$\\%$ (no units)",
          plainMeaning: "Useful share of input energy (always $\\le 100\\%$).",
        },
      ],
      howToSolveSteps: [
        "Keep mass in $\\text{kg}$ (divide $\\text{g}$ by $1000$), height in $\\text{m}$, speed in $\\text{m/s}$, and use $g = 9.8\\text{ N/kg}$.",
        "Write whether the question starts with height ($\\Delta E_p = mg\\Delta h$) or speed ($E_k = \\frac{1}{2}mv^2$).",
        "If an object falls without air resistance, equate $\\text{GPE lost} = \\text{KE gained}$ and solve for $v = \\sqrt{2gh}$ (or $\\sqrt{2E_k/m}$).",
        "For efficiency, divide ONLY the **useful** output by total input and multiply by $100\\%$; wasted energy $= \\text{Total in} - \\text{Useful out}$.",
      ],
    },
  },

  "phys-ch7-resources": {
    bookTitle: "Physics for Cambridge IGCSE (3rd Ed) — David Sang, Mike Follows & Sheila Tarpey",
    chapterLabel: "Ch. 7 Energy resources · 0625 [1.7.3] (p. 123–140)",
    sections: [
      {
        section: "7.1 The energy we use (Core)",
        pages: "p. 123–134",
        summary:
          "Power grids balance dependable dispatchable fuel against low-carbon renewables that often vary with weather. Almost every electricity station converts thermal or fluid energy into kinetic rotation of a turbine driving a generator.",
        keyIdeas: [
          "**Non-renewables:** Coal, oil, natural gas (burn to boil water → high-pressure steam turns turbine → generator; emit $\\text{CO}_2$ causing global warming) and **nuclear fission** (uranium splits without $\\text{CO}_2$, leaves radioactive waste).",
          "**Renewables:** Solar PV cells (no moving parts), solar water panels, hydroelectric (fast start-up, floods valleys), wind, wave, **tidal** (predictable twice daily), **geothermal** (hot underground rocks), and biofuels (carbon-neutral only if crops replanted).",
          "Compare resources across four criteria: **availability**, **reliability/weather dependence**, **scale**, and **environmental impact**.",
        ],
        miniExample: {
          question:
            "Compare wind turbines and a gas-fired power station for supplying winter peak electricity demand at night.",
          solution:
            "Gas is **reliable/dispatchable** on calm nights and starts rapidly, but burns finite fossil fuel and emits $\\text{CO}_2$. Wind emits zero operational $\\text{CO}_2$ and is renewable, but output drops to zero on calm days (intermittent).",
        },
        commonMistake:
          "Writing 'nuclear power stations burn uranium and emit $\\text{CO}_2$' — nuclear fission releases NO combustion gases at all.",
      },
      {
        section: "7.2 Energy from the Sun (Core & Extended)",
        pages: "p. 135–140",
        summary:
          "The Sun radiates energy produced by **nuclear fusion** (light hydrogen nuclei fusing into helium), driving Earth's weather, water cycle, photosynthesis, and ancient fossil fuels. Only three energy resources on Earth do not originate from the Sun.",
        keyIdeas: [
          "Solar-origin resources: solar panels/cells, **wind** (unequal solar heating of atmosphere), **wave** (wind over ocean), **hydroelectric** (sun evaporates water for rain), **biofuels & fossil fuels** (ancient or current photosynthesis).",
          "**Three non-solar exceptions:** **Nuclear** (heavy nuclei formed before Sun existed), **Geothermal** (radioactive decay inside Earth's crust/mantle), and **Tidal** (gravitational pull of the Moon and Sun).",
          "Fusion conditions in the Sun's core require extreme temperature and pressure to overcome electrostatic repulsion between protons.",
        ],
        miniExample: {
          question:
            "State the nuclear process that releases energy inside the Sun, and name the **three** Earth energy resources whose energy does NOT come from the Sun.",
          solution:
            "Energy in the Sun is released by **nuclear fusion** (hydrogen nuclei fusing to helium). The three non-solar resources are **nuclear**, **geothermal**, and **tidal**.",
        },
        commonMistake:
          "Counting fossil fuels as 'non-solar' just because they are non-renewable — coal, oil, and gas came from ancient solar photosynthesis.",
      },
    ],
    examinerNote:
      "Solar cells generate DC electricity directly from light without any boiler, steam, turbine, or rotating generator.",
    zeroToMastery: {
      bigPicture:
        "Almost every power station on Earth works like a giant bicycle dynamo: something spins a **turbine**, which spins a **generator**, which sends electricity down the grid. Chapter 7 sorts out the energy sources that spin those turbines, traces nearly all of them back to the Sun's nuclear fusion, and teaches the exact 3 exceptions that appear on almost every Cambridge exam.",
      stepByStep: [
        {
          stepTitle: "1. How electricity is made in most power stations",
          plainExplain:
            "Fossil fuel (coal/oil/gas), nuclear, biofuel, and geothermal plants boil water into high-pressure steam to spin a turbine + generator. Hydroelectric, wind, wave, and tidal stations spin turbines directly with moving water or air. **Solar PV cells** are the big exception — light knocks electrons directly inside silicon with zero moving parts.",
        },
        {
          stepTitle: "2. Renewable vs Non-renewable sorted cleanly",
          plainExplain:
            "**Non-renewable** sources take millions of years to form (coal, oil, natural gas) or exist in fixed mines (uranium for nuclear fission) — once burned/split, they are gone. **Renewable** sources are naturally topped up as fast as we use them: solar, wind, hydro, wave, tidal, geothermal, and replanted biofuels.",
        },
        {
          stepTitle: "3. Why the Sun drives almost every resource",
          plainExplain:
            "Deep inside the Sun, extreme heat and pressure slam light hydrogen nuclei together into helium — a reaction called **nuclear fusion**. Sunlight shines on solar panels, heats air unevenly to make **wind**, creates ocean **waves**, evaporates rain for **hydroelectric dams**, grows crops for **biofuels**, and grew ancient plants/animals that compressed into **fossil fuels**.",
          checkYourself:
            "Careful! Even though coal and oil are non-renewable, their energy STILL originally came from ancient sunlight.",
        },
        {
          stepTitle: "4. Memorise the ONLY 3 non-solar exceptions",
          plainExplain:
            "Only three Earth resources do NOT originate from the Sun: (1) **Nuclear** — heavy uranium nuclei formed in ancient exploding stars before our Sun; (2) **Geothermal** — radioactive decay heating rocks deep underground; (3) **Tidal** — gravitational pull from the orbiting Moon (and Sun) dragging ocean bulges twice a day.",
        },
        {
          stepTitle: "5. How to score full marks on 4-mark comparison questions",
          plainExplain:
            "Examiners never award points for vague statements like `'wind is better for nature'`. Score 4/4 by comparing four concrete checklists: (1) **Renewable?** (2) **Reliable 24/7 or weather-dependent?** (3) $\\text{CO}_2$ **emissions vs radioactive waste?** (4) **Start-up speed, land flooding, or visual/noise impact?**",
        },
      ],
      formulaDecoder: [
        {
          symbol: "Nuclear Fusion",
          standsFor: "Energy source inside the Sun",
          unit: "Sun's core",
          plainMeaning: "Joining light hydrogen nuclei into helium at extreme temperature & pressure.",
        },
        {
          symbol: "Nuclear Fission",
          standsFor: "Earth nuclear power plants",
          unit: "Non-renewable",
          plainMeaning: "Splitting heavy uranium nuclei; zero $\\text{CO}_2$ gas, produces radioactive waste.",
        },
        {
          symbol: "3 Non-Solar",
          standsFor: "Nuclear, Geothermal, Tidal",
          unit: "Exam checklist",
          plainMeaning: "The ONLY three energy resources whose energy never came from sunlight.",
        },
      ],
      howToSolveSteps: [
        "Check if the question asks **Renewable vs Non-renewable** OR **Solar vs Non-solar** — never mix those two classifications.",
        "If asked what powers the Sun, write **nuclear fusion** (never combustion or fission).",
        "If asked for energy flow inside a thermal power station, trace: chemical/nuclear store $\\to$ internal thermal (steam) $\\to$ kinetic (turbine + generator) $\\to$ electrical working.",
        "On comparison questions, always write at least one **advantage** AND one **disadvantage** referencing reliability, emissions/waste, or scale.",
      ],
    },
  },

  "phys-ch8-workpower": {
    bookTitle: "Physics for Cambridge IGCSE (3rd Ed) — David Sang, Mike Follows & Sheila Tarpey",
    chapterLabel: "Ch. 8 Work and power · 0625 [1.7.2 & 1.7.4] (p. 141–154)",
    sections: [
      {
        section: "8.1 Doing work & 8.2 Calculating work done (Core)",
        pages: "p. 141–147",
        summary:
          "In physics, holding a heavy suitcase still or carrying it sideways on a flat floor does zero mechanical work against gravity because there is no vertical movement in the direction of the lifting force. Mechanical work equals total energy transferred.",
        keyIdeas: [
          "Equation: $W = F \\times d = \\Delta E$, measured in joules ($1\\text{ J} = 1\\text{ N m}$), where $d$ is distance moved **in the direction of force** $F$.",
          "Lifting an object vertically through height $\\Delta h$: work done equals weight $\\times$ height $= mgh$.",
          "Pushing a crate up a rough ramp does MORE work than $mgh$ because extra work goes against friction into thermal energy.",
        ],
        miniExample: {
          question:
            "A forklift lifts a $120\\text{ kg}$ crate vertically by $3.5\\text{ m}$ ($g = 9.8\\text{ N/kg}$). Calculate the useful work done.",
          solution:
            "Weight $F = mg = 120 \\times 9.8 = 1176\\text{ N}$. Work done $W = Fd = 1176 \\times 3.5 = 4116\\text{ J} \\approx 4.1\\text{ kJ}$.",
        },
        commonMistake:
          "Using mass in $\\text{kg}$ directly as $F$ in $W = Fd$ without multiplying by $g$ to convert mass to weight in newtons.",
      },
      {
        section: "8.3 Power & 8.4 Calculating power (Core)",
        pages: "p. 148–154",
        summary:
          "Two motors lifting the same crate to the same height do identical total work, yet the faster motor has greater power because power measures the **rate** of doing work or transferring energy every second.",
        keyIdeas: [
          "Equation: $P = \\frac{W}{t} = \\frac{\\Delta E}{t}$, measured in watts ($1\\text{ W} = 1\\text{ J/s}$; $1\\text{ kW} = 1000\\text{ W}$).",
          "Staircase power practical: measure person's weight $W_p = mg$, measure vertical rise of one step $\\times$ number of steps for height $h$, time run up stairs in **seconds**, then $P = mgh / t$.",
          "Always convert minutes ($\\times 60$) or hours ($\\times 3600$) into seconds before dividing.",
        ],
        miniExample: {
          question:
            "A student of mass $55\\text{ kg}$ runs up $3.6\\text{ m}$ vertical stairs in $4.0\\text{ s}$ ($g = 9.8\\text{ N/kg}$). Calculate her useful mechanical power output.",
          solution:
            "$W = mgh = 55 \\times 9.8 \\times 3.6 = 1940.4\\text{ J}$. Power $P = \\frac{W}{t} = \\frac{1940.4}{4.0} = 485.1\\text{ W} \\approx 490\\text{ W}$ (2 s.f.).",
        },
        commonMistake:
          "Multiplying weight by the slanted length of the staircase instead of the total **vertical height** when calculating gravitational work done.",
      },
    ],
    examinerNote:
      "Always write $W = Fd$ then $P = W/t$ explicitly so method marks [M1] stay protected even if rounding slips.",
    zeroToMastery: {
      bigPicture:
        "In everyday English, standing still holding heavy shopping bags feels like hard 'work'. In physics, **work done is strictly** $0\\text{ J}$ unless a force actually moves something along the line you push or lift. Meanwhile, **power** simply measures **how fast** that work happens — sprinting vs walking up the same stairs transfers equal energy, yet sprinting develops way more power.",
      stepByStep: [
        {
          stepTitle: "1. When is mechanical work done — and when is it ZERO?",
          plainExplain:
            "Mechanical work happens ONLY when an object **moves in the direction of the applied force**: $W = F \\times d$. If you push against a brick wall that does not budge ($d = 0$), work $= 0\\text{ J}$. If you carry a box **horizontally** at steady height, your upward hand force is at $90^{\\circ}$ to horizontal motion, so vertical work against gravity $= 0\\text{ J}$!",
        },
        {
          stepTitle: "2. Computing Work Done (W = Fd) & vertical lifting (W = mgh)",
          plainExplain:
            "Work done equals energy transferred, measured in **joules ($\\text{J}$)**: $1\\text{ J} = 1\\text{ N m}$. When lifting an object vertically by height $h$, the force needed equals its **weight** ($F = mg$, using $g = 9.8\\text{ N/kg}$). Remember to multiply mass in $\\text{kg}$ by $9.8$ BEFORE multiplying by height — never plug kilograms straight in as force.",
          checkYourself:
            "Lifting a $10\\text{ kg}$ crate up $2.0\\text{ m}$: first weight $F = 10 \\times 9.8 = 98\\text{ N}$, then $W = 98 \\times 2.0 = 196\\text{ J}$.",
        },
        {
          stepTitle: "3. What Power really measures (rate of energy transfer)",
          plainExplain:
            "Two identical twins both climb the same $4\\text{ m}$ flight of stairs. Both do identical gravitational work $mgh$. Twin A walks in $10\\text{ s}$; Twin B sprints in $2.5\\text{ s}$. Twin B produces $4\\times$ **higher power** because she transferred the same joules in a quarter of the time.",
        },
        {
          stepTitle: "4. Calculating & rearranging Power (P = W/t = ΔE/t)",
          plainExplain:
            "Power equals energy transferred (or work done) divided by time taken: $P = \\frac{W}{t} = \\frac{\\Delta E}{t}$, measured in **watts ($\\text{W}$)** where $1\\text{ W} = 1\\text{ J/s}$ ($1\\text{ kW} = 1000\\text{ W}$). Convert minutes to **seconds** ($\\times 60$) before dividing! Rearrange cleanly for energy $W = P \\times t$ or time $t = \\frac{W}{P}$.",
        },
      ],
      formulaDecoder: [
        {
          symbol: "$W$",
          standsFor: "Mechanical work done / $\\Delta E$",
          unit: "$\\text{J}$ (joule)",
          plainMeaning: "Total energy transferred by a force moving through distance $d$.",
        },
        {
          symbol: "$F$",
          standsFor: "Force (or weight $mg$)",
          unit: "$\\text{N}$",
          plainMeaning: "Steady push or weight along the motion direction ($1\\text{ kg}$ weighs $9.8\\text{ N}$).",
        },
        {
          symbol: "$d$",
          standsFor: "Distance moved along force",
          unit: "$\\text{m}$",
          plainMeaning: "Vertical height $h$ when lifting, or distance along ramp/floor if pushing.",
        },
        {
          symbol: "$P$",
          standsFor: "Power",
          unit: "$\\text{W}$ ($= \\text{J/s}$)",
          plainMeaning: "Number of joules transferred every second.",
        },
        {
          symbol: "$t$",
          standsFor: "Time taken",
          unit: "$\\text{s}$ (convert min $\\times 60$)",
          plainMeaning: "Always convert minutes or hours to seconds first.",
        },
      ],
      howToSolveSteps: [
        "Check if mass ($\\text{kg}$) or weight ($\\text{N}$) is given — if $\\text{kg}$ is given for a vertical lift, multiply by $9.8\\text{ N/kg}$ first.",
        "Multiply force by distance **in the force direction** ($W = Fd$ or $W = mgh$) to get work in $\\text{J}$.",
        "Convert time to **seconds** ($\\text{min} \\times 60$, $\\text{h} \\times 3600$) and kilowatts to **watts** ($\\text{kW} \\times 1000$).",
        "Divide $P = \\frac{W}{t}$ for output power in $\\text{W}$, or if efficiency is asked: $\\frac{\\text{useful power output}}{\\text{total electrical input power}} \\times 100\\%$.",
      ],
    },
  },

  /* ---------------- BIOLOGY 0610 ---------------- */
  "bio-ch4-molecules": {
    bookTitle: "Biology for Cambridge IGCSE (4th Ed) — Mary Jones & Geoff Jones",
    chapterLabel: "Ch. 4 Biological molecules (p. 68–77)",
    sections: [
      {
        section: "4.1 Carbohydrates, fats and proteins (+ Food Tests)",
        pages: "p. 68–74",
        summary:
          "Large biological macromolecules are built by condensing small soluble subunits (monomers) into long chains. Specific colour-change chemical tests detect each nutrient class in food samples.",
        keyIdeas: [
          "**Elements & monomers:** Carbohydrates (C, H, O): glucose $\\to$ starch/glycogen/cellulose. Fats/oils (C, H, O): 3 fatty acids + 1 glycerol. Proteins (C, H, O, **N**): long folded chains of **amino acids**.",
          "**Starch:** Add **iodine solution** (yellow-brown $\\to$ **blue-black** if starch present).",
          "**Reducing sugars (e.g. glucose):** Add **Benedict's solution** and heat in a water bath at $80\\,^{\\circ}\\text{C}$ (blue $\\to$ green/yellow/orange/**brick-red** precipitate).",
          "**Proteins & Lipids & Vit C:** **Biuret** test (blue $\\to$ **purple/lilac** for protein); **Ethanol emulsion** test (dissolve in ethanol + pour into water $\\to$ **cloudy white emulsion** for lipids); **DCPIP** test (blue dye turns **colourless** with vitamin C).",
        ],
        miniExample: {
          question:
            "A student crushes milk and tests separate samples with Benedict's (heated), Biuret, and ethanol/water. Describe the positive observations expected.",
          solution:
            "Benedict's turns **blue to orange/brick-red** (reducing sugar lactose present); Biuret turns **blue to purple** (milk protein casein present); Ethanol + water forms a **cloudy white emulsion** (milk fats present).",
        },
        commonMistake:
          "Forgetting to mention **heating** for Benedict's test, or testing for water-insoluble lipids without shaking with **ethanol** first.",
      },
      {
        section: "4.2 The structure of DNA",
        pages: "p. 75–77",
        summary:
          "DNA stores genetic instructions inside the nucleus as a double helix whose complementary bases lock together across the middle like rungs of a twisted ladder.",
        keyIdeas: [
          "DNA consists of **two strands** coiled together to form a **double helix**.",
          "Four nitrogenous bases form **complementary base-pair cross-links**: Adenine (**A**) always pairs with Thymine (**T**), and Cytosine (**C**) always pairs with Guanine (**G**).",
          "The sequence of bases determines the sequence of amino acids assembled into specific proteins.",
        ],
        miniExample: {
          question:
            "A DNA molecule contains $22\\%$ Adenine (A) bases. Calculate the percentage of Guanine (G) bases.",
          solution:
            "Because $\\text{A} = \\text{T}$, Thymine $= 22\\%$. Together $\\text{A} + \\text{T} = 44\\%$, leaving $100 - 44 = 56\\%$ for $\\text{C} + \\text{G}$. Since $\\text{C} = \\text{G}$, Guanine $= 56 / 2 = 28\\%$.",
        },
        commonMistake:
          "Substituting Uracil (U) into IGCSE DNA questions — Cambridge 0610 tests DNA base pairing specifically as A–T and C–G.",
      },
    ],
    examinerNote:
      "Always state BOTH the starting reagent colour and final positive colour in food-test mark schemes.",
  },

  "bio-ch5-enzymes": {
    bookTitle: "Biology for Cambridge IGCSE (4th Ed) — Mary Jones & Geoff Jones",
    chapterLabel: "Ch. 5 Enzymes (p. 78–92)",
    sections: [
      {
        section: "5.1 Biological catalysts",
        pages: "p. 78–82",
        summary:
          "Enzymes are folded protein molecules that lower the energy barrier of metabolic reactions inside cells so life-sustaining chemistry proceeds rapidly at body temperature without the enzyme being consumed.",
        keyIdeas: [
          "Enzymes are **proteins** functioning as **biological catalysts** — they speed up reactions without being permanently changed or used up.",
          "Each enzyme has a uniquely shaped groove called the **active site** that fits only one **complementary substrate** shape (lock-and-key specificity).",
          "Binding forms a temporary **enzyme–substrate complex**, converts substrate to products, releases products, and leaves the active site free to repeat.",
        ],
        commonMistake:
          "Saying the enzyme and substrate have the 'same' shape — use the exact keyword **complementary shape**.",
      },
      {
        section: "5.2 Factors that affect enzymes (Temperature & pH)",
        pages: "p. 83–92",
        summary:
          "Enzyme rate depends strongly on kinetic energy for collisions and on preserving the delicate 3D bonds holding the active site together. Beyond tolerance limits, the protein unfolds irreversibly.",
        keyIdeas: [
          "**Rising toward optimum ($0\\text{–}37\\,^{\\circ}\\text{C}$):** molecules gain **kinetic energy**, move faster, and undergo **more frequent effective collisions** forming more enzyme–substrate complexes per second.",
          "**Above optimum ($> 45\\text{–}60\\,^{\\circ}\\text{C}$):** excessive thermal vibration breaks internal bonds; the **active site changes shape (denatures)** so the substrate no longer fits — irreversible.",
          "**pH effect:** extreme acidity or alkalinity disrupts charges holding the tertiary protein shape, denaturing the active site; stomach **pepsin** peaks at **pH 2**, while salivary/pancreatic **amylase** peaks near **pH 7–7.5**.",
        ],
        miniExample: {
          question:
            "Explain why boiling amylase before mixing it with starch gives a blue-black iodine result even after cooling back to $37\\,^{\\circ}\\text{C}$.",
          solution:
            "Boiling **denatured** amylase — high temperature permanently altered its **active site shape** so starch no longer fits as a complementary substrate. Because denaturation is irreversible, starch stays unbroken and turns iodine blue-black.",
        },
        commonMistake:
          "Writing 'the enzyme died at high heat' or 'denatured at $0\\,^{\\circ}\\text{C}$'. At $0\\,^{\\circ}\\text{C}$, enzymes are merely **inactive** (too little kinetic energy), NOT denatured.",
      },
    ],
    examinerNote:
      "Always link enzyme rate curves to three ideas: kinetic energy → collision frequency → active site complementary fit / denaturation.",
  },

  "bio-ch6-plant": {
    bookTitle: "Biology for Cambridge IGCSE (4th Ed) — Mary Jones & Geoff Jones",
    chapterLabel: "Ch. 6 Plant nutrition (p. 93–115)",
    sections: [
      {
        section: "6.1 Making carbohydrates using light energy",
        pages: "p. 93–98",
        summary:
          "Photosynthesis traps light energy inside chlorophyll to combine carbon dioxide and water into glucose and oxygen. Glucose immediately feeds respiration, polymerises into starch/cellulose, or combines with soil mineral ions.",
        keyIdeas: [
          "Word & balanced equation: $6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{light, chlorophyll}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$.",
          "Five fates of glucose: **respiration**, **starch** storage (insoluble, does not upset osmosis), **sucrose** translocation in phloem, **cellulose** cell walls, and **fats/proteins**.",
          "Essential mineral ions: **nitrate ions** ($\\text{NO}_3^-$) supply nitrogen to make amino acids/proteins; **magnesium ions** ($\\text{Mg}^{2+}$) are needed to build **chlorophyll** (deficiency causes yellow chlorotic leaves).",
        ],
        commonMistake:
          "Confusing sucrose and starch: plants **transport** sugar in phloem as **sucrose**, and **store** carbohydrate inside cells as **starch**.",
      },
      {
        section: "6.2 Leaves (Structure & adaptations)",
        pages: "p. 99–104",
        summary:
          "Every tissue layer in a dicot leaf cross-section is engineered to maximise light absorption, deliver water, vent oxygen, and speed carbon dioxide diffusion to chloroplasts.",
        keyIdeas: [
          "**Waxy cuticle & transparent upper epidermis:** reduces water evaporation while letting sunlight reach the palisade layer cleanly.",
          "**Palisade mesophyll:** tall tightly packed vertical cells right near the upper surface packed with chloroplasts for maximum light capture.",
          "**Spongy mesophyll & stomata:** loose air spaces speed $\\text{CO}_2$ diffusion from **stomata** (opened/closed by **guard cells**); **xylem** brings water/minerals and **phloem** exports sucrose.",
        ],
        commonMistake:
          "Stating chloroplasts are in regular lower epidermal cells — only **guard cells** in the epidermis contain chloroplasts, alongside mesophyll cells.",
      },
      {
        section: "6.3 Factors affecting photosynthesis",
        pages: "p. 105–115",
        summary:
          "Increasing one input speeds photosynthesis only while that input is in short supply. Once the curve levels off horizontally, a different environmental variable has become the **limiting factor**.",
        keyIdeas: [
          "Three main limiting factors: **light intensity**, **carbon dioxide concentration**, and **temperature** (affecting photosynthesis enzymes).",
          "**Reading a limiting-factor graph:** on the rising slope, the variable plotted on the $x$-axis is limiting; on the flat plateau, another factor (such as temperature or $\\text{CO}_2$) is limiting.",
          "**Hydrogencarbonate indicator** around aquatic pondweed turns **purple** in bright light (net $\\text{CO}_2$ uptake), stays **red** at the compensation point, and turns **yellow** in the dark (respiration releases $\\text{CO}_2$).",
        ],
        miniExample: {
          question:
            "A pondweed lamp experiment levels off at $32\\text{ bubbles/min}$ at $20\\,^{\\circ}\\text{C}$, then jumps to $48\\text{ bubbles/min}$ when $\\text{NaHCO}_3$ is added. Identify what limited the first plateau.",
          solution:
            "Adding $\\text{NaHCO}_3$ raised dissolved **carbon dioxide concentration** and lifted the rate, proving $\\text{CO}_2$ **concentration** was the limiting factor on the $32\\text{ bubbles/min}$ plateau.",
        },
        commonMistake:
          "Claiming light intensity is still limiting on a flat horizontal plateau — a flat line explicitly shows increasing the $x$-axis factor no longer helps.",
      },
    ],
    examinerNote:
      "Remember plants carry out respiration 24 hours a day; in bright light, photosynthesis rate simply exceeds respiration rate.",
  },

  "bio-ch7-human": {
    bookTitle: "Biology for Cambridge IGCSE (4th Ed) — Mary Jones & Geoff Jones",
    chapterLabel: "Ch. 7 Human nutrition (p. 127–142)",
    sections: [
      {
        section: "7.1 Diet & deficiencies",
        pages: "p. 127–131",
        summary:
          "A balanced diet provides carbohydrates, fats, proteins, vitamins, mineral ions, fibre, and water in the right proportions for a person's age, activity level, and pregnancy/growth state.",
        keyIdeas: [
          "**Vitamin C** (citrus fruits): makes collagen/healthy skin & gums $\\to$ deficiency causes **scurvy** (bleeding gums).",
          "**Vitamin D** (sunlight, oily fish) & **Calcium** (dairy): strong bones and teeth $\\to$ deficiency causes **rickets** (soft/bowed leg bones).",
          "**Iron** (red meat, spinach): builds haemoglobin in red blood cells $\\to$ deficiency causes **anaemia** (fatigue, reduced $\\text{O}_2$ transport). **Fibre** stimulates peristalsis.",
        ],
        commonMistake:
          "Saying fibre gives energy — dietary fibre (cellulose) is not digested by human enzymes; it adds bulk so gut muscles push food along (peristalsis).",
      },
      {
        section: "7.2 The human digestive system & 7.3 Digestion",
        pages: "p. 132–138",
        summary:
          "Digestion breaks large insoluble food molecules into small soluble ones ready to cross the gut wall, pairing physical crushing/emulsification with region-specific chemical enzymes.",
        keyIdeas: [
          "**Physical digestion:** teeth cut/chew, stomach muscles churn chyme, and **bile salts** (made in liver, stored in gall bladder) **emulsify** large fat droplets into smaller droplets to increase surface area for lipase.",
          "**Stomach (pH 2):** HCl kills ingested bacteria and provides acid optimum pH for **pepsin** (protease: protein $\\to$ peptides/amino acids).",
          "**Mouth & Small Intestine:** **Amylase** breaks starch $\\to$ maltose; **maltase** on epithelial membranes finishes maltose $\\to$ glucose; **trypsin** breaks protein $\\to$ amino acids; **lipase** breaks lipids $\\to$ fatty acids + glycerol.",
          "Bile and pancreatic juice contain hydrogencarbonate that **neutralises** acidic stomach chyme entering the duodenum.",
        ],
        miniExample: {
          question:
            "Compare the roles of bile and pancreatic lipase in digesting butter.",
          solution:
            "**Bile** physically **emulsifies** large butter fat globules into tiny droplets (increasing surface area) and neutralises stomach acid to alkaline pH, while **lipase** chemically hydrolyses triglycerides into **fatty acids and glycerol**.",
        },
        commonMistake:
          "Calling bile an enzyme or claiming bile breaks fats into fatty acids — only lipase breaks ester bonds chemically.",
      },
      {
        section: "7.4 Absorption and assimilation",
        pages: "p. 139–142",
        summary:
          "Once digested into tiny soluble monomers, nutrients cross the folded wall of the **ileum** (small intestine) into blood and lymph, while remaining water is reclaimed before egestion.",
        keyIdeas: [
          "**Villi & microvilli** create an enormous internal surface area for rapid diffusion and active transport.",
          "Villus wall is only **one cell thick** (short diffusion distance), lined with a dense **blood capillary network** (absorbs **glucose & amino acids** to the hepatic portal vein) and a central **lacteal** (absorbs **fatty acids & glycerol**).",
          "**Assimilation** is using absorbed molecules inside body cells (e.g. amino acids built into enzymes/muscle proteins; glucose respired or stored as glycogen).",
        ],
        commonMistake:
          "Saying 'egestion is excretion of urea' — undigested food leaving the anus is **egestion**, whereas metabolic waste urea leaving kidneys is **excretion**.",
      },
    ],
    examinerNote:
      "Always pair the four adaptations of a villus (microvilli surface area, 1-cell wall, blood capillaries, lacteal) with the exact molecules absorbed into each.",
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
          "When metals react with non-metals, outer-shell electrons transfer completely to achieve noble-gas outer shells, generating positively charged cations and negatively charged anions packed into a giant crystal lattice.",
        keyIdeas: [
          "Metals **lose** valence electrons $\\to$ positive cations (e.g. $\\text{Na}^+, \\text{Mg}^{2+}$); non-metals **gain** electrons $\\to$ negative anions (e.g. $\\text{Cl}^-, \\text{O}^{2-}$).",
          "**High melting/boiling points:** enormous thermal energy is required to overcome **strong electrostatic forces of attraction** acting in all directions between oppositely charged ions.",
          "**Electrical conductivity:** solids do **not** conduct (ions fixed in lattice), whereas **molten or aqueous** ionic compounds conduct because **ions are free to move**.",
        ],
        miniExample: {
          question:
            "Explain in terms of particles why solid $\\text{MgCl}_2$ is an insulator while molten $\\text{MgCl}_2$ conducts electricity.",
          solution:
            "In solid $\\text{MgCl}_2$, $\\text{Mg}^{2+}$ and $\\text{Cl}^-$ ions are held rigidly in a fixed giant lattice and cannot move. When melted, the lattice breaks down so **ions become mobile** and carry charge to electrodes.",
        },
        commonMistake:
          "Saying ionic liquids conduct because of 'free electrons' — ionic electrolytes conduct via **mobile ions**, never free electrons.",
      },
      {
        section: "3.2 Simple covalent molecules",
        pages: "p. 56–62",
        summary:
          "Non-metal atoms achieve full outer shells by sharing pairs of electrons. Although the covalent bonds inside each molecule are strong, neighbours attract each other only weakly.",
        keyIdeas: [
          "Draw dot-and-cross outer shells cleanly for single bonds ($\\text{H}_2, \\text{Cl}_2, \\text{HCl}, \\text{H}_2\\text{O}, \\text{CH}_4, \\text{NH}_3$), double bonds ($\\text{O}_2, \\text{CO}_2, \\text{C}_2\\text{H}_4$), and triple bonds ($\\text{N}_2$).",
          "**Low melting/boiling points:** melting and boiling only overcome **weak intermolecular forces** between molecules — strong covalent bonds inside molecules do NOT break.",
          "**Non-conductors:** neutral molecules contain **no mobile ions and no delocalised electrons**.",
        ],
        commonMistake:
          "Claiming covalent bonds break when water boils into steam — boiling only separates intact $\\text{H}_2\\text{O}$ molecules from one another.",
      },
      {
        section: "3.3 Giant covalent structures & 3.4 Metallic bonding",
        pages: "p. 63–71",
        summary:
          "Unlike molecular gases, giant covalent macromolecules and metallic lattices hold millions of atoms together through extended continuous bonding, producing extreme melting points and distinctive mechanical properties.",
        keyIdeas: [
          "**Diamond & $\\text{SiO}_2$:** each C joins 4 others tetrahedrally (each Si joins 4 O, each O joins 2 Si) $\\to$ very hard, very high m.p., **non-conductor** (no free electrons).",
          "**Graphite:** each C forms **3 covalent bonds** in flat hexagonal sheets; layers held by weak forces **slide** over each other (lubricant), and **1 delocalised electron per C** moves along layers to **conduct electricity**.",
          "**Metallic bonding:** regular giant lattice of **positive metal ions** surrounded by a **sea of delocalised electrons** $\\to$ conducts heat/electricity and is **malleable/ductile** as ion layers slide without breaking metallic attraction.",
        ],
        commonMistake:
          "Writing 'graphite conducts because ions move' — graphite has no ions; delocalised **electrons** carry the current.",
      },
    ],
    examinerNote:
      "Always pair the exact structure keyword ('giant ionic lattice' vs 'simple molecular with weak intermolecular forces') with the physical property.",
  },

  "chem-ch4-formulae": {
    bookTitle: "Chemistry for Cambridge IGCSE (5th Ed) — Harwood, Millington & Lodge",
    chapterLabel: "Ch. 4 Chemical formulae and equations (p. 72–100)",
    sections: [
      {
        section: "4.1 Chemical names & formulae",
        pages: "p. 72–79",
        summary:
          "An ionic formula shows the simplest whole-number ratio of ions whose total positive and negative charges add up to zero. Polyatomic ions stay intact inside brackets whenever multiplied.",
        keyIdeas: [
          "Group charges: G1 $+1$, G2 $+2$, G3 $+3$, G5 $-3$, G6 $-2$, G7 $-1$; transition metal charges come from Roman numerals (e.g. copper(II) = $\\text{Cu}^{2+}$, iron(III) = $\\text{Fe}^{3+}$).",
          "Memorise polyatomic ions: $\\text{NH}_4^+$, $\\text{OH}^-$, $\\text{NO}_3^-$, $\\text{CO}_3^{2-}$, $\\text{SO}_4^{2-}$.",
          "Cross-over valencies & simplify if needed (e.g. $\\text{Mg}^{2+}$ + $\\text{O}^{2-} \\to \\text{MgO}$, not $\\text{Mg}_2\\text{O}_2$; $\\text{Al}^{3+}$ + $\\text{SO}_4^{2-} \\to \\text{Al}_2(\\text{SO}_4)_3$).",
        ],
        commonMistake:
          "Omitting parentheses around polyatomic ions, e.g. writing $\\text{FeOH}_3$ instead of $\\text{Fe(OH)}_3$.",
      },
      {
        section: "4.2 Word, balanced symbol & ionic equations",
        pages: "p. 80–89",
        summary:
          "Balanced equations obey conservation of atoms by adjusting big coefficients in front of complete formulae, adding state symbols, and stripping unchanged spectator ions in aqueous reactions.",
        keyIdeas: [
          "NEVER alter small subscripts inside a valid formula when balancing.",
          "Include state symbols accurately: $(s)$ precipitate/solid, $(l)$ pure liquid like $\\text{H}_2\\text{O}$, $(g)$ gas, $(aq)$ dissolved aqueous solution.",
          "Net ionic equations: split all soluble $(aq)$ ionic substances into ions, keep $(s)$, $(l)$, $(g)$ whole, and cancel identical spectator ions on both sides (neutralisation simplifies to $\\text{H}^+(aq) + \\text{OH}^-(aq) \\to \\text{H}_2\\text{O}(l)$).",
        ],
        commonMistake:
          "Leaving soluble ionic compounds un-split or cancelling ions that changed state (such as $\\text{Ag}^+(aq)$ forming solid $\\text{AgCl}(s)$).",
      },
      {
        section: "4.3 Relative masses & empirical formula",
        pages: "p. 90–100",
        summary:
          "By summing periodic-table $A_r$ numbers you obtain $M_r$ and percentage composition by mass, and by dividing element masses by $A_r$ you convert raw lab mass data into simplest empirical and true molecular formulae.",
        keyIdeas: [
          "Percentage by mass $= \\frac{\\text{total } A_r \\text{ of element in formula}}{M_r \\text{ of compound}} \\times 100\\%$.",
          "Empirical formula steps: (1) list masses or percentages $\\to$ (2) divide each by element $A_r$ to get moles $\\to$ (3) divide all by the smallest mole number $\\to$ (4) scale up if decimal equals $.5$ ($\\times 2$) or $.33$ ($\\times 3$).",
          "Molecular formula $= \\text{empirical formula} \\times k$, where $k = \\frac{\\text{given } M_r}{\\text{empirical mass}}$.",
        ],
        miniExample: {
          question:
            "A compound contains $80\\%$ carbon ($A_r=12$) and $20\\%$ hydrogen ($A_r=1$) by mass, with $M_r = 30$. Find its empirical and molecular formulae.",
          solution:
            "Moles C $= 80/12 = 6.67$; moles H $= 20/1 = 20$. Divide by $6.67$: $\\text{C} : \\text{H} = 1 : 3 \\implies$ empirical formula $= \\text{CH}_3$ (mass $= 15$). Scale factor $k = 30 / 15 = 2 \\implies$ molecular formula $= \\text{C}_2\\text{H}_6$.",
        },
        commonMistake:
          "Dividing by atomic number instead of relative atomic mass $A_r$, or rounding $1.5$ to $2$ instead of multiplying all elements by $2$.",
      },
    ],
    examinerNote:
      "Always write the four-row empirical formula table cleanly (Mass → ÷ $A_r$ → ÷ smallest → simplest ratio) to secure method marks even on calculator slips.",
  },

  "chem-ch5-calc": {
    bookTitle: "Chemistry for Cambridge IGCSE (5th Ed) — Harwood, Millington & Lodge",
    chapterLabel: "Ch. 5 Chemical calculations (p. 101–123)",
    sections: [
      {
        section: "5.1 The mole & Avogadro's constant",
        pages: "p. 101–104",
        summary:
          "Chemists count particles in moles because atoms are too tiny to count one by one. One mole always contains Avogadro's constant ($6.02 \\times 10^{23}$) of formula units and weighs $M_r$ grams.",
        keyIdeas: [
          "Avogadro's constant $N_A = 6.02 \\times 10^{23}\\text{ particles/mol}$.",
          "Mass–mole bridge: $n = \\frac{m}{M_r}$ and $m = n \\times M_r$.",
          "Double-check diatomic gases ($\\text{H}_2, \\text{N}_2, \\text{O}_2, \\text{Cl}_2$): $M_r(\\text{O}_2) = 32$, not $16$.",
        ],
        commonMistake:
          "Using $A_r = 16$ instead of $M_r = 32$ for oxygen gas $\\text{O}_2$.",
      },
      {
        section: "5.2 Reacting masses & limiting reactants",
        pages: "p. 105–111",
        summary:
          "Balanced coefficients give exact mole ratios between reactants and products. Whenever two reactant amounts are provided, one runs out first (the limiting reactant) and caps maximum product.",
        keyIdeas: [
          "Follow the 3-step mole bridge: (1) Moles of known $n = m/M_r$ $\\to$ (2) Use balanced ratio to find moles of target $\\to$ (3) Convert back to mass $m = n \\times M_r$.",
          "Limiting test: compute $n / \\text{equation coefficient}$ for BOTH reactants; the smaller result is the **limiting reactant** that decides product moles.",
          "Excess reactant remaining $= \\text{initial moles} - \\text{moles consumed by the limiting reactant}$.",
        ],
        miniExample: {
          question:
            "$4.8\\text{ g}$ of Mg ($A_r=24$) burns in $6.4\\text{ g}$ of $\\text{O}_2$ ($M_r=32$): $2\\text{Mg} + \\text{O}_2 \\to 2\\text{MgO}$. Which reactant is limiting and what mass of $\\text{MgO}$ ($M_r=40$) forms?",
          solution:
            "$n(\\text{Mg}) = 4.8/24 = 0.20\\text{ mol}$; $n(\\text{O}_2) = 6.4/32 = 0.20\\text{ mol}$. Since $2\\text{ mol Mg}$ needs only $1\\text{ mol O}_2$, $0.20\\text{ mol Mg}$ needs $0.10\\text{ mol O}_2$. $\\text{O}_2$ is in excess; **Mg is limiting**. Moles $\\text{MgO} = 0.20\\text{ mol} \\implies m = 0.20 \\times 40 = 8.0\\text{ g}$.",
        },
        commonMistake:
          "Thinking the smaller mass in grams is automatically limiting — always compare **moles divided by coefficients**.",
      },
      {
        section: "5.3 Molar gas volume & 5.4 Concentration, titrations, % yield & purity",
        pages: "p. 112–123",
        summary:
          "Equal moles of any gas occupy equal volume under identical room conditions, while solution stoichiometry converts $\\text{cm}^3$ titration burette readings into $\\text{dm}^3$ to solve unknown concentrations.",
        keyIdeas: [
          "**Molar gas volume (r.t.p.):** $1\\text{ mol}$ of ANY gas $= 24\\text{ dm}^3 = 24\\,000\\text{ cm}^3$ $\\implies V(\\text{dm}^3) = n \\times 24$.",
          "**Solution concentration:** $c = \\frac{n}{V}$ in $\\text{mol/dm}^3$ (convert $\\text{cm}^3 \\div 1000 \\to \\text{dm}^3$); $\\text{conc in g/dm}^3 = c(\\text{mol/dm}^3) \\times M_r$.",
          "**Yield & Purity:** $\\%\\text{ yield} = \\frac{\\text{actual mass}}{\\text{theoretical mass}} \\times 100\\%$; $\\%\\text{ purity} = \\frac{\\text{mass of pure substance}}{\\text{total impure sample mass}} \\times 100\\%$.",
        ],
        miniExample: {
          question:
            "$25.0\\text{ cm}^3$ of $0.20\\text{ mol/dm}^3$ $\\text{NaOH}$ is neutralised by $20.0\\text{ cm}^3$ of $\\text{H}_2\\text{SO}_4$ ($2\\text{NaOH} + \\text{H}_2\\text{SO}_4 \\to \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}$). Find acid concentration.",
          solution:
            "$n(\\text{NaOH}) = 0.20 \\times \\frac{25.0}{1000} = 0.0050\\text{ mol}$. By $2:1$ ratio, $n(\\text{H}_2\\text{SO}_4) = 0.0025\\text{ mol}$. $c = \\frac{0.0025}{20.0/1000} = 0.125\\text{ mol/dm}^3$.",
        },
        commonMistake:
          "Forgetting $\\div 1000$ on $\\text{cm}^3$ volumes, making the calculated concentration 1000× too big.",
      },
    ],
    examinerNote:
      "Percent yield is always $\\le 100\\%$ because losses occur on filter paper, incomplete reaction, or side products; purity $\\le 100\\%$.",
  },

  /* ---------------- COMBINED SCIENCE 0653 ---------------- */
  "comb-p2-work": {
    bookTitle: "Cambridge IGCSE Combined & Co-ordinated Sciences — Coursebook",
    chapterLabel: "P-2 Work, Energy and Power (L2.1–L2.5 · p. 556–580)",
    sections: [
      {
        section: "L2.1–L2.3 Work done, kinetic & gravitational energy",
        pages: "p. 556–568",
        summary:
          "Combined Science P-2 merges core mechanical energy calculations into one clean toolkit: work transfers energy along the force direction, changing speed ($E_k$) or vertical altitude ($\\Delta E_p$).",
        keyIdeas: [
          "Work done $W = Fd$ ($\\text{J}$), where weight $= mg$ using the **2026 Cambridge standard** $g = 9.8\\text{ N/kg}$.",
          "Kinetic energy $E_k = \\frac{1}{2}mv^2$ and change in GPE $\\Delta E_p = mg\\Delta h$.",
          "Conservation: when friction is ignored, GPE lost equals KE gained; with friction, extra mechanical energy dissipates thermally.",
        ],
        miniExample: {
          question:
            "A crane raises a $400\\text{ kg}$ steel girder $6.0\\text{ m}$ vertically ($g = 9.8\\text{ N/kg}$). Calculate the gain in GPE.",
          solution:
            "$\\Delta E_p = mg\\Delta h = 400 \\times 9.8 \\times 6.0 = 23\\,520\\text{ J} \\approx 24\\text{ kJ}$.",
        },
        commonMistake:
          "Squaring the entire $\\frac{1}{2}mv$ term instead of squaring only $v$ in $\\frac{1}{2}mv^2$.",
      },
      {
        section: "L2.4–L2.5 Efficiency, Energy Resources & Power",
        pages: "p. 569–580",
        summary:
          "Efficiency quantifies the useful fraction of input energy, while power measures how fast that work or energy transfer happens each second.",
        keyIdeas: [
          "Percentage efficiency $= \\frac{\\text{useful energy output}}{\\text{total energy input}} \\times 100\\%$.",
          "Power $P = \\frac{W}{t} = \\frac{\\Delta E}{t}$ in watts ($1\\text{ W} = 1\\text{ J/s}$); always convert $t$ into **seconds**.",
          "Energy resources: solar, wind, hydro, wave, biofuels derive from the Sun; only nuclear, geothermal, and tidal do not.",
        ],
        commonMistake:
          "Confusing total energy output with **useful** energy output when setting up the efficiency fraction.",
      },
    ],
    examinerNote:
      "Use the 2025–2027 Combined Science standard $g = 9.8\\text{ N/kg}$ (unless an older past-paper question explicitly prints $10\\text{ N/kg}$).",
  },

  "comb-b45-bio": {
    bookTitle: "Cambridge IGCSE Combined & Co-ordinated Sciences — Coursebook",
    chapterLabel: "B-4 Enzymes & B-5 Plant Nutrition (p. 54–78)",
    sections: [
      {
        section: "B-4 Biological catalysts & enzyme denaturation",
        pages: "p. 54–62",
        summary:
          "Enzymes are protein catalysts inside living organisms whose 3D active site matches a specific substrate. Reaction rate rises with kinetic collisions up to an optimum, then plunges when bonds snap.",
        keyIdeas: [
          "Lock-and-key specificity: substrate fits the **complementary active site**, forming an enzyme–substrate complex.",
          "Low temperature = slow collisions (**inactive**, reversible on warming); excessive temperature or wrong pH = **denatured** (permanent active-site distortion).",
          "Digestive examples: salivary amylase peaks near pH 7; stomach protease peaks near acidic pH 2.",
        ],
        commonMistake:
          "Writing 'the active site gets killed' — proteins do not live or die; they **denature**.",
      },
      {
        section: "B-5 Photosynthesis, leaf tissues & the starch test",
        pages: "p. 63–78",
        summary:
          "Chloroplasts convert $\\text{CO}_2$ and water into glucose + oxygen using light. Testing leaves with iodine proves whether starch was made in regions having light, chlorophyll, and $\\text{CO}_2$.",
        keyIdeas: [
          "Equation: $6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{light, chlorophyll}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$.",
          "Four-step starch leaf test: (1) **boil in water** (kills cells, breaks membranes), (2) heat in **hot ethanol in a water bath — Bunsen OFF** (dissolves green chlorophyll safely), (3) **rinse in warm water** (softens brittle leaf), (4) drop **iodine solution** (blue-black where starch present).",
          "Leaf layers: upper cuticle, chloroplast-dense **palisade mesophyll**, air-spaced **spongy mesophyll**, **guard cells/stomata**, and **xylem/phloem**.",
        ],
        miniExample: {
          question:
            "A variegated leaf (green centre, white border) was destarched, placed in sunlight for 6 hours, and tested with iodine. Predict the colour of each region.",
          solution:
            "The **green centre** contains chlorophyll so it photosynthesised and stored starch $\\to$ **blue-black**. The **white border** lacks chlorophyll $\\to$ stays **yellow-brown**.",
        },
        commonMistake:
          "Heating ethanol over a lit Bunsen burner flame — ethanol vapour is highly flammable, so turn the flame **off** and use a hot water bath.",
      },
    ],
    examinerNote:
      "Always state BOTH safety reason (ethanol is flammable → Bunsen off) and functional reason (removes chlorophyll so blue-black shows) for step 2 of the leaf test.",
  },

  "comb-c34-chem": {
    bookTitle: "Cambridge IGCSE Combined & Co-ordinated Sciences — Coursebook",
    chapterLabel: "C3 Stoichiometry (L1–3) & C4 Electrochemistry (L1–2 · p. 303–320)",
    sections: [
      {
        section: "C3 Stoichiometry (Formulae, balancing & reacting masses)",
        summary:
          "Write correct neutral chemical formulae from ion charges, balance equations by tuning front coefficients only, and calculate formula mass $M_r$ and simple reacting-mass ratios.",
        keyIdeas: [
          "Balance ionic compound charges first: $\\text{Ca}^{2+} + \\text{NO}_3^- \\to \\text{Ca(NO}_3)_2$.",
          "Apply state symbols $(s), (l), (g), (aq)$ and never change subscripts while balancing.",
          "Use $n = m/M_r$ to scale reacting masses cleanly.",
        ],
        commonMistake:
          "Balancing $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$ by altering the water formula to $\\text{H}_2\\text{O}_2$.",
      },
      {
        section: "C4 Electrochemistry (Molten & aqueous electrolysis)",
        pages: "p. 303–320",
        summary:
          "Electrolysis passes direct electric current through a molten or dissolved ionic compound (electrolyte) using inert carbon/platinum electrodes, splitting it back into its elements.",
        keyIdeas: [
          "**PANIC:** **P**ositive **A**node, **N**egative **I**s **C**athode. **OILRIG:** **O**xidation **I**s **L**oss of $e^-$ (at anode); **R**eduction **I**s **G**ain of $e^-$ (at cathode).",
          "**Molten $\\text{PbBr}_2$:** silvery **lead** drops at cathode ($\\text{Pb}^{2+} + 2e^- \\to \\text{Pb}$); toxic **brown bromine gas** bubbles at anode ($2\\text{Br}^- \\to \\text{Br}_2 + 2e^-$).",
          "**Aqueous brine** ($\\text{NaCl}(aq)$): **hydrogen** forms at cathode (since $\\text{H}^+$ is discharged preferentially over reactive $\\text{Na}^+$), **chlorine** at anode, leaving alkaline $\\text{NaOH}(aq)$.",
        ],
        miniExample: {
          question:
            "Predict the products and observations when molten lead(II) bromide is electrolysed using carbon electrodes.",
          solution:
            "Cathode ($-$): silvery molten **lead** forms ($\\text{Pb}^{2+} + 2e^- \\to \\text{Pb}$). Anode ($+$): **red-brown bromine vapour** evolves ($2\\text{Br}^- \\to \\text{Br}_2 + 2e^-$).",
        },
        commonMistake:
          "Claiming sodium metal forms from aqueous $\\text{NaCl}(aq)$ at the cathode — in water, hydrogen gas bubbles off whenever the metal is more reactive than hydrogen.",
      },
    ],
    examinerNote:
      "State explicitly that ions carry charge through the **electrolyte** while electrons move through the **external wires and electrodes**.",
  },
};
