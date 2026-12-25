import type { CoursebookDiagramId } from "@/components/study/CoursebookDiagrams";

export interface CoursebookWorkedExample {
  number: string;
  title: string;
  problem: string;
  diagramId?: CoursebookDiagramId;
  diagramLabel?: string;
  steps: Array<{ heading: string; body: string }>;
  answer: string;
}

export interface CoursebookQuickQuestion {
  q: string;
  a: string;
}

export interface CoursebookSectionGuide {
  section: string;
  easyHook: string;
  /** Optional Cambridge crimson subheadings keyed by 0-based paragraph index in `explain` */
  subheadings?: Record<number, string>;
  explain: string[];
  keyWords: Array<{ term: string; meaning: string }>;
  equationBox?: {
    words: string;
    symbols: string;
    units: string;
    rearrangements?: string[];
  };
  workedExample?: CoursebookWorkedExample;
  practicalBox?: {
    title: string;
    imageSrc?: string;
    imageFigure?: string;
    diagramId?: CoursebookDiagramId;
    diagramLabel?: string;
    steps: string[];
    accuracyTip: string;
  };
  quickQuestions?: CoursebookQuickQuestion[];
  examTip: string;
}

export interface WorksheetPrepItem {
  pattern: string;
  recipe: string;
}

export interface CoursebookChapterGuide {
  id: string;
  chapterNumber: number;
  title: string;
  pages: string;
  syllabusCode: string;
  cramMinutes: number;
  worksheetPdf: string;
  scopeBadge?: string;
  coreObjectives: string[];
  extendedObjectives: string[];
  gettingStarted: {
    hookTitle: string;
    story: string;
    takeaway: string;
  };
  sections: Record<string, CoursebookSectionGuide>;
  worksheetPrep: WorksheetPrepItem[];
  summaryRows: Array<{ text: string; extended?: boolean }>;
}

