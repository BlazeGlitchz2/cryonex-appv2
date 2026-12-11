"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const SUPPORTED_DIAGRAMS = new Set<string>([
  "phys-ch4-moments",
  "phys-ch5-matter",
  "phys-ch6-energy",
  "phys-ch8-workpower",
  "comb-p2-work",
  "bio-ch5-enzymes",
  "bio-ch6-plant",
  "bio-ch7-human",
  "chem-ch3-bonding",
  "comb-c34-chem",
  "math-ch3-angles",
  "math-ch3-circles",
  "ict-ch18-db",
  "bus-ch6-org",
]);

export function hasLessonDiagram(objectiveId: string): boolean {
  return SUPPORTED_DIAGRAMS.has(objectiveId);
}

function MomentsInteractiveDiagram() {
  const [leftForce, setLeftForce] = useState(6);
  const [leftDist, setLeftDist] = useState(4);
  const [rightForce, setRightForce] = useState(8);
  const [rightDist, setRightDist] = useState(3);

  const acw = leftForce * leftDist;
  const cw = rightForce * rightDist;
  const diff = cw - acw;
  const balanced = diff === 0;
  const tiltDeg = Math.max(-11, Math.min(11, diff * 0.45));

  const leftPx = 220 - leftDist * 30;
  const rightPx = 220 + rightDist * 30;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">
            Interactive Principle of Moments Beam
          </p>
          <p className="text-xs text-ink-muted">
            Adjust forces and perpendicular distances to balance the pivot.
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

      <svg viewBox="0 0 440 165" className="w-full overflow-visible" role="img" aria-label="Interactive pivoted beam showing anticlockwise and clockwise moments">
        {/* Ground baseline */}
        <line x1="30" y1="142" x2="410" y2="142" stroke="rgba(18,18,18,0.12)" strokeWidth="1.5" />
        {/* Pivot triangle */}
        <polygon points="220,96 204,142 236,142" fill="#ECEAE4" stroke="#121212" strokeWidth="1.75" strokeLinejoin="round" />
        <text x="220" y="157" textAnchor="middle" fontSize="11" fill="#5E5D59" fontWeight="600">
          Pivot
        </text>

        {/* Rotating beam group */}
        <g transform={`rotate(${tiltDeg} 220 96)`} style={{ transition: "transform 220ms ease-out" }}>
          <rect x="44" y="88" width="352" height="10" rx="5" fill="#FFFFFF" stroke="#121212" strokeWidth="1.75" />
          <circle cx="220" cy="93" r="3.5" fill="#121212" />

          {/* Distance ticks */}
          <line x1={leftPx} y1="78" x2="220" y2="78" stroke="#7E84E4" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x={(leftPx + 220) / 2} y="72" textAnchor="middle" fontSize="10.5" fill="#5E5D59" fontWeight="600">
            d₁ = {leftDist} m
          </text>

          <line x1="220" y1="78" x2={rightPx} y2="78" stroke="#DF8976" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x={(rightPx + 220) / 2} y="72" textAnchor="middle" fontSize="10.5" fill="#5E5D59" fontWeight="600">
            d₂ = {rightDist} m
          </text>

          {/* Left Force arrow */}
          <line x1={leftPx} y1="24" x2={leftPx} y2="85" stroke="#7E84E4" strokeWidth="2.5" />
          <polygon points={`${leftPx},88 ${leftPx - 5},77 ${leftPx + 5},77`} fill="#7E84E4" />
          <rect x={leftPx - 28} y="4" width="56" height="22" rx="11" fill="#E6E8FB" stroke="#7E84E4" strokeWidth="1.2" />
          <text x={leftPx} y="19" textAnchor="middle" fontSize="11" fill="#121212" fontWeight="700">
            {leftForce} N
          </text>

          {/* Right Force arrow */}
          <line x1={rightPx} y1="24" x2={rightPx} y2="85" stroke="#DF8976" strokeWidth="2.5" />
          <polygon points={`${rightPx},88 ${rightPx - 5},77 ${rightPx + 5},77`} fill="#DF8976" />
          <rect x={rightPx - 28} y="4" width="56" height="22" rx="11" fill="#FCE6DF" stroke="#DF8976" strokeWidth="1.2" />
          <text x={rightPx} y="19" textAnchor="middle" fontSize="11" fill="#121212" fontWeight="700">
            {rightForce} N
          </text>
        </g>
      </svg>

      <div className="grid gap-3 border-t border-black/[0.07] pt-3 sm:grid-cols-2">
        <div className="space-y-2 rounded-[16px] bg-physics-bg/45 p-3">
          <div className="flex items-center justify-between text-xs font-semibold text-ink">
            <span>Anticlockwise Moment</span>
            <span className="font-mono">{acw} N m</span>
          </div>
          <label className="flex items-center justify-between gap-3 text-[11px] text-ink-muted">
            <span>Left Force: {leftForce} N</span>
            <input
              type="range"
              min={2}
              max={12}
              value={leftForce}
              onChange={(e) => setLeftForce(Number(e.target.value))}
              className="w-28 accent-ink"
            />
          </label>
          <label className="flex items-center justify-between gap-3 text-[11px] text-ink-muted">
            <span>Distance d₁: {leftDist} m</span>
            <input
              type="range"
              min={1}
              max={5}
              value={leftDist}
              onChange={(e) => setLeftDist(Number(e.target.value))}
              className="w-28 accent-ink"
            />
          </label>
        </div>

        <div className="space-y-2 rounded-[16px] bg-math-bg/45 p-3">
          <div className="flex items-center justify-between text-xs font-semibold text-ink">
            <span>Clockwise Moment</span>
            <span className="font-mono">{cw} N m</span>
          </div>
          <label className="flex items-center justify-between gap-3 text-[11px] text-ink-muted">
            <span>Right Force: {rightForce} N</span>
            <input
              type="range"
              min={2}
              max={12}
              value={rightForce}
              onChange={(e) => setRightForce(Number(e.target.value))}
              className="w-28 accent-ink"
            />
          </label>
          <label className="flex items-center justify-between gap-3 text-[11px] text-ink-muted">
            <span>Distance d₂: {rightDist} m</span>
            <input
              type="range"
              min={1}
              max={5}
              value={rightDist}
              onChange={(e) => setRightDist(Number(e.target.value))}
              className="w-28 accent-ink"
            />
          </label>
        </div>
      </div>
    </div>
  );
}

