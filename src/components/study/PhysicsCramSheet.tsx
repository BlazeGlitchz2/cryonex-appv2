"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { MathText } from "@/components/math/MathText";

interface FormulaItem {
  name: string;
  formula: string;
  rearranged?: string;
  notes: string;
}

interface ChapterFormulaGroup {
  chapter: string;
  title: string;
  code: string;
  items: FormulaItem[];
}

const CHAPTER_GROUPS: ChapterFormulaGroup[] = [
  {
    chapter: "Ch. 4",
    title: "Turning Effects & Stability",
    code: "1.5.2 – 1.5.3",
    items: [
      {
        name: "Weight",
        formula: "$W = m g$",
        rearranged: "$m = \\frac{W}{g}$",
        notes: "$g = 9.8\\text{ N/kg}$ (use $10\\text{ N/kg}$ only if the question says so). Mass $m$ must be in $\\text{kg}$.",
      },
      {
        name: "Moment of a force",
        formula: "$M = F \\times d$",
        rearranged: "$F = \\frac{M}{d} \\quad d = \\frac{M}{F}$",
        notes: "Unit $\\text{N m}$ (or $\\text{N cm}$). $d$ is the perpendicular ($90^\\circ$) distance from the pivot. For an angled rope/bar: $d_{\\perp} = L\\sin\\theta$.",
      },
      {
        name: "Principle of moments & equilibrium",
        formula: "$\\sum M_{\\text{acw}} = \\sum M_{\\text{cw}} \\quad \\sum F_{\\text{up}} = \\sum F_{\\text{down}}$",
        notes: "Complete equilibrium needs BOTH zero resultant force AND zero resultant moment. A uniform beam's own weight acts at its midpoint.",
      },
    ],
  },
  {
    chapter: "Ch. 5",
    title: "Forces & Matter (Springs only — Pressure 5.4–5.5 excluded)",
    code: "1.5.1",
    items: [
      {
        name: "Spring extension",
        formula: "$x = L - L_0$",
        rearranged: "$L = L_0 + x$",
        notes: "Always subtract the original unstretched length $L_0$ from the stretched length $L$ first — never plug total length into $F = kx$.",
      },
      {
        name: "Hooke's law & spring constant",
        formula: "$F = k x$",
        rearranged: "$k = \\frac{F}{x} \\quad x = \\frac{F}{k}$",
        notes: "Unit $\\text{N/m}$ or $\\text{N/cm}$. Straight line through $(0, 0)$ up to the limit of proportionality; $k$ stays constant for the same spring.",
      },
    ],
  },
  {
    chapter: "Ch. 6",
    title: "Energy Stores, Transfers & Efficiency",
    code: "1.7.1 & 1.7.3",
    items: [
      {
        name: "Kinetic energy",
        formula: "$E_k = \\frac{1}{2} m v^2$",
        rearranged: "$v = \\sqrt{\\frac{2E_k}{m}} \\quad m = \\frac{2E_k}{v^2}$",
        notes: "Square $v$ ONLY. $m$ in $\\text{kg}$, $v$ in $\\text{m/s}$, $E_k$ in $\\text{J}$.",
      },
      {
        name: "Gravitational potential energy",
        formula: "$\\Delta E_p = m g \\Delta h$",
        rearranged: "$\\Delta h = \\frac{\\Delta E_p}{mg}$",
        notes: "Uses vertical height change $\\Delta h$ in $\\text{m}$ (for partial drops, $\\Delta h = h_{\\text{start}} - h_{\\text{end}}$).",
      },
      {
        name: "Conservation of energy & free fall",
        formula: "$E_{\\text{in}} = E_{\\text{useful}} + E_{\\text{wasted}} \\quad \\Delta E_p = E_k + W_{\\text{friction}}$",
        rearranged: "$mgh = \\frac{1}{2}mv^2 \\Rightarrow v = \\sqrt{2gh}$",
        notes: "Total energy never disappears. With zero air resistance from rest, impact speed $v = \\sqrt{2gh}$ does not depend on mass.",
      },
      {
        name: "Efficiency",
        formula: "$\\text{eff} = \\frac{\\text{useful out}}{\\text{total in}} \\times 100\\%$",
        rearranged: "$\\text{useful} = \\frac{\\text{eff}}{100} \\times \\text{in} \\quad \\text{wasted} = \\text{in} - \\text{useful}$",
        notes: "Works for energy ($\\text{J}$) or power ($\\text{W}$). Always $\\le 100\\%$. If $\\text{eff} = 75\\%$, wasted share is $25\\%$.",
      },
      {
        name: "Distance from speed–time graph",
        formula: "$d = \\text{area under } v\\text{–}t\\text{ graph}$",
        rearranged: "$\\text{Triangle: } \\frac{1}{2} t v \\quad \\text{Rectangle: } t v$",
        notes: "Find height dropped or distance travelled from the $v\\text{–}t$ area first, then substitute into $\\Delta E_p = mg\\Delta h$.",
      },
    ],
  },
  {
    chapter: "Ch. 7",
    title: "Energy Resources",
    code: "1.7.3",
    items: [
      {
        name: "Power station & pumped-storage efficiency",
        formula: "$\\text{eff} = \\frac{E_{\\text{useful}}}{E_{\\text{input}}} \\times 100\\% = \\frac{P_{\\text{useful}}}{P_{\\text{input}}} \\times 100\\%$",
        rearranged: "$E = P \\times t$",
        notes: "Pumped-storage hydro compares electrical output (or $mgh$ stored) against input energy. Convert $\\text{MW} \\to \\text{W}$ and $\\text{h} \\to \\text{s}$ before using $E = Pt$.",
      },
    ],
  },
  {
    chapter: "Ch. 8",
    title: "Work & Power",
    code: "1.7.2 & 1.7.4",
    items: [
      {
        name: "Mechanical work done",
        formula: "$W = F \\times d = \\Delta E$",
        rearranged: "$F = \\frac{W}{d} \\quad d = \\frac{W}{F}$",
        notes: "Unit $\\text{J}$ ($1\\text{ J} = 1\\text{ N m}$). $d$ MUST be in the direction of force $F$ — a $90^\\circ$ perpendicular force does $0\\text{ J}$ work.",
      },
      {
        name: "Lifting vs slope friction",
        formula: "$W_{\\text{lift}} = \\text{weight} \\times h = m g h \\quad W_{\\text{friction}} = F_{\\text{f}} \\times l$",
        rearranged: "$W_{\\text{total}} = \\Delta E_p + E_k$",
        notes: "Work against gravity uses vertical height $h$; work against ramp friction uses slant length $l$. If weight is already in $\\text{N}$, do NOT multiply by $g$ again!",
      },
      {
        name: "Power (rate of energy transfer)",
        formula: "$P = \\frac{W}{t} = \\frac{\\Delta E}{t}$",
        rearranged: "$W = P t \\quad \\Delta E = P t \\quad t = \\frac{W}{P}$",
        notes: "Unit $\\text{W}$ ($1\\text{ W} = 1\\text{ J/s}$). Always convert time to seconds ($\\text{s}$).",
      },
      {
        name: "Steady-speed power",
        formula: "$P = F \\times v$",
        rearranged: "$F = \\frac{P}{v} \\quad v = \\frac{P}{F}$",
        notes: "Constant driving/resistive force $F$ ($\\text{N}$) multiplied by steady speed $v$ ($\\text{m/s}$).",
      },
    ],
  },
];

