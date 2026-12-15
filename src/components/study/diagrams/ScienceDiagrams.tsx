"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

/* 1. phys-ch4-moments: Spring-tilting Balanced Beam */
export function MomentsInteractiveDiagram() {
  const [leftForce, setLeftForce] = useState(6);
  const [leftDist, setLeftDist] = useState(4);
  const [rightForce, setRightForce] = useState(8);
  const [rightDist, setRightDist] = useState(3);

  const acw = leftForce * leftDist;
  const cw = rightForce * rightDist;
  const diff = cw - acw;
  const balanced = diff === 0;
  // Show the instant before release: vertical forces and horizontal lever arms.
  // Tilting the entire SVG would rotate gravity and change both moment arms.

  const leftPx = 220 - leftDist * 30;
  const rightPx = 220 + rightDist * 30;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">
            Balance a seesaw
          </p>
          <p className="text-xs text-ink-muted">
            Move one slider. Check which side goes down, then try to balance both turns.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "rounded-full border px-3 py-1 font-mono text-xs font-semibold",
              balanced
                ? "border-status-pass/25 bg-status-pass-bg text-status-pass"
                : "border-status-warn/25 bg-status-warn-bg text-status-warn",
            )}
          >
            {balanced ? "Equilibrium (ACW = CW)" : diff > 0 ? "Tilts Clockwise" : "Tilts Anticlockwise"}
          </span>
          <button
            type="button"
            onClick={() => {
              setLeftForce(6);
              setLeftDist(4);
              setRightForce(8);
              setRightDist(3);
            }}
            aria-label="Reset balanced beam"
            className="grid h-7 w-7 place-items-center rounded-full border border-black/[0.08] bg-surface text-ink-muted hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <svg viewBox="0 0 440 165" className="w-full overflow-visible" role="img" aria-label="A beam on one central support with a downward pull on each side. The live readings are below.">
        <line x1="30" y1="142" x2="410" y2="142" stroke="rgba(18,18,18,0.12)" strokeWidth="1.5" />
        <polygon points="220,96 204,142 236,142" fill="#ECEAE4" stroke="#121212" strokeWidth="1.75" strokeLinejoin="round" />
        <text x="220" y="157" textAnchor="middle" fontSize="11" fill="#5E5D59" fontWeight="600">Pivot</text>

        <g>
          <rect x="44" y="88" width="352" height="10" rx="5" fill="#FFFFFF" stroke="#121212" strokeWidth="1.75" />
          <circle cx="220" cy="93" r="3.5" fill="#121212" />

          <line x1={leftPx} y1="78" x2="220" y2="78" stroke="#7E84E4" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x={(leftPx + 220) / 2} y="72" textAnchor="middle" fontSize="10.5" fill="#5E5D59" fontWeight="600">
            d₁ = {leftDist} m
          </text>

          <line x1="220" y1="78" x2={rightPx} y2="78" stroke="#DF8976" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x={(rightPx + 220) / 2} y="72" textAnchor="middle" fontSize="10.5" fill="#5E5D59" fontWeight="600">
            d₂ = {rightDist} m
          </text>

          <line x1={leftPx} y1="24" x2={leftPx} y2="85" stroke="#7E84E4" strokeWidth="2.5" />
          <polygon points={`${leftPx},88 ${leftPx - 5},77 ${leftPx + 5},77`} fill="#7E84E4" />
          <rect x={leftPx - 28} y="4" width="56" height="22" rx="11" fill="#E6E8FB" stroke="#7E84E4" strokeWidth="1.2" />
          <text x={leftPx} y="19" textAnchor="middle" fontSize="11" fill="#121212" fontWeight="700">{leftForce} N</text>

          <line x1={rightPx} y1="24" x2={rightPx} y2="85" stroke="#DF8976" strokeWidth="2.5" />
          <polygon points={`${rightPx},88 ${rightPx - 5},77 ${rightPx + 5},77`} fill="#DF8976" />
          <rect x={rightPx - 28} y="4" width="56" height="22" rx="11" fill="#FCE6DF" stroke="#DF8976" strokeWidth="1.2" />
          <text x={rightPx} y="19" textAnchor="middle" fontSize="11" fill="#121212" fontWeight="700">{rightForce} N</text>
        </g>
      </svg>

      <p className="diagram-reading" role="status">
        At release, with a level beam: left {leftForce} N × {leftDist} m = {acw} N m. Right: {rightForce} N × {rightDist} m = {cw} N m.{" "}
        {balanced ? "Both turns are equal. The beam balances." :
          `${diff > 0 ? 'Right' : 'Left'} side starts to drop. Its turn is stronger by ${Math.abs(diff)} N m.`}
      </p>
      <div className="grid gap-3 border-t border-black/[0.07] pt-3 sm:grid-cols-2">
        <div className="space-y-2 rounded-[16px] bg-physics-bg/45 p-3">
          <div className="flex items-center justify-between text-xs font-semibold text-ink">
            <span>Anticlockwise Moment</span>
            <span className="font-mono">{acw} N m</span>
          </div>
          <label className="flex items-center justify-between gap-3 text-[11px] text-ink-muted">
            <span>Left Force: {leftForce} N</span>
            <input type="range" min={2} max={12} value={leftForce} onChange={(e) => setLeftForce(Number(e.target.value))} className="w-28 accent-ink" />
          </label>
          <label className="flex items-center justify-between gap-3 text-[11px] text-ink-muted">
            <span>Distance d₁: {leftDist} m</span>
            <input type="range" min={1} max={5} value={leftDist} onChange={(e) => setLeftDist(Number(e.target.value))} className="w-28 accent-ink" />
          </label>
        </div>

        <div className="space-y-2 rounded-[16px] bg-math-bg/45 p-3">
          <div className="flex items-center justify-between text-xs font-semibold text-ink">
            <span>Clockwise Moment</span>
            <span className="font-mono">{cw} N m</span>
          </div>
          <label className="flex items-center justify-between gap-3 text-[11px] text-ink-muted">
            <span>Right Force: {rightForce} N</span>
            <input type="range" min={2} max={12} value={rightForce} onChange={(e) => setRightForce(Number(e.target.value))} className="w-28 accent-ink" />
          </label>
          <label className="flex items-center justify-between gap-3 text-[11px] text-ink-muted">
            <span>Distance d₂: {rightDist} m</span>
            <input type="range" min={1} max={5} value={rightDist} onChange={(e) => setRightDist(Number(e.target.value))} className="w-28 accent-ink" />
          </label>
        </div>
      </div>
    </div>
  );
}