function HookesLawDiagram() {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-ink">
        Hooke&apos;s Law: Force–Extension Graph &amp; Limit of Proportionality
      </p>
      <svg viewBox="0 0 440 205" className="w-full" role="img" aria-label="Force against extension graph showing straight line up to limit of proportionality">
        {/* Axes */}
        <line x1="56" y1="168" x2="404" y2="168" stroke="#121212" strokeWidth="1.75" />
        <line x1="56" y1="20" x2="56" y2="168" stroke="#121212" strokeWidth="1.75" />
        <text x="230" y="192" textAnchor="middle" fontSize="11.5" fill="#121212" fontWeight="600">
          Extension x (m or cm)
        </text>
        <text x="18" y="96" textAnchor="middle" fontSize="11.5" fill="#121212" fontWeight="600" transform="rotate(-90 18 96)">
          Force F (N)
        </text>

        {/* Linear region */}
        <line x1="56" y1="168" x2="266" y2="54" stroke="#7E84E4" strokeWidth="3" strokeLinecap="round" />
        {/* Gradient triangle */}
        <polyline points="126,130 196,130 196,92" fill="none" stroke="rgba(18,18,18,0.4)" strokeWidth="1.25" strokeDasharray="3 3" />
        <text x="162" y="144" textAnchor="middle" fontSize="10.5" fill="#5E5D59">Δx</text>
        <text x="210" y="114" fontSize="10.5" fill="#5E5D59">ΔF</text>
        <text x="118" y="64" fontSize="11" fill="#121212" fontWeight="600">
          Straight line through (0, 0): F = kx
        </text>

        {/* Non-linear region beyond limit */}
        <path d="M 266 54 Q 325 26 384 22" fill="none" stroke="#BE123C" strokeWidth="2.8" strokeDasharray="5 3" />
        <circle cx="266" cy="54" r="5" fill="#FFFFFF" stroke="#BE123C" strokeWidth="2.5" />
        <line x1="266" y1="54" x2="266" y2="168" stroke="rgba(190,18,60,0.28)" strokeWidth="1.25" strokeDasharray="3 3" />

        <rect x="278" y="68" width="144" height="44" rx="10" fill="#FFE4E6" stroke="rgba(190,18,60,0.2)" />
        <text x="288" y="86" fontSize="10.5" fill="#BE123C" fontWeight="700">Limit of Proportionality</text>
        <text x="288" y="101" fontSize="10" fill="#5E5D59">Permanent deformation starts</text>
      </svg>
    </div>
  );
}

