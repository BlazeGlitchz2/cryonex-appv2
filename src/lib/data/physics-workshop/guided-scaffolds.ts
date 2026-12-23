import type { Check, StudyConcept } from "./guided-notes";

// Each beat is synchronized with one visual state of GravityPinVisual. Keep this order.
export const gravityBeats = [
  { title:"Hang the card at A", next:"Release the card", cue:"Follow the pin at hole A.",
    body:"Put a pin through hole A near the edge. Don’t clamp the cardboard flat: it should be free to swing around the pin.",
    why:"The pin is the pivot: the point the card can turn around." },
  { title:"Let the card stop swinging", next:"Mark line A", cue:"Watch the same card settle under A.",
    body:"Let go. The card swings, then settles. At rest, the point its weight acts through is somewhere straight below the pin.",
    why:"If the line of weight were to one side of the pin, it would still turn the card. At rest, its turning effect about the pin is zero." },
  { title:"Trace straight down from A", next:"Rehang at B", cue:"Compare the plumb line and the mark on the card.",
    body:"Hang a thread with a small weight on the same pin. The thread is a plumb line: it shows true vertical. Mark that line on the card once everything is still.",
    why:"G lies somewhere along your mark. One line doesn’t tell you how far down the card it is." },
  { title:"Use a different hole, B", next:"Find G", cue:"Keep line A; mark the new vertical from B.",
    body:"Hang the same card from B and let it settle again. Use the thread to mark a second vertical line from B.",
    why:"The card hangs at a new angle, so the two marks point in different directions on the card. Both still pass through the same point. Can you see where?" },
  { title:"The crossing is G", next:"Restart demo", cue:"On the flat card, look where line A and line B meet.",
    body:"Lay the cardboard flat. The point where the two marks cross is its centre of gravity, labelled G.",
    why:"Only one point lies on both lines. That’s where you can draw the downward weight arrow for the whole card." }
] as const;
export type GravityStep = 0|1|2|3|4;

