import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import BiologyVisualReview from "../BiologyVisualReview";

const journeys = [
  ["bio-ch4-molecules", "Find the letters", "Count both sides", 0],
  ["bio-ch5-enzymes", "Spot the two shapes", "Compare after heating", 1],
  ["bio-ch6-plant", "Catch light", "Make sugar", 0],
  ["bio-ch7-human", "Locate the boundary", "Explain the shape", 1],
] as const;
describe("four guided Biology diagrams", () => {
  let root:Root, host:HTMLDivElement;
  beforeEach(()=>{vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);vi.stubGlobal("React",React);host=document.createElement("div");document.body.append(host);root=createRoot(host);});
  afterEach(()=>{act(()=>root.unmount());host.remove();vi.unstubAllGlobals();});
  function render(id:string){act(()=>root.render(<BiologyVisualReview objectiveId={id}/>));}
  function click(label:string){const b=Array.from(host.querySelectorAll("button")).find(e=>e.textContent===label);expect(b).toBeTruthy();act(()=>b!.click());}
  function scene(){const svg=host.querySelector("svg")!;expect(svg.getAttribute("role")).toBe("img");expect(svg.getAttribute("aria-label")!.length).toBeGreaterThan(40);return svg.innerHTML;}
  it.each(journeys)("%s has four different visual states with actionable retry feedback", (id,start,finish,correct)=>{
    render(id);const scenes=[scene()];
    expect(host.querySelector("h4")!.textContent).toContain(start);
    expect(host.querySelector("button")!.disabled).toBe(true);
    for(let n=1;n<4;n++){click("Next step →");scenes.push(scene());}
    expect(new Set(scenes).size).toBe(4);expect(host.querySelector("h4")!.textContent).toContain(finish);
    const choices=host.querySelectorAll<HTMLButtonElement>("fieldset button");
    act(()=>choices[1-correct].click());expect(host.querySelector("[role=status]")!.textContent).toMatch(/^Not quite\./);
    act(()=>choices[correct].click());expect(host.querySelector("[role=status]")!.textContent).toMatch(/^Yes\./);
    click("← Back");expect(scene()).toBe(scenes[2]);click("Next step →");click("Start again");expect(scene()).toBe(scenes[0]);
  });
  it("does not carry a revealed answer or diagram position across objectives",()=>{
    render("bio-ch7-human");click("Next step →");click("Reveal answer");const a=host.querySelector('[aria-expanded="true"]')!;expect(document.getElementById(a.getAttribute("aria-controls")!)!.hidden).toBe(false);
    render("bio-ch6-plant");expect(host.querySelector("h4")?.textContent).toContain("Step 1");expect(host.querySelector('[aria-expanded="true"]')).toBeNull();
  });
  it("shows the first diagram while waiting for hydration without offering a dead Next button",()=>{
    const first=document.createElement("div");
    first.innerHTML=renderToString(<BiologyVisualReview objectiveId="bio-ch5-enzymes"/>);
    expect(first.querySelector("h4")?.textContent).toContain("Spot the two shapes");
    expect(Array.from(first.querySelectorAll("button")).find(b=>b.textContent==="Loading diagram…")?.disabled).toBe(true);
    render("bio-ch5-enzymes");expect(Array.from(host.querySelectorAll("button")).find(b=>b.textContent==="Next step →")?.disabled).toBe(false);
  });
  it("does not introduce the walkthrough on another course",()=>{render("combined-plant");expect(host.innerHTML).toBe("");});
});