function SankeyEnergyDiagram() {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-ink">
        Energy Efficiency &amp; Sankey Conservation Flow
      </p>
      <svg viewBox="0 0 440 165" className="w-full" role="img" aria-label="Sankey energy transfer diagram showing 100 J input splitting into 65 J useful and 35 J wasted thermal energy">
        {/* Input */}
        <rect x="26" y="42" width="130" height="72" rx="10" fill="#E6E8FB" stroke="#7E84E4" strokeWidth="1.5" />
        <text x="91" y="74" textAnchor="middle" fontSize="12" fill="#121212" fontWeight="700">100 J Input</text>
        <text x="91" y="92" textAnchor="middle" fontSize="10.5" fill="#5E5D59">Total Electrical</text>

        {/* Useful branch */}
        <path d="M 156 42 L 245 42 C 275 42 290 28 320 28 L 414 28 L 414 74 L 320 74 C 290 74 275 88 245 88 L 156 88 Z" fill="#DCFCE7" stroke="#69AE8E" strokeWidth="1.5" />
        <text x="342" y="48" textAnchor="middle" fontSize="11.5" fill="#15803D" fontWeight="700">65 J Useful Light</text>
        <text x="342" y="63" textAnchor="middle" fontSize="10" fill="#121212">Efficiency = 65%</text>

        {/* Wasted branch */}
        <path d="M 156 88 L 236 88 C 266 88 282 110 310 118 L 368 118 L 368 148 L 302 148 C 270 148 256 114 226 114 L 156 114 Z" fill="#FFE4E6" stroke="#DF8976" strokeWidth="1.5" />
        <text x="315" y="137" textAnchor="middle" fontSize="11" fill="#BE123C" fontWeight="700">35 J Wasted Thermal</text>
      </svg>
    </div>
  );
}

function WorkDoneDiagram() {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-ink">
        Work Done: Force Must Act Along Direction of Motion (W = F × d)
      </p>
      <svg viewBox="0 0 440 145" className="w-full" role="img" aria-label="Block moved distance d by horizontal force F doing work W equals F times d">
        <line x1="30" y1="108" x2="410" y2="108" stroke="#121212" strokeWidth="1.5" />
        {/* Initial block */}
        <rect x="64" y="64" width="60" height="44" rx="8" fill="#E6E8FB" stroke="#7E84E4" strokeWidth="1.75" />
        <text x="94" y="90" textAnchor="middle" fontSize="11" fill="#121212" fontWeight="700">Start</text>
        {/* Force arrow */}
        <line x1="124" y1="86" x2="188" y2="86" stroke="#121212" strokeWidth="2.5" />
        <polygon points="192,86 181,81 181,91" fill="#121212" />
        <text x="156" y="76" textAnchor="middle" fontSize="11" fill="#121212" fontWeight="700">Force F (N)</text>

        {/* Ghost end block */}
        <rect x="292" y="64" width="60" height="44" rx="8" fill="#FFFFFF" stroke="#121212" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="322" y="90" textAnchor="middle" fontSize="11" fill="#5E5D59" fontWeight="600">End</text>

        {/* Distance brace */}
        <line x1="94" y1="126" x2="322" y2="126" stroke="#7E84E4" strokeWidth="2" />
        <line x1="94" y1="120" x2="94" y2="132" stroke="#7E84E4" strokeWidth="2" />
        <line x1="322" y1="120" x2="322" y2="132" stroke="#7E84E4" strokeWidth="2" />
        <text x="208" y="140" textAnchor="middle" fontSize="11" fill="#121212" fontWeight="600">
          Distance moved d (in metres, parallel to F)
        </text>
      </svg>
    </div>
  );
}

