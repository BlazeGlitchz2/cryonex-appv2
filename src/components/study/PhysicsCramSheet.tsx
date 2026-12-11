"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Zap } from "lucide-react";
import { MathText } from "@/components/math/MathText";

const FORMULA_ROWS = [
  {
    topic: "Moments [1.5.2]",
    formula: "$M = F \\times d$",
    notes: "SI unit $\\text{N m}$. Use **perpendicular** distance from pivot. Balance: $\\sum M_{\\text{cw}} = \\sum M_{\\text{acw}}$ & $F_{\\text{net}} = 0$.",
  },
  {
    topic: "Hooke's Law [1.5.1]",
    formula: "$F = kx \\quad (k = \\frac{F}{x})$",
    notes: "Subtract original length first: $x = L - L_0$. Straight line from origin up to **limit of proportionality**. Units $\\text{N/m}$.",
  },
  {
    topic: "Kinetic Energy [1.7.1]",
    formula: "$E_k = \\frac{1}{2}mv^2$",
    notes: "Square $v$ only! Rearrange for impact speed: $v = \\sqrt{\\frac{2E_k}{m}}$ ($m$ in $\\text{kg}$, $v$ in $\\text{m/s}$, $E_k$ in $\\text{J}$).",
  },
  {
    topic: "Gravitational PE [1.7.1]",
    formula: "$\\Delta E_p = mg\\Delta h$",
    notes: "Use **2026 standard** $g = 9.8\\text{ N/kg}$ ($\\Delta h$ in metres). Friction-free fall: $mg\\Delta h = \\frac{1}{2}mv^2$.",
  },
  {
    topic: "Efficiency [1.7.3]",
    formula: "$\\text{eff} = \\frac{\\text{useful out}}{\\text{total in}} \\times 100\\%$",
    notes: "Works with energy ($\\text{J}$) or power ($\\text{W}$). Must stay $\\le 100\\%$; wasted energy dissipates thermally.",
  },
  {
    topic: "Work & Power [1.7.2/4]",
    formula: "$W = Fd \\quad P = \\frac{W}{t}$",
    notes: "$1\\text{ J} = 1\\text{ N m}$; $1\\text{ W} = 1\\text{ J/s}$. Vertical lift $W = mgh$. Always convert minutes to seconds ($t$ in $\\text{s}$).",
  },
];

export function PhysicsCramSheet() {
  const [open, setOpen] = useState(true);

  return (
    <section
      aria-label="2026 Physics 0625 Exam Cram Sheet"
      className="rounded-[20px] border border-physics-border bg-physics-bg/40 p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-ink sm:text-base">
              2026 Physics 0625 Exam Cram Sheet (Ch. 4–8)
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-ink-muted">
            David Sang 3rd Ed (2023–2028 syllabus) · g = 9.8 N/kg · Pressure (5.4–5.5) excluded
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.1] bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition hover:border-ink"
        >
          {open ? (
            <>
              Hide formula sheet
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            </>
          ) : (
            <>
              Open formula sheet
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      {open ? (
        <div className="mt-4 space-y-3 border-t border-black/[0.07] pt-4">
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {FORMULA_ROWS.map((row) => (
              <div
                key={row.topic}
                className="rounded-[14px] border border-black/[0.07] bg-surface p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-ink-muted">
                    {row.topic}
                  </span>
                </div>
                <div className="mt-1 text-sm font-semibold text-ink">
                  <MathText text={row.formula} />
                </div>
                <div className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  <MathText text={row.notes} />
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-2.5 md:grid-cols-3">
            <div className="rounded-[14px] border border-black/[0.07] bg-surface-subtle p-3 text-xs">
              <p className="font-semibold text-ink">Exact 7 Stores (2026–2028)</p>
              <p className="mt-1 leading-relaxed text-ink-muted">
                Kinetic, gravitational potential, chemical, elastic (strain), nuclear, electrostatic, internal (thermal). No &ldquo;magnetic&rdquo; or &ldquo;heat&rdquo; store.
              </p>
            </div>
            <div className="rounded-[14px] border border-black/[0.07] bg-surface-subtle p-3 text-xs">
              <p className="font-semibold text-ink">4 Energy Transfers</p>
              <p className="mt-1 leading-relaxed text-ink-muted">
                Mechanical working (forces), electrical working (current), heating, radiation (light, IR, sound waves).
              </p>
            </div>
            <div className="rounded-[14px] border border-black/[0.07] bg-surface-subtle p-3 text-xs">
              <p className="font-semibold text-ink">3 Non-Solar Resources</p>
              <p className="mt-1 leading-relaxed text-ink-muted">
                Only <strong>nuclear</strong>, <strong>geothermal</strong>, and <strong>tidal</strong> do NOT come from the Sun (Sun uses <strong>nuclear fusion</strong>).
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
