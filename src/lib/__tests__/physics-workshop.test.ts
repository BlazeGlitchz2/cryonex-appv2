import { describe, it, expect } from "vitest";
import { physicsSheets, worksheetId, worksheetPassage } from "@/lib/data/physics-workshop";
import { getNarrationText } from "@/lib/study-narration";
import { narrationChunks } from "@/lib/study-audio";
describe("Physics 9 workshop",()=>{
  it("maps school file numbers, all questions and all subpart cards without duplicates",()=>{
    expect(physicsSheets.map(s=>s.number)).toEqual([4,5,6,7,8,9,10,11,12,13]);
    const counts=physicsSheets.map(s=>s.questions.length);
    expect(counts).toEqual([30,17,27,17,27,7,22,7,27,6]);
    expect(physicsSheets.reduce((n,s)=>n+new Set(s.questions.map(q=>q.label.match(/^Q(\d+)/)?.[1])).size,0)).toBe(168);
    for (const sh of physicsSheets) {
      expect(new Set(sh.questions.map(q=>q.label)).size).toBe(sh.questions.length);
      for(const [idx,q] of sh.questions.entries()){
        const id=worksheetId(sh.number,idx);
        expect(q.page).toBeGreaterThanOrEqual(sh.questions[idx-1]?.page ?? 1);
        expect(q.prompt.length).toBeGreaterThan(25);
        expect(q.steps.length).toBeGreaterThanOrEqual(3);
        expect(q.steps[0].length).toBeGreaterThan(45);
        expect(q.check.length).toBeGreaterThan(35);
        expect(worksheetPassage(id,0)).toBe(q.prompt);
        expect(worksheetPassage(id,1)).toBe(q.hint);
        expect(worksheetPassage(id,2)).toBe(q.steps[0]);
        expect(worksheetPassage(id,q.steps.length+2)).toBe(q.answer);
        expect(worksheetPassage(id,q.steps.length+3)).toBe(q.check);
        expect(worksheetPassage(id,q.steps.length+4)).toBe("");
        for(let stage=0;stage<=q.steps.length+3;stage++){
          const t=getNarrationText(id,"worksheet",stage);expect(t).toBeTruthy();
          for(const c of narrationChunks(t))expect(Buffer.byteLength(c)).toBeLessThanOrEqual(200);
        }
      }
    }
  });
  it("does not resolve unrecognised IDs, fractional stages, or a worksheet in another audio section",()=>{
    expect(worksheetPassage("worksheet-12-q100",0)).toBe("");
    expect(worksheetPassage("worksheet-12-q1",1.23)).toBe("");
    expect(worksheetPassage("worksheet-012-q01",0)).toBe("");
    expect(getNarrationText("worksheet-12-q1","notes",1)).toBe("");
  });
  it("preserves key computations and flags underdetermined friction explicitly",()=>{
    expect(worksheetPassage("worksheet-9-q6",5)).toContain("9,750 J");
    const incline=physicsSheets.find(s=>s.number===11)!.questions[4];
    expect(incline.answer).toContain("only for unchanged speed");
    expect(physicsSheets.find(s=>s.number===13)!.questions[4].steps.join(" ")).toContain("62.72%");
  });
});
