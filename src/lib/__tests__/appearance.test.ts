import { describe, it, expect } from "vitest";
import { defaultAppearance, parseAppearance, resolveTheme } from "@/lib/appearance";

describe("reading preferences", () => {
  it("respects the device unless the reader chose a specific appearance", () => {
    expect(resolveTheme(defaultAppearance, true)).toBe("dark");
    expect(resolveTheme(defaultAppearance, false)).toBe("light");
    expect(resolveTheme({theme: "dark", large: true}, false)).toBe("dark");
    expect(resolveTheme({theme: "light", large: true}, true)).toBe("light");
  });

  it("uses only recognized appearance settings and recovers from corrupt storage", () => {
    for (const source of [null, "null", "{", "[]", '{"theme":"pink","large":"false"}']) {
      expect(parseAppearance(source)).toEqual(defaultAppearance);
    }
    expect(parseAppearance('{"theme":"dark","large":true,"irrelevant":1}'))
      .toEqual({theme:"dark", large:true});
  });
});
