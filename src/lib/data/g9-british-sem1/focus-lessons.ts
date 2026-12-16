export interface FocusPrompt {
  watch: string;
  hint: string;
  recall: string;
  cue: string;
}

const prompt = (watch: string, hint: string, recall: string, cue: string): FocusPrompt =>
  ({ watch, hint, recall, cue });

export const FOCUS_LESSONS: Record<string, FocusPrompt> = {
  "phys-ch4-moments": prompt(
    "Keep the push the same and move it farther from the pivot. Watch the turning effect grow.",
    "Multiply the 12 N force by its perpendicular distance of 0.50 m.",
    "Two forces are equal. How could one produce twice the moment?",
    "Apply it at twice the perpendicular distance from the pivot."
  ),
  "phys-ch5-matter": prompt(
    "Read the extension, not the total length. Change the load and see how much extra length it produces.",
    "Find the extra length at 4 N first. At 8 N, only the extension doubles.",
    "How do you calculate extension from two length measurements?",
    "Loaded length minus unloaded length. Convert the difference to metres before using N/m."
  ),
  "phys-ch6-energy": prompt(
    "Follow the same input through two paths: useful transfer and energy transferred elsewhere.",
    "The kinetic energy gain is 42 J. What was the total gravitational energy lost?",
    "A device transfers 20 J usefully out of 80 J. What is its efficiency?",
    "25%. Divide useful output by total input, then multiply by 100%."
  ),
  "phys-ch7-resources": prompt(
    "Follow a source back to where its energy came from. Then ask what replenishes the source we actually use.",
    "Compare how fast new coal forms with how fast we burn it.",
    "Why can wind still be renewable even when it isn’t blowing right now?",
    "Renewable describes replenishment, not whether an energy supply is continuous."
  ),
  "phys-ch8-workpower": prompt(
    "Keep the 5 m trip and the force fixed. Change the time and compare work with power.",
    "Find the work first, then divide by the new time.",
    "For two people doing the same work, who has greater average power?",
    "The one who finishes sooner: the same energy is transferred in less time."
  ),
  "bio-ch4-molecules": prompt(
    "Pair each food test with the substance it detects. A negative result only answers that one test.",
    "Name what iodine tests before making any claim about sugar.",
    "Iodine stays brown. What can you conclude, and what can’t you conclude?",
    "Starch was not detected. This does not tell you whether glucose is present."
  ),
  "bio-ch5-enzymes": prompt(
    "Compare the rising and falling sides of the temperature curve. They change for different reasons.",
    "Cooling usually slows collisions. The question asks what happens after high heat changed the shape.",
    "Why can a warmer temperature speed up a reaction at first but slow it down later?",
    "Higher temperature first increases effective collisions. Above the optimum, denaturation can change active sites and reduce the rate."
  ),
  "bio-ch6-plant": prompt(
    "When the curve levels off, pick one different variable to change and keep the others fixed.",
    "If more light didn’t help, try changing the carbon dioxide supply without changing temperature.",
    "Why does a flat part of a light-versus-rate graph not prove that light never matters?",
    "Light may limit the rate at lower intensities. At the flat part, some other factor limits it."
  ),
  "bio-ch7-human": prompt(
    "Follow food through the body and locate where small molecules cross into the blood.",
    "Think about how many small surfaces fit into the same length of intestine.",
    "What is the difference between digestion and absorption?",
    "Digestion breaks food into small soluble molecules. Absorption moves those molecules through the gut wall."
  ),
  "chem-ch3-bonding": prompt(
    "Compare a fixed ionic lattice with mobile ions. Ask which particles actually move.",
    "The ions are already charged. What changes about them when the solid melts?",
    "Why can the same substance conduct when molten but not when solid?",
    "In both states there are ions, but only in the molten state can they move through the material and carry charge."
  ),
  "chem-ch4-formulae": prompt(
    "Build both sides of the charge total. Balance the total, then look for the smallest ratio.",
    "List +3, +6, +9 and −2, −4, −6. Find the first equal magnitudes.",
    "Why is AlO not a neutral combination of Al³⁺ and O²⁻?",
    "One of each gives +1 overall. Two Al³⁺ and three O²⁻ give +6 and −6, which cancel."
  ),
  "chem-ch5-calc": prompt(
    "This solution example finds moles from concentration and volume rather than mass. Track how the units cancel.",
    "27 g is more than one 18 g mole, but less than two. Divide the mass by the molar mass.",
    "What operation converts mass in grams to amount in moles?",
    "Divide by molar mass in g/mol. To go from moles back to grams, multiply."
  ),
  "comb-p2-work": prompt(
    "For the same 5 m trip, change the push. Compare the work before and after.",
    "Find the work using 24 N and 5 m, then divide by the 6 s.",
    "A force holds a stationary box above the floor. Does it do mechanical work on the stationary box?",
    "No. The box has no displacement, even though a force acts."
  ),
  "comb-b45-bio": prompt(
    "Use the enzyme curve to see how temperature changes the rate. The graph does not measure light or carbon dioxide.",
    "Choose a factor needed by photosynthesis other than temperature.",
    "Why keep light fixed when testing whether carbon dioxide is limiting?",
    "Then a rate change can be linked to the carbon dioxide change rather than to a simultaneous change in light."
  ),
  "comb-c34-chem": prompt(
    "Trace one positive ion to the cathode and one negative ion to the anode.",
    "A sodium ion has a single positive charge. Each electron contributes one negative charge.",
    "At which electrode do positive ions gain electrons during electrolysis?",
    "At the negative cathode. Gaining electrons is reduction."
  ),
  "math-ch3-angles": prompt(
    "Trace the crossing line. Check which angle is in the same corner, and which shares a straight line.",
    "These are neighbours on one straight line, not corresponding angles.",
    "What must be true before using the corresponding-angle rule?",
    "The two lines cut by the transversal must be parallel."
  ),
  "math-ch3-circles": prompt(
    "Compare the angle of the slice with a full turn. Distinguish the curved edge from the full boundary.",
    "A 180° turn is half of 360°. Apply that fraction to the full rim.",
    "What do you add to the arc length to get the full sector perimeter?",
    "Add both straight radii: arc length plus 2r."
  ),
  "math-ch5-fractions": prompt(
    "Mark the original price as 100% and the amount paid as the smaller percentage.",
    "After 25% off, 60 riyals is 75% of the original, not 100%.",
    "How do you go backwards from a price after 10% off to the original price?",
    "Divide the discounted price by 0.90. Then check by multiplying back by 0.90."
  ),
  "math-ch5-stdform": prompt(
    "Keep the leading number between 1 and 10. Use the exponent to recover the original number.",
    "Starting at 4.2, count how many places right makes 42,000.",
    "If the original positive number is smaller than 1, is the exponent positive or negative?",
    "Negative. Moving the decimal point left from the leading number reconstructs the original."
  ),
};
