"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { MathText } from "@/components/math/MathText";

const FORMULA_ROWS = [
  {
    topic: "Moments · 1.5.2",
    formula: "$M = F \\times d$",
    notes: "Unit $\\text{N m}$. Perpendicular distance from pivot. Balance: $\\sum M_{\\text{cw}} = \\sum M_{\\text{acw}}$ and $F_{\\text{net}} = 0$.",
  },
  {
    topic: "Hooke's law · 1.5.1",
    formula: "$F = kx \\quad (k = \\frac{F}{x})$",
    notes: "Subtract original length first: $x = L - L_0$. Straight line from origin up to the limit of proportionality. Unit $\\text{N/m}$.",
  },
  {
    topic: "Kinetic energy · 1.7.1",
    formula: "$E_k = \\frac{1}{2}mv^2$",
    notes: "Square $v$ only. Rearranged impact speed: $v = \\sqrt{\\frac{2E_k}{m}}$ ($m$ in $\\text{kg}$, $v$ in $\\text{m/s}$, $E_k$ in $\\text{J}$).",
  },
  {
    topic: "Gravitational PE · 1.7.1",
    formula: "$\\Delta E_p = mg\\Delta h$",
    notes: "Use the value of $g$ given in the question. Here, $g = 9.8\\text{ N/kg}$ ($\\Delta h$ in $\\text{m}$). For a fall from rest without drag, use the positive drop $h$ in $mgh = \\frac{1}{2}mv^2$.",
  },
  {
    topic: "Efficiency · 1.7.3",
    formula: "$\\text{eff} = \\frac{\\text{useful out}}{\\text{total in}} \\times 100\\%$",
    notes: "Works with energy ($\\text{J}$) or power ($\\text{W}$). Always $\\le 100\\%$; wasted energy warms surroundings.",
  },
  {
    topic: "Work & power · 1.7.2/4",
    formula: "$W = Fd \\quad P = \\frac{W}{t}$",
    notes: "$1\\text{ J} = 1\\text{ N m}$; $1\\text{ W} = 1\\text{ J/s}$. Vertical lift $W = mgh$. Convert minutes to seconds ($t$ in $\\text{s}$).",
  },
];

export function PhysicsCramSheet() {
  const [open, setOpen] = useState(false);

  return (
    <section
      aria-label="2026 Physics 0625 formula sheet"
      className="rounded-2xl border border-black/[0.08] bg-surface px-4 py-3 sm:px-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-sm font-medium text-ink">
            2026 Physics 0625 formula sheet
          </h2>
          <p className="mt-0.5 font-mono text-[11px] text-ink-muted tabular-nums">
            Ch. 4–8 · g = 9.8 N/kg · Pressure (5.4–5.5) excluded
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-surface-subtle px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-black/20"
        >
          {open ? (
            <>
              Close
              <ChevronUp className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
            </>
          ) : (
            <>
              Open formula sheet
              <ChevronDown className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      {open ? (
        <div className="mt-4 space-y-4 border-t border-black/[0.07] pt-4">
          <div className="overflow-hidden rounded-xl border border-black/[0.08] divide-y divide-black/[0.07]">
            {FORMULA_ROWS.map((row) => (
              <div
                key={row.topic}
                className="grid gap-2 px-4 py-4 text-sm lg:grid-cols-12 lg:items-center lg:gap-4"
              >
                <span className="font-semibold text-ink lg:col-span-3">
                  {row.topic}
                </span>
                <span className="overflow-x-auto text-base font-medium text-ink lg:col-span-4">
                  <MathText text={row.formula} />
                </span>
                <span className="leading-relaxed text-ink-muted lg:col-span-5">
                  <MathText text={row.notes} />
                </span>
              </div>
            ))}
          </div>

          <div className="grid gap-4 border-t border-black/[0.07] pt-3 text-sm md:grid-cols-3">
            <div>
              <p className="font-medium text-ink">7 Energy stores (2026)</p>
              <p className="mt-1 leading-relaxed text-ink-muted">
                Kinetic, gravitational potential, chemical, elastic (strain), nuclear, electrostatic, internal (thermal). No &ldquo;magnetic&rdquo; or &ldquo;heat&rdquo; store.
              </p>
            </div>
            <div>
              <p className="font-medium text-ink">4 Transfer pathways</p>
              <p className="mt-1 leading-relaxed text-ink-muted">
                Forces do mechanical work. Currents do electrical work. Energy also travels by heating and by waves such as light and sound.
              </p>
            </div>
            <div>
              <p className="font-medium text-ink">3 Non-solar resources</p>
              <p className="mt-1 leading-relaxed text-ink-muted">
                Nuclear, geothermal, and tidal do not come from sunlight (Sun uses nuclear fusion).
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
