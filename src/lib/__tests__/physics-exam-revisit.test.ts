import { describe, expect, it } from "vitest";
import { checkpoints, evaluate, methods } from "../data/physics-workshop/exam-checkpoints";
import { emptyRevisits, localDay, queueRevisit, restoreRevisits, revisitChoices, revisitQuestions } from "../data/physics-workshop/exam-revisit";

describe("spaced exam revisit",()=>{
  it("uses a different calendar date without enforcing an asserted optimum",()=>{
    const today=localDay(new Date(2026,11,31,23,59));
    const tomorrow=localDay(new Date(2027,0,1,0,1));
    const review=queueRevisit(emptyRevisits(),"moment",today);
    expect(revisitChoices(review,today)).toEqual({due:[],later:["moment"],reviewed:[]});
    expect(revisitChoices(review,tomorrow)).toEqual({due:["moment"],later:[],reviewed:[]});
    expect(queueRevisit(review,"moment",tomorrow)).toBe(review);
  });
  it("checks a distinct original variant with the same unit and misconception conventions",()=>{
    const values=[35*.4,10800/150,280/400*100,(40-15)*6,.5*6*(5**2-3**2)];
    Object.values(revisitQuestions).forEach((q,i)=>{
      expect(checkpoints.some(c=>c.title===q.title||c.id===q.id||c.stem===q.stem)).toBe(false);
      expect(q.value).toBeCloseTo(values[i],7);
      expect(evaluate(q,{id:q.id,value:q.value,unit:methods[q.topic].unit}).ok).toBe(true);
    });
    expect(evaluate(revisitQuestions.power,{id:"power-revisit",value:4320,unit:"W"}).why).toContain("2.5 seconds");
  });
  it("restores a valid active review, dropping mismatched answers and invalid days",()=>{
    const good={cards:{moment:{day:"2026-12-19",answer:{id:"moment-revisit",value:14,unit:"N m"}}},active:"moment"};
    expect(restoreRevisits(JSON.stringify(good))).toEqual(good);
    expect(restoreRevisits(JSON.stringify({cards:{moment:{...good.cards.moment,day:"2026-02-31"}},active:"moment"}))).toEqual(emptyRevisits());
    expect(restoreRevisits(JSON.stringify({cards:{moment:{...good.cards.moment,answer:{id:"work-revisit",unit:"J",value:150}}},active:"moment"}))).toEqual(emptyRevisits());
  });
});
