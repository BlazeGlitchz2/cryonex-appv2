import { describe, expect, it } from "vitest";
import { DEFAULT_AUDIO, narrationChunks, parseAudioPreferences } from "@/lib/study-audio";
import { getNarrationText, speakNotation } from "@/lib/study-narration";
import { SEED_OBJECTIVES } from "@/lib/data/alhussan-seed";
import { GUIDED_LESSONS } from "@/lib/data/g9-british-sem1/guided-lessons";
import { PHYSICS_PATHS } from "@/lib/data/g9-british-sem1/physics-path";
import { FIRST_STEPS } from "@/lib/data/g9-british-sem1/first-steps";
import { FOCUS_LESSONS } from "@/lib/data/g9-british-sem1/focus-lessons";

describe("study narration", () => {
  it("handles invalid storage and keeps only safe audio preferences", () => {
    expect(parseAudioPreferences("not json")).toEqual(DEFAULT_AUDIO);
    expect(parseAudioPreferences(null)).toEqual(DEFAULT_AUDIO);
    expect(parseAudioPreferences('{"voice":"constructor","rate":20,"volume":-1,"sound":"__proto__","autoplay":true}'))
      .toEqual({ ...DEFAULT_AUDIO, volume: 0 });
    const preferred = { voice: "sarah", rate: 0.9, sound: "rain", volume: 27, minutes: 45 };
    expect(parseAudioPreferences(JSON.stringify(preferred))).toEqual(preferred);
  });
  it("stays inside the byte limit without dropping text or breaking decimals", () => {
    const input = "The test is 12.34 metres. " + "درس في العلوم. ".repeat(28);
    const pieces = narrationChunks(input);
    expect(pieces.length).toBeGreaterThan(1);
    expect(pieces.join(" ")).toBe(input.trim());
    expect(pieces[0]).toContain("12.34");
    for (const part of pieces) expect(Buffer.byteLength(part)).toBeLessThanOrEqual(200);
    expect(narrationChunks("🚪".repeat(100))).toEqual(["🚪".repeat(50), "🚪".repeat(50)]);
    expect(narrationChunks("")).toEqual([]);
  });
  it("reads equations, units, temperature and ions in context", () => {
    expect(speakNotation("10 × 0.2 = 2 N m.")).toBe("10 times 0.2 equals 2 newton metres.");
    expect(speakNotation("9.8 m/s²")).toBe("9.8 metres per second squared");
    expect(speakNotation("Mg²⁺ + Cl⁻")).toBe("magnesium two plus plus chloride minus");
    expect(speakNotation("$F = \\frac{12}{0.80} = 15\\text{ N}$.")).toBe("F equals 12 divided by 0.80 equals 15 newtons.");
    expect(speakNotation("180° − 58° = 122°.")).toBe("180 degrees minus 58 degrees equals 122 degrees.");
  });
  it("narrates the curriculum without reading private entries or hidden solutions", () => {
    for (const { id } of SEED_OBJECTIVES) {
      for (const section of ["idea", "prompt", "notes", "check", "example", "traps"] as const) {
        const text = getNarrationText(id, section);
        expect(text, id + " " + section).toBeTruthy();
        expect(text, id + " " + section).not.toContain("[object Object]");
        expect(narrationChunks(text).length).toBeLessThanOrEqual(65);
      }
      expect(getNarrationText(id, "prompt")).not.toContain(FIRST_STEPS[id].compare);
      const guide = GUIDED_LESSONS[id];
      if (guide) {
        expect(getNarrationText(id, "guide")).toBeTruthy();
        expect(getNarrationText(id, "guide")).not.toContain(guide.solution);
      }
      const focus = FOCUS_LESSONS[id];
      if (focus) expect(getNarrationText(id, "recall")).not.toContain(focus.cue);
    }
    const id = "phys-ch4-moments";
    expect(getNarrationText(id, "notes", 1)).toContain(PHYSICS_PATHS[id].parts[1].title);
    expect(getNarrationText(id, "notes", 1)).not.toContain(PHYSICS_PATHS[id].parts[1].lines[0]);
    expect(getNarrationText(id, "example", 1)).toContain("Equate clockwise");
    expect(getNarrationText(id, "example", 1)).not.toContain("Compute left-hand");
    expect(getNarrationText(id, "example", 2)).toContain("Compute left-hand");
    expect(getNarrationText("constructor", "notes")).toBe("");
    expect(getNarrationText(id, "example", -1)).toBe("");
  });
});
