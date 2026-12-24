import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { describe, beforeEach, afterEach, it, expect, vi } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { PhysicsBookWorkbench } from "./PhysicsBookWorkbench";
let host:HTMLDivElement, root:Root;
beforeEach(()=>{
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
  host=document.createElement("div");document.body.append(host);root=createRoot(host);
  act(()=>root.render(<PhysicsBookWorkbench/>));
});
afterEach(()=>{act(()=>root.unmount());host.remove();vi.unstubAllGlobals()});
function click(name:string){
  const b=[...host.querySelectorAll("button")].find(b=>b.getAttribute("aria-label")===name||b.textContent?.includes(name));
  expect(b).toBeDefined();act(()=>b!.click());
}
describe("Inline physics study workshop",()=>{
  it("displays the playable video, original presentation page and actual interactive model without opening links",()=>{
    expect(host.querySelector("video")?.controls).toBe(true);
    expect(host.querySelector("video track")).not.toBeNull();
    expect(host.querySelector("figure img")?.getAttribute("src")).toContain("slide-11.jpg");
    expect(host.querySelector('svg[role="img"] title')?.textContent).toContain("Springs");
    expect(host.querySelector(".workbench details")).toBeNull();
    click("Next slide");expect(host.querySelector("figure img")?.getAttribute("src")).toContain("slide-12.jpg");
    click("Previous slide");expect(host.querySelector("figure img")?.getAttribute("src")).toContain("slide-11.jpg");
    const select=host.querySelector("select")!;
    act(()=>{select.value="2";select.dispatchEvent(new Event("change",{bubbles:true}));});
    expect(host.querySelector("figure img")?.getAttribute("src")).toContain("slide-02.jpg");
    for(let i=1;i<=13;i++)expect(existsSync(join(process.cwd(),"public/study-media/physics/slides","slide-"+String(i).padStart(2,"0")+".jpg"))).toBe(true);
  });
  it("changes real experimental state without changing the book URL",()=>{
    const url=location.href;
    click("4 N");expect([...host.querySelectorAll("dd")].map(v=>v.textContent)).toEqual(["18 cm","8 cm"]);
    click("Free-body forces");click("Left stronger");expect([...host.querySelectorAll("dd")].map(v=>v.textContent)).toEqual(["−8 N","−4 m/s²"]);
    click("Velocity & time");click("Full 8 seconds");expect([...host.querySelectorAll("dd")].map(v=>v.textContent)).toEqual(["+12 m","20 m"]);
    expect(location.href).toBe(url);
  });
});
