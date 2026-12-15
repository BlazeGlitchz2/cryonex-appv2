"use client";

import { useEffect, useState } from "react";

// A school day is a Riyadh calendar date, not a rolling 24-hour countdown.
const formatter = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Riyadh", day: "2-digit", month: "2-digit", year: "numeric",
});
const day = 86_400_000;
export const schoolDate = (date: number | string) => formatter.format(new Date(date));

export function calendarDays(today: string, target: string) {
  return (Date.parse(schoolDate(target)) - Date.parse(today)) / day;
}

export function moveDay(date: string, by: number) {
  return new Date(Date.parse(date) + by * day).toISOString().slice(0,10);
}

export function schoolWeek(selected: string) {
  const start = moveDay(selected, -new Date(selected).getUTCDay());
  return Array.from({ length: 7 }, (_, i) => {
    const iso = moveDay(start, i);
    const date = new Date(iso);
    return {
      iso,
      day: date.toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" }),
      date: date.getUTCDate(),
    };
  });
}

export function useSchoolClock() {
  const [now, setNow] = useState(0);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const timer = window.setInterval(tick, 60_000);
    window.addEventListener("focus", tick);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", tick);
    };
  }, []);
  return now;
}
