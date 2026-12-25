// Original worked examples for the five school chapters. Reference: Cambridge
// IGCSE Physics 0625, 2026–28, v2, pp. 14–18 (sections 1.5.1–3 and 1.7.1–4).
export interface PhysicsPart {
  name: string;
  title: string;
  idea: string;
  cue: string;
  example: string;
  lines: string[];
  ask: string;
  choices: { text: string; correct?: true; feedback: string }[];
  trap: string;
}
export interface PhysicsPath {
  reference: string;
  cards: [rule: string, units: string][];
  parts: PhysicsPart[];
}

export const PHYSICS_PATHS: Record<string, PhysicsPath> = {
  "phys-ch4-moments": {
    reference: "1.5.2–1.5.3",
    cards: [
      ["Moment = F × d", "F is the force in newtons (N). The lever arm d is the shortest distance from the pivot to the force line in metres (m). The result is in newton metres (N m)."],
      ["Balanced turns", "Add the clockwise moments. Add the anticlockwise moments. These totals must be equal for no overall turn."],
      ["Equilibrium", "The forces must also cancel. For a horizontal beam with only vertical forces, total upward force equals total downward force."],
      ["Weight = m × g", "Mass m is in kilograms (kg). Near Earth, each kilogram weighs about 9.8 N. Use the value of g in the question."],
    ],
    parts: [
      {
        name: "Door and hinge",
        title: "Why is the handle far from the hinge?",
        idea: "A force is a push or a pull. A pivot is the point something turns around. On a door, that’s the hinge. A force’s turning effect about the pivot is its moment.",
        cue: "When a question asks for a turning effect, circle the pivot. Mark the force in newtons and the perpendicular distance in metres. Multiply them to get N m.",
        example: "Push straight into the door with a force of 10 newtons (N). Compare two places to push.",
        lines: [
          "Measure from the hinge in metres (m). For this straight push, multiply force by distance to get the moment.",
          "Near the hinge: 10 N × 0.2 m = 2 N m.",
          "At the handle: 10 N × 0.8 m = 8 N m.",
          "8 ÷ 2 = 4. You get four times the turning effect from the same push.",
        ],
        ask: "Move that 10 N push to 0.5 m. What’s the moment?",
        choices: [
          { text: "20 N m", feedback: "20 comes from dividing 10 by 0.5. Try multiplying instead. Compare with the moment at one metre." },
          { text: "5 N m", correct: true, feedback: "Multiply the force by its distance from the hinge: 10 × 0.5 = 5 N m. Half a metre gives half the moment of a full metre." },
          { text: "10.5 N m", feedback: "10.5 adds force and distance. They have different units. Find the turning effect by multiplying them." },
        ],
        trap: "A newton is a unit of force. A newton metre is a unit of turning effect.",
      },
      {
        name: "Which distance?",
        title: "What if you push at an angle?",
        idea: "A force has a direction. Extend its arrow in both directions to make an imaginary straight line. This is its line of action.",
        cue: "If an arrow slopes across a diagram, extend it with a ruler. Draw a line from the pivot that meets it at 90°. Use that length for d.",
        example: "A 30 cm handle sticks out from a bolt. You pull diagonally with 20 N. The shortest gap from the bolt to the force line is 15 cm.",
        lines: [
          "From the bolt, draw a line that meets the force line at a right angle (90°). This is the perpendicular distance.",
          "Use the 15 cm gap. The 30 cm handle is longer than that gap.",
          "Divide by 100 to get metres: 15 ÷ 100 = 0.15 m.",
          "Moment = 20 × 0.15 = 3 N m.",
        ],
        ask: "What happens when the force line passes straight through the pivot?",
        choices: [
          { text: "No turning effect", correct: true, feedback: "The shortest gap is zero. Even a large force multiplied by zero gives zero moment." },
          { text: "A bigger turn", feedback: "Picture the shortest gap from the pivot to the line. If they touch, how wide is that gap?" },
          { text: "The force disappears", feedback: "The push can still be there. Only the distance from the pivot to the force line has changed." },
        ],
        trap: "The handle length works only when the force acts at right angles to it.",
      },
      {
        name: "Balancing a beam",
        title: "Can a lighter weight balance a heavier one?",
        idea: "A beam is a straight bar. Think of a seesaw. Viewed from the side, a downward pull on the right turns it clockwise, the way clock hands move. A downward pull on the left turns it the other way.",
        cue: "When a beam stays level, group the forces by which way they turn it. Write the clockwise total on one side of an equals sign and the anticlockwise total on the other.",
        example: "A 6 N weight hangs 4 m to the left of the pivot. Where should an 8 N weight hang on the right? Ignore the bar’s weight.",
        lines: [
          "Left turning effect: 6 × 4 = 24 N m anticlockwise.",
          "For balance, the right side also needs 24 N m clockwise.",
          "8 × unknown distance = 24.",
          "Divide both sides by 8: distance = 24 ÷ 8 = 3 m.",
          "Check: 8 × 3 = 24. Both turns cancel.",
        ],
        ask: "Replace the right weight with 12 N. How far from the pivot should it hang?",
        choices: [
          { text: "4 m", feedback: "12 × 4 gives 48 N m. That is twice the 24 N m on the left. Bring the new weight closer." },
          { text: "3 m", feedback: "3 m worked for 8 N. At 12 N it gives 36 N m. Find a shorter distance that gives 24 N m." },
          { text: "2 m", correct: true, feedback: "The left still gives 24 N m. On the right, 12 × 2 = 24. A heavier weight can sit closer." },
        ],
        trap: "Balance the turning effects, not the weights. Two equal weights can still tip a seesaw.",
      },
      {
        name: "The ruler’s own weight",
        title: "Where does the ruler’s weight act?",
        idea: "Weight is the downward pull of gravity. A uniform ruler has the same mass in every equal length. Its own weight acts as if concentrated at the middle.",
        cue: "Underline “uniform”. Add a downward arrow at the midpoint for the ruler’s own weight. Measure from the pivot to that arrow, even if the scale starts elsewhere.",
        example: "A uniform 100 cm ruler balances perfectly. It weighs 4 N. Its support is at 30 cm. A block hangs at 10 cm. Find the block’s weight and the upward push of the support.",
        lines: [
          "The ruler’s middle is at 50 cm. Its weight acts 50 − 30 = 20 cm right of the support.",
          "Clockwise moment = 4 × 20 = 80 N cm.",
          "The block is 30 − 10 = 20 cm left of the support.",
          "Block weight = 80 ÷ 20 = 4 N. Now the turns cancel.",
          "The two downward pulls add to 4 + 4 = 8 N.",
          "The support must push up with 8 N. Now the forces cancel too. This is equilibrium.",
        ],
        ask: "Why didn’t the support’s 8 N appear in the moment calculation?",
        choices: [
          { text: "It points up", feedback: "An upward force can still turn a beam. Think about where this particular force acts." },
          { text: "Its distance is zero", correct: true, feedback: "We chose the support as our pivot. Its force acts through that very point, so its moment is 8 × 0 = 0." },
          { text: "It’s too small", feedback: "8 N is bigger than either downward pull. Draw its line through the support. How far is it from the pivot?" },
        ],
        trap: "A ruler reading is a position. Subtract the pivot reading to find the distance. Keep both sides in the same unit.",
      },
      {
        name: "Staying upright",
        title: "Why does a tall bottle tip first?",
        idea: "The centre of gravity is the point where all the weight seems to act. Near Earth it’s also the centre of mass. Picture a vertical line down from that point.",
        cue: "For a stability question, mark the centre of gravity and draw a vertical line down. Say where it lands relative to the base and which way the weight turns the object.",
        example: "Put a tall, narrow bottle and a low, wide bowl on a tray. Slowly tilt the tray without letting either slide.",
        lines: [
          "The base is the area supporting each object. The bottle’s centre of gravity is higher than the bowl’s.",
          "If the vertical line is inside that base, weight tends to turn the object back.",
          "At the edge, the weight line passes through the tipping point.",
          "Outside the base, weight turns it over. The bottle tips first because its line crosses the edge sooner.",
        ],
        ask: "You need the centre of gravity of a flat, uneven piece of card. How many different hanging points do you need at minimum for two crossing plumb lines?",
        choices: [
          { text: "One", feedback: "One line only tells you that the centre is somewhere on it. What would pin down a single point?" },
          { text: "Two", correct: true, feedback: "Hang the card freely. Trace the vertical line of a weighted string from the hole. Repeat from another hole. The two different lines cross at the centre of gravity." },
          { text: "Four", feedback: "Extra lines can check your result. But how many different straight lines do you need to locate one crossing?" },
        ],
        trap: "A flat card may not balance in the middle. When hanging freely, its centre of gravity is directly under the pin.",
      },
    ],
  },
  "phys-ch5-matter": {
    reference: "1.5.1",
    cards: [
      ["Extension x = L − L₀", "L is the loaded length. L₀ is the original length. Use the same unit for both."],
      ["Spring constant k = F ÷ x", "F is the pull in newtons (N). In the proportional region, if x is in metres (m), stiffness k is in newtons per metre (N/m). Divide centimetres by 100 to get metres."],
      ["Force F = k × x", "Use a constant k only on the straight section through zero. Rearrange to x = F ÷ k to find stretch."],
    ],
    parts: [
      {
        name: "Stretch or length?",
        title: "How much did the spring stretch?",
        idea: "Hold the top of a spring and pull the bottom. The pull is a force, measured in newtons (N). The extra length you create is called extension.",
        cue: "If you see two lengths, label them before and after. Subtract before from after to find the extension x. Convert to metres if the question asks for N/m.",
        example: "A spring is 12 cm long. A 6 N pull makes it 15 cm long.",
        lines: [
          "Write the longer length first: 15 cm.",
          "Subtract the starting length: 15 − 12 = 3 cm.",
          "There are 100 cm in a metre. 3 ÷ 100 = 0.03 m.",
        ],
        ask: "The same spring now measures 18 cm. What is its extension?",
        choices: [
          { text: "18 cm", feedback: "18 cm is the whole spring. Take away the length it had before you pulled it." },
          { text: "3 cm", feedback: "3 cm is the change since the last reading. Use the unloaded length, 12 cm, as your starting point." },
          { text: "6 cm", correct: true, feedback: "Measure from the original 12 cm, not the last reading. 18 − 12 = 6 cm." },
        ],
        trap: "The length includes the spring you started with. Only the change counts as extension.",
      },
      {
        name: "Stiffness",
        title: "Which spring is harder to stretch?",
        idea: "The spring constant tells you how much force each unit of extension takes. A higher value means a stiffer spring.",
        cue: "Read the unit first. N/m means newtons per metre, so divide force in newtons by extension in metres. Use the straight section through the origin.",
        example: "At a 6 N pull, spring A extends 0.03 m. Spring B extends 0.06 m. Both are within their proportional range: twice the force gives twice the stretch.",
        lines: [
          "Stiffness = force ÷ extension.",
          "Spring A: 6 ÷ 0.03 = 200 N/m.",
          "Spring B: 6 ÷ 0.06 = 100 N/m.",
          "A takes twice as much force for the same stretch.",
        ],
        ask: "How much force stretches spring A by 0.02 m?",
        choices: [
          { text: "4 N", correct: true, feedback: "Each metre corresponds to 200 N. Multiply 200 by 0.02 to get 4 N. That’s less than the 6 N for a 0.03 m stretch." },
          { text: "10 N", feedback: "A stretch of 0.03 m took 6 N. A smaller stretch needs less than 6 N, not more." },
          { text: "400 N", feedback: "That treats 2 cm as 2 metres. The stiffness is per metre, so use 0.02 in your multiplication." },
        ],
        trap: "If your answer must be in N/cm, keep x in cm. 200 N/m is 2 N/cm.",
      },
      {
        name: "Read the graph",
        title: "When does doubling the pull stop doubling the stretch?",
        idea: "Hooke’s law says the extension grows in the same proportion as the pull, up to a limit. On a graph this looks like a straight line starting at zero.",
        cue: "Check the axes. With force up the side and extension across the bottom, the straight section’s gradient gives k. Choose two well-spaced points and divide the rise by the run.",
        example: "Hang the spring beside a ruler. Record its original length. Add a load, let it settle and subtract that starting length each time.",
        lines: [
          "Plot extension across the bottom and force up the side.",
          "At 2 N, 4 N and 6 N, suppose the stretches are 1 cm, 2 cm and 3 cm.",
          "At 8 N the spring stretches 5 cm instead of 4 cm. The pattern broke.",
          "Find the end of the straight part on the graph. This is the limit of proportionality.",
        ],
        ask: "Does a bend in the loading graph prove the spring will stay stretched?",
        choices: [
          { text: "Yes", feedback: "The graph shows the spring while you pull it. What measurement is missing after you let go?" },
          { text: "No", correct: true, feedback: "The bend tells you only that the ratio changed. To test for permanent stretch, remove the load and measure again." },
          { text: "Only at 8 N", feedback: "8 N is just one load in this example. The graph still doesn’t show what happens when you remove that load." },
        ],
        trap: "The slope gives stiffness when force is on the vertical axis. Reversing the axes reverses the ratio.",
      },
    ],
  },
  "phys-ch6-energy": {
    reference: "1.7.1, 1.7.3",
    cards: [
      ["Kinetic energy = ½ × m × v²", "Mass m in kilograms (kg). Speed v in metres per second (m/s). Square the speed, not the mass. Energy is in joules (J)."],
      ["Change in height energy = m × g × change in height", "Use vertical height in metres. On Earth use g ≈ 9.8 N/kg unless given another value. Final height minus starting height gives Δh. Going down means Δh and ΔEp are both negative."],
      ["Efficiency (%) = useful output ÷ total input × 100", "Use joules for both energies, or watts for both powers. A percentage over 100 means the numbers or units need another look."],
    ],
    parts: [
      {
        name: "Stores and transfers",
        title: "Where does a falling ball’s energy go?",
        idea: "Energy is something we track when things change. We count it in joules (J). A store is where it sits. A transfer is how it moves between stores.",
        cue: "Draw a before column and an after column. Include the surroundings. Both totals must match, so subtract the known outputs from the input to find a missing amount.",
        example: "Lift a ball, hold it still and let go.",
        lines: [
          "While you lift it, your muscles transfer energy by pushing. The ball gains gravitational potential energy because it’s higher.",
          "As it falls, that store gets smaller. Its movement energy, called kinetic energy, grows.",
          "On impact, energy can spread into the floor and air through heating and sound. The total has not vanished.",
        ],
        ask: "The ball loses 50 J of height energy and gains 45 J of movement energy. How much went elsewhere?",
        choices: [
          { text: "5 J", correct: true, feedback: "50 − 45 = 5 J. All 50 J are accounted for. This is conservation of energy." },
          { text: "45 J", feedback: "45 J is the part you can already see in the ball’s motion. Find what is left from the original 50 J." },
          { text: "95 J", feedback: "95 J adds the two amounts. The movement energy came from the original 50 J, not a second source." },
        ],
        trap: "Light and sound carry energy. They describe transfers rather than the final store.",
      },
      {
        name: "Speed and energy",
        title: "Why does double the speed mean four times the energy?",
        idea: "Mass tells you how much matter an object contains, measured in kilograms (kg). Speed in metres per second (m/s) tells you how far it goes each second.",
        cue: "When you see mass and speed, write Eₖ = ½mv². Use kg and m/s, square the speed first, then multiply by half the mass.",
        example: "A cart has mass 2 kg and speed 3 m/s. Its kinetic energy is half its mass times the square of its speed.",
        lines: [
          "Square the speed. That means multiply it by itself: 3 × 3 = 9.",
          "Take half the mass: ½ × 2 = 1.",
          "Multiply: 1 × 9 = 9 J.",
          "At 6 m/s: 1 × 6 × 6 = 36 J. That’s four lots of 9 J because both speed factors doubled.",
        ],
        ask: "What happens to kinetic energy if only the mass doubles?",
        choices: [
          { text: "It stays the same", feedback: "Picture two identical moving carts instead of one. The speed stays the same. Would they have the same total energy as one cart?" },
          { text: "It doubles", correct: true, feedback: "Mass appears once in the calculation. Doubling it doubles the result. Speed is the quantity you square." },
          { text: "It quadruples", feedback: "Four times the energy happens when you double speed. Here you are changing the mass. Is mass squared in the formula?" },
        ],
        trap: "Square means multiply by itself, not multiply by two.",
      },
      {
        name: "A drop from rest",
        title: "Can height tell us the landing speed?",
        idea: "Gravity pulls each kilogram down with about 9.8 newtons near Earth. Multiply weight by the vertical distance fallen to find the energy released.",
        cue: "“From rest” means zero initial kinetic energy. If drag is negligible, set the energy lost through the vertical drop equal to the gain in kinetic energy.",
        example: "A 2 kg ball falls 5 m from rest. Ignore air resistance. Find its speed just before landing.",
        lines: [
          "Weight = 2 × 9.8 = 19.6 N.",
          "Energy lost from height = 19.6 × 5 = 98 J.",
          "All 98 J becomes movement energy because we ignored air resistance.",
          "½ × 2 × speed² = 98. Half of 2 is 1, so speed² = 98.",
          "Undo the square with a square root: √98 ≈ 9.9 m/s.",
        ],
        ask: "If air resistance transfers some energy to the air, what happens to landing speed?",
        choices: [
          { text: "It rises", feedback: "Air pushes against the fall. Some energy heats the air. Does that leave more or less energy for motion?" },
          { text: "It stays the same", feedback: "The starting height is the same, but the air gets some of that energy. Less is left for the ball." },
          { text: "It falls", correct: true, feedback: "Less than 98 J reaches the movement store, so the speed is lower." },
        ],
        trap: "The drop calculation needs the change in height, not the height above sea level.",
      },
      {
        name: "Efficiency",
        title: "How much of the input did the job we wanted?",
        idea: "Efficiency is the share of the input that becomes useful output. A Sankey diagram draws wider arrows for larger amounts of energy.",
        cue: "Underline the job the device is meant to do. Put the energy used for that job above the total input in the fraction. Multiply by 100 for a percentage.",
        example: "A lamp takes in 200 J. It transfers 50 J as visible light. The rest heats the room.",
        lines: [
          "Useful fraction = 50 ÷ 200 = 0.25.",
          "To give a percentage, multiply by 100: 0.25 × 100 = 25%.",
          "Other transfers = 200 − 50 = 150 J. Their arrow should be three times as wide as the light arrow.",
        ],
        ask: "A second lamp produces the same 50 J of light from 100 J. What is its efficiency?",
        choices: [
          { text: "50%", correct: true, feedback: "50 ÷ 100 × 100 = 50%. It does the same useful job for half the input." },
          { text: "25%", feedback: "25% belonged to the first lamp. This one gives the same light with only half as much input." },
          { text: "200%", feedback: "200% puts the input on top. Divide the useful output by the total input, not the other way around." },
        ],
        trap: "Wasted energy hasn’t disappeared. It has gone somewhere you don’t want it for this task.",
      },
    ],
  },
  "phys-ch7-resources": {
    reference: "1.7.3",
    cards: [
      ["Renewable or not?", "Can nature replace the resource about as quickly as we use it? Wind can be renewed. Coal forms far too slowly."],
      ["Output power = input power × efficiency as a fraction", "Power is energy per second, measured in watts (W). 30% is 0.30. A 500 W input at 30% gives 150 W of useful output."],
      ["Compare fairly", "Check what is available locally, how reliably it delivers power, the scale needed, and the cost to people and nature."],
    ],
    parts: [
      {
        name: "Where wind starts",
        title: "Why does wind energy depend on sunlight?",
        idea: "A turbine is a wheel with blades. A moving fluid, such as air or water, can turn it. A generator uses that turning motion to produce electricity.",
        cue: "When asked for the original source of wind energy, trace the chain back past the blades. Explain how uneven heating by sunlight sets the air moving.",
        example: "Follow sunlight on two routes to a power station.",
        lines: [
          "Sunlight warms Earth unevenly. Air moves between areas of different pressure, creating wind.",
          "Wind turns the blades and the generator produces electricity.",
          "Sunlight also drives evaporation. Water that falls as rain can fill a dam and later turn a water turbine.",
        ],
        ask: "Which resource is driven mainly by wind blowing across water?",
        choices: [
          { text: "Tides", feedback: "Tides rise and fall on a schedule even on still days. Think about the choppy surface that forms in a strong wind." },
          { text: "Ocean waves", correct: true, feedback: "Wind passes energy to surface waves. The regular rise and fall of tides is mainly due to the Moon’s gravity." },
          { text: "Underground heat", feedback: "Underground heat comes from inside Earth. Which change can you see at the surface of the water on a windy day?" },
        ],
        trap: "A resource can depend on the Sun indirectly. A wind turbine doesn’t need daylight at the moment it turns.",
      },
      {
        name: "Water, fuel and sunlight",
        title: "Which systems need steam?",
        idea: "In many power stations, a boiler heats water into steam. The moving steam turns a turbine connected to a generator.",
        cue: "If the question asks how electricity is generated, name what turns the turbine and how it drives the generator. For a solar cell, describe direct conversion of light instead.",
        example: "Follow what starts the turning motion in each system.",
        lines: [
          "Coal or biofuel burns to heat water. Nuclear power can also supply heat without burning fuel.",
          "Moving water at a dam or in a tidal current can turn blades directly. No boiler is needed.",
          "A solar cell turns light directly into electricity. A solar water heater warms water instead.",
        ],
        ask: "Which device can supply electricity without spinning a generator?",
        choices: [
          { text: "Solar cell", correct: true, feedback: "The solar cell produces an electrical output directly from light. Turbines give rotation that must drive a generator." },
          { text: "Steam turbine", feedback: "Steam spins the turbine. Another device has to turn that motion into electricity. Look for the option without moving blades." },
          { text: "Wind turbine", feedback: "Wind spins blades that drive a generator. Which option uses light without turning anything?" },
        ],
        trap: "Solar water heating and solar electricity are two different uses of sunlight.",
      },
      {
        name: "Three exceptions",
        title: "Which resources don’t rely on sunlight?",
        idea: "Plants capture sunlight. Even fuels made from ancient plants trace back to the Sun. A resource is renewable if nature can replace it as fast as we use it.",
        cue: "Read the exact wording. “Independent of sunlight” asks where the energy comes from. “Renewable” asks how quickly the resource is replaced.",
        example: "Sort them by the process that releases the energy.",
        lines: [
          "Geothermal: heat from inside Earth can warm water or drive a steam turbine.",
          "Tidal: gravity, mainly from the Moon, moves seawater.",
          "Nuclear: splitting heavy atomic centres releases energy as heat. This is fission.",
          "The Sun releases energy by fusion: light nuclei (atomic centres) join. Scientists are researching controlled fusion to generate electricity on Earth.",
        ],
        ask: "Which is renewable but not mainly powered by solar radiation?",
        choices: [
          { text: "Wind", feedback: "Wind is renewable, but uneven heating by sunlight starts the air moving. Find a source driven by gravity instead." },
          { text: "Biofuel", feedback: "Plants use sunlight to grow. Fuel made from plants carries some of that energy. Which source works because of gravity?" },
          { text: "Tidal", correct: true, feedback: "The tides return predictably because of gravity. Wind and biofuel ultimately depend on sunlight." },
        ],
        trap: "Renewable and solar are different questions. Fossil fuels trace back to sunlight but are used far faster than they form.",
      },
      {
        name: "Choose a resource",
        title: "Which source would you choose for a school?",
        idea: "Renewable means the resource is replenished as we use it. Reliable means power is available when we need it. A source can be one without being the other.",
        cue: "When asked to compare, use the same measure for both sources. For a recommendation, connect one difference to the place or time given in the question.",
        example: "A school has a sunny roof and needs electricity after dark. Compare solar cells with a fuel-powered generator.",
        lines: [
          "Solar cells can meet some daytime demand without fuel or exhaust at the school.",
          "After sunset, the school needs stored energy or another supply.",
          "A fuel generator can run on demand while fuel lasts, but burning fuel releases gases and costs money.",
          "A small roof limits the number of cells. Compare the available area with the school’s power needs.",
        ],
        ask: "What would directly help rooftop solar meet demand after sunset?",
        choices: [
          { text: "More empty roof", feedback: "Empty roof space doesn’t save daytime energy. Think of how a phone can keep running when it’s unplugged." },
          { text: "A charged battery", correct: true, feedback: "A battery can store energy from daytime generation and supply it later. It must have enough capacity for the evening." },
          { text: "A taller roof", feedback: "A taller roof still goes dark at night. What can hold on to the energy collected during daylight?" },
        ],
        trap: "A useful comparison explains a consequence. ‘Weather dependent’ becomes ‘On a cloudy day the school may need a second supply.’",
      },
    ],
  },
  "phys-ch8-workpower": {
    reference: "1.7.2, 1.7.4",
    cards: [
      ["Work done = F × d", "Use a constant force in newtons (N) and the distance travelled along that force in metres (m). Work transfers energy, measured in joules (J)."],
      ["Lifting work = m × g × h", "Mass in kilograms × gravitational strength in N/kg × vertical height in metres. This is the useful energy gained in the lift."],
      ["Average power = work ÷ time", "A watt (W) is a joule per second. Rearrange: work = power × time. Time = work ÷ power."],
    ],
    parts: [
      {
        name: "Force and movement",
        title: "Can a huge push do zero work?",
        idea: "Work is energy transferred when a force moves something. A force is a push or pull, measured in newtons (N). Only movement along that force counts.",
        cue: "Draw one arrow for force and one for movement. Use distance along the force. If the arrows are at right angles, that force does zero work.",
        example: "You push a crate horizontally with 80 N for 5 metres. Then you push equally hard against a wall that stays still.",
        lines: [
          "Crate: the force and the movement point the same way.",
          "Work by your push = 80 × 5 = 400 joules (J).",
          "Wall: distance moved is zero. Work on the wall = 80 × 0 = 0 J.",
        ],
        ask: "Hold a bag at a steady height while you walk horizontally. How much work does your upward support force do on it?",
        choices: [
          { text: "0 J", correct: true, feedback: "The upward force has no upward movement. Your body still uses energy, but the bag doesn’t gain height." },
          { text: "5 J", feedback: "The 5 m in the example was the crate’s horizontal travel. The bag question asks about movement in the upward direction." },
          { text: "Its weight × the walk", feedback: "The upward force and the horizontal walk are at right angles. How far does the bag move up?" },
        ],
        trap: "Multiplying by any distance is a mistake. Use the part of the movement along the force.",
      },
      {
        name: "Lifting a mass",
        title: "How much work does it take to lift a backpack?",
        idea: "Mass in kilograms tells you how much matter is in the bag. Weight is gravity pulling it down. Near Earth each kilogram weighs about 9.8 N.",
        cue: "If the load is in kilograms, multiply by g to get weight. If it is already in newtons, go straight to weight × vertical height for work against gravity.",
        example: "Lift a 5 kg bag onto a shelf 2 m higher. It starts and finishes at rest.",
        lines: [
          "Weight = 5 × 9.8 = 49 N.",
          "Vertical height gained = 2 m.",
          "Useful work against gravity = 49 × 2 = 98 J.",
        ],
        ask: "Take a longer ramp to the same shelf. Ignore friction. How much energy does the bag gain?",
        choices: [
          { text: "49 J", feedback: "49 is the weight in newtons. Multiply it by the change in vertical height, measured in metres." },
          { text: "196 J", feedback: "A longer path does not double the energy gained. Compare the shelf’s vertical height before and after." },
          { text: "98 J", correct: true, feedback: "The vertical height is still 2 m. A longer ramp can reduce the force needed but increases the distance over which you push." },
        ],
        trap: "If the question gives weight in N, use it directly. Don’t multiply by 9.8 a second time.",
      },
      {
        name: "Energy per second",
        title: "Same stairs. Why is running harder?",
        idea: "Power is how fast energy moves. One watt (W) means one joule every second. The same climb in less time requires more power.",
        cue: "When a question asks for watts, find the energy in joules and convert time to seconds. Divide joules by seconds. If power is given, multiply by time to find energy.",
        example: "A person weighing 500 N climbs 3 m vertically in 5 seconds.",
        lines: [
          "Multiply weight by height: 500 × 3 = 1,500 J.",
          "Divide that work by time: 1,500 ÷ 5 = 300 W.",
          "If the climb takes 10 s, the work stays at 1,500 J.",
          "New average power = 1,500 ÷ 10 = 150 W.",
        ],
        ask: "A machine transfers 1,500 J in half a minute. What’s its power?",
        choices: [
          { text: "3,000 W", feedback: "Dividing by 0.5 uses minutes. A watt is one joule per second. Convert half a minute to seconds first." },
          { text: "50 W", correct: true, feedback: "Half a minute is 30 seconds. 1,500 ÷ 30 = 50 joules per second, or 50 W." },
          { text: "750 W", feedback: "750 comes from halving the energy. The 1,500 J stays the same. Divide by the number of seconds instead." },
        ],
        trap: "W can mean the quantity work in a formula or the unit watt after a number. Work is measured in J, power in W.",
      },
    ],
  },
};
