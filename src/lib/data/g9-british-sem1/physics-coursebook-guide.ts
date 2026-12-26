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

export interface CoursebookTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface CoursebookEquationCard {
  title: string;
  latex: string;
  words: string;
  variables: string;
  /** Plain-English symbol-by-symbol decoder (including Δ, ½, ², √) */
  symbolGuide?: string[];
  /** Everyday intuition explaining WHY the formula is built that way */
  whyItWorks?: string;
  /** Tiny concrete worked numbers showing exact calculator steps */
  tinyExample?: string;
  rearranged?: string;
}

export interface CoursebookSectionGuide {
  section: string;
  easyHook: string;
  /** Optional separate KaTeX formula cards shown right at the top of calculation-heavy sections */
  equationCards?: CoursebookEquationCard[];
  /** Optional Cambridge crimson subheadings keyed by 0-based paragraph index in `explain` */
  subheadings?: Record<number, string>;
  explain: string[];
  /** Optional scannable textbook summary table rendered inline inside the section */
  comparisonTable?: CoursebookTable;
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
  /** Short pill showing which worksheet questions this unlocks (e.g. "MCQs 4, 9, 12") */
  tag: string;
  /** Exact question pattern the student will recognize on the sheet */
  pattern: string;
  /** Short, crystal-clear step-by-step recipe */
  steps: string[];
  /** Concrete worked numbers just like the worksheet so it clicks instantly */
  miniWorked: string;
  /** The #1 exam trap to avoid on this exact question type */
  watchOut: string;
  /** 1-line instant warm-up question + answer reveal right inside the card */
  warmUp: {
    q: string;
    a: string;
  };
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
      "Apply the principle of moments when there is more than one moment on each side of the pivot (including a uniform beam's own weight and angled ropes)",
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
          1: "Making use of turning effects (and finding the smallest force)",
          2: "Why pushing straight into the hinge gives 0 N m — and additive couples",
        },
        explain: [
          "Every turning motion has a **pivot** (also called a fulcrum) — the fixed point the object turns around, such as a door hinge or the centre of a bolt. To check turning direction in 2 seconds, **put your finger on the pivot** and imagine pushing along the force arrow: same way as clock hands = **clockwise (CW)**, opposite way = **anticlockwise (ACW)**.",
          "The turning effect of a force about a pivot is called its **moment** (`M = F × d`). Three things make a moment bigger: **(1) a larger force**, **(2) acting further from the pivot**, and **(3) pushing at 90° (right angles)** to the bar or handle. That also means to get a set turning moment with the **smallest possible force**, push at **90° at the very far end** (`F = M ÷ d`) — and always convert `mm → m` by dividing by `1000` (e.g. `600 mm = 0.600 m`)!",
          "If a force pushes **directly through the pivot** (like pushing straight into the hinge edge of a door, or parallel along a spanner handle), the perpendicular distance is zero — so the moment is **0 N m** no matter how hard you push. Conversely, if **two equal opposite forces** act on opposite ends of a centre-pivoted bar (one pushing UP on the right, one pushing DOWN on the left), trace each around the pivot: **both spin the bar in the SAME direction**, so their moments **ADD together** rather than cancelling!",
        ],
        keyWords: [
          { term: "Pivot", meaning: "The fixed point about which an object turns (rotates)." },
          { term: "Moment of a force", meaning: "A measure of the turning effect of a force about a pivot: force × perpendicular distance from the pivot." },
        ],
        equationBox: {
          words: "moment of a force = force × perpendicular distance from the pivot",
          symbols: "M = F × d",
          units: "M in N m (or N cm)  ·  F in N  ·  d in m (or cm)",
          rearrangements: [
            "Smallest force: F = M ÷ d (use max distance at 90°)",
            "d = M ÷ F",
            "Convert cm → m (÷ 100) and mm → m (÷ 1000)",
          ],
        },
        quickQuestions: [
          {
            q: "1. Why is a door handle placed as far as possible from the hinges?",
            a: "Maximising perpendicular distance d from the pivot (hinge) means a smaller force F produces the same turning moment M = F × d.",
          },
          {
            q: "2. A 600 mm torque wrench must produce a 50 N m moment. What is the smallest force needed?",
            a: "Convert 600 mm = 0.600 m. Push at 90° at the far end: F = M ÷ d = 50 ÷ 0.600 = 83.3 N ≈ 83 N.",
          },
        ],
        examTip:
          "Never mix cm, mm, and m in the same question! Read the answer unit first: for 'N cm' keep cm (e.g. brake pedal 14 × 19.6 = 274.4 ≈ 270 N cm); for 'N m' convert cm ÷ 100 or mm ÷ 1000.",
      },
      "4.2": {
        section: "4.2",
        easyHook:
          "Every balanced-beam question on your worksheet follows the EXACT same 4-step recipe: (1) turn any mass in kg into weight mg, (2) measure every distance from the pivot, (3) set ΣACW = ΣCW, (4) check Up forces = Down forces!",
        subheadings: {
          0: "Perpendicular distance & angled ropes (d⊥ = L × sin θ)",
          1: "Balancing moments (multiple forces & segment distances)",
          2: "Hidden uniform-beam & rectangular-block weights",
          3: "Two conditions for complete equilibrium & wall-hinged beams",
        },
        explain: [
          "**Perpendicular distance rule & angled ropes:** Extend the force arrow into a long straight line (its *line of action*) and measure the shortest 90° gap from the pivot to that line. If a **rope or cable pulls at an angle `θ`** (like a rock climber's rope meeting her horizontal body line at `60°` at distance `1.2 m` from the cliff), the handle/distance is NOT at 90° — multiply by **`sin θ`** to get the true perpendicular distance **`d⊥ = L × sin θ`** (e.g. `1.2 × sin 60° = 1.04 m`), then balance `T × d⊥ = W × d_G`!",
          "**Principle of moments (measure from the pivot!):** When a beam is balanced (in equilibrium), **total clockwise moments = total anticlockwise moments** about the pivot. Always measure every distance **strictly from the pivot** — NEVER from the ends of the beam! If distances are split into segments (e.g. `y` from pivot to midpoint, and `z` further to the far weight), **add the segments** so the far weight's distance from the pivot is **`y + z`** (`CW = Qy + R(y + z)`).",
          "**Hidden uniform weight & mass-to-weight:** Whenever a question mentions a *'uniform metre rule'*, *'uniform rod'*, or *'uniform stone block'*, its own weight pulls straight down through its **exact centre** — `50 cm` on a `100 cm` rule, or **half the base width (`w ÷ 2`)** when taking moments of a block about corner `X` (e.g. a `3.4 m` wide stone block has `d = 3.4 ÷ 2 = 1.7 m` to corner `X`!). And whenever a question gives **mass in kg** (like a `23 kg` iron bar or `62 kg` climber), multiply by **`g = 9.8 N/kg`** first (`W = mg`) BEFORE taking moments!",
          "**Two conditions for complete equilibrium & wall-hinged beams:** Complete equilibrium requires **(1) No resultant force** (upward support force at the pivot = sum of ALL downward forces, including the beam's own weight!), AND **(2) No resultant moment** (`ΣCW = ΣACW`). For a **wall-hinged beam `PQ`** held horizontally by a vertical rope at `Q` carrying a box, taking moments about wall hinge `P` gives `Tension × PQ = Box weight × distance from P` — so making the box **lighter** OR moving it **closer to wall `P`** lowers its clockwise moment and **decreases the rope tension**!",
        ],
        keyWords: [
          { term: "Principle of moments", meaning: "When an object is in equilibrium, the sum of clockwise moments equals the sum of anticlockwise moments about any pivot." },
          { term: "Equilibrium", meaning: "State where there is NO resultant force AND NO resultant moment (balanced in every way)." },
          { term: "Uniform beam / block", meaning: "Mass is evenly distributed, so its weight acts at its exact geometric centre (midpoint of beam, or w ÷ 2 from a block's corner)." },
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
            q: "3. A uniform stone block has a 3.4 m square base and weight 1.3 × 10⁷ N. Find the moment of its weight about bottom corner X.",
            a: "G is above the centre of the base, so d = 3.4 ÷ 2 = 1.7 m. M = 1.3 × 10⁷ × 1.7 = 2.21 × 10⁷ ≈ 2.2 × 10⁷ N m.",
          },
          {
            q: "4. A 62 kg climber's weight acts 0.90 m from a cliff; a rope meets her horizontal line 1.2 m from the cliff at 60°. Find the rope tension T.",
            a: "Weight W = 62 × 9.8 = 607.6 N → M = 607.6 × 0.90 = 546.8 N m. Perpendicular distance d⊥ = 1.2 × sin 60° = 1.039 m → T = 546.8 ÷ 1.039 ≈ 530 N.",
          },
        ],
        examTip:
          "For 'Show that...' questions (like the car brake pedal), ALWAYS write the full unrounded answer first (14 × 19.6 = 274.4 N cm ≈ 270 N cm). And for 'two conditions for equilibrium', ALWAYS write BOTH zero resultant force AND zero resultant moment!",
      },
      "4.3": {
        section: "4.3",
        easyHook:
          "Think of a Formula 1 racing car (low, wide, almost impossible to flip) versus a double-decker bus with passengers standing upstairs (tall, narrow, tips easily on a bend).",
        subheadings: {
          0: "Centre of gravity",
          1: "Why objects topple",
          2: "Comparing stability (blocks, cars, buses) & plumb-line equipment",
        },
        explain: [
          "Gravity pulls on every tiny atom of an object, but we can replace all those pulls with **one single downward weight arrow** acting through a point called the **centre of gravity (G)**.",
          "**Why objects topple:** Tilt an object about one bottom edge and imagine dropping a straight vertical line down from G. While that vertical line lands **inside the base**, weight creates a turning effect that pulls it **back upright**. The instant that line falls **outside the base**, weight creates a toppling moment and it tips over!",
          "**Comparing identical blocks & increasing stability (2 ways):** To maximise stability, **(1) Lower the centre of gravity G** and **(2) Widen the base**. If a worksheet shows four metal blocks of the same weight resting on different faces, pick the block **lying flattest on its largest face** (widest base + lowest `G` height = can tilt farthest before `G` passes outside the base!).",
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
            "Repeat from hole 2 (and hole 3 as a check). Where the drawn lines cross (intersect) is the centre of gravity G! (Equipment needed: pin, clamp, plumb line, ruler, pencil — NEVER a stopwatch!)",
          ],
          accuracyTip: "Make sure the card swings freely without rubbing against the clamp, use a third hole to check that all three lines meet at one point, and remember a stopwatch is NOT needed because nothing is timed.",
        },
        quickQuestions: [
          {
            q: "5. Why are passengers forbidden to stand on the upper deck of a double-decker bus?",
            a: "Standing passengers raise the bus's centre of gravity G, so a smaller tilt causes the vertical line from G to pass outside the wheelbase and topple the bus.",
          },
          {
            q: "6. In a plumb-line experiment to find G of a flat card, which piece of lab equipment is NOT needed: clamp stand, plumb line, pencil, or stopwatch?",
            a: "Stopwatch — you only trace where the vertical lines cross; no time is measured.",
          },
        ],
        examTip:
          "Never say an object topples 'because it is too heavy'. Always say: 'The vertical line through the centre of gravity falls outside the base, producing a turning moment that topples it.'",
      },
    },
    worksheetPrep: [
      {
        tag: "MCQs 7, 8 · Structured Q1",
        pattern: "Spanner / torque wrench in mm or 'Show that...' brake pedal",
        steps: [
          "Check the target unit first: for N m convert mm → m (÷ 1000) or cm → m (÷ 100); for N cm keep cm.",
          "Smallest force = push at 90° at the very far end so d is maximum: F = M ÷ d.",
          "For 'Show that...', write the full unrounded number FIRST, then show it rounds to the target value.",
        ],
        miniWorked: "600 mm wrench, M = 50 N m → d = 0.600 m → F = 50 ÷ 0.600 = 83.3 N ≈ 83 N.   Brake pedal: 14 × 19.6 = 274.4 N cm ≈ 270 N cm.",
        watchOut: "Dividing 50 ÷ 600 without converting mm to m gives 0.083 N (1000× too small!), and pushing parallel to the handle gives 0 N m.",
        warmUp: {
          q: "A 400 mm spanner must produce a 24 N m moment. What is the smallest force required?",
          a: "d = 400 ÷ 1000 = 0.40 m → F = 24 ÷ 0.40 = 60 N (acting at 90° at the far end).",
        },
      },
      {
        tag: "MCQs 4, 5, 9, 12",
        pattern: "Ruler / model-plane rod with multiple weights & segmented distances (x, y, z)",
        steps: [
          "Put a dot on the pivot and measure EVERY distance strictly FROM THAT PIVOT (never from the ends!).",
          "If a weight sits past a middle segment, ADD the segments (e.g. distance = y + z, or 15 + 5 = 20 cm).",
          "Include a uniform rod's own weight at its midpoint, then set ΣACW = ΣCW; upward support force = sum of all downward forces.",
        ],
        miniWorked: "Model plane: ACW = W × (15 + 5) + 0.50 × 5 = 20W + 2.5; CW = 3.5 × 15 = 52.5 → 20W = 50 → W = 2.5 N!",
        watchOut: "Using only segment 'z' instead of 'y + z', or forgetting the uniform rod's own weight on the same side as the counterbalance!",
        warmUp: {
          q: "A uniform beam has pivot at its centre. Force P pushes up at the pivot, while downward weights Q = 4 N, R = 3 N, S = 5 N act on it. What is upward force P?",
          a: "Zero resultant vertical force → P = 4 + 3 + 5 = 12 N upwards.",
        },
      },
      {
        tag: "MCQs 6, 11",
        pattern: "Two equal forces on a centre-pivoted bar OR wall-hinged beam + rope",
        steps: [
          "On a centre-pivoted bar, trace EACH force's spin separately: opposite pushes at opposite ends spin the SAME way, so their moments ADD!",
          "On a wall-hinged beam PQ held by a rope at Q, take moments about hinge P: Tension × PQ = Box weight × distance from P.",
          "Lighter box OR sliding the box closer to wall P reduces its moment → rope tension definitely decreases.",
        ],
        miniWorked: "Equal 10 N forces at opposite ends (each 0.5 m from centre), one UP right & one DOWN left → both ACW → total moment = 5 + 5 = 10 N m!",
        watchOut: "Thinking opposite arrow directions always cancel — around a central pivot, opposite pushes on opposite sides ADD their turning effects!",
        warmUp: {
          q: "A box sits on a horizontal shelf hinged to a wall at P and held by a vertical wire at far end Q. How do you decrease the wire tension?",
          a: "Decrease the box's mass (less weight) and/or move the box closer to wall hinge P (smaller distance from P).",
        },
      },
      {
        tag: "Structured Q2, Q3, Q4",
        pattern: "Uniform stone block about corner X & car-park barrier / diving board",
        steps: [
          "For a uniform rectangular block resting flat, G is directly above the centre of the base → perpendicular distance to corner X is HALF the base (w ÷ 2).",
          "Whenever given a mass in kg (like a 23 kg iron bar), multiply by g = 9.8 N/kg FIRST to get weight in N.",
          "Write the formula M = F × d, equate CW = ACW, and solve for the unknown distance or weight.",
        ],
        miniWorked: "Barrier arm CW = 60 × 1.7 = 102 N m. 23 kg iron bar weighs 23 × 9.8 = 225.4 N → d = 102 ÷ 225.4 = 0.45 m!",
        watchOut: "Using the full 3.4 m block width instead of half (1.7 m), or plugging 23 kg straight into M = F × d without multiplying by 9.8!",
        warmUp: {
          q: "A uniform 4.0 m wide stone block weighs 5000 N. What is the moment of its weight about one bottom edge?",
          a: "Distance from G to bottom edge = 4.0 ÷ 2 = 2.0 m → M = 5000 × 2.0 = 10 000 N m.",
        },
      },
      {
        tag: "Structured Q5 (Hardest Q!)",
        pattern: "Rock climber / angled rope pulling at angle θ (e.g. 60°)",
        steps: [
          "Step 1: Convert climber's mass to weight W = m × 9.8.",
          "Step 2: Calculate moment of weight about her feet: M = W × distance of G from cliff.",
          "Step 3: Find the perpendicular distance of the angled rope: d⊥ = L × sin θ, then solve T = M ÷ d⊥!",
        ],
        miniWorked: "m = 62 kg → W = 607.6 N → M = 607.6 × 0.90 = 546.8 N m. Rope at 1.2 m, 60° → d⊥ = 1.2 × sin 60° = 1.039 m → T = 546.8 ÷ 1.039 ≈ 530 N.",
        watchOut: "Forgetting sin 60° (dividing by 1.2 m directly treats the angled rope as vertical and loses 2 out of 3 marks!).",
        warmUp: {
          q: "A rope meets a horizontal bar 2.0 m from a pivot at an angle of 30° to the bar. What is the perpendicular distance d⊥ from the pivot to the rope?",
          a: "d⊥ = 2.0 × sin 30° = 2.0 × 0.5 = 1.0 m.",
        },
      },
      {
        tag: "MCQs 1, 2, 3, 10 · Structured Q2c",
        pattern: "Centre of gravity definition, equilibrium conditions, most stable block & plumb line",
        steps: [
          "Definition of G: 'the single point through which the whole weight of an object appears to act.'",
          "Two equilibrium conditions (ALWAYS write both!): (1) zero resultant force AND (2) zero resultant moment.",
          "Most stable block = widest base + lowest G. Plumb-line experiment needs pin, clamp, plumb line, ruler, pencil — NO stopwatch!",
        ],
        miniWorked: "Four identical metal blocks: 6 cm × 3 cm base with G at 1 cm height beats every taller, narrower orientation.",
        watchOut: "Writing only 'clockwise = anticlockwise moments' for equilibrium gets 1/2 marks — ALWAYS include 'no resultant force'!",
        warmUp: {
          q: "Name the two conditions required for any object to be in complete equilibrium.",
          a: "(1) Zero resultant force (forces balance), AND (2) Zero resultant moment (clockwise moments = anticlockwise moments).",
        },
      },
    ],
    summaryRows: [
      { text: "The moment of a force measures its turning effect: M = F × d (units: N m or N cm)." },
      { text: "Distance d must be the perpendicular (90°) distance from the pivot to the line of action (for angled rope: d⊥ = L × sin θ)." },
      { text: "Increasing the force or increasing the perpendicular distance from the pivot increases the moment." },
      { text: "An object is in equilibrium when there is NO resultant force AND NO resultant moment." },
      { text: "Principle of moments: total clockwise moments = total anticlockwise moments about any pivot.", extended: true },
      { text: "A uniform beam's weight acts at its midpoint (or w ÷ 2 for a block about a corner); always convert mass kg → weight mg first.", extended: true },
      { text: "Centre of gravity is found for a flat card by hanging it freely from 2+ holes with a plumb line (no stopwatch needed); the lines cross at G." },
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
      "Identify the limit of proportionality on a load–extension graph and in a data table",
    ],
    extendedObjectives: [
      "Define spring constant k as force per unit extension and calculate using F = kx (k = F / x)",
      "Recognise how stiffer vs softer springs appear on load–extension graphs (including when axes are swapped!)",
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
          1: "Elastic vs plastic deformation (and how to test it!)",
        },
        explain: [
          "A force doesn't only change an object's motion — opposing forces can **change its size and shape**: stretching (tension), squashing (compression), bending, or twisting.",
          "**Elastic deformation:** When you remove the load, the material returns completely to its original shape and length (like a gently stretched spring).",
          "**Plastic (permanent) deformation & the 2-mark exam test:** If stretched too far (past its elastic limit), the object stays permanently longer. To **prove experimentally** whether a spring or copper wire was permanently stretched, **(1) remove ALL weights and re-measure its unloaded length**, then **(2) check if the new length is greater than original `L₀`**!",
        ],
        keyWords: [
          { term: "Load", meaning: "The stretching force (in newtons, N) hung from a spring or wire." },
          { term: "Elastic deformation", meaning: "Temporary change of shape — the object returns to its original length when the load is removed." },
          { term: "Plastic deformation", meaning: "Permanent change of shape — the object stays stretched after the load is removed." },
        ],
        quickQuestions: [
          {
            q: "1. A spring was originally 15.0 cm long. After hanging 15 N on it, how can a student test if it has been permanently stretched?",
            a: "Remove all weights from the spring and measure its unloaded length again. If it is now longer than 15.0 cm, it has been permanently (plastically) stretched.",
          },
        ],
        examTip:
          "A curve on a loading graph only proves the limit of proportionality was passed. To PROVE permanent (plastic) deformation, you MUST unload the spring and compare its unloaded length to L₀.",
      },
      "5.2": {
        section: "5.2",
        easyHook:
          "Think of measuring how much you grew this year: if you were 150 cm and now you're 156 cm, you grew 6 cm — NOT 156 cm! Spring extension works the exact same way.",
        subheadings: {
          0: "Extension of a spring (completing length tables)",
          2: "Converting mass in grams to load in newtons",
        },
        explain: [
          "Before hanging ANY weight, measure the spring's resting **original length (`L₀`)** — that is the value in the `0.0 N` column of any data table.",
          "Each time you add a weight, read the new **loaded length (`L`)** and immediately subtract `L₀` to find the **extension (`x`)**: **`x = L − L₀`**. On worksheet data tables, subtract the exact same `L₀` from EVERY single length column (so at `0 N`, extension is always `0.0 cm`)!",
          "If a question gives a **mass in grams** (e.g. `400 g` or `500 g`), ALWAYS do two conversions before using Hooke's law: **(1) divide grams by `1000`** to get kilograms (`0.400 kg`), then **(2) multiply by `g = 9.8 N/kg`** to get the stretching **load `F` in newtons** (`0.400 × 9.8 = 3.92 N`).",
        ],
        keyWords: [
          { term: "Extension (x)", meaning: "The increase in length of a spring: loaded length minus original unstretched length (x = L − L₀)." },
          { term: "Parallax error", meaning: "A reading mistake caused by looking at a ruler scale from an angle instead of straight on at eye level." },
        ],
        equationBox: {
          words: "extension = loaded length − original unstretched length",
          symbols: "x = L − L₀",
          units: "Both L and L₀ must use the same unit (cm or m); convert cm → m by dividing by 100",
          rearrangements: ["Total loaded length L = L₀ + x", "Weight (load) F = m × g (convert g → kg first!)"],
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
            "Add slotted masses one by one, wait until the spring stops bouncing/oscillating, record L, and compute x = L − L₀.",
            "Repeat readings while unloading and calculate the mean extension; wear safety goggles and keep a mat under the hanging masses.",
          ],
          accuracyTip: "Paper 6 ALWAYS awards marks for: (1) pointer pin close to ruler scale, (2) eye-level perpendicular reading to avoid parallax, (3) ruler vertical with set square + wait till stationary, (4) safety goggles / mat under masses.",
        },
        quickQuestions: [
          {
            q: "2. A spring is 15.0 cm long unloaded and 19.0 cm long with a 400 g mass hung on it. Find the load (g = 9.8 N/kg) and extension in metres.",
            a: "m = 0.400 kg → Load F = 0.400 × 9.8 = 3.92 N. Extension x = 19.0 − 15.0 = 4.0 cm = 0.040 m.",
          },
        ],
        examTip:
          "NEVER plug the total loaded length L into F = kx. Always write 'x = L − L₀' as your very first line of working!",
      },
      "5.3": {
        section: "5.3",
        easyHook:
          "A car's suspension spring needs thousands of newtons to budge 1 cm (huge k). A click-pen spring needs almost nothing (tiny k). Spring constant k is a FIXED number for each spring — tripling the load triples x, but k NEVER changes!",
        subheadings: {
          0: "Hooke's law & why k stays constant",
          1: "Spotting Hooke's law & the limit of proportionality on graphs AND tables",
          2: "Spring constant k, comparing two springs, and the swapped-axes trap",
        },
        explain: [
          "**Hooke's Law:** Up to the **limit of proportionality**, the extension of a spring is **directly proportional** to the load applied: double the load → double the extension; **triple the load → triple the extension**, while the **spring constant `k` stays constant** (because `k` is a fixed stiffness property of that spring!).",
          "**Spotting Hooke's law & its limit on graphs AND data tables:** On a graph, Hooke's law is proved by TWO features — **(1) a straight line** AND **(2) passing through the origin `(0, 0)`** (write BOTH for full 2 marks!). In a **data table**, check the step jumps between consecutive extensions: if every `+2.0 N` adds exactly `+2.5 cm` (`0 → 2.5 → 5.0 → 7.5 → 10.0 cm`), and then the next `+2.0 N` jumps by `+3.2 cm` (`10.0 → 13.2 cm`), the **limit of proportionality** was passed between `8.0 N` and `10.0 N`!",
          "**Spring constant (`k = F ÷ x`) & comparing two springs:** `k` measures stiffness (`N/m` or `N/cm`; `1 N/cm = 100 N/m`). On a normal **Load (y) vs Extension (x)** graph, `k = gradient` — so a spring with **twice the `k`** (e.g. `600 N/m` vs `300 N/m`) stretches **half as much** for the same load and draws a **steeper straight line through `(0, 0)`**. **Watch swapped axes!** If an exam puts **Extension on the y-axis** and **Load on the x-axis**, gradient = `x ÷ F = 1 ÷ k`, so a **steeper line means MORE stretch = SOFTER spring (smaller `k`)**!",
        ],
        keyWords: [
          { term: "Spring constant (k)", meaning: "Force per unit extension needed to stretch a spring: k = F / x (units: N/m or N/cm). Fixed property of that spring." },
          { term: "Limit of proportionality", meaning: "The point beyond which extension is no longer directly proportional to load (where the straight line bends or equal load steps stop giving equal extension steps)." },
        ],
        equationBox: {
          words: "force = spring constant × extension   |   spring constant = force ÷ extension",
          symbols: "F = k × x   ⇔   k = F ÷ x",
          units: "F in N  ·  x in m (for k in N/m) or cm (for k in N/cm)  ·  1 N/cm = 100 N/m",
          rearrangements: ["k = F ÷ x", "x = F ÷ k", "New total length = L₀ + (F ÷ k)"],
        },
        workedExample: {
          number: "5.1",
          title: "Finding k and predicting a new total length (Coursebook & Worksheet #1 classic!)",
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
            q: "3. Spring A has k = 300 N/m and stretches 4.0 cm at 12 N. Spring B has k = 600 N/m. What is Spring B's extension at 12 N and how does its Load–Extension graph look?",
            a: "x = 12 ÷ 600 = 0.020 m = 2.0 cm (half as much!). Its Load–Extension graph is a steeper straight line through the origin (0, 0).",
          },
          {
            q: "4. How can you tell from a Load (y) vs Extension (x) graph that a spring obeys Hooke's law? [2 marks]",
            a: "(1) It is a straight line, AND (2) it passes through the origin (0, 0).",
          },
        ],
        examTip:
          "Always read the axes before answering stiffness MCQs! Load on y-axis → steeper = STIFF (bigger k). Extension on y-axis → steeper = SOFT (smaller k)!",
      },
    },
    worksheetPrep: [
      {
        tag: "MCQs 2, 3, 5 · Structured Q1d",
        pattern: "Find k in N/m OR predict new TOTAL length under a second load",
        steps: [
          "Subtract original length FIRST: x₁ = L₁ − L₀.",
          "Convert cm → m (÷ 100) if asked for k in N/m, then compute k = F₁ ÷ x₁.",
          "Find new extension x₂ = F₂ ÷ k, then ADD L₀ back to get total length L₂ = L₀ + x₂!",
        ],
        miniWorked: "L₀ = 12.0 cm, L = 16.0 cm under 8.0 N → x = 4.0 cm = 0.040 m → k = 8.0 ÷ 0.040 = 200 N/m!",
        watchOut: "Dividing 8.0 ÷ 0.16 (total length) gives 50 N/m (wrong!), and forgetting to add L₀ back at the end gives extension instead of total length!",
        warmUp: {
          q: "A spring is 10.0 cm unloaded and 15.0 cm under 10 N. What is its total length under 16 N?",
          a: "x = 5.0 cm → k = 10 ÷ 5.0 = 2.0 N/cm → at 16 N, x₂ = 8.0 cm → Total length = 10.0 + 8.0 = 18.0 cm.",
        },
      },
      {
        tag: "MCQ 6 · Structured Q3a–b",
        pattern: "Mass in grams (e.g. 400 g or 500 g) hung on a spring",
        steps: [
          "Convert grams to kilograms: m = grams ÷ 1000.",
          "Convert mass to weight (stretching load): F = m × 9.8.",
          "Plug F (in N) and x (in m) into F = kx (or x = F ÷ k).",
        ],
        miniWorked: "500 g on k = 49 N/m → m = 0.50 kg → F = 0.50 × 9.8 = 4.9 N → x = 4.9 ÷ 49 = 0.10 m (10 cm).",
        watchOut: "Plugging 500 straight into F = kx without converting grams to kg and multiplying by g = 9.8!",
        warmUp: {
          q: "A 200 g mass hangs from a spring with k = 98 N/m. Find the extension in cm (g = 9.8 N/kg).",
          a: "F = 0.200 × 9.8 = 1.96 N → x = 1.96 ÷ 98 = 0.020 m = 2.0 cm.",
        },
      },
      {
        tag: "Structured Q1a–b · MCQ 4",
        pattern: "Completing a spring length table & finding limit of proportionality from the table",
        steps: [
          "Subtract the 0 N length (L₀) from every single length in the table to fill the extension row.",
          "Check the difference between consecutive extensions for equal load steps.",
          "The load range where the step jump suddenly grows larger is where the limit of proportionality was exceeded!",
        ],
        miniWorked: "Extensions 0 → 2.5 → 5.0 → 7.5 → 10.0 (every +2 N adds +2.5 cm), then 10.0 → 13.2 (+3.2 cm!) → limit exceeded between 8.0 N and 10.0 N.",
        watchOut: "Writing down the total lengths instead of extensions, or naming the very last load instead of the range where equal steps first break!",
        warmUp: {
          q: "Extensions for 0 N, 2 N, 4 N, 6 N, 8 N are 0, 3.0, 6.0, 9.0, 13.5 cm. Between which loads was the limit of proportionality exceeded?",
          a: "Between 6 N and 8 N (each +2 N added +3.0 cm up to 6 N, then jumped by +4.5 cm from 6 N to 8 N).",
        },
      },
      {
        tag: "MCQs 1, 8, 10 · Structured Q2",
        pattern: "Reading graphs, comparing stiff vs soft springs & swapped axes",
        steps: [
          "Prove Hooke's law [2m]: write BOTH (1) straight line AND (2) passes through origin (0, 0).",
          "Load on y-axis → gradient = k → STEEPER = stiffer (2× k = half extension). Extension on y-axis → gradient = 1/k → STEEPER = softer!",
          "Tripling load within the proportional limit triples extension x, while spring constant k STAYS CONSTANT.",
        ],
        miniWorked: "Spring A (300 N/m) extends 4.0 cm at 12 N. Spring B (600 N/m) extends 12 ÷ 600 = 0.020 m = 2.0 cm (steeper straight line!).",
        watchOut: "Assuming 'steeper ALWAYS means stiffer' — if Extension is on the y-axis (MCQ 8!), steeper means SOFTER (smaller k)!",
        warmUp: {
          q: "If Extension is plotted on the y-axis and Load on the x-axis, which spring is STIFFER: the steeper line or the shallower line?",
          a: "The SHALLOWER line — it stretches less for the same load, so it has a larger spring constant k.",
        },
      },
      {
        tag: "MCQs 7, 9 · Structured Q3c, Q4",
        pattern: "Plastic deformation test + Paper 6 Hooke's law accuracy & safety marks",
        steps: [
          "Test permanent stretch [2m]: remove ALL weights [1] and check if unloaded length is still greater than original L₀ [1].",
          "Accuracy marks: horizontal pointer pin close to scale + read at 90° eye level (avoids parallax) + vertical ruler (set square) + wait till spring stops bouncing + repeat & average.",
          "Safety mark: wear safety goggles in case the spring snaps (or put a soft mat under hanging masses).",
        ],
        miniWorked: "Copper wire stays 2.0 cm longer after load removed → stretched beyond elastic limit (plastic deformation).",
        watchOut: "Forgetting to mention 'eye level / perpendicular to scale' when asked how to reduce parallax error!",
        warmUp: {
          q: "Give two ways to improve accuracy and one safety precaution in a Hooke's law spring experiment.",
          a: "Accuracy: pointer pin close to ruler + read perpendicularly at eye level (no parallax) + vertical ruler with set square. Safety: wear safety goggles.",
        },
      },
    ],
    summaryRows: [
      { text: "Forces can change the size and shape of a solid (elastic = returns to L₀ when unloaded; plastic = stays permanently longer)." },
      { text: "Always calculate extension first: x = loaded length − original unstretched length (L − L₀)." },
      { text: "Hooke's law: straight line passing through the origin (0, 0) up to the limit of proportionality (equal load steps = equal extension steps)." },
      { text: "Tripling the load within the proportional range triples x, while spring constant k stays unchanged." },
      { text: "Spring constant k = F / x (N/m or N/cm); convert g → kg (× 9.8 → N) and cm → m (÷ 100) for N/m.", extended: true },
      { text: "Load (y) vs Extension (x): steeper = larger k (stiffer). Extension (y) vs Load (x): steeper = smaller k (softer)!", extended: true },
      { text: "Paper 6 spring practical: vertical ruler (set square), horizontal pointer pin, 90° eye-level reading (no parallax), repeat & average, safety goggles." },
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
      "Interpret Sankey diagrams and calculate percentage efficiency and wasted energy",
    ],
    extendedObjectives: [
      "Calculate kinetic energy using Eₖ = ½mv² and rearrange to find speed v = √(2Eₖ / m)",
      "Calculate change in gravitational potential energy using ΔEₚ = mgΔh (including partial drops and speed–time graph areas)",
      "Equate loss in GPE to gain in KE (plus any work against friction/drag) in falling and skiing problems",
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
          0: "Naming the 7 energy stores (real worksheet examples!)",
          2: "Stores vs transfer pathways",
        },
        explain: [
          "**3 Motion & Position stores:** **(1) Kinetic** (anything moving — flowing water, moving car), **(2) Gravitational potential** (anything lifted higher — diver on a board, water in a mountain lake flowing downhill), **(3) Elastic / strain** (anything stretched or squashed reversibly — catapult, bow string, **compressed springs inside a bed mattress** when someone lies down!).",
          "**4 Matter & Field stores:** **(4) Chemical** (fuels, food, batteries/cells), **(5) Internal / thermal** (whenever an object's **temperature rises** — like warm air inside a pumped bicycle tyre — its particles move faster so its internal store increases!), **(6) Nuclear** (uranium fuel, inside the Sun), **(7) Electrostatic** (separated electric charges).",
          "**Big 2026 Syllabus Rule:** Light, sound, electricity, and heating are **TRANSFER PATHWAYS** (how energy moves), NOT stores! In any MCQ asking *'Which list contains ONLY energy stores?'*, cross out every option containing **light, sound, electricity, or heating**! Energy is measured in **joules (J)** (`1 kJ = 1000 J`, `1 MJ = 1 000 000 J`).",
        ],
        keyWords: [
          { term: "Energy store", meaning: "A way energy is held in a system (kinetic, GPE, chemical, elastic, nuclear, electrostatic, internal)." },
          { term: "Internal (thermal) store", meaning: "Energy stored in the random motion and spacing of particles inside an object (increases whenever temperature rises)." },
        ],
        quickQuestions: [
          {
            q: "1. Which energy store increases when (a) a person lies on a sprung mattress, and (b) air inside a bicycle tyre gets warmer?",
            a: "(a) Elastic (strain) potential energy store.  (b) Internal (thermal) energy store.",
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
          2: "Tracing everyday devices & bouncing balls step by step",
        },
        explain: [
          "Energy moves between stores by **4 transfer pathways**: **(1) Mechanical work** (a force pushing or pulling through a distance), **(2) Electrical work** (an electric current flowing in a circuit), **(3) Heating** (energy flowing from hotter to cooler objects by conduction/convection/radiation), and **(4) Waves / radiation** (light waves, infrared, sound waves).",
          "To write a full-mark energy transfer sentence, always name: **Starting store (decreases) → Transfer pathway → Final store (increases)**. Examples straight from past papers: **stream flowing downhill** (`GPE ↓ → KE + internal thermal from rock friction`); **dropping a tennis ball onto a hard floor** (`GPE at top → KE while falling → Elastic strain when squashed on the floor → KE rising → lower GPE`).",
          "Example — switching on a torch: **chemical store** (battery) → transferred by **electrical work** → light & heating (**waves + heating**) → increases **internal (thermal) store** of the surroundings.",
        ],
        keyWords: [
          { term: "Energy transfer", meaning: "The process by which energy moves from one store to another (mechanical, electrical, heating, or waves)." },
          { term: "Energy flow diagram", meaning: "Box-and-arrow diagram showing input store(s) splitting into useful and wasted output stores." },
        ],
        quickQuestions: [
          {
            q: "2. Trace the energy store changes as a tennis ball drops from a hand and squashes momentarily against a hard floor.",
            a: "Gravitational potential (held high) → Kinetic (falling) → Elastic (strain) energy (squashed on floor).",
          },
        ],
        examTip:
          "For a stream flowing down a rocky hillside, GPE decreases while BOTH kinetic energy (moving water) AND internal/thermal energy (friction with rocks) increase!",
      },
      "6.3": {
        section: "6.3",
        easyHook:
          "In a Sankey diagram, the WIDTH (thickness) of each arrow tells you how much energy flows down that branch — and all outgoing widths MUST add up to the incoming width!",
        subheadings: {
          0: "Conservation & dissipation",
          2: "Sankey diagrams, efficiency % & finding wasted energy",
        },
        explain: [
          "**Principle of conservation of energy (exact 1-mark wording):** *Energy cannot be created or destroyed; it can only be transferred from one store to another* (total energy in a closed system stays constant).",
          "**Dissipation:** No real machine is 100% efficient. Friction and electrical resistance spread unwanted energy out into the **internal (thermal) store of the surroundings**, where it becomes too spread out to do useful work.",
          "**Efficiency & Wasted Energy:** Efficiency is the percentage of total input transferred usefully (`≤ 100%`). When comparing two machines (like an electric car transferring `70%` to kinetic energy vs a petrol car transferring `30%`), the **more efficient** one transfers a **greater percentage usefully** (and wastes less thermally). And if asked for **wasted energy** from an efficiency % (e.g. a `75%` efficient motor fed `1200 J`), remember **wasted % = `100% − 75% = 25%`**, so wasted energy = `0.25 × 1200 = 300 J`!",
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
          rearrangements: [
            "Useful output = Total input × (Efficiency ÷ 100)",
            "Wasted energy = Total input − Useful output  =  Total input × ((100 − Eff) ÷ 100)",
          ],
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
            q: "3. An electric motor is 75% efficient and receives 1200 J of electrical energy. How much energy is WASTED?",
            a: "Wasted % = 100% − 75% = 25%. Wasted energy = 0.25 × 1200 = 300 J.",
          },
        ],
        examTip:
          "Never say energy was 'lost' or 'destroyed'! Write: 'Energy was transferred to the internal (thermal) store of the surroundings due to friction / air resistance.'",
      },
      "6.4": {
        section: "6.4",
        easyHook:
          "Relax — Section 6.4 is really just TWO simple ideas: height energy (GPE) and moving energy (KE). Learn the 4 clean formula cards below, then read each short rule one at a time.",
        equationCards: [
          {
            title: "1 · Height Energy (GPE)",
            latex: "$\\Delta E_p = m g \\Delta h$",
            words: "In plain words:  Height Energy = mass × 9.8 × height changed",
            variables: "Use this whenever something goes UP or DOWN.",
            symbolGuide: [
              "Δ (triangle) simply means 'change in' — how much it went UP or DOWN.",
              "Eₚ = Gravitational Potential Energy (height energy), measured in joules (J).",
              "m = mass of the object in kilograms (kg). If given in grams, divide by 1000.",
              "g = gravity pull = 9.8 N/kg on Earth (always 9.8 unless the question says 10).",
              "Δh = vertical height changed in metres (m) — how far UP it went or how far DOWN it fell.",
            ],
            whyItWorks:
              "Lifting a heavier bag takes more energy (bigger m), lifting it higher takes more energy (bigger Δh), and stronger gravity pulls harder (bigger g) — so you just multiply all three!",
            tinyExample:
              "A 2 kg book is lifted 3 m onto a shelf:  2 × 9.8 × 3 = 58.8 J of height energy gained.",
            rearranged: "$\\Delta h = \\frac{\\Delta E_p}{m \\times g}$  (Height = GPE ÷ (mass × 9.8))",
          },
          {
            title: "2 · Moving Energy (KE)",
            latex: "$E_k = \\frac{1}{2} m v^2$",
            words: "In plain words:  Moving Energy = 0.5 × mass × speed × speed",
            variables: "Use this whenever something is MOVING at a speed.",
            symbolGuide: [
              "Eₖ = Kinetic Energy (moving energy), measured in joules (J).",
              "½ = 0.5 (half). Just type 0.5 on your calculator.",
              "m = mass in kilograms (kg).",
              "v = speed in metres per second (m/s).",
              "v² = speed × speed (ONLY multiply speed by itself — NEVER square the mass!).",
            ],
            whyItWorks:
              "A heavier truck has more moving energy (m), and going faster packs MUCH more punch — doubling speed means 2 × 2 = 4× the moving energy!",
            tinyExample:
              "A 4 kg trolley moves at 5 m/s:  first do 5 × 5 = 25, then 0.5 × 4 × 25 = 50 J.",
            rearranged: "$v = \\sqrt{\\frac{2 \\times E_k}{m}}$  (Press: Eₖ × 2 → ÷ mass → √)",
          },
          {
            title: "3 · Dropping With NO Air Resistance",
            latex: "$m g h = \\frac{1}{2} m v^2 \\;\\Rightarrow\\; v = \\sqrt{2 g h}$",
            words: "In plain words:  Height Energy lost = Moving Energy gained",
            variables: "Use this when something drops cleanly and the question says 'ignore air resistance'.",
            symbolGuide: [
              "mgh (left side) = all the height energy the object started with at the top.",
              "½mv² (right side) = all the moving energy it has right before hitting the floor.",
              "Because m (mass) is on BOTH sides, it cancels out! You don't even need the mass to find landing speed.",
              "√ (square root button) undoes v² to give you plain speed v.",
            ],
            whyItWorks:
              "Energy cannot disappear: if no air slows the object down, 100% of its height energy turns into moving energy — so heavy and light balls land at the exact same speed!",
            tinyExample:
              "Drop ANY ball from 5 m (no air drag):  2 × 9.8 × 5 = 98  →  √98 = 9.9 m/s.",
            rearranged: "Halfway down: $E_k = \\frac{1}{2} E_{p,\\text{start}}$  (half height energy, half moving energy)",
          },
          {
            title: "4 · Real Drop / Skier (WITH Friction or Air Drag)",
            latex: "$E_{\\text{thermal}} = \\Delta E_p - E_k$",
            words: "In plain words:  Heat Wasted = Height Energy lost − Moving Energy at bottom",
            variables: "Use this whenever friction or air resistance slows the object down.",
            symbolGuide: [
              "ΔEₚ = total height energy lost from top to bottom (calculate m × 9.8 × h first).",
              "Eₖ = actual moving energy at the bottom (calculate 0.5 × m × v² second).",
              "E_thermal = energy turned into heat by friction or air resistance (measured in J).",
            ],
            whyItWorks:
              "Imagine starting with 100 J of height energy at the top of a hill, and only having 60 J of moving energy at the bottom — the missing 40 J didn't vanish, friction turned it into heat!",
            tinyExample:
              "Stone loses 46 J of height energy, air drag steals 21 J as heat  →  KE left = 46 − 21 = 25 J.",
            rearranged: "$E_k = \\Delta E_p - E_{\\text{thermal}}$  (Moving energy = Height energy lost − Heat wasted)",
          },
        ],
        subheadings: {
          0: "1. What is Gravitational Potential Energy (GPE)?",
          1: "2. The Diving Board Trap: Partial Drops (Δh = height FALLEN)",
          2: "3. Speed–Time Graph Trick (Find height first, then GPE)",
          3: "4. What is Kinetic Energy (KE) — and why speed² is huge!",
          4: "5. How to find speed v from KE (3 easy calculator buttons)",
          5: "6. Dropping with NO air resistance (why mass cancels!) & bouncing",
          6: "7. Dropping or skiing WITH friction / air resistance",
        },
        explain: [
          "Whenever you lift an object higher, you store energy in its **gravitational potential store (GPE)**. It depends on three things: mass `m` (in **kg**), gravity `g` (`9.8 N/kg` on Earth, only `1.6 N/kg` on the Moon), and **vertical height change** `Δh` (in **m**). Only vertical height counts — lifting a `40 N` box `1 m` onto a table adds `40 × 1 = 40 J`; lifting it `2.5 m` onto a cabinet adds `40 × 2.5 = 100 J`; sliding it sideways adds `0 J`!",
          "Watch out for the #1 GPE exam trap: **Δh means how far the object FELL, NOT how high it still is above the ground!** Imagine a `60 kg` diver jumping off a `10 m` board. When she is `4.0 m` above the water, how far has she dropped? **Δh = 10 − 4.0 = 6.0 m**! So her GPE lost (= KE gained) is `60 × 9.8 × 6.0 = 3528 J` (NOT `× 4.0`)!",
          "Sometimes a question does NOT tell you the drop height — instead, it shows a **speed–time graph** (a triangle) of a falling ball. Easy fix: **the height fallen = the Area of that triangle** (`½ × base × height`)! For example, if a ball falls for `0.60 s` and reaches `5.9 m/s`, the drop height is `½ × 0.60 × 5.9 = 1.77 ≈ 1.8 m`. Now just plug `1.8 m` into `m × g × h`!",
          "Anything moving has **Kinetic Energy** (`Eₖ = ½mv²`). Here is the golden rule: **ONLY speed v is squared — NEVER square mass m!** On your calculator, always press **v² FIRST**, then multiply by `m`, then multiply by `0.5`. Because speed is squared, **doubling speed makes KE 4× bigger** (`2² = 4`) and **tripling speed makes KE 9× bigger** (`3² = 9`) — look at the `2000 kg` van curve below: `10 m/s → 100 kJ`, `20 m/s → 400 kJ`, `30 m/s → 900 kJ`!",
          "What if the question gives you `Eₖ` and mass `m`, and asks for **speed v**? Don't panic — just press **3 buttons in order**: **(1) Times Eₖ by 2** (this gets rid of the `½`), **(2) Divide by mass m**, **(3) Press Square Root √**! Example: a `4 kg` trolley has `50 J` of KE → `50 × 2 = 100` → `100 ÷ 4 = 25` → `√25 = 5 m/s`! Plug `0.5 × 4 × 5² = 50 J` back in to check — instant 100%!",
          "When something drops from rest with **NO air resistance**, every joule of GPE turns into KE: `mgh = ½mv²`. Because mass `m` is on both sides, **mass cancels out**, leaving `v = √(2gh)`! That means a heavy `2m` ball and a light `m` ball dropped together hit the floor at the **EXACT SAME SPEED** — the heavy ball just has **2× the kinetic energy**. Two quick free-mark facts: **halfway down**, `KE = ½ × starting GPE`; and after a ball **bounces upward**, its **velocity** changes in TWO ways — smaller speed **AND opposite direction (upwards)**!",
          "In real life (like a skier or a falling stone), **friction and air resistance** turn some energy into **thermal energy (heat)**. So the object ends up with LESS kinetic energy than the GPE it lost: **Heat wasted = GPE lost − KE gained**. Example: a `65 kg` skier drops `40 m` (`GPE lost = 65 × 9.8 × 40 = 25 480 J`) and reaches `22 m/s` (`KE = 0.5 × 65 × 22² = 15 730 J`) → **Heat wasted = 25 480 − 15 730 = 9750 J**!",
        ],
        comparisonTable: {
          title: "Section 6.4 Master Energy Calculations Cheat-Table",
          headers: ["Question Type", "Formula", "Step-by-Step Trick", "#1 Trap to Avoid"],
          rows: [
            ["Find GPE gained or lost", "ΔEₚ = m g Δh", "Convert g → kg (÷1000), use g = 9.8 N/kg", "Using slant length instead of vertical Δh"],
            ["Partial drop (e.g. diver)", "Δh = h_start − h_now", "Subtract height left from start height first!", "Plugging in height above water (4 m) instead of drop (6 m)"],
            ["Find KE from speed", "Eₖ = ½ m v²", "Square v FIRST, then × 0.5 × m", "Forgetting to square v (or squaring m too!)"],
            ["Find speed v from KE", "v = √(2Eₖ ÷ m)", "Multiply Eₖ by 2, divide by m, then √", "Forgetting × 2 or forgetting √ at the end"],
            ["Drop from rest (no drag)", "v = √(2 g h)", "Mass m cancels; halfway KE = ½ initial GPE", "Thinking a 2m ball lands faster than mass m"],
            ["Drop / ski WITH friction", "Thermal = ΔEₚ − Eₖ", "Find mgh, find ½mv², then subtract", "Setting mgh = ½mv² when drag/friction exists"],
          ],
        },
        keyWords: [
          { term: "Kinetic energy (Eₖ)", meaning: "Energy in an object's motion store: Eₖ = ½mv² (J). Depends on mass and speed squared." },
          { term: "Gravitational potential energy (ΔEₚ)", meaning: "Energy gained or lost when vertical height changes in a gravitational field: ΔEₚ = mgΔh (J)." },
          { term: "Gravitational field strength (g)", meaning: "Gravitational force per unit mass: 9.8 N/kg near Earth's surface (1.6 N/kg on the Moon)." },
        ],
        equationBox: {
          words: "Kinetic energy = ½ × mass × speed²     |     Change in GPE = mass × g × change in vertical height",
          symbols: "Eₖ = ½mv²     |     ΔEₚ = mgΔh",
          units: "E in J  ·  m in kg  ·  v in m/s  ·  g = 9.8 N/kg  ·  Δh in m",
          rearrangements: [
            "v = √(2Eₖ ÷ m)   |   Ideal drop: v = √(2gh)",
            "Thermal loss with drag = ΔEₚ lost − Eₖ gained",
            "Drop height from speed–time triangle = ½ × t × v",
          ],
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
            q: "4. A 60 kg diver steps off a 10 m board (g = 9.8 N/kg). How much KE has she gained when she is 4.0 m above the water?",
            a: "Height dropped Δh = 10 − 4.0 = 6.0 m! KE gained = GPE lost = 60 × 9.8 × 6.0 = 3528 J ≈ 3530 J.",
          },
          {
            q: "5. A dropped ball has 9.5 J of GPE at the top. Ignoring air resistance, what is its KE halfway down?",
            a: "Exactly half of the GPE has transferred to KE: ½ × 9.5 = 4.75 ≈ 4.8 J.",
          },
        ],
        examTip:
          "Classic trap: When calculating speed from Eₖ = ½mv², students forget TWO things — multiplying by 2 (undoing the ½) AND taking the square root √ at the end! Always plug your final v back into ½mv² to double-check.",
      },
    },
    worksheetPrep: [
      {
        tag: "MCQs 1, 2, 3, 4, 6",
        pattern: "Identify which energy store increases (tyre, mattress, bouncing ball, stream)",
        steps: [
          "Temperature rises (bicycle tyre) → internal (thermal) store.",
          "Springs squashed (bed mattress) or ball squashed on floor → elastic (strain) store.",
          "Stream downhill → GPE ↓ into KE + internal (friction). Cross out light/sound/heating from any 'stores only' MCQ!",
        ],
        miniWorked: "Tennis ball drop: position 1 (top) = GPE → falling = KE → squashed on floor = Elastic (strain).",
        watchOut: "Picking an option that includes 'light' or 'sound' as an energy store — they are TRANSFER PATHWAYS, not stores!",
        warmUp: {
          q: "Which of these is NOT an energy store: electrostatic, nuclear, light, elastic?",
          a: "Light — light is a transfer pathway (radiation/waves), NOT an energy store.",
        },
      },
      {
        tag: "MCQs 7, 8 · Structured Q1, Q2",
        pattern: "Sankey diagrams, efficiency % & finding WASTED energy",
        steps: [
          "Find useful output = Total input − sum of all wasted branches.",
          "Efficiency (%) = (Useful ÷ Total) × 100%.",
          "When given efficiency % (e.g. 75%) and asked for WASTED energy, use wasted % = 100% − 75% = 25%!",
        ],
        miniWorked: "Motor 75% efficient, 1200 J input → wasted = 25% of 1200 = 300 J.   Power station: 3400 − (2200 + 40 + 25) = 1135 MW → 33%.",
        watchOut: "Calculating the 75% useful output (900 J) and writing that as the answer when the question asked for WASTED energy!",
        warmUp: {
          q: "A petrol car transfers 70% to thermal waste and 30% to KE; an electric car transfers 70% to KE. Which is more efficient and why?",
          a: "The electric car — a higher percentage (70% vs 30%) of input energy transfers usefully to the kinetic store.",
        },
      },
      {
        tag: "MCQs 9, 10, 12",
        pattern: "Eₖ = ½mv², doubling speed (×4), and heavy (2m) vs light (m) ball drops",
        steps: [
          "Always square speed v FIRST, then multiply by 0.5 × m.",
          "Doubling speed quadruples KE (2² = 4×); tripling speed makes KE 9× bigger!",
          "Falling from rest with no drag: m cancels in mgh = ½mv², so mass m and mass 2m hit at the SAME speed, while 2m has 2× KE.",
        ],
        miniWorked: "4.0 kg trolley at 5.0 m/s → Eₖ = 0.5 × 4.0 × 25 = 50 J.",
        watchOut: "Forgetting to square v (getting 0.5 × 4 × 5 = 10 J), or thinking the heavier ball falls faster in a vacuum!",
        warmUp: {
          q: "A ball of mass 2m and a ball of mass m drop from the same roof (no air resistance). Compare their landing speeds and kinetic energies.",
          a: "Same landing speed v = √(2gh), but the 2m ball has twice the kinetic energy.",
        },
      },
      {
        tag: "MCQ 11 · Structured Q3, Q4",
        pattern: "Partial height drop, speed–time triangle area → GPE, & halfway-down KE",
        steps: [
          "Partial drop: subtract current height from starting height (Δh = h_start − h_now).",
          "Given a speed–time triangle? Distance fallen = Area = ½ × base × height → plug into Eₚ = mgh!",
          "Halfway down (no drag): KE = ½ × initial GPE. Finding v from KE: v = √(2Eₖ ÷ m). After bounce, velocity ALSO reverses direction!",
        ],
        miniWorked: "Speed–time triangle: base 0.60 s, peak 5.9 m/s → h = ½ × 0.60 × 5.9 = 1.77 ≈ 1.8 m → Eₚ = 0.54 × 9.8 × 1.8 = 9.5 J → halfway KE = 4.8 J!",
        watchOut: "Using the diver's height above water (4.0 m) instead of how far she FELL (10 − 4 = 6.0 m), or forgetting √ when solving for v!",
        warmUp: {
          q: "After a dropped rubber ball bounces upward, it moves slower. What is the OTHER way its velocity differs from just before impact?",
          a: "Its direction is reversed (moving upwards instead of downwards) — velocity is a vector!",
        },
      },
      {
        tag: "MCQ 5 · Structured Q5",
        pattern: "Skier / stone falling WITH friction or air resistance",
        steps: [
          "Calculate total GPE lost: ΔEₚ = m × g × Δh.",
          "Calculate actual KE gained: Eₖ = ½ × m × v².",
          "Subtract to find thermal energy dissipated by friction/drag: Thermal = ΔEₚ − Eₖ!",
        ],
        miniWorked: "65 kg skier drops 40 m (ΔEₚ = 25 480 J), hits 22 m/s (Eₖ = 15 730 J) → thermal friction loss = 25 480 − 15 730 = 9750 J!",
        watchOut: "Setting mgh = ½mv² when friction is present — with friction/air drag, ALWAYS subtract!",
        warmUp: {
          q: "A falling stone loses 46 J of GPE and does 21 J of work against air resistance. How much KE does it gain?",
          a: "KE gained = 46 − 21 = 25 J.",
        },
      },
    ],
    summaryRows: [
      { text: "7 energy stores: kinetic, gravitational potential, chemical, elastic (strain), nuclear, electrostatic, internal (thermal)." },
      { text: "4 transfer pathways: mechanical work, electrical work, heating, and waves (light/sound) — waves are NOT stores!" },
      { text: "Conservation of energy: energy cannot be created or destroyed, only transferred between stores." },
      { text: "Wasted energy dissipates into the internal (thermal) store of the surroundings; wasted % = 100% − efficiency %." },
      { text: "Sankey diagrams show energy/power by arrow WIDTH; outputs must add up to total input.", extended: true },
      { text: "Efficiency (%) = (useful energy or power output ÷ total input) × 100% (always ≤ 100%).", extended: true },
      { text: "ΔEₚ = mgΔh (use height DROPPED Δh, or speed–time triangle area ½tv) and Eₖ = ½mv² (ONLY v is squared!).", extended: true },
      { text: "Ideal fall: mgh = ½mv² → v = √(2gh) (same for any mass; halfway KE = ½Eₚ); with drag, thermal loss = ΔEₚ − Eₖ.", extended: true },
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
      "Classify every energy resource as renewable or non-renewable and name the energy store inside each",
      "Give clear advantages and disadvantages in terms of renewability, reliability, scale, cost, and environmental impact",
      "Understand that the Sun is the original source of most energy resources — EXCEPT geothermal, nuclear, and tidal",
    ],
    extendedObjectives: [
      "Explain that energy is released in the Sun by nuclear FUSION (joining light hydrogen nuclei), whereas nuclear power stations on Earth currently use nuclear FISSION (splitting heavy uranium nuclei)",
      "Explain why controlled nuclear fusion is still under research and not yet used commercially on Earth's grid",
    ],
    gettingStarted: {
      hookTitle: "Almost EVERY energy resource on Earth is secretly stored sunlight — except 3 easy exceptions!",
      story:
        "How does coal come from the Sun? Ancient trees absorbed sunlight millions of years ago! How does wind come from the Sun? Sunlight heats the Earth unevenly, making air move! How does hydroelectric dam water get up into the mountains? Sunlight evaporates ocean water to make rain! Only THREE resources don't need sunlight at all: **GeT Nuclear** — **Ge**othermal (hot Earth interior), **T**idal (Moon's gravity), and **Nuclear** (uranium atoms).",
      takeaway:
        "Use the Master Resources Table in Section 7.1 below to lock in all 6 properties of every single resource — you'll breeze through every Chapter 7 MCQ in seconds!",
    },
    sections: {
      "7.1": {
        section: "7.1",
        easyHook:
          "Almost all power stations end the exact same way — spinning a TURBINE connected to a GENERATOR. Only solar cells (photovoltaics) make electricity directly from light with ZERO moving parts!",
        subheadings: {
          0: "Using energy resources to generate electricity (Steam-boiler stations)",
          1: "Direct moving-fluid turbines (Hydro, Wind, Waves, Tidal & Pumped Storage)",
          2: "Direct solar (Photovoltaic cells & why backup storage is essential)",
        },
        explain: [
          "**Group 1 · Steam-boiler power stations** (Fuel/Heat → Boiler/Reactor makes steam → Steam spins **Turbine** → **Generator** → Electricity): **Coal, Oil, Natural Gas** (**chemical store**, burn → emit **CO₂** causing global warming, non-renewable, reliable on demand), **Biofuels** (**chemical store**, renewable if replanted), **Nuclear** (**nuclear store** — NOT chemical! Splits uranium by **fission**, non-renewable, zero CO₂, reliable, radioactive waste), **Geothermal** (**2-mark exam answer:** pump cold water down into **hot underground rocks → turns into steam `[1]` → steam rises to spin a turbine driving a generator `[1]`**; renewable, reliable, limited to volcanic regions).",
          "**Group 2 · Direct moving-fluid turbines** (No boiler needed! Fluid spins **Turbine** → **Generator**): **Hydroelectric** (**gravitational potential store** of raised dam water → KE → electrical; renewable, zero CO₂, fast on-demand startup; **pumped-storage hydro** pumps water uphill off-peak storing `ΔEₚ = mgh` and releases it through turbines at peak demand, with `Efficiency = (E_elec ÷ mgh) × 100%`!), **Wind** (renewable, zero CO₂, intermittent), **Waves** (wind-driven, renewable, intermittent), **Tidal** (Moon's gravity; **advantages:** renewable, zero CO₂, no fuel, **highly predictable**; **disadvantages:** drops at slack tide/intermittent, coastal estuaries only, disrupts marine habitats/shipping).",
          "**Group 3 · Direct Solar (No turbine or generator!):** **Solar photovoltaic cells** convert **light radiation directly into electrical energy** (renewable, zero CO₂). **2-mark backup answer:** solar output is **intermittent** (falls on cloudy days and drops to **zero at night** `[1]`), so **backup power stations or battery storage** are needed to supply continuous electricity whenever demand exceeds output `[1]`! Don't confuse them with **solar water heaters**, which use dull black surfaces to absorb infrared radiation and warm water.",
        ],
        comparisonTable: {
          title: "Master Energy Resources Cheat-Table (Answers Every Ch. 7 MCQ in 3 Seconds!)",
          headers: ["Resource", "Store inside", "Renewable?", "How it generates", "Direct CO₂?", "From Sun?"],
          rows: [
            ["Coal / Oil / Gas", "Chemical", "No (finite)", "Boiler → Steam → Turbine → Gen", "Yes (high)", "Yes (ancient)"],
            ["Biofuels (wood/crops)", "Chemical", "Yes (replant)", "Boiler → Steam → Turbine → Gen", "Carbon-neutral*", "Yes"],
            ["Nuclear (uranium)", "Nuclear", "No (finite)", "Fission → Steam → Turbine → Gen", "No (rad. waste)", "NO (GeT)"],
            ["Geothermal", "Internal (rocks)", "Yes", "Hot rocks → Steam → Turbine → Gen", "No", "NO (GeT)"],
            ["Hydroelectric", "GPE (dam water)", "Yes", "Water → Direct Turbine → Gen", "No", "Yes (rain)"],
            ["Wind & Waves", "Kinetic", "Yes", "Air/Water → Direct Turbine → Gen", "No", "Yes (heating)"],
            ["Tidal", "GPE / Kinetic", "Yes", "Tide → Direct Turbine → Gen", "No", "NO (Moon)"],
            ["Solar cell (PV)", "Light pathway", "Yes", "Direct light → electricity (NO turbine!)", "No", "Yes"],
          ],
        },
        keyWords: [
          { term: "Renewable resource", meaning: "An energy resource that is replenished naturally at least as fast as it is used (will not run out)." },
          { term: "Non-renewable resource", meaning: "A finite resource (coal, oil, gas, uranium) used far faster than nature replaces it." },
          { term: "Reliable vs Intermittent", meaning: "Reliable = delivers electricity whenever demanded (gas, nuclear, hydro, geothermal). Intermittent = depends on weather/time/tide (wind, solar, tides)." },
          { term: "Solar cell (photocell)", meaning: "Device that converts sunlight directly into electricity without a turbine or generator." },
        ],
        workedExample: {
          number: "7.1",
          title: "Evaluating wind or tidal vs coal/gas (4-mark Paper 4 structure)",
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
            a: "Solar cells (photovoltaic panels) — they convert light radiation directly into electrical energy.",
          },
          {
            q: "2. Describe in 2 steps how electricity is obtained from geothermal resources. [2 marks]",
            a: "(1) Cold water is pumped down into hot underground rocks where it is heated into steam [1]. (2) The steam rises to spin a turbine connected to an electrical generator [1].",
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
          0: "Tracing energy back to the Sun (5 Renewable vs 2 Non-Renewable)",
          2: "Nuclear fusion (Sun) vs Nuclear fission (Earth's power stations)",
        },
        explain: [
          "**Resources traced back to the Sun:** **Solar cells & solar water heaters** (direct radiation), **Wind & ocean waves** (uneven solar heating creates wind, wind pushes waves), **Hydroelectric** (Sun evaporates water → rain fills high reservoirs), **Biofuels** (plants grow by photosynthesis), and **Fossil fuels — coal, oil, gas** (dead plants & animals stored ancient sunlight millions of years ago). Quick count for MCQs: out of the 7 standard resource groups, **ONLY 2 are non-renewable** (fossil fuels + nuclear); the other **5 are renewable** (biofuels, tides, geothermal, hydroelectric, solar/wind/waves)!",
          "**The 3 Non-Solar Exceptions (GeT Nuclear):** **(1) Geothermal** (radioactive decay & heat inside Earth's crust), **(2) Tidal** (gravitational pull mainly of the Moon), and **(3) Nuclear fuel** (uranium mined from Earth).",
          "**Nuclear Fusion vs Nuclear Fission:** Inside the Sun, extreme temperature and pressure force light hydrogen nuclei to **join together (FUSION)**, releasing huge energy. On Earth, **current commercial nuclear power stations split heavy uranium nuclei (FISSION)**; **controlled nuclear fusion is still under research and is NOT yet used commercially** to generate grid electricity because maintaining ultra-high temperatures safely is difficult.",
        ],
        keyWords: [
          { term: "Nuclear fusion", meaning: "Joining light atomic nuclei (e.g. hydrogen in the Sun) to form heavier nuclei, releasing huge energy. NOT yet used commercially on Earth." },
          { term: "Nuclear fission", meaning: "Splitting heavy atomic nuclei (e.g. uranium in nuclear power stations) to release thermal energy." },
        ],
        quickQuestions: [
          {
            q: "3. Name the three energy resources that do NOT originate from radiation from the Sun.",
            a: "Geothermal, Tidal, and Nuclear ('GeT Nuclear').",
          },
          {
            q: "4. Which energy source is NOT currently used commercially to generate electricity: geothermal, nuclear fission, nuclear fusion, or tidal?",
            a: "Nuclear fusion — it powers the Sun, but controlled fusion reactors on Earth are still under research.",
          },
        ],
        examTip:
          "Watch out for TWO classic MCQ traps: (1) Tides are NOT driven by wind (waves are; tides are driven by the Moon's gravity). (2) Nuclear fusion powers the SUN, NOT current power stations on Earth!",
      },
    },
    worksheetPrep: [
      {
        tag: "MCQs 1, 3, 12 · Structured Q2",
        pattern: "Classify Renewable vs Non-renewable & name the energy store inside each resource",
        steps: [
          "Non-renewable = ONLY Fossil fuels (coal, oil, natural gas) + Nuclear (uranium). Everything else (biofuels, hydro, wind, waves, tides, geothermal, solar) = Renewable!",
          "Chemical store = coal, oil, gas, biofuels. Nuclear store = uranium (NOT chemical!).",
          "Gravitational potential store = water stored behind a hydroelectric dam.",
        ],
        miniWorked: "List of 7 resources (biofuels, fossil fuels, tides, geothermal, hydro, nuclear, solar) → 5 renewable, 2 non-renewable!",
        watchOut: "Putting 'uranium / nuclear' under chemical store or renewable — nuclear fuel is a finite NUCLEAR store!",
        warmUp: {
          q: "State the energy store in (a) natural gas, (b) uranium fuel, and (c) water behind a hydroelectric dam.",
          a: "(a) Chemical store;  (b) Nuclear store;  (c) Gravitational potential store.",
        },
      },
      {
        tag: "MCQs 2, 7, 9",
        pattern: "Power station order: Boiler + Steam vs Direct Turbine vs No Turbine",
        steps: [
          "Thermal stations (coal, oil, gas, biofuel, nuclear, geothermal): Heat in boiler/reactor → Steam → Turbine → Generator → Electricity.",
          "Direct fluid turbines (NO boiler): Hydroelectric, Wind, Waves, Tides spin turbines directly.",
          "ZERO turbine & ZERO generator: Solar photovoltaic cells turn light straight into electricity!",
        ],
        miniWorked: "Nuclear fission transfer order: Reactor heats water to steam → steam turns turbine → turbine turns generator!",
        watchOut: "Thinking nuclear power doesn't use steam turbines (it DOES!) or thinking solar cells use a generator (they DO NOT!).",
        warmUp: {
          q: "Which resource needs a boiler to make steam: coal, wind, hydroelectric, or tidal?",
          a: "Coal — wind, hydro, and tides turn turbines directly with moving air or water.",
        },
      },
      {
        tag: "MCQs 4, 5, 6 · Structured Q1, Q4",
        pattern: "Advantages & disadvantages of Tidal, Wind, Hydro, Solar & Gas",
        steps: [
          "Always name specific gases ('emits no CO₂ / greenhouse gases during operation', never vague 'no pollution').",
          "Tidal pros: renewable, zero CO₂, predictable. Tidal cons: drops at slack tide (intermittent), coastal estuaries only, harms marine habitats.",
          "Solar backup [2m]: output drops on cloudy days & is zero at night [1], so batteries or backup stations meet continuous demand [1].",
        ],
        miniWorked: "Natural gas burns fossil fuel → emits CO₂ (highest atmospheric pollution compared to hydro, wind, or nuclear).",
        watchOut: "Confusing 'renewable' with 'reliable' — wind & solar are renewable yet INTERMITTENT!",
        warmUp: {
          q: "Why do countries using lots of rooftop solar panels still need battery storage or backup power stations? [2 marks]",
          a: "Solar output is intermittent (low on cloudy days and zero at night) [1], so batteries/backup are needed to supply continuous electricity on demand [1].",
        },
      },
      {
        tag: "Structured Q3 (Geothermal + Pumped-Storage)",
        pattern: "2-mark Geothermal method & Pumped-storage Hydro efficiency calculation",
        steps: [
          "Geothermal [2m]: pump cold water down to hot underground rocks → becomes steam [1] → steam spins turbine driving generator [1].",
          "Pumped-storage hydro: find GPE stored when water is pumped up (ΔEₚ = mgh).",
          "Then compute Efficiency = (Electrical energy generated ÷ ΔEₚ stored) × 100%!",
        ],
        miniWorked: "4.0 × 10⁵ kg pumped up 180 m → ΔEₚ = 4.0×10⁵ × 9.8 × 180 = 7.06 × 10⁸ J. Generates 5.3 × 10⁸ J → Eff = (5.3 ÷ 7.06) × 100% = 75%.",
        watchOut: "Forgetting to keep scientific notation powers (× 10⁸) matched when dividing for efficiency!",
        warmUp: {
          q: "A pumped-storage dam stores 8.0 × 10⁸ J of GPE and generates 6.0 × 10⁸ J of electricity when released. What is its efficiency?",
          a: "Efficiency = (6.0 × 10⁸ ÷ 8.0 × 10⁸) × 100% = 75%.",
        },
      },
      {
        tag: "MCQs 8, 10, 11 · Structured Q2b",
        pattern: "Origin in Sun (GeT Nuclear) & Nuclear Fusion vs Fission",
        steps: [
          "3 Non-Solar exceptions = GeT Nuclear (Geothermal, Tidal, Nuclear). Every other resource (even coal & waves!) comes from nuclear FUSION in the Sun.",
          "Fusion = joining light hydrogen nuclei (powers the Sun; NOT yet used commercially on Earth).",
          "Fission = splitting heavy uranium nuclei (used in all current nuclear power stations on Earth).",
        ],
        miniWorked: "Pair derived from solar fusion: Fossil fuels (ancient plants) + Waves (wind driven by solar heating)!",
        watchOut: "Forgetting that FOSSIL FUELS do come from the Sun (ancient photosynthesis!), whereas TIDAL does NOT (Moon's gravity)!",
        warmUp: {
          q: "Which pair does NOT come from the Sun: (A) coal & wind, (B) hydro & biofuel, (C) geothermal & tidal?",
          a: "(C) Geothermal (hot rocks inside Earth) & Tidal (Moon's gravity).",
        },
      },
    ],
    summaryRows: [
      { text: "Non-renewable (finite): fossil fuels (coal, oil, natural gas — chemical store) and nuclear fuel (uranium — nuclear store)." },
      { text: "Renewable (5 groups): biofuels, hydroelectric (GPE store), wind/waves, tidal, geothermal, and solar." },
      { text: "Thermal power stations (coal, gas, biofuel, nuclear, geothermal): Heat → Boiler/Steam → Turbine → Generator." },
      { text: "Direct turbines (no boiler): wind, hydroelectric, waves, tides. No turbine/generator at all: solar cells (photovoltaics)." },
      { text: "3 Non-Solar resources (GeT Nuclear): Geothermal, Tidal (Moon's gravity), and Nuclear — all others trace back to sunlight." },
      { text: "Renewable ≠ Reliable! Wind and solar are intermittent (need backup/batteries); nuclear, gas, geothermal, and hydro deliver on demand." },
      { text: "The Sun releases energy by nuclear FUSION (joining light nuclei); Earth's current stations use nuclear FISSION (splitting heavy nuclei).", extended: true },
      { text: "Controlled nuclear fusion on Earth is still under research (not yet used commercially to generate grid electricity).", extended: true },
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
      "Define mechanical work done and understand that work done equals energy transferred (W = ΔE)",
      "Calculate work done using work done = force × distance moved in the direction of the force (W = Fd)",
      "Recognise when a force does ZERO work (no movement, or movement at 90° to the force)",
      "Define power as the work done per unit time (or energy transferred per unit time)",
      "Calculate power using P = W / t = ΔE / t (with all time conversions to seconds!) and know 1 W = 1 J/s",
    ],
    extendedObjectives: [
      "Apply the work–energy principle to braking cars and trains (F × d = ½mv²), lifted masses gaining GPE + KE, and sloping ramps",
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
          0: "Doing mechanical work (exact 2-mark definition!)",
          2: "Forces doing NO work (0 J exam traps)",
        },
        explain: [
          "**Exact 2-mark definition of work done:** *Work done = **force × distance moved** `[1]` **in the direction of the force** `[1]`*. Whenever a force does mechanical work on an object, that exact amount of energy is transferred (**`W = ΔE`**), measured in **joules (J)** (`1 J = 1 N m`).",
          "**Total work = total energy transferred:** If an object is lifted from rest so it gains gravitational potential energy **`P`** AND is still moving with kinetic energy **`Q`**, the total work done on it equals **`P + Q`**! Similarly, when you lift books up stairs against gravity, the **GPE gained equals the work done** simply because *work done lifting against gravity equals energy transferred to the gravitational potential store (`W = ΔE`)*.",
          "**Two situations where work done = 0 J:** **(1) Zero movement** (pushing hard against a brick wall or sitting still on a chair → `d = 0` → `W = 0 J`), and **(2) Force at 90° to motion** (carrying a `50 N` backpack horizontally for `20 m` across a flat corridor, OR gravity holding a satellite in circular orbit → distance moved in the direction of the force is `0 m` → **`W = 50 × 0 = 0 J`**!).",
        ],
        keyWords: [
          { term: "Work done (W)", meaning: "Force × distance moved in the direction of the force (= energy transferred, unit: joule, J)." },
          { term: "1 joule (J)", meaning: "The work done when a force of 1 newton moves an object through 1 metre in the direction of the force." },
        ],
        quickQuestions: [
          {
            q: "1. A student carries a 50 N backpack horizontally across a 20 m corridor at steady speed. How much work does the upward supporting force do?",
            a: "0 J! The upward force acts at 90° (perpendicular) to the horizontal motion, so distance moved in the direction of the force is 0 m.",
          },
          {
            q: "2. A crane lifts a crate from rest so it gains 400 J of GPE and 80 J of KE (no air drag). What is the total work done on the crate?",
            a: "W = total energy transferred = 400 + 80 = 480 J.",
          },
        ],
        examTip:
          "Compare Moment vs Work! Moment = Force × PERPENDICULAR distance from pivot (unit: N m). Work = Force × distance ALONG the force (unit: J — never write W for work's unit!).",
      },
      "8.2": {
        section: "8.2",
        easyHook:
          "Lifting straight up? Work against gravity = Weight × vertical height (mgh). Sliding down a slope? Gravity uses vertical height d, while friction uses slope length l!",
        subheadings: {
          0: "Horizontal pushes & lifting vertically (Weight vs Mass trap!)",
          2: "Braking work & inclined ramps / sliding slopes",
        },
        explain: [
          "**Horizontal push:** Multiply the pushing force (in N) by the horizontal distance moved (in m): `W = F × d`. If friction opposes the push, **net work = (pull − friction) × d = gain in kinetic energy**.",
          "**Lifting vertically & step-ups (Weight vs Mass!):** Useful work against gravity = **`Weight × vertical height`**. **Check the unit first:** if given **mass in kg** (e.g. `3.2 kg` books), calculate `Weight = m × 9.8 = 31.4 N` FIRST, then multiply by vertical height (`31.4 × 4.5 = 141 J`). If ALREADY given **weight in newtons** (e.g. `20 N` box, `170 N` block, `600 N` student), multiply directly by vertical height — do **NOT** multiply by `9.8` again! When a student steps up onto a box, their **chemical store** decreases while BOTH **gravitational potential** AND **internal (thermal)** stores increase!",
          "**Braking to a stop:** Brakes do work to remove the vehicle's kinetic energy: **`Braking force × braking distance = ½mv²`**. Calculate `Eₖ = ½mv²` first, then divide by braking distance `d` to find the resistive braking force `F = Eₖ ÷ d`!",
          "**Inclined ramps & sliding slopes (Height `h` vs Slope length `l`):** Whether pushing UP a ramp or sliding DOWN a slope of length `l` and vertical height `d`, **change in GPE** ALWAYS uses the **vertical height (`mgd`)**, while **work done against friction** ALWAYS uses the **slope length (`F_friction × l`)** because friction acts along the slope!",
        ],
        keyWords: [
          { term: "Work–energy principle", meaning: "Work done by forces equals the energy transferred (e.g. braking work F × d = ½mv²; lifting work = ΔEₚ)." },
        ],
        equationBox: {
          words: "work done = force × distance moved in the direction of the force = energy transferred",
          symbols: "W = F × d = ΔE",
          units: "W in J (joules)  ·  F in N (convert kN × 1000)  ·  d in m",
          rearrangements: [
            "F = W ÷ d   |   d = W ÷ F",
            "Vertical lift: W = Weight × h = mgh (do NOT × 9.8 if already in N!)",
            "Braking: F_brake = (½mv²) ÷ d   |   Slope friction: W_fric = F × slope length l",
          ],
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
            q: "3. A builder carries a 170 N block up a 2.6 m slanted ladder onto a platform 2.1 m high. What is the useful work done against gravity?",
            a: "Weight is already in N (170 N), and use VERTICAL height (2.1 m) only: W = 170 × 2.1 = 357 J ≈ 360 J.",
          },
        ],
        examTip:
          "Stairs / ladder MCQ trap: Multiply Weight (in N, NOT kg!) by VERTICAL height (never horizontal width or slanted ladder length) — and check that the answer unit is J, not W!",
      },
      "8.3": {
        section: "8.3",
        easyHook:
          "Power is simply SPEED of transferring energy: 1 watt = 1 joule every single second. A 2000 W kettle boils water twice as fast as a 1000 W kettle because it delivers 2000 J per second instead of 1000 J per second!",
        subheadings: {
          0: "Fast working, higher power on the SAME lift, & the meaning of power",
        },
        explain: [
          "**Power** is the **rate of doing work** (or **rate of transferring energy**): `P = W ÷ t = ΔE ÷ t`.",
          "**Same lift, higher power (Classic MCQ!):** If a scientist increases the input power to an electric motor lifting the **same load** through the **same vertical height (`2.0 m`)**, the **useful work done (`W = mgh`) STAYS EXACTLY THE SAME**, while the **time taken (`t = W ÷ P`) DECREASES**! And if four lifts all take the **exact same time**, the one needing the **greatest power** is simply the one doing the **greatest work** (heaviest object lifted to the highest shelf!).",
          "Don't mix up the symbol **W** (work done, measured in **J**) with the unit **W** (watts, unit of **power P**)! And remember: higher power does NOT automatically mean higher efficiency.",
        ],
        keyWords: [
          { term: "Power (P)", meaning: "Work done per unit time, or energy transferred per unit time: P = W / t = ΔE / t." },
          { term: "Watt (W)", meaning: "SI unit of power: 1 watt = 1 joule of energy transferred per second (1 W = 1 J/s)." },
        ],
        quickQuestions: [
          {
            q: "4. A motor lifts a 50 N load 2.0 m high. The motor's power is then increased for the exact same lift. What happens to (a) useful work done and (b) time taken?",
            a: "(a) Useful work stays the SAME (50 × 2.0 = 100 J).  (b) Time taken DECREASES (finishes faster).",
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
          0: "Calculating power, rearranging E = P × t & double unit conversions",
          2: "Steady-speed power (P = F × v)",
        },
        explain: [
          "**Standard 2-step recipe & rearranging `E = P × t`:** Step 1: Find work or energy in **joules (J)** (`W = Fd`, `mgh`, or `½mv²`). Step 2: Convert time to **seconds (s)** (`min × 60`, `hours × 3600`) and divide `P = W ÷ t`. When given power and time and asked for **energy transferred** (e.g. cyclist at `60 W` for `2.0 minutes`), convert `2.0 min = 120 s` and multiply **`E = P × t = 60 × 120 = 7200 J`**!",
          "**Double unit conversions (`kJ`, `MJ`, `kW`, `MW`, `hours`):** `1 kJ = 1000 J`, **`1 MJ = 1 000 000 J (10⁶ J)`**, `1 kW = 1000 W`, `1 MW = 1 000 000 W`. Example straight from Worksheet 8: charging an electric car with `180 MJ` in `8.0 hours` → `E = 180 × 10⁶ J`, `t = 8.0 × 3600 = 28 800 s` → `P = 180 000 000 ÷ 28 800 = 6250 W ≈ 6.3 kW`!",
          "**Steady-speed shortcut (`P = F × v`):** Since `P = (F × d) ÷ t` and `d ÷ t = v`, a car or winch moving at **constant speed `v`** has **driving force = resistive force `F`**, so useful power delivered is simply **`P = F × v`** (e.g. `640 N` drag at `25 m/s` → `P = 640 × 25 = 16 000 W = 16 kW`)!",
        ],
        keyWords: [
          { term: "Kilowatt (kW) & Megawatt (MW)", meaning: "1 kW = 1000 W (10³ W);  1 MW = 1 000 000 W (10⁶ W)." },
        ],
        equationBox: {
          words: "power = work done ÷ time taken  =  energy transferred ÷ time taken",
          symbols: "P = W ÷ t = ΔE ÷ t     |     Steady speed: P = F × v",
          units: "P in W (watts = J/s)  ·  W or ΔE in J  ·  t in s (NEVER minutes or hours!)",
          rearrangements: [
            "E = P × t   |   t = E ÷ P",
            "min → s (× 60)   |   hours → s (× 3600)   |   MJ → J (× 10⁶)",
            "F = P ÷ v   |   v = P ÷ F",
          ],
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
            q: "5. An EV charger transfers 180 MJ in 8.0 hours. Calculate its power in kW.",
            a: "E = 180 × 10⁶ J; t = 8.0 × 3600 = 28 800 s → P = 180 000 000 ÷ 28 800 = 6250 W = 6.25 ≈ 6.3 kW.",
          },
        ],
        examTip:
          "Measuring motor power experimentally (Paper 4/6): state the 3 measurements needed — (1) weight/mass of load, (2) vertical height lifted, (3) time taken!",
      },
    },
    worksheetPrep: [
      {
        tag: "MCQs 2, 4, 5 · Structured Q2, Q3",
        pattern: "Stairs / ladder / slope traps (Weight vs Mass & Height vs Slope length)",
        steps: [
          "Read units first! Already in N (20 N, 170 N, 600 N) → do NOT × 9.8! Given in kg (3.2 kg) → multiply by 9.8 FIRST.",
          "Work against gravity / GPE ALWAYS uses VERTICAL height (never ladder length or horizontal run!).",
          "Friction work sliding down a slope ALWAYS uses SLOPE LENGTH l (W_fric = F × l).",
        ],
        miniWorked: "170 N block up 2.6 m ladder to 2.1 m platform → W = 170 × 2.1 = 357 ≈ 360 J (NOT W!).",
        watchOut: "Multiplying weight by 9.8 a second time, picking ladder length 2.6 m instead of vertical 2.1 m, or choosing watts (W) instead of joules (J)!",
        warmUp: {
          q: "A box of mass m slides down a slope of length l and vertical drop d against friction F. Write the GPE lost and work done against friction.",
          a: "GPE lost = mgd (vertical drop d); work against friction = F × l (along slope length l).",
        },
      },
      {
        tag: "MCQs 3, 6 · Structured Q1b(i), Q2b(ii), Q3a(ii)",
        pattern: "Exact definitions, zero-work backpack, GPE + KE lifts & step-up stores",
        steps: [
          "Define work done [2m]: 'force × distance moved [1] in the direction of the force [1].'",
          "Lifted mass gaining GPE (P) AND KE (Q) → total work = P + Q! Carrying bag sideways (90°) → W = 0 J!",
          "Step-up exercise: chemical store ↓ while BOTH gravitational potential AND internal (thermal) stores ↑.",
        ],
        miniWorked: "Why does GPE gained equal 140 J work done on lifted books? Because work done lifting against gravity equals energy transferred to the GPE store (W = ΔE).",
        watchOut: "Forgetting the phrase 'in the direction of the force' (loses 1 of 2 marks on Define work done!).",
        warmUp: {
          q: "A student carries a 50 N backpack 20 m horizontally across a flat hallway. How much work does the upward lifting force do?",
          a: "0 J — the upward force is at 90° to the horizontal displacement.",
        },
      },
      {
        tag: "MCQs 7, 11",
        pattern: "Comparing power of two lifts (same height vs same time)",
        steps: [
          "Same load & same vertical height, HIGHER power → useful work W = mgh STAYS THE SAME, time taken DECREASES.",
          "Same time taken for all lifts → greatest power = greatest work (heaviest load lifted to the highest shelf!).",
        ],
        miniWorked: "Increasing motor power on the same 2.0 m lift keeps W unchanged and cuts lifting time t = W ÷ P.",
        watchOut: "Thinking higher motor power increases the useful work done lifting the same load the same height — work only depends on weight × height!",
        warmUp: {
          q: "Four weightlifters each take 3.0 s to place a ball on a shelf. Which lift needs the greatest power?",
          a: "The heaviest ball placed on the highest shelf (largest W = mgh in the same time).",
        },
      },
      {
        tag: "MCQs 8, 9, 10 · Structured Q4",
        pattern: "Power with minutes / hours / MJ / kW & rearranging E = P × t",
        steps: [
          "Convert ALL non-SI units BEFORE touching your calculator: min × 60, hours × 3600, kW × 1000, MJ × 10⁶!",
          "Finding power: P = W ÷ t (always write unit W!). Finding energy: rearrange E = P × t.",
          "Multi-step lift: W = mgh → P_out = W ÷ t → Efficiency = (P_out ÷ P_in in watts) × 100%.",
        ],
        miniWorked: "Pump 460 000 J in 7 min (420 s) → P = 1095 ≈ 1.1 kW.   Cyclist 60 W for 2 min (120 s) → E = 60 × 120 = 7200 J!",
        watchOut: "Dividing 460 000 ÷ 7 (minutes!) or dividing 7526 W by 12 kW without converting 12 kW → 12 000 W!",
        warmUp: {
          q: "A motor pushes a box with 860 N for 15 m in 18 s. Calculate its power (with unit).",
          a: "W = 860 × 15 = 12 900 J → P = 12 900 ÷ 18 = 716.7 ≈ 720 W.",
        },
      },
      {
        tag: "MCQ 12 · Structured Q1",
        pattern: "Braking train force (½mv² = F × d) & steady-speed engine power (P = F × v)",
        steps: [
          "Braking train: Step 1 compute Eₖ = ½mv². Step 2 equate braking work F × d = Eₖ → F = Eₖ ÷ d.",
          "Steady speed against resistive drag F: driving force = drag, so useful power P = F × v!",
        ],
        miniWorked: "Car at steady 25 m/s against 640 N drag → P = 640 × 25 = 16 000 W (16 kW).",
        watchOut: "Forgetting to square speed in ½mv², or dividing instead of multiplying in P = F × v!",
        warmUp: {
          q: "A 1500 kg car moving at 20 m/s brakes to rest in 50 m. Find the average braking force.",
          a: "Eₖ = 0.5 × 1500 × 20² = 300 000 J → F = 300 000 ÷ 50 = 6000 N.",
        },
      },
    ],
    summaryRows: [
      { text: "Work done = force × distance moved in the direction of the force = energy transferred: W = F × d = ΔE (unit: joule, J)." },
      { text: "Zero work: stationary pushes (d = 0) or forces at 90° to motion (carrying bag sideways, circular satellite orbit)." },
      { text: "Vertical lift = Weight × vertical height = mgh (never × 9.8 if already in N!); slope friction = F × slope length l." },
      { text: "Power = rate of doing work or transferring energy: P = W / t = ΔE / t (1 W = 1 J/s); rearrange E = P × t." },
      { text: "ALWAYS convert minutes (× 60), hours (× 3600), kJ/kW (× 1000), and MJ (× 10⁶) before calculating." },
      { text: "Higher power on the same lift keeps useful work W = mgh the SAME and reduces time taken t." },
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
