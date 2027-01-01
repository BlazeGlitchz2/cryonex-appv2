"use client";

import { useState } from "react";
import { Compass } from "lucide-react";
import s from "./BiologyChapter.module.css";

/* ============================================================================
   Helpers for crisp geometric SVGs
   ============================================================================ */
function regPolyVertices(n: number, cx: number, cy: number, r: number): Array<[number, number]> {
  return Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
}

function sectorPath(cx: number, cy: number, r: number, startDeg: number, sweepDeg: number): string {
  const rad = (d: number) => (d * Math.PI) / 180;
  const x1 = cx + r * Math.cos(rad(startDeg));
  const y1 = cy + r * Math.sin(rad(startDeg));
  const x2 = cx + r * Math.cos(rad(startDeg + sweepDeg));
  const y2 = cy + r * Math.sin(rad(startDeg + sweepDeg));
  const large = sweepDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
}

function arcOnlyPath(cx: number, cy: number, r: number, startDeg: number, sweepDeg: number): string {
  const rad = (d: number) => (d * Math.PI) / 180;
  const x1 = cx + r * Math.cos(rad(startDeg));
  const y1 = cy + r * Math.sin(rad(startDeg));
  const x2 = cx + r * Math.cos(rad(startDeg + sweepDeg));
  const y2 = cy + r * Math.sin(rad(startDeg + sweepDeg));
  const large = sweepDeg > 180 ? 1 : 0;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

/* ============================================================================
   Ch. 3 Part 1 (math-ch3-angles):
   1. Parallel Transversal + Zigzag Helper Line
   2. Regular Polygon Live Triangulation & Exterior Angle Visualizer
   3. Full-Width 6-Quadrilateral Symmetry & Diagonal Blueprint
   ============================================================================ */
const PARALLEL_MODES = [
  {
    id: "alternate",
    label: "Alternate (Z)",
    rule: "Opposite sides of the transversal between parallel lines — EQUAL. Exam reason: 'Alternate angles are equal'.",
  },
  {
    id: "corresponding",
    label: "Corresponding (F)",
    rule: "Matching corner positions on both parallel lines — EQUAL. Exam reason: 'Corresponding angles are equal'.",
  },
  {
    id: "cointerior",
    label: "Co-interior (C)",
    rule: "Same side inside the parallel lines — SUM TO 180°. Exam reason: 'Co-interior angles add up to 180°'.",
  },
  {
    id: "vopp",
    label: "Vertically Opp. (X)",
    rule: "Opposite corners where two straight lines cross — EQUAL. Exam reason: 'Vertically opposite angles are equal'.",
  },
  {
    id: "zigzag",
    label: "Zigzag Helper Trick",
    rule: "Bent V between parallels? Draw a 3rd DOTTED parallel line through the bend — it splits x into TWO easy alternate angles!",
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

const QUADS = [
  {
    id: "square",
    name: "Square",
    sym: "4 lines · Rot. Order 4",
    diag: "Equal & bisect at 90°",
    sides: "4 equal sides · opposite ∥ · all angles 90°",
    trap: "A square is a special rectangle AND a special rhombus!",
  },
  {
    id: "rectangle",
    name: "Rectangle",
    sym: "2 lines · Rot. Order 2",
    diag: "Equal & bisect (NOT 90°!)",
    sides: "Opposite sides equal & ∥ · all angles 90°",
    trap: "Diagonals are NOT lines of symmetry and do NOT meet at 90°!",
  },
  {
    id: "parallelogram",
    name: "Parallelogram",
    sym: "0 lines! · Rot. Order 2",
    diag: "Bisect each other (unequal, not 90°)",
    sides: "Opposite sides equal & ∥ · opposite angles equal",
    trap: "#1 Exam Trap: ZERO lines of symmetry (folding along a diagonal misses!).",
  },
  {
    id: "rhombus",
    name: "Rhombus",
    sym: "2 lines · Rot. Order 2",
    diag: "Bisect at 90° & bisect corner angles",
    sides: "4 equal sides · opposite ∥ · opposite angles equal",
    trap: "A pushed-over square: 2 symmetry lines + perpendicular diagonals!",
  },
  {
    id: "trapezium",
    name: "Trapezium",
    sym: "0 (1 if isosceles) · Order 1",
    diag: "No general bisection rule",
    sides: "EXACTLY 1 pair of parallel sides (co-interior pairs = 180°)",
    trap: "Adjacent angles on the SAME non-parallel leg sum to 180° (co-interior).",
  },
  {
    id: "kite",
    name: "Kite",
    sym: "1 line · Rot. Order 1",
    diag: "Meet at 90° (main diagonal bisects shorter)",
    sides: "2 pairs of ADJACENT equal sides · 1 pair of equal opposite angles",
    trap: "Only the two angles BETWEEN unequal sides are equal!",
  },
] as const;

const TRI_FILLS = ["#00747d", "#0e5081", "#1e7a4c", "#d97724", "#b32245", "#6d28d9", "#0f766e", "#b45309", "#1d4ed8", "#be123c"];

function Ch3AnglesDiagram() {
  const [modeId, setModeId] = useState<(typeof PARALLEL_MODES)[number]["id"]>("alternate");
  const [theta, setTheta] = useState(64);
  const [polyIdx, setPolyIdx] = useState(3);
  const [quadId, setQuadId] = useState<(typeof QUADS)[number]["id"]>("rhombus");

  const mode = PARALLEL_MODES.find((m) => m.id === modeId) ?? PARALLEL_MODES[0];
  const supp = 180 - theta;
  const poly = POLY_LIST[polyIdx];
  const intSum = (poly.n - 2) * 180;
  const extAngle = 360 / poly.n;
  const intAngle = 180 - extAngle;
  const verts = regPolyVertices(poly.n, 138, 102, 64);
  const quad = QUADS.find((q) => q.id === quadId) ?? QUADS[3];

  // Extended side from vertex 0 -> vertex 1 for showing exterior angle
  const v0 = verts[0];
  const v1 = verts[1];
  const dx = v1[0] - v0[0];
  const dy = v1[1] - v0[1];
  const len = Math.hypot(dx, dy) || 1;
  const extX = v1[0] + (dx / len) * 34;
  const extY = v1[1] + (dy / len) * 34;

  return (
    <div className={s.diagGrid}>
      {/* Panel 1: Interactive Parallel Lines + All 8 Angles + Zigzag Helper */}
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>1. Interactive Parallel Lines, All 8 Corners &amp; Zigzag Trick</strong>
          <span>Switch rule &amp; slide angle — watch every corner update live</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select parallel line angle rule">
          {PARALLEL_MODES.map((m) => (
            <button key={m.id} type="button" aria-pressed={m.id === mode.id} className={s.diagTabBtn} onClick={() => setModeId(m.id)}>
              {m.label}
            </button>
          ))}
        </div>

        <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, margin: "0.35rem 0 0.25rem" }}>
          Acute angle θ = <strong>{theta}°</strong> · Supplementary partner = <strong>{supp}°</strong>
          <input type="range" min={35} max={85} step={1} value={theta} onChange={(e) => setTheta(Number(e.target.value))} style={{ width: "100%", marginTop: "0.18rem" }} />
        </label>

        <svg viewBox="0 0 500 198" className={s.diagSvg} role="img" aria-label={`${mode.label} parallel lines angle diagram`}>
          {/* Top & bottom parallel lines */}
          <line x1="28" y1="54" x2="472" y2="54" stroke="#0f172a" strokeWidth="3" />
          <line x1="28" y1="146" x2="472" y2="146" stroke="#0f172a" strokeWidth="3" />
          {/* Double arrowheads */}
          <path d="M 410 48 L 422 54 L 410 60 M 422 48 L 434 54 L 422 60" fill="none" stroke="var(--bio-teal)" strokeWidth="2.4" />
          <path d="M 410 140 L 422 146 L 410 152 M 422 140 L 434 146 L 422 152" fill="none" stroke="var(--bio-teal)" strokeWidth="2.4" />

          {mode.id === "zigzag" ? (
            <g>
              {/* Secret dotted helper parallel line */}
              <line x1="48" y1="100" x2="452" y2="100" stroke="var(--bio-crimson)" strokeWidth="2.4" strokeDasharray="7 5" />
              <text x="386" y="92" fontSize="10" fontWeight="900" fill="var(--bio-crimson)">Helper ∥ line!</text>
              {/* Zigzag path */}
              <polyline points="140,54 248,100 152,146" fill="none" stroke="#0f172a" strokeWidth="3.2" />
              {/* Top alternate angle */}
              <circle cx="176" cy="64" r="15" fill="#e6f5f6" stroke="var(--bio-teal)" strokeWidth="1.8" />
              <text x="176" y="68" textAnchor="middle" fontSize="10" fontWeight="900" fill="var(--bio-teal)">{Math.round(theta * 0.55)}°</text>
              <circle cx="212" cy="91" r="14" fill="#e6f5f6" stroke="var(--bio-teal)" strokeWidth="1.8" />
              <text x="212" y="95" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="var(--bio-teal)">{Math.round(theta * 0.55)}°</text>
              {/* Bottom alternate angle */}
              <circle cx="186" cy="136" r="15" fill="#fff7ed" stroke="#d97724" strokeWidth="1.8" />
              <text x="186" y="140" textAnchor="middle" fontSize="10" fontWeight="900" fill="#d97724">{Math.round(theta * 0.65)}°</text>
              <circle cx="214" cy="112" r="14" fill="#fff7ed" stroke="#d97724" strokeWidth="1.8" />
              <text x="214" y="116" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#d97724">{Math.round(theta * 0.65)}°</text>
              {/* Total bend */}
              <rect x="274" y="110" width="198" height="30" rx="8" fill="var(--bio-paper)" stroke="var(--bio-crimson)" strokeWidth="1.6" />
              <text x="373" y="129" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">
                Total x = {Math.round(theta * 0.55)}° + {Math.round(theta * 0.65)}° = {Math.round(theta * 0.55) + Math.round(theta * 0.65)}°
              </text>
            </g>
          ) : (
            <g>
              {/* Transversal line */}
              <line x1="160" y1="14" x2="320" y2="186" stroke="#334155" strokeWidth="2.8" />

              {/* Highlight Z / F / C / X skeleton */}
              {mode.id === "alternate" && (
                <polyline points="118,54 197,54 283,146 364,146" fill="none" stroke="var(--bio-crimson)" strokeWidth="6" opacity="0.22" />
              )}
              {mode.id === "corresponding" && (
                <path d="M 197 54 L 350 54 M 283 146 L 410 146 M 176 31 L 306 171" fill="none" stroke="var(--bio-teal)" strokeWidth="6" opacity="0.22" />
              )}
              {mode.id === "cointerior" && (
                <polyline points="350,54 197,54 283,146 390,146" fill="none" stroke="#d97724" strokeWidth="6" opacity="0.22" />
              )}

              {/* Subtle grey values for all 8 corners so student sees only 2 sizes exist! */}
              <text x="164" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">{supp}°</text>
              <text x="225" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">{theta}°</text>
              <text x="176" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">{theta}°</text>
              <text x="236" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">{supp}°</text>

              <text x="250" y="134" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">{supp}°</text>
              <text x="311" y="134" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">{theta}°</text>
              <text x="262" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">{theta}°</text>
              <text x="322" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">{supp}°</text>

              {/* Active highlighted pair */}
              {mode.id === "alternate" && (
                <g>
                  <circle cx="176" cy="70" r="18" fill="#fef2f2" stroke="var(--bio-crimson)" strokeWidth="2.2" />
                  <text x="176" y="74" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">{theta}°</text>
                  <circle cx="311" cy="130" r="18" fill="#fef2f2" stroke="var(--bio-crimson)" strokeWidth="2.2" />
                  <text x="311" y="134" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">{theta}°</text>
                  <text x="410" y="102" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="var(--bio-crimson)">ALTERNATE: {theta}° = {theta}°</text>
                </g>
              )}
              {mode.id === "corresponding" && (
                <g>
                  <circle cx="225" cy="38" r="18" fill="#e6f5f6" stroke="var(--bio-teal)" strokeWidth="2.2" />
                  <text x="225" y="42" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-teal)">{theta}°</text>
                  <circle cx="311" cy="130" r="18" fill="#e6f5f6" stroke="var(--bio-teal)" strokeWidth="2.2" />
                  <text x="311" y="134" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-teal)">{theta}°</text>
                  <text x="410" y="102" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-teal)">CORRESPONDING: {theta}° = {theta}°</text>
                </g>
              )}
              {mode.id === "cointerior" && (
                <g>
                  <circle cx="236" cy="70" r="18" fill="#fff7ed" stroke="#d97724" strokeWidth="2.2" />
                  <text x="236" y="74" textAnchor="middle" fontSize="11" fontWeight="900" fill="#d97724">{supp}°</text>
                  <circle cx="311" cy="130" r="18" fill="#e6f5f6" stroke="var(--bio-teal)" strokeWidth="2.2" />
                  <text x="311" y="134" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-teal)">{theta}°</text>
                  <text x="410" y="102" textAnchor="middle" fontSize="11" fontWeight="900" fill="#d97724">CO-INT: {supp}° + {theta}° = 180°</text>
                </g>
              )}
              {mode.id === "vopp" && (
                <g>
                  <circle cx="225" cy="38" r="18" fill="#fef2f2" stroke="var(--bio-crimson)" strokeWidth="2.2" />
                  <text x="225" y="42" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">{theta}°</text>
                  <circle cx="176" cy="70" r="18" fill="#fef2f2" stroke="var(--bio-crimson)" strokeWidth="2.2" />
                  <text x="176" y="74" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">{theta}°</text>
                  <text x="410" y="102" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">VERT. OPP.: {theta}° = {theta}°</text>
                </g>
              )}
            </g>
          )}
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Exam Rule:</strong> {mode.rule}</p>
        </div>
      </div>

      {/* Panel 2: Regular Polygon Live Triangulation & Exterior Angle Visualizer */}
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>2. Polygon Triangulation Proof &amp; Exterior Angle Engine</strong>
          <span>Watch (n − 2) colored triangles appear + live exterior angle on the corner</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select regular polygon">
          {POLY_LIST.map((p, i) => (
            <button key={p.n} type="button" aria-pressed={i === polyIdx} className={s.diagTabBtn} onClick={() => setPolyIdx(i)}>
              {p.name} ({p.n})
            </button>
          ))}
        </div>

        <svg viewBox="0 0 500 202" className={s.diagSvg} role="img" aria-label={`Regular ${poly.name} triangulation into ${poly.n - 2} triangles`}>
          {/* Colored triangles from vertex 0 */}
          {Array.from({ length: poly.n - 2 }, (_, ti) => {
            const pA = verts[0];
            const pB = verts[ti + 1];
            const pC = verts[ti + 2];
            return (
              <polygon
                key={ti}
                points={`${pA[0].toFixed(1)},${pA[1].toFixed(1)} ${pB[0].toFixed(1)},${pB[1].toFixed(1)} ${pC[0].toFixed(1)},${pC[1].toFixed(1)}`}
                fill={TRI_FILLS[ti % TRI_FILLS.length]}
                fillOpacity="0.16"
                stroke={TRI_FILLS[ti % TRI_FILLS.length]}
                strokeWidth="1.3"
                strokeDasharray="4 3"
              />
            );
          })}
          {/* Polygon outline */}
          <polygon
            points={verts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")}
            fill="none"
            stroke="var(--bio-teal)"
            strokeWidth="2.8"
          />
          {/* Vertex 0 dot */}
          <circle cx={v0[0]} cy={v0[1]} r="4.5" fill="var(--bio-crimson)" />
          {/* Extended side showing exterior angle e */}
          <line x1={v1[0]} y1={v1[1]} x2={extX} y2={extY} stroke="var(--bio-crimson)" strokeWidth="2.6" strokeDasharray="4 3" />
          <circle cx={v1[0]} cy={v1[1]} r="4" fill="#0f172a" />
          <text x={extX + 4} y={extY + 4} fontSize="10" fontWeight="900" fill="var(--bio-crimson)">e={extAngle}°</text>

          <text x="138" y="186" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--bio-teal)">
            {poly.n} sides → {poly.n - 2} triangles × 180° = {intSum}°
          </text>

          {/* Formula breakdown card */}
          <rect x="242" y="16" width="246" height="168" rx="12" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.6" />
          <text x="258" y="42" fontSize="12.5" fontWeight="900" fill="var(--bio-teal)">Regular {poly.name} (n = {poly.n})</text>
          <text x="258" y="68" fontSize="11" fontWeight="700" fill="currentColor">Triangles from 1 vertex = n − 2 = {poly.n - 2}</text>
          <text x="258" y="92" fontSize="11" fontWeight="800" fill="currentColor">Interior sum = {poly.n - 2} × 180° = {intSum}°</text>
          <text x="258" y="118" fontSize="11.5" fontWeight="900" fill="var(--bio-crimson)">Each exterior e = 360° ÷ {poly.n} = {extAngle}°</text>
          <text x="258" y="144" fontSize="11.5" fontWeight="900" fill="var(--bio-teal)">Each interior i = 180° − {extAngle}° = {intAngle}°</text>
          <text x="258" y="170" fontSize="10" fontWeight="800" fill="#1e7a4c">Verify: i + e = {intAngle}° + {extAngle}° = 180° ✓</text>
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Exam Hack:</strong> Always use <strong>e = 180° − i</strong> then <strong>n = 360° ÷ e</strong> — 10× faster than solving (n − 2)×180 ÷ n = i!</p>
        </div>
      </div>

      {/* Panel 3 (Full-Width): 6-Quadrilateral Symmetry & Diagonal Blueprint */}
      <div className={`${s.diagPanel} ${s.diagPanelWide}`}>
        <div className={s.diagPanelHead}>
          <strong>3. Interactive 6-Quadrilateral Symmetry &amp; Diagonal Blueprint (Ex 3.6)</strong>
          <span>Tap any quadrilateral to inspect its exact lines of symmetry (crimson), diagonals (teal) &amp; 90° markers</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select quadrilateral">
          {QUADS.map((q) => (
            <button key={q.id} type="button" aria-pressed={q.id === quad.id} className={s.diagTabBtn} onClick={() => setQuadId(q.id)}>
              {q.name}
            </button>
          ))}
        </div>

        <svg viewBox="0 0 760 178" className={s.diagSvg} role="img" aria-label={`${quad.name} symmetry and diagonal blueprint`}>
          <rect x="14" y="12" width="320" height="154" rx="12" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.6" />
          {/* Shape drawing area centered at (174, 89) */}
          {quad.id === "square" && (
            <g>
              <rect x="122" y="37" width="104" height="104" fill="#00747d" fillOpacity="0.1" stroke="#0f172a" strokeWidth="2.8" />
              {/* 4 symmetry lines */}
              <line x1="174" y1="22" x2="174" y2="156" stroke="var(--bio-crimson)" strokeWidth="1.8" strokeDasharray="5 4" />
              <line x1="106" y1="89" x2="242" y2="89" stroke="var(--bio-crimson)" strokeWidth="1.8" strokeDasharray="5 4" />
              <line x1="112" y1="27" x2="236" y2="151" stroke="var(--bio-teal)" strokeWidth="2" strokeDasharray="5 3" />
              <line x1="236" y1="27" x2="112" y2="151" stroke="var(--bio-teal)" strokeWidth="2" strokeDasharray="5 3" />
              {/* 90° center marker */}
              <rect x="174" y="79" width="10" height="10" fill="none" stroke="var(--bio-teal)" strokeWidth="2" transform="rotate(45 174 89)" />
              <rect x="122" y="37" width="12" height="12" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            </g>
          )}
          {quad.id === "rectangle" && (
            <g>
              <rect x="94" y="45" width="160" height="88" fill="#00747d" fillOpacity="0.1" stroke="#0f172a" strokeWidth="2.8" />
              {/* 2 symmetry lines */}
              <line x1="174" y1="28" x2="174" y2="150" stroke="var(--bio-crimson)" strokeWidth="2.2" strokeDasharray="6 4" />
              <line x1="78" y1="89" x2="270" y2="89" stroke="var(--bio-crimson)" strokeWidth="2.2" strokeDasharray="6 4" />
              {/* Diagonals (not 90°) */}
              <line x1="94" y1="45" x2="254" y2="133" stroke="var(--bio-teal)" strokeWidth="1.8" />
              <line x1="254" y1="45" x2="94" y2="133" stroke="var(--bio-teal)" strokeWidth="1.8" />
              <rect x="94" y="45" width="12" height="12" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            </g>
          )}
          {quad.id === "parallelogram" && (
            <g>
              <polygon points="122,45 268,45 226,133 80,133" fill="#00747d" fillOpacity="0.1" stroke="#0f172a" strokeWidth="2.8" />
              <line x1="122" y1="45" x2="226" y2="133" stroke="var(--bio-teal)" strokeWidth="2" />
              <line x1="268" y1="45" x2="80" y2="133" stroke="var(--bio-teal)" strokeWidth="2" />
              <circle cx="174" cy="89" r="4" fill="var(--bio-teal)" />
              <text x="174" y="156" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-crimson)">0 LINES OF SYMMETRY!</text>
            </g>
          )}
          {quad.id === "rhombus" && (
            <g>
              <polygon points="174,30 256,89 174,148 92,89" fill="#00747d" fillOpacity="0.12" stroke="#0f172a" strokeWidth="2.8" />
              {/* Diagonals ARE the 2 lines of symmetry and meet at 90° */}
              <line x1="174" y1="18" x2="174" y2="160" stroke="var(--bio-crimson)" strokeWidth="2.2" strokeDasharray="6 4" />
              <line x1="76" y1="89" x2="272" y2="89" stroke="var(--bio-crimson)" strokeWidth="2.2" strokeDasharray="6 4" />
              <rect x="174" y="77" width="12" height="12" fill="none" stroke="var(--bio-teal)" strokeWidth="2" />
            </g>
          )}
          {quad.id === "trapezium" && (
            <g>
              <polygon points="126,45 234,45 268,133 88,133" fill="#00747d" fillOpacity="0.1" stroke="#0f172a" strokeWidth="2.8" />
              {/* Parallel arrows */}
              <path d="M 176 39 L 186 45 L 176 51" fill="none" stroke="var(--bio-teal)" strokeWidth="2.4" />
              <path d="M 176 127 L 186 133 L 176 139" fill="none" stroke="var(--bio-teal)" strokeWidth="2.4" />
              <text x="174" y="156" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--bio-teal)">1 pair of parallel sides (co-interior = 180°)</text>
            </g>
          )}
          {quad.id === "kite" && (
            <g>
              <polygon points="174,24 234,74 174,154 114,74" fill="#00747d" fillOpacity="0.12" stroke="#0f172a" strokeWidth="2.8" />
              {/* 1 symmetry line */}
              <line x1="174" y1="16" x2="174" y2="162" stroke="var(--bio-crimson)" strokeWidth="2.2" strokeDasharray="6 4" />
              <line x1="114" y1="74" x2="234" y2="74" stroke="var(--bio-teal)" strokeWidth="2" />
              <rect x="174" y="62" width="11" height="11" fill="none" stroke="var(--bio-teal)" strokeWidth="2" />
              <circle cx="114" cy="74" r="5" fill="var(--bio-crimson)" />
              <circle cx="234" cy="74" r="5" fill="var(--bio-crimson)" />
            </g>
          )}

          {/* Legend & properties panel */}
          <rect x="352" y="12" width="394" height="154" rx="12" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.6" />
          <text x="372" y="38" fontSize="14" fontWeight="900" fill="var(--bio-teal)">{quad.name} — Complete 0580 Spec</text>
          <text x="372" y="64" fontSize="11.5" fontWeight="800" fill="currentColor">Sides &amp; Angles: {quad.sides}</text>
          <text x="372" y="90" fontSize="11.5" fontWeight="800" fill="var(--bio-crimson)">Symmetry: {quad.sym}</text>
          <text x="372" y="116" fontSize="11.5" fontWeight="800" fill="var(--bio-teal)">Diagonals: {quad.diag}</text>
          <text x="372" y="146" fontSize="10.8" fontWeight="800" fill="#d97724">⚠ {quad.trap}</text>
        </svg>
      </div>
    </div>
  );
}

