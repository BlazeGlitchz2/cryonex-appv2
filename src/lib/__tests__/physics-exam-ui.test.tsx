import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ExamCheckpoint } from "@/app/physics/worksheets/exam-checkpoint";

let host:HTMLDivElement, root:Root;
const text=()=>host.textContent??"";
const click=(label:string)=>{const el=[...host.querySelectorAll("button")].find(b=>b.textContent?.includes(label));expect(el).toBeDefined();act(()=>el!.click());};
function answer(n:string,unit:string){
  const field=host.querySelector("input")!,select=host.querySelector("select")!;
  act(()=>{
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")!.set!.call(field,n);
    field.dispatchEvent(new Event("input",{bubbles:true}));
    select.value=unit;select.dispatchEvent(new Event("change",{bubbles:true}));
  }); click("Check my answer");
}
const mount=(cb?:(n:number)=>void)=>act(()=>root.render(<ExamCheckpoint onOpenWorksheet={cb}/>));
beforeEach(()=>{
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
  vi.stubGlobal("requestAnimationFrame",(cb:FrameRequestCallback)=>{cb(0);return 1;});
  localStorage.clear();host=document.createElement("div");document.body.append(host);root=createRoot(host);
});
afterEach(()=>{act(()=>root.unmount());host.remove();localStorage.clear();vi.useRealTimers();vi.unstubAllGlobals();});
describe("Exam check interaction",()=>{
  it("does not reveal worked answers before attempting; validates the answer and unit; resumes feedback on remount",()=>{
    mount();expect(text()).toContain("The workshop hatch");expect(text()).not.toContain("5.4 N m");
    click("Check my answer");expect(host.querySelector('[role="alert"]')?.textContent).toContain("Enter a number");
    answer("5.4","");expect(text()).toContain("Select a unit to complete");
    answer("540","N cm");expect(text()).toContain("Correct · Turning effects");expect(text()).toContain("5.4 N m");
    act(()=>root.unmount());root=createRoot(host);mount();expect(text()).toContain("Correct · Turning effects");
    click("Next question");expect(text()).toContain("The stage lift");expect(text()).not.toContain("60 W");
  });
  it("adds only the missed method, reports recovery separately, and links the corresponding worksheet",()=>{
    const nav=vi.fn();mount(nav);answer("60","N m");expect(text()).toContain("divided by the distance");click("Next question");
    answer(".06","kW");click("Next question");answer("75","%");click("Next question");answer("56","J");click("Next question");answer("32","J");click("Start targeted practice");
    expect(text()).toContain("Retry 1 of 1");expect(text()).toContain("The pedal crank");
    answer("800","N cm");click("See my review");expect(text()).toContain("4 of 5 methods recalled");expect(text()).toContain("Correct on follow-up");
    click("Worksheet 5");expect(nav).toHaveBeenCalledWith(5);click("Start a fresh check");expect(text()).toContain("The workshop hatch");expect(text()).not.toContain("540 N cm");
  });
  it("keeps new follow-ups separate from the mixed attempt and enables spaced review on another date",()=>{
    vi.useFakeTimers({toFake:["Date"]});
    vi.setSystemTime(new Date(2026,11,19,17,0));
    mount();
    answer("60","N m");
    expect(text()).toContain("saved for a different day");
    expect(text()).not.toContain("Try a spaced review");
    click("Next question");
    expect(text()).toContain("The stage lift");

    vi.setSystemTime(new Date(2026,11,20,17,0));
    act(()=>window.dispatchEvent(new Event("focus")));
    click("Try a spaced review");
    expect(text()).toContain("The gate latch");
    expect(text()).not.toContain("14 N m");
    answer("1400","N cm");
    expect(text()).toContain("Correct · Turning effects");
    act(()=>root.unmount());root=createRoot(host);mount();
    expect(text()).toContain("The gate latch");
    expect(text()).toContain("Correct · Turning effects");
    click("Back to exam check");
    expect(text()).toContain("The stage lift");
    expect(text()).toContain("Turning effects: correct later");
    expect(text()).not.toContain("Try a spaced review");
  });

});