/* 2. phys-ch5-matter: Animated Hooke's Law Spring + Live Curve */
export function HookesLawInteractiveDiagram() {
  const [loadN, setLoadN] = useState(4);
  const pastLimit = loadN > 7;
  // 1.5 cm of extension per newton through 7 N. Above that, the extra stretch grows faster.
  const extensionAt = (load: number) => load * 1.5 + 0.35 * Math.max(load - 7, 0) ** 2;
  const extensionCm = extensionAt(loadN);
  const springBottomY = 46 + extensionCm * 5.2;

  const coils = 7;
  const stepY = (springBottomY - 30) / coils;
  const pathPoints = [`M 70 20 L 70 30`];
  for (let i = 0; i < coils; i++) {
    const y1 = 30 + (i + 0.25) * stepY;
    const y2 = 30 + (i + 0.75) * stepY;
    const yEnd = 30 + (i + 1) * stepY;
    pathPoints.push(`L 86 ${y1} L 54 ${y2} L 70 ${yEnd}`);
  }
  const springD = pathPoints.join(" ");

  // Graph marker
  const x = (force: number) => 195 + (extensionAt(force) / 18.5) * 195;
  const y = (force: number) => 166 - (force / 10) * 124;
  const points = Array.from({ length: 31 }, (_, i) => {
    const force = 7 + i / 10;
    return [x(force), y(force)].join(",");
  }).join(" ");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">
            Stretch a spring
          </p>
          <p className="text-xs text-ink-muted">
            {pastLimit
              ? "Above 7 N, each extra newton adds more stretch than before. This alone does not tell you whether the spring will return."
              : "Up to 7 N, every extra newton adds 1.5 cm. The graph is a straight line through zero."}
          </p>
        </div>
        <span
          role="status" className={cn(
            "rounded-full border px-3 py-1 font-mono text-xs font-semibold",
            pastLimit
              ? "border-status-fail/25 bg-status-fail-bg text-status-fail"
              : "border-status-pass/25 bg-status-pass-bg text-status-pass",
          )}
        >
          Pull: {loadN} N · Extra length: {Number(extensionCm.toFixed(2))} cm
        </span>
      </div>

      <svg viewBox="0 0 440 192" className="w-full" role="img" aria-label="Extension runs across the graph. Force runs up it. The line bends after 7 newtons, where the extension is 10.5 centimetres.">
        {/* Support bar */}
        <line x1="36" y1="18" x2="104" y2="18" stroke="#121212" strokeWidth="3" strokeLinecap="round" />
        {/* Helical spring */}
        <motion.path
          d={springD}
          fill="none"
          stroke={pastLimit ? "#BE123C" : "#7E84E4"}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Mass hanger */}
        <rect x="46" y={springBottomY} width="48" height="28" rx="8" fill={pastLimit ? "#FFE4E6" : "#E6E8FB"} stroke="#121212" strokeWidth="1.5" />
        <text x="70" y={springBottomY + 18} textAnchor="middle" fontSize="11" fontWeight="700" fill="#121212">
          {loadN} N
        </text>
        <text x="70" y="182" textAnchor="middle" fontSize="10" fill="#5E5D59">
          x = {Number(extensionCm.toFixed(2))} cm
        </text>

        {/* Right Graph */}
        <line x1="195" y1="166" x2="412" y2="166" stroke="#121212" strokeWidth="1.6" />
        <line x1="195" y1="24" x2="195" y2="166" stroke="#121212" strokeWidth="1.6" />
        <text x="304" y="185" textAnchor="middle" fontSize="10.5" fill="#121212" fontWeight="600">
          Extension x (cm)
        </text>
        <text x="168" y="96" textAnchor="middle" fontSize="10.5" fill="#121212" fontWeight="600" transform="rotate(-90 168 96)">
          Force F (N)
        </text>

        {/* Straight F=kx to (7N -> x=10.5cm) */}
        <line x1="195" y1="166" x2={x(7)} y2={y(7)} stroke="#7E84E4" strokeWidth="3" strokeLinecap="round" />
        {/* Nonlinear bend */}
        <polyline points={points} fill="none" stroke="#BE123C" strokeWidth="2.8" strokeDasharray="5 3" />
        <line x1="306" y1="79" x2="306" y2="166" stroke="rgba(190,18,60,0.25)" strokeDasharray="3 3" />
        <text x="314" y="96" fontSize="9.5" fill="#BE123C" fontWeight="700">Limit of Proportionality</text>

        {/* Animated Dot */}
        <circle cx={x(loadN)} cy={y(loadN)} r="6.5" fill={pastLimit ? "#BE123C" : "#121212"} stroke="#FFFFFF" strokeWidth="2" />
      </svg>

      <label className="flex items-center justify-between gap-4 border-t border-black/[0.07] pt-3 text-xs font-medium text-ink">
        <span>Pull: {loadN} N</span>
        <input type="range" min={1} max={10} step={1} value={loadN} onChange={(e) => setLoadN(Number(e.target.value))} className="min-w-0 w-[46%] max-w-48 accent-ink" />
      </label>
    </div>
  );
}

