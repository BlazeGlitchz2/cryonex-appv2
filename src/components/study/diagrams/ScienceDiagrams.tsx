"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const leftInk = "var(--lab-left)", rightInk = "var(--lab-right)";

function Dial({ name, value, unit, min, max, step = 1, onChange }: {
  name: string; value: number; unit: string; min: number; max: number; step?: number; onChange: (value: number) => void;
}) {
  return <label className="lab-dial">
    <span>{name}</span>
    <input type="range" min={min} max={max} step={step} value={value} aria-label={name}
      aria-valuetext={value + " " + unit} onChange={e => onChange(e.currentTarget.valueAsNumber)} />
    <b>{value} {unit}</b>
  </label>;
}

function Lab({ title, intro, reset, children }: {
  title: string; intro: string; reset: () => void; children: React.ReactNode;
}) {
  return <div className="physics-lab">
    <div className="lab-heading">
      <h3>{title}</h3>
      <button type="button" onClick={reset}><RotateCcw size={15} aria-hidden /> Reset</button>
    </div>
    <p>{intro}</p>
    <div className="lab-paper">{children}</div>
  </div>;
}

/* 1. phys-ch4-moments: Spring-tilting Balanced Beam */
export function MomentsInteractiveDiagram() {
  const [leftForce, setLeftForce] = useState(6);
  const [leftDist, setLeftDist] = useState(4);
  const [rightForce, setRightForce] = useState(8);
  const [rightDist, setRightDist] = useState(3);
  const acw = leftForce * leftDist;
  const cw = rightForce * rightDist;
  const diff = cw - acw;
  // Show the instant before release: vertical forces and horizontal lever arms.
  // Tilting the entire SVG would rotate gravity and change both moment arms.
  const arms = [
    { side: "Left", force: leftForce, distance: leftDist, changeForce: setLeftForce, changeDistance: setLeftDist, color: leftInk, direction: -1 },
    { side: "Right", force: rightForce, distance: rightDist, changeForce: setRightForce, changeDistance: setRightDist, color: rightInk, direction: 1 },
  ];
  return <Lab title="Can a lighter weight tip the beam?" reset={() => {
    setLeftForce(6); setLeftDist(4); setRightForce(8); setRightDist(3);
  }} intro="A moment is the turning effect of a force. Multiply the force by its perpendicular distance from the pivot. Move the right weight closer and watch which side wins.">
    <svg viewBox="0 0 360 165" role="img" aria-label="A level seesaw just before release. The pivot is the point it turns around. Both weights pull down.">
      <path d="M35 135H325" stroke="var(--rule)" strokeWidth="2"/>
      <path d="M180 88L158 134H202Z" fill="var(--color-physics-border)" stroke="currentColor" strokeWidth="2"/>
      <rect x="14" y="78" width="332" height="15" rx="5" fill="currentColor"/>
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${40+i*28} 85v7`} stroke="var(--color-surface)" strokeWidth="1.5"/>)}
      <circle cx="180" cy="85" r="6" fill="var(--color-surface)" stroke="currentColor" strokeWidth="2"/>
      <text x="180" y="153">Pivot</text>
      {arms.map(({ side, direction, distance, force, color }) => {
        const x = 180 + direction * 28 * distance;
        const y = 66 - force * 3.3;
        return <g key={side} fill={color}>
          <path d={`M${x} ${y}V70`} stroke={color} strokeWidth="4" strokeLinecap="round"/>
          <path d={`M${x} 78l-7 -11h14Z`}/>
          <text x={x} y={y-7}>{force} N</text>
          <path d={`M${x} 101v8m0 -4H180`} stroke={color} strokeWidth="1.6"/>
          <text x={180 + direction * Math.max(31, distance*14)} y="124">{distance} m</text>
        </g>;
      })}
      <g transform={`translate(180 57) scale(${diff < 0 ? -1 : 1} 1)`} opacity={diff ? 1 : 0}>
        <path d="M-18 0a18 18 0 0 1 36 0" stroke="currentColor" strokeWidth="2.4" fill="none"/>
        <path d="M18 6l-5 -9h10Z" fill="currentColor"/>
      </g>
    </svg>
    <div className="lab-columns">
      {arms.map(({ side, force, distance, color, changeForce, changeDistance }) => <div key={side} style={{ color }}>
        <strong>{side} · {force} × {distance} = {force * distance} N m</strong>
        <Dial name={side + " force"} unit="N" min={2} max={12} onChange={changeForce} value={force}/>
        <Dial name={side + " distance"} unit="m" min={1} max={5} onChange={changeDistance} value={distance}/>
      </div>)}
    </div>
    <p role="status">{diff === 0
      ? <><b>Balanced.</b> Each side turns with a moment of {cw} N m. The pivot pushes up with {leftForce + rightForce} N to support both loads on this light beam.</>
      : <><b>{diff > 0 ? "Right side drops clockwise." : "Left side drops anticlockwise."}</b> The difference is {Math.max(cw, acw)} − {Math.min(cw, acw)} = {Math.abs(diff)} N m. Move the stronger side closer or reduce its force.</>}</p>
  </Lab>;
}

/* 2. phys-ch5-matter: Animated Hooke's Law Spring + Live Curve */
export function HookesLawInteractiveDiagram() {
  const [loadN, setLoadN] = useState(4);
  const pastLimit = loadN > 7;
  // 1.5 cm of extension per newton through 7 N. Above that, the extra stretch grows faster.
  const extensionAt = (load: number) => load * 1.5 + 0.35 * Math.max(load - 7, 0) ** 2;
  const extensionCm = Number(extensionAt(loadN).toFixed(2));
  const springBottomY = 53 + extensionCm * 5;
  const coils = 7;
  const stepY = (springBottomY - 23) / coils;
  const pathPoints = ["M 58 15 V23"];
  for (let i = 0; i < coils; i++) {
    const y1 = 23 + (i + 0.25) * stepY;
    const y2 = 23 + (i + 0.75) * stepY;
    const yEnd = 23 + (i + 1) * stepY;
    pathPoints.push(`L 74 ${y1} L 42 ${y2} L 58 ${yEnd}`);
  }
  // Graph marker
  const x = (force: number) => 160 + extensionAt(force)*10;
  const y = (force: number) => 156 - force*12;
  const points = Array.from({ length: 31 }, (_, i) => {
    const force = 7 + i / 10;
    return [x(force), y(force)].join(",");
  }).join(" ");
  const color = pastLimit ? rightInk : leftInk;
  return <Lab title="Does twice the pull double the stretch?" reset={() => setLoadN(4)}
    intro="Extension is the extra length below the dashed starting line. Try 3 N and 6 N, then go past 7 N. Watch where the graph bends.">
    <svg viewBox="0 0 360 205" role="img" aria-label="The spring stretches as the load increases. The graph shows a straight line through zero until 7 N at 10.5 cm.">
      {/* Support bar */}
      <path d="M21 15H95" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/>
      {/* Helical spring */}
      <path d={pathPoints.join(" ")} fill="none" stroke={color} strokeWidth="2.4" strokeLinejoin="round"/>
      <path d="M9 53H110" stroke="currentColor" strokeDasharray="4 4"/>
      {loadN > 0 && <path d={`M96 53v${extensionCm*5}h-15`} stroke={color} strokeWidth="2" fill="none"/>}
      {/* Mass hanger */}
      <rect x="35" y={springBottomY} width="46" height="25" rx="5" fill={color}/>
      <text x="58" y={springBottomY + 17} fill="var(--color-surface)">{loadN} N</text>
      <text x="58" y="193" fill={color}>+{extensionCm} cm</text>
      {/* Right Graph */}
      <path d="M160 25V156H350" stroke="currentColor" strokeWidth="1.6" fill="none"/>
      <text x="195" y="17">Force (N)</text>
      <text x="255" y="193">Extension (cm)</text>
      {[0,5,7,10].map(f => <text key={f} x="145" y={y(f)+4}>{f}</text>)}
      {[0,5,10,15].map(d => <text key={d} x={160+d*10} y="172">{d}</text>)}
      {/* Straight F=kx to (7N -> x=10.5cm) */}
      <path d="M160 156L265 72" stroke={leftInk} strokeWidth="3"/>
      {/* Nonlinear bend */}
      <polyline points={points} fill="none" stroke={rightInk} strokeWidth="3"/>
      <path d={`M160 ${y(loadN)}H${x(loadN)}V156`} stroke={color} strokeDasharray="4 3" fill="none"/>
      {/* Animated Dot */}
      <circle cx={x(loadN)} cy={y(loadN)} r="6" fill={color} stroke="var(--color-surface)" strokeWidth="2"/>
    </svg>
    <div className="lab-tools"><Dial name="Load" min={0} max={10} unit="N" value={loadN} onChange={setLoadN}/></div>
    <p role="status"><b>{loadN} N gives {extensionCm} cm of extension.</b> {pastLimit
      ? `The straight line would predict ${loadN * 1.5} cm. This spring stretches more. Remove the load in a real experiment to test for permanent stretch.`
      : "Up to 7 N, each extra newton adds 1.5 cm. This constant ratio is Hooke’s law. The spring constant is force divided by extension."}</p>
  </Lab>;
}

/* 3. phys-ch6-energy: Animated Sankey Flow */
export function SankeyEnergyDiagram() {
  const [eff, setEff] = useState(65);
  const [input, setInput] = useState(100);
  const useful = eff * input / 100;
  const wasted = input - useful;
  const split = 42 + eff * .8;
  return <Lab title="Where do the joules go?" intro="A lamp receives energy electrically. Some leaves as useful light and the rest heats the room. In this Sankey diagram, each arrow’s width shows its share of the input."
    reset={() => { setEff(65); setInput(100); }}>
    <svg viewBox="0 0 360 192" role="img" aria-label={`${input} joules split into ${useful} joules of light and ${wasted} joules heating the surroundings.`}>
      {/* Useful arrow */}
      <path d={`M112 42H307V34L340 ${(42+split)/2}L307 ${split+8}V${split}H112Z`} fill={leftInk}/>
      {/* Flowing energy pulse inside useful */}
      <path d={`M125 ${(42+split)/2}H312`} stroke="white" strokeOpacity=".65" strokeWidth="2" strokeDasharray="7 6"/>
      <text x="266" y="22" fill={leftInk}>Light · {useful} J</text>
      {/* Wasted branch */}
      <path d={`M112 ${split}Q${292-split} ${split} ${292-split} 145h9L${(462-split)/2} 177L161 145h9Q170 122 112 122Z`} fill={rightInk}/>
      <rect x="12" y="42" width="100" height="80" rx="3" fill="currentColor"/>
      <g fill="var(--color-surface)"><text x="62" y="77">Input</text><text x="62" y="98">{input} J</text></g>
      <text x="296" y="165" fill={rightInk}>Heat · {wasted} J</text>
    </svg>
    <div className="lab-tools">
      <Dial name="Input" unit="J" min={100} max={400} step={100} value={input} onChange={setInput}/>
      <Dial name="Efficiency" unit="%" min={10} max={90} step={5} value={eff} onChange={setEff}/>
    </div>
    <p role="status"><b>{useful} J ÷ {input} J × 100 = {eff}% useful.</b> The remaining {wasted} J heats the surroundings. All {input} J are accounted for. Double the input and both outputs double at the same efficiency.</p>
  </Lab>;
}

/* 4. phys-ch7-resources: Solar vs Non-Solar Origin */
export function EnergyOriginDiagram() {
  const [tidal, setTidal] = useState(false);
  return <Lab title="Do waves and tides have the same source?" reset={() => setTidal(false)}
    intro="A renewable resource is replaced as we use it. Both waves and tides are renewable. Switch between them to see what sets the water moving.">
    <svg viewBox="0 0 360 172" role="img" aria-label={tidal
      ? "The Moon’s gravity drives tides. A tidal stream turns underwater blades."
      : "Uneven heating by sunlight creates wind. Wind transfers energy to the waves."}>
      {tidal ? <g fill={leftInk}>
        <circle cx="56" cy="42" r="25" opacity=".22"/>
        <circle cx="48" cy="37" r="6"/><circle cx="62" cy="54" r="4"/><circle cx="68" cy="32" r="3"/>
        <text x="56" y="84">Moon</text>
        <text x="225" y="40">Gravity drives tides</text>
        <path d="M150 62H300" stroke={leftInk} strokeWidth="2" strokeDasharray="5 4"/>
        <path d="M145 62l10 -5v10ZM305 62l-10 -5v10Z"/>
      </g> : <g fill={rightInk}>
        <circle cx="56" cy="42" r="18"/>
        {Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i*30} 56 42)`} d="M56 12v6" stroke={rightInk} strokeWidth="3" strokeLinecap="round"/>)}
        <text x="56" y="86">Sun</text>
        <text x="221" y="30">Uneven heating</text>
        <path d="M118 48H210q22 0 22 13t-18 6M142 58H198M180 77H275" stroke={leftInk} strokeWidth="2.4" fill="none" strokeLinecap="round"/>
        <path d="M283 77l-10 -5v10Z" fill={leftInk}/>
        <text x="286" y="63" fill={leftInk}>Wind</text>
      </g>}
      <path d={tidal ? "M0 106 Q90 82 180 106T360 106V172H0Z" : "M0 106 q15 -20 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0V172H0Z"} fill={leftInk}/>
      <g fill="var(--color-surface)">
        <text x="175" y="143">{tidal ? "Tidal current" : "Wind-driven waves"}</text>
        {tidal && <g transform="translate(282 141)">
          {[0,120,240].map(a => <path key={a} transform={`rotate(${a})`} d="M0 0Q-12 -14 0 -24L3 0Z"/>)}
          <circle r="5"/>
        </g>}
      </g>
    </svg>
    <div className="lab-switch">
      <button type="button" aria-pressed={!tidal} onClick={() => setTidal(false)}>Waves</button>
      <button type="button" aria-pressed={tidal} onClick={() => setTidal(true)}>Tides</button>
    </div>
    <p role="status">{tidal
      ? <><b>Tidal power comes from gravity.</b> The Moon has the strongest tidal effect. The Sun’s gravity also contributes. Tidal currents turn underwater turbines even in calm weather.</>
      : <><b>Wind-driven waves depend on sunlight.</b> The Sun heats Earth unevenly, so air moves. Wind pushes on the water, making waves. A wave generator uses this motion to produce electricity.</>}</p>
    <details><summary>Compare other energy sources</summary>
      <p>Solar cells use light directly. The Sun also drives the water cycle for hydroelectricity and plant growth for biofuels and fossil fuels.</p>
      <p>Geothermal power uses heat inside Earth. Nuclear power stations split heavy nuclei. Neither needs sunlight.</p>
    </details>
  </Lab>;
}

