import { describe, it, expect } from "vitest";
import { calendarDays, moveDay, schoolDate, schoolWeek } from "@/lib/school-clock";

describe("school calendar", () => {
  it("counts school midnights, not partial UTC days", () => {
    expect(schoolDate("2026-12-11T21:10:00Z")).toBe("2026-12-12");
    expect(calendarDays("2026-12-12", "2026-12-12T10:00:00Z")).toBe(0);
    expect(calendarDays("2026-12-12", "2026-12-14T08:00:00Z")).toBe(2);
    expect(calendarDays("2026-12-12", "2026-12-11T19:00:00Z")).toBe(-1);
  });
  it("matches weekday names to dates, including across year boundaries", () => {
    expect(schoolWeek("2026-12-12")[6]).toEqual({day:"Sat",date:12,iso:"2026-12-12"});
    expect(moveDay("2026-12-31",7)).toBe("2027-01-07");
    expect(schoolWeek("2027-01-01").map(day=>day.iso)).toContain("2026-12-31");
  });
});
