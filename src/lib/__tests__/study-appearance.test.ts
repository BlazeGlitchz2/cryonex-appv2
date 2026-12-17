import { describe, expect, it } from "vitest";
import { defaultStudyAppearance, parseStudyAppearance } from "@/lib/appearance";

describe("personalized reader", () => {
  it("preserves pre-existing theme and type without changing lesson defaults", () => {
    expect(parseStudyAppearance('{"theme":"dark","large":true}'))
      .toEqual({ ...defaultStudyAppearance, theme:"dark", large:true });
  });

  it("restores display choices without retaining unrelated data", () => {
    const settings = { theme:"light", large:true, layout:"full", style:"grid", focus:true, reduceMotion:true };
    expect(parseStudyAppearance(JSON.stringify({ ...settings, draft:"private" }))).toEqual(settings);
    expect(parseStudyAppearance('{"style":"folio"}').style).toBe("folio");
  });

  it("rejects corrupt settings, arbitrary styles and string flags", () => {
    for (const raw of [null, "{}", "null", "{", "[]", '{"style":"other","layout":"bad","focus":"false","reduceMotion":1}']) {
      expect(parseStudyAppearance(raw)).toEqual(defaultStudyAppearance);
    }
  });
});
