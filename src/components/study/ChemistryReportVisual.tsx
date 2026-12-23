"use client";

import { useState, type ReactNode } from "react";

const frame = "overflow-hidden rounded-xl border border-ink/10 bg-surface-subtle p-3 sm:p-4";
const teal = "#11786b";
const gold = "#af5d14";
const ink = "currentColor";

function Sketch({ label, children }: { label: string; children: ReactNode }) {
  return <svg viewBox="0 0 310 144" role="img" aria-label={label} className="mx-auto block w-full max-w-md text-ink" fontSize="11" fontFamily="system-ui">
    {children}
  </svg>;
}

function Toggle({ options, index, set }: { options: readonly string[]; index: number; set(value: number): void }) {
  return <div className="mb-2 flex flex-wrap gap-1.5">{options.map((name, i) =>
    <button key={name} type="button" aria-pressed={i === index} onClick={() => set(i)} className={"min-h-11 rounded-lg border border-ink/15 px-3 text-sm font-medium " + (index === i ? "bg-ink text-surface" : "text-ink")}>{name}</button>
  )}</div>;
}

const particleStates = [
  [[95,62],[121,62],[147,62],[173,62],[199,62],[95,87],[121,87],[147,87],[173,87],[199,87],[95,112],[121,112],[147,112],[173,112],[199,112]],
  [[95,74],[123,66],[149,70],[175,75],[201,70],[100,92],[129,88],[154,91],[177,99],[202,92],[91,113],[123,108],[148,113],[172,117],[200,112]],
  [[47,26],[108,18],[174,32],[241,21],[269,61],[55,73],[107,62],[150,50],[209,56],[198,103],[278,114],[83,115],[131,89],[145,118],[40,113]],
] as const;