/* ============================================================================
   Ch. 3 Part 2 (math-ch3-circles):
   1. Live Sweeping Circle Anatomy & Sector Engine
   2. Dual Compass Construction Animator (SSS Triangle + Perpendicular Bisector)
   3. Full-Width Diameter-vs-Radius & Semicircle Perimeter Blueprint
   ============================================================================ */
const CIRCLE_PARTS = [
  { id: "sector", label: "Live Sector & Arc", note: "Sector = 2 radii + arc (pizza slice). Slide θ to sweep exact arc length and sector area!" },
  { id: "segment", label: "Chord & Segment", note: "Segment = straight chord + arc (does NOT reach centre O). Minor segment < half, major > half." },
  { id: "tangent", label: "Tangent (90°)", note: "Tangent touches circle at 1 point ONLY and ALWAYS meets the radius at 90°." },
  { id: "concentric", label: "Concentric & Subtended", note: "Concentric circles share centre O (annulus area = π(R² − r²)). Subtended angle meets edge from arc ends." },
] as const;

const SSS_STEPS = [
  { step: 1, title: "Step 1: Rule longest base BC = 6 cm", detail: "Draw rough sketch first, then rule BC = 6.0 cm accurately and label B and C." },
  { step: 2, title: "Step 2: Swing 5 cm arc from B", detail: "Set compasses to 5.0 cm against ruler, needle at B, draw a clear light arc." },
  { step: 3, title: "Step 3: Swing 4 cm arc from C", detail: "Set compasses to 4.0 cm, needle at C, draw an arc crossing the first arc at A." },
  { step: 4, title: "Step 4: Join AB & AC — KEEP ARCS!", detail: "Rule AB & AC cleanly through intersection A. Never erase compass arcs ([M1]!)." },
] as const;