const UNIT_CONVERSIONS = [
  { label: "Length", rule: "$\\text{mm} \\to \\text{m}\\;(\\div 1000) \\quad \\text{cm} \\to \\text{m}\\;(\\div 100) \\quad \\text{km} \\to \\text{m}\\;(\\times 1000)$" },
  { label: "Mass", rule: "$\\text{g} \\to \\text{kg}\\;(\\div 1000) \\quad \\text{tonne} \\to \\text{kg}\\;(\\times 1000)$" },
  { label: "Energy & Power", rule: "$\\text{kJ/kW} \\to \\text{J/W}\\;(\\times 10^3) \\quad \\text{MJ/MW} \\to \\text{J/W}\\;(\\times 10^6)$" },
  { label: "Time", rule: "$\\text{min} \\to \\text{s}\\;(\\times 60) \\quad \\text{h} \\to \\text{s}\\;(\\times 3600)$" },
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
            Complete Ch. 4–8 · 15 equations + rearrangements + units · g = 9.8 N/kg · Pressure (5.4–5.5) excluded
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
          {/* Chapter-by-Chapter Organized Formula Cards */}
          <div className="space-y-3">
            {CHAPTER_GROUPS.map((group) => (
              <div
                key={group.chapter}
                className="overflow-hidden rounded-xl border border-[#006d76]/30 bg-surface"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 bg-[#006d76] px-3.5 py-2 text-white">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-white/20 px-1.5 py-0.5 font-mono text-[11px] font-bold uppercase">
                      {group.chapter}
                    </span>
                    <span className="text-xs font-bold tracking-wide sm:text-sm">
                      {group.title}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] opacity-90">
                    0625 · {group.code}
                  </span>
                </div>

                <div className="divide-y divide-black/[0.07]">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="grid gap-2 px-3.5 py-3 text-sm lg:grid-cols-12 lg:items-center lg:gap-4"
                    >
                      <span className="font-semibold text-ink lg:col-span-3">
                        {item.name}
                      </span>
                      <div className="space-y-1 overflow-x-auto overflow-y-hidden py-0.5 lg:col-span-4">
                        <div className="text-base font-medium text-ink">
                          <MathText text={item.formula} />
                        </div>
                        {item.rearranged ? (
                          <div className="text-xs text-ink-muted">
                            <span className="mr-1 font-mono text-[10px] uppercase tracking-wider opacity-80">
                              Rearranged:
                            </span>
                            <MathText text={item.rearranged} />
                          </div>
                        ) : null}
                      </div>
                      <span className="text-xs leading-relaxed text-ink-muted sm:text-sm lg:col-span-5">
                        <MathText text={item.notes} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Essential Exam Unit Conversions */}
          <div className="overflow-hidden rounded-xl border border-amber-500/35 bg-amber-500/[0.06]">
            <div className="border-b border-amber-500/25 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              Unit Conversions (Convert BEFORE Substituting!)
            </div>
            <div className="grid gap-2.5 p-3.5 text-xs sm:grid-cols-2 sm:text-sm">
              {UNIT_CONVERSIONS.map((u) => (
                <div key={u.label} className="flex flex-col gap-0.5">
                  <span className="font-semibold text-ink">{u.label}</span>
                  <span className="text-ink-muted">
                    <MathText text={u.rule} />
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Must-Memorise Theory Lists */}
          <div className="grid gap-3 border-t border-black/[0.07] pt-3 text-xs sm:text-sm md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-black/[0.07] bg-surface-subtle p-3">
              <p className="font-semibold text-ink">7 Energy stores (2026)</p>
              <p className="mt-1 leading-relaxed text-ink-muted">
                Kinetic, gravitational potential, chemical, elastic (strain), nuclear, electrostatic, internal (thermal). No &ldquo;light&rdquo;, &ldquo;sound&rdquo;, or &ldquo;heat&rdquo; store.
              </p>
            </div>
            <div className="rounded-lg border border-black/[0.07] bg-surface-subtle p-3">
              <p className="font-semibold text-ink">4 Transfer pathways</p>
              <p className="mt-1 leading-relaxed text-ink-muted">
                Mechanical working (forces), electrical working (current), heating (by particles), and radiation / waves (light &amp; sound).
              </p>
            </div>
            <div className="rounded-lg border border-black/[0.07] bg-surface-subtle p-3">
              <p className="font-semibold text-ink">3 Non-solar resources</p>
              <p className="mt-1 leading-relaxed text-ink-muted">
                <strong>GeT Nuclear:</strong> Geothermal, Tidal, Nuclear. Every other resource (fossil fuels, wind, waves, hydro, solar, biofuels) traces back to the Sun.
              </p>
            </div>
            <div className="rounded-lg border border-black/[0.07] bg-surface-subtle p-3">
              <p className="font-semibold text-ink">Fission vs Fusion</p>
              <p className="mt-1 leading-relaxed text-ink-muted">
                <strong>Fission</strong> splits heavy uranium nuclei (power stations, non-renewable). <strong>Fusion</strong> joins light hydrogen nuclei (powers the Sun).
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