export function ChemistryReportVisual({ id }: { id: string }) {
  const [index, set] = useState(0);
  if (id === "particles") {
    const labels = ["Solid", "Liquid", "Gas"];
    return <figure className={frame}>
      <Toggle options={labels} index={index} set={set} />
      <Sketch label={labels[index] + " particle model; each view has the same 15 particles"}>
        <rect x="21" y="6" width="268" height="126" rx="8" fill="none" stroke={ink} opacity=".35" />
        {particleStates[index].map(([x, y]) => <circle key={x + ":" + y} cx={x} cy={y} r="7.5" fill={teal} />)}
      </Sketch>
      <figcaption className="text-sm text-ink-muted" aria-live="polite">{["Close, regular positions in this model. Particles vibrate in place.","Still close, but irregularly arranged. Particles can slide.","Very spread out. Particles move freely in all directions."][index]} Same 15 particles in every view.</figcaption>
    </figure>;
  }
  if (id === "bonding") return <figure className={frame}>
    <Toggle options={["Ionic lattice", "Molecules", "Diamond", "Graphite"]} index={index} set={set} />
    <Sketch label={["Alternating positive and negative ions in a lattice", "Three molecules, strong bonds within each and spaces between", "Diamond: four bonds extend in different directions from a central carbon atom", "Graphite: two offset sheets of bonded carbon atoms with a gap between the sheets"][index]}>
      {index === 0 ? Array.from({ length: 15 }, (_, i) => {
        const x = 75 + (i % 5) * 40, y = 34 + Math.floor(i / 5) * 38;
        return <g key={i}><circle cx={x} cy={y} r="14" fill={i % 2 ? gold : teal} /><text x={x} y={y + 4} fill="white" textAnchor="middle">{i % 2 ? "−" : "+"}</text></g>;
      }) : index === 1 ? [63, 155, 247].map(x => <g key={x} stroke={teal} strokeWidth="4"><line x1={x - 15} y1="71" x2={x + 15} y2="71" /><circle cx={x - 15} cy="71" r="9" fill={teal} /><circle cx={x + 15} cy="71" r="9" fill={teal} /></g>)
      : index === 2 ? <g>
        {[[105,38],[141,113],[211,102],[198,37]].map(([x,y], i) => <g key={x}>
          <line x1="155" y1="70" x2={x} y2={y} stroke={teal} strokeWidth={i === 1 ? 6 : 3} strokeDasharray={i === 3 ? "4 4" : undefined} />
          <circle cx={x} cy={y} r="10" fill={teal} /><text x={x} y={y+4} textAnchor="middle" fill="white">C</text>
        </g>)}
        <circle cx="155" cy="70" r="12" fill={teal} /><text x="155" y="74" textAnchor="middle" fill="white">C</text>
      </g> : <g>
        {[6, 75].map((y, row) => <g key={y} transform={"translate(" + (row * 19) + " " + y + ")"} stroke={teal} fill="none" strokeWidth="2.5">
          {[52,108,164].map(x => <path key={x} transform={"translate(" + x + " 0)"} d="M0 14 28 4 56 14 56 32 28 42 0 32Z" />)}
        </g>)}
        <path d="M200 64h63m-7-5 7 5-7 5" fill="none" stroke={gold} strokeWidth="2" />
        <text x="43" y="66" fill={ink}>Layers can slide</text>
      </g>}
    </Sketch>
    <figcaption className="text-sm text-ink-muted" aria-live="polite">{["Opposite charges alternate. The whole lattice is held by attractions.","Solid lines show bonds inside molecules. The spaces separate the molecules.","Four bonds per carbon. This shows just one junction in diamond’s rigid 3D network.","Strong bonds hold each sheet together, but weak attractions between sheets let them slide. Mobile electrons carry charge along the sheets."][index]}</figcaption>
  </figure>;
  if (id === "formulae") return <figure className={frame}>
    <Toggle options={["Start", "Match oxygen", "Match magnesium"]} index={index} set={set} />
    <div className="my-4 text-center text-xl font-semibold" aria-live="polite">{["Mg + O₂ → MgO", "Mg + O₂ → 2MgO", "2Mg + O₂ → 2MgO"][index]}</div>
    <table className="w-full max-w-md text-center text-sm"><thead><tr><th scope="col">Atom</th><th scope="col">Left</th><th scope="col">Right</th></tr></thead><tbody><tr><th scope="row">Mg</th><td>{index === 2 ? 2 : 1}</td><td>{index === 0 ? 1 : 2}</td></tr><tr><th scope="row">O</th><td>2</td><td>{index === 0 ? 1 : 2}</td></tr></tbody></table>
    <figcaption className="mt-4 text-sm text-ink-muted">Add a number in front. Leave the small numbers alone.</figcaption>
  </figure>;
  if (id === "moles") return <figure className={frame}>
    <div className="grid gap-2 text-center text-sm sm:grid-cols-3">{["4.8 g Mg → 0.20 mol Mg", "0.20 mol Mg → 0.20 mol MgO", "0.20 mol MgO → 8.0 g MgO"].map((part, i) => <div key={part} className="rounded-lg border border-ink/10 bg-surface p-3"><strong className="block">{["1. Divide by 24", "2. Use the 1:1 ratio", "3. Multiply by 40"][i]}</strong>{part}</div>)}</div>
    <figcaption className="mt-3 text-sm text-ink-muted">Mass → moles → balanced equation → mass. Use this route when the question asks about a different substance from the one it gives you.</figcaption>
  </figure>;
  if (id === "energy") return <figure className={frame}>
    <Toggle options={["Exothermic", "Endothermic"]} index={index} set={set} />
    <Sketch label={index === 0 ? "Exothermic energy profile, products below reactants" : "Endothermic energy profile, products above reactants"}>
      <path d="M40 10V117H297" fill="none" stroke={ink} />
      <text x="49" y="14" fill={ink}>Energy</text><text x="172" y="136" fill={ink}>Reaction progress</text>
      <path d={index === 0 ? "M50 61H91 C120 61 125 24 156 23 S190 93 229 93H290" : "M50 94H91 C120 94 126 24 156 23 S190 60 229 60H290"} fill="none" stroke={teal} strokeWidth="3" />
      <text x="49" y={index === 0 ? 52 : 85} fill={ink}>Reactants</text><text x="236" y={index === 0 ? 84 : 51} fill={ink}>Products</text>
    </Sketch>
    <figcaption className="text-sm text-ink-muted">{index === 0 ? "The products are lower: ΔH is negative." : "The products are higher: ΔH is positive."} The peak shows the activation energy barrier.</figcaption>
  </figure>;
  if (id === "electrolysis") return <figure className={frame}>
    <Toggle options={["Molten NaCl", "Concentrated brine", "Dilute NaCl(aq)"]} index={index} set={set} />
    <Sketch label={["Molten sodium chloride: sodium at cathode, chlorine at anode", "Concentrated aqueous sodium chloride: hydrogen at cathode, chlorine at anode", "Dilute aqueous sodium chloride: hydrogen at cathode, oxygen at anode"][index]}>
      <path d="M44 53V128H266V53" stroke={ink} fill="none" />
      <rect x="45" y="68" width="220" height="59" fill={teal} opacity=".13" />
      <path d="M93 90V26H133 M177 26H217V90" stroke={ink} strokeWidth="3" fill="none" />
      <text x="138" y="30" fill={ink}>−</text><text x="165" y="30" fill={ink}>+</text>
      <text x="93" y="15" fill={ink} textAnchor="middle">Cathode (−)</text><text x="217" y="15" fill={ink} textAnchor="middle">Anode (+)</text>
      <text x="93" y="111" fill={ink} textAnchor="middle">{index === 0 ? "Sodium" : "Hydrogen"}</text><text x="217" y="111" fill={ink} textAnchor="middle">{index === 2 ? "Oxygen" : "Chlorine"}</text>
    </Sketch>
    <figcaption className="text-sm text-ink-muted">Inert electrodes. Cathode: reduction. Anode: oxidation.</figcaption>
  </figure>;
  if (id === "practical") return <figure className={frame}>
    <Sketch label="Gas volume versus time: five points follow a rising curve and a sixth point well below it is anomalous">
      <path d="M38 24V117H292" fill="none" stroke={ink} />
      <text x="43" y="18" fill={ink}>Volume / cm³</text><text x="211" y="136" fill={ink}>Time / s</text>
      <path d="M38 117C95 68 119 50 155 46S224 34 275 32" fill="none" stroke={teal} strokeWidth="2" />
      {[[38,117],[81,84],[124,59],[168,44],[210,37],[268,32],[151,90]].map(([x,y]) => <path key={x} d={"M"+(x-3)+" "+(y-3)+"l6 6m0 -6l-6 6"} stroke={x === 151 ? gold : ink} strokeWidth="1.7" />)}
      <text x="164" y="96" fill={ink}>Anomaly</text>
    </Sketch>
    <figcaption className="text-sm text-ink-muted">A sketch illustrates the trend. On exam graph paper, include numbered scales.</figcaption>
  </figure>;
  return null;
}
