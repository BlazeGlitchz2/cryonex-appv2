import type { BioChapterGuide } from "./biology-coursebook-types";

export const MATH_CH3_GUIDES: Record<string, BioChapterGuide> = {
  "math-ch3-angles": {
    id: "math-ch3-angles",
    chapterNumber: 3,
    title: "Lines, angles, triangles, quadrilaterals & polygons",
    pages: "p. 70–97 (Ex 3.1–3.7)",
    syllabusCode: "4.1, 4.6",
    studyMinutes: 45,
    chapterAudioScript:
      "Chapter 3, Part 1: Lines, angles, triangles, quadrilaterals, and polygons. Geometry in Cambridge IGCSE Mathematics 0580 rewards two things equally: accurate angle calculation and exact geometric reasoning. First, master fundamental angle facts: angles on a straight line add up to 180 degrees, angles around a point add up to 360 degrees, and vertically opposite angles are equal. When a transversal line cuts two parallel lines, corresponding angles are equal, alternate angles are equal, and co-interior angles add up to 180 degrees. Never write Z-angle, F-angle, or C-angle in an exam; always write alternate, corresponding, or co-interior angles. Second, remember that angles in any triangle add up to 180 degrees, base angles of an isosceles triangle are equal, and the exterior angle of a triangle equals the sum of the two opposite interior angles. Third, know the defining side, angle, diagonal, and symmetry properties of all six quadrilaterals: square, rectangle, parallelogram, rhombus, trapezium, and kite, whose interior angles always sum to 360 degrees. Finally, for any convex polygon with n sides, the sum of interior angles is n minus 2 times 180 degrees, and the sum of exterior angles is always 360 degrees. For a regular polygon, each exterior angle is 360 divided by n, which is the fastest route to find the number of sides.",
    coreObjectives: [
      "Use exact geometrical terms for points, lines, parallel and perpendicular lines, and angle types (acute, right, obtuse, straight, reflex, revolution)",
      "Calculate unknown angles using angles on a straight line (180°), angles at a point (360°), vertically opposite angles, and parallel line relationships (corresponding, alternate, co-interior)",
      "Classify triangles and calculate missing angles using the triangle angle sum (180°), isosceles base-angle symmetry, and exterior angle theorem",
      "Identify properties of special quadrilaterals (square, rectangle, parallelogram, rhombus, trapezium, kite) and calculate unknown angles using the 360° sum",
      "Calculate interior and exterior angles of regular and irregular polygons using $(n - 2) \\times 180^\\circ$ and exterior sum $= 360^\\circ$",
    ],
    extendedObjectives: [
      "Construct multi-step geometric angle proofs giving formal Cambridge reasons at every step without informal letter-shape slang",
      "Solve algebraic angle problems in parallel lines, isosceles triangles, and irregular polygons by forming and solving linear equations",
      "Deduce the number of sides $n$ of a regular polygon rapidly from either an exterior angle or an interior angle, and solve tessellation or composite-polygon problems",
    ],
    gettingStarted: {
      hookTitle:
        "From Ancient Egyptian field surveyors to Hamburg's Elbphilharmonie — every angle problem is just a chain of 5 rock-solid rules!",
      story:
        "Architects, structural engineers, navigators, and game graphics programmers rely on parallel lines and polygon angle laws so bridges stay level and curved roofs close without gaps. In Cambridge 0580 Paper 2 and Paper 4, geometry questions rarely need messy arithmetic — students lose marks by **guessing instead of citing the exact geometric rule** or forgetting that **interior + exterior = 180°**.",
      takeaway:
        "Lock down the **4 big angle laws** in Sections 3.1–3.4: (1) **Parallel lines** (corresponding =, alternate =, co-interior = 180°), (2) **Triangles** (sum = 180°, exterior = sum of 2 opposite interiors), (3) **Quadrilaterals** (sum = 360° + exact diagonal properties), and (4) **Polygons** (exterior sum = 360° always; interior sum = $(n - 2) \\times 180^\\circ$).",
    },
    sections: [
      {
        section: "3.1",
        title: "Lines and angles (Ex 3.1–3.4)",
        audioScript:
          "Section 3.1: Lines and angles. Start with angle classifications: acute angles are less than 90 degrees, a right angle is exactly 90 degrees, obtuse angles lie strictly between 90 and 180 degrees, a straight angle is 180 degrees, a reflex angle is strictly between 180 and 360 degrees, and a full revolution is 360 degrees. Two angles adding to 90 degrees are complementary; two angles adding to 180 degrees are supplementary. Where two straight lines cross, vertically opposite angles are equal. Adjacent angles on a straight line sum to 180 degrees, and angles around a point sum to 360 degrees. Now add parallel lines, marked with matching arrowheads, cut by a straight line called a transversal. Three relationships appear on nearly every IGCSE paper. First, corresponding angles occupy matching positions and are equal. Second, alternate angles lie on opposite sides of the transversal between the parallel lines and are equal. Third, co-interior angles lie on the same side of the transversal between the parallel lines and add up to 180 degrees. Always check that arrowheads actually prove the lines are parallel before applying these rules, and write the full geometric word rather than Z, F, or C angles.",
        easyHook:
          "Parallel lines have matching **arrowheads** (`>`). Remember **F-Z-C in your head**, NEVER on the exam paper: **Corresponding** (equal), **Alternate** (equal), **Co-interior** (add to $180^\\circ$)!",
        analogy:
          "Picture two parallel train tracks crossed by a straight bridge (the transversal). Every matching corner on Track 1 and Track 2 has the exact same angle — you only ever get two angle sizes across all 8 corners, and they add to $180^\\circ$!",
        markSchemeTraps: [
          {
            wrong: "x = 65° because they are Z-angles (or F-angles / C-angles).",
            right: "x = 65° because alternate angles are equal (or corresponding angles are equal / co-interior angles sum to 180°).",
            why: "Cambridge 0580 mark schemes explicitly reject 'Z-angles', 'F-angles', and 'C-angles' — you receive 0 marks for the reason!",
          },
          {
            wrong: "Writing 'opposite angles are equal' where two straight lines cross.",
            right: "Write 'vertically opposite angles are equal' (include the word 'vertically'!).",
            why: "Examiners distinguish 'vertically opposite angles' (crossing straight lines) from 'opposite angles' of a quadrilateral or cyclic quadrilateral.",
          },
          {
            wrong: "Assuming two lines are parallel because they look parallel in a 'NOT TO SCALE' diagram.",
            right: "Only use parallel-line rules when matching arrowheads or the question text state the lines are parallel.",
            why: "Cambridge diagrams are deliberately drawn NOT TO SCALE — never measure with a protractor unless asked to construct or measure!",
          },
        ],
        stepChain: {
          title: "4-Step Exam Recipe for Any Parallel-Line Angle Question",
          steps: [
            {
              label: "1. Mark parallel arrows",
              detail: "Highlight the pair of parallel lines and trace the single straight transversal connecting known and unknown angles.",
            },
            {
              label: "2. Pick the right pair",
              detail: "Same corner position → Corresponding (=). Opposite sides between parallels → Alternate (=). Same side inside → Co-interior (sum 180°).",
            },
            {
              label: "3. Bridge with line/point rules",
              detail: "If no direct pair connects them, step via straight line (180°), vertically opposite (=), or angles at a point (360°).",
            },
            {
              label: "4. State exact geometric reason",
              detail: "Write the degree symbol (°) and the formal Cambridge phrase next to every step.",
            },
          ],
        },
        subheadings: {
          0: "Angle classifications & three-letter angle naming",
          1: "Straight lines, points & vertically opposite angles",
          2: "Parallel lines cut by a transversal (corresponding, alternate, co-interior)",
        },
        explain: [
          "Every angle is named either by a single lowercase letter inside it (`a`, `x`) or by **three capital letters** such as $\\angle ABC$ (or $A\\hat{B}C$), where the **middle letter $B$ is always the vertex**. Know all 6 angle categories cold: **acute** ($0^\\circ < \\theta < 90^\\circ$), **right** ($90^\\circ$, marked with a small square), **obtuse** ($90^\\circ < \\theta < 180^\\circ$), **straight** ($180^\\circ$), **reflex** ($180^\\circ < \\theta < 360^\\circ$), and **revolution** ($360^\\circ$). Two angles summing to $90^\\circ$ are **complementary**; two angles summing to $180^\\circ$ are **supplementary**.",
          "Before parallel lines, three universal straight-line laws unlock half of Paper 2: **(1) Angles on a straight line add up to $180^\\circ$**; **(2) Angles around a point add up to $360^\\circ$**; **(3) Vertically opposite angles are equal** whenever two straight lines intersect (forming an X). Remember: if three angles sit on a straight line, e.g. $2x + 3x + 55^\\circ = 180^\\circ$, form an equation and solve cleanly ($5x = 125^\\circ \\Rightarrow x = 25^\\circ$).",
          "Two lines are **parallel** ($AB \\parallel CD$) if they stay the same perpendicular distance apart and never meet, shown by matching arrowheads. When a straight line (a **transversal**) cuts two parallel lines, it creates 8 angles with just two supplementary sizes: **Corresponding angles** (matching positions) are **equal**; **Alternate angles** (opposite sides of the transversal, between the parallels) are **equal**; **Co-interior (allied) angles** (same side of the transversal, between the parallels) **add up to $180^\\circ$**. If a bent line sits between two parallels (a zigzag), draw a **third parallel helper line** through the bend to split the angle into two alternate angles!",
        ],
        comparisonTable: {
          title: "Complete 0580 Angle Rules & Exact Mark-Scheme Reasons",
          headers: ["Angle Relationship", "Formula / Fact", "Exact Exam Reason to Write"],
          rows: [
            ["Angles on a straight line", "$a + b = 180^\\circ$", "Angles on a straight line add up to 180°"],
            ["Angles at a point", "$a + b + c = 360^\\circ$", "Angles around a point add up to 360°"],
            ["Vertically opposite", "$a = b$", "Vertically opposite angles are equal"],
            ["Corresponding (parallel)", "$a = b$", "Corresponding angles are equal"],
            ["Alternate (parallel)", "$a = b$", "Alternate angles are equal"],
            ["Co-interior / allied (parallel)", "$a + b = 180^\\circ$", "Co-interior angles add up to 180°"],
          ],
        },
        workedExample: {
          number: "3.1",
          title: "Multi-Step Parallel Lines & Algebraic Angle Problem",
          problem:
            "Lines $AB$ and $CD$ are parallel. A transversal crosses them creating a pair of co-interior angles measuring $(2x + 15)^\\circ$ and $(3x - 35)^\\circ$. Calculate $x$ and the size of the obtuse angle, stating the geometric reason used [4].",
          steps: [
            {
              heading: "Step 1 — Identify relationship & state formal reason",
              body: "Both angles lie between the parallel lines on the same side of the transversal, so they are **co-interior angles**, which add up to $180^\\circ$.",
            },
            {
              heading: "Step 2 — Form and solve the linear equation",
              body: "$(2x + 15) + (3x - 35) = 180 \\Rightarrow 5x - 20 = 180 \\Rightarrow 5x = 200 \\Rightarrow x = 40$.",
            },
            {
              heading: "Step 3 — Substitute back to find both angles & verify sum = 180°",
              body: "Angle 1: $2(40) + 15 = 95^\\circ$ (obtuse). Angle 2: $3(40) - 35 = 85^\\circ$ (acute). Check: $95^\\circ + 85^\\circ = 180^\\circ$.",
            },
          ],
          answer: "Reason: Co-interior angles add up to 180° [B1]. 5x − 20 = 180 [M1] ⇒ x = 40 [A1]. Obtuse angle = 95° [A1].",
        },
        keyWords: [
          { term: "Transversal", meaning: "A straight line that intersects two or more other lines (often parallel lines)." },
          { term: "Corresponding angles", meaning: "Equal angles in matching positions where a transversal crosses parallel lines." },
          { term: "Alternate angles", meaning: "Equal angles on opposite sides of a transversal between parallel lines." },
          { term: "Co-interior angles", meaning: "Angles on the same side of a transversal between parallel lines; they sum to 180°." },
          { term: "Reflex angle", meaning: "An angle strictly greater than 180° and less than 360°." },
        ],
        quickQuestions: [
          {
            q: "1. What is the reflex angle corresponding to an acute angle of $52^\\circ$?",
            a: "$360^\\circ - 52^\\circ = \\mathbf{308^\\circ}$ (angles around a point sum to $360^\\circ$).",
          },
          {
            q: "2. Two parallel lines are cut by a transversal. One co-interior angle is $118^\\circ$. Find the other co-interior angle and give your reason.",
            a: "$180^\\circ - 118^\\circ = \\mathbf{62^\\circ}$ because **co-interior angles add up to $180^\\circ$**.",
          },
          {
            q: "3. Three angles on a straight line are $x$, $2x$, and $3x$. Find $x$.",
            a: "$x + 2x + 3x = 180^\\circ \\Rightarrow 6x = 180^\\circ \\Rightarrow \\mathbf{x = 30^\\circ}$.",
          },
        ],
        lessonSummary: {
          title: "Lesson 3.1 Summary · Lines & Angles in 30 Seconds",
          bullets: [
            "Straight line $= 180^\\circ$; full point $= 360^\\circ$; vertically opposite angles are **equal**.",
            "Parallel lines + transversal: **Corresponding** ($=$), **Alternate** ($=$), **Co-interior** (sum $= 180^\\circ$).",
            "Angles between $180^\\circ$ and $360^\\circ$ are **reflex**; $90^\\circ$ pairs are **complementary**; $180^\\circ$ pairs are **supplementary**.",
            "For bent lines between parallels, draw an extra **parallel line** through the vertex!",
          ],
          goldenRule:
            "NEVER write 'Z-angle', 'F-angle', or 'C-angle' — write 'alternate angles are equal', 'corresponding angles are equal', or 'co-interior angles sum to 180°'!",
        },
        examTip:
          "Whenever a diagram shows parallel lines with a V-shaped bend inside them, immediately sketch a dotted parallel line through the corner of the V — it turns a hard 4-mark question into two easy alternate-angle steps!",
      },
      {
        section: "3.2",
        title: "Triangles (Ex 3.5)",
        audioScript:
          "Section 3.2: Triangles. Triangles are classified in two ways: by side length and by angles. By sides, an equilateral triangle has three equal sides and three equal angles of 60 degrees; an isosceles triangle has two equal sides marked with matching hatch marks and two equal base angles opposite those equal sides; a scalene triangle has no equal sides and no equal angles. By angles, a triangle is acute-angled, right-angled with one 90 degree angle, or obtuse-angled. Two crucial theorems appear on nearly every exam. First, the interior angles of any triangle always add up to 180 degrees. Second, the exterior angle of a triangle — formed by extending one side straight outwards — equals the sum of the two interior opposite angles. In isosceles triangle questions, always check which two sides carry the equal-length hatch marks before deciding which two angles are equal, because examiners love tilting the triangle sideways so the base is not at the bottom.",
        easyHook:
          "Follow the **hatch marks** (`|`) on an isosceles triangle! The two equal angles ALWAYS sit **directly opposite** the two equal sides — even when the triangle is rotated upside-down!",
        analogy:
          "Imagine holding two equal chopsticks hinged at the top: no matter how you tilt the chopsticks on the table, the angles at their open tips stay identical!",
        markSchemeTraps: [
          {
            wrong: "Assuming the two bottom angles of an isosceles triangle are always the equal ones.",
            right: "Find the two equal sides marked with hatch lines, then point directly across from each side to find the two equal base angles.",
            why: "Examiners routinely rotate isosceles triangles sideways so the equal sides are on the top and left!",
          },
          {
            wrong: "Thinking the exterior angle of a triangle is the whole reflex angle around the outside.",
            right: "An exterior angle is formed by extending ONE side in a straight line — so interior + exterior = 180°, and exterior = sum of the two opposite interior angles.",
            why: "Extending a side creates a straight line (180°), never a 360° loop.",
          },
        ],
        reactionCards: [
          {
            title: "Triangle Angle Theorems (Must-Know)",
            words: "Interior sum = 180° · Exterior angle = sum of 2 opposite interior angles",
            latex: "$a + b + c = 180^\\circ \\qquad \\text{and} \\qquad e = a + b$",
            decoder: [
              "**Isosceles triangle:** two equal sides ⇒ two equal angles opposite them. If apex $= A$, each base angle $= \\frac{180^\\circ - A}{2}$.",
              "**Equilateral triangle:** all 3 sides equal ⇒ every interior angle $= 60^\\circ$ and every exterior angle $= 120^\\circ$.",
              "**Exterior angle shortcut:** $e = a + b$ saves a full step when $c$ is unknown!",
            ],
            whyItMatters:
              "Cambridge loves combining an isosceles triangle with a straight-line exterior angle or parallel lines in 3–4 mark Paper 2 questions.",
          },
        ],
        subheadings: {
          0: "Classifying triangles by sides & angles",
          1: "Interior sum = 180° and the Exterior Angle Theorem",
        },
        explain: [
          "Cambridge 0580 expects exact classification vocabulary. **By sides:** **equilateral** (3 equal sides, 3 equal $60^\\circ$ angles, 3 lines of symmetry, rotational symmetry order 3), **isosceles** (2 equal sides, 2 equal base angles opposite them, 1 line of symmetry), **scalene** (all sides and angles different, no symmetry). **By angles:** **acute-angled** (all 3 angles $< 90^\\circ$), **right-angled** (one $90^\\circ$ angle; the other two are complementary, summing to $90^\\circ$), **obtuse-angled** (one angle $> 90^\\circ$).",
          "The **sum of interior angles in any triangle is $180^\\circ$** ($a + b + c = 180^\\circ$). When you extend any side of a triangle past a vertex, the angle formed outside with the adjacent side is an **exterior angle** ($e$). Because $c + e = 180^\\circ$ (straight line) and $a + b + c = 180^\\circ$ (triangle), subtracting $c$ immediately proves the **Exterior Angle Theorem**: **$e = a + b$** — the exterior angle of a triangle equals the sum of the two opposite interior angles.",
        ],
        workedExample: {
          number: "3.2",
          title: "Rotated Isosceles Triangle + Exterior Angle",
          problem:
            "In triangle $PQR$, $PQ = PR$ and side $QR$ is extended to $S$. Given that $\\angle P = 44^\\circ$, find (a) $\\angle PQR$ and (b) the exterior angle $\\angle PRS$ [3].",
          steps: [
            {
              heading: "Step 1 — Locate equal base angles opposite PQ and PR",
              body: "Since $PQ = PR$, the angles opposite them are equal: $\\angle PQR = \\angle PRQ$.",
            },
            {
              heading: "Step 2 — Use triangle angle sum = 180°",
              body: "$\\angle PQR = \\frac{180^\\circ - 44^\\circ}{2} = \\frac{136^\\circ}{2} = 68^\\circ$.",
            },
            {
              heading: "Step 3 — Find exterior angle ∠PRS (two ways, same answer!)",
              body: "Method 1 (straight line): $180^\\circ - 68^\\circ = 112^\\circ$. Method 2 (exterior angle theorem): $44^\\circ + 68^\\circ = 112^\\circ$.",
            },
          ],
          answer: "(a) ∠PQR = 68° (base angles of isosceles triangle) [2]. (b) ∠PRS = 112° [1].",
        },
        keyWords: [
          { term: "Isosceles triangle", meaning: "A triangle with two equal sides and two equal angles opposite those sides." },
          { term: "Equilateral triangle", meaning: "A triangle with three equal sides and three 60° angles." },
          { term: "Scalene triangle", meaning: "A triangle with no equal sides and no equal angles." },
          { term: "Exterior angle", meaning: "The angle between one side of a polygon and the straight extension of an adjacent side." },
        ],
        quickQuestions: [
          {
            q: "1. One base angle of an isosceles triangle is $72^\\circ$. Calculate the apex (top) angle.",
            a: "Both base angles are $72^\\circ$, so apex $= 180^\\circ - 2(72^\\circ) = 180^\\circ - 144^\\circ = \\mathbf{36^\\circ}$.",
          },
          {
            q: "2. A triangle has interior angles $38^\\circ$ and $65^\\circ$. What is the exterior angle at the third vertex?",
            a: "By the exterior angle theorem, $e = 38^\\circ + 65^\\circ = \\mathbf{103^\\circ}$.",
          },
          {
            q: "3. Can a triangle have two obtuse angles? Explain briefly.",
            a: "**No** — two obtuse angles would already sum to more than $180^\\circ$, leaving nothing for the third angle.",
          },
        ],
        lessonSummary: {
          title: "Lesson 3.2 Summary · Triangles in 30 Seconds",
          bullets: [
            "Angles in ANY triangle sum to **$180^\\circ$**.",
            "**Isosceles:** 2 equal sides (hatch marks) ⇒ 2 equal angles **opposite** them.",
            "**Equilateral:** 3 equal sides ⇒ every angle is **$60^\\circ$**.",
            "**Exterior angle** of a triangle $=$ sum of the **two opposite interior angles** ($e = a + b$).",
          ],
          goldenRule:
            "Always point an arrow from each equal-side hatch mark across the triangle to mark the two equal base angles BEFORE calculating!",
        },
        examTip:
          "Look out for hidden isosceles triangles inside circles later too: any two radii from the centre $O$ to the circumference always form an isosceles triangle!",
      },
      {
        section: "3.3",
        title: "Quadrilaterals (Ex 3.6)",
        audioScript:
          "Section 3.3: Quadrilaterals. Every quadrilateral has four sides and can be split by one diagonal into two triangles, so its four interior angles always add up to 360 degrees. Cambridge 0580 regularly tests the exact properties of the six special quadrilaterals: square, rectangle, parallelogram, rhombus, trapezium, and kite. A square has four equal sides, four right angles, four lines of symmetry, and equal diagonals that bisect each other at 90 degrees. A rectangle has opposite sides equal and parallel, four right angles, two lines of symmetry, and equal diagonals that bisect each other, but not at 90 degrees. A parallelogram has two pairs of parallel equal sides, opposite angles equal, co-interior adjacent angles summing to 180 degrees, zero lines of symmetry, and rotational symmetry of order two. A rhombus is a pushed-over square: four equal sides, opposite sides parallel, opposite angles equal, two lines of symmetry, and diagonals that bisect each other at right angles. A trapezium has exactly one pair of parallel sides, while a kite has two pairs of adjacent equal sides, one pair of equal opposite angles, one line of symmetry, and diagonals crossing at 90 degrees with only the shorter diagonal bisected.",
        easyHook:
          "Think of **3 pairs of cousins**: Rectangle ↔ Parallelogram (pushed over), Square ↔ Rhombus (pushed over), and Trapezium (1 parallel pair) vs Kite (2 adjacent equal pairs)!",
        analogy:
          "Push the top of a wooden rectangle frame sideways and it becomes a **parallelogram** (angles tilt, lines of symmetry drop from 2 to 0, but opposite sides stay equal and parallel). Push a square sideways and it becomes a **rhombus**!",
        markSchemeTraps: [
          {
            wrong: "Saying a parallelogram has 2 lines of symmetry (along its diagonals).",
            right: "A general parallelogram has ZERO (0) lines of symmetry and rotational symmetry of order 2!",
            why: "Fold a parallelogram along a diagonal in your head — the corners do NOT meet! Only a rectangle, rhombus, or square has line symmetry.",
          },
          {
            wrong: "Saying the diagonals of a rectangle intersect at 90°.",
            right: "Rectangle diagonals are equal and bisect each other, but ONLY a square, rhombus, and kite have perpendicular (90°) diagonals.",
            why: "This exact property distinguishes a rectangle from a rhombus in 'Name the quadrilateral' exam questions!",
          },
        ],
        subheadings: {
          0: "Angle sum = 360° & parallel co-interior shortcuts",
          1: "All 6 special quadrilaterals compared (sides, angles, diagonals, symmetry)",
        },
        explain: [
          "Every 4-sided shape (**quadrilateral**) splits along one diagonal into 2 triangles, so its interior angles ALWAYS sum to **$2 \\times 180^\\circ = 360^\\circ$**. Whenever a quadrilateral has parallel sides (parallelogram, rhombus, rectangle, square, trapezium), any two adjacent angles between the parallel lines are **co-interior**, so they add up to **$180^\\circ$**!",
          "In Cambridge 0580 Paper 2, you are frequently given a shortlist of clues — such as *'4 equal sides, diagonals bisect at 90°, rotational symmetry order 2'* — and asked to name the exact quadrilateral (**rhombus**). Memorise the symmetry and diagonal differences in the table below: **parallelogram** = 0 lines of symmetry, order 2 rotation; **rhombus** = 2 lines of symmetry, diagonals perpendicular & bisect; **kite** = 1 line of symmetry, order 1 rotation, only ONE pair of opposite angles equal, diagonals perpendicular.",
        ],
        comparisonTable: {
          title: "The 6 Special Quadrilaterals — Complete Cambridge 0580 Property Matrix",
          headers: ["Quadrilateral", "Sides", "Angles", "Diagonals", "Symmetry (Lines / Rot.)"],
          rows: [
            ["Square", "4 equal; opp. ∥", "All 4 = 90°", "Equal; bisect at 90°", "4 lines · Order 4"],
            ["Rectangle", "Opp. equal & ∥", "All 4 = 90°", "Equal; bisect (not 90°)", "2 lines · Order 2"],
            ["Parallelogram", "Opp. equal & ∥", "Opp. = ; adj. sum 180°", "Bisect each other", "0 lines · Order 2"],
            ["Rhombus", "4 equal; opp. ∥", "Opp. = ; adj. sum 180°", "Bisect at 90°; bisect angles", "2 lines · Order 2"],
            ["Trapezium", "1 pair ∥ sides", "Co-interior pairs = 180°", "No general rule (equal if isos.)", "0 (1 if isosceles) · Order 1"],
            ["Kite", "2 adj. equal pairs", "1 pair opp. angles equal", "Meet at 90°; long bisects short", "1 line · Order 1"],
          ],
        },
        workedExample: {
          number: "3.3",
          title: "Finding Angles in a Kite & Rhombus",
          problem:
            "A kite $ABCD$ has $AB = AD$ and $CB = CD$. Given $\\angle BAD = 74^\\circ$ and $\\angle BCD = 42^\\circ$, calculate $\\angle ABC$ [3].",
          steps: [
            {
              heading: "Step 1 — Use kite symmetry to identify the equal pair",
              body: "The line of symmetry runs along $AC$, so the two angles between the unequal sides are equal: $\\angle ABC = \\angle ADC = x$.",
            },
            {
              heading: "Step 2 — Sum all 4 angles to 360°",
              body: "$74^\\circ + 42^\\circ + x + x = 360^\\circ \\Rightarrow 116^\\circ + 2x = 360^\\circ$.",
            },
            {
              heading: "Step 3 — Solve for x",
              body: "$2x = 244^\\circ \\Rightarrow x = 122^\\circ$.",
            },
          ],
          answer: "∠ABC = ∠ADC (symmetry of kite) [B1]; 2x = 360 − 116 = 244 [M1]; ∠ABC = 122° [A1].",
        },
        keyWords: [
          { term: "Parallelogram", meaning: "A quadrilateral with two pairs of parallel, equal opposite sides and 0 lines of symmetry." },
          { term: "Rhombus", meaning: "A parallelogram with all 4 sides equal and diagonals bisecting each other at 90°." },
          { term: "Trapezium", meaning: "A quadrilateral with exactly one pair of parallel sides." },
          { term: "Kite", meaning: "A quadrilateral with two pairs of adjacent equal sides and one line of symmetry." },
        ],
        quickQuestions: [
          {
            q: "1. Name the quadrilateral that has 4 equal sides, rotational symmetry of order 2, and NO right angles.",
            a: "**Rhombus**.",
          },
          {
            q: "2. One angle of a parallelogram is $68^\\circ$. Find the other three angles.",
            a: "Opposite angle $= \\mathbf{68^\\circ}$; the two adjacent co-interior angles are each $180^\\circ - 68^\\circ = \\mathbf{112^\\circ}$.",
          },
          {
            q: "3. Which three quadrilaterals always have diagonals that meet at $90^\\circ$?",
            a: "**Square, rhombus, and kite**.",
          },
        ],
        lessonSummary: {
          title: "Lesson 3.3 Summary · Quadrilaterals in 30 Seconds",
          bullets: [
            "Every quadrilateral has interior angle sum $= \\mathbf{360^\\circ}$.",
            "**Parallelogram:** 0 lines of symmetry, order 2 rotation, opposite angles equal, adjacent angles sum to $180^\\circ$.",
            "**Diagonals at $90^\\circ$:** ONLY square, rhombus, and kite.",
            "**Kite:** 1 line of symmetry, 1 pair of equal opposite angles (between the unequal sides).",
          ],
          goldenRule:
            "Remember the #1 symmetry trap: a general **parallelogram has 0 lines of symmetry** (not 2)!",
        },
        examTip:
          "If a question asks for 'a quadrilateral with 2 lines of symmetry and diagonals that bisect each other at 90°', check BOTH clues: rectangle has 2 lines of symmetry but NOT 90° diagonals → the answer MUST be **rhombus**!",
      },
      {
        section: "3.4",
        title: "Polygons (Ex 3.7)",
        audioScript:
          "Section 3.4: Polygons. A polygon is any closed flat shape with three or more straight sides. A regular polygon has all sides equal and all interior angles equal; an irregular polygon does not. Memorise the names up to 12 sides: triangle 3, quadrilateral 4, pentagon 5, hexagon 6, heptagon 7, octagon 8, nonagon 9, decagon 10, and dodecagon 12. Any n-sided polygon can be divided from one vertex into n minus 2 triangles, so the sum of its interior angles is n minus 2 times 180 degrees. Even more powerful: the sum of the exterior angles of ANY convex polygon — regular or irregular — is ALWAYS 360 degrees. At every vertex, interior angle plus exterior angle equals 180 degrees because they sit on a straight line. For a regular n-sided polygon, every exterior angle is equal to 360 divided by n, and the number of sides n equals 360 divided by one exterior angle. Always use the exterior angle shortcut when finding n from an interior angle: first subtract from 180 to get the exterior angle, then divide 360 by that exterior angle.",
        easyHook:
          "The **Exterior Angle Shortcut** beats $(n-2)\\times 180^\\circ$ every single time for regular polygons: **Exterior $= 180^\\circ - \\text{Interior}$**, then **$n = \\frac{360^\\circ}{\\text{Exterior}}$** in 5 seconds flat!",
        analogy:
          "Walk all the way around ANY polygon fence and return to your starting direction — no matter whether it has 3 sides or 100 sides, you turned through **one complete $360^\\circ$ circle** in total! Those corner turns are the exterior angles.",
        markSchemeTraps: [
          {
            wrong: "Dividing 360° directly by the INTERIOR angle to find the number of sides n.",
            right: "First find the EXTERIOR angle ($180^\\circ - \\text{interior}$), THEN calculate $n = \\frac{360^\\circ}{\\text{exterior}}$.",
            why: "Only EXTERIOR angles sum to 360°! Dividing 360° by 150° gives 2.4 sides (impossible!), whereas $360 \\div (180 - 150) = 360 \\div 30 = 12$ sides!",
          },
          {
            wrong: "Dividing $(n-2) \\times 180^\\circ$ by $n$ for an IRREGULAR polygon.",
            right: "Only divide by $n$ when the polygon is REGULAR. For irregular polygons, add all known angles and subtract from $(n - 2) \\times 180^\\circ$.",
            why: "Irregular polygons have different angle sizes — they share the same SUM, not equal individual angles.",
          },
        ],
        reactionCards: [
          {
            title: "The 3 Golden Polygon Formulas",
            words: "Interior Sum = (n − 2) × 180° · Exterior Sum = 360° · Int + Ext = 180°",
            latex: "$S_{\\text{int}} = (n - 2) \\times 180^\\circ, \\quad e_{\\text{reg}} = \\frac{360^\\circ}{n}, \\quad n = \\frac{360^\\circ}{e_{\\text{reg}}}$",
            decoder: [
              "**$n$** = number of sides (an integer $\\ge 3$).",
              "**$(n - 2)$** = number of non-overlapping triangles drawn from 1 vertex.",
              "**$I + E = 180^\\circ$** at every vertex (angles on a straight line).",
            ],
            whyItMatters:
              "Appears on 94%+ of Cambridge 0580 papers — including finding $n$, irregular polygon algebra, and two regular polygons sharing an edge!",
          },
        ],
        subheadings: {
          0: "Polygon names & regular vs irregular",
          1: "Interior angle sum vs exterior angle sum (the fastest 0580 method)",
        },
        explain: [
          "A **polygon** is a closed 2D shape made of straight line segments. A **regular polygon** has ALL sides equal AND ALL angles equal; an **irregular polygon** has unequal sides or angles (for example, a rectangle has equal angles but unequal sides, so it is NOT regular!). Know the standard names: **pentagon** (5), **hexagon** (6), **heptagon** (7), **octagon** (8), **nonagon** (9), **decagon** (10), **dodecagon** (12).",
          "Two rules solve every polygon problem in the 0580 syllabus. **(1) Sum of interior angles** of ANY $n$-gon (regular or irregular) $= (n - 2) \\times 180^\\circ$ (because drawing diagonals from one vertex splits the polygon into $n - 2$ triangles). **(2) Sum of exterior angles** of ANY convex $n$-gon is ALWAYS **$360^\\circ$**. For a **regular** $n$-gon, each exterior angle is $e = \\frac{360^\\circ}{n}$ and each interior angle is $i = 180^\\circ - e$. Conversely, to find $n$ when given a regular interior angle $i$, NEVER wrestle with $\\frac{(n-2)\\times 180}{n} = i$ — just do $e = 180^\\circ - i$, then $n = \\frac{360^\\circ}{e}$!",
        ],
        comparisonTable: {
          title: "Regular Polygon Quick-Reference Table (n = 3 to 12)",
          headers: ["Polygon", "Sides (n)", "Interior Sum (n−2)×180°", "Each Exterior (360°÷n)", "Each Interior (180°−e)"],
          rows: [
            ["Equilateral triangle", "3", "180°", "120°", "60°"],
            ["Square", "4", "360°", "90°", "90°"],
            ["Regular pentagon", "5", "540°", "72°", "108°"],
            ["Regular hexagon", "6", "720°", "60°", "120°"],
            ["Regular octagon", "8", "1080°", "45°", "135°"],
            ["Regular nonagon", "9", "1260°", "40°", "140°"],
            ["Regular decagon", "10", "1440°", "36°", "144°"],
            ["Regular dodecagon", "12", "1800°", "30°", "150°"],
          ],
        },
        workedExample: {
          number: "3.4",
          title: "Finding n from an Interior Angle & Solving an Irregular Pentagon",
          problem:
            "(a) Each interior angle of a regular polygon is $162^\\circ$. Find the number of sides $n$ [2]. (b) An irregular pentagon has interior angles $95^\\circ$, $110^\\circ$, $125^\\circ$, $x$, and $2x$. Find $x$ [3].",
          steps: [
            {
              heading: "Step 1 — Part (a): Convert interior → exterior → n",
              body: "Exterior angle $= 180^\\circ - 162^\\circ = 18^\\circ$. Number of sides $n = \\frac{360^\\circ}{18^\\circ} = 20$ sides.",
            },
            {
              heading: "Step 2 — Part (b): Interior angle sum of a pentagon (n = 5)",
              body: "Sum $= (5 - 2) \\times 180^\\circ = 3 \\times 180^\\circ = 540^\\circ$.",
            },
            {
              heading: "Step 3 — Form equation and solve for x",
              body: "$95 + 110 + 125 + x + 2x = 540 \\Rightarrow 330 + 3x = 540 \\Rightarrow 3x = 210 \\Rightarrow x = 70^\\circ$.",
            },
          ],
          answer: "(a) Exterior = 18° [M1]; n = 360 ÷ 18 = 20 sides [A1]. (b) Sum = 540° [B1]; 330 + 3x = 540 [M1]; x = 70° [A1].",
        },
        keyWords: [
          { term: "Regular polygon", meaning: "A polygon with all sides equal in length and all interior angles equal in size." },
          { term: "Interior angle sum", meaning: "(n − 2) × 180° for any n-sided polygon (regular or irregular)." },
          { term: "Exterior angle sum", meaning: "Always 360° for any convex polygon, regardless of the number of sides." },
          { term: "Dodecagon", meaning: "A 12-sided polygon (regular interior angle = 150°, exterior = 30°)." },
        ],
        quickQuestions: [
          {
            q: "1. A regular polygon has exterior angle $24^\\circ$. How many sides does it have?",
            a: "$n = \\frac{360^\\circ}{24^\\circ} = \\mathbf{15\\text{ sides}}$.",
          },
          {
            q: "2. Can a regular polygon have an interior angle of $145^\\circ$? Explain.",
            a: "**No!** Exterior angle $= 180^\\circ - 145^\\circ = 35^\\circ$, and $360 \\div 35 = 10.285\\dots$, which is **not an integer**!",
          },
          {
            q: "3. A regular hexagon and a regular pentagon share a side. What is the angle in the gap between them at the shared vertex?",
            a: "Hexagon interior $= 120^\\circ$, pentagon interior $= 108^\\circ$; angles at a point $= 360^\\circ \\Rightarrow 360^\\circ - (120^\\circ + 108^\\circ) = \\mathbf{132^\\circ}$.",
          },
        ],
        lessonSummary: {
          title: "Lesson 3.4 Summary · Polygons in 30 Seconds",
          bullets: [
            "Sum of interior angles $= (n - 2) \\times 180^\\circ$ (works for **regular AND irregular** polygons).",
            "Sum of exterior angles $= \\mathbf{360^\\circ}$ ALWAYS.",
            "At every vertex: **Interior + Exterior $= 180^\\circ$**.",
            "Regular polygon shortcut: $e = \\frac{360^\\circ}{n}$ and $n = \\frac{360^\\circ}{e}$ (must be an integer!).",
          ],
          goldenRule:
            "Given a regular interior angle, ALWAYS subtract from $180^\\circ$ FIRST to get the exterior angle, then divide $360^\\circ$ by it!",
        },
        examTip:
          "If an exam asks 'Explain why a regular polygon CANNOT have an interior angle of $130^\\circ$', compute $e = 50^\\circ$ and write: '$360 \\div 50 = 7.2$, which is not a whole number (integer) of sides' for an instant 2/2 marks!",
      },
    ],
    formulaDeepDive: [
      {
        name: "Sum of Interior Angles of Any Polygon",
        tier: "Core & Extended",
        latex: "$$S_{\\text{int}} = (n - 2) \\times 180^\\circ$$",
        plainEquation: "Sum of interior angles = (number of sides − 2) × 180°",
        symbols: [
          { symbol: "S_int", meaning: "Total sum of all interior angles", unit: "degrees (°)" },
          { symbol: "n", meaning: "Number of sides (and vertices) of the polygon", unit: "integer ≥ 3" },
        ],
        rearrangements: [
          "Find sides from sum: n = (S_int ÷ 180°) + 2",
          "One interior angle (REGULAR only): i = ((n − 2) × 180°) ÷ n",
          "Faster regular formula: i = 180° − (360° ÷ n)",
        ],
        whenToUse: "Use for ANY irregular polygon angle sum, or when given the total sum of interior angles (e.g., 1440° → find n).",
        workedMini: "Octagon (n = 8): S = (8 − 2) × 180° = 6 × 180° = 1080°. Reverse: if S = 1980°, n = (1980 ÷ 180) + 2 = 11 + 2 = 13 sides.",
        trap: "Forgetting the brackets around (n − 2), or dividing by n when the polygon is IRREGULAR!",
      },
      {
        name: "Exterior Angle of a Regular Polygon",
        tier: "Core & Extended",
        latex: "$$e = \\frac{360^\\circ}{n} \\qquad \\Longleftrightarrow \\qquad n = \\frac{360^\\circ}{e}$$",
        plainEquation: "Exterior angle = 360° ÷ n  |  Number of sides = 360° ÷ exterior angle",
        symbols: [
          { symbol: "e", meaning: "Size of one exterior angle of a regular polygon", unit: "degrees (°)" },
          { symbol: "n", meaning: "Number of equal sides", unit: "integer ≥ 3" },
        ],
        rearrangements: [
          "e = 180° − i (where i is the interior angle at the same vertex)",
          "n = 360° ÷ (180° − i)",
          "i = 180° − (360° ÷ n)",
        ],
        whenToUse: "ALWAYS your first choice whenever a question mentions a regular polygon's interior or exterior angle and asks for n (or vice versa).",
        workedMini: "Regular interior angle = 156° → e = 180° − 156° = 24° → n = 360° ÷ 24° = 15 sides.",
        trap: "Dividing 360° by the interior angle (156°) instead of subtracting from 180° first!",
      },
      {
        name: "Triangle Exterior Angle Theorem",
        tier: "Core & Extended",
        latex: "$$e = a + b$$",
        plainEquation: "Exterior angle of a triangle = sum of the two opposite interior angles",
        symbols: [
          { symbol: "e", meaning: "Exterior angle formed by extending one side straight", unit: "degrees (°)" },
          { symbol: "a, b", meaning: "The two interior angles NOT adjacent to e", unit: "degrees (°)" },
        ],
        rearrangements: [
          "a = e − b (find an opposite interior angle directly)",
          "Adjacent interior angle c = 180° − e",
        ],
        whenToUse: "When a triangle side is extended outwards and you know two angles (or algebraic expressions for them).",
        workedMini: "Opposite interior angles are 47° and 68° → exterior angle e = 47° + 68° = 115° (no need to find c = 65° first!).",
        trap: "Adding the ADJACENT interior angle instead of the two OPPOSITE interior angles.",
      },
      {
        name: "Parallel-Line Co-Interior & Straight-Line Equations",
        tier: "Core & Extended",
        latex: "$$\\text{Co-interior: } a + b = 180^\\circ \\qquad \\text{Alternate / Corresponding: } a = b$$",
        plainEquation: "Same-side inside parallel lines sum to 180°; alternate & corresponding are equal",
        symbols: [
          { symbol: "a, b", meaning: "Angles formed where one transversal cuts two parallel lines", unit: "degrees (°)" },
        ],
        rearrangements: [
          "b = 180° − a (co-interior or straight line)",
          "Reflex angle = 360° − acute/obtuse angle",
        ],
        whenToUse: "Whenever two lines carry matching parallel arrowheads and are crossed by a transversal.",
        workedMini: "Co-interior angles 3x and (2x + 30)° → 5x + 30 = 180 → 5x = 150 → x = 30°.",
        trap: "Setting co-interior angles equal to each other instead of summing them to 180°, or writing 'C-angles' as the reason.",
      },
    ],
    mustMemorise: [
      {
        category: "Exact Cambridge Reason Phrases (Never Use Z/F/C!)",
        badge: "100% Exam Wording",
        items: [
          { label: "Parallel Z-shape", fact: "Write: **Alternate angles are equal** (never 'Z-angles')." },
          { label: "Parallel F-shape", fact: "Write: **Corresponding angles are equal** (never 'F-angles')." },
          { label: "Parallel C-shape", fact: "Write: **Co-interior angles add up to 180°** (never 'C-angles')." },
          { label: "Crossing X-lines", fact: "Write: **Vertically opposite angles are equal** (include 'vertically'!)." },
          { label: "Straight line & point", fact: "Angles on a straight line sum to **180°**; angles around a point sum to **360°**." },
        ],
      },
      {
        category: "Polygon Formulas & Fast Values",
        badge: "Paper 2 & 4 Guaranteed",
        items: [
          { label: "Interior sum", fact: "$(n - 2) \\times 180^\\circ$ — works for BOTH regular and irregular polygons." },
          { label: "Exterior sum", fact: "**Always $360^\\circ$** for ANY convex polygon!" },
          { label: "Find n from interior", fact: "Step 1: $e = 180^\\circ - i$. Step 2: $n = 360^\\circ \\div e$.", extended: true },
          { label: "Classic regular angles", fact: "Pentagon **108°** (ext 72°) · Hexagon **120°** (ext 60°) · Octagon **135°** (ext 45°) · Decagon **144°** (ext 36°)." },
        ],
      },
      {
        category: "Quadrilateral & Triangle Traps",
        badge: "High-Frequency MCQs",
        items: [
          { label: "Parallelogram symmetry", fact: "**0 lines of symmetry**, rotational symmetry **order 2**." },
          { label: "90° diagonals", fact: "ONLY **square, rhombus, and kite** have perpendicular diagonals (NOT rectangle!)." },
          { label: "Isosceles triangle", fact: "Equal angles are **opposite** the equal hatch-marked sides — check rotation!" },
          { label: "Non-integer n proof", fact: "If $360 \\div e$ is NOT a whole number, the regular polygon **cannot exist**.", extended: true },
        ],
      },
    ],
    examPrep: [
      {
        tag: "Paper 2 · 3–4 Marks",
        pattern: "Find missing angles in a parallel-line + triangle diagram and give a geometric reason for each step",
        steps: [
          "Trace the parallel arrowheads first and fill in every alternate or corresponding angle directly onto the diagram.",
          "Check for isosceles hatch marks or straight-line pairs ($180^\\circ$) inside any attached triangle.",
          "Write each step as `angle = value° (formal Cambridge reason)` — never Z/F/C!",
        ],
        modelPhrase: "∠ABC = 62° (alternate angles are equal); ∠ACB = 62° (base angles of isosceles triangle); x = 180° − 124° = 56° (angles in a triangle sum to 180°).",
        watchOut: "Writing 'Z-angles' or 'opposite angles' instead of 'alternate angles' / 'vertically opposite angles' drops the [B1] reason mark!",
        warmUp: {
          q: "Two parallel lines are cut by a transversal. One angle is 128°. What is its co-interior partner and why?",
          a: "**52°**, because **co-interior angles add up to 180°** ($180^\\circ - 128^\\circ = 52^\\circ$).",
        },
      },
      {
        tag: "Paper 2 & 4 · 3 Marks",
        pattern: "Given an interior angle of a regular polygon (or ratio interior : exterior), find the number of sides n",
        steps: [
          "Find the exterior angle $e$: either $180^\\circ - \\text{interior}$, or split $180^\\circ$ in the given ratio.",
          "Compute $n = 360^\\circ \\div e$.",
          "Double-check that $n$ is a whole number $\\ge 3$.",
        ],
        modelPhrase: "Exterior angle = 180° − 150° = 30° [M1]. Number of sides n = 360° ÷ 30° = 12 [M1, A1].",
        watchOut: "For ratio problems like 'interior : exterior = 5 : 1', total parts = $5 + 1 = 6$, so $e = 180^\\circ \\div 6 = 30^\\circ$ and $n = 360 \\div 30 = 12$!",
        warmUp: {
          q: "The interior angle of a regular polygon is 4 times its exterior angle. Find n.",
          a: "Ratio $4:1 \\Rightarrow 5\\text{ parts} = 180^\\circ \\Rightarrow e = 36^\\circ \\Rightarrow n = 360 \\div 36 = \\mathbf{10\\text{ sides}}$.",
        },
      },
      {
        tag: "Paper 4 · 3–4 Marks",
        pattern: "Two regular polygons share an edge — find the angle in the gap between them",
        steps: [
          "Find each polygon's interior angle via $180^\\circ - \\frac{360^\\circ}{n}$.",
          "At the shared vertex, all angles around the point add up to $360^\\circ$.",
          "Subtract the sum of the two interior angles from $360^\\circ$.",
        ],
        modelPhrase: "Regular octagon interior = 135°; regular hexagon interior = 120°; gap angle = 360° − (135° + 120°) = 105°.",
        watchOut: "Don't subtract from $180^\\circ$ — the shared vertex is a full point ($360^\\circ$) unless a straight line is explicitly drawn!",
        warmUp: {
          q: "A square and a regular hexagon share one edge. What is the angle in the gap at a shared vertex?",
          a: "Square $= 90^\\circ$, hexagon $= 120^\\circ$; gap $= 360^\\circ - (90^\\circ + 120^\\circ) = \\mathbf{150^\\circ}$.",
        },
      },
    ],
    chapterSummaryCard: {
      bigPicture:
        "All of Chapter 3 Part 1 boils down to **angle conservation**: straight lines preserve $180^\\circ$, points preserve $360^\\circ$, parallel transversals lock matching corners, triangles sum to $180^\\circ$, quadrilaterals sum to $360^\\circ$, and every polygon turns $360^\\circ$ on the outside!",
      keyEquations: [
        "Straight line = 180° · Point = 360°",
        "Triangle sum = 180° · Ext e = a + b",
        "Polygon interior sum = (n − 2) × 180°",
        "Regular exterior e = 360° ÷ n · Int + Ext = 180°",
      ],
      lessonLinks: [
        { section: "3.1", title: "Lines & Angles", takeaway: "Corresponding (=), alternate (=), co-interior (180°), vertically opposite (=) — always use formal names." },
        { section: "3.2", title: "Triangles", takeaway: "Sum = 180°; isosceles base angles opposite equal sides; exterior = sum of 2 opposite interiors." },
        { section: "3.3", title: "Quadrilaterals", takeaway: "Sum = 360°; parallelogram has 0 symmetry lines; square/rhombus/kite have 90° diagonals." },
        { section: "3.4", title: "Polygons", takeaway: "Interior sum = (n−2)×180°; exterior sum = 360°; find n via 360° ÷ (180° − int)." },
      ],
    },
    summaryRows: [
      { text: "Classify acute, right, obtuse, straight, reflex angles and complementary / supplementary pairs" },
      { text: "Calculate missing angles using straight lines (180°), points (360°), and vertically opposite angles" },
      { text: "Apply corresponding (=), alternate (=), and co-interior (sum 180°) rules with exact Cambridge wording" },
      { text: "Use triangle angle sum (180°), isosceles base-angle symmetry, and exterior angle = sum of 2 opposite interiors" },
      { text: "State side, angle, diagonal, and symmetry properties of all 6 special quadrilaterals" },
      { text: "Use $(n - 2) \\times 180^\\circ$ for interior sum of regular and irregular polygons" },
      { text: "Use exterior angle $= 360^\\circ \\div n$ and $I + E = 180^\\circ$ to find $n$ or test if a regular polygon exists", extended: true },
      { text: "Form and solve algebraic equations from parallel-line, isosceles, and irregular-polygon diagrams", extended: true },
    ],
  },

  "math-ch3-circles": {
    id: "math-ch3-circles",
    chapterNumber: 3,
    title: "Circles & geometric construction",
    pages: "p. 97–106 (Ex 3.8–3.9)",
    syllabusCode: "4.1, 4.2, 5.3",
    studyMinutes: 30,
    chapterAudioScript:
      "Chapter 3, Part 2: Circles and geometric construction. In Section 3.5, learn every part of a circle accurately so you never mix up sectors and segments. A circle is the set of all points at a fixed distance — the radius — from a fixed centre. The diameter passes through the centre and equals twice the radius. The perimeter of a circle is its circumference, equal to pi times diameter or two pi r, while its area is pi r squared. A chord is any straight line joining two points on the circumference; the diameter is simply the longest chord. An arc is a curved part of the circumference, divided into a minor arc and a major arc. A sector is the pizza-slice region bounded by two radii and an arc, whereas a segment is the region cut off by a straight chord and an arc. A tangent is a straight line that touches the circumference at exactly one point and meets the radius at 90 degrees. In Section 3.6, geometric construction uses only a ruler and a pair of compasses. To construct a triangle given three side lengths, draw the longest side as a straight baseline, set your compasses to each of the other two lengths, swing clear intersecting arcs from both ends, and join the intersection point. Never rub out your construction arcs, because examiners award method marks for visible accurate arcs.",
    coreObjectives: [
      "Identify and label all parts of a circle: centre, radius, diameter, circumference, chord, arc (major/minor), sector (major/minor), segment (major/minor), semicircle, tangent, and concentric circles",
      "Calculate circumference ($C = \\pi d = 2\\pi r$) and area ($A = \\pi r^2$) of circles and semicircles, giving exact answers in terms of $\\pi$ or rounded to 3 significant figures",
      "Measure and draw straight lines accurately to the nearest millimetre using a ruler and pair of compasses",
      "Construct a triangle accurately given the lengths of all three sides (SSS) using a ruler and pair of compasses only, keeping construction arcs clearly visible",
    ],
    extendedObjectives: [
      "Distinguish precisely between major and minor arcs, sectors, and segments, and recognise an angle subtended by an arc at the circumference",
      "Calculate arc length $\\frac{\\theta}{360} \\times 2\\pi r$ and sector area $\\frac{\\theta}{360} \\times \\pi r^2$ and solve reverse problems to find radius $r$ from circumference or area",
      "Combine ruler-and-compasses constructions (SSS triangles, perpendicular bisector, angle bisector) with scale drawings and exact length verification",
    ],
    gettingStarted: {
      hookTitle:
        "A bicycle wheel meets the road at a single tangent point — and a pair of compasses builds an exact triangle without a protractor!",
      story:
        "Circles are everywhere from jet turbines to Earth's 'great circles' used by airline pilots to fly the shortest route between Brasília and Copenhagen. In Cambridge 0580, Sections 3.5 and 3.6 are pure **easy-mark boosters** — provided you don't confuse **sector vs segment**, don't plug **diameter** into $\\pi r^2$, and NEVER erase your **compass construction arcs**!",
      takeaway:
        "Master two tight skills: (1) **Circle anatomy + $C = 2\\pi r$, $A = \\pi r^2$** (always halve diameter to get radius first!), and (2) **Ruler-and-compasses SSS construction** (base first → two intersecting arcs → keep arcs visible!).",
    },
    sections: [
      {
        section: "3.5",
        title: "Circles: parts, circumference & area (Ex 3.8)",
        audioScript:
          "Section 3.5: Circles. A circle is defined as the set of all points that are the exact same distance from a fixed centre point O. Know every vocabulary term in Exercise 3.8. The distance from the centre to the edge is the radius — plural radii — and the straight line across the circle through the centre is the diameter, which is always twice the radius. The outer boundary length is the circumference. Any straight line joining two points on the edge is a chord; if it misses the centre it splits the circle into a minor segment and a major segment. A curved slice of the boundary is an arc — minor arc for the shorter curve, major arc for the longer curve. Two radii plus an arc enclose a sector, shaped like a pizza slice. A straight line outside the circle touching it at just one point is a tangent, and two circles sharing the exact same centre are concentric circles. For calculations, circumference equals pi times diameter or two pi r, and area equals pi r squared. The single biggest exam trap is plugging the diameter straight into pi r squared: always divide diameter by two to get the radius first.",
        easyHook:
          "**Sector** = pizza **S**lice (two radii + arc). **Segment** = **S**traight chord cut (chord + arc). And **NEVER** plug diameter into $\\pi r^2$ — halve it to get $r$ first!",
        analogy:
          "Cut a round pizza from the centre out to the crust: you get a **sector** (crust = **arc**, straight edges = **radii**). Slice straight across a round orange without passing through the middle: the cap you slice off is a **segment** (cut line = **chord**)!",
        markSchemeTraps: [
          {
            wrong: "Substituting the diameter $d$ directly into $A = \\pi r^2$ (e.g. $d = 10 \\Rightarrow \\pi \\times 10^2$).",
            right: "First halve the diameter: $r = \\frac{d}{2} = 5$, THEN compute $A = \\pi \\times 5^2 = 25\\pi$.",
            why: "Squaring the diameter makes your area 4 times too big — the #1 most common circle slip in IGCSE 0580!",
          },
          {
            wrong: "Labelling a chord-cut piece as a 'sector' or a pizza slice as a 'segment'.",
            right: "Two radii + arc = **sector** (pizza slice). Straight chord + arc = **segment**.",
            why: "Exercise 3.8 directly tests shading and naming minor/major sectors vs minor/major segments.",
          },
          {
            wrong: "Finding the perimeter of a semicircle as just $\\frac{1}{2}\\pi d$ and forgetting the flat straight diameter edge!",
            right: "Perimeter of a semicircle $= \\frac{1}{2}\\pi d + d = \\pi r + 2r$.",
            why: "A semicircle's boundary includes BOTH the curved half-circumference AND the straight diameter closing it!",
          },
        ],
        reactionCards: [
          {
            title: "Circle Formulas (Exact in π & Decimal)",
            words: "Circumference = πd = 2πr · Area = πr² · Semicircle perimeter = πr + 2r",
            latex: "$C = \\pi d = 2\\pi r \\qquad A = \\pi r^2 \\qquad \\text{Arc} = \\frac{\\theta}{360}\\times 2\\pi r \\qquad \\text{Sector} = \\frac{\\theta}{360}\\times \\pi r^2$",
            decoder: [
              "**$r$** = radius (centre to edge); **$d = 2r$** = diameter (edge to edge through centre).",
              "**Paper 1/2 (Non-Calculator):** leave answers **in terms of $\\pi$** (e.g. $49\\pi$) or use the given approximation (e.g. $\\pi = 3.142$ or $\\frac{22}{7}$).",
              "**Reverse radius:** from circumference $r = \\frac{C}{2\\pi}$; from area $r = \\sqrt{\\frac{A}{\\pi}}$.",
            ],
            whyItMatters:
              "Cambridge 2025+ Paper 2 is non-calculator, so writing exact answers like $14\\pi\\text{ cm}$ and $49\\pi\\text{ cm}^2$ is now tested directly!",
          },
        ],
        subheadings: {
          0: "Complete circle anatomy (radius, chord, arc, sector, segment, tangent)",
          1: "Circumference, area, semicircles & exact answers in terms of π",
        },
        explain: [
          "A **circle** is the set of all points equidistant from a fixed **centre** $O$. Every part has a precise Cambridge name: **radius** ($r$, plural *radii*, centre to edge), **diameter** ($d = 2r$, chord through the centre), **circumference** ($C$, total distance around the edge), **chord** (any straight segment joining two points on the circumference), **arc** (a curved portion of the circumference — **minor arc** $< 180^\\circ$, **major arc** $> 180^\\circ$), **sector** (region between 2 radii and an arc — minor/major), **segment** (region between a chord and an arc — minor/major), **tangent** (a straight line outside the circle touching it at exactly **one point**, always at $90^\\circ$ to the radius there), and **concentric circles** (circles sharing the same centre $O$). An angle $x$ formed by two chords meeting at the circumference from the endpoints of an arc $AB$ is said to be **subtended by arc $AB$**.",
          "Memorise the two core formulas using the rhyme **'Cherry Pie Delicious ($C = \\pi d$), Apple Pies Are Too ($A = \\pi r^2$)'**. Always check whether the question gives **radius** or **diameter**, and check whether it asks for an **exact answer in terms of $\\pi$** (very common on non-calculator Paper 2!) or a rounded decimal (usually **3 significant figures** on calculator Paper 4, or a stated value such as $\\pi = 3.142$). For a **semicircle**, area is simply $\\frac{1}{2}\\pi r^2$, while perimeter is **curved arc + straight diameter** $= \\pi r + 2r$.",
        ],
        comparisonTable: {
          title: "Parts of a Circle — Instant Exam Identification Table",
          headers: ["Circle Part", "Boundary / Definition", "Key Exam Fact / Formula"],
          rows: [
            ["Radius (r)", "Centre to circumference", "$r = d \\div 2$ (plural: radii)"],
            ["Diameter (d)", "Chord passing through centre", "$d = 2r$ (longest possible chord)"],
            ["Chord", "Straight line joining 2 points on edge", "Cuts circle into minor & major segments"],
            ["Arc", "Curved part of the circumference", "Length $= \\frac{\\theta}{360} \\times 2\\pi r$"],
            ["Sector", "2 radii + 1 arc (pizza slice)", "Area $= \\frac{\\theta}{360} \\times \\pi r^2$"],
            ["Segment", "1 straight chord + 1 arc", "Minor segment (smaller) vs Major segment"],
            ["Tangent", "Line touching circle at 1 point only", "Always meets radius at $90^\\circ$"],
          ],
        },
        workedExample: {
          number: "3.5",
          title: "Circumference, Area & Semicircle Perimeter from Diameter",
          problem:
            "A circular garden has diameter $14\\text{ m}$. (a) Find its exact circumference and exact area in terms of $\\pi$ [2]. (b) A semicircular patio also has diameter $14\\text{ m}$. Calculate its total perimeter using $\\pi = 3.142$, correct to 1 decimal place [2].",
          steps: [
            {
              heading: "Step 1 — Halve diameter to get radius",
              body: "$r = 14 \\div 2 = 7\\text{ m}$.",
            },
            {
              heading: "Step 2 — Exact circumference & area in terms of π",
              body: "$C = \\pi d = 14\\pi\\text{ m}$. $A = \\pi r^2 = \\pi \\times 7^2 = 49\\pi\\text{ m}^2$.",
            },
            {
              heading: "Step 3 — Semicircle perimeter = curved half + straight diameter!",
              body: "Curved arc $= \\frac{1}{2} \\times 14 \\times 3.142 = 7 \\times 3.142 = 21.994\\text{ m}$. Add straight diameter $14\\text{ m}$: $21.994 + 14 = 35.994 \\approx 36.0\\text{ m}$.",
            },
          ],
          answer: "(a) C = 14π m [B1], A = 49π m² [B1]. (b) Perimeter = 7 × 3.142 + 14 [M1] = 36.0 m (1 d.p.) [A1].",
        },
        keyWords: [
          { term: "Sector", meaning: "A region bounded by two radii and an arc (pizza-slice shape)." },
          { term: "Segment", meaning: "A region bounded by a straight chord and an arc." },
          { term: "Tangent", meaning: "A straight line that touches a circle at exactly one point (at 90° to the radius)." },
          { term: "Concentric circles", meaning: "Two or more circles that share the exact same centre." },
          { term: "Subtended angle", meaning: "The angle formed by two lines/chords drawn from the endpoints of an arc to a point." },
        ],
        quickQuestions: [
          {
            q: "1. A circle has diameter $10\\text{ m}$. Find its area to 1 d.p. using $\\pi = 3.142$.",
            a: "$r = 5\\text{ m} \\Rightarrow A = 3.142 \\times 5^2 = 3.142 \\times 25 = 78.55 \\approx \\mathbf{78.6\\text{ m}^2}$.",
          },
          {
            q: "2. What is the difference between a chord and a tangent?",
            a: "A **chord** stays inside the circle joining **two** points on the circumference; a **tangent** stays outside and touches the circumference at **one** point only.",
          },
          {
            q: "3. A circle has circumference $18\\pi\\text{ cm}$. What is its radius and exact area?",
            a: "$2\\pi r = 18\\pi \\Rightarrow \\mathbf{r = 9\\text{ cm}}$, so $A = \\pi \\times 9^2 = \\mathbf{81\\pi\\text{ cm}^2}$.",
          },
        ],
        lessonSummary: {
          title: "Lesson 3.5 Summary · Circles in 30 Seconds",
          bullets: [
            "**$r = d \\div 2$** — ALWAYS halve diameter before using $A = \\pi r^2$!",
            "**$C = \\pi d = 2\\pi r$** and **$A = \\pi r^2$** (keep exact $\\pi$ on non-calculator papers).",
            "**Sector** = 2 radii + arc (slice); **Segment** = chord + arc; **Tangent** = touches at 1 point at $90^\\circ$.",
            "**Semicircle perimeter** $= \\pi r + 2r$ (curved half + flat diameter!).",
          ],
          goldenRule:
            "Before touching $A = \\pi r^2$, underline whether the question gave you **radius** or **diameter**!",
        },
        examTip:
          "On Cambridge Paper 2 (non-calculator), if a question says 'Give your answer in terms of $\\pi$', leave $\\pi$ in your final answer (like $25\\pi$) — do NOT multiply by 3.14!",
      },
      {
        section: "3.6",
        title: "Geometric construction: ruler & compasses (Ex 3.9)",
        audioScript:
          "Section 3.6: Geometric construction using a ruler and a pair of compasses. In Cambridge IGCSE Mathematics 0580, an accurate geometric construction must be drawn with a sharp pencil, a ruler, and a tightened pair of compasses — never freehand and never by guessing with a ruler alone. To construct a triangle ABC given all three side lengths, start with a quick rough labelled sketch so you do not swap two sides. Step one: draw the longest side as a horizontal straight baseline using your ruler and mark its endpoints clearly. Step two: open your compasses precisely to the second side length against your ruler, place the compass point on the first endpoint, and sweep a clear light arc. Step three: open your compasses to the third side length, place the point on the second endpoint, and sweep a second arc crossing the first arc. Step four: label the intersection point as the third vertex and join it cleanly to both ends of the baseline with a ruler. The single most important rule in Section 3.6: NEVER erase your compass construction arcs, because Cambridge examiners check those arcs to award method marks.",
        easyHook:
          "Construction = **Ruler + Compasses ONLY**, sharp pencil, rough sketch first, longest side as the base — and **NEVER erase your intersecting compass arcs**!",
        analogy:
          "Each compass arc is a circle showing EVERY point at the exact required distance from one corner. Where the two arcs cross is the ONLY point that satisfies BOTH distances at the same time!",
        markSchemeTraps: [
          {
            wrong: "Rubbing out the compass arcs afterwards to 'make the triangle look neat'.",
            right: "Leave ALL compass construction arcs clearly visible!",
            why: "Cambridge mark schemes explicitly state 'correct intersecting arcs shown' for [M1] — erasing arcs throws away marks even if side lengths are accurate!",
          },
          {
            wrong: "Drawing an SSS triangle by sliding a ruler around until both lengths roughly touch.",
            right: "Measure each compass radius carefully on the ruler (0 to length), plant the compass needle on each endpoint, and swing crossing arcs.",
            why: "Examiners lay a transparent tolerance overlay (±1–2 mm) AND inspect for genuine circular compass arcs.",
          },
        ],
        stepChain: {
          title: "4-Step Cambridge SSS Triangle Construction Protocol (Worked Example 11)",
          steps: [
            {
              label: "1. Rough sketch + Base",
              detail: "Draw a tiny labelled sketch first. Draw the longest side (e.g. BC = 6 cm) cleanly with a ruler and label B and C.",
            },
            {
              label: "2. First compass arc",
              detail: "Open compasses to AB (e.g. 5 cm) against the ruler. Place needle at B and draw a generous light arc above BC.",
            },
            {
              label: "3. Second compass arc",
              detail: "Open compasses to AC (e.g. 4 cm). Place needle at C and draw an arc crossing the first arc.",
            },
            {
              label: "4. Join & KEEP arcs!",
              detail: "Mark the intersection point A. Use a ruler to join AB and AC. Check lengths (±1 mm) and leave arcs visible!",
            },
          ],
        },
        subheadings: {
          0: "Using a ruler and pair of compasses to mark exact lengths & triangles",
          1: "Bonus compass classics: perpendicular bisector & angle bisector",
        },
        explain: [
          "To construct an exact straight segment $AB = 4.5\\text{ cm}$ with compasses, draw a line slightly longer than $4.5\\text{ cm}$, mark point $A$ with a tiny vertical dash, open your compasses to $4.5\\text{ cm}$ against your ruler, place the needle on $A$, and strike a short arc crossing the line at $B$. For **SSS triangle construction** (Worked Example 11: $AB = 5\\text{ cm}$, $BC = 6\\text{ cm}$, $AC = 4\\text{ cm}$), draw a rough labelled sketch so you never swap $AB$ and $AC$, draw the longest side $BC = 6\\text{ cm}$ first, sweep a $5\\text{ cm}$ arc from $B$, sweep a $4\\text{ cm}$ arc from $C$, mark the intersection $A$, and rule $AB$ and $AC$.",
          "Two closely related compass constructions are worth keeping in your toolkit: **(1) Perpendicular bisector of $AB$** — set compasses wider than half of $AB$, draw arcs above and below from $A$, keep the **exact same radius** and draw intersecting arcs from $B$, then rule the straight line through both crossings (splits $AB$ in half at $90^\\circ$). **(2) Angle bisector of $\\angle ABC$** — draw an arc from vertex $B$ cutting both arms at $P$ and $Q$, then draw equal-radius intersecting arcs from $P$ and $Q$ inside the angle, and rule from $B$ through the crossing!",
        ],
        workedExample: {
          number: "3.6",
          title: "Constructing Triangle ABC (AB = 5 cm, BC = 6 cm, CA = 4 cm)",
          problem:
            "Using a ruler and a pair of compasses only, construct triangle $ABC$ with $BC = 6\\text{ cm}$, $AB = 5\\text{ cm}$, and $CA = 4\\text{ cm}$. Show all your construction arcs [3].",
          steps: [
            {
              heading: "Step 1 — Draw base BC = 6.0 cm",
              body: "Rule a clean horizontal line segment $BC = 6.0\\text{ cm}$ (within $\\pm 0.1\\text{ cm}$ tolerance) and label both endpoints.",
            },
            {
              heading: "Step 2 — Swing 5.0 cm arc from B and 4.0 cm arc from C",
              body: "Set compasses to $5.0\\text{ cm}$, centre at $B$, draw arc. Set compasses to $4.0\\text{ cm}$, centre at $C$, draw arc intersecting the first arc at $A$.",
            },
            {
              heading: "Step 3 — Rule AB and AC & verify",
              body: "Join $A$ to $B$ and $A$ to $C$ with a sharp pencil and ruler. Verify $AB = 5.0\\text{ cm}$ and $AC = 4.0\\text{ cm}$ and keep both crossing arcs visible.",
            },
          ],
          answer: "Accurate base BC = 6 cm [B1]; visible intersecting arcs of radii 5 cm from B and 4 cm from C [M1]; accurately ruled triangle ABC [A1].",
        },
        keyWords: [
          { term: "Construction arcs", meaning: "Light circular compass marks left visible to prove an accurate geometric construction." },
          { term: "SSS construction", meaning: "Constructing a unique triangle when all three side lengths are given." },
          { term: "Perpendicular bisector", meaning: "A line cutting a segment into two equal halves at 90°." },
          { term: "Angle bisector", meaning: "A line dividing an angle into two equal halves." },
        ],
        quickQuestions: [
          {
            q: "1. Why does erasing your compass arcs cost marks in a Cambridge 0580 construction question?",
            a: "The mark scheme awards a **method mark [M1]** specifically for visible, accurate intersecting compass arcs proving you used compasses rather than trial-and-error.",
          },
          {
            q: "2. Can you construct a triangle with side lengths $3\\text{ cm}$, $4\\text{ cm}$, and $8\\text{ cm}$? Why or why not?",
            a: "**No!** $3 + 4 = 7 < 8$, so the two arcs from the ends of the $8\\text{ cm}$ base will **never meet** (Triangle Inequality: sum of two shorter sides must exceed the longest side).",
          },
          {
            q: "3. Which side should you draw first as the horizontal baseline when constructing a triangle?",
            a: "Draw the **longest side** (or the side already printed on the exam page) first, after making a quick rough labelled sketch.",
          },
        ],
        lessonSummary: {
          title: "Lesson 3.6 Summary · Geometric Construction in 30 Seconds",
          bullets: [
            "Start with a **rough labelled sketch** so you never mix up which arc goes from which endpoint.",
            "Draw the **baseline** accurately to the nearest mm ($\\pm 1\\text{ mm}$ tolerance).",
            "Swing **clear intersecting compass arcs** for the other two lengths and join with a sharp pencil + ruler.",
            "**NEVER erase construction arcs** — visible arcs earn the method mark!",
          ],
          goldenRule:
            "Keep your compass hinge tight, pencil sharp, and NEVER erase a single construction arc!",
        },
        examTip:
          "Notice the textbook warning: diagrams printed on exam papers are **NOT TO SCALE**, but YOUR construction MUST be drawn to exact scale within $\\pm 1\\text{ mm}$!",
      },
    ],
    formulaDeepDive: [
      {
        name: "Circumference of a Circle",
        tier: "Core & Extended",
        latex: "$$C = \\pi d = 2\\pi r$$",
        plainEquation: "Circumference = π × diameter = 2 × π × radius",
        symbols: [
          { symbol: "C", meaning: "Circumference (perimeter around the circle)", unit: "cm or m" },
          { symbol: "d", meaning: "Diameter (straight through centre, d = 2r)", unit: "cm or m" },
          { symbol: "r", meaning: "Radius (centre to circumference)", unit: "cm or m" },
        ],
        rearrangements: [
          "Find diameter from C: d = C ÷ π",
          "Find radius from C: r = C ÷ (2π)",
          "Semicircle perimeter: P = πr + 2r = (½πd) + d",
        ],
        whenToUse: "Any time a question asks for distance around a circle, wheel rotations, fencing around a circular lawn, or radius from perimeter.",
        workedMini: "d = 12 cm → exact C = 12π cm ≈ 37.7 cm (3 s.f.). Reverse: C = 31.42 cm (π = 3.142) → d = 10 cm, r = 5 cm.",
        trap: "Forgetting to add the flat diameter (+ 2r) when finding the perimeter of a semicircle!",
      },
      {
        name: "Area of a Circle",
        tier: "Core & Extended",
        latex: "$$A = \\pi r^2$$",
        plainEquation: "Area = π × radius²",
        symbols: [
          { symbol: "A", meaning: "Area enclosed inside the circle", unit: "cm² or m²" },
          { symbol: "r", meaning: "Radius (NEVER diameter!)", unit: "cm or m" },
        ],
        rearrangements: [
          "Find radius from area: r = √(A ÷ π)",
          "Semicircle area: A_semi = ½πr²",
          "Ring / concentric annulus area: A = π(R² − r²)",
        ],
        whenToUse: "Finding surface area of circular gardens, pizzas, pipes, or reversing area to find radius.",
        workedMini: "Diameter = 10 m → r = 5 m → A = 3.142 × 25 = 78.55 ≈ 78.6 m² (1 d.p.).",
        trap: "Plugging diameter d straight into πr² instead of halving d ÷ 2 first, OR calculating (πr)² instead of π × (r²)!",
      },
      {
        name: "Arc Length & Sector Area",
        tier: "Extended",
        latex: "$$L_{\\text{arc}} = \\frac{\\theta}{360} \\times 2\\pi r \\qquad A_{\\text{sector}} = \\frac{\\theta}{360} \\times \\pi r^2$$",
        plainEquation: "Fraction of 360° × full circumference (arc) or × full area (sector)",
        symbols: [
          { symbol: "θ", meaning: "Central angle of the sector at O", unit: "degrees (°)" },
          { symbol: "r", meaning: "Radius of the circle", unit: "cm or m" },
        ],
        rearrangements: [
          "Perimeter of a sector = arc length + 2r",
          "Find θ from arc length: θ = (L ÷ 2πr) × 360°",
        ],
        whenToUse: "When working with a slice (sector) of a circle such as a 60°, 90°, or 120° slice.",
        workedMini: "Sector with r = 6 cm, θ = 60°: fraction = 60/360 = 1/6. Arc = (1/6)×12π = 2π cm. Area = (1/6)×36π = 6π cm².",
        trap: "Leaving out the two straight radii (+ 2r) when asked for the PERIMETER of a sector!",
      },
    ],
    mustMemorise: [
      {
        category: "Circle Parts (Zero Mix-Ups)",
        badge: "Exercise 3.8 Core",
        items: [
          { label: "Sector vs Segment", fact: "**Sector** = 2 radii + arc (pizza slice). **Segment** = straight chord + arc." },
          { label: "Major vs Minor", fact: "**Minor** = smaller half ($< 180^\\circ$); **Major** = larger half ($> 180^\\circ$)." },
          { label: "Tangent rule", fact: "Touches circle at **1 point only** and meets the radius at **$90^\\circ$**." },
          { label: "Concentric circles", fact: "Two or more circles sharing the **same centre $O$**." },
        ],
      },
      {
        category: "Circle Calculations & Constructions",
        badge: "100% Mark-Savers",
        items: [
          { label: "Radius first!", fact: "Always compute **$r = d \\div 2$** before $A = \\pi r^2$." },
          { label: "Semicircle perimeter", fact: "$\\pi r + 2r$ — NEVER forget the straight diameter!" },
          { label: "Construction arcs", fact: "**NEVER erase** intersecting compass arcs — they carry the [M1] method mark!" },
          { label: "Triangle inequality", fact: "Two shorter sides must add to **more than** the longest side, or arcs won't cross.", extended: true },
        ],
      },
    ],
    examPrep: [
      {
        tag: "Paper 2 · 2–3 Marks",
        pattern: "Identify/shade circle parts (minor segment, major sector, chord, tangent) or find exact C & A in terms of π",
        steps: [
          "Check whether the region touches the centre (sector) or is cut by a straight chord (segment).",
          "Halve diameter if given: $r = d \\div 2$.",
          "Compute $C = 2\\pi r$ or $A = \\pi r^2$ and follow exact-in-$\\pi$ or stated-$\\pi$ rounding instructions.",
        ],
        modelPhrase: "Radius r = 10 ÷ 2 = 5 m [B1]; Area = 3.142 × 5² = 78.55 [M1] = 78.6 m² (1 d.p.) [A1].",
        watchOut: "Check whether the question gives a specific value like $\\pi = 3.142$ instead of the calculator $\\pi$ button!",
        warmUp: {
          q: "A semicircle has radius $6\\text{ cm}$. Write its exact perimeter in terms of $\\pi$.",
          a: "Curved arc $= \\pi(6) = 6\\pi\\text{ cm}$ + straight diameter $= 12\\text{ cm} \\Rightarrow \\mathbf{(6\\pi + 12)\\text{ cm}}$.",
        },
      },
      {
        tag: "Paper 2 · 2–3 Marks",
        pattern: "Construct triangle ABC given 3 side lengths using ruler and compasses only",
        steps: [
          "Make a quick rough sketch labelling all 3 vertices and lengths.",
          "Rule the longest side (or use the pre-printed base line) accurately to the nearest mm.",
          "Swing accurate compass arcs from both endpoints, label the intersection, rule both sides, and KEEP the arcs!",
        ],
        modelPhrase: "Base BC drawn to 6.0 cm; visible intersecting compass arcs of 5.0 cm from B and 4.0 cm from C meeting at A.",
        watchOut: "Double-check which length goes from B and which goes from C — swapping AB and AC flips the triangle!",
        warmUp: {
          q: "You must construct triangle XYZ with XY = 7 cm, XZ = 5 cm, YZ = 6 cm on a pre-printed base XY. What compass radius goes at X, and what radius goes at Y?",
          a: "At **X**: radius **5 cm** (for XZ). At **Y**: radius **6 cm** (for YZ). Join where arcs cross to label Z!",
        },
      },
    ],
    chapterSummaryCard: {
      bigPicture:
        "Chapter 3 Part 2 completes geometry with **exact circle vocabulary**, **exact & rounded circle formulas** ($C = 2\\pi r$, $A = \\pi r^2$), and **hands-on ruler-and-compasses constructions** where visible arcs prove your method!",
      keyEquations: [
        "d = 2r · C = πd = 2πr",
        "A = πr² · Semicircle P = πr + 2r",
        "Arc = (θ/360) × 2πr · Sector = (θ/360) × πr²",
      ],
      lessonLinks: [
        { section: "3.5", title: "Circles", takeaway: "Master sector vs segment, chord vs tangent, halve d→r first, and add +2r on semicircle perimeters." },
        { section: "3.6", title: "Construction", takeaway: "Rough sketch → baseline → two intersecting compass arcs → rule sides & KEEP arcs visible." },
      ],
    },
    summaryRows: [
      { text: "Name and shade radius, diameter, circumference, chord, arc, sector, segment, and tangent accurately" },
      { text: "Distinguish minor vs major arcs, sectors, and segments, plus concentric circles" },
      { text: "Calculate circumference ($C = \\pi d = 2\\pi r$) and area ($A = \\pi r^2$) accurately without confusing diameter and radius" },
      { text: "Calculate semicircle perimeter ($\\pi r + 2r$) and exact answers in terms of $\\pi$" },
      { text: "Calculate arc length and sector area for a given central angle $\\theta$", extended: true },
      { text: "Construct triangles accurately given 3 side lengths (SSS) with ruler and compasses, leaving arcs clearly visible" },
    ],
  },
};