export const PHYSICS_COURSEBOOK_GUIDES: Record<string, CoursebookChapterGuide> = {
  "phys-ch4-moments": {
    id: "phys-ch4-moments",
    chapterNumber: 4,
    title: "Turning effects",
    pages: "p. 68–85",
    syllabusCode: "1.5.2 – 1.5.3",
    cramMinutes: 40,
    worksheetPdf: "/worksheets/physics/Chapter_4_Turning_Effects_Worksheet_0625.pdf",
    coreObjectives: [
      "Describe the moment of a force as a measure of its turning effect and give everyday examples",
      "Calculate moments using moment = force × perpendicular distance from the pivot",
      "Apply the principle of moments to balance beams and see-saws",
      "State the two conditions needed for an object to be in equilibrium",
      "Describe the plumb-line experiment to find the centre of gravity of a flat card (lamina)",
      "Explain how base width and centre of gravity height affect stability",
    ],
    extendedObjectives: [
      "Apply the principle of moments when there is more than one moment on each side of the pivot (including a uniform beam's own weight)",
    ],
    gettingStarted: {
      hookTitle: "Why is a door handle at the far edge — and why do self-righting lifeboats flip back up?",
      story:
        "Try pushing a heavy door right next to its hinges: it barely moves. Push the handle at the opposite edge with the exact same hand force and it swings effortlessly. Both opening a door and keeping a tightrope walker or lifeboat upright come down to ONE idea: forces don't just push things sideways — they try to TURN them around a pivot.",
      takeaway:
        "If you learn two rules in this chapter — (1) Moment = Force × perpendicular distance from pivot, and (2) Balanced means CW moments = ACW moments AND forces cancel — you can solve every Chapter 4 exam question.",
    },
    sections: {
      "4.1": {
        section: "4.1",
        easyHook:
          "Think of a crowbar lifting a boulder, a wheelbarrow's long handles, or a mechanic's long spanner: a longer lever multiplies the turning power of your push.",
        subheadings: {
          1: "Making use of turning effects",
          2: "Why pushing straight into the hinge gives 0 N m",
        },
        explain: [
          "Every turning motion has a **pivot** (also called a fulcrum) — the fixed point the object turns around, such as a door hinge or the centre of a bolt.",
          "The turning effect of a force about a pivot is called its **moment**. Three things make a moment bigger: **(1) a larger force**, **(2) acting further from the pivot**, and **(3) pushing at 90° (right angles)** to the bar or handle.",
          "If a force pushes **directly through the pivot** (like pushing straight into the hinge edge of a door), the perpendicular distance is zero — so the moment is **0 N m** no matter how hard you push.",
        ],
        keyWords: [
          { term: "Pivot", meaning: "The fixed point about which an object turns (rotates)." },
          { term: "Moment of a force", meaning: "A measure of the turning effect of a force about a pivot." },
        ],
        equationBox: {
          words: "moment of a force = force × perpendicular distance from the pivot",
          symbols: "M = F × d",
          units: "M in N m (or N cm)  ·  F in N  ·  d in m (or cm)",
          rearrangements: ["F = M ÷ d", "d = M ÷ F", "Convert cm → m by dividing by 100 (mm → m by dividing by 1000)"],
        },
        quickQuestions: [
          {
            q: "1. Why is a door handle placed as far as possible from the hinges?",
            a: "Maximising perpendicular distance d from the pivot (hinge) means a smaller force F produces the same turning moment M = F × d.",
          },
          {
            q: "2. A mechanic uses a 0.35 m spanner with a 40 N force at 90°. Calculate the moment.",
            a: "M = F × d = 40 N × 0.35 m = 14 N m.",
          },
        ],
        examTip:
          "Never mix cm and m in the same question! Read the final answer line first: if it says 'N cm', keep cm; if it says 'N m', convert cm to m.",
      },
      "4.2": {
        section: "4.2",
        easyHook:
          "Put your finger on the pivot dot and imagine the beam spinning around your finger. Same way as clock hands = Clockwise (CW). Opposite way = Anticlockwise (ACW).",
        subheadings: {
          0: "Perpendicular distance from the pivot",
          1: "Balancing moments (Principle of moments)",
          3: "In equilibrium",
        },
        explain: [
          "**Perpendicular distance rule (including angled ropes!):** Extend the force arrow into a long straight line (its *line of action*). Measure the shortest 90° gap from the pivot to that line. If a rope or cable meets a beam of length `L` at an angle `θ` (e.g. a rock climber's rope at `60°`), use **`d⊥ = L × sin θ`** (or take the perpendicular component `T × sin θ`).",
          "**Principle of moments & additive couples:** When a beam is balanced (in equilibrium), **total clockwise moments = total anticlockwise moments** about the pivot. Always measure EVERY distance from the pivot (add adjacent segments like `y + z`, never measure from the beam's ends!). If two equal opposite forces act on opposite ends of a centre-pivoted bar (one pushing up on the right, one pushing down on the left), **both turn the bar the same way**, so their moments **ADD together**!",
          "**The hidden uniform-beam weight & mass-to-weight:** Whenever a question says *'uniform metre rule'*, *'uniform beam'*, or *'uniform block'*, its own weight pulls straight down at its **exact midpoint** (`50 cm` on a `100 cm` rule, or **half the base width** `w ÷ 2` from a corner of a block!). Always subtract the pivot's ruler reading from each load's reading, and if given **mass in kg**, multiply by **`g = 9.8 N/kg`** first to get weight in N!",
          "**Two conditions for complete equilibrium:** (1) **No resultant force** (for a horizontal beam, upward support force = sum of all downward forces), AND (2) **No resultant turning effect / moment** (total CW moments = total ACW moments). For a hinged beam held up by a rope at the far end, making a load lighter OR moving it closer to the wall hinge lowers its moment and **reduces the rope tension**.",
        ],
        keyWords: [
          { term: "Principle of moments", meaning: "When an object is in equilibrium, the sum of clockwise moments equals the sum of anticlockwise moments about any pivot." },
          { term: "Equilibrium", meaning: "State where there is NO resultant force AND NO resultant moment (balanced in every way)." },
          { term: "Uniform beam", meaning: "A beam whose mass is evenly spread, so its weight acts at its exact geometric midpoint." },
        ],
        workedExample: {
          number: "4.1 & 4.2",
          title: "Balancing a uniform beam with two forces on one side",
          problem:
            "A uniform 2.0 m beam weighs 20 N (acting at its midpoint, 1.0 m from each end). It is pivoted 0.50 m from the left end. A 10 N load hangs at the far right end. What downward force F at the far left end balances the beam — and what upward force does the pivot exert?",
          diagramId: "worked-4-beam",
          diagramLabel: "Uniform 2.0 m beam pivoted at 0.50 m with F = 50 N left, 20 N midpoint weight, 10 N right load, and 80 N upward pivot reaction",
          steps: [
            {
              heading: "Step 1 · Measure EVERY distance from the pivot",
              body: "Pivot is at 0.50 m. Left force F is 0.50 m left of pivot (ACW). Beam midpoint is at 1.0 m, so 1.0 − 0.50 = 0.50 m right of pivot (CW). Right 10 N load is at 2.0 m, so 2.0 − 0.50 = 1.50 m right of pivot (CW).",
            },
            {
              heading: "Step 2 · Write Total ACW moments = Total CW moments",
              body: "ACW: F × 0.50.   CW: (20 × 0.50) + (10 × 1.50) = 10 + 15 = 25 N m.",
            },
            {
              heading: "Step 3 · Solve for F, then find pivot reaction R",
              body: "F × 0.50 = 25 → F = 25 ÷ 0.50 = 50 N. For vertical force balance: upward R = 50 + 20 + 10 = 80 N.",
            },
          ],
          answer: "Downward force F = 50 N; upward support force at pivot R = 80 N.",
        },
        quickQuestions: [
          {
            q: "3. A uniform metre rule is balanced at the 50 cm mark. A 6.0 N weight hangs at 20 cm. Where must a 9.0 N weight hang to balance it?",
            a: "ACW = 6.0 × (50 − 20) = 180 N cm. CW distance = 180 ÷ 9.0 = 20 cm right of pivot → at the 50 + 20 = 70 cm mark.",
          },
          {
            q: "4. State BOTH conditions needed for a beam to be in equilibrium.",
            a: "(1) No resultant force (sum of upward forces = sum of downward forces), AND (2) No resultant moment (total CW moments = total ACW moments).",
          },
        ],
        examTip:
          "Exam trap #1: If a question asks for the 'two conditions for equilibrium', saying only 'moments are balanced' gets 1/2 marks — ALWAYS write BOTH zero resultant force AND zero resultant moment!",
      },
      "4.3": {
        section: "4.3",
        easyHook:
          "Think of a Formula 1 racing car (low, wide, impossible to flip) versus a double-decker bus with passengers standing upstairs (tall, narrow, tips easily on a bend).",
        subheadings: {
          0: "Centre of gravity",
          1: "Why objects topple",
          2: "Designing for stability",
        },
        explain: [
          "Gravity pulls on every tiny atom of an object, but we can replace all those pulls with **one single downward weight arrow** acting through a point called the **centre of gravity (G)**.",
          "**Why objects topple:** Tilt an object about one bottom edge and imagine dropping a straight vertical line down from G. While that vertical line lands **inside the base**, weight creates a turning effect that pulls it **back upright**. The instant that line falls **outside the base**, weight creates a toppling moment and it tips over!",
          "**How to increase stability (2 ways):** **(1) Lower the centre of gravity** (put heavy parts near the bottom, like a weighted Bunsen burner base) and **(2) Widen the base**.",
        ],
        keyWords: [
          { term: "Centre of gravity (G)", meaning: "The single point through which the whole weight of an object may be considered to act." },
          { term: "Stability", meaning: "How easily an object returns to its upright position after being tilted slightly." },
        ],
        practicalBox: {
          title: "Experimental Skills 4.2 · Finding the Centre of Gravity of an Irregular Card (Lamina)",
          imageSrc: "/books/physics-figures/ch4_43_plumbline.jpg",
          imageFigure: "Figure 4.21",
          diagramId: "plumb-line-lamina",
          diagramLabel: "Plumb-line method: hang the irregular card from 3 holes, trace each vertical string line — G is where all lines cross!",
          steps: [
            "Make 3 small holes near the edge of the card. Hang the card freely on a pin held in a clamp stand through hole 1.",
            "Hang a plumb line (a small weight on a thin string) from the same pin in front of the card.",
            "Once both stop swinging, mark the vertical line of the string on the card with a pencil and ruler.",
            "Repeat from hole 2 (and hole 3 as a check). Where the drawn lines cross (intersect) is the centre of gravity G! (No stopwatch is ever needed — nothing is timed!)",
          ],
          accuracyTip: "Make sure the card swings freely without rubbing against the clamp, use a third hole to check that all three lines meet at one point, and remember a stopwatch is NOT needed.",
        },
        quickQuestions: [
          {
            q: "5. Why are passengers forbidden to stand on the upper deck of a double-decker bus?",
            a: "Standing passengers raise the bus's centre of gravity G, so a smaller tilt causes the vertical line from G to pass outside the wheelbase and topple the bus.",
          },
          {
            q: "6. Why do we use a third hole in the plumb-line lamina experiment?",
            a: "To check accuracy — if all three vertical lines intersect at the exact same point, G has been located accurately.",
          },
        ],
        examTip:
          "Never say an object topples 'because it is too heavy'. Always say: 'The vertical line through the centre of gravity falls outside the base, producing a turning moment that topples it.'",
      },
    },
    worksheetPrep: [
      {
        pattern: "Torque wrench / spanner in mm (e.g. 600 mm) asking for smallest force",
        recipe: "Convert mm → m first (÷ 1000 → 0.600 m). Push at 90° at the far end so d is maximum: F = M ÷ d.",
      },
      {
        pattern: "Multiple forces or segments (x, y, z) on a ruler / model-plane rod",
        recipe: "Measure EVERY distance from the pivot (far weight = y + z, never from the end!). Include a uniform rod's own weight at its midpoint, and equate ΣACW = ΣCW. Upward pivot force = sum of all downward forces.",
      },
      {
        pattern: "Two equal forces at opposite ends of a centre-pivoted bar",
        recipe: "Check the spin direction of EACH force around the pivot. Opposite pushes on opposite sides turn the bar the SAME way, so their moments ADD together!",
      },
      {
        pattern: "Hinged wall beam held by a rope + moving/lightening a box",
        recipe: "Take moments about wall hinge P: Tension × PQ = Box weight × distance from P. Lighter box OR closer to wall = smaller moment = lower rope tension.",
      },
      {
        pattern: "Rectangular stone block moment about corner X",
        recipe: "Uniform block's centre of gravity G sits above the centre of its base, so perpendicular distance to corner X is HALF the base width (w ÷ 2).",
      },
      {
        pattern: "Angled rope / rock climber at angle θ (e.g. 60°) + mass in kg",
        recipe: "First convert mass to weight W = m × 9.8. Then use perpendicular distance d⊥ = L × sin θ (so T × L × sin θ = W × d_G)!",
      },
      {
        pattern: "'Show that...' (brake pedal) & plumb-line equipment MCQs",
        recipe: "For 'Show that', write the full unrounded answer first (e.g. 14 × 19.6 = 274.4 ≈ 270 N cm). For lamina centre of gravity, a stopwatch is UNNECESSARY.",
      },
    ],
    summaryRows: [
      { text: "The moment of a force measures its turning effect: M = F × d (units: N m or N cm)." },
      { text: "Distance d must be the perpendicular (90°) distance from the pivot to the line of action of the force." },
      { text: "Increasing the force or increasing the perpendicular distance from the pivot increases the moment." },
      { text: "An object is in equilibrium when there is NO resultant force AND NO resultant moment." },
      { text: "Principle of moments: total clockwise moments = total anticlockwise moments about any pivot.", extended: true },
      { text: "A uniform beam's weight acts at its midpoint; measure all distances from the pivot, not the ruler end.", extended: true },
      { text: "Centre of gravity is found for a flat card by hanging it freely from 2+ holes with a plumb line; the lines cross at G." },
      { text: "Stability improves with a lower centre of gravity and a wider base; an object topples when the vertical through G falls outside the base." },
    ],
  },

  "phys-ch5-matter": {
    id: "phys-ch5-matter",
    chapterNumber: 5,
    title: "Forces and matter (excluding pressure)",
    pages: "p. 86–92",
    syllabusCode: "1.5.1",
    cramMinutes: 30,
    worksheetPdf: "/worksheets/physics/Chapter_5_Forces_and_Matter_Worksheet_0625.pdf",
    scopeBadge: "Study List AH-AC-FM-081: Focus on 5.1–5.3 only · Pressure (5.4–5.5) is EXCLUDED",
    coreObjectives: [
      "Recall that forces can change the size and shape of a solid (stretch, squash, bend, twist)",
      "Plot and interpret load–extension graphs and describe the spring experiment accurately",
      "Calculate extension using extension = loaded length − original unstretched length",
      "Identify the limit of proportionality on a load–extension graph",
    ],
    extendedObjectives: [
      "Define spring constant k as force per unit extension and calculate using F = kx (k = F / x)",
      "Recognise how stiffer vs softer springs appear on load–extension graphs (steeper gradient = larger k when load is on the y-axis)",
    ],
    gettingStarted: {
      hookTitle: "Rubber band vs paperclip — why do springs work as accurate weighing scales?",
      story:
        "Pull a rubber band and let go: it snaps straight back. Bend a metal paperclip too far: it stays bent forever. Inside every spring balance (newton meter) is a steel spring designed to stay in its 'sweet spot' where every extra 1 N of weight stretches it by the exact same extra distance.",
      takeaway:
        "One golden habit wins 90% of Chapter 5 marks: ALWAYS subtract the original unstretched length L₀ first to get extension x = L − L₀, and add L₀ back if asked for total length!",
    },
    sections: {
      "5.1": {
        section: "5.1",
        easyHook:
          "To stretch or squash an object without sending it flying across the room, you always need TWO opposite forces (like the clamp pulling up and the hanging weight pulling down).",
        subheadings: {
          0: "Changing size and shape",
          1: "Elastic vs plastic deformation",
        },
        explain: [
          "A force doesn't only change an object's motion — opposing forces can **change its size and shape**: stretching (tension), squashing (compression), bending, or twisting.",
          "**Elastic deformation:** When you remove the load, the material returns completely to its original shape and length (like a spring stretched gently).",
          "**Plastic (permanent) deformation:** If stretched too far (past its elastic limit), the material stays permanently longer even after the load is taken off.",
        ],
        keyWords: [
          { term: "Load", meaning: "The stretching force (in newtons, N) hung from a spring or wire." },
          { term: "Elastic deformation", meaning: "Temporary change of shape — the object returns to its original length when the load is removed." },
          { term: "Plastic deformation", meaning: "Permanent change of shape — the object stays stretched after the load is removed." },
        ],
        quickQuestions: [
          {
            q: "1. How can you test experimentally whether a stretched wire underwent elastic or plastic deformation?",
            a: "Remove the load completely and re-measure its length. If it returns to its original length L₀, it was elastic; if it remains longer, it deformed plastically.",
          },
        ],
        examTip:
          "A curve on a loading graph only proves the limit of proportionality was passed. To PROVE permanent (plastic) deformation, you must unload the spring and check if it fails to return to L₀.",
      },
      "5.2": {
        section: "5.2",
        easyHook:
          "Think of measuring how much you grew this year: if you were 150 cm and now you're 156 cm, you grew 6 cm — NOT 156 cm! Spring extension works the exact same way.",
        subheadings: {
          0: "Extension of a spring",
          2: "Converting mass to weight (load)",
        },
        explain: [
          "Before hanging ANY weight, measure the spring's resting **original length (L₀)**.",
          "Each time you add a weight, read the new **loaded length (L)** and immediately subtract L₀ to find the **extension (x)**: **x = L − L₀**.",
          "If the question gives you a **mass in grams** (e.g. 200 g), convert to kilograms first (`0.200 kg`) and multiply by `g = 9.8 N/kg` to get the stretching **load F in newtons** (`1.96 N`).",
        ],
        keyWords: [
          { term: "Extension (x)", meaning: "The increase in length of a spring: loaded length minus original unstretched length (x = L − L₀)." },
          { term: "Parallax error", meaning: "A reading mistake caused by looking at a ruler scale from an angle instead of straight on at eye level." },
        ],
        equationBox: {
          words: "extension = loaded length − original unstretched length",
          symbols: "x = L − L₀",
          units: "Both L and L₀ must use the same unit (cm or m); convert cm → m by dividing by 100",
          rearrangements: ["Total loaded length L = L₀ + x", "Weight (load) F = m × g (m in kg!)"],
        },
        practicalBox: {
          title: "Experimental Skills 5.1 · Investigating Hooke's Law (Paper 6 Favourite!)",
          imageSrc: "/books/physics-figures/ch5_52_apparatus.jpg",
          imageFigure: "Figure 5.10",
          diagramId: "hooke-apparatus",
          diagramLabel: "Coursebook Hooke's law lab setup: clamp stand secured with G-clamp, vertical metre ruler, spring, and slotted mass hanger.",
          steps: [
            "Clamp a helical spring vertically next to a vertical metre ruler (check verticality with a set square).",
            "Attach a small horizontal pointer pin to the bottom of the spring so it nearly touches the ruler markings.",
            "Measure the original unstretched length L₀ at eye level (perpendicular to the ruler) to avoid parallax error.",
            "Add slotted masses one by one (1 N, 2 N, 3 N...), wait until the spring stops bouncing, record L, and compute x = L − L₀.",
            "Repeat readings while unloading and calculate the mean extension for each load; wear safety goggles in case the spring snaps.",
          ],
          accuracyTip: "Paper 6 ALWAYS awards marks for: (1) eye-level perpendicular reading to avoid parallax, (2) pointer pin close to scale, (3) ruler vertical with set square, (4) safety goggles / mat under masses.",
        },
        quickQuestions: [
          {
            q: "2. A spring is 12.0 cm long unloaded and 16.5 cm long with a 300 g mass hung on it. Find the load (g = 9.8 N/kg) and extension.",
            a: "Load F = 0.300 kg × 9.8 = 2.94 N. Extension x = 16.5 − 12.0 = 4.5 cm (0.045 m).",
          },
        ],
        examTip:
          "NEVER plug the total loaded length L into F = kx. Always write 'x = L − L₀' as your very first line of working!",
      },
      "5.3": {
        section: "5.3",
        easyHook:
          "A car's suspension spring needs thousands of newtons to budge 1 cm (huge k). A click-pen spring needs almost nothing (tiny k). The spring constant k is just 'how many newtons per metre of stretch'.",
        subheadings: {
          0: "Hooke's law & direct proportionality",
          1: "Reading load–extension graphs",
          2: "Spring constant k (stiffness)",
        },
        explain: [
          "**Hooke's Law:** Up to the **limit of proportionality**, the extension of a spring is **directly proportional** to the load applied: double or triple the load → double or triple the extension (`3× load → 3× extension`), while the **spring constant `k` stays constant** (it is a fixed property of that spring!).",
          "**Spotting Hooke's law & its limit on graphs AND tables:** On a Load–Extension graph, Hooke's law shows as **(1) a straight line** that **(2) passes through the origin `(0, 0)`** (always write BOTH points for 2 marks!). In a **data table**, check how much extension increases for each equal step of load — the exact load range where the extension jumps by MORE than previous steps is where the **limit of proportionality** was exceeded!",
          "**Spring constant (`k = F ÷ x`) & comparing two springs:** Tells you stiffness (`N/m` or `N/cm`; `1 N/cm = 100 N/m`). On a **Load (y) vs Extension (x)** graph, `k = gradient`, so a spring with **twice the `k`** stretches **half as much** for the same load and draws a **steeper straight line through `(0, 0)`**! To test if an overloaded spring was **permanently (plastically) stretched**, **remove all weights and re-measure** — if it stays longer than `L₀`, it deformed plastically.",
        ],
        keyWords: [
          { term: "Spring constant (k)", meaning: "Force per unit extension needed to stretch a spring: k = F / x (units: N/m or N/cm). Measures stiffness." },
          { term: "Limit of proportionality", meaning: "The point beyond which extension is no longer directly proportional to load (where the F–x graph stops being a straight line)." },
        ],
        equationBox: {
          words: "force = spring constant × extension   |   spring constant = force ÷ extension",
          symbols: "F = k × x   ⇔   k = F ÷ x",
          units: "F in N  ·  x in m (for k in N/m) or cm (for k in N/cm)  ·  1 N/cm = 100 N/m",
          rearrangements: ["k = F ÷ x", "x = F ÷ k", "New total length = L₀ + (F ÷ k)"],
        },
        workedExample: {
          number: "5.1",
          title: "Finding k and predicting a new total length (Coursebook classic!)",
          problem:
            "A spring has an unstretched length of 8.0 cm. When a 20 N weight is hung from it (within its proportional range), its length becomes 18.0 cm. (a) Calculate the spring constant k in N/cm and N/m. (b) Find its total length when a 30 N load is applied.",
          diagramId: "worked-5-spring",
          diagramLabel: "Spring unloaded at 8.0 cm, extended by 10 cm to 18.0 cm under 20 N, and extended by 15 cm to 23.0 cm under 30 N",
          steps: [
            {
              heading: "Step 1 · Find extension x first (subtract L₀!)",
              body: "L₀ = 8.0 cm, L = 18.0 cm → x = 18.0 − 8.0 = 10.0 cm (= 0.100 m).",
            },
            {
              heading: "Step 2 · Calculate spring constant k = F ÷ x",
              body: "In N/cm: k = 20 ÷ 10.0 = 2.0 N/cm.   In N/m: k = 20 ÷ 0.100 = 200 N/m.",
            },
            {
              heading: "Step 3 · Find new extension at 30 N, then ADD L₀ back",
              body: "x₂ = F ÷ k = 30 ÷ 2.0 = 15.0 cm.   Total length = L₀ + x₂ = 8.0 + 15.0 = 23.0 cm.",
            },
          ],
          answer: "(a) k = 2.0 N/cm (200 N/m);  (b) Total length = 23 cm.",
        },
        quickQuestions: [
          {
            q: "3. A spring has k = 25 N/m. What force is needed to stretch it by 4.0 cm?",
            a: "Convert 4.0 cm = 0.040 m. F = k × x = 25 × 0.040 = 1.0 N.",
          },
          {
            q: "4. How can you tell from a Load (y) vs Extension (x) graph that a spring obeys Hooke's law?",
            a: "The graph is a straight line passing directly through the origin (0, 0).",
          },
        ],
        examTip:
          "Watch the graph axes! If an exam puts Extension on the y-axis and Load on the x-axis, the gradient is 1/k — so a STEEPER line means a SOFTER spring (smaller k). Always read the axes before judging stiffness!",
      },
    },
    worksheetPrep: [
      {
        pattern: "Spring stretches from L₀ to L under F₁ — find new TOTAL length under F₂",
        recipe: "4-step lock-in: (1) x₁ = L − L₀, (2) k = F₁ ÷ x₁, (3) x₂ = F₂ ÷ k, (4) New TOTAL length = L₀ + x₂ (never forget to add L₀ back!).",
      },
      {
        pattern: "Mass in grams (e.g. 400 g or 500 g) hung on a spring, find k in N/m or x",
        recipe: "Convert g → kg (÷ 1000), multiply by g = 9.8 N/kg to get load F, and convert extension cm → m (÷ 100) before dividing k = F ÷ x!",
      },
      {
        pattern: "'Describe how the graph shows the spring obeys Hooke's law' [2 marks]",
        recipe: "Write BOTH phrases: (1) It is a straight line [1], AND (2) It passes through the origin (0, 0) [1].",
      },
      {
        pattern: "Find limit of proportionality from a DATA TABLE of lengths",
        recipe: "Subtract L₀ from every length to make the extension row, then check step differences: the load range where equal load steps stop giving equal extension steps is where the limit is exceeded.",
      },
      {
        pattern: "Comparing stiffer vs softer springs (Watch swapped axes!)",
        recipe: "Load on y-axis → gradient = k → STEEPER = stiffer (2× k = half extension). Extension on y-axis → gradient = 1/k → STEEPER = softer (smaller k)! Tripling load triples x but leaves k unchanged.",
      },
      {
        pattern: "Simple test for permanent (plastic) deformation + Paper 6 accuracy marks",
        recipe: "Remove all weights and re-measure: if length > L₀, it is permanently stretched. Paper 6: pointer pin close to scale + eye-level 90° reading (no parallax) + vertical ruler with set square + safety goggles.",
      },
    ],
    summaryRows: [
      { text: "Forces can change the size and shape of a solid (elastic = springs back; plastic = permanent change)." },
      { text: "Always calculate extension first: x = loaded length − original unstretched length (L − L₀)." },
      { text: "Hooke's law: extension is directly proportional to load up to the limit of proportionality (straight line through the origin)." },
      { text: "The limit of proportionality is the exact point where the load–extension graph stops being a straight line." },
      { text: "Spring constant k = F / x (units N/m or N/cm); F = kx applies only within the proportional region.", extended: true },
      { text: "On a Load (y) vs Extension (x) graph, a steeper straight line means a larger spring constant k (stiffer spring).", extended: true },
      { text: "Paper 6 spring practical: use a vertical ruler, horizontal pointer pin, eye-level reading (no parallax), repeat & average, and wear safety goggles." },
      { text: "Note for Semester 1 Final Exam: Pressure (5.4–5.5) is EXCLUDED per Study List Form AH-AC-FM-081." },
    ],
  },

  "phys-ch6-energy": {
    id: "phys-ch6-energy",
    chapterNumber: 6,
    title: "Energy stores and transfers",
    pages: "p. 104–124",
    syllabusCode: "1.7.1, 1.7.3",
    cramMinutes: 45,
    worksheetPdf: "/worksheets/physics/Chapter_6_Energy_Stores_and_Transfers_Worksheet_0625.pdf",
    coreObjectives: [
      "Identify all 7 Cambridge 0625 energy stores and track which decrease and which increase during an event",
      "Name the 4 energy transfer pathways (mechanical work, electrical work, heating, waves/radiation)",
      "Apply the principle of conservation of energy (energy before = energy after)",
      "Explain energy dissipation (energy spreading out into internal/thermal stores of the surroundings)",
      "Interpret Sankey diagrams and calculate percentage efficiency",
    ],
    extendedObjectives: [
      "Calculate kinetic energy using Eₖ = ½mv² and rearrange to find speed v = √(2Eₖ / m)",
      "Calculate change in gravitational potential energy using ΔEₚ = mgΔh",
      "Equate loss in GPE to gain in KE (plus any work against friction/drag) in falling/roller-coaster problems",
    ],
    gettingStarted: {
      hookTitle: "Energy is like money in bank accounts — it never disappears, it only moves between accounts!",
      story:
        "Think of energy like cash. A ball held high has 'money' in its Gravitational Potential account. Drop it: cash transfers out of the Gravitational account into its Kinetic (speed) account. When it hits the ground and stops, did the energy vanish? NO — it spread into the floor and air as warmth (Internal/Thermal account) and sound!",
      takeaway:
        "Master the 7 store names, the 2 equations (Eₖ = ½mv² and ΔEₚ = mgΔh), and Efficiency = (useful ÷ total) × 100%, and Chapter 6 becomes easy marks.",
    },
    sections: {
      "6.1": {
        section: "6.1",
        easyHook:
          "Memorise the EXACT 7 store names Cambridge 0625 uses in 2026: 3 movement/shape stores + 4 matter/field stores. Never call 'light' or 'sound' a store!",
        subheadings: {
          0: "Naming the 7 energy stores",
          2: "Stores vs transfer pathways",
        },
        explain: [
          "**3 Motion & Position stores:** **(1) Kinetic** (anything moving), **(2) Gravitational potential** (anything lifted higher — or water high behind a dam / flowing downhill from a lake), **(3) Elastic / strain** (anything stretched, squashed, or bent like a catapult or **compressed mattress springs**).",
          "**4 Matter & Field stores:** **(4) Chemical** (fuels, food, batteries/cells), **(5) Internal / thermal** (hot objects — whenever **temperature rises**, particles move faster so the internal store increases!), **(6) Nuclear** (uranium fuel, inside the Sun), **(7) Electrostatic** (separated electric charges).",
          "**Big 2026 Syllabus Rule:** Light, sound, electricity, and heating are **TRANSFER PATHWAYS** (how energy moves), NOT stores! Energy is always measured in **joules (J)** (`1 kJ = 1000 J`, `1 MJ = 1 000 000 J`).",
        ],
        keyWords: [
          { term: "Energy store", meaning: "A way energy is held in a system (kinetic, GPE, chemical, elastic, nuclear, electrostatic, internal)." },
          { term: "Internal (thermal) store", meaning: "Energy stored in the random motion and spacing of particles inside an object (rises when temperature rises)." },
        ],
        quickQuestions: [
          {
            q: "1. Which energy store increases when (a) a bow string is pulled back, and (b) a saucepan of water is heated?",
            a: "(a) Elastic (strain) energy store.  (b) Internal (thermal) energy store.",
          },
        ],
        examTip:
          "If an MCQ asks 'Which list contains ONLY energy stores?', immediately cross out ANY option containing light, sound, electricity, or heating!",
      },
      "6.2": {
        section: "6.2",
        easyHook:
          "Stores are the bank accounts; transfer pathways are the wires or trucks moving the energy from one account to another.",
        subheadings: {
          0: "The 4 energy transfer pathways",
          2: "Tracing a real device step by step",
        },
        explain: [
          "Energy moves between stores by **4 transfer pathways**: **(1) Mechanical work** (a force pushing or pulling through a distance), **(2) Electrical work** (an electric current flowing in a circuit), **(3) Heating** (energy flowing from hotter to cooler objects by conduction/convection/radiation), and **(4) Waves / radiation** (light waves, infrared, sound waves).",
          "To write a full-mark energy transfer sentence, always name: **Starting store (decreases) → Transfer pathway → Final store (increases)**.",
          "Example — switching on a torch: **chemical store** (battery) → transferred by **electrical work** → light & heating (**waves + heating**) → increases **internal (thermal) store** of the surroundings.",
        ],
        keyWords: [
          { term: "Energy transfer", meaning: "The process by which energy moves from one store to another (mechanical, electrical, heating, or waves)." },
          { term: "Energy flow diagram", meaning: "Box-and-arrow diagram showing input store(s) splitting into useful and wasted output stores." },
        ],
        quickQuestions: [
          {
            q: "2. Describe the store-to-store energy transfer when an electric kettle boils water.",
            a: "Energy is transferred by electrical working into the internal (thermal) energy store of the heating element and water (with some heating dissipated to the surroundings).",
          },
        ],
        examTip:
          "For a bouncing tennis ball: position 1 (top) = GPE → falling = KE → squashed on hard floor = Elastic (strain) → rising back up = KE → GPE (with a little thermal dissipation on each bounce).",
      },
      "6.3": {
        section: "6.3",
        easyHook:
          "In a Sankey diagram, the WIDTH (thickness) of each arrow tells you how much energy flows down that branch — and all outgoing widths MUST add up to the incoming width!",
        subheadings: {
          0: "Conservation & dissipation",
          2: "Sankey diagrams & calculating efficiency",
        },
        explain: [
          "**Principle of conservation of energy:** Energy cannot be created or destroyed; it can only be transferred from one store to another. Total energy before = total energy after (including the surroundings!).",
          "**Dissipation:** No real machine is 100% efficient. Friction and resistance spread unwanted energy out into the **internal (thermal) store of the surroundings**, where it becomes too spread out to do useful work.",
          "**Efficiency** measures the fraction (or percentage) of total input energy or power that ends up as **useful output**. It can NEVER exceed 100%!",
        ],
        keyWords: [
          { term: "Conservation of energy", meaning: "Energy cannot be created or destroyed, only transferred from one store to another." },
          { term: "Dissipation", meaning: "Wasted energy spreading out into the internal (thermal) energy store of the surroundings." },
          { term: "Sankey diagram", meaning: "A scale energy-flow diagram where arrow WIDTH is proportional to the amount of energy or power." },
          { term: "Efficiency", meaning: "The proportion of total energy (or power) input transferred to useful output." },
        ],
        equationBox: {
          words: "percentage efficiency = (useful energy output ÷ total energy input) × 100%",
          symbols: "Efficiency (%) = (E_useful ÷ E_total) × 100%   =   (P_useful ÷ P_total) × 100%",
          units: "Both numerator & denominator must have the SAME unit (both J, or both W / MW); answer in % (or decimal 0–1)",
          rearrangements: ["Useful output = Total input × (Efficiency ÷ 100)", "Wasted energy = Total input − Useful output"],
        },
        workedExample: {
          number: "6.1",
          title: "Coal power station Sankey diagram & efficiency",
          problem:
            "A coal-fired power station takes in 3400 MW from fuel. It loses 2200 MW thermally, uses 40 MW inside the station, and loses 25 MW in transmission. Find the useful power output and percentage efficiency.",
          diagramId: "worked-6-powerstation",
          diagramLabel: "Scale Sankey diagram showing 3400 MW coal input splitting into 1135 MW useful grid electricity (33%) and 2265 MW wasted losses (67%)",
          steps: [
            {
              heading: "Step 1 · Add all wasted branches & subtract from total input",
              body: "Total wasted = 2200 + 40 + 25 = 2265 MW.   Useful output = 3400 − 2265 = 1135 MW (≈ 1100 MW).",
            },
            {
              heading: "Step 2 · Write the efficiency formula",
              body: "Efficiency = (useful power output ÷ total power input) × 100%.",
            },
            {
              heading: "Step 3 · Substitute and calculate",
              body: "Efficiency = (1135 ÷ 3400) × 100% = 33.4% ≈ 33%.",
            },
          ],
          answer: "Useful output = 1135 MW (≈ 1100 MW);  Efficiency = 33%.",
        },
        quickQuestions: [
          {
            q: "3. An electric motor receives 400 J electrically and transfers 140 J to the surroundings by heating and sound. Calculate its efficiency.",
            a: "Useful output = 400 − 140 = 260 J. Efficiency = (260 ÷ 400) × 100% = 65%.",
          },
        ],
        examTip:
          "Never say energy was 'lost' or 'destroyed' in an explanation! Write: 'Energy was transferred to the internal (thermal) store of the surroundings due to friction / air resistance.'",
      },
      "6.4": {
        section: "6.4",
        easyHook:
          "Two mega-formulas power almost every Paper 4 calculation: ΔEₚ = mgΔh (height energy) and Eₖ = ½mv² (speed energy — remember ONLY speed is squared!).",
        subheadings: {
          0: "Gravitational potential energy (ΔEₚ)",
          1: "Kinetic energy (Eₖ) & why speed² matters",
          2: "Equating GPE lost to KE gained",
        },
        explain: [
          "**Gravitational Potential Energy (`ΔEₚ = mgΔh`) & partial drops:** Depends on mass (`m` in kg), `g = 9.8 N/kg`, and **vertical height CHANGE `Δh`** (`h_start − h_end`). Watch out: if a diver steps off a `10 m` board and is currently `4 m` above water, she fell **`Δh = 10 − 4 = 6 m`**! If a question gives a **speed–time graph** for a falling object first, find the drop distance using **Area of triangle = `½ × base × height`** before computing `Eₚ = mgh`!",
          "**Kinetic Energy (`Eₖ = ½mv²`):** Doubling mass doubles KE, but **doubling speed QUADRUPLES (×4) KE** because ONLY speed `v` is squared (`2² = 4`).",
          "**Falling from rest (no air resistance) & bouncing:** All GPE lost becomes KE gained: `mgh = ½mv²`. Mass `m` cancels out (`v = √(2gh)`), so a heavy ball (`2m`) and light ball (`m`) hit the ground at the **exact same speed** (while the heavier ball has `2×` the KE). **Halfway down**, exactly **half** of the initial GPE has turned into KE! And after bouncing upward, the ball's **velocity** differs in TWO ways: smaller speed AND **opposite direction (upwards instead of downwards)**!",
          "**Falling / skiing WITH air resistance or friction:** `GPE lost = KE gained + thermal energy dissipated`. So **thermal energy lost to drag/friction = `mgh − ½mv²`**, and actual final speed is ALWAYS smaller than ideal `√(2gh)`.",
        ],
        keyWords: [
          { term: "Kinetic energy (Eₖ)", meaning: "Energy in an object's motion store: Eₖ = ½mv² (J)." },
          { term: "Gravitational potential energy (ΔEₚ)", meaning: "Energy gained or lost when height changes in a gravitational field: ΔEₚ = mgΔh (J)." },
        ],
        equationBox: {
          words: "Kinetic energy = ½ × mass × speed²     |     Change in GPE = mass × g × change in vertical height",
          symbols: "Eₖ = ½mv²     |     ΔEₚ = mgΔh",
          units: "E in J  ·  m in kg  ·  v in m/s  ·  g = 9.8 N/kg  ·  Δh in m",
          rearrangements: ["v = √(2Eₖ ÷ m)", "Ideal drop from rest: v = √(2gh)", "Δh = ΔEₚ ÷ (mg)"],
        },
        workedExample: {
          number: "6.2 & 6.3",
          title: "Falling ball: height energy → kinetic energy → landing speed",
          problem:
            "A 0.18 kg rubber ball is dropped from rest from a height of 1.4 m (ignore air resistance, g = 9.8 N/kg). Calculate (a) its loss in GPE and (b) its speed just before hitting the floor.",
          diagramId: "worked-6-drop",
          diagramLabel: "0.18 kg ball dropping 1.4 m from rest converting 2.47 J of GPE into 2.47 J of KE at 5.2 m/s",
          steps: [
            {
              heading: "Step 1 · Calculate GPE lost (ΔEₚ = mgΔh)",
              body: "ΔEₚ = 0.18 × 9.8 × 1.4 = 2.47 J (≈ 2.5 J).",
            },
            {
              heading: "Step 2 · Equate GPE lost to KE gained (Eₖ = ½mv²)",
              body: "2.47 = 0.5 × 0.18 × v²  →  v² = (2 × 2.47) ÷ 0.18 = 27.44.",
            },
            {
              heading: "Step 3 · Take the square root to get v",
              body: "v = √27.44 = 5.24 m/s ≈ 5.2 m/s (using rounded 2.5 J gives √27.78 = 5.3 m/s).",
            },
          ],
          answer: "(a) 2.5 J;  (b) 5.2–5.3 m/s downwards.",
        },
        quickQuestions: [
          {
            q: "4. A 1200 kg car accelerates from 10 m/s to 20 m/s. By how much does its kinetic energy increase?",
            a: "E₁ = 0.5 × 1200 × 10² = 60 000 J. E₂ = 0.5 × 1200 × 20² = 240 000 J. Increase = 180 000 J (180 kJ).",
          },
        ],
        examTip:
          "Classic trap: When calculating speed from Eₖ = ½mv², students forget TWO things — multiplying by 2 (undoing the ½) AND taking the square root √ at the end! Always plug your final v back into ½mv² to double-check.",
      },
    },
    worksheetPrep: [
      {
        pattern: "Identify the increasing store (hot tyre, bed springs, stream, bouncing ball)",
        recipe: "Temp rise → internal (thermal). Squashed springs/ball on floor → elastic (strain). Stream downhill → GPE ↓ into KE + internal (friction). Cross out light/sound/heating from any 'stores only' MCQ!",
      },
      {
        pattern: "Find WASTED energy when given efficiency % (e.g. 75% efficient, 1200 J input)",
        recipe: "Wasted % = 100% − efficiency % (25%). Wasted energy = 0.25 × 1200 = 300 J (or compute useful 900 J and subtract 1200 − 900).",
      },
      {
        pattern: "Diver / ball falling partway down (e.g. 10 m board, now 4 m above water)",
        recipe: "Use height DROPPED Δh = 10 − 4 = 6.0 m! At halfway down with no drag, KE gained = exactly ½ of initial GPE.",
      },
      {
        pattern: "Speed–time graph of a falling ball → show drop distance, then find GPE",
        recipe: "Distance fallen = area under speed–time triangle = ½ × time × final speed! Then plug that height h straight into Eₚ = mgh.",
      },
      {
        pattern: "Skier / stone falling WITH friction or air drag",
        recipe: "Calculate ΔEₚ = mgh and Eₖ = ½mv² separately; thermal energy dissipated = ΔEₚ − Eₖ (or KE gained = GPE lost − work against drag).",
      },
      {
        pattern: "Two balls (mass m and 2m) dropped from same height + velocity after bounce",
        recipe: "With no air resistance, BOTH hit at the SAME speed v = √(2gh), while the 2m ball has 2× the KE. After bouncing, velocity changes in BOTH magnitude (slower) AND direction (now upwards!).",
      },
    ],
    summaryRows: [
      { text: "7 energy stores: kinetic, gravitational potential, chemical, elastic (strain), nuclear, electrostatic, internal (thermal)." },
      { text: "4 transfer pathways: mechanical work, electrical work, heating, and waves (light/sound) — waves are NOT stores!" },
      { text: "Conservation of energy: energy cannot be created or destroyed, only transferred between stores." },
      { text: "Wasted energy dissipates (spreads out) into the internal (thermal) store of the surroundings." },
      { text: "Sankey diagrams show energy/power by arrow WIDTH; outputs must add up to total input.", extended: true },
      { text: "Efficiency (%) = (useful energy or power output ÷ total input) × 100% (always ≤ 100%).", extended: true },
      { text: "ΔEₚ = mgΔh (vertical height change Δh in m, g = 9.8 N/kg) and Eₖ = ½mv² (ONLY v is squared!).", extended: true },
      { text: "Ideal fall from rest: mgh = ½mv² → v = √(2gh); with air resistance, actual speed and KE are lower.", extended: true },
    ],
  },

  "phys-ch7-resources": {
    id: "phys-ch7-resources",
    chapterNumber: 7,
    title: "Energy resources",
    pages: "p. 125–140",
    syllabusCode: "1.7.3",
    cramMinutes: 30,
    worksheetPdf: "/worksheets/physics/Chapter_7_Energy_Resources_Worksheet_0625.pdf",
    coreObjectives: [
      "Describe how electricity or useful heat is obtained from fossil fuels, biofuels, nuclear, solar, wind, wave, tidal, hydro, and geothermal resources",
      "Classify every energy resource as renewable or non-renewable",
      "Give clear advantages and disadvantages in terms of renewability, reliability, scale, cost, and environmental impact",
      "Understand that the Sun is the original source of most energy resources — EXCEPT geothermal, nuclear, and tidal",
    ],
    extendedObjectives: [
      "Explain that energy is released in the Sun by nuclear FUSION (joining light hydrogen nuclei), whereas nuclear power stations on Earth currently use nuclear FISSION (splitting heavy uranium nuclei)",
      "Explain the progress and challenges of controlled nuclear fusion research on Earth",
    ],
    gettingStarted: {
      hookTitle: "Almost EVERY energy resource on Earth is secretly stored sunlight — except 3 easy exceptions!",
      story:
        "How does coal come from the Sun? Ancient trees absorbed sunlight millions of years ago! How does wind come from the Sun? Sunlight heats the Earth unevenly, making air move! How does hydroelectric dam water get up into the mountains? Sunlight evaporates ocean water to make rain! Only THREE resources don't need sunlight at all: **GeT Nuclear** — **Ge**othermal (hot Earth interior), **T**idal (Moon's gravity), and **Nuclear** (uranium atoms).",
      takeaway:
        "Sort EVERY resource with 3 fast questions: (1) Renewable or finite? (2) Does it need a steam boiler, direct turbine, or no turbine at all (solar cell)? (3) Reliable on demand, or intermittent?",
    },
    sections: {
      "7.1": {
        section: "7.1",
        easyHook:
          "Almost all power stations end the exact same way — spinning a TURBINE connected to a GENERATOR. Only solar cells (photovoltaics) make electricity directly from light with ZERO moving parts!",
        subheadings: {
          0: "Using energy resources to generate electricity",
          1: "Direct moving-fluid turbines (Hydro, Wind, Waves, Tidal)",
          2: "Direct solar (Photovoltaic cells vs solar water heaters)",
        },
        explain: [
          "**Group 1 · Steam-boiler power stations** (Fuel/Heat → Boiler/Reactor makes steam → Steam spins **Turbine** → **Generator** → Electricity): **Coal, Oil, Natural Gas** (**chemical store**, burn → emit CO₂, non-renewable, reliable on demand), **Biofuels** (**chemical store**, renewable if replanted), **Nuclear** (**nuclear store** — NOT chemical! Splits uranium by **fission**, non-renewable, zero CO₂, reliable, radioactive waste), **Geothermal** (pump cold water down into **hot underground rocks → steam rises → spins turbine + generator**; renewable, reliable, limited to volcanic regions).",
          "**Group 2 · Direct moving-fluid turbines** (No boiler needed! Fluid spins **Turbine** → **Generator**): **Hydroelectric** (**gravitational potential store** of dammed water → KE → electrical; renewable, zero CO₂, fast on-demand start-up; **pumped-storage hydro** pumps water up off-peak using `ΔEₚ = mgh` and releases it at peak demand!), **Wind** (renewable, zero CO₂, intermittent), **Waves** (wind-driven, renewable, intermittent), **Tidal** (Moon's gravity; **advantages:** renewable, zero CO₂, highly predictable; **disadvantages:** intermittent at slack tide, coastal estuaries only, harms marine habitats/shipping).",
          "**Group 3 · Direct Solar (No turbine or generator!):** **Solar cells (photovoltaic panels)** convert **light radiation directly into electrical energy** (renewable, zero CO₂). Because solar output is **intermittent** (low on cloudy days, **zero at night**), **backup power stations or battery storage** are needed to meet continuous demand! Don't confuse them with **solar water heaters**, which warm water using dull black absorbers.",
        ],
        keyWords: [
          { term: "Renewable resource", meaning: "An energy resource that is replenished naturally at least as fast as it is used (will not run out)." },
          { term: "Non-renewable resource", meaning: "A finite resource (coal, oil, gas, uranium) used far faster than nature replaces it." },
          { term: "Reliable vs Intermittent", meaning: "Reliable = delivers electricity whenever demanded (gas, nuclear, hydro, geothermal). Intermittent = output depends on weather/time of day (wind, solar)." },
          { term: "Solar cell (photocell)", meaning: "Device that converts sunlight directly into electricity without a turbine or generator." },
        ],
        workedExample: {
          number: "7.1",
          title: "Evaluating wind or solar vs coal/gas (4-mark Paper 4 structure)",
          problem:
            "Compare a wind farm with a coal-fired power station in terms of (a) environmental impact, (b) renewability, and (c) reliability.",
          steps: [
            {
              heading: "Step 1 · Environmental impact (be specific!)",
              body: "Wind burns no fuel so emits NO CO₂ or sulfur dioxide during operation (no enhanced greenhouse effect or acid rain). Coal releases CO₂ (global warming).",
            },
            {
              heading: "Step 2 · Renewability",
              body: "Wind is renewable (naturally replenished by solar heating of air). Coal is non-renewable (finite fossil fuel).",
            },
            {
              heading: "Step 3 · Reliability / Demand",
              body: "Wind is intermittent — on calm days output drops even when demand is high, so backup supply or storage is needed. Coal can generate continuously on demand while fuel lasts.",
            },
          ],
          answer: "Wind: renewable + zero direct CO₂, but intermittent. Coal: reliable on demand, but non-renewable + emits CO₂.",
        },
        quickQuestions: [
          {
            q: "1. Which single electricity-generating method uses NO turbine and NO generator?",
            a: "Solar cells (photovoltaic panels) — they convert sunlight directly into electricity.",
          },
          {
            q: "2. Give one advantage and one disadvantage of hydroelectric power.",
            a: "Advantage: renewable, zero direct CO₂, fast start-up on demand. Disadvantage: floods large valleys / destroys habitats / high initial dam cost.",
          },
        ],
        examTip:
          "NEVER write vague phrases like 'it doesn't pollute' or 'it's eco-friendly'. Examiners want exact specifics: 'emits no carbon dioxide / greenhouse gases during operation' or 'produces no radioactive waste'.",
      },
      "7.2": {
        section: "7.2",
        easyHook:
          "Remember the 3-word cheat code: GeT Nuclear! Geothermal, Tidal, Nuclear do NOT come from solar radiation. Everything else traces back to nuclear fusion inside the Sun.",
        subheadings: {
          0: "Tracing energy back to the Sun",
          2: "Nuclear fusion (Sun) vs Nuclear fission (Earth)",
        },
        explain: [
          "**Resources traced back to the Sun:** **Solar cells & solar water heaters** (direct radiation), **Wind & ocean waves** (uneven solar heating creates wind, wind pushes waves), **Hydroelectric** (Sun evaporates water → rain fills high reservoirs), **Biofuels** (plants grow by photosynthesis), and **Fossil fuels — coal, oil, gas** (dead plants & animals stored ancient sunlight millions of years ago).",
          "**The 3 Non-Solar Exceptions (GeT Nuclear):** **(1) Geothermal** (radioactive decay & heat inside Earth's crust), **(2) Tidal** (gravitational pull mainly of the Moon), and **(3) Nuclear fuel** (uranium mined from Earth).",
          "**Nuclear Fusion vs Nuclear Fission:** Inside the Sun, extreme temperature and pressure force light hydrogen nuclei to **join together (FUSION)**, releasing huge energy. On Earth, current nuclear power stations **split heavy uranium nuclei (FISSION)**; commercial fusion on Earth is still under research because maintaining ultra-high temperatures safely is difficult.",
        ],
        keyWords: [
          { term: "Nuclear fusion", meaning: "Joining light atomic nuclei (e.g. hydrogen in the Sun) to form heavier nuclei, releasing huge energy." },
          { term: "Nuclear fission", meaning: "Splitting heavy atomic nuclei (e.g. uranium in nuclear power stations) to release thermal energy." },
        ],
        quickQuestions: [
          {
            q: "3. Name the three energy resources that do NOT originate from radiation from the Sun.",
            a: "Geothermal, Tidal, and Nuclear ('GeT Nuclear').",
          },
          {
            q: "4. State the difference between nuclear fusion and nuclear fission.",
            a: "Fusion joins light nuclei (like hydrogen in the Sun) together; fission splits heavy nuclei (like uranium in power stations) apart.",
          },
        ],
        examTip:
          "Watch out for TWO classic MCQ traps: (1) Tides are NOT driven by wind (waves are; tides are driven by the Moon's gravity). (2) Nuclear fusion powers the SUN, NOT current power stations on Earth!",
      },
    },
    worksheetPrep: [
      {
        pattern: "Energy store inside each resource (fossil fuels, hydro dam, uranium)",
        recipe: "Coal / oil / gas / biofuels = CHEMICAL store. Water behind hydro dam = GRAVITATIONAL POTENTIAL store. Uranium = NUCLEAR store (NOT chemical!).",
      },
      {
        pattern: "Classify all 7 resources as Renewable vs Non-renewable",
        recipe: "ONLY 2 Non-renewable groups: Fossil fuels (coal, oil, gas) and Nuclear fuel (uranium). The other 5 are Renewable: biofuels, tides, geothermal, hydroelectric, solar/wind/waves.",
      },
      {
        pattern: "Boiler vs Direct Turbine vs No Turbine at all",
        recipe: "Needs boiler/steam: coal, oil, gas, biofuel, nuclear, geothermal. Direct turbine (no boiler): hydro, wind, waves, tides. NO turbine or generator: solar photovoltaic cells!",
      },
      {
        pattern: "Describe geothermal electricity [2m] & tidal advantages/disadvantages [4m]",
        recipe: "Geothermal: pump cold water down to hot underground rocks → turns to steam [1] → steam spins turbine driving generator [1]. Tidal: renewable + no CO₂ + predictable, BUT drops at slack tide + coastal sites only + marine habitat disruption.",
      },
      {
        pattern: "Pumped-storage hydro calculation & why solar needs backup",
        recipe: "Pumped storage: ΔEₚ = mgh (stored), then Efficiency = (electrical output ÷ ΔEₚ) × 100%. Solar backup: output falls on cloudy days and is zero at night [1], so batteries/backup stations meet continuous demand [1].",
      },
      {
        pattern: "Origin in Sun vs non-solar & Fusion vs Fission",
        recipe: "Not from Sun = GeT Nuclear (Geothermal, Tidal, Nuclear). Everything else (including fossil fuels & waves!) traces to nuclear FUSION in the Sun. Earth's stations use FISSION; commercial fusion is NOT yet used on the grid.",
      },
    ],
    summaryRows: [
      { text: "Non-renewable (finite): fossil fuels (coal, oil, natural gas) and nuclear fuel (uranium)." },
      { text: "Renewable: solar, wind, waves, hydroelectric, tidal, geothermal, and biofuels (when replanted)." },
      { text: "Thermal power stations (coal, gas, biofuel, nuclear, geothermal): Heat → Steam → Turbine → Generator." },
      { text: "Direct turbines (no boiler): wind, hydroelectric, waves, tides. No turbine/generator at all: solar cells (photovoltaics)." },
      { text: "3 Non-Solar resources (GeT Nuclear): Geothermal, Tidal (Moon's gravity), and Nuclear — all others trace back to sunlight." },
      { text: "Renewable ≠ Reliable! Wind and solar are renewable but intermittent; nuclear, gas, geothermal, and hydro deliver reliable power on demand." },
      { text: "The Sun releases energy by nuclear FUSION (joining light nuclei); Earth's current nuclear stations use nuclear FISSION (splitting heavy nuclei).", extended: true },
      { text: "Controlled nuclear fusion on Earth is still being researched (not yet used commercially to generate grid electricity).", extended: true },
    ],
  },

  "phys-ch8-workpower": {
    id: "phys-ch8-workpower",
    chapterNumber: 8,
    title: "Work and power",
    pages: "p. 141–154",
    syllabusCode: "1.7.2, 1.7.4",
    cramMinutes: 35,
    worksheetPdf: "/worksheets/physics/Chapter_8_Work_and_Power_Worksheet_0625.pdf",
    coreObjectives: [
      "Understand that mechanical work done equals energy transferred (W = ΔE)",
      "Calculate work done using work done = force × distance moved in the direction of the force (W = Fd)",
      "Recognise when a force does ZERO work (no movement, or movement at 90° to the force)",
      "Define power as the work done per unit time (or energy transferred per unit time)",
      "Calculate power using P = W / t = ΔE / t and know that 1 watt (W) = 1 joule per second (1 J/s)",
    ],
    extendedObjectives: [
      "Apply the work–energy principle to braking cars and trains (F × d = ½mv²) and sloping ramps (total work = ΔEₚ + work against friction)",
      "Use P = F × v for an object moving at constant speed against a resistive force",
    ],
    gettingStarted: {
      hookTitle: "Walk up the stairs slowly vs sprint up the exact same stairs — same work, HUGE difference in power!",
      story:
        "In everyday speech, holding a heavy backpack still feels like 'hard work'. In Physics, you did **0 J of mechanical work** on the bag because it didn't move! And if you and a friend of the same weight climb the same flight of stairs — you in 10 seconds, your friend in 5 seconds — you BOTH did the **exact same work**, but your friend developed **twice the power** because they transferred that energy twice as fast.",
      takeaway:
        "Every Chapter 8 problem boils down to two equations and one unit habit: W = F × d (= ΔE), P = W ÷ t, and ALWAYS convert minutes/hours to seconds and kJ/MJ/kW to J/W!",
    },
    sections: {
      "8.1": {
        section: "8.1",
        easyHook:
          "Ask two questions to check if a force does mechanical work: (1) Did the object MOVE? (2) Did it move ALONG the direction of that force?",
        subheadings: {
          0: "Doing mechanical work",
          2: "Forces doing NO work",
        },
        explain: [
          "In physics, **work is done whenever a force moves an object through a distance in the direction of the force**.",
          "Whenever work is done mechanically, energy is transferred between stores: **Work done = Energy transferred (`W = ΔE`)**. Both are measured in **joules (J)** (`1 J = 1 N m`).",
          "**Two situations where work done = 0 J:** **(1) Zero movement** (pushing hard against a brick wall that doesn't budge → `d = 0`), and **(2) Force at 90° to motion** (carrying a backpack horizontally across a flat floor — your upward lifting force does **0 J** of work because the bag moves sideways, not upwards!).",
        ],
        keyWords: [
          { term: "Work done (W)", meaning: "Energy transferred when a force moves an object in the direction of the force: W = F × d (unit: joule, J)." },
          { term: "1 joule (J)", meaning: "The work done when a force of 1 newton moves an object through 1 metre in the direction of the force." },
        ],
        quickQuestions: [
          {
            q: "1. Explain why Earth's gravity does zero work on a satellite travelling in a circular orbit.",
            a: "Gravity pulls towards Earth's centre at 90° (perpendicular) to the satellite's circular motion, so there is no movement in the direction of the force.",
          },
        ],
        examTip:
          "Compare Moment vs Work! Moment = Force × PERPENDICULAR distance from pivot (unit: N m). Work = Force × distance ALONG the force (unit: J).",
      },
      "8.2": {
        section: "8.2",
        easyHook:
          "Lifting straight up? Work against gravity = Weight × vertical height (mgh). Pushing up a ramp? Your push does F × ramp length, while gravity only cares about vertical height!",
        subheadings: {
          0: "Horizontal pushes & lifting vertically",
          2: "Braking work & inclined ramps",
        },
        explain: [
          "**Horizontal push:** Multiply the pushing force (in N) by the horizontal distance moved (in m): `W = F × d`. If friction opposes the push, **net work = (pull − friction) × d = gain in kinetic energy**.",
          "**Lifting vertically (and step-ups!):** Minimum upward force = object's **weight** (`mg`). So useful work against gravity = **`Weight × vertical height = mgh`** — which equals the **gravitational potential energy gained (`W = ΔE`)**! If given **mass in kg**, find `W = m × 9.8` first; if ALREADY given **weight in N**, do **NOT** multiply by `9.8` again! If an object is lifted AND accelerates (gaining GPE `P` and KE `Q`), total work done = **`P + Q`**. When a person steps up onto a box, their **chemical store** decreases while **GPE** and **internal (thermal)** stores increase!",
          "**Braking to a stop:** Brakes do work to remove the vehicle's kinetic energy: `Braking force × braking distance = ½mv²`. Double the speed → 4× the kinetic energy → **4× the braking distance**!",
          "**Inclined ramps & sliding slopes:** A ramp lets you use a smaller pushing force over a longer slant distance `l`. Useful GPE gained (or lost sliding down) ALWAYS uses **vertical height `h` (`mgh`)**, while **work done against friction** ALWAYS acts ALONG the **slope length `l` (`F_friction × l`)**!",
        ],
        keyWords: [
          { term: "Work–energy principle", meaning: "Work done by forces equals the energy transferred (e.g. braking work F × d = ½mv²; lifting work = ΔEₚ)." },
        ],
        equationBox: {
          words: "work done = force × distance moved in the direction of the force = energy transferred",
          symbols: "W = F × d = ΔE",
          units: "W in J (joules)  ·  F in N (convert kN × 1000)  ·  d in m",
          rearrangements: ["F = W ÷ d", "d = W ÷ F", "Lifting vertically: W = Weight × h = mgh", "Braking: F_brake × d = ½mv²"],
        },
        workedExample: {
          number: "8.1 & 8.2",
          title: "Braking train & ramp work (Coursebook + Paper 4 classics)",
          problem:
            "A train of mass 1.8 × 10⁵ kg travels at 20 m/s and brakes uniformly to rest over 240 m. Calculate (a) the kinetic energy lost and (b) the average braking force.",
          diagramId: "worked-8-braking",
          diagramLabel: "1.8×10⁵ kg train moving at 20 m/s braking over 240 m to rest under a 1.5×10⁵ N braking force",
          steps: [
            {
              heading: "Step 1 · Calculate initial kinetic energy (Eₖ = ½mv²)",
              body: "Eₖ = 0.5 × (1.8 × 10⁵) × 20² = 0.5 × 180 000 × 400 = 3.6 × 10⁷ J (36 MJ).",
            },
            {
              heading: "Step 2 · Apply W = ΔE = F × d",
              body: "The brakes must do 3.6 × 10⁷ J of work over 240 m: F × 240 = 3.6 × 10⁷.",
            },
            {
              heading: "Step 3 · Rearrange and solve for braking force F",
              body: "F = (3.6 × 10⁷) ÷ 240 = 1.5 × 10⁵ N (150 kN).",
            },
          ],
          answer: "(a) 3.6 × 10⁷ J;  (b) 1.5 × 10⁵ N.",
        },
        quickQuestions: [
          {
            q: "2. A student of weight 550 N climbs a 6.0 m slanted staircase rising 3.2 m vertically. Find the work done against gravity.",
            a: "Use vertical height only! W = 550 N × 3.2 m = 1760 J.",
          },
        ],
        examTip:
          "Stairs / ladder MCQ trap: To find work done AGAINST GRAVITY, ALWAYS multiply Weight (in N) by the VERTICAL height — never by the horizontal width or slanted ladder length!",
      },
      "8.3": {
        section: "8.3",
        easyHook:
          "Power is simply SPEED of transferring energy: 1 watt = 1 joule every single second. A 2000 W kettle boils water twice as fast as a 1000 W kettle because it delivers 2000 J per second instead of 1000 J per second!",
        subheadings: {
          0: "Fast working & the meaning of power",
        },
        explain: [
          "**Power** is the **rate of doing work** (or **rate of transferring energy**).",
          "Two motors lifting the exact same crate to the exact same roof do the **exact same useful work**. The motor with **greater power** finishes the lift in **less time**.",
          "Don't mix up the symbol **W** (work done, measured in **J**) with the unit **W** (watts, unit of **power P**)! And remember: higher power does NOT automatically mean higher efficiency.",
        ],
        keyWords: [
          { term: "Power (P)", meaning: "Work done per unit time, or energy transferred per unit time: P = W / t = ΔE / t." },
          { term: "Watt (W)", meaning: "SI unit of power: 1 watt = 1 joule of energy transferred per second (1 W = 1 J/s)." },
        ],
        quickQuestions: [
          {
            q: "3. State two ways a weightlifter can increase their mechanical power when lifting weights.",
            a: "(1) Lift a heavier weight through the same height in the same time, OR (2) lift the same weight more quickly (in less time).",
          },
        ],
        examTip:
          "When asked 'What is meant by power?', ALWAYS include 'per unit time' or 'rate of' — writing just 'work done' or 'energy transferred' scores 0 marks!",
      },
      "8.4": {
        section: "8.4",
        easyHook:
          "90% of power mistakes come from ONE slip: forgetting to turn minutes into seconds (× 60) or hours into seconds (× 3600). Convert time to seconds FIRST every single time!",
        subheadings: {
          0: "Calculating power & unit prefixes",
          2: "Steady-speed power (P = F × v)",
        },
        explain: [
          "**Standard 2-step recipe:** Step 1: Find the useful work or energy in **joules (J)** (`W = Fd`, `mgh`, or `½mv²`). Step 2: Convert time to **seconds (s)** (`min × 60`, `hours × 3600`) and divide `P = W ÷ t`.",
          "**Prefix conversions:** `1 kJ = 1000 J`, `1 MJ = 1 000 000 J (10⁶ J)`, `1 kW = 1000 W`, `1 MW = 1 000 000 W`.",
          "**Steady-speed shortcut (`P = F × v`):** Since `P = (F × d) ÷ t` and `d ÷ t = v`, a car or winch moving at steady speed `v` against a resistive force `F` delivers useful power **`P = F × v`**!",
        ],
        keyWords: [
          { term: "Kilowatt (kW) & Megawatt (MW)", meaning: "1 kW = 1000 W (10³ W);  1 MW = 1 000 000 W (10⁶ W)." },
        ],
        equationBox: {
          words: "power = work done ÷ time taken  =  energy transferred ÷ time taken",
          symbols: "P = W ÷ t = ΔE ÷ t     |     Steady speed: P = F × v",
          units: "P in W (watts = J/s)  ·  W or ΔE in J  ·  t in s (NEVER minutes!)",
          rearrangements: ["E = P × t", "t = E ÷ P", "F = P ÷ v  |  v = P ÷ F"],
        },
        workedExample: {
          number: "8.3",
          title: "Electric lift power & efficiency (Paper 4 multi-step!)",
          problem:
            "An electric lift raises 640 kg vertically through 18 m in 15 s (g = 9.8 N/kg). Its electrical input power is 12 kW. Find (a) its useful output power and (b) its efficiency.",
          diagramId: "worked-8-lift",
          diagramLabel: "Electric lift raising 640 kg through 18 m in 15 s with 12 kW input producing 7.5 kW useful output at 63% efficiency",
          steps: [
            {
              heading: "Step 1 · Find useful lifting work W = mgh",
              body: "W = 640 × 9.8 × 18 = 112 896 J.",
            },
            {
              heading: "Step 2 · Divide by time in seconds (P = W ÷ t)",
              body: "P_out = 112 896 ÷ 15 = 7526.4 W ≈ 7500 W (7.5 kW).",
            },
            {
              heading: "Step 3 · Convert input 12 kW → 12 000 W & calculate efficiency",
              body: "Efficiency = (7526.4 ÷ 12 000) × 100% = 62.7% ≈ 63%.",
            },
          ],
          answer: "(a) 7530 W (7.5 kW);  (b) 63%.",
        },
        quickQuestions: [
          {
            q: "4. A heater transfers 36 kJ of energy in 2.0 minutes. Calculate its power in watts.",
            a: "Convert: 36 kJ = 36 000 J; 2.0 min = 120 s. P = 36 000 ÷ 120 = 300 W.",
          },
        ],
        examTip:
          "Measuring motor power experimentally (Paper 4/6): state the 3 measurements needed — (1) weight/mass of load, (2) vertical height lifted, (3) time taken!",
      },
    },
    worksheetPrep: [
      {
        pattern: "'Define work done' [2m] & 'Why GPE gained equals work done' [2m]",
        recipe: "Define work done: force × distance moved [1] in the direction of the force [1]. Reason: work done lifting against gravity equals energy transferred to the gravitational potential store (W = ΔE) [1].",
      },
      {
        pattern: "Stairs / ladder / sliding slope trap (Weight vs Mass & Height vs Length)",
        recipe: "If given weight in N (e.g. 20 N, 170 N, 600 N), do NOT × 9.8! Work against gravity = Weight × VERTICAL height (never ladder/horizontal length). Friction work along a slope = F × slope length l. Unit is J (not W!).",
      },
      {
        pattern: "Lifted mass gains BOTH GPE (P) and KE (Q) — or carrying backpack sideways",
        recipe: "Total work done = total energy transferred = P + Q! Carrying a 50 N bag horizontally for 20 m: upward lift is 90° to motion → W = 0 J.",
      },
      {
        pattern: "Increasing motor power on the SAME vertical lift",
        recipe: "Same load × same vertical height → useful work W = mgh STAYS THE SAME! Higher useful power finishes in LESS time (t = W ÷ P).",
      },
      {
        pattern: "Power with minutes, hours, kJ, or MJ (e.g. 7 min, 2.0 min, 8.0 h & 180 MJ)",
        recipe: "ALWAYS convert FIRST: min × 60, hours × 3600, kJ × 1000, MJ × 10⁶. Rearrange E = P × t when asked for energy transferred!",
      },
      {
        pattern: "Braking train / car & steady-speed engine power",
        recipe: "Braking: compute Eₖ = ½mv² first, then F = Eₖ ÷ braking distance d. Steady speed against drag F: driving force = drag, so P = F × v!",
      },
    ],
    summaryRows: [
      { text: "Work done = energy transferred mechanically: W = F × d = ΔE (measured in joules, J; 1 J = 1 N m)." },
      { text: "Distance d must be moved IN THE DIRECTION of force F; perpendicular forces or stationary pushes do 0 J of work." },
      { text: "Work against gravity = Weight × vertical height = mgh (do NOT use slant ramp length for GPE gained)." },
      { text: "Power = rate of doing work or transferring energy: P = W / t = ΔE / t (unit: watt, 1 W = 1 J/s)." },
      { text: "ALWAYS convert minutes (× 60) and hours (× 3600) to seconds, and kJ/MJ to J, before calculating watts." },
      { text: "Doing the same lift in half the time does the SAME work but requires TWICE the power." },
      { text: "Braking to rest: braking force × braking distance = ½mv² (doubling speed quadruples braking distance).", extended: true },
      { text: "At constant speed against resistive force F, useful driving power P = F × v.", extended: true },
    ],
  },
};

export const CRAM_CHAPTER_ORDER = [
  "phys-ch4-moments",
  "phys-ch5-matter",
  "phys-ch6-energy",
  "phys-ch7-resources",
  "phys-ch8-workpower",
] as const;
