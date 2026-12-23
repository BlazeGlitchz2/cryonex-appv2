import { methods, type Checkpoint, type Response, type Topic } from "./exam-checkpoints";

// A third, unpublished-in-the-lesson variant per topic; the learner hasn't seen
// its worked solution in either the mixed check or the same-session correction.
export const revisitQuestions: Record<Topic,Checkpoint> = {
  moment: {id:"moment-revisit",topic:"moment",second:true,title:"The gate latch",
    stem:"A gardener pushes at right angles to a gate with 35 N. The latch is 40 cm from the hinge, and that is where the gardener pushes.",
    ask:"What is the magnitude of the moment about the hinge?",value:14,
    worked:"40 cm = 0.40 m. The force acts perpendicular to the gate, so moment = 35 × 0.40 = 14 N m (1,400 N cm).",
    errors:[[87.5,"That divides by distance. More distance from the hinge gives greater turning effect, so multiply."]]},
  power: {id:"power-revisit",topic:"power",second:true,title:"The charging cart",
    stem:"A charger transfers 10.8 kJ of energy into a battery in 2.5 minutes.",
    ask:"What is the average power transferred to the battery?",value:72,
    worked:"10.8 kJ = 10,800 J. 2.5 minutes = 150 seconds. Power = 10,800 ÷ 150 = 72 W (0.072 kW).",
    errors:[[4320,"That treats the run as 2.5 seconds. Convert 2.5 minutes to 150 seconds first."],[4.32,"The division you did gives kJ per minute. Watts measure J per second."]]},
  efficiency:{id:"efficiency-revisit",topic:"efficiency",second:true,title:"The cooling fan",
    stem:"A fan receives 400 J of electrical energy. 280 J is transferred usefully to the moving air; the remainder is dissipated elsewhere.",
    ask:"What is the efficiency of this transfer as a percentage?",value:70,
    worked:"Efficiency is useful output over total input. 280 ÷ 400 × 100% = 70%.",
    errors:[[30,"30% is the dissipated share. The question asks for the useful share."],[0.7,"0.7 is a fraction: multiply by 100 to write it as a percentage."],[280,"280 J is useful output. It is not yet a percentage of the input."]]},
  work:{id:"work-revisit",topic:"work",second:true,title:"The delivery sled",
    stem:"A horizontal rope pulls a sled with 40 N for 6 m. A 15 N friction force acts in the opposite direction; no other force does work.",
    ask:"How much kinetic energy does the sled gain?",value:150,
    worked:"Net force in the direction of motion = 40 − 15 = 25 N. Net work = 25 × 6 = 150 J, equal to the kinetic-energy gain.",
    errors:[[240,"240 J is the rope’s work alone. Deduct the energy lost to friction."],[330,"Friction acts against the motion. Subtract its work from the rope’s input."],[90,"90 J is the magnitude of the friction work. Find the net gain after that loss."]]},
  kinetic:{id:"kinetic-revisit",topic:"kinetic",second:true,title:"The conveyor parcel",
    stem:"A 6 kg parcel speeds up from 3 m/s to 5 m/s on a conveyor.",
    ask:"What is the gain in its kinetic energy?",value:48,
    worked:"Final kinetic energy = ½ × 6 × 5² = 75 J. Initial kinetic energy = ½ × 6 × 3² = 27 J. Gain = 75 − 27 = 48 J.",
    errors:[[75,"75 J is the final energy. Deduct the energy the parcel already had."],[12,"That squares the change in speed. Square the initial and final speeds separately, then subtract the energies."],[27,"27 J is the initial kinetic energy. Subtract it from the final kinetic energy."]]}
};
type Card = {day:string; answer:Response|null};
export type Revisits = {cards: Partial<Record<Topic,Card>>; active:Topic|null};
export const emptyRevisits=():Revisits=>({cards:{},active:null});
export const localDay=(date=new Date())=>`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
export function queueRevisit(state:Revisits,topic:Topic,day:string):Revisits{
  if(state.cards[topic]) return state;
  return {...state,cards:{...state.cards,[topic]:{day,answer:null}}};
}
export function revisitChoices(state:Revisits,day:string) {
  const due:Topic[]=[], later:Topic[]=[], reviewed:Topic[]=[];
  for(const topic of Object.keys(revisitQuestions) as Topic[]){
    const card=state.cards[topic];
    if(card) (card.answer?reviewed:card.day<day?due:later).push(topic);
  }
  return {due,later,reviewed};
}
const object=(value:unknown):value is Record<string,unknown>=>typeof value==="object"&&value!==null&&!Array.isArray(value);
export function restoreRevisits(raw:string|null):Revisits{
  if(!raw) return emptyRevisits();
  try{
    const state:unknown=JSON.parse(raw);
    if(!object(state)||!object(state.cards))return emptyRevisits();
    const cards:Revisits["cards"]={};
    for(const topic of Object.keys(revisitQuestions) as Topic[]){
      const r=state.cards[topic];
      if(!object(r)||typeof r.day!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(r.day))continue;
      const date=new Date(r.day+"T12:00:00");
      if(!Number.isFinite(date.valueOf())||localDay(date)!==r.day)continue;
      const a=r.answer;
      if(a===null){cards[topic]={day:r.day,answer:null};continue;}
      if(!object(a)||a.id!==revisitQuestions[topic].id||typeof a.unit!=="string")continue;
      if(a.value===null ? a.unit!=="" : typeof a.value!=="number"||!Number.isFinite(a.value)||!(methods[topic].choices as readonly string[]).includes(a.unit))continue;
      cards[topic]={day:r.day,answer:{id:revisitQuestions[topic].id,value:a.value as number|null,unit:a.unit}};
    }
    const active=typeof state.active==="string"&&Object.hasOwn(cards,state.active)?state.active as Topic:null;
    return {cards,active};
  }catch{return emptyRevisits();}
}