const BISECT_STEPS = [
  { step: 1, title: "Step 1: Start with line segment AB", detail: "Open compasses wider than HALF of AB (e.g. ~70% of AB) and lock the hinge." },
  { step: 2, title: "Step 2: Swing arcs above & below from A", detail: "Plant needle at A and sweep clean arcs both above and below segment AB." },
  { step: 3, title: "Step 3: Keep SAME radius from B", detail: "Do NOT adjust compasses! Plant needle at B and cross both arcs at P and Q." },
  { step: 4, title: "Step 4: Rule PQ — exact 90° midpoint!", detail: "Join P to Q with a ruler: cuts AB into 2 equal halves at exactly 90°!" },
] as const;

function Ch3CirclesDiagram() {
  const [partId, setPartId] = useState<(typeof CIRCLE_PARTS)[number]["id"]>("sector");
  const [sweep, setSweep] = useState(90);
  const [cMode, setCMode] = useState<"sss" | "bisect">("sss");
  const [cStep, setCStep] = useState(4);

  const part = CIRCLE_PARTS.find((p) => p.id === partId) ?? CIRCLE_PARTS[0];
  const steps = cMode === "sss" ? SSS_STEPS : BISECT_STEPS;
  const activeStep = steps[cStep - 1];
  const rDemo = 6;
  const fracNum = sweep;
  const exactArc = ((sweep / 360) * 2 * rDemo).toFixed(2).replace(/\.00$/, "");
  const exactArea = ((sweep / 360) * rDemo * rDemo).toFixed(2).replace(/\.00$/, "");

  return (
    <div className={s.diagGrid}>
      {/* Panel 1: Live Sweeping Circle Anatomy */}
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>1. Live Circle Anatomy &amp; Sweeping Sector Engine</strong>
          <span>Inspect circle parts + sweep sector angle θ = 30° to 330° live</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select circle concept">
          {CIRCLE_PARTS.map((p) => (
            <button key={p.id} type="button" aria-pressed={p.id === part.id} className={s.diagTabBtn} onClick={() => setPartId(p.id)}>
              {p.label}
            </button>
          ))}
        </div>
        {part.id === "sector" && (
          <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, margin: "0.35rem 0 0.2rem" }}>
            Sweep sector angle θ = <strong>{sweep}°</strong> (radius r = 6 cm)
            <input type="range" min={30} max={330} step={15} value={sweep} onChange={(e) => setSweep(Number(e.target.value))} style={{ width: "100%", marginTop: "0.18rem" }} />
          </label>
        )}
        <svg viewBox="0 0 500 196" className={s.diagSvg} role="img" aria-label={`Circle ${part.label} interactive diagram`}>
          <circle cx="140" cy="98" r="72" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="140" cy="98" r="3.5" fill="#0f172a" />
          <text x="128" y="95" fontSize="11" fontWeight="900" fill="#0f172a">O</text>

          {part.id === "sector" && (
            <g>
              <path d={sectorPath(140, 98, 72, -90, sweep)} fill="#00747d" fillOpacity="0.26" stroke="var(--bio-teal)" strokeWidth="2.4" />
              <path d={arcOnlyPath(140, 98, 72, -90, sweep)} fill="none" stroke="var(--bio-crimson)" strokeWidth="4.2" />
              <text x="140" y="186" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-crimson)">
                Crimson = Arc ({sweep}°) · Teal = Sector
              </text>
            </g>
          )}
          {part.id === "segment" && (
            <g>
              <path d="M 88 48 L 192 48 A 72 72 0 0 0 88 48 Z" fill="#b32245" fillOpacity="0.28" stroke="var(--bio-crimson)" strokeWidth="2.8" />
              <line x1="88" y1="48" x2="192" y2="48" stroke="var(--bio-crimson)" strokeWidth="3.4" />
              <text x="140" y="40" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-crimson)">Minor Segment</text>
              <text x="140" y="64" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f172a">Chord</text>
              <text x="140" y="128" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--bio-teal)">Major Segment</text>
            </g>
          )}
          {part.id === "tangent" && (
            <g>
              <line x1="140" y1="98" x2="212" y2="98" stroke="var(--bio-teal)" strokeWidth="3" />
              <line x1="212" y1="18" x2="212" y2="178" stroke="var(--bio-crimson)" strokeWidth="3.4" />
              <rect x="200" y="86" width="12" height="12" fill="none" stroke="#0f172a" strokeWidth="2" />
              <circle cx="212" cy="98" r="4" fill="var(--bio-crimson)" />
              <text x="176" y="114" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--bio-teal)">radius</text>
              <text x="220" y="42" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">Tangent</text>
              <text x="220" y="58" fontSize="10" fontWeight="800" fill="#0f172a">90° to radius!</text>
            </g>
          )}
          {part.id === "concentric" && (
            <g>
              <circle cx="140" cy="98" r="40" fill="#00747d" fillOpacity="0.16" stroke="var(--bio-teal)" strokeWidth="2.4" />
              <line x1="140" y1="98" x2="180" y2="98" stroke="var(--bio-teal)" strokeWidth="2.4" />
              <line x1="140" y1="98" x2="140" y2="26" stroke="var(--bio-crimson)" strokeWidth="2.4" />
              <text x="160" y="93" textAnchor="middle" fontSize="10" fontWeight="900" fill="var(--bio-teal)">r</text>
              <text x="148" y="56" fontSize="10" fontWeight="900" fill="var(--bio-crimson)">R</text>
              <text x="140" y="186" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--bio-teal)">Same centre O → Concentric!</text>
            </g>
          )}

          {/* Live formula readout card */}
          <rect x="252" y="18" width="236" height="160" rx="12" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.6" />
          <text x="268" y="42" fontSize="12" fontWeight="900" fill="var(--bio-teal)">Exact Values (r = {rDemo} cm)</text>
          <text x="268" y="68" fontSize="11" fontWeight="800" fill="currentColor">Full C = 2π(6) = 12π cm</text>
          <text x="268" y="90" fontSize="11" fontWeight="800" fill="currentColor">Full A = π(6²) = 36π cm²</text>
          <text x="268" y="118" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">Arc ({fracNum}°) = ({fracNum}/360)×12π = {exactArc}π</text>
          <text x="268" y="142" fontSize="11" fontWeight="900" fill="var(--bio-teal)">Sector ({fracNum}°) = ({fracNum}/360)×36π = {exactArea}π</text>
          <text x="268" y="166" fontSize="9.8" fontWeight="700" fill="#64748b">Perimeter of sector = Arc + 2r!</text>
        </svg>
        <div className={s.diagCallout}>
          <p><strong>{part.label}:</strong> {part.note}</p>
        </div>
      </div>

      {/* Panel 2: Dual Compass Construction Animator */}
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>2. Step-by-Step Compass Construction Animator (Ex 3.9)</strong>
          <span>Switch SSS Triangle vs Perpendicular Bisector &amp; click Steps 1–4</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select construction type and step">
          <button type="button" aria-pressed={cMode === "sss"} className={s.diagTabBtn} onClick={() => { setCMode("sss"); setCStep(4); }}>
            SSS Triangle
          </button>
          <button type="button" aria-pressed={cMode === "bisect"} className={s.diagTabBtn} onClick={() => { setCMode("bisect"); setCStep(4); }}>
            Perp. Bisector
          </button>
          {[1, 2, 3, 4].map((st) => (
            <button key={st} type="button" aria-pressed={cStep === st} className={s.diagTabBtn} onClick={() => setCStep(st)}>
              Step {st}
            </button>
          ))}
        </div>

        <svg viewBox="0 0 500 196" className={s.diagSvg} role="img" aria-label={activeStep.title}>
          {cMode === "sss" ? (
            <g>
              <line x1="90" y1="156" x2="366" y2="156" stroke="#0f172a" strokeWidth="3.2" />
              <circle cx="90" cy="156" r="3.5" fill="#0f172a" />
              <circle cx="366" cy="156" r="3.5" fill="#0f172a" />
              <text x="76" y="168" fontSize="12" fontWeight="900" fill="#0f172a">B</text>
              <text x="374" y="168" fontSize="12" fontWeight="900" fill="#0f172a">C</text>
              <text x="228" y="176" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="var(--bio-teal)">Base BC = 6.0 cm</text>
              {cStep >= 2 && (
                <g>
                  <path d="M 218 24 A 210 210 0 0 1 298 76" fill="none" stroke="var(--bio-crimson)" strokeWidth="2.6" strokeDasharray="6 3" />
                  <text x="160" y="38" fontSize="10.5" fontWeight="900" fill="var(--bio-crimson)">Arc r = 5 cm (from B)</text>
                </g>
              )}
              {cStep >= 3 && (
                <g>
                  <path d="M 224 72 A 175 175 0 0 1 298 28" fill="none" stroke="var(--bio-teal)" strokeWidth="2.6" strokeDasharray="6 3" />
                  <circle cx="264" cy="48" r="5" fill="var(--bio-crimson)" />
                  <text x="276" y="42" fontSize="12" fontWeight="900" fill="var(--bio-crimson)">A (intersection)</text>
                  <text x="328" y="64" fontSize="10.5" fontWeight="900" fill="var(--bio-teal)">Arc r = 4 cm (from C)</text>
                </g>
              )}
              {cStep >= 4 && (
                <g>
                  <line x1="90" y1="156" x2="264" y2="48" stroke="#0f172a" strokeWidth="3" />
                  <line x1="366" y1="156" x2="264" y2="48" stroke="#0f172a" strokeWidth="3" />
                  <text x="155" y="98" fontSize="11" fontWeight="900" fill="#0f172a">5 cm</text>
                  <text x="330" y="98" fontSize="11" fontWeight="900" fill="#0f172a">4 cm</text>
                </g>
              )}
            </g>
          ) : (
            <g>
              <line x1="110" y1="98" x2="390" y2="98" stroke="#0f172a" strokeWidth="3.2" />
              <circle cx="110" cy="98" r="4" fill="#0f172a" />
              <circle cx="390" cy="98" r="4" fill="#0f172a" />
              <text x="96" y="102" fontSize="12" fontWeight="900" fill="#0f172a">A</text>
              <text x="398" y="102" fontSize="12" fontWeight="900" fill="#0f172a">B</text>
              {cStep >= 2 && (
                <g>
                  <path d="M 225 22 A 160 160 0 0 1 268 48" fill="none" stroke="var(--bio-crimson)" strokeWidth="2.5" strokeDasharray="5 3" />
                  <path d="M 268 148 A 160 160 0 0 1 225 174" fill="none" stroke="var(--bio-crimson)" strokeWidth="2.5" strokeDasharray="5 3" />
                  <text x="165" y="34" fontSize="10" fontWeight="900" fill="var(--bio-crimson)">Arcs from A</text>
                </g>
              )}
              {cStep >= 3 && (
                <g>
                  <path d="M 232 48 A 160 160 0 0 1 275 22" fill="none" stroke="var(--bio-teal)" strokeWidth="2.5" strokeDasharray="5 3" />
                  <path d="M 275 174 A 160 160 0 0 1 232 148" fill="none" stroke="var(--bio-teal)" strokeWidth="2.5" strokeDasharray="5 3" />
                  <circle cx="250" cy="34" r="4.5" fill="var(--bio-crimson)" />
                  <circle cx="250" cy="162" r="4.5" fill="var(--bio-crimson)" />
                  <text x="262" y="36" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">P</text>
                  <text x="262" y="168" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">Q</text>
                  <text x="330" y="34" fontSize="10" fontWeight="900" fill="var(--bio-teal)">Same r from B</text>
                </g>
              )}
              {cStep >= 4 && (
                <g>
                  <line x1="250" y1="16" x2="250" y2="180" stroke="#1e7a4c" strokeWidth="3" />
                  <rect x="250" y="86" width="12" height="12" fill="none" stroke="#1e7a4c" strokeWidth="2" />
                  <text x="180" y="114" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1e7a4c">equal</text>
                  <text x="320" y="114" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1e7a4c">equal</text>
                </g>
              )}
            </g>
          )}
        </svg>
        <div className={s.diagCallout}>
          <p><strong>{activeStep.title}:</strong> {activeStep.detail}</p>
        </div>
      </div>

      {/* Panel 3 (Full-Width): Diameter-vs-Radius Trap & Semicircle Perimeter */}
      <div className={`${s.diagPanel} ${s.diagPanelWide}`}>
        <div className={s.diagPanelHead}>
          <strong>3. The Two Biggest Circle Exam Traps Side-by-Side (Zero Marks Lost!)</strong>
          <span>Always halve diameter BEFORE πr² · Always add + 2r on semicircle perimeter</span>
        </div>
        <svg viewBox="0 0 760 154" className={s.diagSvg} role="img" aria-label="Comparing correct radius halving versus diameter squaring trap, and semicircle perimeter curved plus straight edge">
          {/* Left: d vs r */}
          <rect x="14" y="12" width="356" height="130" rx="12" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.8" />
          <text x="192" y="34" textAnchor="middle" fontSize="12" fontWeight="900" fill="var(--bio-teal)">TRAP 1 · Diameter d = 10 m → Find Area</text>
          <rect x="28" y="48" width="156" height="80" rx="9" fill="#1e7a4c" fillOpacity="0.1" stroke="#1e7a4c" strokeWidth="1.8" />
          <text x="106" y="68" textAnchor="middle" fontSize="11" fontWeight="900" fill="#1e7a4c">✓ HALVE FIRST</text>
          <text x="106" y="88" textAnchor="middle" fontSize="11" fontWeight="800" fill="currentColor">r = 10 ÷ 2 = 5 m</text>
          <text x="106" y="112" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1e7a4c">A = 25π ≈ 78.6 m²</text>

          <rect x="196" y="48" width="160" height="80" rx="9" fill="#b32245" fillOpacity="0.1" stroke="#b32245" strokeWidth="1.8" />
          <text x="276" y="68" textAnchor="middle" fontSize="11" fontWeight="900" fill="#b32245">✕ SQUARING d</text>
          <text x="276" y="88" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b32245" textDecoration="line-through">A = π × 10²</text>
          <text x="276" y="112" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#b32245">100π = 4× TOO BIG!</text>

          {/* Right: Semicircle perimeter */}
          <rect x="390" y="12" width="356" height="130" rx="12" fill="var(--bio-paper)" stroke="var(--bio-crimson)" strokeWidth="1.8" />
          <text x="568" y="34" textAnchor="middle" fontSize="12" fontWeight="900" fill="var(--bio-crimson)">TRAP 2 · Semicircle Perimeter (r = 5 cm)</text>
          <path d="M 432 106 A 54 54 0 0 1 540 106" fill="#00747d" fillOpacity="0.12" stroke="var(--bio-teal)" strokeWidth="3.5" />
          <line x1="432" y1="106" x2="540" y2="106" stroke="var(--bio-crimson)" strokeWidth="3.8" />
          <text x="486" y="64" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-teal)">Curved = πr = 5π</text>
          <text x="486" y="124" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-crimson)">+ Flat d = 2r = 10</text>
          <text x="646" y="76" textAnchor="middle" fontSize="12" fontWeight="900" fill="var(--bio-teal)">Total Perimeter:</text>
          <text x="646" y="100" textAnchor="middle" fontSize="14.5" fontWeight="900" fill="currentColor">(5π + 10) cm</text>
          <text x="646" y="122" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="var(--bio-crimson)">Don&apos;t drop + 2r!</text>
        </svg>
      </div>
    </div>
  );
}

