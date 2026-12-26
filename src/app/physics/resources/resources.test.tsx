import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { describe, beforeEach, afterEach, it, expect, vi } from "vitest";
import { SpringRecall } from "./spring-recall";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

let host:HTMLDivElement,root:Root;
beforeEach(()=>{
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
  host=document.createElement("div"); document.body.append(host); root=createRoot(host);
});
afterEach(()=>{act(()=>root.unmount());host.remove();vi.unstubAllGlobals()});
const click = (name:string) => {
  const button=[...host.querySelectorAll("button")].find(b=>b.textContent===name);
  expect(button).toBeDefined(); act(()=>button!.click());
};
describe("Physics study resources",()=>{
  it("has the exact uploaded media and captions, not stub assets",()=>{
    const dir=join(process.cwd(),"public/study-media/physics");
    for(const [name,size] of [["hookes-law-paper-6.mp4",27389325],["physics-mastery-blueprint.pdf",15753013]] as const) {
      expect(existsSync(join(dir,name))).toBe(true);
      expect(statSync(join(dir,name)).size).toBe(size);
    }
    expect(existsSync(join(dir,"ch6-energy-stores-and-transfers.mp4"))).toBe(true);
    expect(statSync(join(dir,"ch6-energy-stores-and-transfers.mp4")).size).toBeGreaterThan(30_000_000);
    expect(existsSync(join(dir,"ch6-energy-video-poster.jpg"))).toBe(true);
    expect(existsSync(join(dir,"ch7-energy-resources.mp4"))).toBe(true);
    expect(statSync(join(dir,"ch7-energy-resources.mp4")).size).toBeGreaterThan(50_000_000);
    expect(existsSync(join(dir,"ch7-energy-resources-poster.jpg"))).toBe(true);
    const captions=readFileSync(join(dir,"hookes-law-paper-6.en.vtt"),"utf8");
    expect(captions.startsWith("WEBVTT")).toBe(true);
    expect(captions).toContain("55 millimeters");
    expect(captions).toContain("line of best fit");
  });
  it("reveals explanation after a choice, scores all items, and resets",()=>{
    act(()=>root.render(<SpringRecall/>));
    expect(host.textContent).not.toContain("x = F/k");
    click("64 mm");expect(host.textContent).toContain("Not quite.");
    click("16 mm");expect(host.textContent).toContain("Correct.");
    click("The reciprocal of the spring constant, 1/k");
    click("A straight line of best fit");
    expect(host.textContent).toContain("3/3 correct.");
    click("Reset");expect(host.textContent).not.toContain("3/3 correct.");
    expect(host.querySelectorAll('button[aria-pressed="true"]')).toHaveLength(0);
  });
});
