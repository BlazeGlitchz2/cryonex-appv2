"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/* 1. eng-reading: Passage Detective Visualizer */
export function EnglishReadingDiagram() {
  const [mode, setMode] = useState<"explicit" | "implicit" | "own">("implicit");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">
          Interactive Comprehension Passage Analyzer
        </p>
        <div className="inline-flex rounded-full border border-black/[0.08] bg-surface p-0.5">
          {(
            [
              { id: "explicit", label: "Explicit Fact" },
              { id: "implicit", label: "Implicit Clue" },
              { id: "own", label: "Own Words" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id)}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] font-medium transition",
                mode === t.id ? "bg-ink text-surface" : "text-ink-muted",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-[16px] border border-black/[0.08] bg-surface p-4 text-xs leading-relaxed">
        <p className="text-ink">
          &ldquo;Mira{" "}
          <span className={cn("rounded px-1 transition", mode === "explicit" && "bg-physics-bg font-semibold")}>
            pulled her coat tighter around her shoulders
          </span>{" "}
          and{" "}
          <span className={cn("rounded px-1 transition", mode !== "explicit" && "bg-status-warn-bg font-semibold")}>
            stared through the fog toward the empty pier
          </span>
          .&rdquo;
        </p>

        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 rounded-[12px] bg-surface-subtle p-3"
        >
          {mode === "explicit" ? (
            <p className="text-ink">
              <strong>Explicit Retrieval:</strong> It was cold and foggy outside, and nobody else stood on the pier.
            </p>
          ) : mode === "implicit" ? (
            <p className="text-ink">
              <strong>Implicit Inference:</strong> Staring at an &ldquo;empty pier&rdquo; implies she feels <em>isolated, anxious, or disappointed</em> waiting for someone late.
            </p>
          ) : (
            <p className="text-status-pass">
              <strong>Own-Words Answer (2/2 marks):</strong> &ldquo;She felt chilled by the harsh weather and lonely because no one had arrived to meet her.&rdquo;
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}

/* 2. eng-vocab: Connotation & Part-of-Speech Tester */
export function EnglishVocabDiagram() {
  const [tone, setTone] = useState<0 | 1 | 2>(1);
  const choices = [
    { word: "stingy", tone: "Negative (unwilling to share)", bg: "#FFE4E6", accent: "#BE123C" },
    { word: "careful", tone: "Neutral factual adjective", bg: "#ECEAE4", accent: "#121212" },
    { word: "thrifty", tone: "Positive (smart with money)", bg: "#DCFCE7", accent: "#15803D" },
  ];
  const cur = choices[tone];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">
          Connotation Spectrum &amp; Grammar Substitution Test
        </p>
        <div className="flex gap-1">
          {choices.map((c, i) => (
            <button
              key={c.word}
              type="button"
              onClick={() => setTone(i as 0 | 1 | 2)}
              className={cn(
                "rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                tone === i ? "border-ink bg-ink text-surface" : "border-black/[0.08] bg-surface text-ink",
              )}
            >
              {c.word}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        key={tone}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-[16px] border border-black/[0.08] p-4 text-xs"
        style={{ backgroundColor: cur.bg }}
      >
        <p className="font-semibold" style={{ color: cur.accent }}>
          {cur.tone}
        </p>
        <p className="mt-1.5 text-sm text-ink">
          &ldquo;Even on a modest budget, he was{" "}
          <strong className="underline">{cur.word}</strong> (adjective) with every riyal.&rdquo;
        </p>
      </motion.div>
    </div>
  );
}

/* 3. eng-figurative: PQEE Imagery Zoom Lens */
export function EnglishFigurativeDiagram() {
  const [step, setStep] = useState<0 | 1 | 2>(2);
  const steps = [
    { label: "1. Quote Phrase", detail: "Verb 'coughed violently' + 'surrendered'", note: "Pinpoint 2–4 vivid words rather than copying whole lines." },
    { label: "2. Literal Image", detail: "Personification — coughs & gives up like a sick fighter", note: "Unpack what the word literally suggests physically." },
    { label: "3. Reader Effect", detail: "Creates pity and tension that the engine will fail any second", note: "Finish with 'suggests…', 'conveys…', or 'reinforces…'!" },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">
          Writer&apos;s Effect PQEE Zoom Lens
        </p>
        <div className="flex gap-1">
          {steps.map((s, i) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setStep(i as 0 | 1 | 2)}
              className={cn(
                "rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                step === i ? "border-ink bg-ink text-surface" : "border-black/[0.08] bg-surface text-ink",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-3 text-xs">
        {steps.map((s, i) => (
          <motion.div
            key={s.label}
            animate={{ scale: step === i ? 1.02 : 1, opacity: step >= i ? 1 : 0.55 }}
            className={cn(
              "rounded-[14px] border p-3 transition",
              step === i ? "border-ink bg-surface" : "border-black/[0.07] bg-surface-subtle",
            )}
          >
            <p className="font-mono text-[10.5px] font-semibold text-ink-muted">{s.label}</p>
            <p className="mt-1 font-semibold text-ink">{s.detail}</p>
            <p className="mt-1 text-[11px] text-ink-muted">{s.note}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* 4. eng-grammar: Colon / Semicolon / Dangling Fixer */
export function EnglishGrammarDiagram() {
  const [mode, setMode] = useState<"colon" | "semicolon" | "modifier">("colon");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">
          Interactive Grammar Mechanics Explorer
        </p>
        <div className="inline-flex rounded-full border border-black/[0.08] bg-surface p-0.5">
          {(
            [
              { id: "colon", label: "Colon (:)" },
              { id: "semicolon", label: "Semicolon (;)" },
              { id: "modifier", label: "Dangling Fix" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] font-medium transition",
                mode === tab.id ? "bg-ink text-surface" : "text-ink-muted hover:text-ink",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {mode === "colon" ? (
        <div className="grid gap-2 sm:grid-cols-2 text-xs">
          <div className="rounded-[14px] border border-status-fail/20 bg-status-fail-bg/50 p-3.5">
            <p className="font-semibold text-status-fail">Wrong (verb/preposition before colon)</p>
            <p className="mt-1 text-ink">Pack your bag with: a pen, a ruler, and a calculator.</p>
          </div>
          <div className="rounded-[14px] border border-status-pass/25 bg-status-pass-bg/55 p-3.5">
            <p className="font-semibold text-status-pass">Correct (complete clause before colon)</p>
            <p className="mt-1 text-ink">Bring <strong>three items</strong>: a pen, a ruler, and a calculator.</p>
          </div>
        </div>
      ) : null}

      {mode === "semicolon" ? (
        <svg viewBox="0 0 440 116" className="w-full" role="img" aria-label="Semicolon linking two complete independent clauses">
          <rect x="14" y="18" width="176" height="70" rx="14" fill="#E6E8FB" stroke="#D4D7F5" />
          <text x="102" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#121212">Independent Clause 1</text>
          <text x="102" y="63" textAnchor="middle" fontSize="10.5" fill="#5E5D59">&ldquo;The bell rang at noon&rdquo;</text>

          <circle cx="220" cy="53" r="18" fill="#121212" />
          <text x="220" y="59" textAnchor="middle" fontSize="18" fontWeight="700" fill="#FFFFFF">;</text>

          <rect x="250" y="18" width="176" height="70" rx="14" fill="#ECF5F0" stroke="#C7DFD3" />
          <text x="338" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#121212">Independent Clause 2</text>
          <text x="338" y="63" textAnchor="middle" fontSize="10.5" fill="#5E5D59">&ldquo;everyone opened paper 1&rdquo;</text>

          <text x="220" y="106" textAnchor="middle" fontSize="10.5" fill="#5E5D59">
            Both sides MUST stand alone as complete sentences!
          </text>
        </svg>
      ) : null}

      {mode === "modifier" ? (
        <div className="grid gap-2 sm:grid-cols-2 text-xs">
          <div className="rounded-[14px] border border-status-fail/20 bg-status-fail-bg/50 p-3.5">
            <p className="font-semibold text-status-fail">Dangling (who walked?)</p>
            <p className="mt-1 text-ink">Walking to school, <u>the rain</u> soaked my bag.</p>
          </div>
          <div className="rounded-[14px] border border-status-pass/25 bg-status-pass-bg/55 p-3.5">
            <p className="font-semibold text-status-pass">Fixed (true doer right after comma)</p>
            <p className="mt-1 text-ink">Walking to school, <strong>I</strong> got caught in the rain.</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* 5. eng-writing: Email vs Informal Letter + Register */
export function EnglishWritingBlueprintDiagram() {
  const [format, setFormat] = useState<"email" | "letter">("email");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">Writing Structure Blueprint (Email vs Informal Letter)</p>
        <div className="inline-flex rounded-full border border-black/[0.08] bg-surface p-0.5">
          <button type="button" onClick={() => setFormat("email")} className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", format === "email" ? "bg-ink text-surface" : "text-ink-muted")}>
            Email Format
          </button>
          <button type="button" onClick={() => setFormat("letter")} className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", format === "letter" ? "bg-ink text-surface" : "text-ink-muted")}>
            Informal Letter
          </button>
        </div>
      </div>

      <motion.div key={format} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1.5 rounded-[16px] border border-black/[0.08] bg-surface p-4 text-xs">
        {format === "email" ? (
          <>
            <p className="font-mono text-[11px] text-ink-muted"><strong className="text-ink">Subject:</strong> Quick study sprint before Finals?</p>
            <p className="border-t border-black/[0.06] pt-2 font-semibold text-ink">Hi Zaid,</p>
            <p className="text-ink-muted">Warm personal hook + direct purpose, followed by 1 clear paragraph per prompt bullet, natural contractions (&ldquo;I&apos;m&rdquo;, &ldquo;let&apos;s&rdquo;), and closing (&ldquo;Talk soon, Hamza&rdquo;).</p>
          </>
        ) : (
          <>
            <p className="font-semibold text-ink">Dear Karim,</p>
            <p className="text-ink-muted">Warm conversational tone + questions back to the reader + personal anecdote covering every bullet point, ending with &ldquo;Best wishes, Tariq&rdquo; (never stiff &ldquo;Yours faithfully&rdquo;).</p>
          </>
        )}
      </motion.div>
    </div>
  );
}

/* 6. math-ch3-angles: Parallel Z/F/C + Regular Polygon Explorer */
export function ParallelAnglesDiagram() {
  const [rule, setRule] = useState<"Z" | "F" | "C">("Z");
  const [sides, setSides] = useState(6);
  const extDeg = 360 / sides;
  const intDeg = 180 - extDeg;

  const polyPoints = Array.from({ length: sides }, (_, idx) => {
    const angle = (idx / sides) * Math.PI * 2 - Math.PI / 2;
    return `${356 + 38 * Math.cos(angle)},${84 + 38 * Math.sin(angle)}`;
  }).join(" ");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">Parallel Angles (Z / F / C) &amp; Regular Polygon Explorer</p>
          <p className="text-xs text-ink-muted">
            {rule === "Z"
              ? "Alternate angles (Z) inside parallel lines are EQUAL."
              : rule === "F"
                ? "Corresponding angles (F) in matching corners are EQUAL."
                : "Co-interior / Allied angles (C) sum to 180°."}
          </p>
        </div>
        <div className="inline-flex rounded-full border border-black/[0.08] bg-surface p-0.5">
          {(["Z", "F", "C"] as const).map((t) => (
            <button key={t} type="button" aria-pressed={rule === t} onClick={() => setRule(t)} className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", rule === t ? "bg-ink text-surface" : "text-ink-muted")}>
              {t === "Z" ? "Alternate (Z)" : t === "F" ? "Corresponding (F)" : "Co-interior (C)"}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 440 160" className="w-full" role="img" aria-label="Parallel line angles alongside interactive regular polygon">
        <line x1="30" y1="46" x2="256" y2="46" stroke="#121212" strokeWidth="2" />
        <line x1="30" y1="118" x2="256" y2="118" stroke="#121212" strokeWidth="2" />
        <line x1="190" y1="14" x2="96" y2="148" stroke="#121212" strokeWidth="2" />

        <g fill="#DF8976" fillOpacity=".45" stroke="#963617" strokeWidth="1.6">
          {rule === "Z" ? (
            <path d="M167.55 46 h-23 A23 23 0 0 0 154.34 64.83 Z" />
          ) : rule === "F" ? (
            <path d="M167.55 46 h23 A23 23 0 0 0 180.76 27.17 Z" />
          ) : (
            <path d="M167.55 46 h23 A23 23 0 0 1 154.34 64.83 Z" />
          )}
          <path d="M117.04 118 h23 A23 23 0 0 0 130.25 99.17 Z" />
        </g>
        <g fontSize="13" fontWeight="700" fill="#963617">
          <text x={rule === "Z" ? 117 : 198} y={rule === "F" ? 31 : 72}>{rule === "C" ? "125°" : "55°"}</text>
          <text x="149" y="105">55°</text>
        </g>

        {/* Regular Polygon live render */}
        <polygon points={polyPoints} fill="#E6E8FB" stroke="#121212" strokeWidth="1.75" />
        <text x="356" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#121212">{sides}-gon</text>
        <text x="356" y="142" textAnchor="middle" fontSize="10" fill="#5E5D59">
          Ext {+extDeg.toFixed(1)}° · Int {+intDeg.toFixed(1)}°
        </text>
      </svg>

      <label className="flex items-center justify-between gap-4 border-t border-black/[0.07] pt-2.5 text-xs text-ink">
        <span>Polygon sides n = {sides} (Exterior = 360° ÷ {sides} {360 % sides ? "≈" : "="} {+extDeg.toFixed(1)}°)</span>
        <input type="range" min={3} max={12} value={sides} onChange={(e) => setSides(Number(e.target.value))} className="w-36 accent-ink" />
      </label>
    </div>
  );
}

/* 7. math-ch3-circles: Animated Live Sector Sweeper */
export function CircleSectorDiagram() {
  const [angleDeg, setAngleDeg] = useState(90);
  const radius = 60;
  const rad = (angleDeg * Math.PI) / 180;
  const ex = 128 + radius * Math.cos(-rad);
  const ey = 82 + radius * Math.sin(-rad);
  const largeArc = angleDeg > 180 ? 1 : 0;
  const rReal = 10;
  const arcLen = (angleDeg / 360) * 2 * Math.PI * rReal;
  const perim = arcLen + 2 * rReal;
  const area = (angleDeg / 360) * Math.PI * rReal ** 2;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">Sector of a circle with radius 10 cm</p>
        <span className="rounded-full border border-black/[0.08] bg-surface px-3 py-1 font-mono text-xs font-semibold text-ink">
          θ = {angleDeg}°
        </span>
      </div>

      <svg viewBox="0 0 440 162" className="w-full" role="img" aria-label="Animated circle sector showing arc length and perimeter">
        <circle cx="128" cy="82" r={radius} fill="#F9F8F5" stroke="rgba(18,18,18,0.18)" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d={`M 128 82 L ${128 + radius} 82 A ${radius} ${radius} 0 ${largeArc} 0 ${ex} ${ey} Z`} fill="#FCE6DF" stroke="#DF8976" strokeWidth="2.5" />
        <text x="155" y="74" fontSize="11" fontWeight="700" fill="#121212">{angleDeg}°</text>

        <text x="225" y="54" fontSize="11.5" fill="#121212" fontWeight="700">Arc = ({angleDeg}/360) × 2π(10) ≈ {arcLen.toFixed(1)} cm</text>
        <text x="225" y="84" fontSize="11.5" fill="#BE123C" fontWeight="700">Perimeter = arc + 2r ≈ {perim.toFixed(1)} cm</text>
        <text x="225" y="112" fontSize="10.5" fill="#5E5D59">Area = ({angleDeg}/360) × π(10²) ≈ {area.toFixed(1)} cm²</text>
      </svg>

      <label className="flex items-center justify-between gap-4 border-t border-black/[0.07] pt-2.5 text-xs text-ink">
        <span>Sector angle θ: {angleDeg}°</span>
        <input type="range" min={30} max={300} step={15} value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} className="w-44 accent-ink" />
      </label>
    </div>
  );
}

/* 8. math-ch5-fractions: Reverse Percentage Machine */
export function ReversePercentageDiagram() {
  const [pct, setPct] = useState(20);
  const [mode, setMode] = useState<"decrease" | "increase">("decrease");
  const mult = mode === "decrease" ? (100 - pct) / 100 : (100 + pct) / 100;
  const original = 150;
  const result = Math.round(original * mult * 100) / 100;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">Interactive Multiplier &amp; Reverse Percentage Machine</p>
        <div className="inline-flex rounded-full border border-black/[0.08] bg-surface p-0.5">
          <button type="button" onClick={() => setMode("decrease")} className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", mode === "decrease" ? "bg-ink text-surface" : "text-ink-muted")}>
            −{pct}% Discount
          </button>
          <button type="button" onClick={() => setMode("increase")} className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", mode === "increase" ? "bg-ink text-surface" : "text-ink-muted")}>
            +{pct}% Increase
          </button>
        </div>
      </div>

      <svg viewBox="0 0 440 118" className="w-full" role="img" aria-label="Multiplier flow forward and reverse">
        <rect x="20" y="24" width="132" height="64" rx="16" fill="#E6E8FB" stroke="#D4D7F5" />
        <text x="86" y="49" textAnchor="middle" fontSize="11" fill="#5E5D59" fontWeight="600">Original (100%)</text>
        <text x="86" y="71" textAnchor="middle" fontSize="16" fill="#121212" fontWeight="700">${original}</text>

        <line x1="158" y1="40" x2="282" y2="40" stroke="#15803D" strokeWidth="2.2" />
        <polygon points="286,40 276,36 276,44" fill="#15803D" />
        <text x="222" y="32" textAnchor="middle" fontSize="10.5" fill="#15803D" fontWeight="700">× {mult.toFixed(2)}</text>

        <line x1="286" y1="72" x2="162" y2="72" stroke="#BE123C" strokeWidth="2.2" />
        <polygon points="158,72 168,68 168,76" fill="#BE123C" />
        <text x="222" y="90" textAnchor="middle" fontSize="10.5" fill="#BE123C" fontWeight="700">÷ {mult.toFixed(2)} (Reverse %)</text>

        <rect x="290" y="24" width="132" height="64" rx="16" fill="#FCE6DF" stroke="#F4D2C7" />
        <text x="356" y="49" textAnchor="middle" fontSize="11" fill="#5E5D59" fontWeight="600">New ({mode === "decrease" ? 100 - pct : 100 + pct}%)</text>
        <text x="356" y="71" textAnchor="middle" fontSize="16" fill="#121212" fontWeight="700">${result}</text>
      </svg>

      <label className="flex items-center justify-between gap-4 border-t border-black/[0.07] pt-2.5 text-xs text-ink">
        <span>Percentage change: {pct}%</span>
        <input type="range" min={5} max={45} step={5} value={pct} onChange={(e) => setPct(Number(e.target.value))} className="w-44 accent-ink" />
      </label>
    </div>
  );
}

/* 9. math-ch5-stdform: Animated Decimal-Hop Visualizer */
export function StandardFormDiagram() {
  const [kind, setKind] = useState<"large" | "small">("large");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">Standard Form Decimal-Jump Visualizer (1 ≤ a &lt; 10)</p>
        <div className="inline-flex rounded-full border border-black/[0.08] bg-surface p-0.5">
          <button type="button" onClick={() => setKind("large")} className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", kind === "large" ? "bg-ink text-surface" : "text-ink-muted")}>
            Large (&gt; 1)
          </button>
          <button type="button" onClick={() => setKind("small")} className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", kind === "small" ? "bg-ink text-surface" : "text-ink-muted")}>
            Decimal (&lt; 1)
          </button>
        </div>
      </div>

      <motion.div
        key={kind}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "rounded-[16px] border p-4 text-center",
          kind === "large" ? "border-english-border bg-english-bg/55" : "border-math-border bg-math-bg/55",
        )}
      >
        <p className="font-mono text-lg font-bold text-ink">
          {kind === "large" ? "4,500,000  →  4.5 × 10⁶" : "0.00072  →  7.2 × 10⁻⁴"}
        </p>
        <p className="mt-1 text-xs text-ink-muted">
          {kind === "large"
            ? "Decimal hops 6 places LEFT → positive exponent +6"
            : "Decimal hops 4 places RIGHT → negative exponent −4"}
        </p>
      </motion.div>
    </div>
  );
}

/* 10. ict-ch4-networks: Animated Packet Routing Simulator */
export function NetworkSwitchRouterDiagram() {
  const [device, setDevice] = useState<"hub" | "switch" | "router">("switch");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">Animated Network Packet Flow: Hub vs Switch vs Router</p>
        <div className="inline-flex rounded-full border border-black/[0.08] bg-surface p-0.5">
          {(["hub", "switch", "router"] as const).map((d) => (
            <button key={d} type="button" onClick={() => setDevice(d)} className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium capitalize", device === d ? "bg-ink text-surface" : "text-ink-muted")}>
              {d}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 440 124" className="w-full" role="img" aria-label="Animated packet flow for hub switch and router">
        <rect x="20" y="34" width="90" height="54" rx="12" fill="#F9F8F5" stroke="#121212" />
        <text x="65" y="65" textAnchor="middle" fontSize="11" fontWeight="700" fill="#121212">Sender PC</text>

        <rect x="174" y="28" width="96" height="66" rx="14" fill="#E6E8FB" stroke="#7E84E4" strokeWidth="1.5" />
        <text x="222" y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill="#121212">{device.toUpperCase()}</text>
        <text x="222" y="76" textAnchor="middle" fontSize="9.5" fill="#5E5D59">
          {device === "hub" ? "Broadcasts ALL" : device === "switch" ? "Uses MAC table" : "Routes via IP"}
        </text>

        <line x1="110" y1="61" x2="174" y2="61" stroke="#121212" strokeWidth="1.8" />
        <line x1="270" y1="61" x2="334" y2="38" stroke="#15803D" strokeWidth="2" />
        {device === "hub" ? <line x1="270" y1="61" x2="334" y2="88" stroke="#BE123C" strokeWidth="2" strokeDasharray="3 3" /> : null}

        <motion.circle
          r="5"
          fill="#15803D"
          animate={{ cx: [115, 222, 330], cy: [61, 61, 38] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
        />

        <rect x="334" y="16" width="90" height="42" rx="10" fill="#DCFCE7" stroke="#69AE8E" />
        <text x="379" y="41" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#15803D">Target PC</text>

        <rect x="334" y="68" width="90" height="42" rx="10" fill="#F9F8F5" stroke="rgba(18,18,18,0.12)" />
        <text x="379" y="93" textAnchor="middle" fontSize="10" fill={device === "hub" ? "#BE123C" : "#91908A"}>
          {device === "hub" ? "Leaked!" : device === "router" ? "External WAN" : "Ignored"}
        </text>
      </svg>
    </div>
  );
}

/* 11. ict-ch5-micro: Interactive Smart-Thermostat Control Loop */
export function MicroprocessorLoopDiagram() {
  const [roomTemp, setRoomTemp] = useState(26);
  const preset = 22;
  const coolingOn = roomTemp > preset;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">Animated Microprocessor Smart-Thermostat Loop (Preset: 22°C)</p>
          <p className="text-xs text-ink-muted">
            {coolingOn
              ? `${roomTemp}°C > 22°C → Microprocessor sends signal to Actuator: Cooling Fan ON!`
              : `${roomTemp}°C ≤ 22°C → Below preset: Actuator switches fan OFF to save power.`}
          </p>
        </div>
        <span className={cn("rounded-full px-3 py-1 font-mono text-xs font-semibold", coolingOn ? "bg-status-pass-bg text-status-pass" : "bg-surface-subtle text-ink")}>
          Fan: {coolingOn ? "ON" : "OFF"}
        </span>
      </div>

      <svg viewBox="0 0 440 100" className="w-full" role="img" aria-label="Animated feedback loop Sensor ADC Microprocessor Actuator">
        {[
          { x: 14, t: "Sensor", s: `Reads ${roomTemp}°C`, bg: "#FCE6DF" },
          { x: 122, t: "ADC", s: "Analogue → Digital", bg: "#FBF0D9" },
          { x: 230, t: "Microprocessor", s: `${roomTemp} vs ${preset}°C`, bg: "#E6E8FB" },
          { x: 338, t: "Actuator", s: coolingOn ? "Cooling ON" : "Idle OFF", bg: coolingOn ? "#DCFCE7" : "#F9F8F5" },
        ].map((b, i) => (
          <g key={b.t}>
            <rect x={b.x} y="16" width="90" height="58" rx="12" fill={b.bg} stroke="rgba(18,18,18,0.14)" />
            <text x={b.x + 45} y="40" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#121212">{b.t}</text>
            <text x={b.x + 45} y="58" textAnchor="middle" fontSize="9.5" fill="#5E5D59">{b.s}</text>
            {i < 3 ? <line x1={b.x + 92} y1="45" x2={b.x + 106} y2="45" stroke="#121212" strokeWidth="1.8" /> : null}
          </g>
        ))}
        <motion.circle r="4.5" fill="#121212" animate={{ cx: [60, 168, 275, 383] }} transition={{ repeat: Infinity, duration: 2.2, ease: "linear" }} cy="16" />
      </svg>

      <label className="flex items-center justify-between gap-4 border-t border-black/[0.07] pt-2.5 text-xs text-ink">
        <span>Room temperature: {roomTemp}°C</span>
        <input type="range" min={16} max={32} value={roomTemp} onChange={(e) => setRoomTemp(Number(e.target.value))} className="w-44 accent-ink" />
      </label>
    </div>
  );
}

/* 12. ict-ch18-db: Interactive 1-to-Many PK/FK Explorer */
export function DatabaseErDiagram() {
  const [selectedId, setSelectedId] = useState<"S01" | "S02">("S01");
  const scores = [
    { id: "SC1", fk: "S01", subj: "Physics 0625", mark: 88 },
    { id: "SC2", fk: "S01", subj: "Math 0580", mark: 94 },
    { id: "SC3", fk: "S02", subj: "Physics 0625", mark: 79 },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">Interactive 1-to-Many Relational Database Link (PK → FK)</p>
        <div className="flex gap-1.5">
          {(["S01", "S02"] as const).map((id) => (
            <button key={id} type="button" onClick={() => setSelectedId(id)} className={cn("rounded-full border px-3 py-0.5 font-mono text-xs font-semibold", selectedId === id ? "border-ink bg-ink text-surface" : "border-black/[0.08] bg-surface text-ink")}>
              Inspect {id}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 text-xs">
        <div className="rounded-[14px] border border-physics-border bg-physics-bg/45 p-3">
          <p className="font-semibold text-ink">Students (1 side · Primary Key)</p>
          <div className="mt-2 space-y-1 font-mono text-[11px]">
            <p className={cn("rounded px-2 py-1", selectedId === "S01" && "bg-ink text-surface")}>PK: S01 · Hamza · G9-O</p>
            <p className={cn("rounded px-2 py-1", selectedId === "S02" && "bg-ink text-surface")}>PK: S02 · Tariq · G9-Q</p>
          </div>
        </div>
        <div className="rounded-[14px] border border-black/[0.08] bg-surface p-3">
          <p className="font-semibold text-ink">ExamScores (∞ side · Foreign Key)</p>
          <div className="mt-2 space-y-1 font-mono text-[11px]">
            {scores.map((sc) => (
              <p key={sc.id} className={cn("rounded px-2 py-1 transition", sc.fk === selectedId ? "bg-status-pass-bg font-semibold text-status-pass" : "text-ink-subtle")}>
                {sc.id} · FK={sc.fk} · {sc.subj} ({sc.mark}%)
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 13. bus-ch4-objectives: Interactive Stakeholder Conflict Simulator */
export function BusinessStakeholdersDiagram() {
  const [action, setAction] = useState<"pay" | "prices" | "eco">("pay");
  const impacts = {
    pay: [
      { group: "Employees", effect: "+ Satisfied & higher morale", positive: true },
      { group: "Shareholders", effect: "− Lower short-run dividend profit", positive: false },
      { group: "Customers", effect: "~ Possible slight price rise later", positive: false },
    ],
    prices: [
      { group: "Customers", effect: "+ Better value & higher demand", positive: true },
      { group: "Competitors", effect: "− Squeezed market share", positive: false },
      { group: "Shareholders", effect: "− Lower profit margin per unit", positive: false },
    ],
    eco: [
      { group: "Local Community", effect: "+ Cleaner environment & goodwill", positive: true },
      { group: "Customers", effect: "+ Strong ethical brand appeal", positive: true },
      { group: "Owners (short run)", effect: "− Higher packaging unit cost", positive: false },
    ],
  }[action];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">Interactive Stakeholder Conflict Simulator</p>
        <div className="flex flex-wrap gap-1">
          {[
            { id: "pay" as const, label: "Raise Staff Pay" },
            { id: "prices" as const, label: "Cut Prices 15%" },
            { id: "eco" as const, label: "Eco Packaging" },
          ].map((b) => (
            <button key={b.id} type="button" onClick={() => setAction(b.id)} className={cn("rounded-full border px-2.5 py-0.5 text-[11px] font-medium", action === b.id ? "border-ink bg-ink text-surface" : "border-black/[0.08] bg-surface text-ink")}>
              {b.label}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-3 text-xs">
        {impacts.map((row) => (
          <motion.div
            key={`${action}-${row.group}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn("rounded-[14px] border p-3", row.positive ? "border-status-pass/25 bg-status-pass-bg/55" : "border-status-fail/20 bg-status-fail-bg/50")}
          >
            <p className="font-semibold text-ink">{row.group}</p>
            <p className="mt-1 text-[11px] text-ink-muted">{row.effect}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* 14. bus-ch5-hrm: Interactive Maslow Pyramid & Herzberg Contrast */
export function BusinessHrmPyramidDiagram() {
  const [tier, setTier] = useState(2);
  const tiers = [
    { name: "5. Self-Actualisation", ex: "Challenging creative ownership & autonomy (Herzberg Motivator)" },
    { name: "4. Esteem Needs", ex: "Promotion, recognition awards & responsibility (Herzberg Motivator)" },
    { name: "3. Social Needs", ex: "Teamwork, mentoring & supportive workplace culture" },
    { name: "2. Safety Needs", ex: "Job security contract & safe PPE conditions (Herzberg Hygiene)" },
    { name: "1. Basic Physiological", ex: "Fair living wage to afford food, shelter & bills (Herzberg Hygiene)" },
  ];

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-ink">Interactive Maslow Hierarchy &amp; Herzberg Link (Tap any level)</p>
      <div className="space-y-1.5">
        {tiers.map((t, idx) => (
          <button
            key={t.name}
            type="button"
            onClick={() => setTier(idx)}
            className={cn(
              "w-full rounded-[12px] border px-3.5 py-2 text-left text-xs transition",
              tier === idx ? "border-ink bg-ink text-surface" : "border-black/[0.07] bg-surface text-ink hover:border-black/20",
            )}
          >
            <span className="font-semibold">{t.name}</span>
            {tier === idx ? <p className="mt-1 text-[11px] text-surface/85">{t.ex}</p> : null}
          </button>
        ))}
      </div>
    </div>
  );
}

/* 15. bus-ch6-org: Animated Tall-to-Flat Delayering Morph */
export function OrgStructureDiagram() {
  const [flat, setFlat] = useState(true);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">Animated Delayering: Tall vs Flat Structure</p>
          <p className="text-xs text-ink-muted">
            {flat
              ? "Flat: Short chain of command, fast upward/downward messages, wider span of control."
              : "Tall: Long vertical chain, narrow manager span, slower decisions."}
          </p>
        </div>
        <div className="inline-flex rounded-full border border-black/[0.08] bg-surface p-0.5">
          <button type="button" onClick={() => setFlat(false)} className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", !flat ? "bg-ink text-surface" : "text-ink-muted")}>Tall</button>
          <button type="button" onClick={() => setFlat(true)} className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", flat ? "bg-ink text-surface" : "text-ink-muted")}>Flat (Delayered)</button>
        </div>
      </div>

      <svg viewBox="0 0 440 120" className="w-full" role="img" aria-label="Animated tall vs flat org hierarchy">
        <rect x="190" y="12" width="60" height="20" rx="10" fill="#121212" />
        <text x="220" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">CEO</text>

        {!flat ? (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <line x1="220" y1="32" x2="220" y2="48" stroke="#121212" strokeWidth="1.5" />
            <rect x="165" y="48" width="110" height="20" rx="10" fill="#E6E8FB" stroke="#7E84E4" />
            <text x="220" y="61" textAnchor="middle" fontSize="10" fontWeight="600" fill="#121212">Middle Managers</text>
            <line x1="220" y1="68" x2="220" y2="84" stroke="#121212" strokeWidth="1.5" />
            <rect x="130" y="84" width="180" height="22" rx="11" fill="#FBF0D9" stroke="#D99B38" />
            <text x="220" y="99" textAnchor="middle" fontSize="10" fontWeight="600" fill="#121212">Supervisors · Narrow Span (2)</text>
          </motion.g>
        ) : (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <line x1="220" y1="32" x2="220" y2="54" stroke="#121212" strokeWidth="1.5" />
            <line x1="80" y1="54" x2="360" y2="54" stroke="#121212" strokeWidth="1.5" />
            {[80, 150, 220, 290, 360].map((cx) => (
              <g key={cx}>
                <line x1={cx} y1="54" x2={cx} y2="72" stroke="#121212" strokeWidth="1.5" />
                <circle cx={cx} cy="80" r="10" fill="#DCFCE7" stroke="#69AE8E" strokeWidth="1.8" />
              </g>
            ))}
            <text x="220" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#15803D">
              Wide Span (5 direct reports) · Fast Decisions
            </text>
          </motion.g>
        )}
      </svg>
    </div>
  );
}