/* ============================================================================
   Ch. 5 Part 1 (math-ch5-fractions):
   1. 4-Operation Non-Calculator Fraction Workbench
   2. Reverse Percentage Bar-Model vs #1 Exam Trap
   3. Full-Width Successive Percentage Change Chain Visual
   ============================================================================ */
const SUCC_CASES = [
  { id: "50-50", label: "+50% then −50%", m1: 1.5, m2: 0.5, s1: "+50% (×1.50)", s2: "−50% (×0.50)", net: "−25% DECREASE (NOT 0%!)" },
  { id: "20-10", label: "−20% then −10%", m1: 0.8, m2: 0.9, s1: "−20% (×0.80)", s2: "−10% (×0.90)", net: "−28% DECREASE (NOT −30%!)" },
  { id: "up20-dn10", label: "+20% then −10%", m1: 1.2, m2: 0.9, s1: "+20% (×1.20)", s2: "−10% (×0.90)", net: "+8% NET INCREASE (×1.08)" },
] as const;

function Ch5FractionsDiagram() {
  const [op, setOp] = useState<"add" | "sub" | "mul" | "div">("div");
  const [revMode, setRevMode] = useState<"discount" | "profit">("discount");
  const [succId, setSuccId] = useState<(typeof SUCC_CASES)[number]["id"]>("50-50");
  const succ = SUCC_CASES.find((c) => c.id === succId) ?? SUCC_CASES[0];
  const step1Val = Math.round(100 * succ.m1);
  const step2Val = Math.round(100 * succ.m1 * succ.m2);

  return (
    <div className={s.diagGrid}>
      {/* Panel 1: 4-Operation Fraction Workbench */}
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>1. Non-Calculator 4-Operation Fraction Visual Workbench</strong>
          <span>Toggle +, −, ×, ÷ to see exact Paper 2 full-marks visual steps</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select fraction operation">
          <button type="button" aria-pressed={op === "add"} className={s.diagTabBtn} onClick={() => setOp("add")}>Add (+ LCD)</button>
          <button type="button" aria-pressed={op === "sub"} className={s.diagTabBtn} onClick={() => setOp("sub")}>Subtract (− LCD)</button>
          <button type="button" aria-pressed={op === "mul"} className={s.diagTabBtn} onClick={() => setOp("mul")}>Multiply (× Cancel)</button>
          <button type="button" aria-pressed={op === "div"} className={s.diagTabBtn} onClick={() => setOp("div")}>Divide (÷ KFC)</button>
        </div>

        <svg viewBox="0 0 500 184" className={s.diagSvg} role="img" aria-label={`Fraction ${op} visual diagram`}>
          {op === "add" && (
            <g>
              <text x="20" y="28" fontSize="12" fontWeight="900" fill="var(--bio-teal)">2/3 + 1/4  →  Split into LCD = 12 equal tiles</text>
              {Array.from({ length: 12 }, (_, i) => (
                <rect key={i} x={20 + i * 38} y="44" width="34" height="44" rx="5" fill={i < 8 ? "#00747d" : i < 11 ? "#b32245" : "#e2e8f0"} fillOpacity={i < 11 ? 0.86 : 0.7} />
              ))}
              <text x="170" y="108" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="var(--bio-teal)">8/12 (= 2/3)</text>
              <text x="380" y="108" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="var(--bio-crimson)">+ 3/12 (= 1/4)</text>
              <rect x="60" y="124" width="380" height="42" rx="10" fill="var(--bio-paper)" stroke="#1e7a4c" strokeWidth="1.8" />
              <text x="250" y="150" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1e7a4c">8/12 + 3/12 = 11/12  (Add TOPS ONLY!)</text>
            </g>
          )}
          {op === "sub" && (
            <g>
              <text x="20" y="28" fontSize="12" fontWeight="900" fill="var(--bio-crimson)">2⅓ − 1¾  →  Improper FIRST (avoid borrowing bugs!)</text>
              <rect x="18" y="46" width="134" height="66" rx="10" fill="#e6f5f6" stroke="var(--bio-teal)" strokeWidth="2" />
              <text x="85" y="68" textAnchor="middle" fontSize="10" fontWeight="900" fill="var(--bio-teal)">1. IMPROPER</text>
              <text x="85" y="96" textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#0f172a">7/3 − 7/4</text>
              <text x="168" y="84" textAnchor="middle" fontSize="18" fontWeight="900" fill="var(--bio-teal)">→</text>
              <rect x="184" y="46" width="148" height="66" rx="10" fill="#fff7ed" stroke="#d97724" strokeWidth="2" />
              <text x="258" y="68" textAnchor="middle" fontSize="10" fontWeight="900" fill="#d97724">2. LCD = 12</text>
              <text x="258" y="96" textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#0f172a">28/12 − 21/12</text>
              <text x="348" y="84" textAnchor="middle" fontSize="18" fontWeight="900" fill="var(--bio-teal)">→</text>
              <rect x="364" y="46" width="118" height="66" rx="10" fill="#ecfdf5" stroke="#1e7a4c" strokeWidth="2" />
              <text x="423" y="68" textAnchor="middle" fontSize="10" fontWeight="900" fill="#1e7a4c">3. ANSWER</text>
              <text x="423" y="96" textAnchor="middle" fontSize="16" fontWeight="900" fill="#1e7a4c">7/12</text>
              <text x="250" y="148" textAnchor="middle" fontSize="11" fontWeight="800" fill="#334155">Every line earns [M1]/[A1] on Paper 2 &lsquo;Show that&rsquo; questions!</text>
            </g>
          )}
          {op === "mul" && (
            <g>
              <text x="20" y="28" fontSize="12" fontWeight="900" fill="var(--bio-teal)">1⅔ × 9/10  →  Improper + Cross-Cancel BEFORE Multiplying</text>
              <rect x="20" y="48" width="196" height="84" rx="10" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="2" />
              <text x="80" y="82" textAnchor="middle" fontSize="17" fontWeight="900" fill="#0f172a">5</text>
              <line x1="68" y1="86" x2="92" y2="66" stroke="var(--bio-crimson)" strokeWidth="2.4" />
              <text x="64" y="68" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">1</text>
              <line x1="64" y1="90" x2="96" y2="90" stroke="#0f172a" strokeWidth="2.2" />
              <text x="80" y="112" textAnchor="middle" fontSize="17" fontWeight="900" fill="#0f172a">3</text>
              <line x1="68" y1="114" x2="92" y2="96" stroke="#1e7a4c" strokeWidth="2.4" />
              <text x="64" y="122" fontSize="11" fontWeight="900" fill="#1e7a4c">1</text>

              <text x="118" y="96" textAnchor="middle" fontSize="16" fontWeight="900" fill="#0f172a">×</text>

              <text x="158" y="82" textAnchor="middle" fontSize="17" fontWeight="900" fill="#0f172a">9</text>
              <line x1="146" y1="86" x2="170" y2="66" stroke="#1e7a4c" strokeWidth="2.4" />
              <text x="174" y="68" fontSize="11" fontWeight="900" fill="#1e7a4c">3</text>
              <line x1="140" y1="90" x2="176" y2="90" stroke="#0f172a" strokeWidth="2.2" />
              <text x="158" y="112" textAnchor="middle" fontSize="17" fontWeight="900" fill="#0f172a">10</text>
              <line x1="144" y1="114" x2="172" y2="96" stroke="var(--bio-crimson)" strokeWidth="2.4" />
              <text x="176" y="122" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">2</text>

              <text x="242" y="96" textAnchor="middle" fontSize="18" fontWeight="900" fill="var(--bio-teal)">=</text>
              <rect x="266" y="48" width="214" height="84" rx="10" fill="#ecfdf5" stroke="#1e7a4c" strokeWidth="2" />
              <text x="373" y="78" textAnchor="middle" fontSize="15" fontWeight="900" fill="#1e7a4c">(1 × 3) / (1 × 2) = 3/2</text>
              <text x="373" y="108" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0f172a">= 1½  (Tiny numbers!)</text>
              <text x="250" y="160" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--bio-crimson)">NO common denominator needed for × or ÷!</text>
            </g>
          )}
          {op === "div" && (
            <g>
              <text x="20" y="28" fontSize="12" fontWeight="900" fill="var(--bio-crimson)">2¼ ÷ 1⅞  →  Improper + KEEP · FLIP · CHANGE</text>
              <rect x="18" y="48" width="128" height="72" rx="10" fill="#e6f5f6" stroke="var(--bio-teal)" strokeWidth="2" />
              <text x="82" y="72" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-teal)">1. IMPROPER</text>
              <text x="82" y="100" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">9/4 ÷ 15/8</text>
              <text x="162" y="88" textAnchor="middle" fontSize="18" fontWeight="900" fill="var(--bio-teal)">→</text>
              <rect x="178" y="48" width="144" height="72" rx="10" fill="#fef2f2" stroke="var(--bio-crimson)" strokeWidth="2" />
              <text x="250" y="72" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-crimson)">2. FLIP 2ND</text>
              <text x="250" y="100" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">9/4 × 8/15</text>
              <text x="338" y="88" textAnchor="middle" fontSize="18" fontWeight="900" fill="var(--bio-teal)">→</text>
              <rect x="354" y="48" width="128" height="72" rx="10" fill="#ecfdf5" stroke="#1e7a4c" strokeWidth="2" />
              <text x="418" y="72" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#1e7a4c">3. SIMPLIFY</text>
              <text x="418" y="100" textAnchor="middle" fontSize="15" fontWeight="900" fill="#1e7a4c">6/5 = 1⅕</text>
              <text x="250" y="152" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#334155">Cancel 9 &amp; 15 (÷3 → 3, 5) and 8 &amp; 4 (÷4 → 2, 1) → 6/5!</text>
            </g>
          )}
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Golden Rule:</strong> Convert ALL mixed numbers to improper fractions on Line 1 — zero exceptions!</p>
        </div>
      </div>

      {/* Panel 2: Reverse Percentage Bar Model vs Trap */}
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>2. Reverse Percentage Bar Model vs #1 Exam Trap (Extended)</strong>
          <span>See visually WHY Reverse % divides by the multiplier instead of adding % back</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select reverse percentage type">
          <button type="button" aria-pressed={revMode === "discount"} className={s.diagTabBtn} onClick={() => setRevMode("discount")}>
            20% Discount ($480 → $600)
          </button>
          <button type="button" aria-pressed={revMode === "profit"} className={s.diagTabBtn} onClick={() => setRevMode("profit")}>
            15% Profit (276 → 240 SAR)
          </button>
        </div>

        <svg viewBox="0 0 500 184" className={s.diagSvg} role="img" aria-label="Reverse percentage bar model">
          {revMode === "discount" ? (
            <g>
              <text x="20" y="24" fontSize="11" fontWeight="900" fill="var(--bio-teal)">100% ORIGINAL PRICE = ?</text>
              <rect x="20" y="32" width="460" height="30" rx="6" fill="#00747d" fillOpacity="0.16" stroke="var(--bio-teal)" strokeWidth="2" />
              <text x="250" y="52" textAnchor="middle" fontSize="12" fontWeight="900" fill="var(--bio-teal)">100% = $480 ÷ 0.80 = $600 ✓</text>

              <text x="20" y="84" fontSize="11" fontWeight="900" fill="#1e7a4c">SALE PRICE = 80% ($480) + 20% OFF ($120)</text>
              <rect x="20" y="92" width="368" height="30" rx="6" fill="#1e7a4c" fillOpacity="0.22" stroke="#1e7a4c" strokeWidth="2" />
              <text x="204" y="112" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1e7a4c">80% = $480 (m = 0.80)</text>
              <rect x="388" y="92" width="92" height="30" rx="6" fill="#b32245" fillOpacity="0.18" stroke="#b32245" strokeWidth="1.8" strokeDasharray="4 3" />
              <text x="434" y="112" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#b32245">−20%</text>

              <rect x="20" y="138" width="460" height="34" rx="8" fill="#fef2f2" stroke="var(--bio-crimson)" strokeWidth="1.6" />
              <text x="250" y="159" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">
                ✕ TRAP: $480 + 20% of $480 = $576 (short by $24 — wrong base!)
              </text>
            </g>
          ) : (
            <g>
              <text x="20" y="24" fontSize="11" fontWeight="900" fill="var(--bio-teal)">100% COST PRICE = ?</text>
              <rect x="20" y="32" width="380" height="30" rx="6" fill="#00747d" fillOpacity="0.16" stroke="var(--bio-teal)" strokeWidth="2" />
              <text x="210" y="52" textAnchor="middle" fontSize="12" fontWeight="900" fill="var(--bio-teal)">100% = 276 ÷ 1.15 = 240 SAR ✓</text>

              <text x="20" y="84" fontSize="11" fontWeight="900" fill="#1e7a4c">SELLING PRICE = 115% (276 SAR)</text>
              <rect x="20" y="92" width="380" height="30" rx="6" fill="#1e7a4c" fillOpacity="0.2" stroke="#1e7a4c" strokeWidth="2" />
              <text x="210" y="112" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1e7a4c">100% Cost (240)</text>
              <rect x="400" y="92" width="80" height="30" rx="6" fill="#d97724" fillOpacity="0.25" stroke="#d97724" strokeWidth="2" />
              <text x="440" y="112" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#d97724">+15% (36)</text>

              <rect x="20" y="138" width="460" height="34" rx="8" fill="#fef2f2" stroke="var(--bio-crimson)" strokeWidth="1.6" />
              <text x="250" y="159" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">
                ✕ TRAP: 276 − 15% of 276 = 234.60 (WRONG! Divide by 1.15!)
              </text>
            </g>
          )}
        </svg>
        <div className={s.diagCallout}>
          <p><strong>5-Second Check:</strong> Always multiply your reverse-% answer back by the multiplier — it MUST land exactly on the given New price!</p>
        </div>
      </div>

      {/* Panel 3 (Full-Width): Successive Percentage Change Bar Cascade */}
      <div className={`${s.diagPanel} ${s.diagPanelWide}`}>
        <div className={s.diagPanelHead}>
          <strong>3. Why Successive Percentages NEVER Simply Add (Multiplier Cascade)</strong>
          <span>Tap any two-step change to watch the proportional bar expand &amp; shrink</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select successive percentage example">
          {SUCC_CASES.map((c) => (
            <button key={c.id} type="button" aria-pressed={c.id === succ.id} className={s.diagTabBtn} onClick={() => setSuccId(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
        <svg viewBox="0 0 760 132" className={s.diagSvg} role="img" aria-label={`Successive percentage cascade for ${succ.label}`}>
          {/* Start 100 */}
          <text x="20" y="28" fontSize="11" fontWeight="800" fill="#334155">Start (100%)</text>
          <rect x="135" y="13" width="260" height="22" rx="5" fill="#64748b" fillOpacity="0.3" stroke="#475569" strokeWidth="1.6" />
          <text x="406" y="28" fontSize="11.5" fontWeight="900" fill="#0f172a">100</text>

          {/* Step 1 */}
          <text x="20" y="66" fontSize="11" fontWeight="800" fill="var(--bio-teal)">{succ.s1}</text>
          <rect x="135" y="51" width={Math.round(2.6 * step1Val)} height="22" rx="5" fill="#00747d" fillOpacity="0.28" stroke="var(--bio-teal)" strokeWidth="1.8" />
          <text x={146 + Math.round(2.6 * step1Val)} y="66" fontSize="11.5" fontWeight="900" fill="var(--bio-teal)">{step1Val}</text>

          {/* Step 2 */}
          <text x="20" y="104" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">{succ.s2}</text>
          <rect x="135" y="89" width={Math.round(2.6 * step2Val)} height="22" rx="5" fill="#b32245" fillOpacity="0.26" stroke="var(--bio-crimson)" strokeWidth="2" />
          <text x={146 + Math.round(2.6 * step2Val)} y="104" fontSize="11.5" fontWeight="900" fill="var(--bio-crimson)">
            {step2Val}  →  {succ.net}
          </text>
        </svg>
      </div>
    </div>
  );
}

/* ============================================================================
   Ch. 5 Part 2 (math-ch5-stdform):
   1. Animated Digit-by-Digit Decimal-Hop Arc Counter
   2. Interactive Non-Calculator 4-Operation Standard Form Engine
   3. Full-Width Cosmic-to-Atomic Powers-of-10 Scale Ladder
   ============================================================================ */
const HOP_CASES = [
  { id: "big", label: "320 000 → 3.2×10⁵", digits: ["3", "2", "0", "0", "0", "0"], hops: 5, dir: "left" as const, final: "3.2 × 10⁵", note: "Decimal jumps 5 places LEFT from the end to sit after '3' → positive +5!" },
  { id: "small", label: "0.00042 → 4.2×10⁻⁴", digits: ["0", ".", "0", "0", "0", "4", "2"], hops: 4, dir: "right" as const, final: "4.2 × 10⁻⁴", note: "Decimal jumps 4 places RIGHT to sit after '4' (4th place after point) → negative −4!" },
  { id: "high", label: "Fix: 35×10⁷", digits: ["3", "5", "×", "10⁷"], hops: 1, dir: "renormHigh" as const, final: "3.5 × 10⁸", note: "35 = 3.5 × 10¹ → Front gets 10× smaller, so exponent rises +1 (7 → 8)!" },
  { id: "low", label: "Fix: 0.3×10⁻⁵", digits: ["0", ".", "3", "×", "10⁻⁵"], hops: 1, dir: "renormLow" as const, final: "3 × 10⁻⁶", note: "0.3 = 3 × 10⁻¹ → Front gets 10× bigger, so exponent drops −1 (−5 − 1 = −6, NOT −4)!" },
] as const;

const STD_OPS = [
  {
    id: "mul",
    label: "Multiply (×)",
    prob: "(5 × 10⁴) × (7 × 10³)",
    s1: "Fronts: 5 × 7 = 35",
    s2: "Powers (ADD): 4 + 3 = 7 → 35 × 10⁷",
    s3: "Re-normalise: (3.5 × 10¹) × 10⁷ = 3.5 × 10⁸",
  },
  {
    id: "div",
    label: "Divide (÷ −(−))",
    prob: "(4.5 × 10⁸) ÷ (9 × 10⁻⁴)",
    s1: "Fronts: 4.5 ÷ 9 = 0.5",
    s2: "Powers (SUBTRACT): 8 − (−4) = 12 → 0.5 × 10¹²",
    s3: "Re-normalise: (5 × 10⁻¹) × 10¹² = 5 × 10¹¹",
  },
  {
    id: "add",
    label: "Add (+ Match)",
    prob: "(3 × 10⁴) + (4 × 10³)",
    s1: "Larger power is 10⁴ → rewrite 4×10³ = 0.4×10⁴",
    s2: "Add fronts ONLY: (3 + 0.4) × 10⁴",
    s3: "Final: 3.4 × 10⁴  (NEVER add powers!)",
  },
  {
    id: "sub",
    label: "Subtract (− Match)",
    prob: "(7.1 × 10⁹) − (4.3 × 10⁷)",
    s1: "Larger power is 10⁹ → 4.3×10⁷ = 0.043×10⁹",
    s2: "Subtract fronts: (7.100 − 0.043) × 10⁹",
    s3: "Final: 7.057 × 10⁹  (1 ≤ 7.057 < 10 ✓)",
  },
] as const;

function Ch5StdFormDiagram() {
  const [hopId, setHopId] = useState<(typeof HOP_CASES)[number]["id"]>("small");
  const [opId, setOpId] = useState<(typeof STD_OPS)[number]["id"]>("div");
  const hc = HOP_CASES.find((h) => h.id === hopId) ?? HOP_CASES[0];
  const so = STD_OPS.find((o) => o.id === opId) ?? STD_OPS[0];

  return (
    <div className={s.diagGrid}>
      {/* Panel 1: Digit-by-Digit Decimal-Hop Arc Counter */}
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>1. Digit-by-Digit Decimal-Hop Arc Visualizer</strong>
          <span>Count EVERY curved hop arc to lock in the sign and size of n</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select decimal hop example">
          {HOP_CASES.map((item) => (
            <button key={item.id} type="button" aria-pressed={item.id === hc.id} className={s.diagTabBtn} onClick={() => setHopId(item.id)}>
              {item.label}
            </button>
          ))}
        </div>

        <svg viewBox="0 0 500 184" className={s.diagSvg} role="img" aria-label={`Decimal hop arcs for ${hc.label}`}>
          {hc.dir === "left" && (
            <g>
              {hc.digits.map((d, i) => (
                <g key={i}>
                  <rect x={46 + i * 54} y="66" width="44" height="46" rx="8" fill={i === 0 ? "#e6f5f6" : "var(--bio-paper)"} stroke={i === 0 ? "var(--bio-teal)" : "#94a3b8"} strokeWidth="2" />
                  <text x={68 + i * 54} y="96" textAnchor="middle" fontSize="20" fontWeight="900" fill="#0f172a">{d}</text>
                </g>
              ))}
              {/* 5 curved hops right-to-left */}
              {[0, 1, 2, 3, 4].map((h) => {
                const xStart = 368 - h * 54;
                const xEnd = xStart - 54;
                return (
                  <g key={h}>
                    <path d={`M ${xStart} 62 Q ${(xStart + xEnd) / 2} 28 ${xEnd} 62`} fill="none" stroke="var(--bio-crimson)" strokeWidth="2.4" />
                    <text x={(xStart + xEnd) / 2} y="38" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-crimson)">{h + 1}</text>
                  </g>
                );
              })}
              <circle cx="95" cy="108" r="4.5" fill="var(--bio-crimson)" />
              <text x="250" y="152" textAnchor="middle" fontSize="15" fontWeight="900" fill="var(--bio-teal)">5 hops left → 3.2 × 10⁵</text>
            </g>
          )}
          {hc.dir === "right" && (
            <g>
              {hc.digits.map((d, i) => (
                <g key={i}>
                  <rect x={28 + i * 54} y="66" width="44" height="46" rx="8" fill={d === "4" ? "#fef2f2" : "var(--bio-paper)"} stroke={d === "4" ? "var(--bio-crimson)" : "#94a3b8"} strokeWidth="2" />
                  <text x={50 + i * 54} y="96" textAnchor="middle" fontSize="20" fontWeight="900" fill="#0f172a">{d}</text>
                </g>
              ))}
              {/* 4 curved hops left-to-right from decimal point to after '4' */}
              {[0, 1, 2, 3].map((h) => {
                const xStart = 104 + h * 54;
                const xEnd = xStart + 54;
                return (
                  <g key={h}>
                    <path d={`M ${xStart} 62 Q ${(xStart + xEnd) / 2} 28 ${xEnd} 62`} fill="none" stroke="var(--bio-teal)" strokeWidth="2.4" />
                    <text x={(xStart + xEnd) / 2} y="38" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-teal)">{h + 1}</text>
                  </g>
                );
              })}
              <circle cx="348" cy="108" r="4.5" fill="var(--bio-teal)" />
              <text x="250" y="152" textAnchor="middle" fontSize="15" fontWeight="900" fill="var(--bio-crimson)">4th place after point → 4.2 × 10⁻⁴</text>
            </g>
          )}
          {(hc.dir === "renormHigh" || hc.dir === "renormLow") && (
            <g>
              {/* Seesaw beam */}
              <line x1="70" y1="108" x2="430" y2={hc.dir === "renormHigh" ? "82" : "134"} stroke="#334155" strokeWidth="4" />
              <polygon points="236,126 264,126 250,95" fill="var(--bio-teal)" />
              <rect x="46" y="42" width="142" height="50" rx="10" fill="#fff7ed" stroke="#d97724" strokeWidth="2" />
              <text x="117" y="64" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#d97724">
                {hc.dir === "renormHigh" ? "Front ↓ 10× (35→3.5)" : "Front ↑ 10× (0.3→3)"}
              </text>
              <text x="117" y="82" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0f172a">
                {hc.dir === "renormHigh" ? "3.5 × 10¹" : "3 × 10⁻¹"}
              </text>

              <rect x="312" y="28" width="148" height="50" rx="10" fill="#e6f5f6" stroke="var(--bio-teal)" strokeWidth="2" />
              <text x="386" y="50" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-teal)">
                {hc.dir === "renormHigh" ? "Power ↑ +1 (7→8)" : "Power ↓ −1 (−5→−6)"}
              </text>
              <text x="386" y="68" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="var(--bio-crimson)">
                {hc.final}
              </text>
              <text x="250" y="164" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="var(--bio-teal)">
                Seesaw Law: Opposite move keeps total value 100% identical!
              </text>
            </g>
          )}
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Rule:</strong> {hc.note}</p>
        </div>
      </div>

      {/* Panel 2: Non-Calculator 4-Operation Standard Form Engine */}
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>2. Non-Calculator 4-Operation Standard Form Engine</strong>
          <span>Tap ×, ÷, +, or − to walk through every Paper 2 method mark</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select standard form operation">
          {STD_OPS.map((item) => (
            <button key={item.id} type="button" aria-pressed={item.id === so.id} className={s.diagTabBtn} onClick={() => setOpId(item.id)}>
              {item.label}
            </button>
          ))}
        </div>

        <svg viewBox="0 0 500 184" className={s.diagSvg} role="img" aria-label={`Standard form ${so.label} steps`}>
          <rect x="20" y="12" width="460" height="36" rx="8" fill="#0f172a" />
          <text x="250" y="35" textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#ffffff">{so.prob}</text>

          <rect x="20" y="58" width="460" height="34" rx="8" fill="#e6f5f6" stroke="var(--bio-teal)" strokeWidth="1.6" />
          <text x="36" y="80" fontSize="11.5" fontWeight="800" fill="var(--bio-teal)">Step 1: {so.s1}</text>

          <rect x="20" y="100" width="460" height="34" rx="8" fill="#fff7ed" stroke="#d97724" strokeWidth="1.6" />
          <text x="36" y="122" fontSize="11.5" fontWeight="800" fill="#b45309">Step 2: {so.s2}</text>

          <rect x="20" y="142" width="460" height="34" rx="8" fill="#ecfdf5" stroke="#1e7a4c" strokeWidth="2" />
          <text x="36" y="164" fontSize="12" fontWeight="900" fill="#1e7a4c">Step 3: {so.s3}</text>
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Exam Reminder:</strong> Never copy calculator <code>4.2E-4</code> — write <strong>4.2 × 10⁻⁴</strong> explicitly!</p>
        </div>
      </div>

      {/* Panel 3 (Full-Width): Cosmic-to-Atomic Scale Ladder + Negative Power Ordering */}
      <div className={`${s.diagPanel} ${s.diagPanelWide}`}>
        <div className={s.diagPanelHead}>
          <strong>3. Powers-of-10 Scale Ladder (Atomic → Cosmic) &amp; Negative Ordering Rule</strong>
          <span>Moving RIGHT always means LARGER — notice −2 &gt; −3 &gt; −4!</span>
        </div>
        <svg viewBox="0 0 760 124" className={s.diagSvg} role="img" aria-label="Scale ladder from 10^-26 carbon atom to 10^24 stars showing left is smaller and right is larger">
          <line x1="36" y1="62" x2="724" y2="62" stroke="var(--bio-teal)" strokeWidth="3.5" />
          <polygon points="722,55 738,62 722,69" fill="var(--bio-teal)" />
          {[
            { x: 64, pow: "10⁻²⁶", lbl: "Carbon atom (kg)", c: "#b32245" },
            { x: 194, pow: "10⁻⁴", lbl: "0.00042", c: "#b32245" },
            { x: 312, pow: "10⁻²", lbl: "0.027 (> 10⁻⁴!)", c: "#d97724" },
            { x: 430, pow: "10⁰", lbl: "1 (= ordinary)", c: "#475569" },
            { x: 550, pow: "10⁴", lbl: "8.64×10⁴ s/day", c: "#00747d" },
            { x: 676, pow: "10²⁴", lbl: "Stars in universe", c: "#1e7a4c" },
          ].map((pt) => (
            <g key={pt.pow}>
              <circle cx={pt.x} cy="62" r="7.5" fill={pt.c} stroke="#fff" strokeWidth="2" />
              <text x={pt.x} y="40" textAnchor="middle" fontSize="12.5" fontWeight="900" fill={pt.c}>{pt.pow}</text>
              <text x={pt.x} y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill="currentColor">{pt.lbl}</text>
            </g>
          ))}
          <text x="380" y="114" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-crimson)">
            ORDERING RULE: Compare the EXPONENT n first (10⁻² &gt; 10⁻³ &gt; 10⁻⁴), then compare front number A for ties!
          </text>
        </svg>
      </div>
    </div>
  );
}

