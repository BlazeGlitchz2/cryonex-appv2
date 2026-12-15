import { describe, expect, it } from "vitest";
import { SEED_OBJECTIVES } from "@/lib/data/seed-objectives.server";
import { gradeAttemptLocally } from "@/lib/grader/local-autopsy";
import { answerChecks, practiceMode } from "@/lib/grader/answer-checks";
import { AttemptSubmissionSchema } from "@/lib/schemas/autopsy";

const tasks = SEED_OBJECTIVES.filter(o => o.subjectCode !== "physics_0625").flatMap(o=>o.variants);
const scored = tasks.filter(v=>practiceMode(v.id)==="fixed");
const self = tasks.filter(v=>practiceMode(v.id)==="self");
function check(id: string, attemptText: string) {
  const task = tasks.find(v => v.id === id)!;
  return gradeAttemptLocally({...task, variantId:task.id, attemptText});
}
const wrong:Record<string,string> = {
  "math-ch3-angles-v1":"36°;360/36;12",
  "math-ch3-angles-v2":"(8 - 2)*180;1080 radians",
  "math-ch3-circles-v1":"5 m;3.142*25;78.5 m²",
  "math-ch5-fractions-v1":"80%;480*0.8;600",
  "math-ch5-stdform-v1":"35 × 10⁷;3.5 × 10⁷",
  "math-ch5-stdform-v2":"4.2 × 10⁴",
  "bio-ch4-molecules-v2":"glycerol;amino acids",
  "chem-ch4-formulae-v1":"Al2SO43",
  "chem-ch4-formulae-v2":"Mg + HCl -> MgCl2 + H2",
  "chem-ch5-calc-v1":"0.025 dm3;0.005 mol;0.005*58.5;0.2925 kg",
  "chem-ch5-calc-v2":"0.25*24;6 cm3",
  "comb-p2-work-v1":"2400 J;2400/12;200 J",
  "comb-p2-work-v2":"W;J",
  "comb-b45-bio-v2":"glucose + oxygen -> carbon dioxide + water",
  "comb-c34-chem-v2":"40+12+3*16;100 g",
  "fr-verbs-partitifs-v1":"du;de l';du",
  "fr-aliments-corps-v1":"au;à la;au",
  "fr-demonstratifs-v1":"ce;cette;cet;ces",
  "ar-shart-tafdeel-v1":"التسرع;أجمل;الصبر",
  "ar-shart-tafdeel-v2":"إن;تنل;تخلص",
  "ar-alif-layyinah-v2":"أعيى;استدعا",
};
describe("Bounded answer checking", () => {
  it("routes all 76 non-Physics variants without grading unrestricted language", () => {
    expect(tasks).toHaveLength(76);
    expect(scored).toHaveLength(21);
    expect(self).toHaveLength(55);
    expect(Object.keys(answerChecks).sort()).toEqual(scored.map(v=>v.id).sort());
    expect(Object.keys(wrong).sort()).toEqual(Object.keys(answerChecks).sort());
    expect(practiceMode("my-own-synced-lesson-v1")).toBe("standard");
  });
  it.each(scored.map(v=>[v.id,v.modelAnswer,v.marks] as const))("%s accepts a reference solution, not a decoy or contradiction", (id, answer, marks) => {
    expect(check(id,answer)).toMatchObject({marksAwarded:marks,loggedToLedger:false});
    for(const bad of [wrong[id],answer+" and this is wrong",answer+"\n0", ""]) {
      expect(check(id,bad)).toMatchObject({review:"self-check",marksAwarded:null,loggedToLedger:false});
    }
  });
  it("recognises alternative notations, orders and accents where appropriate",()=>{
    for (const [id,text] of Object.entries({
      "math-ch3-circles-v1":"5 m; 25 x 3.142; 78.6 m^2",
      "math-ch5-stdform-v2":"4.2e-4",
      "bio-ch4-molecules-v2":"amino acids;glycerol and fatty acids",
      "chem-ch4-formulae-v2":"2HCl + Mg -> H2 + MgCl2",
      "comb-p2-work-v2":"J;W",
      "comb-b45-bio-v2":"water and carbon dioxide → oxygen and glucose",
      "fr-verbs-partitifs-v1":"du;de l';de",
      "ar-shart-tafdeel-v2":"إن؛ تخلص؛ تنل",
    })) expect(check(id,text).marksAwarded,id).toBe(tasks.find(v=>v.id===id)?.marks);
    expect(check("math-ch3-circles-v1","5 m;3.142*25;78.60 m²").marksAwarded).toBeNull();
    expect(check("chem-ch4-formulae-v1","AL2(SO4)3").marksAwarded).toBeNull();
    expect(check("fr-aliments-corps-v1","au;a la;aux").marksAwarded).toBeNull();
  });
  it("allows short checked units without disabling the longer prose gate",()=>{
    for(const id of ["comb-p2-work-v2","eng-reading-v1"]) {
      const task=tasks.find(v=>v.id===id)!;
      expect(AttemptSubmissionSchema.safeParse({objectiveId:task.objectiveId,variantId:id,attemptText:"J\nW"}).success).toBe(id==="comb-p2-work-v2");
    }
  });
  it("keeps open responses, copied keywords, and drawings unscored",()=>{
    for (const task of self) {
      expect(task.rubric.length).toBeGreaterThan(0);
      expect(task.modelAnswer.trim().length).toBeGreaterThan(0);
      for(const ans of [task.modelAnswer,task.rubric.flatMap(c=>c.expectedKeywords).join(" "), "unrelated text"]) {
        expect(check(task.id,ans)).toMatchObject({review:"self-check",marksAwarded:null,loggedToLedger:false});
      }
    }
    expect(gradeAttemptLocally({...scored[0],attemptText:"",hasHandwritingInk:true})).toMatchObject({marksAwarded:null,loggedToLedger:false});
  });
});