function EnzymeTemperatureDiagram() {
  const [temp, setTemp] = useState(37);
  const denatured = temp >= 50;
  const activeState =
    temp < 25
      ? "Low kinetic energy — few enzyme-substrate collisions"
      : temp <= 42
        ? "Optimum (~37°C) — maximum successful collisions per second"
        : !denatured
          ? "Active site vibrating — rate dropping rapidly"
          : "Denatured (>50°C) — active site permanently changed shape!";

  // Compute dot y along stylized bell-asymmetric curve (10..65 C)
  const x = 56 + ((temp - 10) / 55) * 320;
  const norm = temp <= 37 ? (temp - 10) / 27 : 1 - Math.pow((temp - 37) / 23, 1.45);
  const clamped = Math.max(0, Math.min(1, norm));
  const y = 152 - clamped * 112;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">
            Interactive Enzyme Activity &amp; Denaturation Curve
          </p>
          <p className="text-xs text-ink-muted">{activeState}</p>
        </div>
        <span
          className={cn(
            "rounded-full border px-3 py-1 font-mono text-xs font-semibold",
            denatured
              ? "border-status-fail/25 bg-status-fail-bg text-status-fail"
              : temp >= 33 && temp <= 42
                ? "border-status-pass/25 bg-status-pass-bg text-status-pass"
                : "border-black/[0.08] bg-surface text-ink",
          )}
        >
          {temp}°C
        </span>
      </div>

      <svg viewBox="0 0 440 185" className="w-full" role="img" aria-label="Enzyme reaction rate vs temperature curve showing optimum at 37 C and denaturation above 50 C">
        <line x1="56" y1="154" x2="395" y2="154" stroke="#121212" strokeWidth="1.6" />
        <line x1="56" y1="22" x2="56" y2="154" stroke="#121212" strokeWidth="1.6" />
        <text x="225" y="176" textAnchor="middle" fontSize="11" fill="#121212" fontWeight="600">
          Temperature (°C)
        </text>
        <text x="20" y="90" textAnchor="middle" fontSize="11" fill="#121212" fontWeight="600" transform="rotate(-90 20 90)">
          Reaction Rate
        </text>

        {/* Curve */}
        <path
          d="M 56 150 Q 145 128 214 40 Q 252 40 296 152 L 376 152"
          fill="none"
          stroke="#69AE8E"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Optimum guide */}
        <line x1="214" y1="40" x2="214" y2="154" stroke="rgba(21,128,61,0.3)" strokeDasharray="3 3" />
        <text x="214" y="28" textAnchor="middle" fontSize="10" fill="#15803D" fontWeight="700">
          Optimum ~37°C
        </text>

        {/* Live marker */}
        <circle cx={x} cy={y} r="6.5" fill={denatured ? "#BE123C" : "#121212"} stroke="#FFFFFF" strokeWidth="2" />

        {/* Lock & key mini box */}
        <g transform="translate(310, 26)">
          <rect x="0" y="0" width="112" height="62" rx="12" fill="#F9F8F5" stroke="rgba(18,18,18,0.08)" />
          <text x="56" y="16" textAnchor="middle" fontSize="9.5" fill="#5E5D59" fontWeight="600">
            Active Site Shape
          </text>
          {denatured ? (
            <path d="M 30 30 L 50 30 Q 56 46 66 28 L 84 30 L 84 50 L 30 50 Z" fill="#FFE4E6" stroke="#BE123C" strokeWidth="1.5" />
          ) : (
            <path d="M 30 30 L 46 30 L 56 43 L 66 30 L 84 30 L 84 50 L 30 50 Z" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.5" />
          )}
        </g>
      </svg>

      <label className="flex items-center justify-between gap-4 border-t border-black/[0.07] pt-3 text-xs font-medium text-ink">
        <span>Slide temperature (10°C – 65°C)</span>
        <input
          type="range"
          min={10}
          max={65}
          value={temp}
          onChange={(e) => setTemp(Number(e.target.value))}
          className="w-48 accent-ink"
        />
      </label>
    </div>
  );
}

