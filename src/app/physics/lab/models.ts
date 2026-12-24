/** Small idealised experiments; all dynamics use SI units internally. */
export const MASS_KG = 2;
export const PULLS = [
  { name: "Matched pulls", left: 8, right: 8 },
  { name: "Right stronger", left: 4, right: 12 },
  { name: "Left stronger", left: 12, right: 4 },
] as const;
export function trolley(left: number, right: number, g: number) {
  const net = right - left;
  return { net, acceleration: net / MASS_KG, weight: MASS_KG * g, normal: MASS_KG * g };
}
export const REST_CM = 10;
export function spring(loadN: number, k: number) {
  const extensionM = loadN / k;
  return { extensionM, extensionCm: extensionM * 100, lengthCm: REST_CM + extensionM * 100 };
}
export const PHASES = [
  { name: "Set off", t0: 0, t1: 2, v0: 0, v1: 4 },
  { name: "Cruise", t0: 2, t1: 4, v0: 4, v1: 4 },
  { name: "Brake", t0: 4, t1: 6, v0: 4, v1: 0 },
  { name: "Reverse", t0: 6, t1: 8, v0: 0, v1: -4 },
] as const;
export function interval(p: (typeof PHASES)[number]) {
  const dt = p.t1 - p.t0;
  return { acceleration: (p.v1 - p.v0) / dt, displacement: dt * (p.v0 + p.v1) / 2,
    // All intervals end or start at zero on a reversal; none crosses zero internally.
    distance: dt * (Math.abs(p.v0) + Math.abs(p.v1)) / 2 };
}
export function fmt(value: number, signed = false) {
  return (value < 0 ? "−" : signed && value > 0 ? "+" : "") + Number(Math.abs(value).toFixed(3));
}
