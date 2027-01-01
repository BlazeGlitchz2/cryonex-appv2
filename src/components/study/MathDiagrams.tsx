"use client";

import { useState } from "react";
import { Compass } from "lucide-react";
import s from "./BiologyChapter.module.css";

/* ============================================================================
   Ch. 3 Part 1 (math-ch3-angles): Parallel Transversal & Regular Polygon Plates
   ============================================================================ */
const PARALLEL_MODES = [
  {
    id: "alternate",
    label: "Alternate (Z)",
    rule: "Alternate angles lie on OPPOSITE sides of the transversal between parallel lines — they are EQUAL. Exam reason: 'Alternate angles are equal'.",
  },
  {
    id: "corresponding",
    label: "Corresponding (F)",
    rule: "Corresponding angles sit in MATCHING corners on both parallel lines — they are EQUAL. Exam reason: 'Corresponding angles are equal'.",
  },
  {
    id: "cointerior",
    label: "Co-interior (C)",
    rule: "Co-interior angles sit on the SAME side inside the parallel lines — they SUM TO 180°. Exam reason: 'Co-interior angles add up to 180°'.",
  },
  {
    id: "vopp",
    label: "Vertically Opposite (X)",
    rule: "Where two straight lines cross, opposite corners are EQUAL. Exam reason: 'Vertically opposite angles are equal'.",
  },
] as const;

const POLY_LIST = [
  { n: 3, name: "Triangle" },
  { n: 4, name: "Square" },
  { n: 5, name: "Pentagon" },
  { n: 6, name: "Hexagon" },
  { n: 8, name: "Octagon" },
  { n: 10, name: "Decagon" },
  { n: 12, name: "Dodecagon" },
] as const;

function regularPolygonPoints(n: number, cx: number, cy: number, r: number): string {
  return Array.from({ length: n }, (_, i) => {
    const angle = (-Math.PI / 2) + (2 * Math.PI * i) / n;
    return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
  }).join(" ");
}