// A parallel, partially set-up example. The learner supplies the last decision,
// then tries a different problem that no longer supplies the setup.
type Completion = { setup:string; check:Check };
export const guidedCompletions: Partial<Record<StudyConcept, Completion>> = {
  gravity:{
    setup:"A student hangs a cardboard moon from a first hole and draws its plumb line. She then hangs it from a second hole and draws another plumb line after it settles. The card is now lying flat.",
    check:["Where should she put the label G?","Find a point that agrees with both hangings.","Where the two marks meet","A point on one mark but not the other cannot explain both settled positions.","At the second hole","That hole held the pin. It tells you where one line starts, not where both clues agree.","At the middle of the card’s outline","An irregular outline does not guarantee that weight acts through its visual middle. Use the two measured lines."]
  },
  moment:{
    setup:"A shelf bracket is pulled with 8 N. From the pivot to the force’s line of action, the measured right-angle gap is 0.25 m. M = 8 × 0.25.",
    check:["Finish the calculation and include the unit.","A quarter of 8 is the numerical result. Name the turning-effect unit.","2 N m","8 × 0.25 = 2. A moment uses newton metres, not joules.","2 J","The number is right, but this measures a turning effect about a pivot, not a transfer of energy.","32 N m","That is 8 ÷ 0.25. A longer right-angle gap gives more turning effect, so multiply."]
  },
  stability:{
    setup:"A toy is about to tip around the right edge of its base. You mark G and draw a straight line down. It hits the floor just to the right of that edge.",
    check:["What happens if you release it?","The vertical line of weight is now outside the base.","It tips farther over","Weight acts to the right of the supporting edge and turns the toy farther in that direction.","It returns to its base","It would return if the line of weight fell on the inner side of that edge instead.","It stays still","The line of weight does not go through the supporting edge. There is a turning effect."]
  },
  balance:{
    setup:"A balanced display has a 9 N load 0.30 m to the left of its pivot. A second load hangs 0.45 m to the right. The moment on the left is 2.7 N m.",
    check:["Which load gives the same moment on the right?","Divide the required moment by the new lever arm.","6 N","6 × 0.45 = 2.7 N m in the opposite direction.","9 N","Equal forces alone do not balance the turning effects when their arms differ.","2.7 N","2.7 N m is the turning effect you need, not the value of a force."]
  },
  efficiency:{
    setup:"A fan receives 300 J, then sends 180 J to moving air and 120 J to other outputs. Moving air is its useful output.",
    check:["Finish the efficiency calculation.","Form the fraction useful ÷ input, with both amounts in joules.","60%","180 ÷ 300 = 0.60. Multiply by 100 for a percentage.","40%","That is the unused fraction. Match the numerator to what the fan is for.","167%","That divides input by useful output. A useful fraction of the input cannot be over 100%."]
  },
  height:{
    setup:"A lift takes a 6 kg kit up 1.2 m. Use g = 10 N/kg. Its weight is 60 N, and the gravitational gain is weight × vertical rise.",
    check:["What energy does the kit gain?","Multiply the 60 N by the 1.2 m rise.","72 J","60 × 1.2 = 72. A newton metre used for work gives a joule.","7.2 J","That treats the mass in kg as the weight in N. The question has already converted mass into weight.","720 J","Weight already includes g; do not multiply by 10 a second time."]
  },
  kinetic:{
    setup:"A 3 kg runner model moves at 6 m/s. Kinetic energy is one half × mass × speed². We have already found speed² = 36 (m/s)².",
    check:["What is the kinetic energy?","Multiply 36 by half of 3.","54 J","½ × 3 × 36 = 54 J.","108 J","That uses the full mass without the one half in the formula.","9 J","That multiplies by speed itself rather than its square."]
  },
  conversion:{
    setup:"A cart starts from rest and loses 100 J of gravitational energy on a smooth track. Its mass is 2 kg. From conservation, ½ × 2 × v² = 100.",
    check:["What final speed makes that equality true?","The coefficient ½ × 2 is one. Undo the square.","10 m/s","v² = 100, so the positive speed is the square root: 10 m/s.","100 m/s","100 is v squared, not v.","0 m/s","It starts from rest, but gaining kinetic energy means the final speed is non-zero."]
  },
  work:{
    setup:"A student drags a sled 3 m to the right at floor level. Its horizontal pulling force is 9 N. The distance along the pull is the full 3 m.",
    check:["How much mechanical work does the pull do?","The pull and displacement share a direction.","27 J","9 × 3 = 27 J of work by the pull.","3 J","That divides force by distance. Work is the force applied through a distance.","0 J","The pull points along the displacement, so it transfers energy."]
  },
  netWork:{
    setup:"A garden trolley moves 3 m forward. The pull does +24 J while friction does −9 J. No other force does work.",
    check:["What is the trolley’s change in kinetic energy?","Add the work with its signs: one positive and one negative.","It gains 15 J","Net work = +24 − 9 = +15 J. A positive result increases kinetic energy.","It gains 33 J","The friction contribution is negative. Adding both magnitudes does not give the net work.","It gains 24 J","That ignores the energy transferred away by friction."]
  },
  power:{
    setup:"A lift transfers 18 kJ in 2 minutes. Its average power is energy in joules divided by time in seconds. The conversions give 18 000 J and 120 s.",
    check:["Finish the calculation in watts.","Use 18 000 ÷ 120.","150 W","Each second accounts for 150 J on average, so the power is 150 W.","9000 W","9000 is 18 000 ÷ 2. Two is the time in minutes, not seconds.","0.15 W","That divides kilojoules by seconds: 0.15 kW is 150 W."]
  }
};

