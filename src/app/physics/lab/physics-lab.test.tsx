import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { beforeEach, afterEach, describe, expect, it } from "vitest";
import { PhysicsBench } from "./physics-bench";
import { Forces } from "./forces";
import { Springs } from "./springs";
import { Motion } from "./motion";
import { PHASES, interval, spring } from "./models";

let host:HTMLDivElement,root:Root;
beforeEach(()=>{(globalThis as typeof globalThis & {IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
 history.replaceState(null,"","#forces");host=document.createElement("div");document.body.appendChild(host);root=createRoot(host);});
afterEach(()=>{act(()=>root.unmount());host.remove();});
function click(label:string){const b=[...host.querySelectorAll("button")].find(b=>b.textContent===label);expect(b).toBeDefined();act(()=>b!.click());}
const stats=()=>Array.from(host.querySelectorAll("dd"),v=>v.textContent);
describe("Physics practical companion",()=>{
  it("can enter or return to each apparatus through a direct fragment",()=>{
    act(()=>root.render(<PhysicsBench/>));for(const [id,heading] of [["springs","Measure the stretch"],["motion","Read the journey"],["forces","pulling on the trolley"]]){
      act(()=>{history.replaceState(null,"","#"+id);window.dispatchEvent(new HashChangeEvent("hashchange"));});
      expect(host.querySelector("h2")?.textContent).toContain(heading);expect(host.querySelector("nav [aria-current]")?.getAttribute("href")).toBe("#"+id);
    }
  });
  it("draws only the trolley's four real forces, preserves mass and respects the sign convention",()=>{
    act(()=>root.render(<Forces/>));expect(stats()).toEqual(["+8 N","+4 m/s²"]);
    click("Matched pulls");expect(stats()).toEqual(["0 N","0 m/s²"]);click("Left stronger");expect(stats()).toEqual(["−8 N","−4 m/s²"]);
    click("Moon ≈ 1.6");expect(host.querySelector("svg desc")?.textContent).toContain("Moon pulls down with 3.2 N");expect(stats()).toEqual(["−8 N","−4 m/s²"]);
    click("Test rig");expect(host.querySelector("svg title")?.textContent).toBe("Trolley on the track");
    click("It becomes 3.2 N");expect(host.querySelector("[role=status]")?.textContent).toMatch(/weight on the Moon/);
    click("It stays at 2 kg");expect(host.querySelector("[role=status]")?.textContent).toMatch(/Exactly/);
  });
  it("ties both spring diagrams to the same experiment and uses extension in metres",()=>{
    act(()=>root.render(<Springs/>));expect(stats()).toEqual(["14 cm","4 cm"]);click("100 N/m");expect(stats()).toEqual(["12 cm","2 cm"]);
    expect(host.querySelectorAll("svg desc")[1].textContent).toContain("0.02 metres, 2 newtons");
    click("0 N");expect(stats()).toEqual(["10 cm","0 cm"]);click("4 N");click("50 N/m");expect(stats()).toEqual(["18 cm","8 cm"]);
    for(const k of [50,100])for(let n=0;n<=4;n++)expect(spring(n,k).extensionM*k).toBeCloseTo(n);
  });
  it("distinguishes a stop from a reversal, acceleration from velocity, and displacement from distance",()=>{
    act(()=>root.render(<Motion/>));click("2–4 s · Cruise");expect(stats()).toEqual(["+8 m","8 m"]);expect(host.textContent).toContain("= 0 m/s²");
    click("4–6 s · Brake");expect(stats()).toEqual(["+4 m","4 m"]);click("6–8 s · Reverse");expect(stats()).toEqual(["−4 m","4 m"]);
    expect(host.textContent).toContain("speed increases");click("Full 8 seconds");expect(stats()).toEqual(["+12 m","20 m"]);
    expect(PHASES.map(interval).map(r=>r.acceleration)).toEqual([2,0,-2,-2]);
  });
});
