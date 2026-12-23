/** Original doorways into this book's five existing school chapters (not a full 0625 course). */
export type ChapterOpening = {
  number: number; title: string; question: string; note: string; figure: string;
  case: string; relationship: string;
  practice: string; sheet?: number; card?: number;
};
export const chapterOpenings: Record<string, ChapterOpening> = {
  "phys-ch4-moments": {
    number: 4, title: "Turning effects", question: "Same push. Why does one door open more easily?",
    note: "Try pushing a door near its hinge, then at its handle. The hinge is the pivot: it stays put while the door turns. The position of your push matters just as much as its strength.",
    figure: "Top view. Two possible pushes on the same door, each perpendicular to the door.",
    case: "The same 10-newton push, applied in two places", relationship: "Near the hinge: 10 × 0.2 = 2 N m. At the handle: 10 × 0.8 = 8 N m. Four times the turning effect.",
    practice: "Explore turning effects", sheet: 4, card: 8,
  },
  "phys-ch5-matter": {
    number: 5, title: "Springs and forces", question: "Where do you start measuring a stretch?",
    note: "Hang a weight from a spring and it gets longer. Only the extra length is called its extension. Mark the spring’s end before adding the weight: that mark is where your measurement starts.",
    figure: "Two views of one spring, shown before and after loading. Both lengths start at the support.",
    case: "A spring grows from 8 cm to 12 cm", relationship: "Extension = 12 cm − 8 cm = 4 cm.",
    practice: "Try a spring problem",
  },
  "phys-ch6-energy": {
    number: 6, title: "Energy stores and transfers", question: "What changes as a ball drops?",
    note: "Hold a ball above the floor, then let it go. As the ball loses height it gains speed. Ignoring air resistance, energy leaving the gravitational store goes into the ball’s kinetic store.",
    figure: "The same falling ball at two instants. The lower ball is moving faster.",
    case: "Follow 6 joules as a ball falls", relationship: "6 J leave one store. The same 6 J enter another.",
    practice: "Follow the energy", sheet: 9, card: 1,
  },
  "phys-ch7-resources": {
    number: 7, title: "Energy resources", question: "Can a power station run out of sunshine?",
    note: "A solar panel uses incoming sunlight. A coal power station uses a fuel stock that takes millions of years to form. Renewable describes how a resource is replenished, not whether it is always available.",
    figure: "Sunlight reaches the panel repeatedly. A finite coal stock shrinks as it is used.",
    case: "Compare two sources of electricity", relationship: "Renewable does not mean available every hour.",
    practice: "Compare energy resources", sheet: 6, card: 4,
  },
  "phys-ch8-workpower": {
    number: 8, title: "Work and power", question: "Two lifts do the same job. Which is more powerful?",
    note: "Two motors lift identical loads through the same height. Each transfers the same energy to its load, but one finishes sooner. Power measures how quickly energy is transferred.",
    figure: "Two motors lift identical loads through the same height. The clocks show how long each lift takes.",
    case: "Each lift transfers 120 joules to its load", relationship: "Half the time means twice the useful power.",
    practice: "Compare work and power", sheet: 12, card: 1,
  },
};