// These led demonstrations use the exact quantities of MethodDiagram's controlled scene.
// The standalone lab may still let a learner change other quantities.
type VisualBeat = { title:string; next:string; cue:string; body:string; why:string };
type VisualLesson = { label:string; beats:readonly VisualBeat[] };
export const inlineVisuals = {
  gravity:{
    label:"Pin and cardboard demonstration",
    beats:gravityBeats,
  },
  moment:{
    label:"Door and hinge demonstration",
    beats:[
      {title:"Push near the hinge",next:"Move to the handle",body:"Push the door with 5 N, at right angles to it. Your push is only 0.2 m from the hinge.",cue:"Find the hinge, then trace the short gap to the push’s line.",why:"Moment = 5 N × 0.2 m = 1 N m. The hinge is the pivot: the door turns around it."},
      {title:"Keep the push, move it outward",next:"Push towards the hinge",body:"Push just as hard and in the same direction at the handle. The right-angle gap is now 0.8 m.",cue:"Compare the unchanged force arrow with the longer distance to the hinge.",why:"Moment = 5 N × 0.8 m = 4 N m. Four times the gap gives four times the turning effect."},
      {title:"Turn the push towards the hinge",next:"Start again",body:"Stay at the handle, but point the 5 N push directly along the door towards the hinge.",cue:"Extend the force arrow. Its line now goes through the hinge.",why:"The handle is still 0.8 m away, but the perpendicular gap is zero. A push through the pivot has zero moment."},
    ],
  },
  efficiency:{
    label:"Sankey energy demonstration",
    beats:[
      {title:"Start with the full 100 J",next:"Split the energy",body:"A motor receives 100 J of electrical energy. A Sankey diagram represents it as one incoming arrow.",cue:"Look across the arrow from edge to edge. Its width stands for energy.",why:"We count the full input before looking for the useful part. A longer arrow does not mean more energy."},
      {title:"Account for both outputs",next:"Compare motors",body:"60 J does the useful job. The other 40 J transfers to the surroundings, for example as heating or sound.",cue:"Compare where the arrow splits. The two widths add up to the incoming width.",why:"All 100 J is accounted for. Efficiency = 60 J ÷ 100 J × 100% = 60%. The other fraction is dissipated, not destroyed."},
      {title:"Same input, less useful output",next:"Start again",body:"Now keep the 100 J input but change the split: only 30 J does the useful job and 70 J is dissipated.",cue:"The useful branch is narrower and the dissipated branch is wider. The input width does not change.",why:"Efficiency is now 30%, not 70%. A Sankey diagram can show all the energy without showing it all as useful."},
    ],
  },
  conversion:{
    label:"Height-to-speed demonstration",
    beats:[
      {title:"Start at the top, at rest",next:"Move halfway down",body:"A 2 kg toy car starts from rest 5 m above the finish on a smooth track. Use g = 10 N/kg and measure height from the bottom.",cue:"Find the car at the top and compare the two energy bars.",why:"Gravitational energy = 2 × 10 × 5 = 100 J. There is no kinetic energy yet because the car is stationary."},
      {title:"Half the height, not half the speed",next:"Reach the bottom",body:"The car is now 2.5 m above the bottom. Its gravitational store has fallen from 100 J to 50 J.",cue:"The height and gravitational bar have both halved; the kinetic bar grew by the amount lost.",why:"The missing 50 J has transferred to kinetic energy. Half the final kinetic energy doesn’t mean half the final speed: kinetic energy depends on speed squared."},
      {title:"At the bottom, read the new energy budget",next:"Start again",body:"At the bottom the height is zero and we are ignoring friction. The energy bars now show 0 J gravitational and 100 J kinetic.",cue:"The two bars changed, but together they still add up to 100 J.",why:"The car lost 100 J of gravitational energy and gained 100 J of kinetic energy. Its speed is 10 m/s: ½ × 2 × speed² = 100."},
    ],
  },
  generation:{
    label:"Steam power station demonstration",
    beats:[
      {title:"Use fuel to heat water",next:"Follow the steam",body:"In this fuel-burning station, combustion transfers energy from the fuel to water. Water heats and turns to steam.",cue:"Start at the heating stage, before the machinery that turns.",why:"The fuel is the starting resource. Steam is the moving substance used later, not the original source of energy."},
      {title:"Make the turbine turn",next:"Turn the generator",body:"Direct the moving steam past the blades. The steam pushes the blades and spins the turbine.",cue:"Follow the steam to the rotating blades.",why:"The turbine changes the steam’s motion into rotation. A rotating turbine is not yet electrical output."},
      {title:"Turn rotation into electrical output",next:"Start again",body:"The turbine shaft turns a generator. The generator transfers energy electrically to an external circuit.",cue:"Follow the shaft from turbine to generator, then find the outgoing electricity.",why:"Thermal stations use a chain: heat → steam → turbine → generator. A solar cell can transfer energy electrically from light without this steam-and-shaft chain."},
    ],
  },
  kinetic:{
    label:"Mass versus speed demonstration",
    beats:[
      {title:"Start with a 2 kg trolley",next:"Double the mass only",body:"A 2 kg trolley moves at 2 m/s. Its kinetic energy is ½ × 2 × 2² = 4 J.",cue:"Use the mass label, the speed arrow and the energy bar as your baseline.",why:"Mass appears once in ½mv². Speed is squared, so it appears twice."},
      {title:"Make it heavier, not faster",next:"Double the speed instead",body:"Add a load to reach 4 kg, but keep the same 2 m/s speed.",cue:"Look at the extra mass on the trolley. The speed arrow is unchanged.",why:"Kinetic energy is now 8 J: twice the mass, twice the kinetic energy."},
      {title:"Start at 2 kg again, then go twice as fast",next:"Start again",body:"Remove the load so the trolley is back to 2 kg. This time increase its speed from 2 to 4 m/s.",cue:"The load disappears, the speed arrow lengthens, and the energy bar reaches 16 J.",why:"The speed alone doubled relative to the first run, but kinetic energy went from 4 J to 16 J. Two times the speed gives two × two times the energy."},
    ],
  },
} satisfies Partial<Record<StudyConcept,VisualLesson>>;
export type InlineVisualConcept = keyof typeof inlineVisuals;

export function hasInlineWalkthrough(concept:StudyConcept):concept is InlineVisualConcept {
  return Object.prototype.hasOwnProperty.call(inlineVisuals,concept);
}