/* ============================================================================
   Per-Section Custom Illustrated SVG Micro-Diagrams (ALL 10 sections: 3.1–3.6, 5.1–5.4)
   ============================================================================ */
export function MathSectionDiagram({ section }: { section: string }) {
  switch (section) {
    case "3.1":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual concept: Parallel lines Z, F, C and X angle patterns">
          <figcaption className={s.inlineDiagBar}>Visual Concept · 4 Angle Rules (Use Formal Names, Never Z/F/C!)</figcaption>
          <svg viewBox="0 0 640 116" className={s.inlineDiagSvg} role="img" aria-label="Alternate equal, Corresponding equal, Co-interior sum 180, Vertically opposite equal">
            {[
              { x: 12, title: "Alternate (=)", sub: "Opposite sides inside", eq: "a = b", c: "#b32245" },
              { x: 169, title: "Corresponding (=)", sub: "Matching corners", eq: "a = b", c: "#00747d" },
              { x: 326, title: "Co-interior (180°)", sub: "Same side inside", eq: "a + b = 180°", c: "#d97724" },
              { x: 483, title: "Vert. Opp. (=)", sub: "Crossing X lines", eq: "a = b", c: "#1e7a4c" },
            ].map((card) => (
              <g key={card.title}>
                <rect x={card.x} y="12" width="145" height="92" rx="10" fill="var(--bio-paper)" stroke={card.c} strokeWidth="2" />
                <rect x={card.x} y="12" width="145" height="24" rx="8" fill={card.c} />
                <text x={card.x + 72.5} y="28" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#fff">{card.title}</text>
                <text x={card.x + 72.5} y="58" textAnchor="middle" fontSize="14" fontWeight="900" fill={card.c}>{card.eq}</text>
                <text x={card.x + 72.5} y="80" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="currentColor">{card.sub}</text>
                <text x={card.x + 72.5} y="96" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#64748b">Check ∥ arrows!</text>
              </g>
            ))}
          </svg>
        </figure>
      );

    case "3.2":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual concept: Isosceles hatch-mark rule and Exterior Angle Theorem">
          <figcaption className={s.inlineDiagBar}>Visual Concept · Isosceles Hatch Rule &amp; Exterior Angle Theorem (e = a + b)</figcaption>
          <svg viewBox="0 0 640 120" className={s.inlineDiagSvg} role="img" aria-label="Left shows rotated isosceles triangle with equal angles opposite equal sides; right shows exterior angle e equals a plus b">
            {/* Left: Isosceles */}
            <rect x="12" y="10" width="298" height="100" rx="10" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.8" />
            <polygon points="78,24 38,94 148,94" fill="#00747d" fillOpacity="0.12" stroke="#0f172a" strokeWidth="2.4" />
            <line x1="52" y1="56" x2="64" y2="62" stroke="var(--bio-crimson)" strokeWidth="2.6" />
            <line x1="108" y1="56" x2="120" y2="62" stroke="var(--bio-crimson)" strokeWidth="2.6" />
            <text x="58" y="88" fontSize="11" fontWeight="900" fill="var(--bio-teal)">x</text>
            <text x="122" y="88" fontSize="11" fontWeight="900" fill="var(--bio-teal)">x</text>
            <text x="232" y="42" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-teal)">Isosceles Rule</text>
            <text x="232" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">Equal angles sit</text>
            <text x="232" y="80" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--bio-crimson)">OPPOSITE equal sides!</text>
            <text x="232" y="98" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748b">Sum = 180°</text>

            {/* Right: Exterior angle theorem */}
            <rect x="330" y="10" width="298" height="100" rx="10" fill="var(--bio-paper)" stroke="var(--bio-crimson)" strokeWidth="1.8" />
            <polygon points="402,26 352,94 452,94" fill="#b32245" fillOpacity="0.1" stroke="#0f172a" strokeWidth="2.4" />
            <line x1="452" y1="94" x2="504" y2="94" stroke="var(--bio-crimson)" strokeWidth="2.8" />
            <text x="400" y="46" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-teal)">a</text>
            <text x="372" y="88" fontSize="11" fontWeight="900" fill="var(--bio-teal)">b</text>
            <text x="468" y="88" fontSize="12" fontWeight="900" fill="var(--bio-crimson)">e</text>
            <text x="562" y="44" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="var(--bio-crimson)">e = a + b</text>
            <text x="562" y="66" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="currentColor">Exterior = sum of</text>
            <text x="562" y="82" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="currentColor">2 opposite interiors</text>
          </svg>
        </figure>
      );

    case "3.3":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual concept: Quadrilateral symmetry count and 90-degree diagonals">
          <figcaption className={s.inlineDiagBar}>Visual Concept · Symmetry Lines vs 90° Diagonals (Exam Gold!)</figcaption>
          <svg viewBox="0 0 640 110" className={s.inlineDiagSvg} role="img" aria-label="Square 4 lines 90 degrees, Rhombus 2 lines 90 degrees, Kite 1 line 90 degrees, Rectangle 2 lines no 90, Parallelogram 0 lines">
            {[
              { x: 10, n: "Square", l: "4 sym", d: "90° ✓", c: "#1e7a4c" },
              { x: 136, n: "Rhombus", l: "2 sym", d: "90° ✓", c: "#00747d" },
              { x: 262, n: "Kite", l: "1 sym", d: "90° ✓", c: "#0e5081" },
              { x: 388, n: "Rectangle", l: "2 sym", d: "NOT 90°", c: "#d97724" },
              { x: 514, n: "Parallelog.", l: "0 sym!", d: "NOT 90°", c: "#b32245" },
            ].map((q) => (
              <g key={q.n}>
                <rect x={q.x} y="14" width="116" height="82" rx="9" fill="var(--bio-paper)" stroke={q.c} strokeWidth="2" />
                <text x={q.x + 58} y="35" textAnchor="middle" fontSize="11.5" fontWeight="900" fill={q.c}>{q.n}</text>
                <text x={q.x + 58} y="58" textAnchor="middle" fontSize="12" fontWeight="900" fill="currentColor">{q.l}</text>
                <text x={q.x + 58} y="80" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={q.d.includes("✓") ? "#1e7a4c" : "#b32245"}>{q.d}</text>
              </g>
            ))}
          </svg>
        </figure>
      );

    case "3.4":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual concept: Fast two-step exterior angle route to find polygon sides n">
          <figcaption className={s.inlineDiagBar}>Visual Concept · 2-Step Regular Polygon n-Finder (Interior → Exterior → n)</figcaption>
          <svg viewBox="0 0 640 108" className={s.inlineDiagSvg} role="img" aria-label="Given interior 150 degrees, step 1 subtract from 180 to get exterior 30 degrees, step 2 divide 360 by 30 to get 12 sides">
            <rect x="14" y="18" width="166" height="72" rx="10" fill="var(--bio-paper)" stroke="#0f172a" strokeWidth="1.8" />
            <text x="97" y="42" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#64748b">GIVEN INTERIOR</text>
            <text x="97" y="70" textAnchor="middle" fontSize="16" fontWeight="900" fill="#0f172a">i = 150°</text>

            <text x="206" y="60" textAnchor="middle" fontSize="18" fontWeight="900" fill="var(--bio-teal)">→</text>

            <rect x="232" y="18" width="184" height="72" rx="10" fill="#fef2f2" stroke="var(--bio-crimson)" strokeWidth="2" />
            <text x="324" y="42" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-crimson)">1. EXTERIOR (180° − i)</text>
            <text x="324" y="70" textAnchor="middle" fontSize="15.5" fontWeight="900" fill="var(--bio-crimson)">e = 30°</text>

            <text x="442" y="60" textAnchor="middle" fontSize="18" fontWeight="900" fill="var(--bio-teal)">→</text>

            <rect x="468" y="18" width="158" height="72" rx="10" fill="#ecfdf5" stroke="#1e7a4c" strokeWidth="2" />
            <text x="547" y="42" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#1e7a4c">2. n = 360° ÷ e</text>
            <text x="547" y="70" textAnchor="middle" fontSize="16" fontWeight="900" fill="#1e7a4c">n = 12 sides</text>
          </svg>
        </figure>
      );

    case "3.5":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual concept: Sector versus Segment and Circle Formulas">
          <figcaption className={s.inlineDiagBar}>Visual Concept · Sector (Pizza Slice) vs Segment (Chord Cut)</figcaption>
          <svg viewBox="0 0 640 116" className={s.inlineDiagSvg} role="img" aria-label="Side by side circles comparing sector bounded by two radii and arc versus segment bounded by chord and arc">
            <rect x="14" y="10" width="298" height="96" rx="10" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.8" />
            <circle cx="74" cy="58" r="36" fill="none" stroke="#0f172a" strokeWidth="2" />
            <path d="M 74 58 L 110 58 A 36 36 0 0 0 92 26.8 Z" fill="#00747d" fillOpacity="0.35" stroke="var(--bio-teal)" strokeWidth="2" />
            <text x="206" y="40" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="var(--bio-teal)">SECTOR = Slice</text>
            <text x="206" y="62" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="currentColor">2 radii + 1 arc</text>
            <text x="206" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">Reaches centre O</text>

            <rect x="328" y="10" width="298" height="96" rx="10" fill="var(--bio-paper)" stroke="var(--bio-crimson)" strokeWidth="1.8" />
            <circle cx="388" cy="58" r="36" fill="none" stroke="#0f172a" strokeWidth="2" />
            <path d="M 362 33 L 414 33 A 36 36 0 0 0 362 33 Z" fill="#b32245" fillOpacity="0.35" stroke="var(--bio-crimson)" strokeWidth="2" />
            <text x="520" y="40" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="var(--bio-crimson)">SEGMENT = Cap</text>
            <text x="520" y="62" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="currentColor">1 straight chord + 1 arc</text>
            <text x="520" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">Does NOT touch O</text>
          </svg>
        </figure>
      );

    case "3.6":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual concept: Keep compass arcs visible to earn construction marks">
          <figcaption className={s.inlineDiagBar}>Visual Concept · Visible Compass Arcs = [M1] · Erased Arcs = 0 Marks!</figcaption>
          <svg viewBox="0 0 640 112" className={s.inlineDiagSvg} role="img" aria-label="Correct construction showing intersecting dashed compass arcs versus wrong construction with arcs erased">
            <rect x="14" y="12" width="320" height="88" rx="10" fill="#1e7a4c" fillOpacity="0.08" stroke="#1e7a4c" strokeWidth="2" />
            <line x1="42" y1="82" x2="152" y2="82" stroke="#0f172a" strokeWidth="2.4" />
            <line x1="42" y1="82" x2="108" y2="34" stroke="#0f172a" strokeWidth="2.4" />
            <line x1="152" y1="82" x2="108" y2="34" stroke="#0f172a" strokeWidth="2.4" />
            <path d="M 90 28 A 70 70 0 0 1 124 46" fill="none" stroke="var(--bio-crimson)" strokeWidth="2.2" strokeDasharray="4 2" />
            <path d="M 94 44 A 62 62 0 0 1 126 28" fill="none" stroke="var(--bio-teal)" strokeWidth="2.2" strokeDasharray="4 2" />
            <text x="242" y="46" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1e7a4c">✓ FULL 3/3 MARKS</text>
            <text x="242" y="68" textAnchor="middle" fontSize="10" fontWeight="800" fill="currentColor">Crossing arcs clearly visible!</text>

            <rect x="352" y="12" width="274" height="88" rx="10" fill="#b32245" fillOpacity="0.08" stroke="#b32245" strokeWidth="2" />
            <polygon points="376,82 470,82 432,34" fill="none" stroke="#94a3b8" strokeWidth="2" />
            <text x="548" y="46" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#b32245">✕ ARCS ERASED</text>
            <text x="548" y="68" textAnchor="middle" fontSize="10" fontWeight="800" fill="currentColor">No proof of compasses!</text>
          </svg>
        </figure>
      );

    case "5.1":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual concept: Fraction of a quantity divide by bottom then multiply by top">
          <figcaption className={s.inlineDiagBar}>Visual Concept · Fraction of Amount = ÷ Bottom FIRST, then × Top!</figcaption>
          <svg viewBox="0 0 640 106" className={s.inlineDiagSvg} role="img" aria-label="Example 5/12 of 84: divide 84 by 12 to get 7, then multiply 7 by 5 to get 35">
            <rect x="14" y="18" width="166" height="70" rx="10" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.8" />
            <text x="97" y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-teal)">QUESTION</text>
            <text x="97" y="70" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">5/12 of 84</text>
            <text x="206" y="58" textAnchor="middle" fontSize="18" fontWeight="900" fill="var(--bio-teal)">→</text>
            <rect x="232" y="18" width="184" height="70" rx="10" fill="#fff7ed" stroke="#d97724" strokeWidth="2" />
            <text x="324" y="44" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#d97724">1. ÷ DENOMINATOR</text>
            <text x="324" y="70" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">84 ÷ 12 = 7</text>
            <text x="442" y="58" textAnchor="middle" fontSize="18" fontWeight="900" fill="var(--bio-teal)">→</text>
            <rect x="468" y="18" width="158" height="70" rx="10" fill="#ecfdf5" stroke="#1e7a4c" strokeWidth="2" />
            <text x="547" y="44" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#1e7a4c">2. × NUMERATOR</text>
            <text x="547" y="70" textAnchor="middle" fontSize="15.5" fontWeight="900" fill="#1e7a4c">7 × 5 = 35</text>
          </svg>
        </figure>
      );

    case "5.2":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual concept: Never add denominators vs Keep-Flip-Change">
          <figcaption className={s.inlineDiagBar}>Visual Concept · LCD for + / − vs Keep–Flip–Change for ÷</figcaption>
          <svg viewBox="0 0 640 110" className={s.inlineDiagSvg} role="img" aria-label="Left shows LCD rule for addition and subtraction; right shows Keep Flip Change for division">
            <rect x="14" y="12" width="298" height="86" rx="10" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.8" />
            <text x="163" y="34" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="var(--bio-teal)">+ / − NEEDS LCD (Tops Only!)</text>
            <text x="163" y="58" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="currentColor">1/3 + 1/4 = 4/12 + 3/12 = 7/12</text>
            <text x="163" y="82" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--bio-crimson)">✕ NEVER write 2/7!</text>

            <rect x="328" y="12" width="298" height="86" rx="10" fill="var(--bio-paper)" stroke="var(--bio-crimson)" strokeWidth="1.8" />
            <text x="477" y="34" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="var(--bio-crimson)">÷ USES KEEP · FLIP · CHANGE</text>
            <text x="477" y="58" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="currentColor">7/4 ÷ 7/8 = 7/4 × 8/7 = 2</text>
            <text x="477" y="82" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1e7a4c">Flip 2nd fraction ONLY after improper!</text>
          </svg>
        </figure>
      );

    case "5.3":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual concept: Forward percentage multiplies while reverse percentage divides">
          <figcaption className={s.inlineDiagBar}>Visual Concept · Two-Way Multiplier Bridge (Forward × m · Reverse ÷ m)</figcaption>
          <svg viewBox="0 0 640 112" className={s.inlineDiagSvg} role="img" aria-label="Original 100 percent multiplies by m to reach New, and New divides by m to return to Original">
            <rect x="24" y="28" width="150" height="58" rx="10" fill="#00747d" />
            <text x="99" y="52" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">ORIGINAL</text>
            <text x="99" y="72" textAnchor="middle" fontSize="14" fontWeight="900" fill="#fff">100%</text>

            <path d="M 184 42 Q 320 6 456 42" fill="none" stroke="#1e7a4c" strokeWidth="3" />
            <polygon points="452,35 464,43 450,47" fill="#1e7a4c" />
            <text x="320" y="22" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1e7a4c">FORWARD: × multiplier m</text>

            <path d="M 456 72 Q 320 108 184 72" fill="none" stroke="#b32245" strokeWidth="3" />
            <polygon points="188,67 176,71 190,79" fill="#b32245" />
            <text x="320" y="102" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#b32245">REVERSE (Ext.): ÷ multiplier m</text>

            <rect x="466" y="28" width="150" height="58" rx="10" fill="#b32245" />
            <text x="541" y="52" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">NEW / SALE</text>
            <text x="541" y="72" textAnchor="middle" fontSize="14" fontWeight="900" fill="#fff">(100 ± p)%</text>
          </svg>
        </figure>
      );

    case "5.4":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual concept: Bracket re-normalisation prevents exponent sign errors">
          <figcaption className={s.inlineDiagBar}>Visual Concept · Foolproof Bracket Re-Normalisation (Zero Sign Slips!)</figcaption>
          <svg viewBox="0 0 640 112" className={s.inlineDiagSvg} role="img" aria-label="35 times 10^7 becomes (3.5 times 10^1) times 10^7 equals 3.5 times 10^8; 0.3 times 10^-5 becomes (3 times 10^-1) times 10^-5 equals 3 times 10^-6">
            <rect x="14" y="12" width="298" height="88" rx="10" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.8" />
            <text x="163" y="34" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="var(--bio-teal)">When A ≥ 10 (Too Big)</text>
            <text x="163" y="58" textAnchor="middle" fontSize="12" fontWeight="800" fill="currentColor">35 × 10⁷ = (3.5 × 10¹) × 10⁷</text>
            <text x="163" y="84" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#1e7a4c">= 3.5 × 10⁸</text>

            <rect x="328" y="12" width="298" height="88" rx="10" fill="var(--bio-paper)" stroke="var(--bio-crimson)" strokeWidth="1.8" />
            <text x="477" y="34" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="var(--bio-crimson)">When A &lt; 1 (Too Small)</text>
            <text x="477" y="58" textAnchor="middle" fontSize="12" fontWeight="800" fill="currentColor">0.3 × 10⁻⁵ = (3 × 10⁻¹) × 10⁻⁵</text>
            <text x="477" y="84" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="var(--bio-crimson)">= 3 × 10⁻⁶  (NOT 10⁻⁴!)</text>
          </svg>
        </figure>
      );

    default:
      return null;
  }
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