function Ch3AnglesDiagram() {
  const [modeId, setModeId] = useState<(typeof PARALLEL_MODES)[number]["id"]>("alternate");
  const [theta, setTheta] = useState(64);
  const [polyIdx, setPolyIdx] = useState(3); // Hexagon

  const mode = PARALLEL_MODES.find((m) => m.id === modeId) ?? PARALLEL_MODES[0];
  const supp = 180 - theta;
  const poly = POLY_LIST[polyIdx];
  const intSum = (poly.n - 2) * 180;
  const extAngle = 360 / poly.n;
  const intAngle = 180 - extAngle;

  return (
    <div className={s.diagGrid}>
      {/* Panel 1: Parallel Lines & Transversal Explorer */}
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>1. Interactive Parallel Lines &amp; Transversal Plate</strong>
          <span>Switch angle rule &amp; slide angle to see every relationship update live</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select parallel line angle rule">
          {PARALLEL_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={m.id === mode.id}
              className={s.diagTabBtn}
              onClick={() => setModeId(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>

        <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, margin: "0.45rem 0 0.2rem" }}>
          Acute transversal angle: <strong>{theta}°</strong> (supplementary partner: <strong>{supp}°</strong>)
          <input
            type="range"
            min={35}
            max={85}
            step={1}
            value={theta}
            onChange={(e) => setTheta(Number(e.target.value))}
            style={{ width: "100%", marginTop: "0.2rem" }}
          />
        </label>

        <svg viewBox="0 0 500 185" className={s.diagSvg} role="img" aria-label={`${mode.label} parallel lines angle diagram`}>
          {/* Parallel lines */}
          <line x1="40" y1="56" x2="460" y2="56" stroke="#0f172a" strokeWidth="3" />
          <line x1="40" y1="134" x2="460" y2="134" stroke="#0f172a" strokeWidth="3" />
          {/* Parallel arrowheads */}
          <path d="M 380 50 L 392 56 L 380 62" fill="none" stroke="var(--bio-teal)" strokeWidth="2.8" />
          <path d="M 380 128 L 392 134 L 380 140" fill="none" stroke="var(--bio-teal)" strokeWidth="2.8" />
          {/* Transversal */}
          <line x1="175" y1="16" x2="315" y2="174" stroke="#475569" strokeWidth="2.8" />

          {/* Highlighted angle badges at top intersection (~210,56) and bottom (~279,134) */}
          {mode.id === "alternate" && (
            <g>
              <path d="M 162 56 L 210 56 L 279 134 L 332 134" fill="none" stroke="var(--bio-crimson)" strokeWidth="4.2" opacity="0.25" />
              <circle cx="195" cy="72" r="18" fill="#fef2f2" stroke="var(--bio-crimson)" strokeWidth="2" />
              <text x="195" y="76" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">{theta}°</text>
              <circle cx="294" cy="118" r="18" fill="#fef2f2" stroke="var(--bio-crimson)" strokeWidth="2" />
              <text x="294" y="122" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">{theta}°</text>
              <text x="395" y="99" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">EQUAL ({theta}° = {theta}°)</text>
            </g>
          )}
          {mode.id === "corresponding" && (
            <g>
              <circle cx="235" cy="40" r="18" fill="#e6f5f6" stroke="var(--bio-teal)" strokeWidth="2" />
              <text x="235" y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-teal)">{theta}°</text>
              <circle cx="304" cy="118" r="18" fill="#e6f5f6" stroke="var(--bio-teal)" strokeWidth="2" />
              <text x="304" y="122" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-teal)">{theta}°</text>
              <text x="405" y="99" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-teal)">EQUAL ({theta}° = {theta}°)</text>
            </g>
          )}
          {mode.id === "cointerior" && (
            <g>
              <circle cx="242" cy="72" r="18" fill="#fff7ed" stroke="#b45309" strokeWidth="2" />
              <text x="242" y="76" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">{supp}°</text>
              <circle cx="294" cy="118" r="18" fill="#e6f5f6" stroke="var(--bio-teal)" strokeWidth="2" />
              <text x="294" y="122" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-teal)">{theta}°</text>
              <text x="398" y="99" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">{supp}° + {theta}° = 180°</text>
            </g>
          )}
          {mode.id === "vopp" && (
            <g>
              <circle cx="235" cy="40" r="18" fill="#fef2f2" stroke="var(--bio-crimson)" strokeWidth="2" />
              <text x="235" y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">{theta}°</text>
              <circle cx="195" cy="72" r="18" fill="#fef2f2" stroke="var(--bio-crimson)" strokeWidth="2" />
              <text x="195" y="76" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">{theta}°</text>
              <text x="395" y="99" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">EQUAL across X!</text>
            </g>
          )}
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Exam Rule:</strong> {mode.rule}</p>
        </div>
      </div>

      {/* Panel 2: Regular Polygon Interior & Exterior Angle Visualizer */}
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>2. Regular Polygon Angle Explorer</strong>
          <span>Tap any polygon to see $(n - 2) \times 180^\circ$, interior &amp; exterior angles</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select regular polygon">
          {POLY_LIST.map((p, i) => (
            <button
              key={p.n}
              type="button"
              aria-pressed={i === polyIdx}
              className={s.diagTabBtn}
              onClick={() => setPolyIdx(i)}
            >
              {p.name} (n={p.n})
            </button>
          ))}
        </div>

        <svg viewBox="0 0 500 185" className={s.diagSvg} role="img" aria-label={`Regular ${poly.name} angle diagram`}>
          <polygon
            points={regularPolygonPoints(poly.n, 130, 96, 62)}
            fill="#e6f5f6"
            stroke="var(--bio-teal)"
            strokeWidth="2.8"
          />
          <text x="130" y="93" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--bio-teal)">n = {poly.n}</text>
          <text x="130" y="109" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">{poly.n - 2} triangles</text>

          <rect x="235" y="20" width="248" height="146" rx="10" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.5" />
          <text x="252" y="46" fontSize="12" fontWeight="800" fill="var(--bio-teal)">Regular {poly.name} ({poly.n} sides)</text>
          <text x="252" y="72" fontSize="11" fontWeight="700" fill="currentColor">Interior sum = ({poly.n} − 2) × 180° = {intSum}°</text>
          <text x="252" y="98" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">Each exterior = 360° ÷ {poly.n} = {extAngle}°</text>
          <text x="252" y="124" fontSize="11" fontWeight="800" fill="var(--bio-teal)">Each interior = 180° − {extAngle}° = {intAngle}°</text>
          <text x="252" y="150" fontSize="10" fontWeight="700" fill="#64748b">Check: {intAngle}° + {extAngle}° = 180° ✓</text>
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Shortcut:</strong> Exterior angles of ANY convex polygon sum to <strong>360°</strong>. Find $n$ from an interior angle $i$ in two lines: $e = 180^\circ - i$, then $n = 360^\circ \div e$.</p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   Ch. 3 Part 2 (math-ch3-circles): Circle Anatomy & SSS Construction Animator
   ============================================================================ */
