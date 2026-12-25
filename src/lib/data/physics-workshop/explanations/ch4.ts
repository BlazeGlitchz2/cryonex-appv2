import type { ChapterDeepExplanations } from "./types";

export const CH4_EXPLANATIONS: ChapterDeepExplanations = {
  chapterNumber: 4,
  mcqs: {
    1: {
      inPlainEnglish:
        "This question is asking for the official physics name of the single balance point inside (or on) an object where all of its weight acts like it is concentrated.",
      conceptFromZero:
        "In real life, gravity pulls down on every tiny piece of an object — every atom in a ruler, chair, or football. Trying to draw millions of tiny downward arrows would be impossible, so physics uses a brilliant shortcut: all those tiny pulls behave identically to one single downward weight arrow acting through one special spot called the centre of gravity (labelled G). If you put your finger right underneath that spot on a ruler, it balances without tipping!",
      steps: [
        "Read the exact phrase in the question: 'the point through which the weight of an object appears to act'.",
        "Recall the four turning-effect vocabulary terms: centre of gravity (where weight acts), moment (size of a turning effect, F × d), pivot (the fixed point something rotates around), and turning point (another word for a pivot or a place where motion reverses).",
        "Match the phrase 'weight appears to act' directly to the definition of the centre of gravity.",
        "Confirm option A ('the centre of gravity') matches word for word.",
      ],
      whyRightAndWrong:
        "A is right because the centre of gravity (G) is by definition the single point through which the whole weight of an object appears to act. B is wrong because a moment is the turning effect of a force (force × distance), not a point on an object. C is wrong because a pivot is the fixed hinge or support an object turns around (like the middle of a seesaw). D is wrong because a turning point is a general everyday term for a pivot or reversal point, not the special physics point where weight acts.",
    },
    2: {
      inPlainEnglish:
        "All four metal blocks weigh the same and are made of the same metal, just resting on different faces (tall and skinny vs. short and wide). You need to pick the block that is hardest to knock over.",
      conceptFromZero:
        "Think about trying to push over a tall, narrow cereal box standing upright versus laying it flat on its widest side. An object only topples over when you tilt it so far that a vertical line straight down from its centre of gravity (G) falls outside the edge of its base. That is why two things make any object super stable: (1) a WIDE base, and (2) a LOW centre of gravity.",
      steps: [
        "For each uniform rectangular block, the centre of gravity G sits halfway up its height, so divide each height by 2 to find how high G is above the table.",
        "Block A: height = 4 cm → G is at 4 ÷ 2 = 2.0 cm high; base is 3 cm × 3 cm.",
        "Block B: height = 3 cm → G is at 3 ÷ 2 = 1.5 cm high; base is 4 cm × 3 cm.",
        "Block C: height = 2 cm → G is at 2 ÷ 2 = 1.0 cm high (the LOWEST G); base is 6 cm × 3 cm (the WIDEST base).",
        "Block D: height = 6 cm → G is at 6 ÷ 2 = 3.0 cm high (the highest G); base is 2 cm × 3 cm (the narrowest base). Therefore Block C wins on both stability rules.",
      ],
      whyRightAndWrong:
        "C is right because Block C has both the lowest centre of gravity (1.0 cm above the table) AND the widest base (6 cm × 3 cm), so you have to tilt it the farthest before the weight arrow from G falls outside the base. A is wrong because it is taller (G at 2.0 cm) with a narrower 3 cm × 3 cm base. B is wrong because although it is fairly low (G at 1.5 cm), its 4 cm × 3 cm base is still narrower and taller than C. D is wrong because it is the LEAST stable — tall and skinny (G at 3.0 cm, base only 2 cm × 3 cm), so even a tiny nudge knocks it over.",
    },
    3: {
      inPlainEnglish:
        "The question asks: if a physics teacher says an object is 'in equilibrium' (completely balanced and steady), what is the FULL set of rules that MUST be true about it?",
      conceptFromZero:
        "There are two completely different ways an object can start moving: it can slide in a straight line (caused by an unbalanced force), OR it can spin in place (caused by an unbalanced turning effect / moment). Think of pushing a seesaw: if you push one end up with 10 N and push the other end down with 10 N, the upward and downward forces cancel out (zero resultant force), YET the seesaw still spins wildly! So for an object to be truly in equilibrium, BOTH sliding and spinning must be balanced: zero resultant force AND zero resultant turning effect.",
      steps: [
        "Notice the key word 'complete' in the question — that warns you that half-right answers are traps.",
        "Check Equilibrium Condition 1: there must be no resultant (unbalanced) force, so the object does not speed up or slow down in a straight line.",
        "Check Equilibrium Condition 2: there must be no resultant turning effect (moment), so clockwise moments equal anticlockwise moments and the object does not start spinning.",
        "Pick the only option that states BOTH conditions together: option C.",
      ],
      whyRightAndWrong:
        "C is right because complete equilibrium requires BOTH zero resultant force AND zero resultant turning effect (moment). A is wrong because an object in equilibrium usually DOES have forces acting on it (for example, gravity pulling you down and the floor pushing you up) — those forces just cancel out to zero! B is wrong because it only gives half the story: an object can have zero resultant force and still spin (like turning a steering wheel with both hands). D is wrong because it is the other half: an object can have zero turning effect and still accelerate in a straight line (like a car speeding up on a straight road).",
    },
    4: {
      inPlainEnglish:
        "A balanced ruler rests on a triangle pivot with three downward weights: P on the left (distance x from the pivot), Q on the right (distance y from the pivot), and R even farther right (distance z past Q). Pick the equation that correctly balances the left-side turning effect against the right-side turning effect.",
      conceptFromZero:
        "Imagine a seesaw balancing horizontally. Every downward weight tries to twist the seesaw around the pivot: weights on the left twist it anticlockwise, and weights on the right twist it clockwise. The golden rule of moments is that EVERY distance MUST be measured all the way from the PIVOT — never from another weight! Since Moment = Force × distance from pivot, a balanced ruler obeys: Total Anticlockwise Moment = Total Clockwise Moment.",
      steps: [
        "Find every force on the left of the pivot (anticlockwise): weight P is at distance x from the pivot, so ACW moment = P × x = Px.",
        "Find the first force on the right of the pivot (clockwise): weight Q is at distance y from the pivot, so its CW moment = Q × y = Qy.",
        "Find the second force on the right of the pivot (also clockwise): R is NOT at distance z from the pivot! Looking at the arrows on the diagram, you walk distance y from the pivot to Q, and then another distance z from Q to R, so R's total distance from the pivot is (y + z) — or (z + y).",
        "Write R's clockwise moment: R × (z + y) = R(z + y).",
        "Set Total ACW moment = Total CW moment: Px = Qy + R(z + y), which is option A.",
      ],
      whyRightAndWrong:
        "A is right because it measures every single distance from the pivot: P is x away (Px), Q is y away (Qy), and R is (z + y) away (R(z + y)), and sets anticlockwise equal to clockwise. B is wrong because it falls for the classic exam trap of using z alone for R's distance instead of adding y + z from the pivot. C is wrong because moments on opposite sides of the pivot turn in opposite directions (they equal each other, they cannot all be positive numbers adding up to zero). D is wrong because P = Q + R ignores distances completely — on a seesaw, a small weight far out can balance a heavy weight close in!",
    },
    5: {
      inPlainEnglish:
        "A weightless wooden ruler balances on a pivot. Three forces pull down (Q on the left at distance a, R on the right at distance a, S at the far right at distance a past R), and one upward force P pushes up at the pivot itself. You must pick the row in the table where BOTH the Forces equation AND the Turning effects equation are right.",
      conceptFromZero:
        "For any balanced ruler, two separate equations are true at the same time. First, vertical forces balance: Total Upward Force = Total Downward Force (think of the pivot as holding up the full weight of everything hanging on the ruler). Second, turning effects around the pivot balance: Total Anticlockwise Moment = Total Clockwise Moment — and any force acting directly AT the pivot has distance = 0, so it creates zero turning effect.",
      steps: [
        "Check vertical forces (Up = Down): the only upward force is P, and the downward forces are Q, R, and S. Therefore P = Q + R + S. This immediately eliminates rows C and D.",
        "Check anticlockwise moments about the pivot: Q pulls down on the left at distance a from the pivot, so ACW moment = Q × a. (Force P is at distance 0 from the pivot, so P × 0 = 0.)",
        "Check clockwise moments about the pivot: R pulls down at distance a to the right of the pivot, giving R × a.",
        "Find S's distance from the pivot: the diagram shows distance a from the pivot to R, plus another distance a from R to S, so S's total distance from the pivot is a + a = 2a. That gives S × 2a.",
        "Combine both equations: P = Q + R + S and (Q × a) = (R × a) + (S × 2a), which matches row B.",
      ],
      whyRightAndWrong:
        "B is right because P supports all three downward forces (P = Q + R + S) AND S's full distance from the pivot is a + a = 2a, giving (Q × a) = (R × a) + (S × 2a). A is wrong because it uses distance a instead of 2a for force S (forgetting to measure from the pivot). C is wrong on BOTH columns: it wrongly leaves out the upward support force P (saying Q = R + S) AND wrongly uses distance a for S. D has the right moment equation, but its Forces column (Q = R + S) wrongly ignores upward force P and pretends downward forces on the left must equal downward forces on the right.",
    },
    6: {
      inPlainEnglish:
        "A wooden bar is pinned in the middle like a spinner, and two identical pushes of size F are applied to it in four different ways (A, B, C, D). Which setup spins the bar the hardest?",
      conceptFromZero:
        "Think about spinning a steering wheel or a playground roundabout. To get the biggest possible twist from two equal hands (both pushing with force F), you want two things: (1) grab as FAR from the centre pivot as possible, because Moment = Force × distance, and (2) make BOTH hands twist the bar in the SAME rotational direction so their turning effects ADD together instead of fighting each other!",
      steps: [
        "Check Diagram A: the left force F pushes at the far left end (maximum distance d) spinning the bar anticlockwise (viewed from above), and the right force F pushes the opposite way at the far right end (also maximum distance d), which ALSO spins the bar anticlockwise. Total moment = (F × d) + (F × d) = 2Fd.",
        "Check Diagram B: both forces F are on the left side pushing the same way (both anticlockwise), so they add — BUT one force is closer to the pivot (smaller distance than d), so the total moment is strictly less than 2Fd.",
        "Check Diagram C: both forces F push in the same direction near the pivot — one slightly left (anticlockwise) and one slightly right (clockwise). They are at tiny distances AND they twist in opposite directions, cancelling out to 0.",
        "Check Diagram D: both forces F act at the far ends, but BOTH point toward the top-right. The left one twists clockwise while the right one twists anticlockwise — equal moments in opposite directions cancel out completely to 0!",
        "Compare all four totals: A gives the maximum possible turning effect (2Fd), so A wins.",
      ],
      whyRightAndWrong:
        "A is right because both forces act at the maximum possible distance from the centre pivot AND twist the bar in the same direction (anticlockwise), so their moments add to the largest possible total (2Fd). B is wrong because even though both forces turn the bar the same way, the inner force has a smaller distance from the pivot, producing a smaller total moment than A. C is wrong because the two forces sit on opposite sides of the pivot pushing the same way, so they turn in opposite directions and cancel out (net moment = 0). D is wrong because pushing both ends in the exact same direction twists one end clockwise and the other end anticlockwise — they completely cancel each other out (net moment = 0) and only push the bar sideways against the pin.",
    },
    7: {
      inPlainEnglish:
        "A downward force F is currently pushing halfway along a spanner handle to turn a nut. Which single change makes the turning effect (moment) of that SAME force F bigger?",
      conceptFromZero:
        "Every time you open a heavy door, you push on the handle far from the hinges — never right next to the hinges. Why? Because turning effect is Moment = Force × perpendicular distance from the pivot (M = F × d). If you keep the force F the same, the ONLY way to increase the moment of F is to increase the perpendicular distance d between the pivot (the centre of the nut) and where you push.",
      steps: [
        "Identify the pivot: the centre of the nut on the left.",
        "Write the formula for the moment of force F: Moment = F × d, where d is the perpendicular distance from the nut to the line of action of F.",
        "Since F stays the same, we need an action that makes d LARGER.",
        "Moving the downward force F from the middle of the handle out to the far right-hand end increases d, which directly increases Moment = F × d.",
        "Confirm option A matches this exact action.",
      ],
      whyRightAndWrong:
        "A is right because moving the same force F out to the right-hand end of the handle increases the perpendicular distance d from the nut, making Moment = F × d bigger. B is wrong because pushing parallel to the handle aims the force straight through the centre of the nut (perpendicular distance d = 0), giving ZERO moment — the nut will not turn at all! C is wrong because spraying oil reduces friction so the nut needs less moment to budge, but it does NOT increase the moment produced by force F (neither F nor d changed). D is wrong because a shorter spanner reduces the maximum distance d, making the moment smaller, not larger.",
    },
    8: {
      inPlainEnglish:
        "A mechanic needs a turning effect (moment) of 50 N m using a wrench that is 600 mm long. What is the smallest push (force) needed to get that 50 N m twist?",
      conceptFromZero:
        "Remember Moment = Force × perpendicular distance (M = F × d). Rearranging to find the force gives F = M ÷ d. To make the force as SMALL as possible, you must make the distance d as BIG as possible (by pushing at 90° at the very end of the handle) — AND you MUST make sure the units match! Since the moment is in N m (newton-metres), the length in millimetres (mm) MUST be converted to metres (m) before you divide.",
      steps: [
        "List the given values: Moment M = 50 N m, wrench length d = 600 mm.",
        "Convert 600 mm into metres so the units match N m (there are 1000 mm in 1 m): d = 600 ÷ 1000 = 0.600 m.",
        "Rearrange M = F × d to solve for the force F: F = M ÷ d.",
        "Substitute the numbers carefully: F = 50 ÷ 0.600 = 83.33... N.",
        "Round to 2 significant figures to match the options: 83 N, which is option C.",
      ],
      whyRightAndWrong:
        "C is right because converting 600 mm to 0.600 m and computing F = M ÷ d = 50 ÷ 0.600 gives 83.3 N ≈ 83 N. A (0.080 N) is wrong because it forgets to convert millimetres to metres and computes 50 ÷ 600 = 0.083 N. B (30 N) is wrong because it rearranges the formula backwards and multiplies 50 × 0.600 = 30 N instead of dividing. D (30 kN) makes BOTH mistakes at once: multiplying instead of dividing AND leaving 600 in millimetres (50 × 600 = 30,000 N = 30 kN).",
    },
    9: {
      inPlainEnglish:
        "Two downward forces F₁ (on the left) and F₂ (on the right) push down on a beam balanced on a central pivot. Four different lengths (d₁, d₂, d₃, d₄) are labelled on the diagram — some measured from the left end and some measured from the pivot. Pick the row that correctly pairs each force with the right distance for the clockwise and anticlockwise moments.",
      conceptFromZero:
        "Exam writers LOVE adding extra decoy distances measured from the ends of a beam to see if you remember the #1 rule of moments: ALWAYS measure distance from the PIVOT to the force! Also remember which way each side turns: a downward push to the RIGHT of the pivot spins the beam the way clock hands move (clockwise), while a downward push to the LEFT of the pivot spins it backwards against clock hands (anticlockwise).",
      steps: [
        "Find the CLOCKWISE force: F₂ pushes down on the RIGHT side of the pivot, so F₂ produces the clockwise moment.",
        "Trace the arrow from the PIVOT to F₂ on the diagram: that distance is labelled d₄ (ignore d₂, because d₂ starts all the way at the left end of the beam!). So Clockwise moment = F₂ d₄.",
        "Find the ANTICLOCKWISE force: F₁ pushes down on the LEFT side of the pivot, so F₁ produces the anticlockwise moment.",
        "Trace the arrow from the PIVOT to F₁ on the diagram: that distance is labelled d₃ (ignore d₁, because d₁ is measured from the left end of the beam!). So Anticlockwise moment = F₁ d₃.",
        "Match Clockwise = F₂ d₄ and Anticlockwise = F₁ d₃ to row D.",
      ],
      whyRightAndWrong:
        "D is right because both moments use distances measured strictly from the pivot: d₄ from the pivot to F₂ (clockwise = F₂ d₄) and d₃ from the pivot to F₁ (anticlockwise = F₁ d₃). A is wrong because it uses BOTH decoy distances measured from the left end of the beam (d₂ and d₁) instead of from the pivot. B is wrong because although it gets F₁ d₃ right, it uses d₂ (measured from the left end) for F₂. C is wrong because although it gets F₂ d₄ right, it uses d₁ (measured from the left end) for F₁.",
    },
    10: {
      inPlainEnglish:
        "A student is doing the classic school lab experiment to find the exact centre of gravity of an oddly shaped piece of cardboard using a hanging weighted string (plumb line). Look at the four tools listed and pick the ONE tool you never use in this experiment.",
      conceptFromZero:
        "How do you find the balance point (centre of gravity) of a weirdly shaped card when you can't just measure the middle with a ruler? When you hang any card freely from a pin near its edge, gravity pulls its centre of gravity straight down directly below the pin. By hanging a weighted string (a plumb line) from the exact same pin, the string shows you that straight-down vertical line, which you trace with a pencil. Repeat from a second hole — the spot where the two pencil lines cross is the centre of gravity! Notice nothing is ever timed.",
      steps: [
        "Walk through the plumb-line experiment step by step to see what every tool does.",
        "You poke a small hole near the card's edge and hang it freely on a pin held in a clamp and stand → so the PIN (B) IS needed.",
        "You hang a weight on a thin string (the plumb line) from the same pin so gravity pulls the string straight down vertically → so the WEIGHT ON A THIN STRING (C) IS needed.",
        "You mark along the vertical string line on the card with a pencil, then repeat from another hole and find where the lines cross → so the PENCIL (A) IS needed.",
        "Check what is left: you never measure time in this experiment, so the STOP-WATCH (D) is not needed!",
      ],
      whyRightAndWrong:
        "D is right because finding a centre of gravity is purely about geometry and vertical balance lines — nothing moves at a timed speed, so a stop-watch is completely useless here. A is wrong because you need a pencil to mark and draw the vertical lines along the string onto the card. B is wrong because you need a pin to hang the card freely so it can swing until its centre of gravity settles directly underneath. C is wrong because the weight on a thin string IS the plumb line itself, which shows the true vertical direction.",
    },
    11: {
      inPlainEnglish:
        "A horizontal plank PQ is hinged to a wall at P on the left and held up by a vertical rope at Q on the right, with a box sitting on the plank. Which pair of changes is GUARANTEED to make the rope at Q pull less hard (reduce its tension)?",
      conceptFromZero:
        "Think of holding a long tray from one end while someone places a heavy book on it. The rope at Q pulls UP to stop the plank and box from swinging DOWN clockwise around the wall hinge P. Taking moments about hinge P: Anticlockwise moment of rope (Tension × length PQ) = Clockwise moment of box (Box weight × distance from P) + moment of the beam itself. To be 100% sure the rope tension drops, we want the box's clockwise moment to get SMALLER.",
      steps: [
        "Choose the wall hinge P as the pivot and write the box's clockwise moment: Moment of box = (weight of box) × (distance of box from P).",
        "To balance the beam, the rope at Q must pull up with enough tension T so that T × PQ matches the total clockwise moment (beam + box). Since length PQ does not change, smaller box moment = smaller tension T.",
        "Check change 1: decreasing the mass of the box makes its weight smaller (since W = mg), which REDUCES the clockwise moment.",
        "Check change 2: moving the box closer to pivot P makes its distance from P smaller, which ALSO REDUCES the clockwise moment.",
        "Since BOTH changes in option A reduce the clockwise moment, the rope tension MUST decrease. Option A is guaranteed!",
      ],
      whyRightAndWrong:
        "A is right because BOTH decreasing the box's mass (less weight) AND moving it towards P (smaller distance from the pivot) reduce the clockwise moment, so the rope at Q definitely needs less upward tension. B is wrong because the two changes fight each other: less mass lowers the moment, but moving towards Q increases the distance from P, raising the moment — you cannot be sure which effect wins. C is wrong for the same opposing reason: more mass increases the moment while moving towards P reduces it, so tension might go up or down. D is wrong because BOTH changes (more mass AND farther from pivot P) make the clockwise moment larger, which INCREASES the tension in the rope.",
    },
    12: {
      inPlainEnglish:
        "A uniform metal rod balances on a sharp pivot. A 3.5 N model plane hangs 15 cm to the right of the pivot, the rod's OWN weight of 0.50 N pulls down 5.0 cm to the left of the pivot, and a mystery counterbalance hangs 15 cm further left of that 0.50 N arrow. Find the exact weight of the counterbalance.",
      conceptFromZero:
        "This is a classic two-trap seesaw problem! Trap #1: the metal rod itself has weight (0.50 N), and because that weight acts to the LEFT of the pivot, it HELPS the counterbalance pull the left side down (both create anticlockwise moments!). Trap #2: distances MUST always be measured all the way from the PIVOT, not from neighbouring arrows. Once you get every distance from the pivot right, just set Total Anticlockwise Moment = Total Clockwise Moment and solve!",
      steps: [
        "Find the counterbalance's true distance from the pivot: looking at the top arrows, it is 15 cm left of the 0.50 N mark, plus 5.0 cm from the 0.50 N mark to the pivot → total distance = 15 + 5.0 = 20 cm.",
        "Write the Total Anticlockwise Moment (everything pulling down on the LEFT of the pivot): counterbalance moment (W × 20) PLUS rod weight moment (0.50 × 5.0) = 20W + 2.5 N cm.",
        "Write the Total Clockwise Moment (everything pulling down on the RIGHT of the pivot): model plane weight × its distance from pivot = 3.5 × 15 = 52.5 N cm.",
        "Set Total ACW Moment = Total CW Moment because the rod is in equilibrium: 20W + 2.5 = 52.5.",
        "Solve step by step: subtract 2.5 from both sides → 20W = 52.5 − 2.5 = 50.0. Now divide both sides by 20 → W = 50.0 ÷ 20 = 2.5 N (option A).",
      ],
      whyRightAndWrong:
        "A (2.5 N) is right because 20W + (0.50 × 5.0) = 3.5 × 15 gives 20W + 2.5 = 52.5 → 20W = 50.0 → W = 2.5 N. B (2.8 N) is wrong because it puts the rod's 2.5 N cm moment on the wrong side and ADDS it instead of subtracting: (52.5 + 2.5) ÷ 20 = 2.75 ≈ 2.8 N. C (3.5 N) is wrong because it ignores the rod's 0.50 N weight AND forgets to add the extra 5.0 cm to the counterbalance distance, treating both sides as 15 cm (3.5 × 15 ÷ 15 = 3.5 N). D (4.7 N) is wrong because it swaps the 20 cm and 15 cm distances (3.5 × 20 ÷ 15 = 4.67 ≈ 4.7 N).",
    },
  },
  structuredParts: {
    "1:(a)": {
      inPlainEnglish:
        "'Show that' means the examiner already gave you the approximate answer (270 N cm) — your job is to write down the formula, plug in the numbers from the diagram, and show the exact unrounded value that rounds to 270 N cm.",
      conceptFromZero:
        "A car brake pedal is just a lever that pivots at the top. When your foot pushes with force F at a perpendicular distance d from the pivot, the turning effect (moment) is simply M = F × d. You do NOT always have to convert centimetres to metres — if the question asks for the unit 'N cm' (newton-centimetres), you keep the force in newtons (N) and the distance in centimetres (cm)!",
      steps: [
        "Write down the moment formula: Moment = Force × perpendicular distance (M = F × d).",
        "Read the driver's force and its perpendicular distance from the pivot off Figure 2.1: F = 14 N and d = 19.6 cm.",
        "Check the requested unit: the question asks for N cm, so keep 19.6 in centimetres (do NOT divide by 100).",
        "Multiply: M = 14 × 19.6 = 274.4 N cm.",
        "Show how your exact value matches the 'show that' target: 274.4 N cm rounds to 270 N cm (to 2 significant figures).",
      ],
      watchOut:
        "Two classic traps here: (1) Converting 19.6 cm into 0.196 m gives 2.74 N m instead of 274 N cm — always match the unit written in the question! (2) On a 'Show that' question, NEVER just write '14 × 19.6 = 270' — you MUST write the more precise value (274.4 N cm) first to prove you actually calculated it.",
    },
    "1:(b)": {
      inPlainEnglish:
        "The brake pedal is held still ('stationary'), meaning the driver's foot and the piston are in a perfect tug-of-war. Using the moment from part (a) and the piston's 72 N force, calculate how far the piston is from the pivot (distance d in cm).",
      conceptFromZero:
        "Whenever an exam says a lever or pedal is 'stationary' or 'in equilibrium', that is your secret code for the Principle of Moments: Clockwise Moment = Anticlockwise Moment. Here, the foot pushes the pedal clockwise (with 274.4 N cm), and the piston pushes back anticlockwise (with 72 N × d). Because the piston is much closer to the pivot than the foot, it pushes with a much bigger force (72 N vs. 14 N) to produce the exact same turning effect!",
      steps: [
        "Write the Principle of Moments: Anticlockwise moment (piston) = Clockwise moment (foot).",
        "Substitute the piston's force (72 N), unknown distance d, and the unrounded moment from part (a) (274.4 N cm): 72 × d = 274.4.",
        "Rearrange by dividing both sides by 72: d = 274.4 ÷ 72 = 3.811... cm.",
        "Round to 2 significant figures: d = 3.8 cm. (Note: even if you used the rounded 'show that' value 270 N cm, 270 ÷ 72 = 3.75 cm, which also rounds to 3.8 cm!)",
      ],
      watchOut:
        "Always check that your answer makes physical sense on the diagram: the piston pushes with a force about 5 times bigger than the foot (72 N vs. 14 N), so distance d MUST be about 5 times SMALLER than 19.6 cm (3.8 cm). If you accidentally divide 72 by 274.4 or multiply them, you'll get a wildly wrong size and catch your mistake immediately!",
    },
    "2:(a)": {
      inPlainEnglish:
        "There are TWO jobs packed into this 3-mark question: first, write the exact textbook definition of 'moment of a force' (worth 2 marks), and second, state what physical effect a moment measures (worth 1 mark).",
      conceptFromZero:
        "A moment is not just a force — a tiny push at the outer edge of a door can swing it open easily, while a huge push right next to the hinge barely budges it. What matters is BOTH how hard you push (the force) AND how far away at right angles from the hinge you push (the perpendicular distance from the pivot). Multiplying those two gives a single number that measures the 'turning effect' of that force.",
      steps: [
        "Earn Mark 1 by writing: Moment = force × perpendicular distance.",
        "Earn Mark 2 by specifying where that distance is measured from: ...from the pivot (to the line of action of the force).",
        "Earn Mark 3 by answering the second half of the prompt ('describe the effect that it measures'): it measures the turning effect of a force.",
        "Re-read your complete answer to make sure the word 'perpendicular' AND the phrase 'from the pivot' AND 'turning effect' are all clearly present.",
      ],
      watchOut:
        "The #1 lost mark in IGCSE Physics is writing 'force × distance' and forgetting the word 'PERPENDICULAR' or forgetting 'FROM THE PIVOT'. Examiners specifically hold back marks if either of those two phrases is missing!",
    },
    "2:(b) (i)": {
      inPlainEnglish:
        "Write the clean, one-sentence textbook definition of 'centre of gravity' for 1 mark.",
      conceptFromZero:
        "Gravity pulls on every tiny grain of stone in the huge block, not just one spot. However, when we calculate moments or stability, all of those tiny downward pulls act together exactly like ONE single downward arrow starting at one point — the centre of gravity.",
      steps: [
        "Recall the exact key words Cambridge examiners check for: 'the point', 'all / whole weight', and 'appears to act' (or 'may be considered to act').",
        "Write a clean single sentence: 'The point through which the whole weight of an object appears to act.'",
        "Double-check that you wrote 'weight' (a force) and NOT just 'gravity' or 'mass'.",
      ],
      watchOut:
        "Do not write 'where all the gravity is' or 'the middle of the object' — irregular objects don't have their centre of gravity in the geometric middle, and examiners require the word 'weight' (the point through which all the weight acts).",
    },
    "2:(b) (ii)": {
      inPlainEnglish:
        "Imagine corner X at the bottom-right of the stone block is a hinge/pivot. You are given the block's huge weight (1.3 × 10⁷ N) and its base width (3.4 m). Calculate the turning effect (moment) of the block's own weight around corner X.",
      conceptFromZero:
        "Because the stone block has uniform density, its centre of gravity G sits smack in the middle of the block. Weight ALWAYS pulls straight down vertically from G toward the ground. That means the vertical weight arrow hits the ground right in the middle of the 3.4 m base — which is HALF of 3.4 m away from corner X! That horizontal gap from the middle to corner X is the exact perpendicular distance (at 90° to the vertical weight arrow).",
      steps: [
        "Find the perpendicular distance from corner X to the vertical line of weight through G: since G is at the exact centre of the 3.4 m wide block, d = 3.4 ÷ 2 = 1.7 m.",
        "Write the moment formula: M = F × d (here, Force = weight W = 1.3 × 10⁷ N).",
        "Substitute both numbers carefully: M = (1.3 × 10⁷) × 1.7.",
        "Calculate the decimal part first: 1.3 × 1.7 = 2.21, then keep the power of ten: M = 2.21 × 10⁷ N m.",
        "Round to 2 significant figures to match the data (1.3 and 3.4 both have 2 s.f.): 2.2 × 10⁷ N m.",
      ],
      watchOut:
        "The #1 trap is multiplying by the FULL width 3.4 m instead of HALF the width (1.7 m)! Always trace a straight vertical line down from G to the base — G is in the middle, so it is only half the base width away from corner X.",
    },
    "2:(c)": {
      inPlainEnglish:
        "The stone block is sitting completely still and balanced ('in equilibrium'). List the TWO separate physics rules that MUST both hold true for ANY object in equilibrium (1 mark each).",
      conceptFromZero:
        "To stay completely balanced, an object must refuse to move in BOTH possible ways: it must not accelerate in a straight line (so all pushes and pulls balance out — zero resultant force), AND it must not start rotating or tipping over (so all clockwise twists balance all anticlockwise twists — zero resultant moment).",
      steps: [
        "State Condition 1 (about forces): There is no resultant force (zero net force — all opposing forces are balanced).",
        "State Condition 2 (about turning effects): There is no resultant moment (zero net turning effect — the sum of clockwise moments equals the sum of anticlockwise moments).",
        "Check that your two statements are genuinely DIFFERENT: one specifically mentions 'force' and the other specifically mentions 'moment' (or 'turning effect').",
      ],
      watchOut:
        "Never write 'there are no forces acting on the object' — gravity is definitely pulling the stone block down and the ground is pushing it up! You MUST say 'no RESULTANT force' (or 'forces are balanced') and 'no RESULTANT moment'.",
    },
    "3:(a) (i)": {
      inPlainEnglish:
        "Look at the car park barrier in Fig. 7.1 and calculate the clockwise turning effect caused by the wooden arm's 60 N weight pulling down 1.7 m to the right of the pivot.",
      conceptFromZero:
        "The wooden barrier arm works just like an uneven seesaw resting on a post (the pivot). Its own weight (60 N) acts straight down through its centre of gravity, which sits 1.7 m to the right of the pivot. Because it pulls down on the right side, it tries to swing the barrier downward in the clockwise direction, with a turning effect equal to Moment = Force × perpendicular distance.",
      steps: [
        "Write the moment formula: Moment = Force × perpendicular distance (M = F × d).",
        "Read the values for the wooden arm from the question and Fig. 7.1: F = 60 N, d = 1.7 m.",
        "Check units: force is in newtons (N) and distance is in metres (m), which directly gives N m — no unit conversion needed.",
        "Multiply: M = 60 × 1.7 = 102 N m (examiners also accept 100 N m rounded to 2 s.f., though writing 102 N m is great because you will use it in part (ii)).",
      ],
      watchOut:
        "Do not accidentally bring the iron bar on the left into part (i) — this part asks ONLY for the clockwise moment of the wooden arm's weight. Keep 102 N m written down so you can plug the unrounded value straight into part (ii)!",
    },
    "3:(a) (ii)": {
      inPlainEnglish:
        "The barrier arm is balanced horizontally ('in equilibrium'). Hanging on the left side is a heavy soft iron counterweight with a MASS of 23 kg. Calculate how far left of the pivot (distance d) it hangs.",
      conceptFromZero:
        "Here is the classic IGCSE two-step combo: moments ALWAYS need a FORCE in newtons (N), NEVER a mass in kilograms (kg)! Mass tells you how much stuff is in the iron bar, whereas weight is the downward pull of gravity on it: Weight = mass × g (with g = 9.8 N/kg). Once you convert 23 kg into newtons, just balance the iron bar's anticlockwise moment against the wooden arm's 102 N m clockwise moment.",
      steps: [
        "Convert the mass of soft iron bar A (23 kg) into a downward force (weight) using W = m × g: W = 23 × 9.8 = 225.4 N.",
        "Write the Principle of Moments for equilibrium: Anticlockwise moment (iron bar) = Clockwise moment (wooden arm).",
        "Substitute the iron bar's weight (225.4 N), unknown distance d, and the clockwise moment from part (i) (102 N m): 225.4 × d = 102.",
        "Rearrange to solve for d by dividing both sides by 225.4: d = 102 ÷ 225.4 = 0.4525... m.",
        "Round to 2 significant figures to match the given values (60, 1.7, 23, 9.8): d = 0.45 m.",
      ],
      watchOut:
        "The #1 mistake on this 3-mark question is plugging 23 kg straight into 23 × d = 102 without converting mass to weight! Whenever you see 'kg' in a moments question, STOP and immediately multiply by g = 9.8 N/kg first to get newtons (N).",
    },
    "4:(a)": {
      inPlainEnglish:
        "A diver weighing 1100 N is sitting at the end of a diving board, 1.8 m to the right of the pivot. Calculate the diver's turning effect (moment) about the pivot, showing all your working clearly for 3 marks.",
      conceptFromZero:
        "Think of a diving board as a giant seesaw over a pool. The diver's weight (1100 N) is already given in newtons (so you do NOT multiply by 9.8!). It pulls straight down at 90° to the horizontal board at a distance of 1.8 m from the pivot, so the turning effect is simply Moment = Force × perpendicular distance.",
      steps: [
        "Earn the formula mark by writing: Moment = Force × perpendicular distance (M = F × d).",
        "Identify the values from Fig. 3.1: F = 1100 N (already a weight in N, not a mass in kg!) and d = 1.8 m.",
        "Substitute into the formula: M = 1100 × 1.8.",
        "Compute the product: 1100 × 1.8 = 1980 N m (examiners accept both 1980 N m and 2000 N m to 2 significant figures).",
      ],
      watchOut:
        "Watch out for two things: (1) Do NOT multiply 1100 by 9.8 — the question says 'weight 1100 N', which is already a force in newtons! (2) Even though this is a one-step multiplication, it is worth 3 marks, so ALWAYS write the formula M = F × d and the substitution 1100 × 1.8 to secure every mark.",
    },
    "4:(b)": {
      inPlainEnglish:
        "Now the diver has jumped off! With nobody on the board, a spring pulling DOWN with 62 N at 1.2 m left of the pivot balances the platform's own weight W pulling DOWN at 0.40 m right of the pivot. Calculate the platform's weight W.",
      conceptFromZero:
        "Even with no diver on it, the diving board is longer on the right than on the left, so its centre of gravity sits 0.40 m to the right of the pivot and tries to tip the board clockwise into the water. The spring on the left pulls downward at 1.2 m from the pivot to create a matching anticlockwise moment. Because the board is balanced, Clockwise Moment = Anticlockwise Moment.",
      steps: [
        "Calculate the anticlockwise moment of the spring on the left of the pivot: ACW moment = 62 N × 1.2 m = 74.4 N m.",
        "Write an expression for the clockwise moment of the platform's weight W on the right of the pivot: CW moment = W × 0.40 m.",
        "Use the Principle of Moments (CW moment = ACW moment): W × 0.40 = 74.4.",
        "Divide both sides by 0.40 to find W: W = 74.4 ÷ 0.40 = 186 N (accept 190 N rounded to 2 s.f.).",
        "Sanity check: the spring is 3 times farther from the pivot than W (1.2 m vs. 0.40 m), so W MUST be 3 times bigger than 62 N — and 62 × 3 = 186 N! Exact match.",
      ],
      watchOut:
        "Do NOT carry over the diver's 1100 N weight or 1980 N m moment from part (a) — read the opening line carefully: 'Fig. 3.2 represents the platform WITHOUT the diver.' Also never add 1.2 + 0.40 to get 1.6 m; both distances are already measured from the pivot!",
    },
    "5:(a)": {
      inPlainEnglish:
        "You are given the rock climber's mass (62 kg) and gravitational field strength (g = 9.8 N/kg). Calculate her total weight in newtons.",
      conceptFromZero:
        "Mass (in kg) measures how much matter makes up the climber's body and gear, whereas weight (in N) is the downward gravitational pull Earth exerts on that mass. Near Earth's surface, every 1 kg of mass is pulled down with a force of 9.8 N, which gives the formula W = m × g.",
      steps: [
        "Write down the weight formula: Weight = mass × gravitational field strength (W = m × g).",
        "Substitute the values from the question: m = 62 kg and g = 9.8 N/kg.",
        "Multiply carefully: W = 62 × 9.8 = 607.6 N.",
        "Round to 2 significant figures for your final written answer: 610 N (or 608 N to 3 s.f.), and keep the unrounded 607.6 N in your calculator for part (b).",
      ],
      watchOut:
        "Always check the value of g specified in the stem: this paper uses g = 9.8 N/kg (the current 0625 syllabus standard), NOT 10 N/kg. And keep the unrounded 607.6 N for the next part so you don't introduce rounding errors!",
    },
    "5:(b)": {
      inPlainEnglish:
        "Her feet pressed against the vertical cliff act as the pivot. Her body sticks straight out horizontally, with her centre of mass 0.90 m out from the cliff. Calculate the clockwise turning effect (moment) of her weight about her feet.",
      conceptFromZero:
        "Think of the climber's horizontal body like a plank hinged at the wall (her feet). Gravity pulls straight DOWN on her centre of mass at 90° to her horizontal body. Because the force (straight down) and the distance from the cliff (0.90 m straight across horizontally) are already perpendicular to each other, you can multiply them directly using M = W × d.",
      steps: [
        "Write the moment formula: Moment = Force × perpendicular distance (M = W × d).",
        "Use her unrounded weight from part (a) (W = 607.6 N) and the horizontal distance from her feet to her centre of mass (d = 0.90 m).",
        "Substitute and multiply: M = 607.6 × 0.90 = 546.84 N m.",
        "Round to 2 significant figures: 550 N m (keep 546.84 N m unrounded in your calculator for part (c)!).",
      ],
      watchOut:
        "Do NOT use the 1.2 m distance here — 1.2 m is where the ROPE line crosses her horizontal body line, whereas her WEIGHT acts at her centre of mass, which is 0.90 m from the cliff!",
    },
    "5:(c)": {
      inPlainEnglish:
        "This is the Extended Challenge! The rope stops the climber from falling clockwise by pulling UP-AND-LEFT along an angled line at 60° to the horizontal, meeting her horizontal line 1.2 m from the cliff. Because the rope is tilted (not at 90°!), use trigonometry (sin 60°) to balance moments about her feet and find the tension T in the rope.",
      conceptFromZero:
        "In Moment = F × d, the force and the distance MUST be at 90° (perpendicular) to each other! When a rope pulls at a 60° angle instead of straight up, only part of its pull lifts her vertically — the vertical upward component is T × sin 60° (acting at 1.2 m from her feet). Equivalently, if you draw a right-angled triangle from her feet straight out 1.2 m and drop a 90° line to the slanted rope, the perpendicular distance is d⊥ = 1.2 × sin 60°. Both methods give the EXACT same formula: Anticlockwise moment of rope = T × 1.2 × sin 60°!",
      steps: [
        "Find the perpendicular distance from her feet to the line of the rope (or equivalently the vertical component T sin 60° at 1.2 m): d⊥ = 1.2 × sin 60° = 1.2 × 0.8660 = 1.039 m.",
        "Write the Principle of Moments about her feet (equilibrium): Anticlockwise moment of rope = Clockwise moment of weight.",
        "Substitute the rope moment (T × 1.2 × sin 60° = T × 1.039) and the unrounded weight moment from part (b) (546.84 N m): T × 1.039 = 546.84.",
        "Divide both sides by 1.039 to solve for the tension T: T = 546.84 ÷ 1.039 = 526.2 N.",
        "Round to 2 significant figures: T = 530 N.",
      ],
      watchOut:
        "Three huge traps on this extended challenge: (1) Forgetting sin 60° and just doing 546.8 ÷ 1.2 = 456 N — that wrongly treats the slanted rope as pulling straight up at 90°! (2) Using cos 60° instead of sin 60° — remember the horizontal pull (T cos 60°) points straight toward her feet (through the pivot), so it has ZERO turning effect; only the vertical pull (T sin 60°) turns her anticlockwise! (3) Make sure your calculator is in DEGREES mode, not radians.",
    },
  },
};
