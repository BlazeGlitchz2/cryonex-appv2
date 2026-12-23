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
    bookTitle: "Cambridge IGCSE Physics Coursebook · 3rd ed. (2021 reference; check your copy)",
    chapterLabel: "Ch. 4 Turning effects · 0625 [1.5.2–1.5.3] (p. 68–85)",
    sections: [
      {
        section: "4.1 The moment of a force (Core)",
        pages: "p. 68–72",
        summary:
          "A force turns a door only if its line of action misses the hinge. For the same perpendicular push, a bigger distance from the hinge means a larger moment.",
        keyIdeas: [
          "Formula: $\\text{moment} = F \\times d$, measured in newton metres ($\\text{N m}$) or $\\text{N cm}$.",
          "Distance $d$ must be the **perpendicular distance** from the pivot to the line of action of the force — never a slanted edge distance.",
          "Describe direction explicitly as **clockwise (CW)** or **anticlockwise (ACW)** about the named pivot.",
        ],
        miniExample: {
          question:
            "A horizontal wrench points right from the bolt. A mechanic pulls vertically down with 40 N, 0.35 m from the bolt. Calculate the moment.",
          solution:
            "The force is at right angles to the handle. $M = 40 \\times 0.35 = 14\\text{ N m}$ clockwise.",
        },
        commonMistake:
          "Use the perpendicular distance to the line of action, not necessarily the full handle length.",
      },
      {
        section: "4.2 Calculating moments & equilibrium (Core & Extended)",
        pages: "p. 73–79",
        summary:
          "For a horizontal beam with vertical loads, the support forces must balance the weights. Independently, clockwise and anticlockwise moments must balance about the same point.",
        keyIdeas: [
          "Principle of Moments: for an object in equilibrium, $\\sum M_{\\text{cw}} = \\sum M_{\\text{acw}}$ about any pivot.",
          "For equilibrium the **forces must cancel in every direction** and there must be **no overall turning effect**. For these beams, compare upward and downward forces.",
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
        section: "4.3 Stability and centre of gravity (Core)",
        pages: "p. 80–85",
        summary:
          "The centre of gravity (CoG) is the single point where the total weight of an object may be considered to act. Its position relative to the support base determines whether a tilted object falls back upright or topples over.",
        keyIdeas: [
          "Suspend the card freely by one hole. Let it settle and trace a plumb line. Repeat from a second hole so the lines cross. Their intersection is the centre of gravity. Check with a third line.",
          "An object is more stable when it has a **wider base** and a **lower centre of gravity** (e.g. racing cars, Bunsen burner weighted base).",
          "Toppling condition: an object topples when the **vertical line downward from its centre of gravity falls outside its base**.",
        ],
        miniExample: {
          question:
            "Why is a bus less stable on a slope if passengers move to the upper deck?",
          solution:
            "Moving passengers up raises the centre of gravity. On a slope, the weight line can now pass outside the base between the wheels at a smaller angle. Weight then turns the bus about the downhill edge.",
        },
        commonMistake:
          "Explaining toppling by saying 'it gets too heavy' instead of tracking the vertical line through the CoG relative to the pivot edge of the base.",
      },
    ],
    examinerNote:
      "Never forget the beam's own weight when the pivot is off-centre, and always state 'perpendicular distance from the pivot' in definitions.",
    zeroToMastery: {
      bigPicture:
        "Push a heavy door right beside its hinges and it barely budges. Push the handle at the far edge and it swings effortlessly with the exact same push. That turning effect of a force around a hinge or see-saw pivot is called a moment — and once you learn how moments cancel out, balancing beams, cranes, and toppling buses all work on one simple rule.",
      stepByStep: [
        {
          stepTitle: "1. What is a pivot and a turning effect?",
          plainExplain:
            "The pivot is the point about which the object turns. Increase the force while keeping the same perpendicular distance, or increase that distance while keeping the force fixed. Either way the moment increases.",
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
            "A 20 N force acts at right angles to a handle 25 cm from the pivot. The moment is $20 \\times 0.25 = 5.0\\text{ N m}$.",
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
          plainMeaning: "Shortest distance from the pivot to the entire straight line through the force arrow.",
        },
        {
          symbol: "$R$",
          standsFor: "Pivot reaction force",
          unit: "$\\text{N}$",
          plainMeaning: "For a balanced beam with a single upward support, the reaction equals the sum of all downward forces.",
        },
      ],
      howToSolveSteps: [
        "Sketch a clean straight beam line, mark the **pivot triangle**, and draw ALL downward arrows — including the uniform beam's weight at its midpoint if the pivot is off-centre.",
        "For vertical loads on a level beam, subtract the pivot reading from each load reading. Use the gap as the distance. Separately label each moment clockwise or anticlockwise.",
        "Set Total CW moments = Total ACW moments, substitute numbers, and solve for the unknown force or distance.",
        "If asked for the support force at the pivot, simply balance vertical forces: total upward $R$ = total downward weights.",
      ],
    },
  },

  "phys-ch5-matter": {
    bookTitle: "Cambridge IGCSE Physics Coursebook · 3rd ed. (2021 reference; check your copy)",
    chapterLabel: "Ch. 5 Forces and matter (excl. pressure) · 0625 [1.5.1] (p. 86–92)",
    sections: [
      {
        section: "5.1 Forces acting on solids (Core plus recovery example)",
        pages: "p. 86–87",
        summary:
          "Forces do more than accelerate objects — opposing pairs of forces can stretch (tensile), squash (compressive), or bend a solid. Whether a material recovers depends on how far it was deformed.",
        keyIdeas: [
          "At least **two forces** are needed to change shape without accelerating the object (one pulls/pushes while the clamp holds the other end).",
          "**Elastic deformation:** the object returns completely to its original shape and length once the load is removed.",
          "Plastic deformation means a permanent change of shape after the load has been removed. This vocabulary is extra context here.",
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
        section: "5.2 Stretching springs (Core practical; Supplement calculation)",
        pages: "p. 88–89",
        summary:
          "To investigate a spring, measure the extra length for several loads. Fix the ruler next to the spring, use eye protection and keep clear of falling masses.",
        keyIdeas: [
          "Record the unstretched original length $L_0$ before adding any slotted masses.",
          "After each added load $F = mg$, wait for the spring to become stationary, read length $L$ horizontally at eye level (using a set square or pointer pin), and compute extension $x = L - L_0$.",
          "Repeat each load and average readings. Plot force vertically against extension horizontally. On the straight part through zero, gradient gives $k$. Read the axes before using a slope.",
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
          "The straight line through the origin is the proportional region: doubling the force doubles the extension. Beyond it the ratio changes. To test for permanent stretch you must unload the spring.",
        keyIdeas: [
          "**Hooke's Law:** $F = kx$, where $F$ is load ($\\text{N}$), $k$ is spring constant ($\\text{N/m}$ or $\\text{N/cm}$), and $x$ is extension.",
          "Limit of proportionality: exact point where the $F$–$x$ graph ceases to be a straight line through the origin.",
          "A steeper straight line on a force-against-extension graph means higher stiffness. Extra example: two identical springs in parallel each carry half the load; in series each carries the full load. Stay in the proportional range.",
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
          "In these school notes, pressure (5.4–5.5) is excluded for this semester. It is still part of full Cambridge 0625 section 1.8.",
        keyIdeas: [
          "For the full course see 1.8: pressure is normal force divided by area. In a uniform liquid, the increase in pressure over depth $h$ is $\\Delta p = \\rho gh$.",
          "Focus all Ch. 5 practice strictly on elastic/plastic behaviour, measuring extension $x = L - L_0$, $F = kx$, and limit of proportionality.",
          "Confirm your actual test scope with your teacher. The list does not predict a later exam date.",
        ],
      },
    ],
    examinerNote:
      "Use the change in length, not the total length, when calculating a spring constant.",
    zeroToMastery: {
      bigPicture:
        "Imagine stretching a rubber band versus bending a metal paperclip. One snaps straight back; the other stays permanently crooked. Chapter 5 teaches how forces stretch and squash solids, why springs act like precision force gauges up to an exact limit, and why subtracting original length before calculating $F = kx$ is the one habit that saves almost every mark.",
      stepByStep: [
        {
          stepTitle: "1. Why stretching needs TWO forces — Elastic vs Plastic",
          plainExplain:
            "Hold one end of a spring fixed. Add a weight to the other end. At rest the support balances the pull but the spring can still change shape. Remove the weight: a full return is elastic recovery; a lasting change is permanent deformation.",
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
            "Within the proportional range, twice the load gives twice the extension. Zero load gives zero extension. The graph is straight and goes through the origin.",
        },
        {
          stepTitle: "4. What spring constant k tells you & how to rearrange",
          plainExplain:
            "The spring constant $k$ tells you how stiff a spring is — specifically **how many newtons of force are needed to stretch it by $1\\text{ metre}$ (or $1\\text{ cm}$)**. A massive car-suspension spring has a huge $k$, whereas a clickable pen spring has a tiny $k$. Use $k = \\frac{F}{x}$ and $x = \\frac{F}{k}$ (divide extension in $\\text{cm}$ by $100$ first if $\\text{N/m}$ is required).",
        },
        {
          stepTitle: "5. Where proportionality ends",
          plainExplain:
            "At the **limit of proportionality**, the straight section of the graph ends. Force and extension stop growing in a fixed ratio. A bend alone does not show permanent stretching. Remove the load to test whether the spring returns to its original length. Pressure is outside this school study list.",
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
          plainMeaning: "Pull from the suspended load at rest. Its weight is $mg$; use the value of $g$ in the question.",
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
    bookTitle: "Cambridge IGCSE Physics Coursebook · 3rd ed. (2021 reference; check your copy)",
    chapterLabel: "Ch. 6 Energy stores and transfers · 0625 [1.7.1; efficiency 1.7.3] (p. 104–124)",
    sections: [
      {
        section: "6.1 Energy stores (Core — exact 7 syllabus stores)",
        pages: "School list: Ch. 6, pp. 104–124",
        summary:
          "For 0625, learn these seven stores. Then say how energy is transferred between them. For example: light is a wave carrying energy, not a store.",
        keyIdeas: [
          "Motion & position stores (3): **kinetic** (moving mass), **gravitational potential** (raised height), **elastic (strain)** (stretched/compressed object).",
          "Matter & field stores (4): **chemical** (fuels, food, cells), **internal (thermal)** (temperature/particles), **nuclear** (atomic nuclei), and **electrostatic** (separated electric charges).",
          "Sound and light transfer energy by waves. Sound needs a material to travel through; light can travel through a vacuum.",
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
          "The total energy of an isolated system stays constant. A device can store some of the energy it receives. Include any change in its stores as well as the energy it transfers out.",
        keyIdeas: [
          "Trace transfers by a force doing work, an electric current, heating, or waves such as light and sound.",
          "In a **Sankey diagram**, arrow width is drawn strictly to scale proportional to energy/power; useful output stays horizontal while wasted energy (usually warming surroundings) branches downward.",
          "Sliding friction transfers mechanical energy into the internal energy stores of the surfaces and their surroundings.",
        ],
        miniExample: {
          question:
            "In steady use a lamp receives 400 J each second. It transfers 140 J by useful light; the rest heats the surroundings. Find the wasted energy each second and the percentage efficiency.",
          solution:
            "By conservation of energy: wasted internal (thermal) energy $= 400 - 140 = 260\\text{ J}$ per second. Efficiency $= \\frac{140}{400} \\times 100\\% = 35\\%$.",
        },
        commonMistake:
          "Drawing Sankey diagram arrows with arbitrary widths instead of counting grid squares to match the joule ratio.",
      },
      {
        section: "6.4 Energy calculations & efficiency (Extended)",
        pages: "School list: Ch. 6, pp. 104–124",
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
            "Height change is $-5.0\\text{ m}$. Thus $\\Delta E_p=2.0\\times9.8\\times(-5.0)=-98\\text{ J}$. The loss is 98 J, so kinetic energy rises by 98 J. From rest, $\\frac12(2.0)v^2=98$ and $v=\\sqrt{98}\\approx9.9\\text{ m/s}$.",
        },
        commonMistake:
          "Leaving efficiency above $100\\%$ or forgetting to take the square root at the final step of $v = \\sqrt{2E_k/m}$.",
      },
    ],
    examinerNote:
      "For a vertical drop from rest without air resistance, $v=\\sqrt{2gh}$. Here $h$ is the positive distance fallen. Mass cancels.",
    zeroToMastery: {
      bigPicture:
        "Think of energy like money that never gets created or destroyed — it simply moves from one bank account to another. Cambridge 0625 (2026) recognises **7 official bank accounts (stores)** and **4 couriers (transfer pathways)** that move money between them. When energy spreads out to warm the surrounding air, we call it wasted thermal energy — and Sankey diagrams show that split visually.",
      stepByStep: [
        {
          stepTitle: "1. The exact 7 official 2026 Energy Stores ('bank accounts')",
          plainExplain:
            "Learn these seven labels for this course: kinetic (motion), gravitational potential (height), chemical (food and fuels), elastic (an extended spring), nuclear (atomic nuclei), electrostatic (separated charges), and internal (particles’ motion and interactions).",
        },
        {
          stepTitle: "2. The 4 Energy Transfer Pathways ('couriers')",
          plainExplain:
            "Follow the energy by asking four questions. Does a force do work? Is there an electric current? Does a hotter object heat a cooler one? Do waves carry energy away? Light and sound are examples of that last route.",
        },
        {
          stepTitle: "3. Conservation of energy & Sankey diagrams",
          plainExplain:
            "Input energy = energy transferred out + increase in stored energy. A lamp running steadily stores no extra energy, so all its input can be split between useful light and other outputs. Arrow widths show the amounts.",
        },
        {
          stepTitle: "4. Changes in height energy and kinetic energy",
          plainExplain:
            "Use final height minus initial height for $\\Delta h$. Then $\\Delta E_p=mg\\Delta h$: it is negative on a descent. For a free fall without drag the kinetic energy gain equals the magnitude of that loss. Use $E_k=\\frac12mv^2$ and take the square root to get speed.",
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
          unit: "N/kg",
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
        "Convert grams to kilograms by dividing by 1000. Use height in metres and speed in m/s. Near Earth, use $g=9.8\\text{ N/kg}$ unless told otherwise.",
        "Write whether the question starts with height ($\\Delta E_p = mg\\Delta h$) or speed ($E_k = \\frac{1}{2}mv^2$).",
        "For a fall from rest with no drag, use the positive drop distance $h$ in $v=\\sqrt{2gh}$. With a starting speed, add the initial kinetic energy first.",
        "For efficiency, divide ONLY the **useful** output by total input and multiply by $100\\%$; wasted energy $= \\text{Total in} - \\text{Useful out}$.",
      ],
    },
  },

  "phys-ch7-resources": {
    bookTitle: "Cambridge IGCSE Physics Coursebook · 3rd ed. (2021 reference; check your copy)",
    chapterLabel: "Ch. 7 Energy resources · 0625 [1.7.3] (p. 125–140)",
    sections: [
      {
        section: "7.1 The energy we use (Core)",
        pages: "School list: Ch. 7, pp. 125–140",
        summary:
          "Power grids balance dependable dispatchable fuel against low-carbon renewables that often vary with weather. Almost every electricity station converts thermal or fluid energy into kinetic rotation of a turbine driving a generator.",
        keyIdeas: [
          "Coal, oil and gas release carbon dioxide when burned. A boiler can make steam to drive a turbine and generator. A gas turbine can also use hot gases directly. Nuclear fission releases energy without burning fuel, but produces radioactive waste.",
          "**Renewables:** Solar PV cells (no moving parts), solar water panels, hydroelectric (fast start-up, floods valleys), wind, wave, **tidal** (predictable, with timing that depends on the site), **geothermal** (hot underground rocks), and biofuels (replanting can absorb carbon dioxide, but growing and transporting crops can still cause emissions).",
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
          "Fusion in the Sun releases energy. Sunlight drives winds, evaporation and photosynthesis, so even fossil fuels store energy that originally came from sunlight. Do not confuse the source of energy with renewability.",
        keyIdeas: [
          "Solar-origin resources: solar panels/cells, **wind** (unequal solar heating of atmosphere), **wave** (wind over ocean), **hydroelectric** (sun evaporates water for rain), **biofuels & fossil fuels** (ancient or current photosynthesis).",
          "Three exceptions in this syllabus: geothermal (Earth’s internal heat), tidal (mainly the Moon’s gravity), and nuclear (energy from nuclei). The Sun’s gravity also affects tides; sunlight does not drive them.",
          "Supplement: light nuclei combine in fusion. Scientists are researching how to sustain and control fusion to generate electricity. This is different from splitting heavy nuclei by fission.",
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
        "Trace the route from source to output. In a wind turbine, moving air turns blades and a generator. A solar cell needs no turbine. Compare how available and reliable each source is, how much demand it can meet and what it does to the environment.",
      stepByStep: [
        {
          stepTitle: "1. How electricity is made in most power stations",
          plainExplain:
            "A boiler can make steam to spin a turbine linked to a generator. Moving air or water can drive a turbine directly. Wave devices capture the movement of water in several ways. Solar cells produce electricity directly; solar collectors heat water.",
        },
        {
          stepTitle: "2. Renewable vs Non-renewable sorted cleanly",
          plainExplain:
            "Coal, oil, natural gas and uranium are finite. Wind, waves, tides and sunlight are replenished. Biofuels can be renewable if new plants grow as quickly as the fuel is used.",
        },
        {
          stepTitle: "3. Why the Sun drives almost every resource",
          plainExplain:
            "Fusion in the Sun releases energy. Uneven heating drives wind, which makes waves. Solar heating also evaporates water: rain at higher ground can supply reservoirs. Photosynthesis stores energy in plants. Ancient organisms are the source of fossil fuels.",
          checkYourself:
            "Careful! Even though coal and oil are non-renewable, their energy STILL originally came from ancient sunlight.",
        },
        {
          stepTitle: "4. Memorise the ONLY 3 non-solar exceptions",
          plainExplain:
            "Geothermal energy comes from heat inside Earth. Fission releases energy from atomic nuclei. Tides are driven by gravity, mainly from the Moon. All three are exceptions to the sunlight route.",
        },
        {
          stepTitle: "5. Compare two sources using evidence",
          plainExplain:
            "Compare the same feature on both sides. For instance, wind needs no fuel but output falls on calm days. Gas output can follow demand when fuel is available, but burning gas releases carbon dioxide. Link your choice to the place and the scale of demand.",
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
          plainMeaning: "Splitting heavy nuclei. No fuel is burned in fission; radioactive waste needs safe management.",
        },
        {
          symbol: "3 Non-Solar",
          standsFor: "Nuclear, Geothermal, Tidal",
          unit: "Exam checklist",
          plainMeaning: "The three sources in this syllabus that do not rely on solar radiation.",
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
    bookTitle: "Cambridge IGCSE Physics Coursebook · 3rd ed. (2021 reference; check your copy)",
    chapterLabel: "Ch. 8 Work and power · 0625 [1.7.2 & 1.7.4] (p. 141–154)",
    sections: [
      {
        section: "8.1 Doing work & 8.2 Calculating work done (Core)",
        pages: "p. 141–147",
        summary:
          "In physics, holding a heavy suitcase still or carrying it sideways on a flat floor does zero mechanical work against gravity because there is no vertical movement in the direction of the lifting force. Mechanical work equals total energy transferred.",
        keyIdeas: [
          "Equation: $W = F \\times d = \\Delta E$, measured in joules ($1\\text{ J} = 1\\text{ N m}$), where $d$ is distance moved **in the direction of force** $F$.",
          "Work against gravity is $mg\\Delta h$ for a vertical rise $\\Delta h$ near Earth. At constant speed, without other vertical forces, the lifting force equals the weight.",
          "At steady speed on a rough ramp the push does extra work against friction, in addition to the gain in gravitational potential energy.",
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
          "Two motors lifting the same mass through the same height do equal work against gravity. The faster lift has higher useful average power. Input energy can differ if the motors have different efficiencies.",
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
      "Use one line for work in joules and another for average power in watts. Convert minutes to seconds before dividing.",
    zeroToMastery: {
      bigPicture:
        "In everyday English, standing still holding heavy shopping bags feels like hard 'work'. In physics, **work done is strictly** $0\\text{ J}$ unless a force actually moves something along the line you push or lift. Meanwhile, **power** simply measures **how fast** that work happens — sprinting vs walking up the same stairs transfers equal energy, yet sprinting develops way more power.",
      stepByStep: [
        {
          stepTitle: "1. When is mechanical work done — and when is it ZERO?",
          plainExplain:
            "A constant force does work according to the displacement along it. Push a fixed wall: no displacement, so no work. Carry a box horizontally: your upward force does zero work. A force opposing motion does negative work on the object.",
        },
        {
          stepTitle: "2. Computing Work Done (W = Fd) & vertical lifting (W = mgh)",
          plainExplain:
            "For a steady vertical lift with no other resistance, the lifting force equals weight $mg$. If the object accelerates, these forces need not be equal. The work against gravity is still $mgh$ for a rise of height $h$.",
          checkYourself:
            "Lifting a $10\\text{ kg}$ crate up $2.0\\text{ m}$: first weight $F = 10 \\times 9.8 = 98\\text{ N}$, then $W = 98 \\times 2.0 = 196\\text{ J}$.",
        },
        {
          stepTitle: "3. What Power really measures (rate of energy transfer)",
          plainExplain:
            "Two people of equal mass climb the same stairs. One takes 10 s, the other 2.5 s. The second does the same work against gravity in a quarter of the time, so their useful average power is four times as large.",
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
    bookTitle: "Biology for Cambridge IGCSE · Jones & Jones, 4th ed.",
    chapterLabel: "Ch. 4 Biological molecules (p. 68–77)",
    zeroToMastery: {
      bigPicture: "Start with a potato. It looks like one object, but inside its cells are water, starch, proteins and more. A molecule is a group of atoms joined together. What the atoms build matters: a single sugar and a long chain of sugars behave differently.",
      stepByStep: [
        {
          stepTitle: "Zoom in: potato → cell → molecule",
          plainExplain: "Glucose is a small sugar molecule. A starch molecule is a chain containing many joined glucose units. Both are carbohydrates, but a test for a whole chain is not the same as a test for a small sugar.",
          checkYourself: "Picture a bag of necklaces and loose beads. Finding a necklace is evidence for a chain, not proof that there are loose beads too. Could starch be present even when no free glucose is detected? Yes.",
        },
        {
          stepTitle: "Use two portions to ask two different questions",
          plainExplain: "A reagent is a test chemical. Add iodine solution to the first portion: blue-black detects starch. On the second portion, heated Benedict’s solution can turn green, yellow, orange or brick-red when a reducing sugar is present. These are not steps performed in the same tube.",
          checkYourself: "Sample A turns iodine blue-black while heated Benedict’s stays blue. What can you name? Starch was detected; reducing sugar was not detected. You cannot name the original food.",
        },
        {
          stepTitle: "Read across DNA before reading along it",
          plainExplain: "DNA stores information. Think of a twisted ladder. Across each rung A pairs with T and C pairs with G. Along one side, the order of these letters carries instructions for the order of amino acids, the building blocks of a protein.",
          checkYourself: "One strand reads A–C–G–T from top to bottom. What goes directly opposite each letter? T–G–C–A in the same drawn order. A pair is read across, not down.",
        },
      ],
      howToSolveSteps: ["Identify what the question is asking about: a building block, a test result or a DNA base.", "For a test, give the reagent and any condition needed, then describe the visible change.", "State only what that observation supports. One positive test does not reveal every substance in a mixture."],
    },
    sections: [
      {
        section: "4.1 Carbohydrates, fats and proteins (+ Food Tests)",
        pages: "p. 70–76",
        summary:
          "Starch and proteins are long chains of small units. A typical fat has three fatty acids joined to glycerol. Food tests help distinguish these molecules in a mixture.",
        keyIdeas: [
          "**Elements & monomers:** Carbohydrates (C, H, O): glucose $\\to$ starch/glycogen/cellulose. Fats/oils (C, H, O): 3 fatty acids + 1 glycerol. Proteins (C, H, O, **N**): long folded chains of **amino acids**.",
          "**Starch:** Add **iodine solution** (yellow-brown $\\to$ **blue-black** if starch present).",
          "**Reducing sugars (e.g. glucose):** Add **Benedict's solution** and heat in a water bath at $80\\,^{\\circ}\\text{C}$ (blue $\\to$ green/yellow/orange/**brick-red** precipitate).",
          "**Proteins & Lipids & Vit C:** **Biuret** test (blue $\\to$ **purple/lilac** for protein); **Ethanol emulsion** test (dissolve in ethanol + pour into water $\\to$ **cloudy white emulsion** for lipids); **DCPIP** test (blue-purple dye turns **colourless** with vitamin C).",
        ],
        miniExample: {
          question:
            "A student takes full-fat milk and tests separate samples with Benedict's (heated), Biuret, and ethanol/water. Describe the positive observations expected.",
          solution:
            "Benedict's turns **blue to orange/brick-red** (reducing sugar lactose present); Biuret turns **blue to purple** (milk protein casein present); Ethanol + water forms a **cloudy white emulsion** (milk fats present).",
        },
        commonMistake:
          "Forgetting to mention **heating** for Benedict's test, or testing for water-insoluble lipids without shaking with **ethanol** first.",
      },
      {
        section: "4.2 The structure of DNA",
        pages: "p. 77",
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
      "A strong test description gives the reagent, the procedure and the positive observation. Give the negative result too if the question asks for it.",
  },

  "bio-ch5-enzymes": {
    bookTitle: "Biology for Cambridge IGCSE · Jones & Jones, 4th ed.",
    chapterLabel: "Ch. 5 Enzymes (p. 83–91)",
    zeroToMastery: {
      bigPicture: "Think of milk sugar as two smaller sugars joined together. Lactase is an enzyme: a protein that speeds up the reaction separating them without being used up. The milk sugar, lactose, is its substrate. Keep track of what changes and what can be used again.",
      stepByStep: [
        {
          stepTitle: "Label the “before”, “during” and “after”",
          plainExplain: "Before: lactose approaches a groove on lactase called the active site. During: the shapes fit and a temporary enzyme–substrate complex forms. After: the products glucose and galactose leave. Lactase is still there, with a free active site.",
          checkYourself: "If 20 lactose molecules are split one after another, do you need 20 separate lactase molecules? Not necessarily. The same enzyme can work repeatedly when products leave.",
        },
        {
          stepTitle: "Two slow reactions can have different causes",
          plainExplain: "In the cold, particles move slowly. As temperature rises, successful collisions happen more often, so more product forms each second. Too much heat can change the protein’s shape: its active site no longer fits well. This loss of its working shape is denaturation.",
          checkYourself: "Two tubes are slow, one after chilling and one after boiling. Return both to a suitable temperature. Which is more likely to recover? The chilled one: slow movement is not the same as losing shape.",
        },
        {
          stepTitle: "Separate a fast measurement from a true optimum",
          plainExplain: "Rate tells you how much changes per unit time. Suppose two equal samples reach the same endpoint in 60 and 20 seconds. The second is three times as fast because 60 ÷ 20 = 3. A pH graph compares acidity instead of temperature.",
          checkYourself: "If pH 7 is fastest out of pH 5, 7 and 9, have you proved the optimum is exactly 7? No. It is the fastest value tested; try values nearby while keeping temperature and amounts fixed.",
        },
      ],
      howToSolveSteps: ["Name what you changed, what you measured and what you kept the same.", "Compare like with like: for equal amounts and the same endpoint, a shorter time means a faster average rate.", "Explain why: use collisions for warming below the optimum, and loss of active-site fit for excessive heat."],
    },
    sections: [
      {
        section: "5.1 Biological catalysts",
        pages: "p. 84–85",
        summary:
          "A catalyst speeds up a reaction without being used up. Enzymes are protein catalysts made by living cells. Some work inside cells; others, like digestive enzymes, work outside them.",
        keyIdeas: [
          "Enzymes are **proteins** functioning as **biological catalysts** — they speed up reactions without being permanently changed or used up.",
          "The **active site** is the region where a substrate binds. Only a substrate with a **complementary** (matching) shape can bind effectively. This explains enzyme specificity.",
          "Binding forms a temporary **enzyme–substrate complex**, converts substrate to products, releases products, and leaves the active site free to repeat.",
        ],
        commonMistake:
          "Saying the enzyme and substrate have the 'same' shape — use the exact keyword **complementary shape**.",
      },
      {
        section: "5.2 Factors that affect enzymes (Temperature & pH)",
        pages: "p. 86–91",
        summary:
          "Temperature changes how often molecules collide and how many enzyme molecules keep a working active site. pH also affects how well the enzyme works.",
        keyIdeas: [
          "**Below the optimum** particles gain kinetic energy as temperature rises. More effective collisions form more enzyme–substrate complexes per second.",
          "**Above the optimum** the rate falls as more enzyme molecules denature and fewer active sites fit the substrate. The optimum depends on the enzyme and the conditions.",
          "**pH effect:** extreme acidity or alkalinity disrupts charges holding the tertiary protein shape, denaturing the active site; stomach **pepsin** peaks at **pH 2**, while salivary/pancreatic **amylase** peaks near **pH 7–7.5**.",
        ],
        miniExample: {
          question:
            "Explain why boiling amylase before mixing it with starch gives a blue-black iodine result even after cooling back to $37\\,^{\\circ}\\text{C}$.",
          solution:
            "Boiling **denatured** amylase — high temperature permanently altered its **active site shape** so starch no longer fits as a complementary substrate. Cooling does not restore the working shape after boiling in this example. Starch remains, so iodine turns blue-black.",
        },
        commonMistake:
          "An enzyme is a molecule. Chilling usually reduces activity temporarily. Excessive heating can permanently alter the active site.",
      },
    ],
    examinerNote:
      "Always link enzyme rate curves to three ideas: kinetic energy → collision frequency → active site complementary fit / denaturation.",
  },

  "bio-ch6-plant": {
    bookTitle: "Biology for Cambridge IGCSE · Jones & Jones, 4th ed.",
    chapterLabel: "Ch. 6 Plant nutrition (p. 98–116)",
    zeroToMastery: {
      bigPicture: "How can a growing leaf make food without eating? Its cells build sugar from carbon dioxide in air and water from the roots. Chlorophyll, a green pigment inside tiny structures called chloroplasts, absorbs the light energy needed to make the sugar.",
      stepByStep: [
        {
          stepTitle: "Trace what enters, not just what points at the leaf",
          plainExplain: "A stoma is a pore. Carbon dioxide moves through this doorway, through air spaces inside the leaf and into cells. A vein carries water in tubes called xylem. Light takes a different route: it passes through the leaf surface and reaches the chloroplasts.",
          checkYourself: "Which supplies carbon atoms for glucose: water, carbon dioxide or light? Carbon dioxide. Light supplies energy; water and carbon dioxide supply matter.",
        },
        {
          stepTitle: "Read a flat graph as a clue, not an answer",
          plainExplain: "Imagine oxygen output rises from 2 to 5 units as light increases, then stays at 5 despite brighter light. More light no longer helps under those conditions. Hold light and temperature steady. If adding carbon dioxide raises output to 8, it was restricting the earlier rate.",
          checkYourself: "A flat line alone does not tell you which other factor was limiting. What comparison identified carbon dioxide here? The rate increased when that was the only supply changed.",
        },
        {
          stepTitle: "Follow the sugar after it is made",
          plainExplain: "The plant can use glucose in respiration, a process that releases energy. It can make insoluble starch for storage, or soluble sucrose for transport in tubes called phloem. Roots also supply mineral ions: nitrate provides nitrogen for amino acids, and magnesium helps the plant make chlorophyll.",
          checkYourself: "At night, does the plant stop releasing energy? No. Photosynthesis needs light, but respiration continues using sugars the plant already has.",
        },
      ],
      howToSolveSteps: ["Separate raw materials, the source of energy and the products before writing the equation.", "For a leaf feature, trace its job: a pore lets gas enter; air spaces give gas access to many cells.", "For a graph, state what increased or stopped changing. Identify the limiting factor only if a comparison supports it."],
    },
    sections: [
      {
        section: "6.1 Making carbohydrates using light energy",
        pages: "p. 99–102",
        summary:
          "Chlorophyll absorbs light energy. During photosynthesis a plant uses that energy to make carbohydrate from carbon dioxide and water, releasing oxygen. The plant can use the glucose or turn it into materials for growth, storage and transport.",
        keyIdeas: [
          "Word & balanced equation: $6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{light, chlorophyll}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$.",
          "Five fates of glucose: **respiration**, **starch** storage (insoluble, does not upset osmosis), **sucrose** translocation in phloem, **cellulose** cell walls, and **nectar** to attract pollinators.",
          "Essential mineral ions: **nitrate ions** ($\\text{NO}_3^-$) supply nitrogen to make amino acids/proteins; **magnesium ions** ($\\text{Mg}^{2+}$) are needed to build **chlorophyll** (deficiency causes yellow chlorotic leaves).",
        ],
        commonMistake:
          "Confusing sucrose and starch: plants **transport** sugar in phloem as **sucrose**, and **store** carbohydrate inside cells as **starch**.",
      },
      {
        section: "6.2 Leaves (Structure & adaptations)",
        pages: "p. 103–106",
        summary:
          "Imagine slicing a leaf across its thickness. Cells near the lit surface absorb light; air spaces connect the pores to cells farther inside. Veins supply water to the living leaf.",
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
        pages: "p. 107–116",
        summary:
          "Increasing one input speeds photosynthesis only while that input is in short supply. Once the curve levels off horizontally, a different environmental variable has become the **limiting factor**.",
        keyIdeas: [
          "Three main limiting factors: **light intensity**, **carbon dioxide concentration**, and **temperature** (affecting photosynthesis enzymes).",
          "**Reading a limiting-factor graph:** on the rising slope, the variable plotted on the $x$-axis is limiting; on the flat plateau, another factor (such as temperature or $\\text{CO}_2$) is limiting.",
          "**Hydrogencarbonate indicator** around aquatic pondweed turns **purple** in bright light (net $\\text{CO}_2$ uptake), stays **red** at the compensation point, and turns **yellow** in the dark (respiration releases $\\text{CO}_2$).",
        ],
        miniExample: {
          question:
            "At constant temperature, a pondweed lamp experiment levels off at $32\\text{ bubbles/min}$ at $20\\,^{\\circ}\\text{C}$, then jumps to $48\\text{ bubbles/min}$ when $\\text{NaHCO}_3$ is added. Identify what limited the first plateau.",
          solution:
            "Adding $\\text{NaHCO}_3$ raised dissolved **carbon dioxide concentration** and lifted the rate, supporting the conclusion that $\\text{CO}_2$ **concentration** had been limiting the rate on the $32\\text{ bubbles/min}$ plateau.",
        },
        commonMistake:
          "Claiming light intensity is still limiting on a flat horizontal plateau — a flat line explicitly shows increasing the $x$-axis factor no longer helps.",
      },
      {
        section: "Read a leaf cross-section from top to bottom",
        summary: "A broad, thin leaf has a large surface to intercept light and short paths for gases to diffuse. Use these functions to identify each layer even when a diagram is unfamiliar.",
        keyIdeas: [
          "Light passes through the waxy cuticle and transparent upper epidermis to closely packed palisade cells. Their many chloroplasts absorb light. The cuticle reduces evaporation.",
          "Irregular spongy mesophyll cells leave connected air spaces. Carbon dioxide travels from a stoma through these spaces and dissolves on moist cell surfaces before entering cells.",
          "Look for paired guard cells around each pore, often in the lower epidermis. Their shape changes the opening. A vein contains xylem delivering water and phloem carrying sucrose away from a photosynthesising leaf.",
        ],
        miniExample: {
          question: "How might closing stomata on a hot afternoon protect a plant but slow photosynthesis?",
          solution: "Smaller openings reduce water vapour loss. They also reduce entry of carbon dioxide, so carbon dioxide can become limiting despite abundant light.",
        },
      },
    ],
    examinerNote:
      "Remember plants carry out respiration 24 hours a day; in bright light, photosynthesis rate simply exceeds respiration rate.",
  },

  "bio-ch7-human": {
    bookTitle: "Biology for Cambridge IGCSE · Jones & Jones, 4th ed.",
    chapterLabel: "Ch. 7 Human nutrition (p. 127–142)",
    zeroToMastery: {
      bigPicture: "Follow one bite of toast, not a list of organ names. The gut is a tube. Until nutrients cross its lining, they are not in your blood. Digestion changes large food molecules into small ones; absorption moves those small molecules across the lining.",
      stepByStep: [
        {
          stepTitle: "Follow a starch chain, not just the mouthful",
          plainExplain: "Teeth break toast into pieces. The molecules in those pieces are still starch. Salivary amylase starts splitting starch into maltose, a smaller sugar. In the small intestine, pancreatic amylase continues this job and maltase splits maltose into glucose.",
          checkYourself: "Imagine chewing with no digestive enzymes present. Would the toast get easier to swallow? Yes. Would chewing alone turn its starch into glucose? No: smaller pieces do not mean smaller molecules.",
        },
        {
          stepTitle: "What happens to butter on the toast?",
          plainExplain: "Bile is a fluid, not an enzyme. It spreads a large fat droplet into many smaller droplets; this is emulsification. More fat surface touches lipase at once. Lipase is the enzyme that changes fat molecules into fatty acids and glycerol.",
          checkYourself: "After bile alone, the droplets are smaller, but the fat molecules have not been chemically digested. Which step makes fatty acids? Lipase acting on the exposed fat.",
        },
        {
          stepTitle: "Follow glucose across the boundary",
          plainExplain: "A villus is one finger-like projection of the small intestine lining. Many villi give a large area for absorption. Glucose crosses a lining one cell thick into a nearby tiny blood vessel. Later a body cell may use glucose in respiration. This later use is assimilation.",
          checkYourself: "Which is absorption: making glucose, crossing the gut lining or using glucose in a cell? Crossing the lining. Most absorbed fat takes a different route, first entering a lymph vessel called a lacteal.",
        },
      ],
      howToSolveSteps: ["Identify the material, then point to where it starts and ends.", "Ask what actually changes: piece size, molecule type, location across the lining, or use inside a cell?", "Link a feature to its benefit: a thin lining shortens the distance to cross; many villi provide more area."],
    },
    sections: [
      {
        section: "7.1 Diet & deficiencies",
        pages: "p. 128–131",
        summary:
          "A balanced diet provides carbohydrates, fats, proteins, vitamins, mineral ions, fibre, and water in the right proportions for a person's age, activity level, and pregnancy/growth state.",
        keyIdeas: [
          "**Vitamin C** (citrus fruits): makes collagen/healthy skin & gums $\\to$ deficiency causes **scurvy** (bleeding gums).",
          "**Vitamin D** (the skin can make it in sunlight; oily fish supplies it in food) & **Calcium** (dairy): strong bones and teeth $\\to$ deficiency causes **rickets** (soft/bowed leg bones).",
          "**Iron** (red meat, spinach): builds haemoglobin in red blood cells $\\to$ deficiency causes **anaemia** (fatigue, reduced $\\text{O}_2$ transport). **Fibre** stimulates peristalsis.",
        ],
        commonMistake:
          "Saying fibre gives energy — dietary fibre (cellulose) is not digested by human enzymes; it adds bulk so gut muscles push food along (peristalsis).",
      },
      {
        section: "7.2 The human digestive system & 7.3 Digestion",
        pages: "p. 132–139",
        summary:
          "Digestion breaks large insoluble food molecules into small soluble ones ready to cross the gut wall, pairing physical crushing/emulsification with region-specific chemical enzymes.",
        keyIdeas: [
          "**Physical digestion:** teeth cut/chew, stomach muscles churn chyme, and **bile salts** (made in liver, stored in gall bladder) **emulsify** large fat droplets into smaller droplets to increase surface area for lipase.",
          "**Stomach (pH 2):** HCl kills ingested bacteria and provides acid optimum pH for **pepsin**, a protease that breaks proteins into smaller peptides.",
          "**Mouth & Small Intestine:** **Amylase** breaks starch $\\to$ maltose; **maltase** on epithelial membranes finishes maltose $\\to$ glucose; **trypsin** breaks proteins into smaller peptides and other enzymes complete their digestion to amino acids; **lipase** breaks lipids $\\to$ fatty acids + glycerol.",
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
        pages: "p. 140–142",
        summary:
          "Nutrients such as glucose and amino acids cross the wall of the small intestine into the blood. Most absorbed fat first travels in lymph, a separate fluid. Absorption is this movement across the lining, not the breakdown of food.",
        keyIdeas: [
          "**Villi & microvilli** create an enormous internal surface area for rapid diffusion and active transport.",
          "The villus epithelium is **one cell thick**, giving a short diffusion distance. A dense capillary network carries away glucose and amino acids. A central **lacteal** transports absorbed fat in lymph.",
          "**Assimilation** is using absorbed molecules inside body cells (e.g. amino acids built into enzymes/muscle proteins; glucose respired or stored as glycogen).",
        ],
        commonMistake:
          "Saying 'egestion is excretion of urea' — undigested food leaving the anus is **egestion**, whereas metabolic waste urea leaving kidneys is **excretion**.",
      },
      {
        section: "How teeth and muscles prepare food",
        summary: "Chew a piece of bread in your imagination. Different teeth apply pressure in different ways. The stomach continues the physical work by contracting its muscular walls and mixing food with gastric juice.",
        keyIdeas: [
          "Flat-edged incisors cut a bite. Pointed canines tear it. The broad, uneven surfaces of premolars and molars crush and grind it.",
          "In a cross-section, start at the crown. Hard enamel protects the underlying dentine. In the centre, pulp contains blood vessels supplying the tooth and nerves sensitive to damage.",
          "Cement covers the root, where fibres anchor the tooth in its jawbone socket. Gum tissue surrounds the neck of the tooth.",
        ],
        miniExample: {
          question: "A cube of food with 2 cm sides is divided into eight cubes of side 1 cm. How does this affect enzyme access?",
          solution: "The large cube exposes 6 × 2² = 24 cm². The small cubes expose 8 × 6 × 1² = 48 cm². Twice as much surface is available to enzymes even though the total volume is still 8 cm³.",
        },
      },
      {
        section: "Trace food and digestive secretions on a diagram",
        summary: "Distinguish the tube that carries food from the organs that add digestive fluids. Start at the mouth and follow a swallowed mouthful to the end of the alimentary canal.",
        keyIdeas: [
          "Salivary glands release saliva into the mouth. Waves of muscle contraction called peristalsis push a swallowed bolus down the oesophagus to the stomach.",
          "The duodenum receives acidic food from the stomach, bile from the liver via the gall bladder and enzymes from the pancreas. Digestion continues and the small intestine absorbs nutrients.",
          "Most water is absorbed in the small intestine. The colon absorbs more. The rectum stores faeces before they leave through the anus.",
        ],
        miniExample: {
          question: "Does food travel through the pancreas? Explain how a blocked pancreatic duct could affect digestion.",
          solution: "Food stays inside the gut. A blocked duct prevents pancreatic enzymes reaching the duodenum, so less starch, protein and fat can be digested there.",
        },
      },
    ],
    examinerNote:
      "For a villus question, link each feature to how it helps absorption. Name the nutrients entering blood or lymph if the question asks where they go.",
  },

  /* ---------------- CHEMISTRY 0620 ---------------- */
  "chem-ch3-bonding": {
    bookTitle: "Chemistry for Cambridge IGCSE · Harwood, Millington & Lodge, 5th ed.",
    chapterLabel: "Ch. 3 Chemical bonding (p. 49–71)",
    sections: [
      {
        section: "3.1 Elements, compounds and covalent bonding",
        pages: "p. 49–56",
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
        section: "3.2 Ions and ionic bonding",
        pages: "p. 57–61",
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
        section: "3.3 Giant ionic, covalent and metallic structures",
        pages: "p. 62–71",
        summary:
          "In a giant structure the pattern of bonds extends throughout a crystal. To explain a property, identify the particles, what holds them together and which particles can move.",
        keyIdeas: [
          "**Ionic lattices** contain alternating positive and negative ions. If a layer shifts and like charges line up, repulsion can split the crystal. This explains brittleness.",
          "**Diamond & $\\text{SiO}_2$:** each C joins 4 others tetrahedrally (each Si joins 4 O, each O joins 2 Si) $\\to$ very hard, very high m.p., **non-conductor** (no free electrons).",
          "**Graphite:** each C forms **3 covalent bonds** in flat hexagonal sheets; layers held by weak forces **slide** over each other (lubricant), and **1 delocalised electron per C** moves along layers to **conduct electricity**.",
          "**Metallic bonding:** regular giant lattice of **positive metal ions** surrounded by a **sea of delocalised electrons** $\\to$ conducts heat/electricity and is **malleable/ductile** as ion layers slide without breaking metallic attraction.",
        ],
        commonMistake:
          "Writing 'graphite conducts because ions move' — graphite has no ions; delocalised **electrons** carry the current.",
      },
      {
        section: "Build a dot-and-cross diagram from scratch",
        summary: "Dots and crosses are bookkeeping symbols for electrons from different atoms. Count the outer electrons you start with, distribute them, then check that none have appeared or disappeared.",
        keyIdeas: [
          "For water, draw oxygen with six dots available and two hydrogens with one cross each. Draw one dot and one cross in each O–H overlap. The remaining four dots form two lone pairs on oxygen.",
          "For O₂ each atom needs two more electrons in its outer shell. Draw two shared pairs and two lone pairs per oxygen. There are twelve outer electrons in the whole diagram.",
          "For NaCl, show the sodium electron transferred to chlorine. Draw separate ions in brackets with their charges. The chloride outer shell has seven of its own electrons and one from sodium.",
        ],
        miniExample: {
          question: "How many shared and lone pairs are in one NH₃ molecule? Nitrogen has five outer electrons.",
          solution: "Five from nitrogen and three from hydrogen give eight electrons. Three N–H shared pairs use six. Two electrons remain together as one lone pair on nitrogen. Each hydrogen now counts two electrons and nitrogen counts eight.",
        },
      },
    ],
    examinerNote:
      "Always pair the exact structure keyword ('giant ionic lattice' vs 'simple molecular with weak intermolecular forces') with the physical property.",
  },

  "chem-ch4-formulae": {
    bookTitle: "Chemistry for Cambridge IGCSE · Harwood, Millington & Lodge, 5th ed.",
    chapterLabel: "Ch. 4 Chemical formulae and equations (p. 75–97)",
    sections: [
      {
        section: "4.1 Chemical names & formulae",
        pages: "p. 75–82",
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
        pages: "p. 83–86",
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
        section: "4.3 Relative masses and reacting masses",
        pages: "p. 87–97",
        summary:
          "Relative atomic mass is a weighted average that accounts for isotopes. Add the relative masses of all atoms in one formula to get the relative molecular or formula mass.",
        keyIdeas: [
          "Use the periodic table’s relative atomic mass, not the proton number. Relative masses have no units.",
          "Count every atom in a bracketed group. In Ca(OH)₂, the two OH groups contribute 2 × (16 + 1) = 34 to a total of 74.",
          "Include water of crystallisation. In CuSO₄·5H₂O the five waters contribute 90 to a total of 250 when Cu = 64.",
          "Multiply each relative mass by its coefficient to compare reacting masses. In a closed system the total mass stays the same.",
        ],
        miniExample: {
          question: "CaCO₃ breaks down into CaO and CO₂. How much solid remains after 25 g of pure CaCO₃ decomposes completely?",
          solution: "CaCO₃ has relative mass 100, CaO has 56 and CO₂ has 44. A quarter of 100 g gives a quarter of 56 g, so 14 g remains. The other 11 g is carbon dioxide.",
        },
      },
    ],
    examinerNote:
      "Check both atom counts and total charge. For reacting masses include every product, even a gas that escapes.",
  },

  "chem-ch5-calc": {
    bookTitle: "Chemistry for Cambridge IGCSE · Harwood, Millington & Lodge, 5th ed.",
    chapterLabel: "Ch. 5 Chemical calculations (p. 101–123)",
    sections: [
      {
        section: "5.1 The mole & Avogadro's constant",
        pages: "p. 101–106",
        summary:
          "Chemists count particles in moles because atoms are too tiny to count one by one. One mole contains about $6.02 \\times 10^{23}$ specified particles. Name the particles first. One mole of oxygen molecules contains two moles of oxygen atoms.",
        keyIdeas: [
          "Avogadro's constant $N_A = 6.02 \\times 10^{23}\\text{ particles/mol}$.",
          "Divide mass in grams by molar mass in g/mol to find the amount in moles. $n = \\frac{m}{M}$ and $m = n \\times M$.",
          "Double-check diatomic gases ($\\text{H}_2, \\text{N}_2, \\text{O}_2, \\text{Cl}_2$): $M_r(\\text{O}_2) = 32$, not $16$.",
        ],
        commonMistake:
          "Using $A_r = 16$ instead of $M_r = 32$ for oxygen gas $\\text{O}_2$.",
      },
      {
        section: "Find empirical and molecular formulae",
        pages: "p. 105–106",
        summary: "The empirical formula gives the simplest whole-number ratio of atoms. The molecular formula counts the atoms in one molecule. Use relative molecular mass to find the multiplier.",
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
      {
        section: "5.2 Reacting masses, limiting reactants and gas volumes",
        pages: "p. 107–115",
        summary:
          "Balanced coefficients give exact mole ratios between reactants and products. Compare the amounts with the ratio in the equation. In exact proportions both reactants run out together. Otherwise the one used up first sets the maximum product.",
        keyIdeas: [
          "**Molar gas volume (r.t.p.):** $1\\text{ mol}$ of ANY gas $= 24\\text{ dm}^3 = 24\\,000\\text{ cm}^3$ $\\implies V(\\text{dm}^3) = n \\times 24$.",
          "Convert grams to moles using $n = m/M$. Apply the ratio from the balanced equation. Convert back with $m = nM$, using the product’s molar mass.",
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
        section: "5.3 Solution concentration and titration",
        pages: "p. 115–123",
        summary:
          "A titration measures how much of one solution reacts with a measured volume of another. Convert both volumes to cubic decimetres before using concentrations in mol/dm³.",
        keyIdeas: [
          "**Concentration** is amount divided by final solution volume. For mol/dm³ use moles and dm³. Multiply by molar mass in g/mol to convert to g/dm³.",
          "**Read the burette twice.** The final reading minus the initial reading gives the volume delivered. Repeat and average closely matching results.",
          "**Calculate the known amount** by multiplying concentration by volume in dm³. Use the balanced equation to convert to moles of the other substance, then divide by its own volume.",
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
      {
        section: "Composition, purity or yield?",
        pages: "p. 111–113",
        summary: "All three percentages compare a part with a reference amount. Write down what would count as 100% before reaching for the calculator.",
        keyIdeas: [
          "**Yield & Purity:** $\\%\\text{ yield} = \\frac{\\text{actual mass}}{\\text{theoretical mass}} \\times 100\\%$; $\\%\\text{ purity} = \\frac{\\text{mass of pure substance}}{\\text{total impure sample mass}} \\times 100\\%$.",
          "**Composition** compares the mass of one element with the mass of the entire compound. Include every atom of that element in the formula.",
          "**Purity** compares the mass of the desired substance with the total mass of a sample containing impurities.",
          "**Yield** compares the amount of pure product obtained with the maximum predicted by the balanced equation. An apparent result above 100% suggests wet product, contamination or a calculation error.",
        ],
        miniExample: {
          question: "A 10 g sample contains 8 g of pure CaCO₃. Find the purity, then the mass of oxygen in the sample if the impurities contain no oxygen. Use Ca = 40, C = 12 and O = 16.",
          solution: "Purity = 8 ÷ 10 × 100 = 80%. In pure CaCO₃, oxygen contributes 3 × 16 = 48 out of 100 by mass. So the oxygen mass is 0.48 × 8 = 3.84 g. The 48% applies only to the pure compound.",
        },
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
    chapterLabel: "B-4 Enzymes & B-5 Plant Nutrition (p. 42–52 and 54–72)",
    sections: [
      {
        section: "B-4 Biological catalysts & enzyme denaturation",
        pages: "p. 42–52",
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
        pages: "p. 54–72",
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
    chapterLabel: "C3 Stoichiometry (L1–3) & C4 Electrochemistry (L1–2 · p. 303–320 and 328–338)",
    sections: [
      {
        section: "C3 Stoichiometry (Formulae, balancing & reacting masses)",
        pages: "p. 303–320",
        summary:
          "Write correct neutral chemical formulae from ion charges, balance equations by tuning front coefficients only, and calculate formula mass $M_r$ and simple reacting-mass ratios.",
        keyIdeas: [
          "Balance ionic compound charges first: $\\text{Ca}^{2+} + 2\\text{NO}_3^- \\to \\text{Ca(NO}_3)_2$.",
          "Apply state symbols $(s), (l), (g), (aq)$ and never change subscripts while balancing.",
          "Use $n = m/M_r$ to scale reacting masses cleanly.",
        ],
        commonMistake:
          "Balancing $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$ by altering the water formula to $\\text{H}_2\\text{O}_2$.",
      },
      {
        section: "C4 Electrochemistry (Molten & aqueous electrolysis)",
        pages: "p. 328–338",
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
