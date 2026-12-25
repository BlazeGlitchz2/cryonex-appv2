export type SheetStep = {
  ask: string;
  hint: string;
  working: string;
} & ({ unit: string; answer: number } | { options: string[]; answer: string });

export interface Worksheet {
  read: string;
  steps: SheetStep[];
  check: string;
}

export const physicsWorksheets: Record<string, Worksheet> = {
  "phys-ch4-moments-v1": {
    read: "Calculate means show the method and give a number with a unit. Sketch the pivot and the two downward arrows. The unknown is a force, so finish in newtons.",
    steps: [
      { ask: "Both distances must use the same unit. What is 40 cm in metres?", unit: "m", answer: 0.4,
        hint: "There are 100 cm in a metre. Divide by 100. The result should be less than one metre.",
        working: "40 cm ÷ 100 = 0.40 m. Both lever arms are now in metres." },
      { ask: "What moment does the 18 N weight produce on the left?", unit: "N m", answer: 7.2,
        hint: "Multiply the weight by its own perpendicular distance from the pivot. Save 0.60 m for the right side.",
        working: "Anticlockwise moment = 18 N × 0.40 m = 7.2 N m." },
      { ask: "What downward force at 0.60 m gives the same moment?", unit: "N", answer: 12,
        hint: "Both turns must balance. Divide the moment on the left by the distance on the right.",
        working: "Clockwise moment = F × 0.60 m = 7.2 N m. So F = 7.2 ÷ 0.60 = 12 N downwards." },
    ],
    check: "The right arm is longer, so it needs less force. Multiplying 12 N by 0.60 m gives the same 7.2 N m.",
  },
  "phys-ch4-moments-v2": {
    read: "State means give the facts directly. There are two ways an object can accelerate. Think about moving in a straight line and turning separately.",
    steps: [
      { ask: "What prevents the centre of mass from accelerating?", options: ["No forces at all", "Zero resultant force"], answer: "Zero resultant force",
        hint: "A book rests on a desk while gravity still pulls it down. What does the desk do?",
        working: "The resultant force is zero. Forces can act as long as they cancel." },
      { ask: "What prevents a change in rotation?", options: ["Equal clockwise and anticlockwise moments", "Equal distances on each side"], answer: "Equal clockwise and anticlockwise moments",
        hint: "A light weight far from the pivot can balance a heavy one nearby. Compare the products of force and distance.",
        working: "The resultant moment is zero. Total clockwise moment equals total anticlockwise moment about the same pivot." },
    ],
    check: "Give both conditions. Two opposite forces on different lines can cancel as forces and still turn the object.",
  },
  "phys-ch5-matter-v1": {
    read: "Calculate the stiffness in N/m. The spring length before loading is your starting point. Only the change in length belongs in the formula.",
    steps: [
      { ask: "The spring grows from 10 cm to 16 cm. How much extra length did the load add?", unit: "cm", answer: 6,
        hint: "Subtract the unloaded length from the loaded length.",
        working: "Extension = 16 cm − 10 cm = 6 cm." },
      { ask: "Convert this extension to metres.", unit: "m", answer: 0.06,
        hint: "Divide centimetres by 100. Six centimetres is less than a tenth of a metre.",
        working: "x = 6 ÷ 100 = 0.06 m." },
      { ask: "Within the proportional range, F = kx. What is k?", unit: "N/m", answer: 250,
        hint: "The slash in N/m means divide. Divide the load of 15 N by the extension in metres.",
        working: "k = F ÷ x = 15 N ÷ 0.06 m = 250 N/m." },
    ],
    check: "Check the original load. A stiffness of 250 N/m multiplied by 0.06 m gives 15 N.",
  },
  "phys-ch5-matter-v2": {
    read: "Describe means say what you can see on the graph. Start at zero load. Follow the line as the load increases.",
    steps: [
      { ask: "Where must the load–extension line begin?", options: ["At the spring’s original length", "At the origin (0, 0)"], answer: "At the origin (0, 0)",
        hint: "The horizontal axis measures extra length. How much has the spring stretched before you add a load?",
        working: "The graph passes through the origin because the extension is zero at zero load." },
      { ask: "What shows that each extra newton produces the same extra stretch?", options: ["A straight line", "Any rising curve"], answer: "A straight line",
        hint: "Look for equal steps across the graph for equal steps up it.",
        working: "The line stays straight up to the limit of proportionality. Load and extension are directly proportional in that range." },
    ],
    check: "Mention both the shape and the starting point. A straight line that misses the origin does not show direct proportionality.",
  },
  "phys-ch6-energy-v1": {
    read: "Calculate kinetic energy, the energy of motion. The cyclist’s mass is already in kilograms and her speed is in metres per second. Use Eₖ = ½mv².",
    steps: [
      { ask: "What is the square of the speed, 8.0 m/s?", unit: "m²/s²", answer: 64,
        hint: "Squaring means multiplying a number by itself. Doubling it is a different operation.",
        working: "v² = 8.0 × 8.0 = 64 m²/s²." },
      { ask: "Multiply the squared speed by half the mass. What is her kinetic energy?", unit: "J", answer: 1920,
        hint: "Half of 60 kg is 30 kg. Multiply by the value you found for v².",
        working: "Eₖ = ½ × 60 × 64 = 1,920 J." },
    ],
    check: "Only speed is squared. With the same mass at half the speed, the kinetic energy would be one quarter as large.",
  },
  "phys-ch6-energy-v2": {
    read: "Explain means connect a cause to its effect. The trolley starts at rest. Follow the energy from the top of the ramp to the bottom.",
    steps: [
      { ask: "What could reduce the gain in kinetic energy?", options: ["A smaller clock reading", "Friction or air resistance"], answer: "Friction or air resistance",
        hint: "Think about the forces that oppose the motion of the wheels and the trolley.",
        working: "Friction at the wheels and air resistance oppose the trolley’s motion." },
      { ask: "Where can the difference in energy go?", options: ["Into internal energy of the surroundings", "It disappears when the trolley slows"], answer: "Into internal energy of the surroundings",
        hint: "Rub your hands together. What change can you feel?",
        working: "Work against these forces increases the internal energy of the wheels, ramp and air. Less energy becomes kinetic energy." },
    ],
    check: "Account for the whole transfer. The decrease in gravitational potential energy equals the gain in kinetic energy plus energy transferred elsewhere.",
  },
  "phys-ch7-resources-v1": {
    read: "State three names. The word NOT matters. Trace each resource to its original source and rule out anything powered by sunlight.",
    steps: [
      { ask: "Which uses heat from inside Earth?", options: ["Solar thermal", "Geothermal"], answer: "Geothermal",
        hint: "Solar collectors absorb light. Look for the name that means Earth heat.",
        working: "Geothermal energy comes from heat inside Earth." },
      { ask: "Which depends mainly on the Moon’s gravity?", options: ["Tidal", "Wind-driven waves"], answer: "Tidal",
        hint: "Think about the regular rise and fall of sea level even on calm days.",
        working: "Tidal energy depends on gravity, mainly from the Moon." },
      { ask: "Which releases energy by splitting heavy nuclei?", options: ["Coal", "Biofuel", "Nuclear fission"], answer: "Nuclear fission",
        hint: "Both plant fuels and fossil fuels trace back to photosynthesis.",
        working: "Nuclear fission releases energy from heavy nuclei in the fuel." },
    ],
    check: "The question only needs the three resource names. Solar radiation means sunlight, which is different from the Sun’s gravitational pull.",
  },
  "phys-ch7-resources-v2": {
    read: "Explain one advantage and one disadvantage. For each point, compare wind with gas on the same measure and say why it matters.",
    steps: [
      { ask: "Why are direct carbon dioxide emissions lower when generating electricity from wind?", options: ["Turbines burn no fuel", "The blades absorb carbon dioxide"], answer: "Turbines burn no fuel",
        hint: "Think about what a gas station has to burn to generate electricity.",
        working: "Wind turbines burn no fuel during operation, so they emit less carbon dioxide directly than a gas-fired station." },
      { ask: "Which comparison explains the reliability disadvantage?", options: ["Wind costs less to buy", "Wind can fall when demand is high"], answer: "Wind can fall when demand is high",
        hint: "Imagine a calm evening when every home switches its lights on.",
        working: "Output drops in calm weather, even if demand is high. A gas station can generate on demand while it has fuel." },
    ],
    check: "Keep the two comparisons separate. Renewable describes how a resource is replenished. Reliability describes when it can deliver power.",
  },
  "phys-ch8-workpower-v1": {
    read: "Calculate average power in watts. A watt is one joule per second, so first find the work in joules and the time in seconds.",
    steps: [
      { ask: "The crate moves along the pull. How much work does the motor do?", unit: "J", answer: 12000,
        hint: "Multiply the 500 N pull by the 24 m travelled along it. Time comes later.",
        working: "Work = force × distance = 500 N × 24 m = 12,000 J." },
      { ask: "How many seconds are in 1.0 minute?", unit: "s", answer: 60,
        hint: "A minute contains six groups of ten seconds.",
        working: "1.0 minute = 60 s." },
      { ask: "How much energy does the motor transfer per second on average?", unit: "W", answer: 200,
        hint: "Share the total joules equally between the seconds. Divide work by time.",
        working: "Average power = work ÷ time = 12,000 J ÷ 60 s = 200 W." },
    ],
    check: "Multiply the power by the time. Transferring 200 J each second for 60 seconds delivers 12,000 J.",
  },
  "phys-ch8-workpower-v2": {
    read: "State a definition and a unit. One part asks what power measures. The other asks what to write after its numerical value.",
    steps: [
      { ask: "Two motors do the same work in different times. What does power measure?", options: ["Total work", "Work done per unit time"], answer: "Work done per unit time",
        hint: "The faster motor has greater power even though the work is the same.",
        working: "Power is the rate of doing work, or the energy transferred per unit time." },
      { ask: "Which SI unit means one joule per second?", options: ["Watt (W)", "Joule (J)", "Newton (N)"], answer: "Watt (W)",
        hint: "A joule measures energy. A newton measures force. You need a rate.",
        working: "The SI unit of power is the watt (W). One watt equals one joule per second." },
    ],
    check: "Include the time part in your definition. Without it, you are describing energy instead of power.",
  },
};