function PhotosynthesisLimitingDiagram() {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-ink">
        Limiting Factors Graph: Why Rate Plateaus
      </p>
      <svg viewBox="0 0 440 185" className="w-full" role="img" aria-label="Photosynthesis rate increases linearly with light intensity then plateaus when CO2 or temperature becomes limiting">
        <line x1="56" y1="154" x2="398" y2="154" stroke="#121212" strokeWidth="1.6" />
        <line x1="56" y1="22" x2="56" y2="154" stroke="#121212" strokeWidth="1.6" />
        <text x="225" y="176" textAnchor="middle" fontSize="11" fill="#121212" fontWeight="600">
          Light Intensity
        </text>
        <text x="18" y="90" textAnchor="middle" fontSize="11" fill="#121212" fontWeight="600" transform="rotate(-90 18 90)">
          Rate of Photosynthesis
        </text>
        <path d="M 56 154 L 220 56 L 384 56" fill="none" stroke="#69AE8E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="220" y1="56" x2="220" y2="154" stroke="rgba(18,18,18,0.22)" strokeDasharray="3 3" />
        <text x="128" y="90" fontSize="10.5" fill="#15803D" fontWeight="700" transform="rotate(-30 128 90)">
          Light is limiting
        </text>
        <text x="302" y="44" textAnchor="middle" fontSize="10.5" fill="#B45309" fontWeight="700">
          Plateau: CO₂ or Temp is limiting
        </text>
      </svg>
    </div>
  );
}

function HumanDigestionDiagram() {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-ink">
        Digestive Enzymes &amp; Villi Absorption Map
      </p>
      <svg viewBox="0 0 440 135" className="w-full" role="img" aria-label="Three stages of human chemical digestion: mouth amylase, stomach pepsin and hydrochloric acid, small intestine lipase, bile and villi">
        <rect x="14" y="20" width="125" height="92" rx="14" fill="#DFEEE6" stroke="#C7DFD3" strokeWidth="1.5" />
        <text x="76" y="42" textAnchor="middle" fontSize="11.5" fill="#121212" fontWeight="700">1. Mouth</text>
        <text x="76" y="61" textAnchor="middle" fontSize="10" fill="#5E5D59">Salivary Amylase</text>
        <text x="76" y="77" textAnchor="middle" fontSize="10" fill="#15803D" fontWeight="600">Starch → Maltose</text>
        <text x="76" y="96" textAnchor="middle" fontSize="9.5" fill="#5E5D59">pH ~7</text>

        <line x1="142" y1="66" x2="154" y2="66" stroke="#121212" strokeWidth="1.75" />
        <polygon points="158,66 151,62 151,70" fill="#121212" />

        <rect x="158" y="20" width="125" height="92" rx="14" fill="#FBF0D9" stroke="#EEDCB4" strokeWidth="1.5" />
        <text x="220" y="42" textAnchor="middle" fontSize="11.5" fill="#121212" fontWeight="700">2. Stomach</text>
        <text x="220" y="61" textAnchor="middle" fontSize="10" fill="#5E5D59">Pepsin + HCl (pH 2)</text>
        <text x="220" y="77" textAnchor="middle" fontSize="10" fill="#B45309" fontWeight="600">Protein → Peptides</text>
        <text x="220" y="96" textAnchor="middle" fontSize="9.5" fill="#5E5D59">HCl kills bacteria</text>

        <line x1="286" y1="66" x2="298" y2="66" stroke="#121212" strokeWidth="1.75" />
        <polygon points="302,66 295,62 295,70" fill="#121212" />

        <rect x="302" y="20" width="125" height="92" rx="14" fill="#E6E8FB" stroke="#D4D7F5" strokeWidth="1.5" />
        <text x="364" y="42" textAnchor="middle" fontSize="11.5" fill="#121212" fontWeight="700">3. Small Intestine</text>
        <text x="364" y="61" textAnchor="middle" fontSize="10" fill="#5E5D59">Bile emulsifies fats</text>
        <text x="364" y="77" textAnchor="middle" fontSize="10" fill="#121212" fontWeight="600">Villi absorb nutrients</text>
        <text x="364" y="96" textAnchor="middle" fontSize="9.5" fill="#5E5D59">1-cell wall + capillaries</text>
      </svg>
    </div>
  );
}

