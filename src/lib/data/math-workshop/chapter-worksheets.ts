import type { BioChapterWorksheet } from "@/lib/data/biology-workshop/types";
import {
  UNIT5_SCHOOL_WORKSHEET,
  unit5SchoolWorksheetPassage,
} from "./unit5-school-worksheet";

export { UNIT5_SCHOOL_WORKSHEET };
export type MathChapterWorksheet = BioChapterWorksheet;

export const MATH_CHAPTER_WORKSHEETS: MathChapterWorksheet[] = [
  {
    chapterNumber: 3,
    objectiveId: "math-ch3-angles",
    title: "Chapter 3 — Lines, Angles, Shapes, Circles & Construction (0580 Past-Paper Pack)",
    studyListPages: "Cambridge 3e · p. 70–106 (Ex 3.1–3.9)",
    syllabusCodes: "0580 · 4.1, 4.2, 4.6, 5.3 (Core & Extended)",
    sourceSummary:
      "High-yield Cambridge IGCSE 0580 Paper 2 (Non-Calculator) & Paper 4 geometry, polygons, circles, and construction patterns",
    recommendedMinutes: 40,
    examPatterns: [
      {
        title: "Parallel Lines + Formal Geometric Reason",
        frequency: "Very High (90%+)",
        marks: "2–4 marks",
        howToSpot: "Parallel arrowheads with a transversal and an instruction 'Give a geometrical reason for your answer'.",
        examinerTrap: "Writing 'Z-angles', 'F-angles', or 'C-angles' — Cambridge awards 0 marks! Always write alternate, corresponding, or co-interior angles.",
      },
      {
        title: "Find Number of Sides n of a Regular Polygon",
        frequency: "Very High (90%+)",
        marks: "2–3 marks",
        howToSpot: "Given one interior angle (e.g. 150°) or interior:exterior ratio and asked to find n.",
        examinerTrap: "Dividing 360° by the interior angle instead of subtracting from 180° first to get the exterior angle!",
      },
      {
        title: "Quadrilateral Symmetry & Diagonal Identification",
        frequency: "High (75%+)",
        marks: "1–3 marks",
        howToSpot: "'Name the quadrilateral with 2 lines of symmetry and diagonals bisecting at 90°'.",
        examinerTrap: "Saying a parallelogram has 2 lines of symmetry (it has 0!) or saying rectangle diagonals meet at 90°.",
      },
      {
        title: "Circles (Radius vs Diameter) & SSS Compass Construction",
        frequency: "High (75%+)",
        marks: "2–4 marks",
        howToSpot: "Given diameter and asked for area, semicircle perimeter, or SSS triangle construction.",
        examinerTrap: "Plugging diameter into πr², forgetting +2r on a semicircle perimeter, or erasing compass construction arcs!",
      },
    ],
    quickRules: [
      "Parallel lines: Corresponding = equal · Alternate = equal · Co-interior = sum to 180° (NEVER write Z/F/C!)",
      "Triangles sum to 180° · Exterior angle e = sum of 2 opposite interior angles · Quadrilaterals sum to 360°",
      "Polygons: Interior sum = (n − 2) × 180° · Exterior sum = 360° · Regular n = 360° ÷ (180° − int)",
      "Circles: r = d ÷ 2 first · C = πd = 2πr · A = πr² · Semicircle perimeter = πr + 2r · Keep ALL compass arcs visible!",
    ],
    mcqs: [
      {
        number: 1,
        paperCode: "0580/22/M/J · Pattern",
        sourceLabel: "Parallel lines formal reason",
        prompt: "Two parallel lines are cut by a transversal. Two interior angles lie on the SAME side of the transversal between the parallel lines. One is 116°. Which row gives the other angle and the valid Cambridge reason?",
        tableHeaders: ["Row", "Other angle", "Valid Cambridge reason"],
        options: [
          { letter: "A", text: "116° | Alternate angles are equal", cols: ["116°", "Alternate angles are equal"] },
          { letter: "B", text: "64° | C-angles add up to 180°", cols: ["64°", "C-angles add up to 180°"] },
          { letter: "C", text: "64° | Co-interior angles add up to 180°", cols: ["64°", "Co-interior angles add up to 180°"] },
          { letter: "D", text: "116° | Corresponding angles are equal", cols: ["116°", "Corresponding angles are equal"] },
        ],
        correct: "C",
        explanation: "Angles on the same side between parallel lines are co-interior (allied) angles summing to 180°, so 180° − 116° = 64°. Never write 'C-angles'!",
        deep: {
          inPlainEnglish: "Same side inside parallel lines = co-interior = add to 180 degrees, giving 64 degrees.",
          conceptFromZero: "Co-interior angles are supplementary (180 degrees), and Cambridge requires the formal word co-interior rather than C-angles.",
          steps: ["180 − 116 = 64 degrees.", "Eliminate B because 'C-angles' is rejected on mark schemes.", "Pick Row C."],
          whyRightAndWrong: "C has both the right value (64 degrees) and the exact Cambridge wording; B fails for informal C-angle slang.",
        },
      },
      {
        number: 2,
        paperCode: "0580/21/O/N · Pattern",
        sourceLabel: "Regular polygon sides n",
        prompt: "Each interior angle of a regular polygon is 150°. How many sides does the polygon have?",
        options: [
          { letter: "A", text: "10 sides" },
          { letter: "B", text: "12 sides" },
          { letter: "C", text: "15 sides" },
          { letter: "D", text: "18 sides" },
        ],
        correct: "B",
        explanation: "Exterior angle = 180° − 150° = 30°. Number of sides n = 360° ÷ 30° = 12 (a regular dodecagon).",
        deep: {
          inPlainEnglish: "Find exterior angle first (180 minus 150 equals 30), then divide 360 by 30 to get 12.",
          conceptFromZero: "Interior plus exterior equals 180 degrees, and all exterior angles of a convex polygon sum to 360 degrees.",
          steps: ["e = 180 − 150 = 30 degrees.", "n = 360 ÷ 30 = 12 sides."],
          whyRightAndWrong: "B is 12; A corresponds to 144 degrees, C to 156 degrees, and D to 160 degrees.",
        },
      },
      {
        number: 3,
        paperCode: "0580/23/M/J · Pattern",
        sourceLabel: "Quadrilateral symmetry matrix",
        prompt: "Which row correctly matches the quadrilateral to its lines of symmetry and whether its diagonals intersect at 90°?",
        tableHeaders: ["Row", "Quadrilateral", "Lines of symmetry", "Diagonals meet at 90°?"],
        options: [
          { letter: "A", text: "Parallelogram | 2 | No", cols: ["Parallelogram", "2", "No"] },
          { letter: "B", text: "Rectangle | 2 | Yes", cols: ["Rectangle", "2", "Yes"] },
          { letter: "C", text: "Rhombus | 2 | Yes", cols: ["Rhombus", "2", "Yes"] },
          { letter: "D", text: "Kite | 2 | Yes", cols: ["Kite", "2", "Yes"] },
        ],
        correct: "C",
        explanation: "A rhombus has 2 lines of symmetry (along its diagonals) AND its diagonals bisect each other at 90°.",
        deep: {
          inPlainEnglish: "Only a rhombus has 2 lines of symmetry AND perpendicular 90-degree diagonals.",
          conceptFromZero: "Parallelograms have 0 lines of symmetry, rectangles do not have 90-degree diagonals, and kites have only 1 line of symmetry.",
          steps: ["Eliminate A (parallelogram has 0 lines of symmetry).", "Eliminate B (rectangle diagonals are not perpendicular).", "Eliminate D (kite has 1 line of symmetry).", "C is exact."],
          whyRightAndWrong: "C matches both rhombus properties accurately.",
        },
      },
      {
        number: 4,
        paperCode: "0580/22/F/M · Pattern",
        sourceLabel: "Exterior angle of triangle",
        prompt: "In triangle PQR, PQ = PR and ∠QPR = 48°. Side QR is extended to point S. What is the exterior angle ∠PRS?",
        options: [
          { letter: "A", text: "66°" },
          { letter: "B", text: "96°" },
          { letter: "C", text: "114°" },
          { letter: "D", text: "132°" },
        ],
        correct: "C",
        explanation: "Base angles ∠PQR = ∠PRQ = (180° − 48°) ÷ 2 = 66°. Exterior angle ∠PRS = 180° − 66° = 114° (or 48° + 66° = 114°).",
        deep: {
          inPlainEnglish: "Base angles are 66 degrees each, so the exterior angle is 180 minus 66 equals 114 degrees.",
          conceptFromZero: "An isosceles triangle has equal angles opposite its equal sides, and interior plus exterior on a straight line sums to 180 degrees.",
          steps: ["Base angle = (180 − 48) ÷ 2 = 66 degrees.", "Exterior angle = 180 − 66 = 114 degrees."],
          whyRightAndWrong: "C is 114 degrees; A gives the interior base angle instead of the exterior angle.",
        },
      },
      {
        number: 5,
        paperCode: "0580/21/M/J · Pattern",
        sourceLabel: "Polygon interior sum",
        prompt: "What is the sum of the interior angles of a 9-sided polygon (nonagon)?",
        options: [
          { letter: "A", text: "1080°" },
          { letter: "B", text: "1260°" },
          { letter: "C", text: "1440°" },
          { letter: "D", text: "1620°" },
        ],
        correct: "B",
        explanation: "Interior angle sum = (n − 2) × 180° = (9 − 2) × 180° = 7 × 180° = 1260°.",
        deep: {
          inPlainEnglish: "Subtract 2 from 9 to get 7 triangles, then multiply 7 by 180 to get 1260 degrees.",
          conceptFromZero: "Every n-sided polygon splits from one vertex into n minus 2 triangles of 180 degrees each.",
          steps: ["n = 9.", "(9 − 2) × 180 = 7 × 180 = 1260 degrees."],
          whyRightAndWrong: "B is 1260 degrees; A is an octagon (8 sides), C is a decagon (10 sides), and D forgets to subtract 2.",
        },
      },
      {
        number: 6,
        paperCode: "0580/22/O/N · Pattern",
        sourceLabel: "Circle parts vocabulary",
        prompt: "Which row correctly identifies the circle regions bounded by (i) two radii and an arc, and (ii) a straight chord and an arc?",
        tableHeaders: ["Row", "Two radii + arc", "Straight chord + arc"],
        options: [
          { letter: "A", text: "Segment | Sector", cols: ["Segment", "Sector"] },
          { letter: "B", text: "Sector | Segment", cols: ["Sector", "Segment"] },
          { letter: "C", text: "Sector | Tangent", cols: ["Sector", "Tangent"] },
          { letter: "D", text: "Arc | Chord", cols: ["Arc", "Chord"] },
        ],
        correct: "B",
        explanation: "A sector is the pizza-slice region bounded by two radii and an arc; a segment is the region cut off by a straight chord and an arc.",
        deep: {
          inPlainEnglish: "Pizza slice equals sector; straight chord cut equals segment.",
          conceptFromZero: "A sector always reaches the centre O via two radii, while a segment is sliced off by a chord.",
          steps: ["Two radii + arc = Sector.", "Straight chord + arc = Segment.", "Pick Row B."],
          whyRightAndWrong: "B is exact; A reverses the two definitions.",
        },
      },
      {
        number: 7,
        paperCode: "0580/21/M/J · Pattern",
        sourceLabel: "Circle area from diameter",
        prompt: "A circular pond has a diameter of 12 m. What is its exact area in terms of π?",
        options: [
          { letter: "A", text: "12π m²" },
          { letter: "B", text: "24π m²" },
          { letter: "C", text: "36π m²" },
          { letter: "D", text: "144π m²" },
        ],
        correct: "C",
        explanation: "First halve the diameter: r = 12 ÷ 2 = 6 m. Then A = πr² = π × 6² = 36π m².",
        deep: {
          inPlainEnglish: "Radius is half of 12, which is 6, so area is pi times 6 squared equals 36 pi square metres.",
          conceptFromZero: "Always convert diameter to radius before substituting into area equals pi r squared.",
          steps: ["r = 12 ÷ 2 = 6 m.", "A = π × 6² = 36π m²."],
          whyRightAndWrong: "C is 36 pi; D is the classic trap of squaring the diameter (12 squared equals 144).",
        },
      },
      {
        number: 8,
        paperCode: "0580/23/O/N · Pattern",
        sourceLabel: "Semicircle perimeter & construction",
        prompt: "A semicircle has radius 5 cm. What is its exact total perimeter in terms of π?",
        options: [
          { letter: "A", text: "5π cm" },
          { letter: "B", text: "10π cm" },
          { letter: "C", text: "(5π + 10) cm" },
          { letter: "D", text: "(10π + 10) cm" },
        ],
        correct: "C",
        explanation: "A semicircle's perimeter includes BOTH the curved half-circumference (πr = 5π cm) AND the straight diameter (2r = 10 cm), giving (5π + 10) cm.",
        deep: {
          inPlainEnglish: "Curved half is 5 pi and the flat diameter edge is 10, so total perimeter is 5 pi plus 10 centimetres.",
          conceptFromZero: "Perimeter means the complete boundary around the closed shape, including straight edges.",
          steps: ["Curved arc = ½ × 2π(5) = 5π cm.", "Straight diameter = 2 × 5 = 10 cm.", "Total perimeter = (5π + 10) cm."],
          whyRightAndWrong: "C includes the flat diameter; A forgets the straight bottom edge.",
        },
      },
      {
        number: 9,
        paperCode: "0580/22/M/J · Pattern",
        sourceLabel: "Shared-edge regular polygons",
        prompt: "A regular hexagon and a square share one complete edge. What is the angle x in the gap between them at the shared vertex?",
        options: [
          { letter: "A", text: "120°" },
          { letter: "B", text: "135°" },
          { letter: "C", text: "150°" },
          { letter: "D", text: "210°" },
        ],
        correct: "C",
        explanation: "Interior angle of regular hexagon = 120°; square = 90°. Angles around a point sum to 360° ⇒ x = 360° − (120° + 90°) = 150°.",
        deep: {
          inPlainEnglish: "Add hexagon 120 degrees and square 90 degrees to get 210, then subtract from 360 to get 150 degrees.",
          conceptFromZero: "Angles meeting around a single shared vertex point always sum to 360 degrees.",
          steps: ["Hexagon interior = 180 − 60 = 120°.", "Square interior = 90°.", "Gap = 360 − (120 + 90) = 150°."],
          whyRightAndWrong: "C is 150 degrees; D is the sum of the two shapes instead of the gap.",
        },
      },
      {
        number: 10,
        paperCode: "0580/21/O/N · Pattern",
        sourceLabel: "SSS triangle construction condition",
        prompt: "Which set of three lengths CANNOT be constructed into a triangle using a ruler and pair of compasses?",
        options: [
          { letter: "A", text: "5 cm, 6 cm, 7 cm" },
          { letter: "B", text: "4 cm, 5 cm, 6 cm" },
          { letter: "C", text: "3 cm, 4 cm, 8 cm" },
          { letter: "D", text: "6 cm, 6 cm, 10 cm" },
        ],
        correct: "C",
        explanation: "3 cm + 4 cm = 7 cm < 8 cm, so compass arcs of 3 cm and 4 cm from the ends of an 8 cm base will never intersect (violates Triangle Inequality).",
        deep: {
          inPlainEnglish: "3 plus 4 is only 7, which is shorter than 8, so the two compass arcs can never reach each other.",
          conceptFromZero: "In every triangle, the sum of the two shorter sides must be strictly greater than the longest side.",
          steps: ["Check 3 + 4 = 7 < 8 → arcs cannot cross.", "All other options satisfy a + b > c."],
          whyRightAndWrong: "C fails the triangle inequality; A, B, and D all form valid triangles.",
        },
      },
    ],
    structured: [
      {
        number: 1,
        paperCode: "0580/22/M/J · Pattern",
        title: "Parallel Lines, Algebraic Angles & Geometric Reasoning",
        totalMarks: 7,
        stem: "Straight lines AB and CD are parallel. A transversal cuts AB at P and CD at Q so that a pair of co-interior angles measure (2x + 15)° and (3x − 35)°. A third line from P forms an isosceles triangle PQR with PQ = PR.",
        parts: [
          {
            label: "(a)",
            commandWord: "CALCULATE",
            marks: 3,
            prompt: "Calculate the value of x, giving the geometric reason for your equation.",
            markScheme: [
              "[B1] States formal reason: co-interior angles add up to 180°",
              "[M1] Sets up equation (2x + 15) + (3x − 35) = 180 ⇒ 5x − 20 = 180",
              "[A1] Solves accurately: x = 40",
            ],
            finalAnswer: "Co-interior angles sum to 180°; 5x − 20 = 180 ⇒ x = 40",
            deep: {
              inPlainEnglish: "Add both co-interior expressions to 180 degrees, simplify to 5x minus 20 equals 180, and solve x equals 40.",
              conceptFromZero: "Co-interior angles between parallel lines always sum to 180 degrees.",
              steps: ["Write reason: co-interior angles add up to 180°.", "(2x + 15) + (3x − 35) = 180.", "5x = 200 ⇒ x = 40."],
              watchOut: "Never write 'C-angles' as your reason — write 'co-interior angles add up to 180°'!",
            },
          },
          {
            label: "(b)",
            commandWord: "CALCULATE",
            marks: 2,
            prompt: "Find the acute angle ∠PQD formed by the transversal with CD.",
            markScheme: [
              "[M1] Substitutes x = 40 into (3x − 35) or (2x + 15)",
              "[A1] Obtains 85° (acute; note obtuse partner is 95°)",
            ],
            finalAnswer: "3(40) − 35 = 85°",
            deep: {
              inPlainEnglish: "Plug x equals 40 into both expressions: 95 degrees and 85 degrees, so the acute angle is 85 degrees.",
              conceptFromZero: "An acute angle is strictly less than 90 degrees.",
              steps: ["2(40) + 15 = 95° (obtuse).", "3(40) − 35 = 85° (acute).", "Check: 95 + 85 = 180°."],
              watchOut: "Check whether the question asks for the acute or obtuse angle before writing your final line!",
            },
          },
          {
            label: "(c)",
            commandWord: "CALCULATE",
            marks: 2,
            prompt: "If ∠QPR = 50° inside isosceles triangle PQR (where PQ = PR), calculate ∠PQR.",
            markScheme: [
              "[M1] Uses (180 − 50) ÷ 2 for equal base angles of isosceles triangle",
              "[A1] ∠PQR = 65°",
            ],
            finalAnswer: "∠PQR = 65°",
            deep: {
              inPlainEnglish: "Subtract the 50-degree apex angle from 180 and divide by 2 to get 65 degrees.",
              conceptFromZero: "Equal sides PQ and PR mean the angles opposite them (∠PQR and ∠PRQ) are equal.",
              steps: ["180 − 50 = 130°.", "130 ÷ 2 = 65°."],
              watchOut: "Always confirm which two sides are equal before dividing by 2!",
            },
          },
        ],
      },
      {
        number: 2,
        paperCode: "0580/42/O/N · Pattern",
        title: "Regular & Irregular Polygons (Exterior Shortcut + Proof)",
        totalMarks: 7,
        stem: "Polygons are tested in both regular and irregular forms on Cambridge Paper 2 and Paper 4.",
        parts: [
          {
            label: "(a)",
            commandWord: "CALCULATE",
            marks: 2,
            prompt: "Each interior angle of a regular polygon is 162°. Calculate the number of sides n.",
            markScheme: [
              "[M1] Exterior angle = 180° − 162° = 18°",
              "[A1] n = 360° ÷ 18° = 20 sides",
            ],
            finalAnswer: "20 sides",
            deep: {
              inPlainEnglish: "Exterior angle is 180 minus 162 equals 18 degrees, then 360 divided by 18 gives 20 sides.",
              conceptFromZero: "For any regular polygon, exterior angle equals 360 divided by n.",
              steps: ["e = 180 − 162 = 18°.", "n = 360 ÷ 18 = 20."],
              watchOut: "Never divide 360 directly by 162!",
            },
          },
          {
            label: "(b)",
            commandWord: "EXPLAIN",
            marks: 2,
            prompt: "Explain why a regular polygon CANNOT have an interior angle of 145°.",
            markScheme: [
              "[M1] Finds exterior angle 180° − 145° = 35° and tests 360 ÷ 35",
              "[A1] 360 ÷ 35 = 10.285... which is not an integer / whole number of sides",
            ],
            finalAnswer: "Exterior = 35°; 360 ÷ 35 = 10.29..., which is not an integer, so no such regular polygon exists.",
            deep: {
              inPlainEnglish: "Exterior angle is 35 degrees, and 35 does not divide evenly into 360, so n is not a whole number.",
              conceptFromZero: "A polygon must have a whole-number count of sides n.",
              steps: ["e = 180 − 145 = 35°.", "360 ÷ 35 = 10.285... (not an integer)."],
              watchOut: "Always show the division 360 ÷ 35 explicitly to earn the method mark!",
            },
          },
          {
            label: "(c)",
            commandWord: "CALCULATE",
            marks: 3,
            prompt: "An irregular pentagon has interior angles 95°, 110°, 125°, x°, and 2x°. Calculate x.",
            markScheme: [
              "[B1] Interior angle sum of pentagon = (5 − 2) × 180° = 540°",
              "[M1] Forms equation 330 + 3x = 540",
              "[A1] x = 70°",
            ],
            finalAnswer: "x = 70°",
            deep: {
              inPlainEnglish: "A pentagon's angles sum to 540 degrees; subtracting 330 leaves 3x equals 210, so x equals 70 degrees.",
              conceptFromZero: "Sum of interior angles of any n-sided polygon is (n minus 2) times 180 degrees.",
              steps: ["Sum = 3 × 180 = 540°.", "95 + 110 + 125 = 330°.", "3x = 540 − 330 = 210 ⇒ x = 70°."],
              watchOut: "Do not divide 540 by 5 — this pentagon is irregular!",
            },
          },
        ],
      },
      {
        number: 3,
        paperCode: "0580/21/M/J · Pattern",
        title: "Circles, Sectors & Ruler-and-Compasses Construction",
        totalMarks: 7,
        stem: "A circular running track surrounds a circular grass pitch of diameter 14 m. Take π = 3.142 where a decimal is requested.",
        parts: [
          {
            label: "(a)",
            commandWord: "CALCULATE",
            marks: 3,
            prompt: "Calculate the area of the circular grass pitch to 1 decimal place using π = 3.142.",
            markScheme: [
              "[B1] Halves diameter: r = 14 ÷ 2 = 7 m",
              "[M1] Area = 3.142 × 7² = 3.142 × 49",
              "[A1] 153.958 → 154.0 m² (1 d.p.)",
            ],
            finalAnswer: "154.0 m²",
            deep: {
              inPlainEnglish: "Halve diameter 14 to get radius 7, square 7 to get 49, and multiply by 3.142 to get 154.0 square metres.",
              conceptFromZero: "Area of a circle equals pi times radius squared.",
              steps: ["r = 7 m.", "A = 3.142 × 49 = 153.958.", "Round to 1 d.p.: 154.0 m²."],
              watchOut: "Include the trailing '.0' when rounding 153.958 to 1 decimal place!",
            },
          },
          {
            label: "(b)",
            commandWord: "CALCULATE",
            marks: 2,
            prompt: "Find the exact arc length (in terms of π) of a 90° sector of this circle.",
            markScheme: [
              "[M1] Arc length = (90 ÷ 360) × 2 × π × 7 = ¼ × 14π",
              "[A1] 3.5π m (or 7π/2 m)",
            ],
            finalAnswer: "3.5π m (or 7/2 π m)",
            deep: {
              inPlainEnglish: "90 degrees is one quarter of 360, so arc length is one quarter of 14 pi, which is 3.5 pi metres.",
              conceptFromZero: "Arc length is the fraction theta over 360 multiplied by the full circumference.",
              steps: ["Full C = 14π m.", "Quarter turn = 14π ÷ 4 = 3.5π m."],
              watchOut: "Leave your answer in terms of π when asked for an exact value!",
            },
          },
          {
            label: "(c)",
            commandWord: "EXPLAIN",
            marks: 2,
            prompt: "A student constructs triangle ABC (BC = 6 cm, AB = 5 cm, AC = 4 cm) using ruler and compasses, then erases the compass arcs. Explain why they lose marks and state how they should draw vertex A.",
            markScheme: [
              "[B1] Compasses arcs prove geometric construction method and carry a method mark [M1] — erasing them forfeits proof",
              "[B1] Draw 5 cm arc from B and 4 cm arc from C; label their intersection as A and leave arcs visible",
            ],
            finalAnswer: "Erasing compass arcs removes proof of construction and loses the method mark. Keep visible intersecting arcs of 5 cm from B and 4 cm from C meeting at A.",
            deep: {
              inPlainEnglish: "Examiners check visible intersecting compass arcs for method marks, so never erase them.",
              conceptFromZero: "SSS construction locates the unique intersection of two circular arcs centred at B and C.",
              steps: ["Rule base BC = 6 cm.", "Draw 5 cm arc from B and 4 cm arc from C.", "Keep crossing arcs visible and join A to B and C."],
              watchOut: "Make sure the 5 cm arc comes from B (for AB) and the 4 cm arc comes from C (for AC)!",
            },
          },
        ],
      },
      {
        number: 4,
        paperCode: "0580/42/M/J · Pattern",
        title: "Quadrilaterals, Kite Symmetry & Regular Polygon Tessellation",
        totalMarks: 7,
        stem: "Use exact quadrilateral and regular polygon properties to answer all three parts.",
        parts: [
          {
            label: "(a)",
            commandWord: "CALCULATE",
            marks: 3,
            prompt: "A kite ABCD has AB = AD and CB = CD, with ∠BAD = 74° and ∠BCD = 42°. Calculate ∠ABC.",
            markScheme: [
              "[B1] Uses kite symmetry: ∠ABC = ∠ADC = x",
              "[M1] Forms quadrilateral sum equation: 74 + 42 + 2x = 360 ⇒ 2x = 244",
              "[A1] ∠ABC = 122°",
            ],
            finalAnswer: "∠ABC = 122°",
            deep: {
              inPlainEnglish: "Subtract 74 plus 42 equals 116 from 360 to get 244, then divide by 2 for the two equal symmetric angles to get 122 degrees.",
              conceptFromZero: "A kite has one line of symmetry making one pair of opposite angles equal, and all four angles sum to 360 degrees.",
              steps: ["74 + 42 = 116°.", "360 − 116 = 244°.", "244 ÷ 2 = 122°."],
              watchOut: "Only ONE pair of opposite angles in a kite is equal — the pair between the unequal sides!",
            },
          },
          {
            label: "(b)",
            commandWord: "STATE",
            marks: 2,
            prompt: "Name the quadrilateral that has 0 lines of symmetry, rotational symmetry of order 2, and opposite sides parallel. Then name the ONLY three quadrilaterals whose diagonals meet at 90°.",
            markScheme: [
              "[B1] Parallelogram",
              "[B1] Square, rhombus, and kite",
            ],
            finalAnswer: "Parallelogram  ·  Square, rhombus, and kite",
            deep: {
              inPlainEnglish: "A general parallelogram has 0 symmetry lines with rotational order 2; only square, rhombus, and kite have 90-degree diagonals.",
              conceptFromZero: "Knowing exact symmetry and diagonal traits solves classic Paper 2 quadrilateral identification questions.",
              steps: ["0 lines + order 2 rotation → Parallelogram.", "Perpendicular diagonals → Square, rhombus, kite."],
              watchOut: "Never include rectangle in the 90°-diagonal list!",
            },
          },
          {
            label: "(c)",
            commandWord: "CALCULATE",
            marks: 2,
            prompt: "The interior angle of a regular polygon is 4 times its exterior angle. Calculate the number of sides n.",
            markScheme: [
              "[M1] Ratio 4:1 ⇒ 5 parts = 180° ⇒ exterior angle e = 36°",
              "[A1] n = 360° ÷ 36° = 10 sides (regular decagon)",
            ],
            finalAnswer: "10 sides",
            deep: {
              inPlainEnglish: "Interior plus exterior is 5 parts equal to 180 degrees, so exterior is 36 degrees and 360 divided by 36 equals 10 sides.",
              conceptFromZero: "Interior and exterior angles at any vertex always sum to 180 degrees.",
              steps: ["4e + e = 180 ⇒ 5e = 180 ⇒ e = 36°.", "n = 360 ÷ 36 = 10 sides."],
              watchOut: "Don't divide 360 by 4 — split 180° into 4 + 1 = 5 parts first!",
            },
          },
        ],
      },
    ],
  },
  {
    chapterNumber: 5,
    objectiveId: "math-ch5-fractions",
    title: "Chapter 5 — Fractions, Percentages & Standard Form (0580 Past-Paper Pack)",
    studyListPages: "Cambridge 3e · p. 149–179 (Ex 5.1–5.14)",
    syllabusCodes: "0580 · 1.4, 1.6, 1.8, 1.13 (Core & Extended)",
    sourceSummary:
      "High-yield Cambridge IGCSE 0580 Paper 2 Non-Calculator fraction proofs, reverse percentages, and standard-form operations",
    recommendedMinutes: 45,
    examPatterns: [
      {
        title: "Non-Calculator 'Show That' Mixed-Number Arithmetic",
        frequency: "Core Guaranteed",
        marks: "3 marks",
        howToSpot: "'Without using a calculator, work out 2¼ ÷ 1⅞. Show all your working.'",
        examinerTrap: "Skipping improper-fraction or reciprocal/LCD intermediate lines — all 3 marks require explicit steps!",
      },
      {
        title: "Reverse Percentage (Extended)",
        frequency: "Very High (90%+)",
        marks: "3 marks",
        howToSpot: "'After a 15% discount / 20% increase, the NEW price is $X. Find the ORIGINAL price.'",
        examinerTrap: "Taking 15% of the sale price and adding it back instead of dividing by 0.85!",
      },
      {
        title: "Standard Form Non-Calculator Multiply/Divide + Re-Normalise",
        frequency: "Very High (90%+)",
        marks: "2–3 marks",
        howToSpot: "(5 × 10⁴) × (7 × 10³) or (2.4 × 10⁵) ÷ (8 × 10⁻²) — raw A falls outside 1 ≤ A < 10.",
        examinerTrap: "Leaving 35 × 10⁷ un-normalised, or shifting a negative power the wrong way (0.3 × 10⁻⁵ ≠ 3 × 10⁻⁴)!",
      },
      {
        title: "Standard Form Non-Calculator Addition / Subtraction",
        frequency: "High (75%+)",
        marks: "2 marks",
        howToSpot: "(3.1 × 10⁻⁴) + (2.7 × 10⁻²) without a calculator.",
        examinerTrap: "Adding exponents together (10⁴ + 10³ ≠ 10⁷!) — match both terms to the same power of 10 first!",
      },
    ],
    quickRules: [
      "Fractions Line 1: Mixed → Improper ALWAYS · +/− needs LCD (tops only) · × cross-cancels · ÷ = Keep–Flip–Change",
      "% Change = (change ÷ ORIGINAL) × 100% · Multipliers: +p% → 1+p/100, −p% → 1−p/100",
      "Reverse % (Extended): Original = New ÷ Multiplier (check answer by multiplying back!)",
      "Standard Form: A × 10ⁿ (1 ≤ A < 10) · Seesaw fix: (3.5×10¹)×10⁷ = 3.5×10⁸ · NEVER write calculator 'E'!",
    ],
    mcqs: [
      {
        number: 1,
        paperCode: "0580/22/M/J · Pattern",
        sourceLabel: "Mixed-number division (Non-Calc)",
        prompt: "Without a calculator, what is the exact value of 1¾ ÷ 7/8?",
        options: [
          { letter: "A", text: "1/2" },
          { letter: "B", text: "49/32" },
          { letter: "C", text: "2" },
          { letter: "D", text: "7/2" },
        ],
        correct: "C",
        explanation: "Convert 1¾ = 7/4. Keep–Flip–Change: (7/4) × (8/7) = 56/28 = 2.",
        deep: {
          inPlainEnglish: "1 and three quarters is 7 over 4; flip 7 over 8 to 8 over 7 and multiply to get 2.",
          conceptFromZero: "Dividing by a fraction means multiplying by its reciprocal after converting mixed numbers to improper fractions.",
          steps: ["1¾ = 7/4.", "7/4 ÷ 7/8 = 7/4 × 8/7.", "Cancel 7 with 7 and 8 ÷ 4 = 2."],
          whyRightAndWrong: "C is 2; B multiplied without flipping the second fraction.",
        },
      },
      {
        number: 2,
        paperCode: "0580/21/O/N · Pattern",
        sourceLabel: "Fraction subtraction (Non-Calc)",
        prompt: "Evaluate 2⅓ − 1¾ without a calculator.",
        options: [
          { letter: "A", text: "7/12" },
          { letter: "B", text: "1 5/12" },
          { letter: "C", text: "1/2" },
          { letter: "D", text: "11/12" },
        ],
        correct: "A",
        explanation: "Convert to improper fractions: 7/3 − 7/4 = 28/12 − 21/12 = 7/12.",
        deep: {
          inPlainEnglish: "7 over 3 minus 7 over 4 equals 28 twelfths minus 21 twelfths, which is 7 twelfths.",
          conceptFromZero: "Converting mixed numbers to improper fractions first avoids borrowing errors.",
          steps: ["2⅓ = 7/3; 1¾ = 7/4.", "LCD = 12 → 28/12 − 21/12.", "28 − 21 = 7 → 7/12."],
          whyRightAndWrong: "A is 7/12; B made a whole-number borrowing slip.",
        },
      },
      {
        number: 3,
        paperCode: "0580/23/M/J · Pattern",
        sourceLabel: "Percentage decrease base",
        prompt: "A jacket's price decreases from $80 to $68. What is the percentage decrease?",
        options: [
          { letter: "A", text: "12%" },
          { letter: "B", text: "15%" },
          { letter: "C", text: "17.6%" },
          { letter: "D", text: "85%" },
        ],
        correct: "B",
        explanation: "Percentage decrease = (change ÷ original) × 100% = ((80 − 68) ÷ 80) × 100% = (12 ÷ 80) × 100% = 15%.",
        deep: {
          inPlainEnglish: "The drop is 12 dollars out of the original 80 dollars, and 12 over 80 times 100 is 15 percent.",
          conceptFromZero: "Percentage change always divides by the original starting value.",
          steps: ["Change = 80 − 68 = $12.", "(12 ÷ 80) × 100% = (3 ÷ 20) × 100% = 15%."],
          whyRightAndWrong: "B is 15%; C mistakenly divided by the new price ($68) instead of $80.",
        },
      },
      {
        number: 4,
        paperCode: "0580/22/O/N · Pattern",
        sourceLabel: "Reverse percentage (Extended)",
        prompt: "In a 20% off sale, a laptop costs $480. What was its original price before the sale?",
        options: [
          { letter: "A", text: "$576" },
          { letter: "B", text: "$580" },
          { letter: "C", text: "$600" },
          { letter: "D", text: "$620" },
        ],
        correct: "C",
        explanation: "$480 represents 80% (0.80) of the original price. Original = $480 ÷ 0.80 = $600.",
        deep: {
          inPlainEnglish: "80 percent is 480 dollars, so divide 480 by 0.80 to get 600 dollars.",
          conceptFromZero: "Reverse percentages divide the new price by the multiplier rather than adding a percentage of the sale price.",
          steps: ["Multiplier for 20% off = 1 − 0.20 = 0.80.", "Original = 480 ÷ 0.80 = $600.", "Check: 20% of 600 = 120; 600 − 120 = 480 ✓."],
          whyRightAndWrong: "C is $600; A ($576) is the classic trap of adding 20% of $480.",
        },
      },
      {
        number: 5,
        paperCode: "0580/21/F/M · Pattern",
        sourceLabel: "Successive percentage changes",
        prompt: "A share price increases by 50% in January and then decreases by 50% in February. What is the overall percentage change?",
        options: [
          { letter: "A", text: "0% (no change)" },
          { letter: "B", text: "25% decrease" },
          { letter: "C", text: "25% increase" },
          { letter: "D", text: "50% decrease" },
        ],
        correct: "B",
        explanation: "Combine multipliers: 1.50 × 0.50 = 0.75, which is 75% of the original — a net 25% decrease!",
        deep: {
          inPlainEnglish: "Multiply 1.50 by 0.50 to get 0.75, which is 25 percent below 100 percent.",
          conceptFromZero: "The second 50 percent drop acts on the larger 150 percent value, removing 75 percent of the original.",
          steps: ["Multiplier 1 = 1.50; Multiplier 2 = 0.50.", "1.50 × 0.50 = 0.75.", "100% − 75% = 25% decrease."],
          whyRightAndWrong: "B is exact; A falls for the intuition trap that +50% and −50% cancel out.",
        },
      },
      {
        number: 6,
        paperCode: "0580/22/M/J · Pattern",
        sourceLabel: "Standard form conversion & ordering",
        prompt: "Which row correctly writes 0.00042 in standard form AND identifies the LARGEST number among 3.1×10⁻⁴, 2.7×10⁻², and 9.9×10⁻³?",
        tableHeaders: ["Row", "0.00042 in standard form", "Largest number"],
        options: [
          { letter: "A", text: "4.2 × 10⁻⁴ | 2.7 × 10⁻²", cols: ["4.2 × 10⁻⁴", "2.7 × 10⁻²"] },
          { letter: "B", text: "4.2 × 10⁻⁴ | 9.9 × 10⁻³", cols: ["4.2 × 10⁻⁴", "9.9 × 10⁻³"] },
          { letter: "C", text: "4.2 × 10⁻³ | 3.1 × 10⁻⁴", cols: ["4.2 × 10⁻³", "3.1 × 10⁻⁴"] },
          { letter: "D", text: "42 × 10⁻⁵ | 2.7 × 10⁻²", cols: ["42 × 10⁻⁵", "2.7 × 10⁻²"] },
        ],
        correct: "A",
        explanation: "In 0.00042, the digit 4 is in the 4th decimal place ⇒ 4.2 × 10⁻⁴. Comparing exponents: −2 > −3 > −4, so 2.7 × 10⁻² (0.027) is largest!",
        deep: {
          inPlainEnglish: "4 is fourth after the decimal point so 4.2 times 10 to the minus 4, and minus 2 is the biggest exponent.",
          conceptFromZero: "Always compare exponents first when ordering standard form; less negative powers are larger.",
          steps: ["0.00042 = 4.2 × 10⁻⁴.", "Compare powers: −2 > −3 > −4 ⇒ 2.7 × 10⁻² is largest.", "Pick Row A."],
          whyRightAndWrong: "A is exact; D fails 1 ≤ A < 10 and B compares front digits instead of exponents.",
        },
      },
      {
        number: 7,
        paperCode: "0580/21/O/N · Pattern",
        sourceLabel: "Standard form multiply & re-normalise",
        prompt: "Without a calculator, evaluate (5 × 10⁴) × (7 × 10³) in standard form.",
        options: [
          { letter: "A", text: "35 × 10⁷" },
          { letter: "B", text: "3.5 × 10⁶" },
          { letter: "C", text: "3.5 × 10⁸" },
          { letter: "D", text: "3.5 × 10¹²" },
        ],
        correct: "C",
        explanation: "5 × 7 = 35 and 10⁴ × 10³ = 10⁷, giving 35 × 10⁷ = (3.5 × 10¹) × 10⁷ = 3.5 × 10⁸.",
        deep: {
          inPlainEnglish: "35 times 10 to the 7 re-normalises to 3.5 times 10 to the 8.",
          conceptFromZero: "Multiply front numbers, add exponents, then rewrite any front number outside 1 to 10.",
          steps: ["5 × 7 = 35; 4 + 3 = 7 → 35 × 10⁷.", "Replace 35 with 3.5 × 10¹.", "3.5 × 10¹⁺⁷ = 3.5 × 10⁸."],
          whyRightAndWrong: "C is normalised standard form; A forgets to re-normalise and B shifts the exponent the wrong way.",
        },
      },
      {
        number: 8,
        paperCode: "0580/23/M/J · Pattern",
        sourceLabel: "Standard form negative-power re-normalise",
        prompt: "Without a calculator, evaluate (2.4 × 10⁻⁴) ÷ (8 × 10²) in standard form.",
        options: [
          { letter: "A", text: "0.3 × 10⁻⁶" },
          { letter: "B", text: "3 × 10⁻⁵" },
          { letter: "C", text: "3 × 10⁻⁷" },
          { letter: "D", text: "3 × 10⁻³" },
        ],
        correct: "C",
        explanation: "(2.4 ÷ 8) × 10⁻⁴⁻² = 0.3 × 10⁻⁶ = (3 × 10⁻¹) × 10⁻⁶ = 3 × 10⁻⁷.",
        deep: {
          inPlainEnglish: "0.3 times 10 to the minus 6 becomes 3 times 10 to the minus 1 times 10 to the minus 6, giving 3 times 10 to the minus 7.",
          conceptFromZero: "When the front number gets 10 times bigger (0.3 to 3), the exponent drops by 1 (minus 6 minus 1 equals minus 7).",
          steps: ["2.4 ÷ 8 = 0.3; −4 − 2 = −6 → 0.3 × 10⁻⁶.", "0.3 = 3 × 10⁻¹.", "(3 × 10⁻¹) × 10⁻⁶ = 3 × 10⁻⁷."],
          whyRightAndWrong: "C is exact; B shifts the negative exponent in the wrong direction.",
        },
      },
      {
        number: 9,
        paperCode: "0580/22/O/N · Pattern",
        sourceLabel: "Standard form addition (Non-Calc)",
        prompt: "Without a calculator, evaluate (3 × 10⁴) + (4 × 10³) in standard form.",
        options: [
          { letter: "A", text: "7 × 10⁷" },
          { letter: "B", text: "3.4 × 10⁴" },
          { letter: "C", text: "3.4 × 10⁷" },
          { letter: "D", text: "7 × 10⁴" },
        ],
        correct: "B",
        explanation: "Match both to 10⁴: (3 × 10⁴) + (0.4 × 10⁴) = 3.4 × 10⁴ (check: 30,000 + 4,000 = 34,000).",
        deep: {
          inPlainEnglish: "30,000 plus 4,000 equals 34,000, which is 3.4 times 10 to the 4.",
          conceptFromZero: "Never add powers of 10 during addition — match the larger power first.",
          steps: ["Rewrite 4 × 10³ = 0.4 × 10⁴.", "(3 + 0.4) × 10⁴ = 3.4 × 10⁴."],
          whyRightAndWrong: "B is exact; A and C illegally added exponents during addition.",
        },
      },
      {
        number: 10,
        paperCode: "0580/21/M/J · Pattern",
        sourceLabel: "Expressing same-unit fraction/percentage",
        prompt: "Express 45 minutes as a percentage of 2 hours and 30 minutes.",
        options: [
          { letter: "A", text: "18%" },
          { letter: "B", text: "22.5%" },
          { letter: "C", text: "30%" },
          { letter: "D", text: "37.5%" },
        ],
        correct: "C",
        explanation: "Convert both to minutes first: 2 hours 30 minutes = 150 minutes. (45 ÷ 150) × 100% = (3 ÷ 10) × 100% = 30%.",
        deep: {
          inPlainEnglish: "Convert 2 hours 30 minutes to 150 minutes; 45 divided by 150 simplifies to 3 tenths, which is 30 percent.",
          conceptFromZero: "Always match units before forming a fraction or percentage.",
          steps: ["2 h 30 min = 150 min.", "45/150 = 3/10 = 30%."],
          whyRightAndWrong: "C is 30%; dividing 45 by 2.30 without converting units gives a wrong answer.",
        },
      },
    ],
    structured: [
      {
        number: 1,
        paperCode: "0580/22/M/J · Pattern",
        title: "Non-Calculator Mixed Fractions & Clearing Decimals (Show That)",
        totalMarks: 7,
        stem: "Do NOT use a calculator in this question. You must show every intermediate step clearly.",
        parts: [
          {
            label: "(a)",
            commandWord: "SHOW",
            marks: 3,
            prompt: "Show clearly that 2¼ ÷ 1⅞ = 1⅕.",
            markScheme: [
              "[M1] Converts both to improper fractions: 9/4 and 15/8",
              "[M1] Multiplies by reciprocal: 9/4 × 8/15 (showing cross-cancelling or 72/60)",
              "[A1] Simplifies cleanly to 6/5 = 1⅕",
            ],
            finalAnswer: "9/4 ÷ 15/8 = 9/4 × 8/15 = 72/60 = 6/5 = 1⅕",
            deep: {
              inPlainEnglish: "Turn into improper fractions 9/4 and 15/8, flip to multiply 9/4 by 8/15, cancel to 6/5, and write 1 and 1/5.",
              conceptFromZero: "Show-that questions award all marks for explicit intermediate steps.",
              steps: ["2¼ = 9/4 and 1⅞ = 15/8.", "9/4 × 8/15 = 3/1 × 2/5 = 6/5.", "6/5 = 1⅕."],
              watchOut: "Never skip writing 9/4 × 8/15 — jumping straight to 1⅕ scores 0/3!",
            },
          },
          {
            label: "(b)",
            commandWord: "CALCULATE",
            marks: 2,
            prompt: "Work out 3⅓ − 1⅚, giving your answer as a mixed number in its simplest form.",
            markScheme: [
              "[M1] Converts to improper fractions over LCD 6: 20/6 − 11/6",
              "[A1] 9/6 = 3/2 = 1½",
            ],
            finalAnswer: "1½",
            deep: {
              inPlainEnglish: "10 over 3 minus 11 over 6 equals 20 sixths minus 11 sixths, which is 9 sixths or 1 and a half.",
              conceptFromZero: "Always use the lowest common denominator for fraction subtraction.",
              steps: ["3⅓ = 10/3 = 20/6; 1⅚ = 11/6.", "20/6 − 11/6 = 9/6 = 3/2 = 1½."],
              watchOut: "Always simplify 9/6 down to 3/2 and write as mixed number 1½!",
            },
          },
          {
            label: "(c)",
            commandWord: "SIMPLIFY",
            marks: 2,
            prompt: "Express 0.45 / 0.12 as a mixed number in its lowest terms.",
            markScheme: [
              "[M1] Clears decimals by × 100: 45/12",
              "[A1] Divides by HCF 3: 15/4 = 3¾",
            ],
            finalAnswer: "3¾",
            deep: {
              inPlainEnglish: "Multiply top and bottom by 100 to get 45 over 12, divide by 3 to get 15 over 4, which is 3 and three quarters.",
              conceptFromZero: "Multiplying numerator and denominator by the same power of 10 clears decimals without changing value.",
              steps: ["0.45/0.12 = 45/12.", "Divide by 3 → 15/4 = 3¾."],
              watchOut: "Multiply BOTH numerator and denominator by the SAME power of 10!",
            },
          },
        ],
      },
      {
        number: 2,
        paperCode: "0580/42/O/N · Pattern",
        title: "Percentage Change, Multipliers & Reverse Percentages (Extended)",
        totalMarks: 7,
        stem: "A sports shop adjusts prices across two seasonal sales.",
        parts: [
          {
            label: "(a)",
            commandWord: "CALCULATE",
            marks: 3,
            prompt: "A bike is sold for 276 riyals after a 15% profit on cost price. Calculate the original cost price.",
            markScheme: [
              "[B1] Recognises 276 represents 115% (multiplier 1.15)",
              "[M1] Computes Original = 276 ÷ 1.15",
              "[A1] 240 riyals",
            ],
            finalAnswer: "240 riyals",
            deep: {
              inPlainEnglish: "276 is 115 percent of the cost price, so divide 276 by 1.15 to get 240 riyals.",
              conceptFromZero: "Cost price is always 100 percent; a 15 percent profit gives 115 percent.",
              steps: ["115% = 1.15.", "Cost price = 276 ÷ 1.15 = 240 riyals.", "Check: 240 × 1.15 = 276 ✓."],
              watchOut: "Do NOT subtract 15% of 276 (which gives 234.60 — wrong!).",
            },
          },
          {
            label: "(b)",
            commandWord: "CALCULATE",
            marks: 2,
            prompt: "In a winter clearance, a $120 coat is first reduced by 20%, and then the sale price is reduced by a further 10%. Find the final price.",
            markScheme: [
              "[M1] Uses successive multipliers: 120 × 0.80 × 0.90 (or 120 × 0.72)",
              "[A1] $86.40",
            ],
            finalAnswer: "$86.40",
            deep: {
              inPlainEnglish: "Multiply 120 by 0.80 to get 96 dollars, then multiply 96 by 0.90 to get 86 dollars and 40 cents.",
              conceptFromZero: "Successive percentage changes multiply their decimal multipliers — they do NOT simply add percentages.",
              steps: ["120 × 0.80 = $96.", "96 × 0.90 = $86.40 (overall 28% off, NOT 30%!)."],
              watchOut: "Never add 20% + 10% = 30% (which would wrongly give $84)!",
            },
          },
          {
            label: "(c)",
            commandWord: "CALCULATE",
            marks: 2,
            prompt: "The mass of a sample decreases from 0.32 kg to 0.18 kg. Calculate the percentage decrease.",
            markScheme: [
              "[M1] ((0.32 − 0.18) ÷ 0.32) × 100% = (0.14 ÷ 0.32) × 100%",
              "[A1] 43.75% (accept 43.8% to 3 s.f.)",
            ],
            finalAnswer: "43.75% (or 43.8%)",
            deep: {
              inPlainEnglish: "Drop is 0.14 divided by original 0.32 times 100, giving 43.75 percent.",
              conceptFromZero: "Percentage decrease always divides by the starting value 0.32.",
              steps: ["Change = 0.32 − 0.18 = 0.14 kg.", "(0.14 ÷ 0.32) × 100 = 43.75%."],
              watchOut: "Always divide by 0.32 (original), never by 0.18 (final)!",
            },
          },
        ],
      },
      {
        number: 3,
        paperCode: "0580/21/M/J · Pattern",
        title: "Non-Calculator Standard Form Operations & Speed of Light",
        totalMarks: 7,
        stem: "Give EVERY answer in standard form A × 10ⁿ (1 ≤ A < 10) without using a calculator.",
        parts: [
          {
            label: "(a)",
            commandWord: "CALCULATE",
            marks: 2,
            prompt: "Calculate (4.5 × 10⁸) ÷ (9 × 10⁻⁴).",
            markScheme: [
              "[M1] (4.5 ÷ 9) × 10⁸⁻⁽⁻⁴⁾ = 0.5 × 10¹²",
              "[A1] Re-normalises to 5 × 10¹¹",
            ],
            finalAnswer: "5 × 10¹¹",
            deep: {
              inPlainEnglish: "4.5 divided by 9 is 0.5 and 8 minus negative 4 is 12, then 0.5 times 10 to the 12 re-normalises to 5 times 10 to the 11.",
              conceptFromZero: "Subtracting a negative power adds, and making 0.5 ten times bigger lowers the power by 1.",
              steps: ["4.5 ÷ 9 = 0.5; 8 − (−4) = 12.", "0.5 × 10¹² = (5 × 10⁻¹) × 10¹² = 5 × 10¹¹."],
              watchOut: "Watch BOTH traps: 8 − (−4) = +12 (not 4), AND 0.5 × 10¹² = 5 × 10¹¹ (not 5 × 10¹³)!",
            },
          },
          {
            label: "(b)",
            commandWord: "CALCULATE",
            marks: 2,
            prompt: "Calculate (7.1 × 10⁹) − (4.3 × 10⁷).",
            markScheme: [
              "[M1] Matches power to 10⁹: (7.1 − 0.043) × 10⁹",
              "[A1] 7.057 × 10⁹",
            ],
            finalAnswer: "7.057 × 10⁹",
            deep: {
              inPlainEnglish: "Rewrite 4.3 times 10 to the 7 as 0.043 times 10 to the 9, then subtract from 7.1 to get 7.057 times 10 to the 9.",
              conceptFromZero: "Addition and subtraction require identical powers of 10 first.",
              steps: ["4.3 × 10⁷ = 0.043 × 10⁹.", "7.100 − 0.043 = 7.057.", "Result = 7.057 × 10⁹."],
              watchOut: "Do NOT subtract exponents (9 − 7 = 2 is only for division)!",
            },
          },
          {
            label: "(c)",
            commandWord: "CALCULATE",
            marks: 3,
            prompt: "The speed of light is 3 × 10⁸ m/s. Calculate the distance light travels in 200 seconds, and state the number of seconds in 1 day (24 hours) in standard form.",
            markScheme: [
              "[M1] Distance = (3 × 10⁸) × (2 × 10²) = 6 × 10¹⁰ m",
              "[M1] Seconds in a day = 24 × 60 × 60 = 86 400",
              "[A1] 8.64 × 10⁴ s",
            ],
            finalAnswer: "Distance = 6 × 10¹⁰ m  ·  1 day = 8.64 × 10⁴ s",
            deep: {
              inPlainEnglish: "3 times 10 to the 8 times 200 is 6 times 10 to the 10 metres; 24 times 3600 is 86,400, which is 8.64 times 10 to the 4 seconds.",
              conceptFromZero: "Distance equals speed times time, and 1 day equals 24 times 60 times 60 seconds.",
              steps: ["200 = 2 × 10² → (3 × 10⁸)(2 × 10²) = 6 × 10¹⁰ m.", "24 × 3600 = 86 400 = 8.64 × 10⁴ s."],
              watchOut: "Check that 8.64 × 10⁴ has 4 hops (not 5)!",
            },
          },
        ],
      },
      {
        number: 4,
        paperCode: "0580/41/O/N · Pattern",
        title: "Synoptic Paper 4: Unitary Reverse %, Squaring Standard Form & Ratios",
        totalMarks: 7,
        stem: "Apply Chapter 5 skills across three high-frequency Extended exam tasks.",
        parts: [
          {
            label: "(a)",
            commandWord: "CALCULATE",
            marks: 2,
            prompt: "Seven students are absent from a class on Monday, which is 17.5% of the class. Calculate the total number of students in the class.",
            markScheme: [
              "[M1] Total = 7 ÷ 0.175 (or unitary: 17.5% = 7 ⇒ 2.5% = 1 ⇒ 100% = 40)",
              "[A1] 40 students",
            ],
            finalAnswer: "40 students",
            deep: {
              inPlainEnglish: "17.5 percent equals 7 students, so dividing 7 by 0.175 gives 40 students in total.",
              conceptFromZero: "When given a part and its percentage, divide the part by the decimal percentage to find 100 percent.",
              steps: ["7 ÷ 0.175 = 7000 ÷ 175 = 40.", "Check: 17.5% of 40 = 7 ✓."],
              watchOut: "Notice the Apply Your Skills classic from p. 170 — unitary method (÷7 → 2.5% = 1 → ×40 = 40) works without a calculator!",
            },
          },
          {
            label: "(b)",
            commandWord: "CALCULATE",
            marks: 2,
            prompt: "Without a calculator, evaluate (4 × 10⁻³)² in standard form.",
            markScheme: [
              "[M1] Squares front AND doubles exponent: 16 × 10⁻⁶",
              "[A1] Re-normalises: (1.6 × 10¹) × 10⁻⁶ = 1.6 × 10⁻⁵",
            ],
            finalAnswer: "1.6 × 10⁻⁵",
            deep: {
              inPlainEnglish: "Square 4 to get 16 and double minus 3 to get minus 6, then re-normalise 16 times 10 to the minus 6 to 1.6 times 10 to the minus 5.",
              conceptFromZero: "Squaring a product squares both factors: (a × 10ⁿ)² = a² × 10²ⁿ.",
              steps: ["4² = 16; (−3) × 2 = −6 → 16 × 10⁻⁶.", "(1.6 × 10¹) × 10⁻⁶ = 1.6 × 10⁻⁵."],
              watchOut: "Remember −6 + 1 = −5 (NOT −7) when re-normalising 16 → 1.6!",
            },
          },
          {
            label: "(c)",
            commandWord: "CALCULATE",
            marks: 3,
            prompt: "A salary increases by 12% to $3360, and the worker saves 3/8 of the ORIGINAL salary. Find the original salary and the exact amount saved.",
            markScheme: [
              "[B1] Recognises $3360 = 112% (multiplier 1.12)",
              "[M1] Original salary = 3360 ÷ 1.12 = $3000",
              "[A1] Amount saved = (3/8) × 3000 = 3 × 375 = $1125",
            ],
            finalAnswer: "Original salary = $3000  ·  Amount saved = $1125",
            deep: {
              inPlainEnglish: "Divide 3360 by 1.12 to get the 3000 dollar original salary, then take three eighths of 3000 to get 1125 dollars.",
              conceptFromZero: "Combine reverse percentages with fraction-of-an-amount (divide by denominator 8 first, then multiply by 3).",
              steps: ["3360 ÷ 1.12 = $3000.", "3000 ÷ 8 = 375.", "375 × 3 = $1125."],
              watchOut: "Read carefully: take 3/8 of the ORIGINAL $3000, NOT of $3360!",
            },
          },
        ],
      },
    ],
  },
];

