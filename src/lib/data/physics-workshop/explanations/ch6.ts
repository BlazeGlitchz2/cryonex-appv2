import type { ChapterDeepExplanations } from "./types";

export const CH6_EXPLANATIONS: ChapterDeepExplanations = {
  chapterNumber: 6,
  mcqs: {
    1: {
      inPlainEnglish:
        "The air trapped inside a bicycle tyre warms up. The question asks which of the seven official IGCSE energy stores gets bigger when something gets hotter.",
      conceptFromZero:
        "Every object is made of tiny moving particles. The higher the temperature of a substance, the faster its particles whizz around and vibrate, and the more energy is held in its internal (thermal) energy store. In IGCSE Physics 0625, 'internal store' and 'thermal store' refer to the energy linked to the temperature and particle motion of an object.",
      steps: [
        "Spot the key clue in the question: 'The temperature of the air in the tyre increases.'",
        "Connect temperature to the right energy store: higher temperature always means more energy in the internal (thermal) store.",
        "Check if anything else changed: no chemical reaction happened, no electric charge built up, and no atomic nuclei split or fused.",
        "Match 'internal store' to option C.",
      ],
      whyRightAndWrong:
        "C is right because a temperature rise directly increases the internal (thermal) energy store as the air particles move faster. A (chemical) is for fuels, food, or batteries; B (electrostatic) is for separated electric charges like a rubbed balloon; D (nuclear) is energy locked inside atomic nuclei.",
    },
    2: {
      inPlainEnglish:
        "You are given four short lists of three physics words. Pick the one list where ALL three items are genuine energy stores — with no energy transfer pathways snuck in.",
      conceptFromZero:
        "IGCSE Physics separates energy STORES (places where energy can sit and be kept, like money in bank accounts) from energy TRANSFERS (ways energy moves from one store to another, like bank transfers). The 7 main stores are: kinetic, gravitational potential, chemical, elastic (strain), nuclear, electrostatic, and internal (thermal). Light, sound, heating, and electricity are transfer pathways (radiation, waves, electrical working) — NOT stores!",
      steps: [
        "List the 7 real energy stores in your head: kinetic, gravitational potential, chemical, elastic, nuclear, electrostatic, and internal (thermal).",
        "Scan the four options for the classic exam intruder: the word 'light'.",
        "Light is electromagnetic radiation moving energy from place to place — you cannot bottle up light as an energy store — so eliminate every list containing 'light'.",
        "Check the remaining list (B): electrostatic, kinetic, and nuclear are all on the official energy stores list.",
      ],
      whyRightAndWrong:
        "B is right because electrostatic, kinetic, and nuclear are all genuine energy stores. A, C, and D are all wrong for the exact same reason: each one includes 'light', which is a transfer pathway (radiation), not an energy store.",
    },
    3: {
      inPlainEnglish:
        "When you lie down on a spring mattress, your weight squashes the metal springs inside it. Which energy store inside the mattress grows because those springs are squashed?",
      conceptFromZero:
        "Whenever you stretch, squash (compress), or bend a springy object and it wants to bounce back to its original shape, you are loading energy into its elastic (strain) potential energy store. Think of a stretched rubber band, a drawn bow, or a squashed bed spring — they all hold elastic energy until you let go.",
      steps: [
        "Look at the diagram and read the clue: the mattress contains 'compression springs' that get squashed when a person lies on them.",
        "Ask what happens when the person gets up: the springs spring back to their original height.",
        "Energy stored by reversibly squashing or stretching a material is always called elastic (or strain) energy.",
        "Select option C (elastic).",
      ],
      whyRightAndWrong:
        "C is right because compressing springs stores energy in their elastic (strain) store. A (gravitational potential) actually decreases as the top of the mattress moves lower; B (chemical) is stored in food, fuels, or batteries; D (kinetic) is only for moving objects, not stationary squashed springs.",
    },
    4: {
      inPlainEnglish:
        "Follow a tennis ball's energy story in three snapshots: held up high at position 1, falling through the air, and then squashing flat against the hard floor at position 2.",
      conceptFromZero:
        "Energy never disappears — it shifts from one store to another as an object's height, speed, and shape change. Height means gravitational potential energy, movement means kinetic energy, and being squashed or stretched like a spring means elastic (strain) energy.",
      steps: [
        "Snapshot 1 (held high at position 1): the ball is up off the ground and not moving yet, so its energy starts in the gravitational potential store.",
        "Falling down (between 1 and 2): the ball loses height and speeds up, so gravitational potential energy transfers into kinetic energy.",
        "Snapshot 2 (squashed against the floor): the ball momentarily stops and deforms like a compressed spring, so kinetic energy transfers into the elastic (strain) store.",
        "Put the chain in order: gravitational potential → kinetic → elastic (strain), which is option B.",
      ],
      whyRightAndWrong:
        "B is right because it matches the exact order: high up (gravitational potential) → falling fast (kinetic) → squashed flat (elastic/strain). A is wrong because squashing a ball does not create chemical energy. C and D are wrong because they start with kinetic energy even though the ball is dropped from rest at height.",
    },
    5: {
      inPlainEnglish:
        "A falling stone starts with 46 J of gravitational potential energy. On the way down, air resistance steals 21 J of that energy as heat. How much energy is left over to make the stone move faster (kinetic energy)?",
      conceptFromZero:
        "By the law of conservation of energy, total energy before equals total energy after. As the stone falls, the gravitational potential energy it loses splits into two places: kinetic energy (making the stone speed up) plus thermal energy wasted doing work against air resistance. So: GPE lost = KE gained + work done against air resistance.",
      steps: [
        "Write down the energy budget: Total starting GPE = 46 J.",
        "Identify the energy 'tax' taken by air resistance: work done against air resistance = 21 J.",
        "Rearrange the conservation rule to find the leftover kinetic energy: KE gained = GPE lost − work against air resistance.",
        "Subtract carefully: 46 J − 21 J = 25 J, which is option B.",
      ],
      whyRightAndWrong:
        "B (25 J) is right because 46 − 21 = 25 J remains for the kinetic store. A (21 J) is just the energy lost to air resistance, not the kinetic energy. C (46 J) wrongly ignores air resistance completely. D (67 J) comes from adding 46 + 21, which would magically create extra energy out of nowhere!",
    },
    6: {
      inPlainEnglish:
        "Water leaves a high lake and rushes downhill as a stream, rubbing against the riverbed and rocks on the way. Which arrow shows where the energy starts and which two stores it ends up in?",
      conceptFromZero:
        "Anything moving downhill loses height, so its gravitational potential energy store decreases. Because the water speeds up as it flows, some of that energy enters the kinetic store; meanwhile, friction between the water and the rocks warms everything up slightly, transferring the rest into the internal (thermal) store.",
      steps: [
        "Identify the starting store: the lake is high up on a hill, so the water starts with gravitational potential energy.",
        "Identify the useful movement store: as the water flows downhill, it is moving, so it gains kinetic energy.",
        "Identify the wasted friction store: rubbing against rocks and swirling creates friction, which warms the water and rocks — that is internal (thermal) energy.",
        "Write the full transfer: gravitational potential energy → kinetic energy + internal energy (option B).",
      ],
      whyRightAndWrong:
        "B is right because losing height (GPE) feeds both the water's motion (kinetic) and friction heating (internal). A is wrong because flowing downhill does not create chemical energy and does not start from kinetic energy. C is wrong because the water gains kinetic energy rather than losing it. D is wrong because moving downhill decreases GPE, not increases it.",
    },
    7: {
      inPlainEnglish:
        "Look at the Sankey diagram for a filament lamp: 100 J of electrical energy goes in, 20 J comes out as useful light, and 80 J is wasted as heat. Work out the lamp's percentage efficiency.",
      conceptFromZero:
        "Efficiency tells you what percentage of the energy you put into a device actually does the job you want. The formula is: Efficiency = (useful energy output ÷ total energy input) × 100%. In a Sankey diagram, the arrow pointing straight ahead is usually the useful output, and the arrow bending downwards is the wasted energy.",
      steps: [
        "Read the total input from the left of the Sankey diagram: total input = 100 J.",
        "Identify the useful output for a lamp: a lamp's job is to give light, so useful output = 20 J (the 80 J of thermal energy is wasted).",
        "Plug both numbers into the efficiency formula: Efficiency = (20 ÷ 100) × 100%.",
        "Calculate: 20 ÷ 100 = 0.20, and 0.20 × 100% = 20%, which is option B.",
      ],
      whyRightAndWrong:
        "B (20%) is right because 20 J out of 100 J is useful light. C (80%) is the biggest trap — that is the percentage WASTED as heat, not the efficiency! A (10%) and D (90%) do not match the numbers on the diagram.",
    },
    8: {
      inPlainEnglish:
        "An electric motor gets 1200 J of energy, and 75% of it is turned into useful movement. Watch the wording carefully: the question asks how much energy is WASTED, not how much is useful!",
      conceptFromZero:
        "Total input energy always splits cleanly into useful energy plus wasted energy (100% total). If a device is 75% efficient, then 75% of the input is useful and the remaining 100% − 75% = 25% is wasted (usually as heat and sound).",
      steps: [
        "Find the useful energy output first: 75% of 1200 J = 0.75 × 1200 = 900 J.",
        "Subtract the useful output from the total input to find the wasted energy: Wasted = 1200 J − 900 J = 300 J.",
        "Double-check with the wasted percentage: 100% − 75% = 25% wasted, and 0.25 × 1200 = 300 J. Both methods match!",
        "Pick option A (300 J).",
      ],
      whyRightAndWrong:
        "A (300 J) is right because 25% of 1200 J is wasted. C (900 J) is the #1 exam trap — that is the USEFUL energy, not the wasted energy! D (1600 J) comes from dividing 1200 ÷ 0.75, which is impossible because wasted energy can never be larger than the 1200 J you put in. B (450 J) is an arithmetic slip.",
    },
    9: {
      inPlainEnglish:
        "A 4.0 kg trolley is rolling at 5.0 m/s. Use the kinetic energy formula to calculate how many joules of kinetic energy it has.",
      conceptFromZero:
        "Kinetic energy is the energy of a moving object, given by Eₖ = ½mv², where m is mass in kg and v is speed in m/s. Notice the little ² sits ONLY on the speed v — you must square v first, and never square m or ½.",
      steps: [
        "Check units first: mass m = 4.0 kg (already in kg) and speed v = 5.0 m/s (already in m/s). No conversions needed.",
        "Write the formula: Eₖ = ½ × m × v² = 0.5 × 4.0 × 5.0².",
        "Square the speed FIRST: 5.0² = 5.0 × 5.0 = 25.",
        "Multiply everything together: 0.5 × 4.0 = 2.0, then 2.0 × 25 = 50 J (option C).",
      ],
      whyRightAndWrong:
        "C (50 J) is right because 0.5 × 4.0 × 25 = 50 J. A (10 J) forgot to square the speed (0.5 × 4 × 5 = 10). B (20 J) forgot both the ½ and squaring (4 × 5 = 20). D (100 J) squared the speed correctly but forgot to multiply by ½ (4 × 25 = 100).",
    },
    10: {
      inPlainEnglish:
        "A car keeps the exact same mass, but the driver doubles its speed (for example, from 10 m/s to 20 m/s). How many times bigger does its kinetic energy become?",
      conceptFromZero:
        "In Eₖ = ½mv², kinetic energy is proportional to v SQUARED (v²), not just v. That means speed has a supercharged effect on kinetic energy: whatever factor you multiply the speed by, the kinetic energy multiplies by that factor squared (2² = 4, 3² = 9, etc.).",
      steps: [
        "Start with the kinetic energy formula: Eₖ = ½ × m × v².",
        "Replace v with 2v (doubled speed) while keeping m the same: new Eₖ = ½ × m × (2v)².",
        "Square the whole bracket (2v)² = 2² × v² = 4v², giving new Eₖ = 4 × (½mv²).",
        "Test with easy numbers if you want to be 100% sure: let m = 2 kg. At v = 1 m/s, Eₖ = 0.5 × 2 × 1² = 1 J. At v = 2 m/s, Eₖ = 0.5 × 2 × 2² = 4 J — four times bigger (option D).",
      ],
      whyRightAndWrong:
        "D (increases by a factor of 4) is right because doubling v multiplies v² by 2² = 4. B (doubles) is the classic trap for students who forget the square on v. A (halves) goes the wrong way, and C (triples) has no mathematical basis here.",
    },
    11: {
      inPlainEnglish:
        "A 60 kg diver jumps off a 10 m high platform. When she is still 4.0 m above the water (NOT yet at the water!), how much kinetic energy has she gained so far?",
      conceptFromZero:
        "With no air resistance, every joule of gravitational potential energy the diver loses turns straight into kinetic energy: KE gained = ΔEₚ lost = m × g × Δh. The golden rule is that Δh means the VERTICAL DISTANCE FALLEN, not her current height above the water!",
      steps: [
        "Find the height she has actually FALLEN (Δh): she started at 10 m and is now at 4.0 m, so Δh = 10 − 4.0 = 6.0 m.",
        "Write the gravitational potential energy change formula: ΔEₚ = m × g × Δh.",
        "Substitute m = 60 kg, g = 9.8 N/kg, and Δh = 6.0 m: ΔEₚ = 60 × 9.8 × 6.0.",
        "Multiply step by step: 60 × 9.8 = 588, then 588 × 6.0 = 3528 J.",
        "Round 3528 J to 3 significant figures: 3530 J, which matches option B.",
      ],
      whyRightAndWrong:
        "B (3530 J) is right because she fell 6.0 m, losing 60 × 9.8 × 6.0 = 3528 J ≈ 3530 J of GPE into KE. A (2350 J) is the #1 trap — it uses her remaining height 4.0 m (60 × 9.8 × 4.0 = 2352 J), which is the GPE she still has left! C (5880 J) uses the full 10 m as if she already hit the water. D (8230 J) wrongly adds 10 + 4.0 = 14 m.",
    },
    12: {
      inPlainEnglish:
        "Ball X has mass m and Ball Y is twice as heavy (mass 2m). Both are dropped from the exact same height with zero air resistance. Right before they hit the ground, compare how fast they are moving and how much kinetic energy each one has.",
      conceptFromZero:
        "When an object falls without air resistance, its lost GPE becomes KE: mgh = ½mv². Notice that mass m appears on BOTH sides, so you can divide both sides by m and it completely cancels out, leaving v = √(2gh)! That is why heavy and light objects fall at the exact same speed in a vacuum — yet the heavier object still carries more kinetic energy because Eₖ = ½mv² (and mgh) is directly proportional to mass.",
      steps: [
        "Compare their speeds using conservation of energy: mgh = ½mv².",
        "Cancel mass m from both sides: gh = ½v², so v = √(2gh). Since g and h are identical for X and Y, both balls hit the ground at the EXACT SAME SPEED.",
        "Compare their kinetic energies: for X, Eₖ = mgh (or ½mv²). For Y (mass 2m), Eₖ = (2m)gh = 2mgh (or ½(2m)v²).",
        "Because Y has twice the mass at the same speed (and started with twice the GPE), Y has TWICE the kinetic energy. That is option A.",
      ],
      whyRightAndWrong:
        "A is right: mass cancels in v = √(2gh) so both have the same speed, while doubling mass doubles kinetic energy. B and D are wrong because heavier objects do NOT fall faster when there is no air resistance. C is wrong because at the same speed, a ball with twice the mass has twice the kinetic energy, not the same.",
    },
  },
  structuredParts: {
    "1:(a) (i)": {
      inPlainEnglish:
        "The command word 'Show that' means the examiner already gave you the approximate answer (1100 MW) and wants you to write out every step of the arithmetic so they can see how you got a more precise number that rounds to 1100 MW.",
      conceptFromZero:
        "In a Sankey diagram, total power flowing IN on the left must ALWAYS equal the sum of all the arrows flowing OUT (useful + every wasted branch), because energy/power is conserved. Notice that all numbers are already in megawatts (MW), so you do not need to convert to watts.",
      steps: [
        "Read the total input power on the left of Fig. 3.1: Total input = 3400 MW.",
        "List ALL THREE wasted downward arrows carefully: 2200 MW (thermal), 40 MW (power station use), and 25 MW (transmission).",
        "Add the three wasted branches together: Total wasted = 2200 + 40 + 25 = 2265 MW. (This earns the method mark M1.)",
        "Subtract total wasted from total input: Useful power output = 3400 − 2265 = 1135 MW.",
        "Write the unrounded value clearly and round it to match the question: 1135 MW ≈ 1100 MW (to 2 significant figures). (This earns the accuracy mark A1.)",
      ],
      watchOut:
        "Students often miss one of the tiny wasted arrows (40 MW or 25 MW) and only subtract 2200 MW, getting 1200 MW instead of 1135 MW. Also, in a 'Show that' question you MUST show the unrounded value (1135 MW) before rounding to 1100 MW!",
    },
    "1:(a) (ii)": {
      inPlainEnglish:
        "Use your useful power output from part (a)(i) and the total input power from Fig. 3.1 to work out what percentage of the coal's power actually leaves the station as useful electricity.",
      conceptFromZero:
        "Efficiency works with power just as well as with energy: Efficiency = (useful power output ÷ total power input) × 100%. Because both powers are in MW, the 'MW' units cancel straight out without needing to convert to watts.",
      steps: [
        "Write down the efficiency equation: Efficiency = (useful power output ÷ total power input) × 100%.",
        "Substitute the unrounded useful power (1135 MW) and total input (3400 MW): Efficiency = (1135 ÷ 3400) × 100%. (Note: using 1100 MW also earns full credit here.)",
        "Divide first: 1135 ÷ 3400 = 0.33382...",
        "Multiply by 100 to convert to a percentage: 0.33382... × 100% = 33.38% ≈ 33% (or 33.4%; if you used 1100 MW, 1100 ÷ 3400 × 100% = 32.4% → 32%).",
      ],
      watchOut:
        "Do NOT put the fraction upside down (3400 ÷ 1135 gives 300%, which is impossible — efficiency can NEVER be over 100%!). Also check the answer line: it has a '%' sign, so remember to multiply by 100.",
    },
    "2:(a)": {
      inPlainEnglish:
        "The command word 'State' asks for the exact, standard textbook definition of the principle of conservation of energy — short, clear, and using the right IGCSE wording.",
      conceptFromZero:
        "Energy in the universe works like a fixed pile of building blocks: you can move the blocks from one box (store) to another, but you can never make new blocks appear out of thin air or make existing blocks vanish completely.",
      steps: [
        "Write the first half of the golden Cambridge sentence: 'Energy cannot be created or destroyed...'",
        "Write the second half using modern IGCSE store wording: '...it can only be transferred from one store to another.'",
        "Optional bonus phrasing that confirms the same idea: '(the total amount of energy in a closed system remains constant).'",
      ],
      watchOut:
        "Avoid vague answers like 'energy is saved' or 'energy stays the same everywhere' without saying it cannot be created or destroyed and only transfers between stores — examiners specifically look for both halves.",
    },
    "2:(b) (i)": {
      inPlainEnglish:
        "In Fig. 2.1, the petrol car starts with 100% chemical energy, and 70% goes into internal (thermal) energy and sound. Find the missing percentage that goes into the kinetic store.",
      conceptFromZero:
        "Because energy is conserved (the rule you just stated in part (a)!), all the outgoing percentage branches in an energy flow diagram must add up to exactly 100%.",
      steps: [
        "Read the total input from Fig. 2.1: 100% (chemical energy store).",
        "Read the wasted branch from Fig. 2.1: 70% (internal/thermal energy store and sound).",
        "Subtract the wasted percentage from 100%: 100% − 70% = 30%.",
        "Write 30 on the answer line (the % symbol is already printed after the line).",
      ],
      watchOut:
        "Even though 100 − 70 = 30 is easy to do in your head, this part is worth 2 marks (M1 + A1) — always write down '100 − 70 = 30%' so your working is clearly shown.",
    },
    "2:(b) (ii)": {
      inPlainEnglish:
        "Compare the petrol car (Fig. 2.1) with the electric car (Fig. 2.2), name which car is more efficient, and explain WHY using the numbers from the two diagrams.",
      conceptFromZero:
        "A car's useful job is moving forward, so the useful energy store is the KINETIC store. Whichever car turns a bigger percentage of its 100% input into kinetic energy (and wastes a smaller percentage as thermal energy) is more efficient.",
      steps: [
        "Compare the useful kinetic output of both cars: Petrol car = 30% kinetic; Electric car = 70% kinetic.",
        "State your choice clearly: 'The electric car is more efficient.'",
        "Give the exact physics reason quoting the figures: '...because a greater percentage (70% compared to 30%) of its input energy is transferred usefully to the kinetic energy store (and less is wasted as thermal energy).'",
      ],
      watchOut:
        "Never just write 'The electric car' without a reason, and don't say 'it uses less energy' — both diagrams show 100% input, so efficiency is specifically about a greater PROPORTION (percentage) transferred usefully into kinetic energy.",
    },
    "3:(a)": {
      inPlainEnglish:
        "You know the ball's mass (0.18 kg) and gravitational field strength (g = 9.8 N/kg). Write down the weight formula first, then calculate the downward force of gravity (weight) on the ball in newtons.",
      conceptFromZero:
        "Mass (in kg) is how much matter is in an object, while weight (in N) is the gravitational pull acting on that mass. On Earth, every 1 kg gets pulled down by 9.8 N, so Weight = mass × gravitational field strength, or W = m × g.",
      steps: [
        "State the equation explicitly (this earns a dedicated mark B1!): W = m × g.",
        "Check units: mass m = 0.18 kg (already in kg) and g = 9.8 N/kg.",
        "Substitute and multiply: W = 0.18 × 9.8 = 1.764 N.",
        "Round sensibly to 2 significant figures (matching 0.18 and 9.8): W = 1.8 N (writing 1.764 N ≈ 1.8 N is great practice).",
      ],
      watchOut:
        "This question specifically says 'State the equation you use' — if you skip writing W = m × g and jump straight to 0.18 × 9.8, you risk throwing away the equation mark! Also use g = 9.8 N/kg as instructed in the stem, NOT 10.",
    },
    "3:(b)": {
      inPlainEnglish:
        "The ball drops 1.4 m to the floor. 'Show that' means you must prove with clear working that the gravitational potential energy it loses rounds to 2.5 J.",
      conceptFromZero:
        "Gravitational potential energy lost when an object drops by vertical height Δh is ΔEₚ = m × g × Δh (which is the same as weight × height, W × Δh). Because you are proving a 'show that' value, always use the exact original numbers (0.18 × 9.8 × 1.4) and write down at least one extra decimal place before rounding.",
      steps: [
        "Write the GPE equation: ΔEₚ = m × g × Δh.",
        "Substitute the exact values from the question: ΔEₚ = 0.18 × 9.8 × 1.4 (using unrounded 0.18 × 9.8 = 1.764 avoids rounding errors).",
        "Multiply carefully: 1.764 × 1.4 = 2.4696 J.",
        "Show the rounding step clearly: 2.4696 J ≈ 2.5 J (to 2 significant figures).",
      ],
      watchOut:
        "Never just write '2.5 J' as your answer to a 'Show that' question! You MUST show the unrounded value (2.47 J or 2.4696 J) to prove you actually calculated it rather than copying 2.5 from the prompt.",
    },
    "3:(c)": {
      inPlainEnglish:
        "Pretend all 2.5 J of energy from part (b) turns into kinetic energy right before the ball hits the floor. Work backwards from the kinetic energy formula to find the ball's speed in m/s.",
      conceptFromZero:
        "Kinetic energy is Eₖ = ½mv². To find the speed v when you already know Eₖ and m, you undo the formula step by step: multiply both sides by 2, divide by m to get v², and finally take the square root √ to turn v² into v: v = √(2Eₖ ÷ m).",
      steps: [
        "Write the kinetic energy formula and plug in Eₖ = 2.5 J and m = 0.18 kg: 2.5 = 0.5 × 0.18 × v².",
        "Simplify the right side: 0.5 × 0.18 = 0.09, so 2.5 = 0.09 × v² (equivalently, v² = (2 × 2.5) ÷ 0.18 = 5.0 ÷ 0.18).",
        "Divide to find v²: v² = 5.0 ÷ 0.18 = 27.777... ≈ 27.78.",
        "Take the square root to find v: v = √27.777... = 5.2704... m/s.",
        "Round to 2 significant figures: speed = 5.3 m/s.",
      ],
      watchOut:
        "The #1 mistake on IGCSE kinetic energy rearrangements is stopping at v² = 27.8 and forgetting to press the square-root button! Always check: does 5.3 m/s sound realistic for a ball dropped from chest height? Yes (27.8 m/s would be 100 km/h!).",
    },
    "3:(d)": {
      inPlainEnglish:
        "After hitting the floor, the ball bounces back up more slowly than it fell. Besides having a smaller speed, what ELSE is different about its velocity?",
      conceptFromZero:
        "Speed is a scalar (size only), whereas velocity is a VECTOR — it has both magnitude (speed) AND direction. Even if two objects move at the same speed, their velocities are different if they travel in different directions.",
      steps: [
        "Recall the two parts of velocity: magnitude (speed) and direction.",
        "The question already told you the magnitude (speed) is smaller, so the other difference MUST be the direction.",
        "Compare before and after the bounce: before impact it was moving downwards; after bouncing it is moving upwards.",
        "Write a clear 1-mark answer: 'Its direction is reversed / opposite (it moves upwards instead of downwards).'",
      ],
      watchOut:
        "Do NOT say 'it decelerates' or 'it has less kinetic energy' — the question specifically asks how its VELOCITY differs from part (c), so the examiner is testing whether you know velocity includes direction.",
    },
    "4:(a)": {
      inPlainEnglish:
        "Look at the straight-line speed–time graph rising from (0 s, 0 m/s) to (0.60 s, 5.9 m/s). Prove that the ball fell a distance of about 1.8 m during those 0.60 seconds.",
      conceptFromZero:
        "On ANY speed–time graph, the distance travelled equals the AREA UNDER THE LINE. Because the ball started from rest and accelerated uniformly, the shape under the line is a right-angled triangle, and the area of a triangle is ½ × base × height (NOT base × height!).",
      steps: [
        "State the rule: Distance travelled = area under the speed–time graph = ½ × base × height.",
        "Read the triangle's base (time) from the horizontal axis: base = 0.60 s.",
        "Read the triangle's height (final speed) from the vertical axis: height = 5.9 m/s.",
        "Calculate the area: Distance = ½ × 0.60 × 5.9 = 0.30 × 5.9 = 1.77 m.",
        "Round to 2 significant figures to complete the 'Show that': 1.77 m ≈ 1.8 m. (If you read the endpoint as 6.0 m/s, ½ × 0.60 × 6.0 = 1.8 m.)",
      ],
      watchOut:
        "The biggest trap is using Distance = speed × time = 5.9 × 0.60 = 3.54 m! That only works for CONSTANT speed — here the ball started at 0 m/s and sped up, so you MUST include the ½ for the triangle area.",
    },
    "4:(b)": {
      inPlainEnglish:
        "Now that you know the ball fell 1.8 m to reach the ground, calculate how much gravitational potential energy was stored in the 0.54 kg ball right before it was let go.",
      conceptFromZero:
        "Gravitational potential energy depends on three things: mass (m), gravitational field strength (g = 9.8 N/kg), and height above the ground (h). The formula is Eₚ = m × g × h, and when you multiply kg × (N/kg) × m, you get joules (J).",
      steps: [
        "Write down the GPE formula: Eₚ = m × g × h.",
        "Identify each value: m = 0.54 kg (from the stem), g = 9.8 N/kg (from the stem), and h = 1.8 m (the height shown in part (a)).",
        "Multiply step by step: 0.54 × 9.8 = 5.292.",
        "Now multiply by the height: 5.292 × 1.8 = 9.5256 J ≈ 9.53 J.",
        "Round to 2 significant figures: Eₚ = 9.5 J.",
      ],
      watchOut:
        "When a previous part says 'Show that the distance is 1.8 m', use that clean value 1.8 m in the next part as the mark scheme does (0.54 × 9.8 × 1.8 = 9.53 J ≈ 9.5 J). Also double-check you used g = 9.8 N/kg, not 10.",
    },
    "4:(c)": {
      inPlainEnglish:
        "Without doing a long new calculation, figure out how much kinetic energy the ball has when it has dropped halfway down to the ground (ignoring air resistance).",
      conceptFromZero:
        "Because air resistance is ignored, total mechanical energy is conserved (GPE lost = KE gained). Gravitational potential energy Eₚ = mgh is directly proportional to height h, so when the ball has lost HALF of its height, exactly HALF of its starting GPE has converted into kinetic energy!",
      steps: [
        "Use the starting GPE from part (b): initial Eₚ = 9.53 J (exact: 9.5256 J).",
        "At halfway down, half the height is lost, so half the initial GPE has transferred into the kinetic energy store.",
        "Divide by 2: Eₖ = ½ × 9.53 = 4.765 J (or 9.5256 ÷ 2 = 4.7628 J; you can also check with mgh = 0.54 × 9.8 × 0.90 = 4.7628 J).",
        "Round to 2 significant figures: kinetic energy = 4.8 J.",
      ],
      watchOut:
        "Don't confuse halfway in HEIGHT with halfway in TIME! Halfway down in height means half the GPE has converted, so you simply halve the energy — you do NOT need to find the speed at halfway.",
    },
    "5:(a)": {
      inPlainEnglish:
        "A 65 kg skier glides down a 40 m vertical drop from rest and reaches 22 m/s at the bottom. Work out TWO separate numbers: (1) how much GPE the skier lost, and (2) how much kinetic energy the skier actually gained.",
      conceptFromZero:
        "In the real world (with snow friction and air drag), the kinetic energy gained at the bottom is LESS than the gravitational potential energy lost at the top. That is why you MUST calculate ΔEₚ = mgh and Eₖ = ½mv² completely separately — never assume they are equal unless the question says to ignore friction!",
      steps: [
        "First calculate the loss in GPE using ΔEₚ = m × g × Δh with m = 65 kg, g = 9.8 N/kg, and Δh = 40 m.",
        "Multiply carefully: 65 × 9.8 = 637, then 637 × 40 = 25 480 J (≈ 25 500 J).",
        "Next calculate the gain in kinetic energy using Eₖ = ½ × m × v² with m = 65 kg and v = 22 m/s.",
        "Square the speed FIRST: 22² = 22 × 22 = 484.",
        "Multiply out: 0.5 × 65 = 32.5, then 32.5 × 484 = 15 730 J. Write ΔEₚ = 25 480 J and Eₖ = 15 730 J.",
      ],
      watchOut:
        "Two classic traps here: (1) forgetting to square 22 (doing 0.5 × 65 × 22 = 715 J, which is way too tiny), and (2) assuming Eₖ equals ΔEₚ without calculating ½mv² — in a real ski run, friction takes a big chunk of the energy!",
    },
    "5:(b)": {
      inPlainEnglish:
        "The skier lost 25 480 J of gravitational potential energy, yet only gained 15 730 J of kinetic energy. Where did the missing joules go? They warmed up the skis, snow, and air — subtract to find how many joules went to thermal stores.",
      conceptFromZero:
        "Conservation of energy says no energy ever vanishes: GPE lost = KE gained + thermal energy transferred by friction and air drag. Rearranging gives: thermal energy = GPE lost − KE gained.",
      steps: [
        "Take your unrounded GPE lost from part (a): ΔEₚ = 25 480 J.",
        "Take your kinetic energy gained from part (a): Eₖ = 15 730 J.",
        "Subtract KE gained from GPE lost: 25 480 − 15 730 = 9750 J.",
        "Check that the pieces add back up: 15 730 + 9750 = 25 480 J. Exact match!",
      ],
      watchOut:
        "Use the exact unrounded value 25 480 J from part (a) instead of rounding early to 25 500 J, so your subtraction lands cleanly on 9750 J. Never add the two numbers together!",
    },
  },
};