function IonicLatticeDiagram() {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-ink">
        Why Ionic Compounds Conduct Only When Molten or Aqueous
      </p>
      <svg viewBox="0 0 440 155" className="w-full" role="img" aria-label="Comparison between fixed ions in solid lattice versus mobile ions when molten or dissolved in water">
        {/* Solid box */}
        <rect x="16" y="16" width="192" height="122" rx="16" fill="#F9F8F5" stroke="rgba(18,18,18,0.1)" />
        <text x="112" y="36" textAnchor="middle" fontSize="11.5" fill="#BE123C" fontWeight="700">Solid: Does NOT Conduct</text>
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3].map((c) => {
            const plus = (r + c) % 2 === 0;
            return (
              <g key={`${r}-${c}`} transform={`translate(${54 + c * 38}, ${56 + r * 28})`}>
                <circle r="10" fill={plus ? "#E6E8FB" : "#FBF0D9"} stroke="#121212" strokeWidth="1.2" />
                <text y="3.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="#121212">
                  {plus ? "+" : "−"}
                </text>
              </g>
            );
          }),
        )}

        {/* Molten/Aq box */}
        <rect x="232" y="16" width="192" height="122" rx="16" fill="#ECF5F0" stroke="#C7DFD3" />
        <text x="328" y="36" textAnchor="middle" fontSize="11.5" fill="#15803D" fontWeight="700">Molten / (aq): Conducts</text>
        <g transform="translate(268, 66)">
          <circle r="11" fill="#E6E8FB" stroke="#121212" strokeWidth="1.2" />
          <text y="3.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="#121212">+</text>
          <line x1="14" y1="0" x2="36" y2="0" stroke="#15803D" strokeWidth="1.8" />
          <polygon points="40,0 32,-4 32,4" fill="#15803D" />
        </g>
        <g transform="translate(382, 104)">
          <circle r="11" fill="#FBF0D9" stroke="#121212" strokeWidth="1.2" />
          <text y="3.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="#121212">−</text>
          <line x1="-14" y1="0" x2="-36" y2="0" stroke="#15803D" strokeWidth="1.8" />
          <polygon points="-40,0 -32,-4 -32,4" fill="#15803D" />
        </g>
        <text x="328" y="128" textAnchor="middle" fontSize="10" fill="#121212">
          Ions are free to move &amp; carry charge
        </text>
      </svg>
    </div>
  );
}