export function getMathChapterWorksheet(chapterNumber: number): MathChapterWorksheet | undefined {
  if (chapterNumber === 51) return UNIT5_SCHOOL_WORKSHEET;
  return MATH_CHAPTER_WORKSHEETS.find((w) => w.chapterNumber === chapterNumber);
}

export function mathWorksheetTotalMarks(ws: MathChapterWorksheet): number {
  return ws.mcqs.length + ws.structured.reduce((sum, q) => sum + q.totalMarks, 0);
}

/**
 * Approved server-side Fish Audio narration passage for Mathematics worksheet items.
 * Matches lessonId format `math-ws-<chapter>-mcq-<num>` or `math-ws-<chapter>-s-<num>`.
 */
export function mathWorksheetPassage(lessonId: string, step = 0): string {
  if (lessonId.startsWith("math-ws-51-")) {
    return unit5SchoolWorksheetPassage(lessonId, step);
  }
  const mcqMatch = /^math-ws-(\d+)-mcq-(\d+)$/.exec(lessonId);
  if (mcqMatch) {
    const ws = getMathChapterWorksheet(Number(mcqMatch[1]));
    const q = ws?.mcqs.find((m) => m.number === Number(mcqMatch[2]));
    if (!q) return "";
    if (step === 0) {
      return `Mathematics Chapter ${ws!.chapterNumber} Question ${q.number}. ${q.prompt}`;
    }
    if (step === 1) {
      return `Worked solution for Question ${q.number}. The correct answer is ${q.correct}. ${q.deep.inPlainEnglish} ${q.deep.conceptFromZero} ${q.deep.whyRightAndWrong}`;
    }
    return "";
  }
  const sMatch = /^math-ws-(\d+)-s-(\d+)$/.exec(lessonId);
  if (sMatch) {
    const ws = getMathChapterWorksheet(Number(sMatch[1]));
    const sq = ws?.structured.find((s) => s.number === Number(sMatch[2]));
    if (!sq) return "";
    if (step === 0) {
      return `Mathematics Chapter ${ws!.chapterNumber} Structured Question ${sq.number}: ${sq.title}. ${sq.stem}`;
    }
    const part = sq.parts[step - 1];
    if (!part) return "";
    return `Part ${part.label}, worth ${part.marks} marks. ${part.prompt} ${part.deep.inPlainEnglish} Model answer: ${part.finalAnswer}`;
  }
  return "";
}
