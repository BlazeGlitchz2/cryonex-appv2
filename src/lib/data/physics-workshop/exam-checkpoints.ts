// Original retrieval questions, not copies or predictions of the school exam.
type Unit = "N m" | "N cm" | "N" | "m" | "J" | "kJ" | "W" | "kW" | "%" | "s";
export type Topic = "moment" | "power" | "efficiency" | "work" | "kinetic";
type Problem = { title: string; stem: string; ask: string; value: number; worked: string; errors: readonly (readonly [number, string])[] };
export type Checkpoint = Problem & { id: string; topic: Topic; second: boolean };
type Method = { label: string; unit: Unit; choices: readonly Unit[]; equivalents: Partial<Record<Unit, number>>; sheet: number; cue: string; unitWhy: string };
export const methods: Record<Topic, Method> = {
  moment: { label: "Turning effects", unit: "N m", choices: ["N", "N m", "m", "N cm"], equivalents: {"N m":1,"N cm":0.01}, sheet:5, cue:"Mark the pivot and the perpendicular distance to the line of force.",unitWhy:"A moment needs force × distance: N m, or N cm if you keep the distance in centimetres." },
  power: { label:"Power", unit:"W", choices:["J","W","s","kW"], equivalents:{ W:1, kW:1000 }, sheet:13, cue:"Convert energy to joules and time to seconds before dividing.",unitWhy:"A rate of energy transfer is in watts (J/s), not joules. One kilowatt is 1,000 watts." },
  efficiency: { label:"Efficiency", unit:"%", choices:["W","J","%"], equivalents:{"%":1}, sheet:7, cue:"Separate useful output from dissipated energy before finding the fraction.",unitWhy:"Both energies have the same unit, so it cancels. The question asks for a percentage." },
  work: { label:"Net work", unit:"J", choices:["W","N","kJ","J"], equivalents:{ J:1,kJ:1000 }, sheet:11, cue:"Pick the system, then combine forces in the direction of motion before multiplying by distance.",unitWhy:"A change in kinetic energy is measured in joules, not newtons or watts." },
  kinetic: { label:"Kinetic energy", unit:"J", choices:["kJ","N","J","W"], equivalents:{ J:1,kJ:1000 }, sheet:9, cue:"Find ½mv² at each speed first; only then subtract.",unitWhy:"Kinetic energy and its change are both measured in joules (or kilojoules)." }
};
const pairs: Record<Topic, readonly [Problem, Problem]> = {
  moment: [
    { title:"The workshop hatch",stem:"A horizontal hatch has a hinge at its left edge. A hand pushes straight down with 18 N, 30 cm from the hinge.",ask:"What is the magnitude of the hand’s moment about the hinge?",value:5.4,worked:"The force is perpendicular to the hatch, so the lever arm is 0.30 m. Moment = 18 × 0.30 = 5.4 N m (540 N cm).",errors:[[540,"You used centimetres. That gives 540 N cm, not 540 N m."],[60,"You divided by the distance. A longer handle makes a bigger moment, so multiply."],[18,"18 N tells you the force, not how effectively it turns the hatch."]] },
    { title:"The pedal crank",stem:"A cyclist’s horizontal pedal crank is 16 cm long. A 50 N downward force acts at its tip.",ask:"Find the magnitude of the turning moment about the crank axle.",value:8,worked:"The downward force acts at right angles to the crank. 50 × 0.16 = 8 N m (800 N cm).",errors:[[800,"800 is the value in N cm. To use N m, change 16 cm to 0.16 m."],[312.5,"A longer crank gives more turning effect. Multiply the force by the distance, not divide."]] }
  ],
  power: [
    {title:"The stage lift",stem:"A motor raises a stage prop, transferring 5.4 kJ of useful energy in 1.5 minutes.",ask:"What is its average useful power?",value:60,worked:"5.4 kJ = 5,400 J; 1.5 min = 90 s. Useful power = 5,400 ÷ 90 = 60 W (0.060 kW).",errors:[[3600,"That treats 1.5 minutes as 1.5 seconds. Convert the time before you divide."],[3.6,"5.4 ÷ 1.5 is in kJ per minute, not W. Convert both quantities first."]] },
    {title:"The cable winch",stem:"A workshop winch gives a crate 2.4 kJ of gravitational potential energy in half a minute.",ask:"Find the average useful power delivered to the crate.",value:80,worked:"2.4 kJ = 2,400 J and half a minute is 30 s, so useful power = 2,400 ÷ 30 = 80 W (0.080 kW).",errors:[[4800,"Half a minute is 30 seconds, not half a second."],[4.8,"You have kJ per minute. Watts are joules per second."]] }
  ],
  efficiency: [
    {title:"The model crane",stem:"A crane takes in 240 J of electrical energy. Of that, 60 J is dissipated; all the rest raises its load.",ask:"What percentage of its input is useful?",value:75,worked:"Useful output = 240 − 60 = 180 J. Efficiency = 180 ÷ 240 × 100% = 75%.",errors:[[25,"25% is the dissipated share. The question asks about the part that raises the load."],[0.75,"0.75 is the fraction. Multiply by 100 to express it as a percentage."],[180,"180 J is useful energy. Compare it with the 240 J input to find the percentage."]] },
    {title:"The reading lamp",stem:"A lamp receives 350 J. In this test, 140 J ends up as unwanted heating and the rest as visible light.",ask:"What percentage of the input becomes visible light?",value:60,worked:"Light receives 350 − 140 = 210 J, so 210 ÷ 350 × 100% = 60%.",errors:[[40,"40% describes the heating, not the visible light."],[0.6,"0.6 of the total means 60 per cent."],[210,"210 J is an amount of energy, not a percentage of the input."]] }
  ],
  work: [
    {title:"The loaded trolley",stem:"A horizontal 22 N pull moves a trolley 3.5 m forwards. A constant 6 N drag acts backwards; no other force does work.",ask:"By how much does the trolley’s kinetic energy increase?",value:56,worked:"The net force is 22 − 6 = 16 N forwards. Net work = 16 × 3.5 = 56 J; that is its kinetic-energy gain.",errors:[[77,"77 J is the work done by the pull alone. Drag removes energy."],[98,"Drag is backwards; subtract its effect rather than adding both forces."],[21,"21 J is how much energy drag removes, not the net gain."]] },
    {title:"The scenery cart",stem:"A crew pushes a cart 4 m across a level stage with a steady 15 N force. A 9 N resistance opposes the push; no other force does work.",ask:"How much kinetic energy does the cart gain?",value:24,worked:"Only 15 − 9 = 6 N remains in the direction of travel. Net work = 6 × 4 = 24 J.",errors:[[60,"60 J is the crew’s input. Subtract the work done against resistance."],[96,"Resistance acts against the motion, so it cannot add to the push."],[36,"36 J is dissipated against resistance. Find what is left from the crew’s work."]] }
  ],
  kinetic: [
    {title:"The inspection robot",stem:"A 2 kg robot is already rolling at 2 m/s. It accelerates to 6 m/s without changing mass.",ask:"How much kinetic energy does it gain?",value:32,worked:"Final kinetic energy is ½ × 2 × 6² = 36 J. Initial energy is ½ × 2 × 2² = 4 J. The gain is 36 − 4 = 32 J.",errors:[[36,"36 J is the final energy. The robot was already moving, so subtract its initial energy."],[16,"You squared the change of speed. Square each speed separately, then subtract the energies."],[4,"4 J is the initial energy or the result of treating energy as linear in speed. Compare both squared speeds."]] },
    {title:"The test carriage",stem:"A 4 kg model carriage speeds up from 1 m/s to 4 m/s.",ask:"Find its gain in kinetic energy.",value:30,worked:"At 4 m/s the energy is ½ × 4 × 4² = 32 J. At 1 m/s it is ½ × 4 × 1² = 2 J. The gain is 30 J.",errors:[[32,"That is the final energy. The carriage did not start at rest."],[18,"Squaring (4 − 1) loses information: use 4² − 1² instead."],[6,"Energy is not linear in speed. Compare the squares of the two speeds."]] }
  ]
};
const order: Topic[] = ["moment","power","efficiency","work","kinetic"];
export const checkpoints: Checkpoint[] = [false,true].flatMap(second=>order.map(topic=>({ ...pairs[topic][second?1:0], id:topic+(second?"-transfer":"-first"), second, topic })));
export type Response = { id:string; value:number | null; unit:string };
export type Session = { entries:Response[]; feedback:boolean };
export const emptySession = ():Session=>({entries:[],feedback:false});
const near=(a:number,b:number)=>Math.abs(a-b)<=Math.max(1e-9,Math.abs(b)*1e-6);
export function evaluate(q:Checkpoint, a:Response) {
  const m=methods[q.topic], scale=m.equivalents[a.unit as Unit];
  if(a.value===null) return {ok:false, tag:"Learn the method", why:m.cue};
  if(!scale) return {ok:false,tag:"Check the unit",why:m.unitWhy};
  const canonical=a.value*scale;
  if(near(canonical,q.value)) return {ok:true,tag:"Correct",why:m.cue};
  if(Object.entries(m.equivalents).some(([u,s])=>u!==a.unit && near(a.value!*s,q.value)))
    return {ok:false,tag:"Match the scale",why:`Your number fits a different unit. ${m.unitWhy}`};
  const misconception=q.errors.find(([number])=>near(canonical,number));
  return {ok:false,tag:"Recheck the method",why:misconception?.[1] ?? m.cue};
}
export function itinerary(entries:Response[]):Checkpoint[]{
  const primary=checkpoints.filter(q=>!q.second);
  if(entries.length<primary.length) return primary;
  return [...primary,...primary.flatMap((q,i)=>!evaluate(q,entries[i]).ok?[checkpoints.find(c=>c.topic===q.topic && c.second)!]:[])];
}
// Old/malformed browser state must never skip a question or show an unrelated response.
export function restoreSession(raw:string|null):Session{
  if(!raw) return emptySession();
  try{
    const obj=JSON.parse(raw);
    if(!Array.isArray(obj.entries)||obj.entries.length>checkpoints.length||typeof obj.feedback!=="boolean") return emptySession();
    const entries:Response[]=[];
    for(const r of obj.entries){
      const q=itinerary(entries)[entries.length];
      if(!q||r?.id!==q.id||!(r.value===null || (typeof r.value==="number"&&Number.isFinite(r.value)))||typeof r.unit!=="string"||
        (r.value===null ? r.unit!=="" : !(methods[q.topic].choices as readonly string[]).includes(r.unit))) return emptySession();
      entries.push({id:q.id,value:r.value,unit:r.unit});
    }
    return {entries,feedback:entries.length>0&&obj.feedback};
  }catch{return emptySession();}
}