const CIRCLE_PARTS = [
  { id: "radius", label: "Radius & Diameter", note: "Radius r goes from centre O to edge; diameter d = 2r passes straight through O. Always halve d before A = πr²!" },
  { id: "sector", label: "Minor Sector", note: "A sector is a pizza slice bounded by TWO RADII and an ARC. Area = (θ/360) × πr²." },
  { id: "segment", label: "Minor Segment", note: "A segment is cut off by ONE STRAIGHT CHORD and an ARC (does NOT reach the centre O!)." },
  { id: "tangent", label: "Tangent (90°)", note: "A tangent stays outside the circle, touches at ONE point only, and meets the radius at 90°." },
] as const;

const CONSTRUCT_STEPS = [
  { step: 1, title: "Step 1: Rule longest base BC = 6 cm", detail: "Sketch first, then rule BC = 6.0 cm accurately and label endpoints B and C." },
  { step: 2, title: "Step 2: Swing 5 cm arc from B", detail: "Open compasses to 5.0 cm against your ruler, place needle at B, draw a clear light arc." },
  { step: 3, title: "Step 3: Swing 4 cm arc from C", detail: "Open compasses to 4.0 cm, place needle at C, draw an arc crossing the first arc at A." },
  { step: 4, title: "Step 4: Join AB & AC — KEEP ARCS!", detail: "Rule AB and AC cleanly through the arc intersection A. Never erase your compass arcs!" },
] as const;