/* 5. phys-ch8-workpower & comb-p2-work: Animated Crate-Push Work & Power Simulator */
export function WorkDoneInteractiveDiagram() {
  const [force, setForce] = useState(80);
  const [timeSec, setTimeSec] = useState(4);
  const [run, setRun] = useState(0);
  const reduceMotion = useReducedMotion();
  const distance = 5;
  const work = force * distance;
  const power = Number((work / timeSec).toFixed(1));

  return <Lab title="Can you do the same work faster?" reset={() => { setForce(80); setTimeSec(4); setRun(0); }}
    intro="A steady push moves a crate 5 m. Work is the energy transferred by that push. Power tells you how much energy it transfers each second. Try halving the time.">
    <svg viewBox="0 0 360 152" role="img" aria-label={`A horizontal force of ${force} newtons moves a crate five metres in ${timeSec} seconds.`}>
      <path d="M12 103H348" stroke="currentColor" strokeWidth="2"/>
      <rect x="31" y="49" width="60" height="53" stroke="currentColor" fill="none" strokeDasharray="4 4"/>
      <motion.g key={run + "-" + timeSec} initial={{ x: run && !reduceMotion ? 0 : 205 }} animate={{ x: 205 }}
        transition={{ duration: reduceMotion ? 0 : timeSec, ease: "linear" }}>
        <rect x="31" y="49" width="60" height="53" rx="4" stroke="currentColor" strokeWidth="2" fill="var(--color-physics-border)"/>
        <path d="M38 56L84 95M38 95L84 56" stroke={leftInk} strokeWidth="5"/>
        <path d="M91 75H131m-7 -6l8 6 -8 6" fill="none" stroke={rightInk} strokeWidth="3"/>
        <text x="113" y="37" fill={rightInk}>{force} N</text>
      </motion.g>
      <path d="M61 114v12m0 -6H266m0 -6v12" stroke="currentColor" fill="none" strokeWidth="1.5"/>
      <text x="164" y="140">5 m</text>
    </svg>
    <div className="lab-tools">
      <Dial name="Push" min={20} max={200} step={20} value={force} onChange={setForce} unit="N"/>
      <Dial name="Time" min={1} max={10} value={timeSec} onChange={value => { setRun(0); setTimeSec(value); }} unit="s"/>
      {!reduceMotion && <button type="button" onClick={() => setRun(r => r+1)}><Play size={15} aria-hidden/> Play {timeSec} s push</button>}
    </div>
    <p role="status"><b>Work = {force} N × 5 m = {work} J.</b> Average power = {work} J ÷ {timeSec} s {work % timeSec === 0 ? "=" : "≈"} {power} W. One watt means one joule per second.</p>
  </Lab>;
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
