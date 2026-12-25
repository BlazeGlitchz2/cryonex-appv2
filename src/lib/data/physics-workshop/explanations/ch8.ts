import type { ChapterDeepExplanations } from "./types";

export const CH8_EXPLANATIONS: ChapterDeepExplanations = {
  chapterNumber: 8,
  mcqs: {
    1: {
      inPlainEnglish:
        "Something is moving, and a 50 N braking (resistive) force pushes against it for 5.0 m until it stops. The question asks how much mechanical work that braking force did.",
      conceptFromZero:
        "In physics, 'work done' means transferring energy by pushing or pulling an object through a distance. Whenever a steady force F acts along the line of motion over a distance d, the work done is W = F × d, measured in joules (J). The bigger the force or the farther it pushes, the more energy gets transferred — here, the braking force transfers the object's kinetic energy into heat.",
      steps: [
        "Write down what you are given and check the units: resistive force F = 50 N (already in newtons) and distance d = 5.0 m (already in metres).",
        "Recall the work done formula: W = F × d.",
        "Substitute the numbers into the formula: W = 50 × 5.0.",
        "Multiply: 50 × 5.0 = 250, and add the unit of work, joules (J), giving 250 J.",
      ],
      whyRightAndWrong:
        "D (250 J) is correct because W = F × d = 50 × 5.0 = 250 J. A (0.10 J) divides distance by force (5.0 ÷ 50). B (10 J) divides force by distance (50 ÷ 5.0). C (55 J) adds the two numbers (50 + 5.0) instead of multiplying them.",
    },
    2: {
      inPlainEnglish:
        "A box with a mass of 2.0 kg (which weighs 20 N) is carried up a staircase that goes 1.2 m straight up and 1.8 m sideways. You need to pick the exact multiplication that gives the work done against gravity.",
      conceptFromZero:
        "Work done is W = force × distance moved IN THE DIRECTION of that force. Gravity pulls straight downward with a force equal to the box's weight (in newtons, N — never its mass in kg!). Because you are pushing straight upward against gravity, only the vertical height you lift the box counts; moving sideways does not fight gravity at all.",
      steps: [
        "Identify the force needed to lift the box against gravity: this is its weight = 20 N (ignore the mass of 2.0 kg because mass is not a force).",
        "Look at the staircase diagram and pick the distance in the same vertical direction as gravity: vertical height = 1.2 m (ignore the 1.8 m horizontal width).",
        "Plug both values into W = force × distance in the direction of the force: W = 20 × 1.2.",
        "Match this exact expression to the choices (the question does not even ask you to multiply it out).",
      ],
      whyRightAndWrong:
        "B (20 × 1.2) is correct because it multiplies the upward lifting force (weight = 20 N) by the vertical distance lifted (1.2 m). A (2.0 × 1.8) makes both classic mistakes at once by using mass instead of weight and horizontal width instead of vertical height. C (2.0 × 1.2) uses the mass in kg instead of the weight in N. D (20 × 1.2 × 1.8) wrongly multiplies by the horizontal distance as well.",
    },
    3: {
      inPlainEnglish:
        "A block starts completely still on the ground and is pulled up to a higher point Y, where it is still moving (and there is no air resistance). P is the gravitational potential energy it gained, Q is the kinetic energy it has at Y, and you need the total mechanical work done on the block.",
      conceptFromZero:
        "Work done is simply the total amount of energy transferred to an object (W = ΔE). Think of energy like money placed into different bank accounts (energy stores): if there is no air resistance wasting energy as heat, every single joule of work you put into the block must end up inside one of its energy stores.",
      steps: [
        "Check the starting state: the mass starts at rest on the ground, so it begins with 0 gain in gravitational energy and 0 kinetic energy.",
        "List every energy store that increased by the time the block reaches Y: gravitational potential energy increased by P, and kinetic energy increased by Q.",
        "Check for wasted energy: the question tells us 'there is no air resistance', so 0 J is lost to thermal energy.",
        "Add all the energy gains together to find the total mechanical work done: W = total energy transferred = P + Q.",
      ],
      whyRightAndWrong:
        "A (P + Q) is correct because the lifting force had to supply BOTH the energy to raise the block (P) AND the energy to speed it up (Q). B (P − Q) and C (Q − P) wrongly subtract one energy gain from the other, as if gaining speed somehow reduced the work needed. D (P × Q) multiplies two energies together, which does not even have the units of energy.",
    },
    4: {
      inPlainEnglish:
        "A builder carries a 170 N concrete block up a 2.6 m slanted ladder to place it on a platform 2.1 m above the ground. You need the useful work done against gravity on one block, with the right unit.",
      conceptFromZero:
        "When you lift something against gravity, the useful work done equals the gain in gravitational potential energy: W = weight × vertical height. It does not matter whether you take a slanted ladder, a winding staircase, or a straight elevator — gravity only pulls vertically, so only the vertical height above the ground counts. Also, work is a form of energy transfer, so its unit is always joules (J), never watts (W).",
      steps: [
        "Confirm the force needed against gravity: the block's weight is already given in newtons as 170 N (do NOT multiply by 9.8 or 10).",
        "Choose the vertical height from the diagram: the platform is 2.1 m above the ground (ignore the 2.6 m slanted ladder length).",
        "Calculate the work done: W = weight × vertical height = 170 × 2.1 = 357 J.",
        "Round 357 J to 2 significant figures to match the options: 357 J ≈ 360 J, and make sure the unit is J (joules), not W (watts).",
      ],
      whyRightAndWrong:
        "A (360 J) is correct because 170 N × 2.1 m = 357 J ≈ 360 J, and joules (J) is the unit of work. B (440 J) falls into the slant-length trap by multiplying 170 × 2.6 = 442 J ≈ 440 J. C (360 W) gets the right number but uses watts (the unit of power, not work). D (440 W) gets both the distance and the unit wrong.",
    },
    5: {
      inPlainEnglish:
        "A box of mass m slides down a ramp of slant length l and drops through a vertical height d, while friction F pushes backwards along the ramp. You have to pick the table row that gives the correct formula for (1) loss in gravitational potential energy and (2) work done against friction.",
      conceptFromZero:
        "Every force must be paired with the distance moved in THAT force's own direction! Gravity acts straight downward, so gravitational potential energy change always uses the vertical drop d (ΔGPE = m × g × d). Friction acts backwards along the ramp surface, so work done against friction always uses the slant length l along the ramp (W = F × l).",
      steps: [
        "Find the loss in gravitational potential energy: use ΔGPE = mass × gravitational field strength × vertical height change.",
        "Substitute the symbols from the diagram (mass = m, vertical drop = d): loss in g.p.e. = m × g × d = mgd.",
        "Find the work done against friction: use W = force × distance moved along the line of that force.",
        "Since friction F acts along the entire slope of length l, substitute those symbols: work done against friction = F × l = Fl.",
        "Match 'mgd' in the first column and 'Fl' in the second column to row A.",
      ],
      whyRightAndWrong:
        "A (mgd | Fl) is correct because gravity acts vertically over height d and friction acts along the slope of length l. B (mgd | Fd) gets g.p.e. right but wrongly pairs friction with the vertical drop d instead of the slope length l. C (mgl | Fl) gets friction right but wrongly uses the slant length l for gravitational potential energy. D (mgl | Fd) swaps both distances.",
    },
    6: {
      inPlainEnglish:
        "A student holds up a 50 N backpack and walks 20 m straight across a flat hallway at a steady speed. The question asks how much work the upward holding force does on the backpack.",
      conceptFromZero:
        "Work done is W = force × distance moved IN THE DIRECTION OF THE FORCE. If a force points at 90° (perpendicular) to the direction an object moves, that force pushes the object 0 m in its own direction — so it does ZERO work! That is why carrying a bag along a flat floor feels tiring to your muscles, yet in physics the upward force does 0 J of mechanical work on the bag because the bag's height never changes.",
      steps: [
        "Check the direction of the supporting force: your shoulders pull straight UPWARD with 50 N.",
        "Check the direction the backpack moves: it moves purely HORIZONTALLY across a level corridor (at 90° to the upward force).",
        "Find how far the backpack moves in the upward direction: vertical distance = 0 m.",
        "Substitute into W = F × d (in direction of force): W = 50 N × 0 m = 0 J.",
      ],
      whyRightAndWrong:
        "A (0 J) is correct because the upward force is perpendicular (90°) to the horizontal motion, so the distance moved in the direction of the force is 0 m. D (1000 J) is the classic trap of blindly multiplying 50 × 20 without checking directions. B (2.5 J) divides 50 ÷ 20, and C (70 J) adds 50 + 20 — both ignore the perpendicular-force rule.",
    },
    7: {
      inPlainEnglish:
        "An electric motor lifts the exact same load up by 2.0 m twice. On the second try, the scientist turns up the input power to the motor while its efficiency stays the same — what happens to (1) the useful work done lifting the load and (2) the time the lift takes?",
      conceptFromZero:
        "Work done and power are two different things! Useful work done lifting a load depends ONLY on the load's weight and how high you lift it (W = weight × height) — going faster does not change how much work is needed. Power is how FAST you do that work (P = W ÷ t, which rearranges to t = W ÷ P), so more useful power does the exact same job in less time.",
      steps: [
        "Check the useful work done: the same load is lifted through the same 2.0 m vertical height, so W = weight × 2.0 m is completely unchanged (stays the same).",
        "Check what happens to useful output power: input power increases and efficiency stays the same, so useful output power P also increases.",
        "Rearrange the power formula P = W ÷ t to solve for time: t = W ÷ P.",
        "Since W stays the same and you divide by a bigger P, the time taken t becomes smaller (decreases).",
        "Pick the row that says 'stays the same' for useful work done and 'decreases' for time taken.",
      ],
      whyRightAndWrong:
        "B (stays the same | decreases) is correct because lifting the same weight by the same 2.0 m requires the same work, and higher useful power completes that work faster. A and C are wrong because useful work cannot decrease when the weight and height are unchanged. D is wrong because increasing power reduces the time needed rather than keeping it the same.",
    },
    8: {
      inPlainEnglish:
        "A water pump does 460 000 J of work to fill a tank and takes 7 minutes to do it. You need to calculate the pump's power in kilowatts (kW).",
      conceptFromZero:
        "Power is the rate of doing work — how many joules of work are done every single second: P = W ÷ t. One watt (1 W) literally means 1 joule per second (1 J/s), so time MUST ALWAYS be in seconds before you divide! Finally, because 1 kilowatt (1 kW) = 1000 W, you divide watts by 1000 to get kilowatts.",
      steps: [
        "Convert the time from minutes into seconds: t = 7 minutes × 60 seconds/minute = 420 s.",
        "Write the power formula: P = W ÷ t.",
        "Substitute W = 460 000 J and t = 420 s: P = 460 000 ÷ 420 = 1095.2 W.",
        "Convert watts into kilowatts by dividing by 1000: 1095.2 W ÷ 1000 = 1.095 kW.",
        "Round to 2 significant figures to match the options: 1.095 kW ≈ 1.1 kW.",
      ],
      whyRightAndWrong:
        "A (1.1 kW) is correct because 460 000 J ÷ 420 s = 1095 W ≈ 1.1 kW. B (66 kW) is the minutes-trap: it forgets to convert 7 minutes to seconds (460 000 ÷ 7 = 65 714 W ≈ 66 kW). C (3200 kW) wrongly multiplies by 7 (460 000 × 7 ≈ 3 200 000). D (190 000 kW) wrongly multiplies by 420 s instead of dividing (460 000 × 420 ≈ 193 000 000).",
    },
    9: {
      inPlainEnglish:
        "A boy pedals a bicycle with an average useful power of 60 W for 2.0 minutes. The question asks for the total useful energy he transfers during that ride.",
      conceptFromZero:
        "Power tells you how many joules of energy are transferred each second (P = E ÷ t, and 1 W = 1 J/s). So 60 W means the boy transfers 60 joules EVERY SINGLE SECOND. To find the total energy transferred over a whole ride, rearrange the formula to E = P × t — and ALWAYS turn minutes into seconds first!",
      steps: [
        "Convert the time from minutes into seconds: t = 2.0 minutes × 60 = 120 s.",
        "Rearrange P = E ÷ t to make energy E the subject: E = P × t.",
        "Substitute P = 60 W and t = 120 s: E = 60 × 120.",
        "Multiply: 60 × 120 = 7200 J.",
      ],
      whyRightAndWrong:
        "D (7200 J) is correct because 60 J/s × 120 s = 7200 J. C (120 J) is the #1 trap: multiplying 60 × 2.0 without converting minutes into seconds. B (30 J) divides 60 ÷ 2.0, and A (0.50 J) divides 60 ÷ 120 instead of multiplying.",
    },
    10: {
      inPlainEnglish:
        "An electric car charger transfers 180 MJ (megajoules) of energy over 8.0 hours overnight. You need the charger's power.",
      conceptFromZero:
        "Power is energy transferred per second: P = E ÷ t, giving watts (W) ONLY when energy is in joules (J) and time is in seconds (s). Two big unit conversions appear here: 'mega' (M) means one million (1 MJ = 1 000 000 J = 10⁶ J), and 1 hour has 60 minutes × 60 seconds = 3600 seconds.",
      steps: [
        "Convert energy from megajoules (MJ) to joules (J): E = 180 × 1 000 000 = 180 000 000 J (or 1.8 × 10⁸ J).",
        "Convert time from hours to seconds: first 8.0 hours × 60 = 480 minutes, then 480 minutes × 60 = 28 800 s (same as 8.0 × 3600 = 28 800 s).",
        "Divide energy by time to get power in watts: P = 180 000 000 ÷ 28 800 = 6250 W.",
        "Convert watts into kilowatts by dividing by 1000: 6250 W ÷ 1000 = 6.25 kW, which rounds to 6.3 kW.",
      ],
      whyRightAndWrong:
        "A (6.3 kW) is correct because 180 000 000 J ÷ 28 800 s = 6250 W ≈ 6.3 kW. B (380 kW) converts hours to minutes (480) but forgets the second × 60 to get seconds (180 000 000 ÷ 480 = 375 000 W ≈ 380 kW). C (23 MW) forgets to convert hours at all (180 ÷ 8.0 = 22.5 ≈ 23). D (1400 MW) multiplies 180 × 8.0 instead of dividing.",
    },
    11: {
      inPlainEnglish:
        "A weightlifter lifts a stone ball onto a shelf in four different situations (small or large ball, low or high shelf), and every single lift takes the exact same amount of time. Which lift requires the greatest power?",
      conceptFromZero:
        "Power is work done divided by time: P = W ÷ t. When lifting an object vertically, the work done is W = m × g × h (mass × gravitational field strength × vertical height). Because all four lifts take the exact same time t, whichever lift does the MOST work W (biggest mass AND biggest height) automatically needs the MOST power.",
      steps: [
        "Write the power formula for lifting: P = W ÷ t = (m × g × h) ÷ t.",
        "Notice what stays the same across all four options: g is constant, and the question states 'each lift takes the same time' (so t is identical).",
        "See what makes P as large as possible: you need the largest mass m (the large, heavier stone ball) AND the greatest vertical height h (the high shelf).",
        "Compare the four situations: Situation D combines the large ball with the high shelf, giving the largest m × g × h and therefore the greatest power.",
      ],
      whyRightAndWrong:
        "D (large ball, high shelf) is correct because it maximizes both mass m and height h in the same time, giving the highest work and highest power. A (small ball, low shelf) gives the smallest power. B (large ball, low shelf) and C (small ball, high shelf) each maximize only one factor instead of both.",
    },
    12: {
      inPlainEnglish:
        "A car drives along at a constant (steady) speed of 25 m/s while air resistance and friction push backwards with a total force of 640 N. How much useful power is the engine delivering to the wheels?",
      conceptFromZero:
        "First, remember Newton's First Law: if an object moves at a steady speed (not speeding up or slowing down), the forward driving force MUST exactly balance the backward resistive force — so driving force F = 640 N. Second, because power is work per second (P = (F × d) ÷ t = F × (d ÷ t)), steady-motion power has the handy shortcut P = F × v (force × speed). Every single second, the car pushes 640 N through 25 m, doing 640 × 25 joules of work per second!",
      steps: [
        "Find the forward driving force: since the speed is steady, driving force = total resistive force = 640 N.",
        "Write the steady-speed power formula: P = F × v.",
        "Substitute F = 640 N and v = 25 m/s: P = 640 × 25 = 16 000 W.",
        "Convert watts into kilowatts by dividing by 1000: 16 000 W ÷ 1000 = 16 kW.",
      ],
      whyRightAndWrong:
        "C (16 kW) is correct because P = 640 N × 25 m/s = 16 000 W = 16 kW. A (25.6 W) wrongly divides force by speed (640 ÷ 25 = 25.6). B (1.6 kW) is off by a factor of 10 from misplacing a zero when converting watts to kilowatts. D (64 kW) is a calculation slip (4 times too big).",
    },
  },
  structuredParts: {
    "1:(a)": {
      inPlainEnglish:
        "Between t = 15 s and t = 25 s, the train (mass 1.8 × 10⁵ kg) cruises at a steady 20 m/s. 'Calculate' means show the formula, plug in the numbers, and find its kinetic (moving) energy in joules.",
      conceptFromZero:
        "Kinetic energy is the energy stored in any moving object. Its formula is Eₖ = ½ × m × v², where m is mass in kg and v is speed in m/s. Notice that ONLY the speed v is squared — doubling speed gives four times the kinetic energy — and the time numbers (15 s and 25 s) are just telling you which part of the journey to look at, not values to plug into the formula!",
      steps: [
        "Write the kinetic energy formula clearly to secure the formula mark: Eₖ = ½ × m × v² (or 0.5 × m × v²).",
        "Identify the values from the stem: m = 1.8 × 10⁵ kg (which is 180 000 kg) and v = 20 m/s.",
        "Substitute into the formula: Eₖ = 0.5 × (1.8 × 10⁵) × 20².",
        "Square the speed FIRST: 20² = 20 × 20 = 400.",
        "Multiply step by step: 0.5 × 1.8 × 10⁵ = 9.0 × 10⁴ (90 000), then 90 000 × 400 = 36 000 000 J = 3.6 × 10⁷ J (also equal to 36 MJ).",
      ],
      watchOut:
        "The #1 mistake is forgetting to square the speed (calculating 0.5 × 1.8 × 10⁵ × 20 = 1.8 × 10⁶ J instead of 3.6 × 10⁷ J) — or squaring the entire product (½mv)² instead of squaring ONLY v.",
    },
    "1:(b) (i)": {
      inPlainEnglish:
        "'Define work done' asks you to state the exact, standard Cambridge IGCSE definition of work done for 2 marks.",
      conceptFromZero:
        "Work done measures energy transferred mechanically by a force moving an object. In IGCSE Physics, a full 2-mark definition has two distinct pieces: (1) multiplying force by distance moved, AND (2) specifying that the distance must be in the direction of the force (because pushing sideways at 90° to motion transfers zero energy).",
      steps: [
        "Write the first mark-earning phrase: 'force × distance moved' (or 'the product of force and distance moved').",
        "Add the crucial second mark-earning phrase: 'in the direction of the force'.",
        "Check that both ideas are in one clean sentence: 'Work done is force × distance moved in the direction of the force.' (You may also note it equals the mechanical energy transferred.)",
      ],
      watchOut:
        "Writing only 'force × distance' or 'W = F × d' gets just 1 out of 2 marks — Cambridge examiners specifically reserve the second mark for the words 'in the direction of the force'.",
    },
    "1:(b) (ii)": {
      inPlainEnglish:
        "The train brakes to a complete stop over a distance of 240 m. Using the kinetic energy you found in part (a), calculate the average backward braking (resultant resistive) force in newtons.",
      conceptFromZero:
        "When brakes stop a train, the train's kinetic energy drops to zero because the braking force does mechanical work equal to all that lost kinetic energy (W = ΔEₖ). Since W = F × d, we can rearrange it to F = W ÷ d: spreading the same energy loss over a longer stopping distance needs a smaller force, while stopping in a shorter distance needs a bigger force.",
      steps: [
        "Link part (a) to work done: all of the train's kinetic energy is transferred away by the brakes, so work done W = 3.6 × 10⁷ J.",
        "Confirm the braking distance: d = 240 m (from 320 m to 560 m on the graph, 560 − 320 = 240 m, which is also stated in the prompt).",
        "Write the work formula and rearrange for force: W = F × d → F = W ÷ d.",
        "Substitute the numbers: F = (3.6 × 10⁷) ÷ 240 = 36 000 000 ÷ 240.",
        "Divide carefully: 36 000 000 ÷ 240 = 150 000 N = 1.5 × 10⁵ N (150 kN).",
      ],
      watchOut:
        "Do NOT grab the final position on the graph (560 m) or the starting position (320 m) as your distance — use the distance travelled WHILE braking (560 − 320 = 240 m), and make sure you divide W by d rather than multiplying.",
    },
    "2:(a)": {
      inPlainEnglish:
        "The pile of books has a mass of 3.2 kg, and the question tells you to use g = 9.8 N/kg. Find the weight (gravitational pull) of the books in newtons.",
      conceptFromZero:
        "Mass (in kg) is how much 'stuff' is inside an object, whereas weight (in N) is the downward force of gravity pulling on that mass. On Earth, every 1 kg of mass is pulled down with a force of 9.8 N (g = 9.8 N/kg), so you always find weight by multiplying W = m × g.",
      steps: [
        "Write the weight formula: W = m × g.",
        "Check the exact value of g given in the question stem: g = 9.8 N/kg (NOT 10 N/kg!).",
        "Substitute m = 3.2 kg and g = 9.8 N/kg: W = 3.2 × 9.8.",
        "Multiply: 3.2 × 9.8 = 31.36 N. Write 31 N (2 s.f.) or 31.4 N (3 s.f.), and keep the unrounded 31.36 N handy for part (b).",
      ],
      watchOut:
        "Using g = 10 N/kg out of habit gives 32 N instead of 31.36 N — always read the stem to see whether the paper specifies g = 9.8 N/kg (the current 0625 syllabus value).",
    },
    "2:(b) (i)": {
      inPlainEnglish:
        "'Show that the work done is approximately 140 J' means the examiner already gave you the rounded target answer — your job is to show every calculation step clearly and arrive at a more exact number (like 141 J) that rounds to 140 J.",
      conceptFromZero:
        "To carry the books up the stairs at steady speed, you must push upward with a force equal to their weight (31.36 N) through the vertical height of the stairs (4.5 m). Work done = force × distance moved in the direction of the force, so W = weight × vertical height.",
      steps: [
        "State the work done equation clearly: W = F × d (where F is the weight of the books and d is the vertical height).",
        "Substitute your weight from (a) and the vertical height 4.5 m: W = 31.36 × 4.5 (using rounded 31 × 4.5 also earns full marks).",
        "Calculate the exact value: 31.36 × 4.5 = 141.12 J (or 31 × 4.5 = 139.5 J).",
        "Write the unrounded value FIRST, then show it rounding to the target: 141.1 J ≈ 140 J (2 s.f.).",
      ],
      watchOut:
        "On a 'Show that...' question, NEVER write '= 140 J' straight away without showing the unrounded answer (141.1 J or 141 J) — examiners require at least one extra significant figure to prove you actually did the maths. Also never use the mass 3.2 kg instead of the weight 31.36 N.",
    },
    "2:(b) (ii)": {
      inPlainEnglish:
        "Now state how much gravitational potential energy (g.p.e.) the books gained at the top of the stairs, AND explain in one clear sentence WHY it has that value.",
      conceptFromZero:
        "Work done is literally energy transferred (W = ΔE). When you do mechanical work lifting an object straight up against gravity, every joule of useful lifting work goes directly into the object's gravitational potential energy store — that is why W = weight × h and ΔGPE = mgh are the exact same number!",
      steps: [
        "State the numerical value of g.p.e. gained: 140 J (accepting 141 J from your unrounded calculation in (b)(i)).",
        "Write the physics reason for the second mark: the work done lifting the books against gravity equals the energy transferred to their gravitational potential energy store (W = ΔE).",
        "Double-check that you have answered BOTH parts of the prompt: the number with its unit (J) AND the reason.",
      ],
      watchOut:
        "Writing only '140 J' throws away half the marks! Whenever Cambridge writes 'and give a reason', you must explicitly link work done to energy transferred (W = ΔE).",
    },
    "3:(a) (i)": {
      inPlainEnglish:
        "A student whose weight is 600 N steps up onto a box that is 0.40 m high. Calculate the work done lifting their body up by 0.40 m.",
      conceptFromZero:
        "To lift your body straight upward, your legs exert an upward force equal to your weight (600 N) over the vertical distance you rise (0.40 m). Because work done = force × distance moved in the direction of the force, you simply multiply the weight in newtons by the height in metres.",
      steps: [
        "Write the formula to earn the formula mark: W = F × d.",
        "Check the units carefully: 600 N is ALREADY a weight (force in newtons), and 0.40 m is ALREADY in metres.",
        "Substitute the numbers into the formula: W = 600 × 0.40.",
        "Multiply: 600 × 0.40 = 240 J (tip: 600 × 4 = 2400, then move the decimal one place left to get 240).",
      ],
      watchOut:
        "Do NOT multiply 600 by g = 9.8! Students see a lifting question, think 'mgh', and accidentally do 600 × 9.8 × 0.40. Look at the unit: 600 N is already weight (m × g), NOT mass in kg.",
    },
    "3:(a) (ii)": {
      inPlainEnglish:
        "Your muscles burn food (decreasing your chemical energy store) as you do step-ups. Name TWO energy stores that INCREASE as a result.",
      conceptFromZero:
        "Energy cannot be created or destroyed — it only shifts from one store to another. As the student steps up onto the box, some chemical energy lifts her higher above the floor (increasing her gravitational potential energy store), and because human muscles are not 100% efficient, a lot of chemical energy warms up her body and the surrounding air (increasing the internal/thermal energy store). While she is actively moving upward, her kinetic energy store also increases.",
      steps: [
        "Think about the useful outcome of stepping up onto a 0.40 m box: the student is higher above the ground, so her gravitational potential energy store increases.",
        "Think about what happens to your body when you do step-up exercises: you get warm and sweaty, so the internal (thermal) energy store of the student and surroundings increases.",
        "Check that both answers are actual ENERGY STORES (not processes like 'heating' or 'mechanical working'). Note: 'kinetic energy store' (while moving upward) is also accepted by the mark scheme.",
      ],
      watchOut:
        "Do NOT write 'heat' or 'working' (those are transfer pathways, not stores) and do NOT write 'chemical energy store' (the question already says chemical energy is DECREASING, and asks for two stores that INCREASE).",
    },
    "3:(b)": {
      inPlainEnglish:
        "Another student transfers 3600 J of energy in 30 s. Calculate their power in watts (W).",
      conceptFromZero:
        "Power is how quickly energy is transferred — the number of joules transferred every single second: P = ΔE ÷ t (or W ÷ t). One watt (1 W) equals 1 J/s, so as long as energy is in joules and time is in seconds, dividing energy by time gives power straight in watts.",
      steps: [
        "Write the power formula clearly: P = ΔE ÷ t (or P = W ÷ t).",
        "Check the units: ΔE = 3600 J (already in joules) and t = 30 s (already in seconds — no conversion needed).",
        "Substitute the numbers: P = 3600 ÷ 30.",
        "Divide (cancel one zero from top and bottom to get 360 ÷ 3): 360 ÷ 3 = 120 W.",
      ],
      watchOut:
        "Do not multiply 3600 × 30 — power is energy DIVIDED by time (joules PER second). Also make sure the unit is W (watts), not J (joules).",
    },
    "4:(a)": {
      inPlainEnglish:
        "A machine pushes a heavy box across a flat floor with a constant force of 860 N for 15 m, taking 18 s. Calculate the machine's power AND write the unit yourself (worth 4 marks total).",
      conceptFromZero:
        "This is a two-step link between work and power! First, a force pushing an object along a flat floor does work W = F × d (measured in joules). Second, dividing that work by the time taken gives the power P = W ÷ t (measured in watts, W, which is the same as J/s).",
      steps: [
        "Step 1 — calculate the work done pushing the box: W = F × d = 860 N × 15 m.",
        "Multiply carefully: 860 × 10 = 8600 and 860 × 5 = 4300, so 8600 + 4300 = 12 900 J.",
        "Step 2 — calculate the power: P = W ÷ t = 12 900 J ÷ 18 s.",
        "Divide: 12 900 ÷ 18 = 716.67 W, which rounds to 720 W (2 s.f.) or 717 W (3 s.f.).",
        "Step 3 — write the unit explicitly on the unit line: W (or watts, or J/s) to collect the dedicated unit mark.",
      ],
      watchOut:
        "Two traps here: (1) forgetting to write the unit 'W' when the question explicitly says 'Include the unit' costs an easy mark; (2) dividing 860 ÷ 18 without multiplying by 15 m first gives N/s, not power!",
    },
    "4:(b) (i)": {
      inPlainEnglish:
        "An electric lift raises a total mass of 640 kg straight up by 18 m in 15 s (with g = 9.8 N/kg from the stem). Calculate the lift's useful output power in watts.",
      conceptFromZero:
        "To find useful output power, first find the useful work done lifting the mass against gravity, then divide by the time taken. Because the question gives MASS in kg (640 kg) rather than weight in N, you MUST first convert mass into weight using weight = m × g, so the useful work done is W = m × g × h (gain in g.p.e.). Then P = W ÷ t gives the useful output power in watts.",
      steps: [
        "Convert the mass of 640 kg into weight using g = 9.8 N/kg: weight = m × g = 640 × 9.8 = 6272 N.",
        "Calculate the useful work done lifting the load 18 m vertically: W = weight × height = mgh = 6272 × 18 = 112 896 J.",
        "Divide the useful work by the time (15 s) to find useful output power: P = W ÷ t = 112 896 ÷ 15.",
        "Divide carefully: 112 896 ÷ 15 = 7526.4 W. Round to 7530 W (3 s.f.) or 7500 W / 7.5 kW (2 s.f.), and keep 7526.4 W for part (b)(ii).",
      ],
      watchOut:
        "Forgetting to multiply 640 kg by g = 9.8 N/kg is the #1 error — calculating 640 × 18 ÷ 15 gives 768, which is almost 10 times too small because kg is mass, not force! Also use g = 9.8 (not 10) as stated in the question.",
    },
    "4:(b) (ii)": {
      inPlainEnglish:
        "The lift uses 12 kW of electrical power from the mains to produce the useful lifting power you found in part (b)(i). Calculate the lift's efficiency as a percentage.",
      conceptFromZero:
        "Efficiency tells you what percentage of the power you put into a machine actually comes out as useful power (the rest is wasted as heat and sound): Efficiency = (useful power output ÷ total power input) × 100%. Because efficiency is a ratio, BOTH powers MUST be in the exact same unit — either both in watts (W) or both in kilowatts (kW) — and a real machine's efficiency is ALWAYS less than 100%.",
      steps: [
        "Convert the electrical input power from kilowatts (kW) into watts (W) so both numbers share the same unit: 12 kW × 1000 = 12 000 W.",
        "Write the efficiency formula: Efficiency = (useful power output ÷ total power input) × 100%.",
        "Substitute the unrounded useful power from (b)(i) (7526.4 W) and total input power (12 000 W): Efficiency = (7526.4 ÷ 12 000) × 100%.",
        "Divide first: 7526.4 ÷ 12 000 = 0.6272, then multiply by 100% to get 62.72% ≈ 63% (2 s.f.) or 62.7% (3 s.f.).",
      ],
      watchOut:
        "Never mix watts and kilowatts in the same fraction! Dividing 7526.4 W by 12 kW gives 62 720%, which is impossible — efficiency can NEVER be over 100%. Also make sure the smaller useful output goes on TOP and the larger total input goes on the BOTTOM.",
    },
  },
};