function ParallelAnglesDiagram() {
  const [rule, setRule] = useState<"Z" | "F" | "C">("Z");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">
            Parallel Line Angle Rules (Exact Examiner Reasons)
          </p>
          <p className="text-xs text-ink-muted">
            {rule === "Z"
              ? "Alternate angles (Z-shape) inside parallel lines are EQUAL."
              : rule === "F"
                ? "Corresponding angles (F-shape) in matching corners are EQUAL."
                : "Co-interior / Allied angles (C-shape) add up to 180°."}
          </p>
        </div>

        <div className="inline-flex rounded-full border border-black/[0.08] bg-surface p-0.5">
          {(
            [
              { id: "Z", label: "Alternate (Z)" },
              { id: "F", label: "Corresponding (F)" },
              { id: "C", label: "Co-interior (C)" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setRule(tab.id)}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] font-medium transition",
                rule === tab.id ? "bg-ink text-surface" : "text-ink-muted hover:text-ink",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 440 165" className="w-full" role="img" aria-label="Parallel lines cut by a transversal illustrating alternate, corresponding, and co-interior angles">
        {/* Parallel lines */}
        <line x1="60" y1="48" x2="380" y2="48" stroke="#121212" strokeWidth="2" />
        <line x1="60" y1="122" x2="380" y2="122" stroke="#121212" strokeWidth="2" />
        {/* Parallel arrows */}
        <polyline points="92,43 102,48 92,53" fill="none" stroke="#121212" strokeWidth="1.75" />
        <polyline points="92,117 102,122 92,127" fill="none" stroke="#121212" strokeWidth="1.75" />

        {/* Transversal */}
        <line x1="275" y1="14" x2="155" y2="154" stroke="#121212" strokeWidth="2" />

        {rule === "Z" ? (
          <>
            <polyline points="152,48 246,48 182,122 288,122" fill="none" stroke="#7E84E4" strokeWidth="4" opacity="0.55" />
            <text x="218" y="66" fontSize="12" fill="#121212" fontWeight="700">x</text>
            <text x="206" y="114" fontSize="12" fill="#121212" fontWeight="700">x (equal)</text>
          </>
        ) : null}

        {rule === "F" ? (
          <>
            <polyline points="325,48 246,48 182,122 290,122" fill="none" stroke="#DF8976" strokeWidth="4" opacity="0.55" />
            <text x="256" y="66" fontSize="12" fill="#121212" fontWeight="700">y</text>
            <text x="196" y="140" fontSize="12" fill="#121212" fontWeight="700">y (equal)</text>
          </>
        ) : null}

        {rule === "C" ? (
          <>
            <polyline points="328,48 246,48 182,122 290,122" fill="none" stroke="#69AE8E" strokeWidth="4" opacity="0.55" />
            <text x="242" y="68" fontSize="12" fill="#121212" fontWeight="700">a</text>
            <text x="206" y="114" fontSize="12" fill="#121212" fontWeight="700">b (a + b = 180°)</text>
          </>
        ) : null}
      </svg>
    </div>
  );
}

function CircleSectorDiagram() {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-ink">
        Arc Length &amp; Sector Area Fraction (θ / 360°)
      </p>
      <svg viewBox="0 0 440 165" className="w-full" role="img" aria-label="Circle sector showing angle theta, radius r, arc length, and sector area formulas">
        <circle cx="135" cy="84" r="62" fill="#F9F8F5" stroke="rgba(18,18,18,0.2)" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M 135 84 L 197 84 A 62 62 0 0 0 166 30 Z" fill="#FCE6DF" stroke="#DF8976" strokeWidth="2.5" />
        <text x="155" y="75" fontSize="11.5" fill="#121212" fontWeight="700">θ</text>
        <text x="166" y="99" fontSize="11" fill="#121212" fontWeight="600">r</text>

        <text x="235" y="54" fontSize="11.5" fill="#121212" fontWeight="700">Arc Length = (θ / 360) × 2πr</text>
        <text x="235" y="84" fontSize="11.5" fill="#121212" fontWeight="700">Sector Area = (θ / 360) × πr²</text>
        <text x="235" y="114" fontSize="10.5" fill="#BE123C" fontWeight="600">
          Perimeter = Arc + r + r (don&apos;t forget the two radii!)
        </text>
      </svg>
    </div>
  );
}

function DatabaseErDiagram() {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-ink">
        1-to-Many Relational Database: Primary Key (PK) &amp; Foreign Key (FK)
      </p>
      <svg viewBox="0 0 440 140" className="w-full" role="img" aria-label="One-to-many entity relationship diagram linking Students StudentID PK to ExamScores StudentID FK">
        <rect x="20" y="20" width="160" height="100" rx="14" fill="#E6E8FB" stroke="#D4D7F5" strokeWidth="1.5" />
        <text x="100" y="42" textAnchor="middle" fontSize="12" fill="#121212" fontWeight="700">Students</text>
        <line x1="20" y1="52" x2="180" y2="52" stroke="#D4D7F5" />
        <text x="34" y="72" fontSize="11" fill="#121212" fontWeight="700">PK  StudentID (Text)</text>
        <text x="34" y="92" fontSize="10.5" fill="#5E5D59">FullName (Text)</text>
        <text x="34" y="108" fontSize="10.5" fill="#5E5D59">Section (Text)</text>

        {/* 1 to many link */}
        <line x1="180" y1="70" x2="260" y2="70" stroke="#121212" strokeWidth="2" />
        <text x="192" y="62" fontSize="11" fill="#121212" fontWeight="700">1</text>
        <polyline points="246,62 260,70 246,78" fill="none" stroke="#121212" strokeWidth="2" />
        <text x="234" y="62" fontSize="11" fill="#121212" fontWeight="700">∞</text>

        <rect x="260" y="20" width="162" height="100" rx="14" fill="#FFFFFF" stroke="rgba(18,18,18,0.12)" strokeWidth="1.5" />
        <text x="341" y="42" textAnchor="middle" fontSize="12" fill="#121212" fontWeight="700">ExamScores</text>
        <line x1="260" y1="52" x2="422" y2="52" stroke="rgba(18,18,18,0.1)" />
        <text x="274" y="72" fontSize="11" fill="#121212" fontWeight="700">PK  ScoreID (Auto)</text>
        <text x="274" y="92" fontSize="10.5" fill="#7E84E4" fontWeight="700">FK  StudentID (Text)</text>
        <text x="274" y="108" fontSize="10.5" fill="#5E5D59">Mark (Integer)</text>
      </svg>
    </div>
  );
}

