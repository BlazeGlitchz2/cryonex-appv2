import moments from "./moments-energy.json";
import work from "./work-power.json";

export type PracticeQuestion = { label: string; skill: string; hint: string; steps: string[]; answer: string; prompt: string; page: number; check: string };
export type PhysicsSheet = { number: number; title: string; questions: PracticeQuestion[] };
export const physicsSheets: PhysicsSheet[] = [...moments, ...work].sort((a,b)=>a.number-b.number);
export const worksheetId = (sheet: number, index: number) => `worksheet-${sheet}-q${index+1}`;
export function worksheetPassage(id: string, stage: number) {
  if (!Number.isInteger(stage) || stage < 0) return "";
  const match = /^worksheet-([1-9]\d?)-q([1-9]\d?)$/.exec(id);
  if (!match) return "";
  const q = physicsSheets.find(s=>s.number===Number(match[1]))?.questions[Number(match[2])-1];
  if (!q) return "";
  if (stage === 0) return q.prompt;
  if (stage === 1) return q.hint;
  if (stage === q.steps.length + 2) return q.answer;
  if (stage === q.steps.length + 3) return q.check;
  return q.steps[stage-2] || "";
}

export const lenses = [
  { tag:"Turning effects", formula:"Moment = force × perpendicular distance", marks:["Find the pivot","Measure the shortest distance to the force’s line","Compare clockwise and anticlockwise moments"], trap:"Measure at right angles to the force’s line of action. A force through the pivot has zero moment.",check:"A 3 N force acts 0.40 m at right angles from a pivot. What moment does it produce?",unit:"N m",value:1.2,proof:"3 × 0.40 = 1.2 N m. It is a turning effect, so use N m, not J."},
  { tag:"Energy transfers", formula:"Efficiency = useful output ÷ total input × 100%", marks:["Name the starting store","Follow the transfer","Separate useful energy from dissipation"],trap:"A narrow output arrow does not mean energy disappeared. Useful plus dissipated energy must match the input.",check:"A motor takes in 80 J and delivers 60 J to its useful output. What percentage is useful?",unit:"%",value:75,proof:"60 ÷ 80 × 100 = 75%. The other 20 J is transferred elsewhere."},
  { tag:"Mechanical energy",formula:"Gravitational: mgh · Kinetic: ½mv²",marks:["Choose the start and finish","Calculate each change","Account for any difference"],trap:"In mgh, use the vertical height change, not the length of a slope. Square the speed in ½mv².",check:"A 4.0 kg cart accelerates from rest to 3.0 m/s. How much kinetic energy does it gain?",unit:"J",value:18,proof:"½ × 4 × 3² = 18 J. The cart started at rest, so the whole 18 J is a gain."},
  { tag:"Mechanical work",formula:"Work = force × distance in its direction",marks:["Choose the force","Find motion along that force","Multiply and check the sign"],trap:"A force can be large and still do no work: a vertical support force does no work on a bag moving horizontally.",check:"Push a box 3 m with 25 N. Friction opposes it with 5 N. What is its gain in kinetic energy?",unit:"J",value:60,proof:"The net force is 25 − 5 = 20 N. Net work = 20 × 3 = 60 J."},
  { tag:"Power",formula:"Power = energy transferred ÷ time",marks:["Find useful work in joules","Convert the duration to seconds","Divide to get watts"],trap:"Doing more work and doing it faster are different. A faster lift of the same load through the same height takes the same useful energy.",check:"A lift transfers 900 J in 6 s. What is its average useful power?",unit:"W",value:150,proof:"900 ÷ 6 = 150 J every second. One joule per second is one watt."}
] as const;
export const lensFor = (sheet:number) => lenses[sheet<=5 ? 0 : sheet<=7 ? 1 : sheet<=9 ? 2 : sheet<=11 ? 3 : 4];