function Ch3CirclesDiagram() {
  const [partId, setPartId] = useState<(typeof CIRCLE_PARTS)[number]["id"]>("sector");
  const [cStep, setCStep] = useState(4);
  const part = CIRCLE_PARTS.find((p) => p.id === partId) ?? CIRCLE_PARTS[1];
  const activeStep = CONSTRUCT_STEPS[cStep - 1];

  return (
    <div className={s.diagGrid}>
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>1. Interactive Circle Anatomy Plate (Ex 3.8)</strong>
          <span>Tap each circle part to highlight its exact boundary</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select circle part">
          {CIRCLE_PARTS.map((p) => (
            <button key={p.id} type="button" aria-pressed={p.id === part.id} className={s.diagTabBtn} onClick={() => setPartId(p.id)}>
              {p.label}
            </button>
          ))}
        </div>
        <svg viewBox="0 0 500 190" className={s.diagSvg} role="img" aria-label={`Circle ${part.label} diagram`}>
          <circle cx="155" cy="95" r="70" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="155" cy="95" r="3.5" fill="#0f172a" />
          <text x="144" y="92" fontSize="11" fontWeight="800" fill="#0f172a">O</text>

          {part.id === "radius" && (
            <g>
              <line x1="85" y1="95" x2="225" y2="95" stroke="var(--bio-teal)" strokeWidth="3.5" />
              <line x1="155" y1="95" x2="205" y2="45" stroke="var(--bio-crimson)" strokeWidth="3.5" />
              <text x="120" y="114" fontSize="11" fontWeight="800" fill="var(--bio-teal)">diameter d = 2r</text>
              <text x="188" y="64" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">radius r</text>
            </g>
          )}
          {part.id === "sector" && (
            <g>
              <path d="M 155 95 L 225 95 A 70 70 0 0 0 190 34.4 Z" fill="#00747d" fillOpacity="0.28" stroke="var(--bio-teal)" strokeWidth="2.8" />
              <text x="240" y="62" fontSize="11" fontWeight="800" fill="var(--bio-teal)">Minor sector</text>
              <text x="240" y="78" fontSize="10" fontWeight="700" fill="#475569">(2 radii + minor arc)</text>
            </g>
          )}
          {part.id === "segment" && (
            <g>
              <path d="M 105 45 L 205 45 A 70 70 0 0 0 105 45 Z" fill="#b32245" fillOpacity="0.25" stroke="var(--bio-crimson)" strokeWidth="2.8" />
              <line x1="105" y1="45" x2="205" y2="45" stroke="var(--bio-crimson)" strokeWidth="3" />
              <text x="240" y="48" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">Minor segment</text>
              <text x="240" y="64" fontSize="10" fontWeight="700" fill="#475569">(straight chord + arc)</text>
            </g>
          )}
          {part.id === "tangent" && (
            <g>
              <line x1="155" y1="95" x2="225" y2="95" stroke="var(--bio-teal)" strokeWidth="2.5" />
              <line x1="225" y1="22" x2="225" y2="168" stroke="var(--bio-crimson)" strokeWidth="3.2" />
              <rect x="213" y="83" width="12" height="12" fill="none" stroke="#0f172a" strokeWidth="1.8" />
              <text x="236" y="60" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">Tangent (1 point)</text>
              <text x="236" y="76" fontSize="10" fontWeight="700" fill="#0f172a">90° to radius!</text>
            </g>
          )}

          <rect x="260" y="102" width="225" height="68" rx="10" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.5" />
          <text x="275" y="126" fontSize="11.5" fontWeight="800" fill="var(--bio-teal)">C = πd = 2πr</text>
          <text x="275" y="146" fontSize="11.5" fontWeight="800" fill="var(--bio-crimson)">A = πr²  (use radius r!)</text>
          <text x="275" y="162" fontSize="9.5" fontWeight="700" fill="#64748b">Semicircle P = πr + 2r</text>
        </svg>
        <div className={s.diagCallout}>
          <p><strong>{part.label}:</strong> {part.note}</p>
        </div>
      </div>

      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>2. Step-by-Step SSS Compass Construction (Worked Ex. 11)</strong>
          <span>Click Steps 1–4 to watch triangle ABC (6 cm, 5 cm, 4 cm) build cleanly</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select construction step">
          {CONSTRUCT_STEPS.map((st) => (
            <button key={st.step} type="button" aria-pressed={cStep === st.step} className={s.diagTabBtn} onClick={() => setCStep(st.step)}>
              Step {st.step}
            </button>
          ))}
        </div>
        <svg viewBox="0 0 500 190" className={s.diagSvg} role="img" aria-label={activeStep.title}>
          {/* Base BC */}
          <line x1="95" y1="152" x2="365" y2="152" stroke="#0f172a" strokeWidth="3.2" />
          <line x1="95" y1="145" x2="95" y2="159" stroke="#0f172a" strokeWidth="2" />
          <line x1="365" y1="145" x2="365" y2="159" stroke="#0f172a" strokeWidth="2" />
          <text x="84" y="166" fontSize="12" fontWeight="800" fill="#0f172a">B</text>
          <text x="372" y="166" fontSize="12" fontWeight="800" fill="#0f172a">C</text>
          <text x="230" y="172" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-teal)">BC = 6 cm</text>

          {/* Arc from B (radius 5cm -> ~225px scaled, crossing at (264, 34)) */}
          {cStep >= 2 && (
            <g>
              <path d="M 220 26 A 210 210 0 0 1 296 74" fill="none" stroke="var(--bio-crimson)" strokeWidth="2.4" strokeDasharray="5 3" />
              <text x="175" y="42" fontSize="10.5" fontWeight="800" fill="var(--bio-crimson)">r = 5 cm from B</text>
            </g>
          )}
          {/* Arc from C (radius 4cm) */}
          {cStep >= 3 && (
            <g>
              <path d="M 226 68 A 170 170 0 0 1 295 28" fill="none" stroke="var(--bio-teal)" strokeWidth="2.4" strokeDasharray="5 3" />
              <circle cx="264" cy="48" r="4.5" fill="var(--bio-crimson)" />
              <text x="274" y="44" fontSize="12" fontWeight="800" fill="var(--bio-crimson)">A</text>
              <text x="330" y="48" fontSize="10.5" fontWeight="800" fill="var(--bio-teal)">r = 4 cm from C</text>
            </g>
          )}
          {/* Final triangle sides */}
          {cStep >= 4 && (
            <g>
              <line x1="95" y1="152" x2="264" y2="48" stroke="#0f172a" strokeWidth="3" />
              <line x1="365" y1="152" x2="264" y2="48" stroke="#0f172a" strokeWidth="3" />
              <text x="158" y="96" fontSize="11" fontWeight="800" fill="#0f172a">5 cm</text>
              <text x="328" y="96" fontSize="11" fontWeight="800" fill="#0f172a">4 cm</text>
            </g>
          )}
        </svg>
        <div className={s.diagCallout}>
          <p><strong>{activeStep.title}:</strong> {activeStep.detail}</p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   Ch. 5 Part 1 (math-ch5-fractions): Fraction KFC & Reverse % Flow Machine
   ============================================================================ */
function Ch5FractionsDiagram() {
  const [fracMode, setFracMode] = useState<"lcd" | "kfc">("kfc");
  const [pctDir, setPctDir] = useState<"forward" | "reverse">("reverse");

  return (
    <div className={s.diagGrid}>
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>1. Non-Calculator Fraction Visual Playbook</strong>
          <span>Compare LCD Addition/Subtraction vs Keep–Flip–Change Division</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select fraction operation visual">
          <button type="button" aria-pressed={fracMode === "kfc"} className={s.diagTabBtn} onClick={() => setFracMode("kfc")}>
            Division (Keep–Flip–Change)
          </button>
          <button type="button" aria-pressed={fracMode === "lcd"} className={s.diagTabBtn} onClick={() => setFracMode("lcd")}>
            Add / Subtract (LCD Bar)
          </button>
        </div>

        <svg viewBox="0 0 500 175" className={s.diagSvg} role="img" aria-label="Fraction operations visual">
          {fracMode === "kfc" ? (
            <g>
              <rect x="18" y="28" width="118" height="72" rx="10" fill="#e6f5f6" stroke="var(--bio-teal)" strokeWidth="2" />
              <text x="77" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-teal)">1. IMPROPER</text>
              <text x="77" y="80" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">1¾ ÷ 7/8</text>

              <text x="152" y="68" textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--bio-teal)">→</text>

              <rect x="168" y="28" width="144" height="72" rx="10" fill="#fef2f2" stroke="var(--bio-crimson)" strokeWidth="2" />
              <text x="240" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">2. KEEP · FLIP · ×</text>
              <text x="240" y="80" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">7/4 × 8/7</text>

              <text x="328" y="68" textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--bio-teal)">→</text>

              <rect x="344" y="28" width="138" height="72" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
              <text x="413" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="#059669">3. CANCEL &amp; SOLVE</text>
              <text x="413" y="80" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">56/28 = 2</text>

              <text x="250" y="138" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#334155">Cross-cancel 7 with 7 (→1) and 8 with 4 (→2) to save time!</text>
            </g>
          ) : (
            <g>
              <text x="26" y="34" fontSize="12" fontWeight="800" fill="#0f172a">Example: 2/3 + 1/4  (LCD of 3 &amp; 4 = 12)</text>
              {/* 12 equal grid boxes */}
              {Array.from({ length: 12 }, (_, i) => (
                <rect
                  key={i}
                  x={26 + i * 37}
                  y={52}
                  width={34}
                  height={42}
                  rx="4"
                  fill={i < 8 ? "#00747d" : i < 11 ? "#b32245" : "#e2e8f0"}
                  fillOpacity={i < 11 ? 0.85 : 0.7}
                />
              ))}
              <text x="174" y="116" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-teal)">8/12 (= 2/3)</text>
              <text x="378" y="116" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-crimson)">+ 3/12 (= 1/4)</text>
              <text x="250" y="148" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">Total = 11/12  (NEVER add denominators 3 + 4 = 7!)</text>
            </g>
          )}
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Exam Rule:</strong> Always write the improper-fraction line AND the LCD or reciprocal line explicitly on Paper 2 &lsquo;Show that&rsquo; questions.</p>
        </div>
      </div>

      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>2. Forward vs Reverse Percentage Flow Machine</strong>
          <span>See why Forward multiplies (× m) and Reverse DIVIDES (÷ m)</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select percentage direction">
          <button type="button" aria-pressed={pctDir === "reverse"} className={s.diagTabBtn} onClick={() => setPctDir("reverse")}>
            Reverse % (Extended · ÷ m)
          </button>
          <button type="button" aria-pressed={pctDir === "forward"} className={s.diagTabBtn} onClick={() => setPctDir("forward")}>
            Forward % (× m)
          </button>
        </div>
        <svg viewBox="0 0 500 175" className={s.diagSvg} role="img" aria-label="Percentage multiplier flow diagram">
          <rect x="26" y="42" width="136" height="72" rx="12" fill={pctDir === "reverse" ? "#ecfdf5" : "#e6f5f6"} stroke="var(--bio-teal)" strokeWidth="2.4" />
          <text x="94" y="68" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-teal)">ORIGINAL (100%)</text>
          <text x="94" y="94" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0f172a">$600</text>

          <rect x="338" y="42" width="136" height="72" rx="12" fill="#fef2f2" stroke="var(--bio-crimson)" strokeWidth="2.4" />
          <text x="406" y="68" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">SALE PRICE (80%)</text>
          <text x="406" y="94" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0f172a">$480</text>

          {/* Top Forward arrow */}
          <path d="M 168 58 Q 250 18 330 58" fill="none" stroke={pctDir === "forward" ? "var(--bio-teal)" : "#94a3b8"} strokeWidth={pctDir === "forward" ? "3.6" : "2"} />
          <text x="250" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={pctDir === "forward" ? "var(--bio-teal)" : "#64748b"}>−20%: × 0.80 →</text>

          {/* Bottom Reverse arrow */}
          <path d="M 330 98 Q 250 138 168 98" fill="none" stroke={pctDir === "reverse" ? "var(--bio-crimson)" : "#94a3b8"} strokeWidth={pctDir === "reverse" ? "3.6" : "2"} />
          <text x="250" y="138" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={pctDir === "reverse" ? "var(--bio-crimson)" : "#64748b"}>← REVERSE: ÷ 0.80 ($480 ÷ 0.80 = $600)</text>
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Trap check:</strong> Adding 20% to $480 gives $576 (WRONG!). Only <strong>$480 ÷ 0.80 = $600</strong> recovers the true 100% original price!</p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   Ch. 5 Part 2 (math-ch5-stdform): Decimal-Hop & Seesaw Re-Normaliser Plates
   ============================================================================ */