function OrgStructureDiagram() {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-ink">
        Span of Control &amp; Chain of Command Comparison
      </p>
      <svg viewBox="0 0 440 140" className="w-full" role="img" aria-label="Tall hierarchy versus flat hierarchy comparison showing chain of command and span of control">
        <rect x="16" y="14" width="194" height="114" rx="14" fill="#F9F8F5" stroke="rgba(18,18,18,0.08)" />
        <text x="113" y="34" textAnchor="middle" fontSize="11" fill="#121212" fontWeight="700">Tall Hierarchy (Long Chain)</text>
        <rect x="93" y="44" width="40" height="14" rx="7" fill="#121212" />
        <line x1="113" y1="58" x2="113" y2="70" stroke="#121212" strokeWidth="1.5" />
        <rect x="85" y="70" width="56" height="14" rx="7" fill="#E6E8FB" stroke="#7E84E4" />
        <line x1="113" y1="84" x2="113" y2="96" stroke="#121212" strokeWidth="1.5" />
        <rect x="65" y="96" width="96" height="14" rx="7" fill="#FBF0D9" stroke="#D99B38" />
        <text x="113" y="122" textAnchor="middle" fontSize="9.5" fill="#5E5D59">Narrow span · slower communication</text>

        <rect x="230" y="14" width="194" height="114" rx="14" fill="#ECF5F0" stroke="#C7DFD3" />
        <text x="327" y="34" textAnchor="middle" fontSize="11" fill="#121212" fontWeight="700">Flat Structure (Short Chain)</text>
        <rect x="307" y="48" width="40" height="14" rx="7" fill="#121212" />
        <line x1="327" y1="62" x2="327" y2="78" stroke="#121212" strokeWidth="1.5" />
        <line x1="256" y1="78" x2="398" y2="78" stroke="#121212" strokeWidth="1.5" />
        {[256, 303, 350, 398].map((cx) => (
          <g key={cx}>
            <line x1={cx} y1="78" x2={cx} y2="92" stroke="#121212" strokeWidth="1.5" />
            <circle cx={cx} cy="98" r="7" fill="#FFFFFF" stroke="#69AE8E" strokeWidth="2" />
          </g>
        ))}
        <text x="327" y="122" textAnchor="middle" fontSize="9.5" fill="#15803D" fontWeight="600">Wide span · faster decisions &amp; delegation</text>
      </svg>
    </div>
  );
}

export default function LessonDiagram({ objectiveId }: { objectiveId: string }) {
  if (!hasLessonDiagram(objectiveId)) return null;

  return (
    <figure className="rounded-[20px] border border-black/[0.08] bg-surface-subtle p-4 sm:p-5">
      {objectiveId === "phys-ch4-moments" ? <MomentsInteractiveDiagram /> : null}
      {objectiveId === "phys-ch5-matter" ? <HookesLawDiagram /> : null}
      {objectiveId === "phys-ch6-energy" ? <SankeyEnergyDiagram /> : null}
      {objectiveId === "phys-ch8-workpower" || objectiveId === "comb-p2-work" ? (
        <WorkDoneDiagram />
      ) : null}
      {objectiveId === "bio-ch5-enzymes" ? <EnzymeTemperatureDiagram /> : null}
      {objectiveId === "bio-ch6-plant" ? <PhotosynthesisLimitingDiagram /> : null}
      {objectiveId === "bio-ch7-human" ? <HumanDigestionDiagram /> : null}
      {objectiveId === "chem-ch3-bonding" || objectiveId === "comb-c34-chem" ? (
        <IonicLatticeDiagram />
      ) : null}
      {objectiveId === "math-ch3-angles" ? <ParallelAnglesDiagram /> : null}
      {objectiveId === "math-ch3-circles" ? <CircleSectorDiagram /> : null}
      {objectiveId === "ict-ch18-db" ? <DatabaseErDiagram /> : null}
      {objectiveId === "bus-ch6-org" ? <OrgStructureDiagram /> : null}
    </figure>
  );
}
