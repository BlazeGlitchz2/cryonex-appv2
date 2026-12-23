import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { physicsSheets } from "@/lib/data/physics-workshop";
import { guidePassage, studyConceptFor, studyNotes, guideAudioId, type StudyConcept } from "@/lib/data/physics-workshop/guided-notes";
import { getNarrationText } from "@/lib/study-narration";
import { speakNotation } from "@/lib/study-spoken-notation";
import { narrationChunks } from "@/lib/study-audio";
import { gravityBeats, guidedCompletions, hasInlineWalkthrough, inlineVisuals } from "@/lib/data/physics-workshop/guided-scaffolds";
import { GuidedFlow } from "@/app/physics/worksheets/guided-flow";
vi.mock("@/components/study/StudyAudio",()=>({LessonAudio:({lessonId}:{lessonId:string})=><span data-audio-source={lessonId}/>}));
const concepts=Object.keys(studyNotes) as StudyConcept[];
const question=(sheet:number,index:number)=>physicsSheets.find(s=>s.number===sheet)!.questions[index];
describe("physics notebook content",()=>{
  it("routes every original question or separately listed subpart to a chapter with separate, original practice",()=>{
    const entries=physicsSheets.flatMap(s=>s.questions.map(q=>studyConceptFor(s.number,q)));
    expect(entries.length).toBe(187);
    expect(new Set(entries)).toEqual(new Set(concepts));
    expect(concepts.length).toBe(26);
    for(const n of Object.values(studyNotes)){
      expect(n.idea.length).toBeGreaterThan(65);expect(n.why.length).toBeGreaterThan(65);
      expect(new Set([n.check[2],n.check[4],n.check[6]]).size).toBe(3);
      expect(n.check[5]).not.toBe(n.check[7]);
    }
    expect(studyConceptFor(4,question(4,0))).toBe("gravity");
    expect(studyConceptFor(4,question(4,22))).toBe("moment");
    expect(studyConceptFor(6,question(6,4))).toBe("expansion");
    expect(studyConceptFor(7,question(7,0))).toBe("efficiency");
    expect(studyConceptFor(8,question(8,8))).toBe("density");
    expect(studyConceptFor(9,question(9,1))).toBe("energyGraph");
    expect(studyConceptFor(10,question(10,14))).toBe("work");
    expect(studyConceptFor(12,question(12,14))).toBe("resources");
    expect(studyConceptFor(12,question(12,19))).toBe("steadyPower");
    expect(studyConceptFor(12,question(12,25))).toBe("powerUnits");
  });
  it("uses API-safe allowlisted audio for every chapter and excludes quiz choices, checks and custom input",()=>{
    for(const key of concepts){
      const id=guideAudioId(key), text=guidePassage(id,0), n=studyNotes[key];
      expect(id).toMatch(/^[a-z0-9-]{1,64}$/);
      expect(text).toContain(n.idea);expect(text).toContain("The rule: ");expect(text).not.toContain("Eₖ");
      expect(text).not.toContain(n.check[0]);expect(text).not.toContain(n.check[3]);expect(text).not.toContain(n.model[2]);
      expect(getNarrationText(id,"notes",0)).toBe(speakNotation(text));
      for(const chunk of narrationChunks(speakNotation(text)))expect(Buffer.byteLength(chunk)).toBeLessThanOrEqual(200);
      expect(getNarrationText(id,"notes",1)).toBe("");
      expect(getNarrationText(id,"worksheet",0)).toBe("");
    }
    for(const invalid of ["guide-unknown","guide-__proto__","guide-energyGraph","guide-","guide-kids-own-text","guide-toString"])
      expect(guidePassage(invalid,0)).toBe("");
  });
  it("independently checks the numerical examples, right units and intended direction",()=>{
    expect(studyNotes.moment.check[2]).toBe((6*.3).toFixed(1)+" N m");
    expect(studyNotes.balance.check[2]).toBe((5*.40/10).toFixed(2)+" m");
    expect(studyNotes.efficiency.check[2]).toBe((200-50)/200*100+"%");
    expect(studyNotes.kinetic.check[2]).toBe(Math.sqrt(2*50/4)+" m/s");
    expect(studyNotes.conversion.check[2]).toBe((80-30)+" J");
    expect(studyNotes.height.check[2]).toBe((40*1.5)+" J");
    expect(studyNotes.friction.check[2]).toBe("−"+(2*3)+" J");
    expect(studyNotes.netWork.check[2]).toBe((7-3)*4+" J");
    expect(studyNotes.power.check[2]).toBe((9*1000)/(3*60)+" W");
    expect(studyNotes.density.check[2]).toBe((8*1.5)+" g");
  });
});
let host:HTMLDivElement, root:Root;
beforeEach(()=>{vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);host=document.createElement("div");document.body.append(host);root=createRoot(host);});
afterEach(()=>{act(()=>root.unmount());host.remove();vi.unstubAllGlobals();});
describe("read, reveal, transfer",()=>{
  function mount(sh:number,idx:number){act(()=>root.render(<GuidedFlow sheet={sh} card={question(sh,idx)} visual={<figure>Example visual</figure>}/>));}
  const buttons=()=>Array.from(host.querySelectorAll("button")).filter(v=>!v.closest("[hidden]"));
  function click(s:string){const b=buttons().find(e=>e.textContent?.includes(s));expect(b).toBeTruthy();act(()=>b!.click());}
  it("reads as notes immediately; image is between explanation and rule; independent challenge only opens on request",()=>{
    mount(8,8);expect(host.querySelector("h2")!.textContent).toBe(studyNotes.density.title);
    const visual=host.querySelector("figure")!,rule=Array.from(host.querySelectorAll("p")).find(p=>p.textContent===studyNotes.density.rule)!;
    expect(host.querySelector("header")!.compareDocumentPosition(visual) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(visual.compareDocumentPosition(rule) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const region=()=>host.querySelector('[aria-label="Try the method"]')!;
    expect(host.querySelector('details[open]')).toBeNull();
    expect(region().querySelector('[role="group"]')!.closest('[hidden]')).toBeTruthy();
    click("Try it without the example");expect(region().querySelector('[role="group"]')!.closest('[hidden]')).toBeTruthy();
    expect(region().querySelector('[aria-live="polite"]')?.textContent).toBe("");
    click("Give me one hint");expect(Array.from(host.querySelectorAll("p")).find(p=>p.textContent===studyNotes.density.check[1])?.hidden).toBe(false);
    click("Show choices");expect(region().querySelector('[role="group"]')!.closest('[hidden]')).toBeNull();
    click("5.33 g");expect(region().querySelector('[aria-live="polite"]')!.textContent).toContain(studyNotes.density.check[5]);
    expect(region().querySelector('[aria-live="polite"]')!.textContent).not.toContain(studyNotes.density.check[3]);
    const answer=buttons().find(b=>b.textContent?.trim().endsWith("12 g"));expect(answer).toBeTruthy();act(()=>answer!.click());
    expect(region().querySelector('[aria-live="polite"]')!.textContent).toContain(studyNotes.density.check[3]);
    expect(region().querySelector('[aria-pressed="true"]')?.textContent).toContain("12 g");
    mount(4,22);expect(host.querySelector('article')?.dataset.studyConcept).toBe("moment");
    expect(region().querySelector('[role="group"]')!.closest('[hidden]')).toBeTruthy();
    expect(region().querySelector('[aria-live="polite"]')!.textContent).toBe("");
    expect(host.querySelector('[data-audio-source]')?.getAttribute("data-audio-source")).toBe("guide-moment");
  });
  it("keeps all five deliberate cardboard actions, actual visible scene, cues and reasons in sync",()=>{
    vi.stubGlobal("matchMedia",()=>({matches:true,addEventListener:()=>{},removeEventListener:()=>{}}));
    mount(4,0);
    const r=()=>host.querySelector('[aria-label="Pin and cardboard demonstration"]')!;
    expect(host.textContent).not.toContain("Example visual");
    expect(r().querySelectorAll("figure")).toHaveLength(1);
    expect(r().querySelectorAll("figure button")).toHaveLength(0);
    expect(r().querySelectorAll("button")[0].disabled).toBe(true);
    for(const [i,beat] of gravityBeats.entries()){
      expect(r().getAttribute("data-guide-stage")).toBe(String(i));
      expect(r().querySelector("[data-gravity-phase]")?.getAttribute("data-gravity-phase")).toBe(String(i));
      expect(r().querySelector("h3")?.textContent).toBe(beat.title);
      expect(r().textContent).toContain(beat.body);expect(r().textContent).toContain(beat.why);
      expect(r().textContent).toContain(beat.cue);
      if(i<4)expect(r().textContent).not.toContain("The crossing is G");
      click(beat.next);
    }
    expect(r().getAttribute("data-guide-stage")).toBe("0");
    click("Release the card");click("← Back");
    expect(r().getAttribute("data-guide-stage")).toBe("0");
    click("You finish the last step");click("Show choices");click("Where the two marks meet");
    const completion=host.querySelector('[aria-label="Complete the last step"]')!;
    expect(completion.querySelector('[aria-live="polite"]')?.textContent).toContain(guidedCompletions.gravity?.check[3]);
    expect(host.querySelector('[aria-label="Try the method"] [aria-live="polite"]')?.textContent).toBe("");
  });
  it("progresses through a worked example and a separate partial example before independent transfer",()=>{
    mount(12,0);
    const worked=()=>host.querySelector('[aria-label="Worked example"]')!;
    for(const [i,text] of studyNotes.power.model.entries()){
      expect(worked().textContent).toContain(text);
      if(i<2)expect(worked().textContent).not.toContain(studyNotes.power.model[2]);
      if(i===0)click("Set up the method");
      if(i===1)click("Finish and check");
    }
    click("You finish the last step");
    const completion=host.querySelector('[aria-label="Complete the last step"]')!;
    expect(completion.textContent).toContain(guidedCompletions.power?.setup);
    expect(completion.querySelector('[aria-live="polite"]')?.textContent).toBe("");
    click("Show choices");click("9000 W");
    expect(completion.querySelector('[aria-live="polite"]')?.textContent).toContain(guidedCompletions.power?.check[5]);
    click("150 W");
    expect(completion.querySelector('[aria-live="polite"]')?.textContent).toContain(guidedCompletions.power?.check[3]);
    const single=host.querySelector('[aria-label="Try the method"]')!;
    expect(single.textContent).toContain(studyNotes.power.check[0]);
    expect(single.querySelector('[aria-live="polite"]')?.textContent).toBe("");
    expect(Object.keys(guidedCompletions)).toHaveLength(11);
  });
  it("changes actual SVG primitives in every controlled scene, and keeps picture, action and cue in sync",()=>{
    const cases=[
      {key:"moment", sh:4, q:22},
      {key:"efficiency", sh:7, q:0},
      {key:"conversion", sh:9, q:0},
      {key:"generation", sh:6, q:2},
      {key:"kinetic", sh:8, q:18},
    ] as const;
    for(const {key,sh,q} of cases){
      expect(hasInlineWalkthrough(key)).toBe(true);
      mount(sh,q);
      expect(host.querySelector("article")?.dataset.studyConcept).toBe(key);
      const {label,beats}=inlineVisuals[key], panel=host.querySelector(`[aria-label="${label}"]`)!;
      const graphic=()=>Array.from(panel.querySelectorAll("svg path, svg rect, svg circle, svg text")).map(v=>v.outerHTML).join("");
      expect(panel.querySelectorAll("figure")).toHaveLength(1);
      expect(panel.querySelectorAll("figure button")).toHaveLength(0);
      expect(host.textContent).not.toContain("Example visual");
      const drawings=new Set<string>();
      beats.forEach((beat,i)=>{
        expect(panel.getAttribute("data-guide-stage")).toBe(String(i));
        expect(panel.querySelector("figure")?.getAttribute("data-model-step")).toBe(String(i));
        expect(panel.querySelector("h3")?.textContent).toBe(beat.title);
        expect(panel.textContent).toContain(beat.cue);expect(panel.textContent).toContain(beat.why);
        expect(panel.textContent).toContain(beat.body);expect(graphic()).not.toBe("");
        drawings.add(graphic());
        click(beat.next);
      });
      expect(drawings.size).toBe(beats.length);
      expect(panel.getAttribute("data-guide-stage")).toBe("0");
      expect(host.querySelector('[aria-label="Worked example"]')).toBeNull();
    }
  });
});