const STD_EXAMPLES = [
  { id: "big", label: "Large: 320 000", raw: "320 000", std: "3.2 × 10⁵", hops: "5 hops left → positive +5", note: "Numbers ≥ 10 ALWAYS have a positive power of 10." },
  { id: "small", label: "Small: 0.00042", raw: "0.00042", std: "4.2 × 10⁻⁴", hops: "4th place after decimal → −4", note: "Negative power = position of the first non-zero digit after the decimal point!" },
  { id: "renormHigh", label: "Fix A ≥ 10: 35 × 10⁷", raw: "35 × 10⁷", std: "3.5 × 10⁸", hops: "(3.5 × 10¹) × 10⁷ → +1 power", note: "Front went 10× smaller (35 → 3.5), so exponent goes UP by +1 (7 → 8)!" },
  { id: "renormLow", label: "Fix A < 1: 0.3 × 10⁻⁵", raw: "0.3 × 10⁻⁵", std: "3 × 10⁻⁶", hops: "(3 × 10⁻¹) × 10⁻⁵ → −1 power", note: "Front went 10× bigger (0.3 → 3), so exponent drops by 1 (−5 − 1 = −6, NOT −4)!" },
] as const;

function Ch5StdFormDiagram() {
  const [exId, setExId] = useState<(typeof STD_EXAMPLES)[number]["id"]>("renormHigh");
  const ex = STD_EXAMPLES.find((e) => e.id === exId) ?? STD_EXAMPLES[0];

  return (
    <div className={s.diagGrid}>
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>1. Standard Form &amp; Seesaw Re-Normalisation Visualizer</strong>
          <span>Tap any case to inspect the decimal shift and exponent change</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select standard form example">
          {STD_EXAMPLES.map((item) => (
            <button key={item.id} type="button" aria-pressed={item.id === ex.id} className={s.diagTabBtn} onClick={() => setExId(item.id)}>
              {item.label}
            </button>
          ))}
        </div>

        <svg viewBox="0 0 500 165" className={s.diagSvg} role="img" aria-label={`Standard form conversion for ${ex.raw}`}>
          <rect x="20" y="34" width="160" height="72" rx="12" fill="#fff7ed" stroke="#b45309" strokeWidth="2.2" />
          <text x="100" y="58" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#b45309">STARTING FORM</text>
          <text x="100" y="86" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0f172a">{ex.raw}</text>

          <line x1="186" y1="70" x2="310" y2="70" stroke="var(--bio-teal)" strokeWidth="3" />
          <polygon points="310,64 322,70 310,76" fill="var(--bio-teal)" />
          <text x="250" y="56" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--bio-teal)">{ex.hops}</text>

          <rect x="326" y="34" width="154" height="72" rx="12" fill="#e6f5f6" stroke="var(--bio-teal)" strokeWidth="2.4" />
          <text x="403" y="58" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--bio-teal)">STANDARD (1 ≤ A &lt; 10)</text>
          <text x="403" y="86" textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--bio-teal)">{ex.std}</text>

          <text x="250" y="138" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">
            Seesaw Law: Front ↓10× ⇒ Power +1  |  Front ↑10× ⇒ Power −1
          </text>
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Why:</strong> {ex.note}</p>
        </div>
      </div>

      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>2. Non-Calculator Operations: Multiply/Divide vs Add/Subtract</strong>
          <span>Never confuse index laws (×/÷) with power-matching (+/−)</span>
        </div>
        <svg viewBox="0 0 500 165" className={s.diagSvg} role="img" aria-label="Standard form operations comparison">
          <rect x="16" y="18" width="224" height="128" rx="10" fill="#e6f5f6" stroke="var(--bio-teal)" strokeWidth="2" />
          <text x="128" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--bio-teal)">MULTIPLY &amp; DIVIDE</text>
          <text x="128" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">× : multiply fronts, ADD powers</text>
          <text x="128" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">÷ : divide fronts, SUBTRACT powers</text>
          <text x="128" y="114" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--bio-crimson)">Watch: 10⁵ ÷ 10⁻³ = 10⁸!</text>
          <text x="128" y="134" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">Then re-normalise 1 ≤ A &lt; 10</text>

          <rect x="260" y="18" width="224" height="128" rx="10" fill="#fef2f2" stroke="var(--bio-crimson)" strokeWidth="2" />
          <text x="372" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--bio-crimson)">ADD &amp; SUBTRACT</text>
          <text x="372" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">MATCH powers of 10 first!</text>
          <text x="372" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">3×10⁴ + 4×10³ = (3 + 0.4)×10⁴</text>
          <text x="372" y="114" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-teal)">= 3.4 × 10⁴</text>
          <text x="372" y="134" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--bio-crimson)">NEVER add powers when adding!</text>
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Exam check:</strong> On calculator displays like <code>4.2E-4</code>, always write <strong>4.2 × 10⁻⁴</strong> on paper.</p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   Per-Section Compact Visual Micro-Diagrams (3.1 – 3.6 & 5.1 – 5.4)
   ============================================================================ */
