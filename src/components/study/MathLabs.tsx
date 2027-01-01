"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";
import s from "./BiologyChapter.module.css";

/* Ch. 3 Part 1 Lab: Interactive Regular Polygon & Interior/Exterior Solver */
function Ch3AnglesLab() {
  const [sides, setSides] = useState(8);
  const intSum = (sides - 2) * 180;
  const ext = 360 / sides;
  const intr = 180 - ext;
  const fmt = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(2));

  return (
    <div className={s.labCard}>
      <div className={s.labHead}>
        <div>
          <h4 className={s.labTitle}>Interactive Polygon Angle &amp; Reverse-n Solver</h4>
          <p className={s.labSub}>Slide the number of sides n (3 to 20) to verify (n − 2) × 180°, exterior = 360° ÷ n, and I + E = 180° live.</p>
        </div>
      </div>
      <div className={s.labBody}>
        <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700 }}>
          Number of sides n = <strong>{sides}</strong>
          <input
            type="range"
            min={3}
            max={20}
            step={1}
            value={sides}
            onChange={(e) => setSides(Number(e.target.value))}
            style={{ width: "100%", marginTop: "0.35rem" }}
          />
        </label>
        <div className={s.diagCallout} style={{ marginTop: "0.75rem" }}>
          <p><strong>Interior Angle Sum:</strong> ({sides} − 2) × 180° = <strong>{intSum}°</strong> ({sides - 2} triangles)</p>
          <p><strong>Each Exterior Angle (regular):</strong> 360° ÷ {sides} = <strong>{fmt(ext)}°</strong></p>
          <p><strong>Each Interior Angle (regular):</strong> 180° − {fmt(ext)}° = <strong>{fmt(intr)}°</strong></p>
          <p><strong>Reverse Check:</strong> 360° ÷ (180° − {fmt(intr)}°) = <strong>{sides} sides</strong> ✓</p>
        </div>
      </div>
    </div>
  );
}

/* Ch. 3 Part 2 Lab: Interactive Circle & Sector Exact/Decimal Calculator */
function Ch3CirclesLab() {
  const [radius, setRadius] = useState(7);
  const [angle, setAngle] = useState(90);
  const d = radius * 2;
  const pi = 3.142;
  const circ = 2 * pi * radius;
  const area = pi * radius * radius;
  const arc = (angle / 360) * circ;
  const sector = (angle / 360) * area;

  return (
    <div className={s.labCard}>
      <div className={s.labHead}>
        <div>
          <h4 className={s.labTitle}>Interactive Circle, Semicircle &amp; Sector Calculator</h4>
          <p className={s.labSub}>Adjust radius r and sector angle θ to compare exact answers in terms of π and decimal values (π = 3.142).</p>
        </div>
      </div>
      <div className={s.labBody}>
        <div style={{ display: "grid", gap: "0.85rem", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
          <div className={s.diagCallout}>
            <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700 }}>
              Radius r = {radius} cm (Diameter d = {d} cm)
              <input type="range" min={2} max={20} step={1} value={radius} onChange={(e) => setRadius(Number(e.target.value))} style={{ width: "100%", marginTop: "0.3rem" }} />
            </label>
            <p><strong>Circumference:</strong> {d}π cm ≈ <strong>{circ.toFixed(1)} cm</strong></p>
            <p><strong>Area:</strong> {radius * radius}π cm² ≈ <strong>{area.toFixed(1)} cm²</strong></p>
            <p><strong>Semicircle Perimeter:</strong> {radius}π + {d} ≈ <strong>{(radius * pi + d).toFixed(1)} cm</strong></p>
          </div>
          <div className={s.diagCallout}>
            <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700 }}>
              Sector angle θ = {angle}° (fraction = {angle}/360)
              <input type="range" min={30} max={300} step={15} value={angle} onChange={(e) => setAngle(Number(e.target.value))} style={{ width: "100%", marginTop: "0.3rem" }} />
            </label>
            <p><strong>Arc length:</strong> ({angle}/360) × 2π({radius}) ≈ <strong>{arc.toFixed(2)} cm</strong></p>
            <p><strong>Sector area:</strong> ({angle}/360) × π({radius}²) ≈ <strong>{sector.toFixed(2)} cm²</strong></p>
            <p><strong>Sector perimeter:</strong> arc + 2r ≈ <strong>{(arc + d).toFixed(2)} cm</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Ch. 5 Part 1 Lab: Interactive Reverse Percentage vs Exam-Trap Lab */