/* 3. phys-ch6-energy: Animated Sankey Flow */
export function SankeyEnergyDiagram() {
  const reduceMotion = useReducedMotion();
  const [eff, setEff] = useState(65);
  const wasted = 100 - eff;
  const usefulHeight = (eff / 100) * 72;
  const wastedHeight = 72 - usefulHeight;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">
            Follow 100 joules
          </p>
          <p className="text-xs text-ink-muted">
            A wider branch carries more energy. The two branches must always add up to the input.
          </p>
        </div>
        <span role="status" className="rounded-full border border-black/[0.08] bg-surface px-3 py-1 font-mono text-xs font-semibold text-ink">
          Useful: {eff} J · Heating: {wasted} J
        </span>
      </div>

      <svg viewBox="0 0 440 218" className="w-full" role="img" aria-label="A 100 J input splits into useful output and heating.">
        <rect x="20" y="40" width="122" height="72" rx="12" fill="#E6E8FB" stroke="#7E84E4" strokeWidth="1.5" />
        <text x="81" y="72" textAnchor="middle" fontSize="12" fill="#121212" fontWeight="700">100 J Input</text>
        <text x="81" y="90" textAnchor="middle" fontSize="10" fill="#5E5D59">Conserved Total</text>

        {/* Useful arrow */}
        <motion.path
          d={`M 142 40 L 414 28 L 414 ${28 + usefulHeight} L 142 ${40 + usefulHeight} Z`}
          fill="#DCFCE7"
          stroke="#69AE8E"
          strokeWidth="1.5"
          transition={{ duration: 0.2 }}
        />
        {/* Flowing energy pulse inside useful */}
        <motion.line
          x1="150"
          y1={36 + usefulHeight / 2}
          x2="404"
          y2={28 + usefulHeight / 2}
          stroke="#15803D"
          strokeWidth="2.5"
          strokeDasharray="10 14"
          animate={reduceMotion ? {strokeDashoffset: 0} : {strokeDashoffset: [24, 0]}}
          transition={{ repeat: Infinity, duration: 1.1, ease: "linear" }}
        />
        <text x="330" y="19" textAnchor="middle" fontSize="11" fill="#15803D" fontWeight="700">
          {eff} J Useful Output
        </text>

        {/* Wasted branch */}
        <motion.path
          d={`M 142 ${40 + usefulHeight} L 368 122 L 368 ${122 + wastedHeight} L 142 112 Z`}
          fill="#FFE4E6"
          stroke="#DF8976"
          strokeWidth="1.5"
          transition={{ duration: 0.2 }}
        />
        <text x="282" y={136 + wastedHeight} textAnchor="middle" fontSize="10.5" fill="#BE123C" fontWeight="700">
          {wasted} J Wasted Thermal
        </text>
      </svg>

      <label className="flex items-center justify-between gap-4 border-t border-black/[0.07] pt-2.5 text-xs font-medium text-ink">
        <span>Machine efficiency: {eff}%</span>
        <input type="range" min={20} max={90} step={5} value={eff} onChange={(e) => setEff(Number(e.target.value))} className="min-w-0 w-[46%] max-w-48 accent-ink" />
      </label>
    </div>
  );
}

