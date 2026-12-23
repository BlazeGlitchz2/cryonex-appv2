import { beforeEach, afterEach, describe, expect, it } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { GravityPinVisual, MethodDiagram } from "./method-diagram";

let host: HTMLDivElement, root:Root;
beforeEach(()=>{
  (globalThis as typeof globalThis & {IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
  host=document.createElement("div");document.body.appendChild(host);root=createRoot(host);
});
afterEach(()=>{act(()=>root.unmount());host.remove();});
function show(sheet:number,skill=""){act(()=>root.render(<MethodDiagram sheet={sheet} skill={skill}/>));}
function click(text:string){
  const button=[...host.querySelectorAll("button")].find(b=>b.textContent===text);
  expect(button,`Choice: ${text}`).toBeTruthy();
  act(()=>button!.click());expect(button?.getAttribute("aria-pressed")).toBe("true");
}
const value=()=>host.querySelector("figcaption strong")?.textContent;
describe("Original interactive physics models",()=>{
  it("shows zero moment at the pivot and reverses direction across it",()=>{
    show(5);expect(value()).toContain("1 N·m · clockwise");
    click("At pivot");expect(value()).toContain("0 N·m");
    click("0.4 m left");expect(value()).toContain("2 N·m · anticlockwise");
    click("0.4 m right");expect(value()).toContain("2 N·m · clockwise");
  });
  it("changes the tipping prediction when the weight line passes the supporting corner",()=>{
    show(4,"Which metal block is hardest to tip?");expect(host.querySelector("figure")?.dataset.physicsLab).toBe("stability");
    click("20° tilt");expect(value()).toBe("Weight turns it back");
    click("40° tilt");expect(value()).toBe("Weight tips it farther");
  });
  it("keeps the controlled cardboard example subordinate to its parent steps and preserves marks",()=>{
    act(()=>root.render(<GravityPinVisual step={0}/>));expect(host.querySelectorAll("button")).toHaveLength(0);
    expect(host.querySelectorAll("[data-plumb-mark]")).toHaveLength(0);
    act(()=>root.render(<GravityPinVisual step={2}/>));expect(host.querySelectorAll("[data-plumb-mark]")).toHaveLength(1);
    act(()=>root.render(<GravityPinVisual step={4}/>));expect(host.querySelectorAll("[data-plumb-mark]")).toHaveLength(2);
    expect(host.querySelector("svg desc")?.textContent).toMatch(/centre of gravity/);
  });
  it("lets learners actually change the point and direction of a push on the opening's door",()=>{
    act(()=>root.render(<MethodDiagram sheet={5} concept="moment"/>));click("At handle");expect(value()).toContain("= 4 N·m");
    click("Towards hinge");expect(value()).toContain("= 0 N·m");
  });
  it("shows only input, then exact 60/40 and 30/70 Sankey splits in guided mode",()=>{
    const step=(n:number)=>act(()=>root.render(<MethodDiagram sheet={7} concept="efficiency" step={n}/>));
    step(0);expect(host.querySelector("svg")?.textContent).toContain("100 J input");expect(host.querySelector("svg")?.textContent).not.toMatch(/dissipated/);
    step(1);expect(host.querySelector("svg")?.textContent).toMatch(/60 J useful.*40 J dissipated/);
    step(2);expect(host.querySelector("svg")?.textContent).toMatch(/30 J useful.*70 J dissipated/);
    expect(host.querySelectorAll("button")).toHaveLength(0);
  });
  it("compares moving 2 kg, then 4 kg, then faster 2 kg in the fixed stages",()=>{
    for(const [idx,k] of [4,8,16].entries()){
      act(()=>root.render(<MethodDiagram sheet={8} concept="kinetic" step={idx}/>));
      expect(host.querySelector("svg desc")?.textContent).toContain("= "+k+" J");
    }
  });
  it("uses the same height/energy scales and speed through the slope stages",()=>{
    for(const [idx,readout] of ["100 J gravitational + 0 J kinetic","50 J gravitational + 50 J kinetic","0 J gravitational + 100 J kinetic"].entries()){
      act(()=>root.render(<MethodDiagram sheet={9} concept="conversion" step={idx}/>));
      expect(host.querySelector("svg desc")?.textContent).toContain(readout);
      expect(host.querySelector("svg")?.textContent).toContain("Total: 100 J");
    }
  });
  it("matches a centre-of-gravity card to its plumb-line construction rather than a generic lever",()=>{
    show(4,"Where does a body's weight act?");click("5. Find the crossing");expect(value()).toContain("Intersection of the two lines");
  });
  it("shows zero net work without claiming the motor does zero work",()=>{
    act(()=>root.render(<MethodDiagram sheet={11} concept="netWork"/>));click("10 N");
    expect(value()).toContain("= 0 J");expect(host.textContent).toContain("motor does 20 J");
  });
  it("routes resource exceptions in the power worksheet to a source model",()=>{
    show(12,"Count renewable resources");click("Uranium");expect(value()).toContain("finite nuclear fuel");
  });
  it("uses triangle area for distance, not graph slope",()=>{
    act(()=>root.render(<MethodDiagram sheet={9} concept="energyGraph"/>));click("3 seconds");
    expect(value()).toBe("Distance = ½ × 3 s × 6 m/s = 9 m");
  });
  it("quadruples braking distance when the same mass doubles speed at fixed force",()=>{
    act(()=>root.render(<MethodDiagram sheet={10} concept="braking"/>));expect(value()).toContain("2 m braking distance");
    click("4 m/s");expect(value()).toContain("8 m braking distance");
  });
  it("shows incoming and reflected energy for a shiny collector",()=>{
    act(()=>root.render(<MethodDiagram sheet={6} concept="radiation"/>));click("Shiny silver");expect(value()).toContain("better reflector");
  });
  it("renders force/weight and balance cases independently",()=>{
    show(5,"Find the climber's weight from her mass.");click("Moon ≈ 1.6 N/kg");expect(value()).toContain("3.2 N");
    show(4,"Balance three loads on a ruler.");click("4 N");expect(value()).toBe("Left: 2 N·m · Right: 2 N·m");
  });
  it("keeps density constant as mass and volume increase together",()=>{
    act(()=>root.render(<MethodDiagram sheet={8} concept="density"/>));click("3 cm³");expect(value()).toBe("m = 3 g/cm³ × 3 cm³ = 9 g");
  });
  it("preserves particle count on thermal expansion",()=>{
    act(()=>root.render(<MethodDiagram sheet={6} concept="expansion"/>));const n=host.querySelectorAll("svg circle").length;
    click("Warmed");expect(n).toBe(27);expect(host.querySelectorAll("svg circle")).toHaveLength(n);expect(value()).toContain("lower density");
  });
  it("reverses kinetic friction when the sliding direction reverses",()=>{
    act(()=>root.render(<MethodDiagram sheet={8} concept="friction"/>));click("Sliding left");expect(value()).toBe("Slides left · friction right");
  });
  it("distinguishes steady pulling power from net power",()=>{
    act(()=>root.render(<MethodDiagram sheet={13} concept="steadyPower"/>));click("4 m/s");
    expect(value()).toBe("P = 20 N × 4 m/s = 80 W");
  });
  it("conserves the input across labelled Sankey branches",()=>{
    show(7);for(const q of [30,80,60]){click(`${q} J`);expect(value()).toContain(`${q}% efficient`);expect(host.querySelector("svg")?.textContent).toContain(`${100-q} J dissipated`);}
  });
  it("distinguishes solar cells from a rotating generator and a boiler",()=>{
    show(6,"Which station here needs steam?");click("Sunlight");expect(value()).toBe("Sunlight → electricity");
    click("Fuel & steam");expect(host.querySelector("svg")?.textContent).toContain("Steam turbine");
  });
  it("preserves the particle count and fixes the volume during heating",()=>{
    show(8,"Heat a fixed volume of trapped gas.");expect(host.querySelectorAll("svg circle")).toHaveLength(16);
    click("Heat at fixed volume");expect(host.querySelectorAll("svg circle")).toHaveLength(16);
    expect(value()).toContain("higher average speed");
  });
  it("conserves mechanical energy and uses a square-root speed",()=>{
    show(9);expect(value()).toBe("100 J gravitational + 0 J kinetic = 100 J");
    click("Halfway");expect(value()).toBe("50 J gravitational + 50 J kinetic = 100 J");expect(host.textContent).toContain("7.1 m/s");
    click("Before impact");expect(host.textContent).toContain("10 m/s");
  });
  it("handles opposing forces, perpendicular forces and zero displacement",()=>{
    show(10);click("4 m");expect(value()).toContain("40 J");click("Opposite");expect(value()).toContain("-40 J");
    click("At 90°");expect(value()).toContain("= 0 J");click("Stationary");click("Along motion");expect(value()).toContain("= 0 J");
  });
  it("distinguishes work from power and converts minutes into seconds",()=>{
    show(12);expect(value()).toContain("300 W");click("5 seconds");expect(value()).toContain("120 W");
    click("1 minute");expect(value()).toBe("P = 600 J ÷ 60 s = 10 W");
  });
  it("keeps the period constant when timing more complete cycles",()=>{
    show(8,"Average repeated timings for ten oscillations.");click("20 cycles");expect(value()).toBe("T = 32 s ÷ 20 = 1.6 s per cycle");
  });
  it("exposes a named SVG and keyboard-operable native controls on all sheets",()=>{
    for(let n=4;n<=13;n++){
      show(n);const svg=host.querySelector("svg")!;
      const ids=svg.getAttribute("aria-labelledby")!.split(" ");
      expect(ids.every(id=>document.getElementById(id)?.textContent)).toBe(true);
      expect(host.querySelectorAll("button[type=button]").length).toBeGreaterThan(1);
      expect(host.querySelector("figcaption")?.getAttribute("aria-live")).toBe("polite");
    }
  });
});