export function MathSectionDiagram({ section }: { section: string }) {
  const cards: Record<string, { title: string; badge: string; lines: string[]; foot: string }> = {
    "3.1": {
      title: "Parallel Lines Angle Summary",
      badge: "Visual Concept · 3.1",
      lines: [
        "Straight line = 180°  ·  Around a point = 360°  ·  Vertically opposite = EQUAL",
        "Corresponding = EQUAL  ·  Alternate = EQUAL  ·  Co-interior = SUM TO 180°",
      ],
      foot: "Never write Z/F/C angles — always write alternate, corresponding, or co-interior!",
    },
    "3.2": {
      title: "Triangle Angle Laws at a Glance",
      badge: "Visual Concept · 3.2",
      lines: [
        "a + b + c = 180°  ·  Equilateral = 60° each  ·  Isosceles = 2 equal angles opposite equal sides",
        "Exterior Angle Theorem:  e = a + b  (sum of the two opposite interior angles)",
      ],
      foot: "Check hatch marks first — examiners love rotating isosceles triangles sideways!",
    },
    "3.3": {
      title: "6 Quadrilaterals Symmetry & Diagonal Split",
      badge: "Visual Concept · 3.3",
      lines: [
        "Interior sum = 360°  ·  Perpendicular (90°) diagonals: Square, Rhombus, Kite ONLY",
        "Lines of symmetry: Square (4) · Rectangle (2) · Rhombus (2) · Kite (1) · Parallelogram (0!)",
      ],
      foot: "Parallelogram has 0 lines of symmetry and rotational symmetry order 2!",
    },
    "3.4": {
      title: "Polygon Interior & Exterior Fast Track",
      badge: "Visual Concept · 3.4",
      lines: [
        "Interior sum = (n − 2) × 180°  (regular OR irregular)  ·  Exterior sum = 360° ALWAYS",
        "Regular polygon n-finder:  e = 180° − i   →   n = 360° ÷ e",
      ],
      foot: "If 360 ÷ e is not a whole number, that regular polygon CANNOT exist!",
    },
    "3.5": {
      title: "Circle Parts & Exact-in-π Formulas",
      badge: "Visual Concept · 3.5",
      lines: [
        "d = 2r  ·  C = πd = 2πr  ·  A = πr²  ·  Semicircle Perimeter = πr + 2r",
        "Sector = 2 radii + arc (slice)  ·  Segment = chord + arc  ·  Tangent meets radius at 90°",
      ],
      foot: "Always halve diameter (r = d ÷ 2) BEFORE squaring in A = πr²!",
    },
    "3.6": {
      title: "SSS Compass Construction Checklist",
      badge: "Visual Concept · 3.6",
      lines: [
        "1. Rough sketch  →  2. Rule longest base  →  3. Swing 2 compass arcs  →  4. Join intersection",
        "Accuracy tolerance: ±1 mm  ·  Visibility rule: KEEP ALL COMPASS ARCS!",
      ],
      foot: "Erasing compass construction arcs loses the [M1] method mark!",
    },
    "5.1": {
      title: "Fraction Equivalence & Simplest Form",
      badge: "Visual Concept · 5.1",
      lines: [
        "Multiply or divide top & bottom by same non-zero number (HCF → lowest terms)",
        "Fraction of amount: ÷ denominator first, then × numerator  ·  Match units first!",
      ],
      foot: "Never add or subtract top and bottom to simplify a fraction!",
    },
    "5.2": {
      title: "Non-Calculator Fraction Operations Flow",
      badge: "Visual Concept · 5.2",
      lines: [
        "Line 1 ALWAYS: Mixed → Improper!  ·  +/− needs LCD (tops only!)",
        "× : Cross-cancel early, straight across  ·  ÷ : Keep–Flip–Change (reciprocal)",
      ],
      foot: "Write every intermediate line on Paper 2 'Show that' questions!",
    },
    "5.3": {
      title: "Percentage Multiplier & Reverse % Compass",
      badge: "Visual Concept · 5.3",
      lines: [
        "% Change = (Change ÷ ORIGINAL) × 100%  ·  Multiplier: +p% → 1+p/100, −p% → 1−p/100",
        "Forward (Orig → New): × m   |   Reverse (New → Orig): ÷ m",
      ],
      foot: "NEVER take % of the sale price — divide by the multiplier and check backwards!",
    },
    "5.4": {
      title: "Standard Form Seesaw & Power Laws",
      badge: "Visual Concept · 5.4",
      lines: [
        "A × 10ⁿ (1 ≤ A < 10)  ·  × adds powers  ·  ÷ subtracts powers  ·  +/− matches powers",
        "Seesaw re-normalise: 35×10⁷ = (3.5×10¹)×10⁷ = 3.5×10⁸  |  0.3×10⁻⁵ = 3×10⁻⁶",
      ],
      foot: "Write × 10ⁿ explicitly — NEVER copy calculator E-notation onto paper!",
    },
  };

  const card = cards[section];
  if (!card) return null;

  return (
    <div className={s.secDiagram} role="region" aria-label={card.title}>
      <div className={s.secDiagramBar}>
        <span>{card.title}</span>
        <span className={s.secDiagramBadge}>{card.badge}</span>
      </div>
      <div className={s.secDiagramBody}>
        {card.lines.map((line) => (
          <p key={line} style={{ margin: "0.22rem 0", fontSize: "0.86rem", fontWeight: 700, color: "var(--bio-ink)" }}>
            {line}
          </p>
        ))}
        <p style={{ margin: "0.45rem 0 0", fontSize: "0.8rem", fontWeight: 700, color: "var(--bio-crimson)" }}>
          {card.foot}
        </p>
      </div>
    </div>
  );
}

export function MathChapterDiagram({ id }: { id: string }) {
  return (
    <section
      id={`math-diagram-${id}`}
      className={s.diagSection}
      aria-label="Interactive Visual Diagrams"
    >
      <div className={s.diagBar}>
        <Compass size={16} aria-hidden="true" />
        <h3>Interactive Visual Diagrams</h3>
        <span className={s.pill}>Cambridge 0580 Visual Plates</span>
      </div>
      {id === "math-ch3-angles" && <Ch3AnglesDiagram />}
      {id === "math-ch3-circles" && <Ch3CirclesDiagram />}
      {id === "math-ch5-fractions" && <Ch5FractionsDiagram />}
      {id === "math-ch5-stdform" && <Ch5StdFormDiagram />}
    </section>
  );
}