/* 4. phys-ch7-resources: Solar vs Non-Solar Origin */
export function EnergyOriginDiagram() {
  const [group, setGroup] = useState<"solar" | "nonsolar">("nonsolar");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">
            Where does the energy come from?
          </p>
          <p className="text-xs text-ink-muted">
            Sort the resources by whether they depend on energy from sunlight.
          </p>
        </div>
        <div className="inline-flex rounded-full border border-black/[0.08] bg-surface p-0.5">
          <button
            type="button"
            aria-pressed={group === "nonsolar"} onClick={() => setGroup("nonsolar")}
            className={cn(
              "rounded-full px-2.5 py-1 text-[11px] font-medium",
              group === "nonsolar" ? "bg-ink text-surface" : "text-ink-muted",
            )}
          >
            Other sources
          </button>
          <button
            type="button"
            aria-pressed={group === "solar"} onClick={() => setGroup("solar")}
            className={cn(
              "rounded-full px-2.5 py-1 text-[11px] font-medium",
              group === "solar" ? "bg-ink text-surface" : "text-ink-muted",
            )}
          >
            From sunlight
          </button>
        </div>
      </div>

      {group === "nonsolar" ? (
        <div className="grid gap-2 sm:grid-cols-3 text-xs">
          {[
            { name: "Geothermal", src: "Heat stored and released inside Earth", bg: "#FCE6DF" },
            { name: "Nuclear Fission", src: "Splitting heavy Uranium-235 nuclei", bg: "#E6E8FB" },
            { name: "Tidal", src: "Gravity, mainly from the Moon", bg: "#DFEEE6" },
          ].map((item) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[14px] border border-black/[0.08] p-3"
              style={{ backgroundColor: item.bg }}
            >
              <p className="font-semibold text-ink">{item.name}</p>
              <p className="mt-1 text-[11px] text-ink-muted">{item.src}</p>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="grid gap-2 sm:grid-cols-5 text-xs">
          {[
            "Solar Panels",
            "Wind (uneven air heating)",
            "Waves (from wind)",
            "Hydroelectric (water cycle)",
            "Fossil Fuels & Biofuels",
          ].map((item) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-[14px] border border-black/[0.08] bg-science-bg/70 p-2.5 text-center font-medium text-ink"
            >
              {item}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

/* 5. phys-ch8-workpower & comb-p2-work: Animated Crate-Push Work & Power Simulator */
export function WorkDoneInteractiveDiagram() {
  const [force, setForce] = useState(80);
  const [timeSec, setTimeSec] = useState(4);
  const [pushed, setPushed] = useState(true);
  const distance = 5;
  const work = force * distance;
  const power = Number((work / timeSec).toFixed(1));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">
            Move a crate 5 metres
          </p>
          <p role="status" className="text-xs text-ink-muted">
            Work = {force} N × 5 m = {work} J. Average power = {work} J ÷ {timeSec} s {work % timeSec === 0 ? "=" : "≈"} {power} W.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setPushed(false);
            window.setTimeout(() => setPushed(true), 40);
          }}
          className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-[11px] font-medium text-surface"
        >
          <Play className="h-3 w-3" aria-hidden="true" />
          Replay Push
        </button>
      </div>

      <svg viewBox="0 0 440 120" className="w-full" role="img" aria-label="Animated crate pushed 5 metres with live force and power calculation">
        <line x1="26" y1="88" x2="414" y2="88" stroke="#121212" strokeWidth="1.6" />
        <motion.g
          animate={{ x: pushed ? 236 : 0 }}
          transition={{ duration: Math.max(0.4, Math.min(2.2, timeSec * 0.35)), ease: "easeInOut" }}
        >
          <rect x="60" y="42" width="58" height="46" rx="8" fill="#E6E8FB" stroke="#7E84E4" strokeWidth="1.75" />
          <text x="89" y="69" textAnchor="middle" fontSize="11" fontWeight="700" fill="#121212">{force} N</text>
          <line x1="120" y1="65" x2="152" y2="65" stroke="#121212" strokeWidth="2.4" />
          <polygon points="156,65 147,60 147,70" fill="#121212" />
        </motion.g>
        <line x1="89" y1="102" x2="325" y2="102" stroke="#7E84E4" strokeWidth="2" />
        <text x="207" y="116" textAnchor="middle" fontSize="10.5" fill="#121212" fontWeight="600">
          Distance moved d = 5 m · Work = {work} J · Power {work % timeSec === 0 ? "=" : "≈"} {power} W
        </text>
      </svg>

      <div className="grid gap-3 border-t border-black/[0.07] pt-2.5 sm:grid-cols-2">
        <label className="flex items-center justify-between gap-2 text-xs text-ink">
          <span>Push Force: {force} N</span>
          <input type="range" min={20} max={200} step={20} value={force} onChange={(e) => setForce(Number(e.target.value))} className="w-32 accent-ink" />
        </label>
        <label className="flex items-center justify-between gap-2 text-xs text-ink">
          <span>Time taken: {timeSec} s</span>
          <input type="range" min={1} max={10} step={1} value={timeSec} onChange={(e) => setTimeSec(Number(e.target.value))} className="w-32 accent-ink" />
        </label>
      </div>
    </div>
  );
}

/* 6. bio-ch4-molecules: Virtual Food-Test Lab */
export function FoodTestsDiagram() {
  const [selected, setSelected] = useState(0);
  const tests = [
    { name: "Starch (Iodine)", neg: "Brown", negBg: "#D99B38", pos: "Blue-black", posBg: "#1E293B", heat: "Cold", note: "Drops of iodine turn starch blue-black instantly." },
    { name: "Reducing Sugar (Benedict's)", neg: "Blue", negBg: "#3B82F6", pos: "Brick-red precipitate", posBg: "#DC2626", heat: "Water bath 80°C", note: "A positive test can be green, yellow, orange or brick-red depending on concentration." },
    { name: "Protein (Biuret)", neg: "Pale Blue", negBg: "#60A5FA", pos: "Lilac / Purple", posBg: "#7E84E4", heat: "Cold", note: "Mix CuSO₄ + NaOH cold — lilac/purple reveals peptide bonds." },
    { name: "Lipids (Ethanol Emulsion)", neg: "Clear", negBg: "#E5E7EB", pos: "Cloudy White Emulsion", posBg: "#FFFFFF", heat: "Shake + Cold Water", note: "Dissolve lipid in ethanol first, then pour into cold water." },
    { name: "Vitamin C (DCPIP)", neg: "Blue", negBg: "#3B82F6", pos: "Colourless", posBg: "#FFFFFF", heat: "No heat", note: "Vitamin C reduces blue DCPIP to a colourless form." },
  ];
  const active = tests[selected] ?? tests[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">
          Interactive Biological Food-Test Lab
        </p>
        <span className="rounded-full border border-black/[0.08] bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink">
          {active.heat}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {tests.map((t, i) => (
          <button
            key={t.name}
            type="button"
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition",
              selected === i ? "border-ink bg-ink text-surface" : "border-black/[0.08] bg-surface text-ink",
            )}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-5 rounded-[16px] border border-black/[0.08] bg-surface p-4">
        <div className="flex items-end gap-3 shrink-0">
          <div className="flex flex-col items-center gap-1">
            <div className="h-14 w-6 overflow-hidden rounded-b-full border-2 border-ink/40 bg-canvas">
              <motion.div
                key={`neg-${selected}`}
                initial={{ height: 0 }}
                animate={{ height: "72%" }}
                className="mt-4 w-full"
                style={{ backgroundColor: active.negBg }}
              />
            </div>
            <span className="text-[10px] text-ink-muted">Negative</span>
          </div>
          <span className="mb-6 text-xs text-ink-muted">→</span>
          <div className="flex flex-col items-center gap-1">
            <div className="h-14 w-6 overflow-hidden rounded-b-full border-2 border-ink bg-canvas">
              <motion.div
                key={`pos-${selected}`}
                initial={{ height: "25%", opacity: 0.4 }}
                animate={{ height: "78%", opacity: 1 }}
                transition={{ duration: 0.35 }}
                className="mt-3 w-full"
                style={{ backgroundColor: active.posBg }}
              />
            </div>
            <span className="text-[10px] font-semibold text-ink">Positive</span>
          </div>
        </div>
        <div className="min-w-0 text-xs">
          <p className="font-semibold text-ink">
            {active.neg} → {active.pos}
          </p>
          <p className="mt-1 leading-relaxed text-ink-muted">{active.note}</p>
        </div>
      </div>
    </div>
  );
}

/* 7. bio-ch5-enzymes & comb-b45-bio: Animated Enzyme Curve + Active Site */
export function EnzymeTemperatureDiagram() {
  const [temp, setTemp] = useState(37);
  const denatured = temp >= 60;
  const activeState = temp < 37
    ? "Below the optimum, warming increases the frequency of successful collisions."
    : temp === 37
      ? "This example peaks at 37°C. Different enzymes have different optima."
      : denatured
        ? "In this model very few active sites still fit the substrate."
        : "Above the optimum, more active sites lose their shape and the rate falls.";

  // Plot the marker and line from the same illustrative readings.
  const point = (t: number) => {
    const rate = t <= 37 ? 0.1 + 0.9 * ((t - 10) / 27) ** 2 : 1 - ((t - 37) / 23) ** 2;
    return [56 + ((t - 10) / 55) * 320, 152 - Math.max(0, rate) * 112];
  };
  const [x, y] = point(temp);
  const curve = Array.from({ length: 56 }, (_, i) => point(10 + i).join(",")).join(" ");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">
            Temperature and enzyme activity · illustrative model
          </p>
          <p className="text-xs text-ink-muted">{activeState}</p>
        </div>
        <span
          className={cn(
            "rounded-full border px-3 py-1 font-mono text-xs font-semibold",
            denatured
              ? "border-status-fail/25 bg-status-fail-bg text-status-fail"
              : temp === 37
                ? "border-status-pass/25 bg-status-pass-bg text-status-pass"
                : "border-black/[0.08] bg-surface text-ink",
          )}
        >
          {temp}°C
        </span>
      </div>

      <svg viewBox="0 0 440 185" className="w-full" role="img" aria-label="Interactive enzyme reaction rate vs temperature curve">
        <line x1="56" y1="154" x2="395" y2="154" stroke="#121212" strokeWidth="1.6" />
        <line x1="56" y1="22" x2="56" y2="154" stroke="#121212" strokeWidth="1.6" />
        <text x="225" y="176" textAnchor="middle" fontSize="11" fill="#121212" fontWeight="600">Temperature (°C)</text>
        <text x="20" y="90" textAnchor="middle" fontSize="11" fill="#121212" fontWeight="600" transform="rotate(-90 20 90)">Reaction Rate</text>

        <polyline points={curve} fill="none" stroke="#69AE8E" strokeWidth="3" strokeLinecap="round" />
        <line x1="214" y1="40" x2="214" y2="154" stroke="rgba(21,128,61,0.3)" strokeDasharray="3 3" />
        <text x="214" y="28" textAnchor="middle" fontSize="10" fill="#15803D" fontWeight="700">Optimum ~37°C</text>

        <circle cx={x} cy={y} r="6.5" fill={denatured ? "#BE123C" : "#121212"} stroke="#FFFFFF" strokeWidth="2" />

        <g transform="translate(310, 26)">
          <rect x="0" y="0" width="112" height="62" rx="12" fill="#F9F8F5" stroke="rgba(18,18,18,0.08)" />
          <text x="56" y="16" textAnchor="middle" fontSize="9.5" fill="#5E5D59" fontWeight="600">Active Site Shape</text>
          {denatured ? (
            <path d="M 30 30 L 50 30 Q 56 46 66 28 L 84 30 L 84 50 L 30 50 Z" fill="#FFE4E6" stroke="#BE123C" strokeWidth="1.5" />
          ) : (
            <path d="M 30 30 L 46 30 L 56 43 L 66 30 L 84 30 L 84 50 L 30 50 Z" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.5" />
          )}
        </g>
      </svg>

      <label className="flex items-center justify-between gap-4 border-t border-black/[0.07] pt-3 text-xs font-medium text-ink">
        <span>Slide temperature (10°C – 65°C)</span>
        <input type="range" min={10} max={65} value={temp} onChange={(e) => setTemp(Number(e.target.value))} className="min-w-0 w-[46%] max-w-48 accent-ink" />
      </label>
    </div>
  );
}

/* 8. bio-ch6-plant: Animated Limiting Factors + Rising O2 Bubbles */
export function PhotosynthesisLimitingDiagram() {
  const [light, setLight] = useState(55);
  const [highCo2, setHighCo2] = useState(true);
  const cap = highCo2 ? 80 : 50;
  const rate = Math.min(cap, light * 1.15);
  const onPlateau = light * 1.15 >= cap;

  const gx = 56 + (light / 100) * 320;
  const gy = 154 - (rate / 100) * 116;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">
            Photosynthesis · model rate {+rate.toFixed(1)} bubbles/min
          </p>
          <p className="text-xs text-ink-muted">
            {onPlateau
              ? highCo2 ? "More light no longer helps. Vary temperature next to test whether it limits the rate." : "Try raising CO₂ without changing the light. A rise in rate indicates CO₂ limitation."
              : "Rising line: Light intensity is the limiting factor."}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setHighCo2((v) => !v)}
          className={cn(
            "rounded-full border px-3 py-1 text-[11px] font-semibold transition",
            highCo2 ? "border-status-pass/30 bg-status-pass-bg text-status-pass" : "border-status-warn/30 bg-status-warn-bg text-status-warn",
          )}
        >
          CO₂: {highCo2 ? "High (0.4%)" : "Low (0.04%)"}
        </button>
      </div>

      <svg viewBox="0 0 440 185" className="w-full" role="img" aria-label="Interactive photosynthesis limiting factor plateau graph">
        <line x1="56" y1="154" x2="398" y2="154" stroke="#121212" strokeWidth="1.6" />
        <line x1="56" y1="22" x2="56" y2="154" stroke="#121212" strokeWidth="1.6" />
        <text x="225" y="176" textAnchor="middle" fontSize="11" fill="#121212" fontWeight="600">Light Intensity ({light}%)</text>
        <text x="18" y="90" textAnchor="middle" fontSize="11" fill="#121212" fontWeight="600" transform="rotate(-90 18 90)">Rate (O₂ bubbles/min)</text>

        {/* Low CO2 baseline */}
        <path d="M 56 154 L 195 96 L 376 96" fill="none" stroke="#D99B38" strokeWidth={highCo2 ? "1.6" : "3"} strokeDasharray={highCo2 ? "4 3" : "none"} />
        {/* High CO2 curve */}
        <path d="M 56 154 L 278 61 L 376 61" fill="none" stroke="#69AE8E" strokeWidth={highCo2 ? "3" : "1.5"} opacity={highCo2 ? 1 : 0.45} />

        <motion.circle animate={{ cx: gx, cy: gy }} transition={{ type: "spring", stiffness: 280, damping: 24 }} r="6.5" fill="#121212" stroke="#FFFFFF" strokeWidth="2" />
      </svg>

      <label className="flex items-center justify-between gap-4 border-t border-black/[0.07] pt-2.5 text-xs font-medium text-ink">
        <span>Slide Light Intensity: {light}%</span>
        <input type="range" min={10} max={95} value={light} onChange={(e) => setLight(Number(e.target.value))} className="min-w-0 w-[46%] max-w-48 accent-ink" />
      </label>
    </div>
  );
}

/* 9. bio-ch7-human: Interactive 3-Stage Digestion Explorer */
export function HumanDigestionDiagram() {
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const stages = [
    { title: "1. Mouth", enzyme: "Salivary Amylase (pH ~7)", breakdown: "Starch → Maltose", detail: "Teeth grind food mechanically; salivary amylase begins breaking insoluble starch chains into maltose.", bg: "#DFEEE6" },
    { title: "2. Stomach", enzyme: "Pepsin + HCl (pH ~2)", breakdown: "Protein → Polypeptides", detail: "Hydrochloric acid kills bacteria AND provides optimal pH 2 for pepsin to hydrolyse proteins.", bg: "#FBF0D9" },
    { title: "3. Small Intestine & Villi", enzyme: "Lipase, trypsin and maltase", breakdown: "Glucose → blood • Fats → lymph", detail: "Bile helps neutralise acid and emulsifies fats. The epithelium covering each villus is one cell thick. Glucose and amino acids enter blood capillaries. Most absorbed fat enters lacteals. Most water is absorbed in the small intestine.", bg: "#E6E8FB" },
  ];
  const cur = stages[stage];

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-ink">Interactive 3-Stage Digestion &amp; Villi Pathway</p>
      <div className="flex flex-wrap gap-1.5">
        {stages.map((s, idx) => (
          <button
            key={s.title}
            type="button"
            onClick={() => setStage(idx as 0 | 1 | 2)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition",
              stage === idx ? "border-ink bg-ink text-surface" : "border-black/[0.08] bg-surface text-ink",
            )}
          >
            {s.title}
          </button>
        ))}
      </div>
      <motion.div
        key={stage}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[16px] border border-black/[0.08] p-4 text-xs"
        style={{ backgroundColor: cur.bg }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-semibold text-ink">{cur.enzyme}</span>
          <span className="rounded-full bg-surface px-2.5 py-0.5 font-mono font-semibold text-ink">{cur.breakdown}</span>
        </div>
        <p className="mt-2 leading-relaxed text-ink-muted">{cur.detail}</p>
      </motion.div>
    </div>
  );
}

/* 10. chem-ch3-bonding: Animated Solid Lattice vs Molten Ions */
export function IonicLatticeDiagram() {
  const [molten, setMolten] = useState(true);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">
            Ionic Conduction Switch: Fixed Solid vs Mobile Molten Ions
          </p>
          <p className="text-xs text-ink-muted">
            {molten
              ? "Molten / Aqueous: Ions break free and drift to electrodes — Bulb ON!"
              : "Solid Lattice: Strong electrostatic grip locks ions — Bulb OFF."}
          </p>
        </div>
        <div className="inline-flex rounded-full border border-black/[0.08] bg-surface p-0.5">
          <button type="button" onClick={() => setMolten(false)} className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", !molten ? "bg-ink text-surface" : "text-ink-muted")}>
            Solid NaCl
          </button>
          <button type="button" onClick={() => setMolten(true)} className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", molten ? "bg-ink text-surface" : "text-ink-muted")}>
            Molten / (aq)
          </button>
        </div>
      </div>

      <svg viewBox="0 0 440 135" className="w-full" role="img" aria-label="Animated ionic crystal solid versus flowing molten electrolyte">
        <rect x="20" y="14" width="280" height="106" rx="14" fill={molten ? "#ECF5F0" : "#F9F8F5"} stroke={molten ? "#C7DFD3" : "rgba(18,18,18,0.12)"} />
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3].map((c) => {
            const plus = (r + c) % 2 === 0;
            const bx = 62 + c * 56;
            const by = 40 + r * 28;
            return (
              <motion.g
                key={`${r}-${c}`}
                animate={molten ? { x: [0, plus ? 14 : -14, 0], y: [0, plus ? -4 : 4, 0] } : { x: 0, y: 0 }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              >
                <circle cx={bx} cy={by} r="10" fill={plus ? "#E6E8FB" : "#FBF0D9"} stroke="#121212" strokeWidth="1.2" />
                <text x={bx} y={by + 3.5} textAnchor="middle" fontSize="10" fontWeight="700" fill="#121212">{plus ? "+" : "−"}</text>
              </motion.g>
            );
          }),
        )}

        {/* Bulb status */}
        <circle cx="372" cy="54" r="24" fill={molten ? "#FEF3C7" : "#ECEAE4"} stroke={molten ? "#D99B38" : "#91908A"} strokeWidth="2" />
        <text x="372" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#121212">
          {molten ? "LIT" : "OFF"}
        </text>
        <text x="372" y="102" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={molten ? "#15803D" : "#BE123C"}>
          {molten ? "Conducts (Ions move)" : "Insulator (Fixed)"}
        </text>
      </svg>
    </div>
  );
}

