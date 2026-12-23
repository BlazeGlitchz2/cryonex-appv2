import { describe, expect, it } from "vitest";
import { checkpoints, emptySession, evaluate, itinerary, methods, restoreSession, type Checkpoint, type Response } from "../data/physics-workshop/exam-checkpoints";

const first=checkpoints.slice(0,5), skip=(q:Checkpoint):Response=>({id:q.id,value:null,unit:""});
const right=(q:Checkpoint):Response=>({id:q.id,value:q.value,unit:methods[q.topic].unit});
const answer=(i:number,value:number,unit:string)=>evaluate(first[i],{id:first[i].id,value,unit});
describe("original mixed exam check",()=>{
  it("covers each method with two distinct, self-contained problems and the correct physical results",()=>{
    expect(new Set(checkpoints.map(c=>c.id)).size).toBe(10);
    const values=[18*.30,5400/90,(240-60)/240*100,(22-6)*3.5,.5*2*(6**2-2**2),50*.16,2400/30,(350-140)/350*100,(15-9)*4,.5*4*(4**2-1**2)];
    checkpoints.forEach((q,i)=>{expect(q.value).toBeCloseTo(values[i],6);expect(evaluate(q,right(q)).ok).toBe(true);});
  });
  it("accepts equivalent units rather than punishing a correct answer",()=>{
    expect(answer(0,540,"N cm").ok).toBe(true);expect(answer(1,.06,"kW").ok).toBe(true);expect(answer(3,.056,"kJ").ok).toBe(true);
    expect(answer(0,540,"N m")).toMatchObject({ok:false,tag:"Match the scale"});expect(answer(1,60,"J")).toMatchObject({ok:false,tag:"Check the unit"});
  });
  it("gives distinct remedies for a wasted-output error, final-energy error and the squared-difference error",()=>{
    expect(answer(2,25,"%").why).toMatch(/dissipated/);expect(answer(2,.75,"%").why).toMatch(/100/);
    expect(answer(4,36,"J").why).toMatch(/already moving/);expect(answer(4,16,"J").why).toMatch(/separately/);
    expect(answer(3,77,"J").why).toMatch(/pull alone/);expect(answer(1,3600,"W").why).toMatch(/minutes/);
  });
  it("does not emit or queue extra checks unless the first question in that method was missed",()=>{
    const allRight=first.map(right);
    expect(itinerary(allRight).length).toBe(5);
    const entries=allRight.map((a,i)=>i===0||i===3?skip(first[i]):a);
    const seq=itinerary(entries);
    expect(seq.map(q=>q.id).slice(5)).toEqual(["moment-transfer","work-transfer"]);
    expect(itinerary([...entries,skip(seq[5]),skip(seq[6])]).map(q=>q.id)).toEqual(seq.map(q=>q.id));
  });
  it("resumes an answer review across tab changes and rejects a corrupt, mismatched or out-of-order browser response",()=>{
    const entries=first.map(right);entries[2]=skip(first[2]);
    const session={entries:[...entries,right(checkpoints[7])],feedback:true};
    expect(restoreSession(JSON.stringify(session))).toEqual(session);
    for(const raw of ["x","null",JSON.stringify({entries:[entries[1]],feedback:false}),JSON.stringify({...session,entries:[{...entries[0],unit:"XX"}]}),JSON.stringify({...session,entries:[{...entries[0],value:"5.4"}]}),JSON.stringify({...session,entries:[...session.entries,right(checkpoints[8])]})])expect(restoreSession(raw)).toEqual(emptySession());
  });
});