function Ch5FractionsLab() {
  const [salePrice, setSalePrice] = useState(480);
  const [pct, setPct] = useState(20);
  const [kind, setKind] = useState<"discount" | "increase">("discount");

  const mult = kind === "discount" ? 1 - pct / 100 : 1 + pct / 100;
  const trueOrig = salePrice / mult;
  const trapOrig = kind === "discount" ? salePrice * (1 + pct / 100) : salePrice * (1 - pct / 100);

  return (
    <div className={s.labCard}>
      <div className={s.labHead}>
        <div>
          <h4 className={s.labTitle}>Interactive Reverse Percentage Lab (True Method vs #1 Trap)</h4>
          <p className={s.labSub}>Slide the new price and percentage change to see why dividing by the multiplier works — and why adding/subtracting % fails!</p>
        </div>
      </div>
      <div className={s.labBody}>
        <div className={s.diagTabs} role="group" aria-label="Change type">
          <button type="button" aria-pressed={kind === "discount"} className={s.diagTabBtn} onClick={() => setKind("discount")}>
            After {pct}% Discount (−{pct}%)
          </button>
          <button type="button" aria-pressed={kind === "increase"} className={s.diagTabBtn} onClick={() => setKind("increase")}>
            After {pct}% Increase (+{pct}%)
          </button>
        </div>
        <div style={{ display: "grid", gap: "0.75rem", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", marginTop: "0.6rem" }}>
          <label style={{ fontSize: "0.82rem", fontWeight: 700 }}>
            New / Sale Price: ${salePrice}
            <input type="range" min={120} max={960} step={20} value={salePrice} onChange={(e) => setSalePrice(Number(e.target.value))} style={{ width: "100%", marginTop: "0.3rem" }} />
          </label>
          <label style={{ fontSize: "0.82rem", fontWeight: 700 }}>
            Percentage Change: {pct}% (Multiplier m = {mult.toFixed(2)})
            <input type="range" min={5} max={50} step={5} value={pct} onChange={(e) => setPct(Number(e.target.value))} style={{ width: "100%", marginTop: "0.3rem" }} />
          </label>
        </div>
        <div className={s.diagCallout} style={{ marginTop: "0.75rem" }}>
          <p><strong>✓ CORRECT (Reverse %):</strong> ${salePrice} ÷ {mult.toFixed(2)} = <strong style={{ color: "var(--bio-teal)" }}>${trueOrig.toFixed(2)}</strong> &nbsp;(Check: ${trueOrig.toFixed(2)} × {mult.toFixed(2)} = ${salePrice}!)</p>
          <p><strong>✗ TRAP (wrong base):</strong> Taking {pct}% of ${salePrice} gives <strong style={{ color: "var(--bio-crimson)" }}>${trapOrig.toFixed(2)}</strong> — off by ${Math.abs(trueOrig - trapOrig).toFixed(2)}!</p>
        </div>
      </div>
    </div>
  );
}

/* Ch. 5 Part 2 Lab: Interactive Standard Form Multiply / Divide / Normaliser */
function Ch5StdFormLab() {
  const [a1, setA1] = useState(5);
  const [n1, setN1] = useState(4);
  const [a2, setA2] = useState(7);
  const [n2, setN2] = useState(3);
  const [op, setOp] = useState<"mul" | "div">("mul");

  const rawFront = op === "mul" ? a1 * a2 : a1 / a2;
  const rawPow = op === "mul" ? n1 + n2 : n1 - n2;
  let normFront = rawFront;
  let normPow = rawPow;
  while (normFront >= 10) {
    normFront /= 10;
    normPow += 1;
  }
  while (normFront > 0 && normFront < 1) {
    normFront *= 10;
    normPow -= 1;
  }
  const fmt = (v: number) => (Number.isInteger(v) ? String(v) : Number(v.toFixed(3)).toString());
  const needsFix = Math.abs(normPow - rawPow) > 0;

  return (
    <div className={s.labCard}>
      <div className={s.labHead}>
        <div>
          <h4 className={s.labTitle}>Interactive Standard Form Non-Calculator &amp; Seesaw Lab</h4>
          <p className={s.labSub}>Adjust both numbers and toggle × / ÷ to watch index laws and automatic re-normalisation into 1 ≤ A &lt; 10.</p>
        </div>
      </div>
      <div className={s.labBody}>
        <div className={s.diagTabs} role="group" aria-label="Select operation">
          <button type="button" aria-pressed={op === "mul"} className={s.diagTabBtn} onClick={() => setOp("mul")}>Multiply (×)</button>
          <button type="button" aria-pressed={op === "div"} className={s.diagTabBtn} onClick={() => setOp("div")}>Divide (÷)</button>
        </div>
        <div style={{ display: "grid", gap: "0.7rem", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", marginTop: "0.6rem" }}>
          <label style={{ fontSize: "0.82rem", fontWeight: 700 }}>
            First: {a1} × 10^{n1}
            <input type="range" min={1} max={9} step={1} value={a1} onChange={(e) => setA1(Number(e.target.value))} style={{ width: "100%" }} />
            <input type="range" min={-5} max={8} step={1} value={n1} onChange={(e) => setN1(Number(e.target.value))} style={{ width: "100%" }} />
          </label>
          <label style={{ fontSize: "0.82rem", fontWeight: 700 }}>
            Second: {a2} × 10^{n2}
            <input type="range" min={1} max={9} step={1} value={a2} onChange={(e) => setA2(Number(e.target.value))} style={{ width: "100%" }} />
            <input type="range" min={-5} max={8} step={1} value={n2} onChange={(e) => setN2(Number(e.target.value))} style={{ width: "100%" }} />
          </label>
        </div>
        <div className={s.diagCallout} style={{ marginTop: "0.75rem" }}>
          <p><strong>Step 1 (Raw index law):</strong> {fmt(rawFront)} × 10^{rawPow} &nbsp;({op === "mul" ? `${n1} + (${n2}) = ${rawPow}` : `${n1} − (${n2}) = ${rawPow}`})</p>
          <p>
            <strong>Step 2 (Final Standard Form):</strong>{" "}
            <span style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--bio-teal)" }}>{fmt(normFront)} × 10^{normPow}</span>{" "}
            {needsFix ? "← Re-normalised so 1 ≤ A < 10!" : "← Already 1 ≤ A < 10 ✓"}
          </p>
        </div>
      </div>
    </div>
  );
}

export function MathChapterLab({ id }: { id: string }) {
  return (
    <div aria-label="Interactive Mathematics Lab">
      <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginBottom: "0.4rem", color: "var(--bio-teal)", fontWeight: 800, fontSize: "0.82rem" }}>
        <Calculator size={15} aria-hidden="true" />
        <span>HANDS-ON MATHEMATICS LAB</span>
      </div>
      {id === "math-ch3-angles" && <Ch3AnglesLab />}
      {id === "math-ch3-circles" && <Ch3CirclesLab />}
      {id === "math-ch5-fractions" && <Ch5FractionsLab />}
      {id === "math-ch5-stdform" && <Ch5StdFormLab />}
    </div>
  );
}