/* 11. chem-ch4-formulae: Interactive Cross-Over Formula Builder */
export function IonicCrossFormulaDiagram() {
  const [pairIdx, setPairIdx] = useState(0);
  const pairs = [
    { cat: "Al³⁺", an: "SO₄²⁻", result: "Al₂(SO₄)₃", balance: "2(+3) + 3(−2) = 0" },
    { cat: "Mg²⁺", an: "NO₃⁻", result: "Mg(NO₃)₂", balance: "1(+2) + 2(−1) = 0" },
    { cat: "Ca²⁺", an: "Cl⁻", result: "CaCl₂", balance: "1(+2) + 2(−1) = 0" },
    { cat: "Fe³⁺", an: "O²⁻", result: "Fe₂O₃", balance: "2(+3) + 3(−2) = 0" },
  ];
  const cur = pairs[pairIdx];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">Interactive Ionic Cross-Over Builder</p>
        <div className="flex flex-wrap gap-1">
          {pairs.map((p, i) => (
            <button
              key={p.result}
              type="button"
              onClick={() => setPairIdx(i)}
              className={cn(
                "rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium",
                pairIdx === i ? "border-ink bg-ink text-surface" : "border-black/[0.08] bg-surface text-ink",
              )}
            >
              {p.result}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 440 112" className="w-full" role="img" aria-label="Ionic charge swap forming neutral compound formula">
        <rect x="20" y="14" width="110" height="44" rx="12" fill="#E6E8FB" stroke="#7E84E4" />
        <text x="75" y="41" textAnchor="middle" fontSize="14" fontWeight="700" fill="#121212">{cur.cat}</text>

        <rect x="158" y="14" width="118" height="44" rx="12" fill="#FBF0D9" stroke="#D99B38" />
        <text x="217" y="41" textAnchor="middle" fontSize="14" fontWeight="700" fill="#121212">{cur.an}</text>

        <line x1="92" y1="60" x2="206" y2="82" stroke="#7E84E4" strokeWidth="1.8" strokeDasharray="3 3" />
        <line x1="206" y1="60" x2="92" y2="82" stroke="#D99B38" strokeWidth="1.8" strokeDasharray="3 3" />

        <motion.g key={cur.result} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}>
          <rect x="298" y="20" width="124" height="58" rx="14" fill="#ECF5F0" stroke="#69AE8E" />
          <text x="360" y="46" textAnchor="middle" fontSize="15" fontWeight="700" fill="#121212">{cur.result}</text>
          <text x="360" y="66" textAnchor="middle" fontSize="10" fill="#15803D">{cur.balance}</text>
        </motion.g>

        <text x="148" y="102" textAnchor="middle" fontSize="10.5" fill="#5E5D59">
          Brackets around polyatomic ions only when subscript &gt; 1!
        </text>
      </svg>
    </div>
  );
}

/* 12. chem-ch5-calc: Live cm³ -> dm³ -> Moles -> Gas Volume Bridge */
export function MoleConverterDiagram() {
  const [cm3, setCm3] = useState(500);
  const [conc, setConc] = useState(0.2);
  const dm3 = cm3 / 1000;
  const moles = dm3 * conc;
  const gasDm3 = moles * 24;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">Live Mole &amp; dm³ Solution Converter</p>
          <p className="text-xs text-ink-muted">For concentration in mol/dm³, convert cm³ to dm³ first. The final box shows the volume of an equal number of moles of gas at r.t.p.</p>
        </div>
        <span className="rounded-full border border-black/[0.08] bg-surface px-3 py-1 font-mono text-xs font-semibold text-ink">
          n = {moles.toFixed(3)} mol
        </span>
      </div>

      <svg viewBox="0 0 440 112" className="w-full" role="img" aria-label="Live conversion from cubic centimetres to cubic decimetres, moles, and gas volume">
        <rect x="14" y="20" width="120" height="62" rx="14" fill="#FCE6DF" stroke="#F4D2C7" />
        <text x="74" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#121212">{cm3} cm³</text>
        <text x="74" y="66" textAnchor="middle" fontSize="10" fill="#BE123C">÷ 1000 = {dm3.toFixed(2)} dm³</text>

        <line x1="136" y1="51" x2="162" y2="51" stroke="#121212" strokeWidth="1.8" />
        <polygon points="166,51 158,47 158,55" fill="#121212" />

        <rect x="168" y="16" width="114" height="70" rx="16" fill="#121212" />
        <text x="225" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">{moles.toFixed(3)} mol</text>
        <text x="225" y="65" textAnchor="middle" fontSize="9.5" fill="rgba(255,255,255,0.75)">n = {conc.toFixed(1)} × {dm3.toFixed(2)}</text>

        <line x1="284" y1="51" x2="310" y2="51" stroke="#121212" strokeWidth="1.8" />
        <polygon points="314,51 306,47 306,55" fill="#121212" />

        <rect x="316" y="20" width="110" height="62" rx="14" fill="#ECF5F0" stroke="#C7DFD3" />
        <text x="371" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#15803D">{gasDm3.toFixed(2)} dm³ gas</text>
        <text x="371" y="66" textAnchor="middle" fontSize="10" fill="#5E5D59">1 mol per 24 dm³</text>
      </svg>

      <div className="grid gap-3 border-t border-black/[0.07] pt-2.5 sm:grid-cols-2">
        <label className="flex items-center justify-between gap-2 text-xs text-ink">
          <span>Volume: {cm3} cm³</span>
          <input type="range" min={100} max={1000} step={50} value={cm3} onChange={(e) => setCm3(Number(e.target.value))} className="w-32 accent-ink" />
        </label>
        <label className="flex items-center justify-between gap-2 text-xs text-ink">
          <span>Conc c: {conc.toFixed(1)} mol/dm³</span>
          <input type="range" min={0.1} max={2.0} step={0.1} value={conc} onChange={(e) => setConc(Number(e.target.value))} className="w-32 accent-ink" />
        </label>
      </div>
    </div>
  );
}

/* 13. comb-c34-chem: Animated C4 Electrolysis Cell Simulator */
export function ElectrolysisCellDiagram() {
  const [powerOn, setPowerOn] = useState(true);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">
            Animated C4 Electrolysis Simulator (Molten PbBr₂)
          </p>
          <p className="text-xs text-ink-muted">
            PANIC: Positive Anode (attracts Br⁻) · Negative Is Cathode (attracts Pb²⁺).
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPowerOn((v) => !v)}
          className={cn(
            "rounded-full border px-3 py-1 text-[11px] font-semibold transition",
            powerOn ? "border-ink bg-ink text-surface" : "border-black/[0.08] bg-surface text-ink",
          )}
        >
          DC Power: {powerOn ? "ON" : "OFF"}
        </button>
      </div>

      <svg viewBox="0 0 440 155" className="w-full" role="img" aria-label="Animated electrolysis cell moving Pb2+ ions to cathode and Br- ions to anode">
        <line x1="120" y1="20" x2="205" y2="20" stroke="#121212" strokeWidth="2" />
        <line x1="235" y1="20" x2="320" y2="20" stroke="#121212" strokeWidth="2" />
        <line x1="205" y1="10" x2="205" y2="30" stroke="#BE123C" strokeWidth="3" />
        <line x1="235" y1="14" x2="235" y2="26" stroke="#15803D" strokeWidth="3" />
        <text x="190" y="16" fontSize="11" fontWeight="700" fill="#BE123C">+</text>
        <text x="246" y="16" fontSize="11" fontWeight="700" fill="#15803D">−</text>

        <rect x="75" y="48" width="290" height="92" rx="14" fill="#F9F8F5" stroke="#121212" strokeWidth="1.6" />
        <rect x="77" y="70" width="286" height="68" rx="12" fill="#E6E8FB" opacity="0.5" />
        <rect x="114" y="20" width="14" height="96" rx="4" fill="#BE123C" opacity="0.85" />
        <rect x="312" y="20" width="14" height="96" rx="4" fill="#15803D" opacity="0.85" />

        {/* Animated migrating ions */}
        <motion.g
          animate={powerOn ? { x: [0, -32, 0] } : { x: 0 }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <circle cx="195" cy="92" r="11" fill="#FBF0D9" stroke="#BE123C" strokeWidth="1.4" />
          <text x="195" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#121212">Br⁻</text>
        </motion.g>

        <motion.g
          animate={powerOn ? { x: [0, 32, 0] } : { x: 0 }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <circle cx="245" cy="92" r="11" fill="#E6E8FB" stroke="#15803D" strokeWidth="1.4" />
          <text x="245" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#121212">Pb²⁺</text>
        </motion.g>

        <text x="121" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#BE123C">Anode (+) → Br₂ gas</text>
        <text x="319" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#15803D">Cathode (−) → Lead</text>
      </svg>
    </div>
  );
}
