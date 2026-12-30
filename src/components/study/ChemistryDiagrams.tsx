"use client";

import { useState } from "react";
import { Atom } from "lucide-react";
import s from "./BiologyChapter.module.css";

/* ============================================================================
   Chapter 3: Interactive Bonding & Giant Structures SVG Plates
   ============================================================================ */
const BOND_TYPES = [
  {
    id: "covalent",
    name: "Simple Covalent",
    mp: "Low MP / BP",
    cond: "Never conducts",
    rule: "Strong covalent bonds INSIDE molecules; WEAK intermolecular forces BETWEEN molecules (little energy to overcome). Neutral molecules → no free charged particles.",
  },
  {
    id: "ionic",
    name: "Giant Ionic Lattice",
    mp: "High MP / BP",
    cond: "Molten / (aq) ONLY",
    rule: "Strong electrostatic attraction between oppositely charged ions in all directions (lots of energy to overcome). Solid = ions fixed; molten/aqueous = ions free to move.",
  },
  {
    id: "graphite",
    name: "Graphite (Giant Cov.)",
    mp: "Very High MP",
    cond: "Conducts (delocalised e⁻)",
    rule: "Each C bonded to 3 C in hexagonal layers. Weak forces between layers let layers slide (lubricant); 4th electron per C is delocalised (electrodes).",
  },
  {
    id: "metallic",
    name: "Metallic Lattice (Ext.)",
    mp: "High MP",
    cond: "Conducts (delocalised e⁻)",
    rule: "Positive metal ions in regular layers surrounded by a sea of delocalised electrons. Layers slide when hammered (malleable); delocalised electrons carry charge.",
  },
] as const;

function Ch3Diagram() {
  const [selected, setSelected] = useState<string>("ionic");
  const active = BOND_TYPES.find((b) => b.id === selected) ?? BOND_TYPES[1];

  return (
    <div className={s.diagGrid}>
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>Interactive Bonding &amp; Structure Plate</strong>
          <span>Tap any structure to compare particles, forces &amp; conductivity</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select bonding structure">
          {BOND_TYPES.map((b) => (
            <button
              key={b.id}
              type="button"
              aria-pressed={b.id === active.id}
              className={s.diagTabBtn}
              onClick={() => setSelected(b.id)}
            >
              {b.name}
            </button>
          ))}
        </div>

        <svg viewBox="0 0 500 185" className={s.diagSvg} role="img" aria-label={`${active.name} structure diagram`}>
          {active.id === "covalent" && (
            <g>
              {/* Two H2O molecules with weak IMF dashed line */}
              <g transform="translate(80, 92)">
                <circle cx="0" cy="0" r="24" fill="#b32245" opacity="0.9" />
                <text x="0" y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">O</text>
                <circle cx="-30" cy="24" r="14" fill="#00747d" />
                <text x="-30" y="28" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">H</text>
                <circle cx="30" cy="24" r="14" fill="#00747d" />
                <text x="30" y="28" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">H</text>
              </g>
              <line x1="128" y1="92" x2="222" y2="92" stroke="var(--bio-crimson)" strokeWidth="2.5" strokeDasharray="6 5" />
              <text x="175" y="74" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">Weak intermolecular</text>
              <text x="175" y="87" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">forces</text>
              <g transform="translate(272, 92)">
                <circle cx="0" cy="0" r="24" fill="#b32245" opacity="0.9" />
                <text x="0" y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">O</text>
                <circle cx="-30" cy="24" r="14" fill="#00747d" />
                <text x="-30" y="28" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">H</text>
                <circle cx="30" cy="24" r="14" fill="#00747d" />
                <text x="30" y="28" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">H</text>
              </g>
              <text x="415" y="86" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-teal)">{active.mp}</text>
              <text x="415" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">{active.cond}</text>
            </g>
          )}

          {active.id === "ionic" && (
            <g>
              {[0, 1, 2, 3].map((col) =>
                [0, 1, 2].map((row) => {
                  const pos = (col + row) % 2 === 0;
                  const cx = 75 + col * 58;
                  const cy = 42 + row * 50;
                  return (
                    <g key={`${col}-${row}`}>
                      <circle cx={cx} cy={cy} r="20" fill={pos ? "#00747d" : "#1e7a4c"} opacity="0.92" />
                      <text x={cx} y={cy + 5} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
                        {pos ? "Na⁺" : "Cl⁻"}
                      </text>
                    </g>
                  );
                }),
              )}
              <text x="395" y="76" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--bio-teal)">Giant 3D Lattice</text>
              <text x="395" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">Strong electrostatic</text>
              <text x="395" y="112" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">attraction (+ ↔ −)</text>
              <text x="395" y="138" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-crimson)">{active.cond}</text>
            </g>
          )}

          {active.id === "graphite" && (
            <g>
              {/* Two parallel carbon layers + weak forces + delocalised e- */}
              {[52, 128].map((y, li) => (
                <g key={li}>
                  <line x1="52" y1={y} x2="292" y2={y} stroke="#00747d" strokeWidth="4" />
                  {[62, 118, 174, 230, 286].map((x) => (
                    <circle key={x} cx={x} cy={y} r="12" fill="#1e293b" stroke="#00747d" strokeWidth="2" />
                  ))}
                </g>
              ))}
              {[90, 174, 258].map((x) => (
                <line key={x} x1={x} y1="66" x2={x} y2="114" stroke="var(--bio-crimson)" strokeDasharray="4 4" strokeWidth="2" />
              ))}
              {[132, 216].map((x) => (
                <g key={x}>
                  <circle cx={x} cy="90" r="9" fill="#d97724" />
                  <text x={x} y="93" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">e⁻</text>
                </g>
              ))}
              <text x="405" y="70" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-teal)">3 bonds per C</text>
              <text x="405" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--bio-crimson)">Weak forces</text>
              <text x="405" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--bio-crimson)">between layers</text>
              <text x="405" y="132" textAnchor="middle" fontSize="11" fontWeight="800" fill="#d97724">Delocalised e⁻</text>
            </g>
          )}

          {active.id === "metallic" && (
            <g>
              <rect x="42" y="24" width="262" height="136" rx="12" fill="#00747d" opacity="0.12" stroke="#00747d" strokeWidth="1.5" />
              {[0, 1, 2, 3].map((col) =>
                [0, 1].map((row) => (
                  <g key={`${col}-${row}`}>
                    <circle cx={82 + col * 60} cy={62 + row * 60} r="19" fill="#00747d" />
                    <text x={82 + col * 60} y={67 + row * 60} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">M⁺</text>
                  </g>
                )),
              )}
              {[112, 172, 232, 142, 202].map((x, i) => (
                <g key={i}>
                  <circle cx={x} cy={i < 3 ? 92 : 40} r="8" fill="#d97724" />
                  <text x={x} y={(i < 3 ? 92 : 40) + 3} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff">e⁻</text>
                </g>
              ))}
              <text x="405" y="76" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-teal)">Regular layers</text>
              <text x="405" y="94" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">slide → malleable</text>
              <text x="405" y="122" textAnchor="middle" fontSize="11" fontWeight="800" fill="#d97724">Sea of delocalised e⁻</text>
            </g>
          )}
        </svg>

        <div className={s.diagCallout}>
          <p><strong>Cambridge [B1] Explanation:</strong> {active.rule}</p>
        </div>
      </div>

      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>Dot-and-Cross Rules · Covalent vs Ionic</strong>
          <span>Overlap circles for covalent · Square brackets + charges for ionic</span>
        </div>
        <svg viewBox="0 0 420 185" className={s.diagSvg} role="img" aria-label="Comparison of CO2 covalent double bond and NaCl ionic brackets">
          {/* Left: CO2 double bond */}
          <text x="108" y="22" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-teal)">Covalent: CO₂ (O=C=O)</text>
          <circle cx="56" cy="94" r="34" fill="none" stroke="var(--bio-teal)" strokeWidth="2" />
          <circle cx="108" cy="94" r="34" fill="none" stroke="var(--bio-crimson)" strokeWidth="2" />
          <circle cx="160" cy="94" r="34" fill="none" stroke="var(--bio-teal)" strokeWidth="2" />
          <text x="50" y="98" textAnchor="middle" fontSize="12" fontWeight="800" fill="currentColor">O</text>
          <text x="108" y="98" textAnchor="middle" fontSize="12" fontWeight="800" fill="currentColor">C</text>
          <text x="166" y="98" textAnchor="middle" fontSize="12" fontWeight="800" fill="currentColor">O</text>
          <text x="82" y="90" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">•×</text>
          <text x="82" y="104" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">•×</text>
          <text x="134" y="90" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">•×</text>
          <text x="134" y="104" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">•×</text>
          <text x="108" y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="currentColor">2 shared pairs each side</text>

          {/* Divider */}
          <line x1="214" y1="20" x2="214" y2="165" stroke="var(--bio-rule)" strokeDasharray="4 4" />

          {/* Right: Na+ Cl- */}
          <text x="316" y="22" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-crimson)">Ionic: [Na]⁺ [Cl]⁻</text>
          <rect x="234" y="54" width="66" height="72" rx="8" fill="none" stroke="var(--bio-teal)" strokeWidth="2.2" />
          <text x="267" y="96" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--bio-teal)">Na</text>
          <text x="307" y="62" fontSize="14" fontWeight="800" fill="var(--bio-teal)">+</text>

          <rect x="322" y="54" width="66" height="72" rx="8" fill="none" stroke="var(--bio-crimson)" strokeWidth="2.2" />
          <text x="355" y="96" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--bio-crimson)">Cl</text>
          <text x="396" y="62" fontSize="16" fontWeight="800" fill="var(--bio-crimson)">−</text>
          <text x="316" y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="currentColor">Brackets + charges required!</text>
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Exam Check:</strong> Every atom in `CO₂` has 8 outer electrons. Every ion in `NaCl` has a full outer shell (`[2,8]⁺` and `[2,8,8]⁻`).</p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   Chapter 4: Interactive Swap-and-Drop Formula & Spectator-Ion SVG Plates
   ============================================================================ */
const FORMULA_EXAMPLES = [
  { id: "caoh", name: "Ca(OH)₂", cat: "Ca²⁺", an: "OH⁻", cVal: 2, aVal: 1, res: "Ca(OH)₂", note: "Brackets are mandatory around OH⁻ when you need 2 hydroxide ions!" },
  { id: "also4", name: "Al₂(SO₄)₃", cat: "Al³⁺", an: "SO₄²⁻", cVal: 3, aVal: 2, res: "Al₂(SO₄)₃", note: "2 × (+3) = +6 cancels 3 × (−2) = −6. Wrap SO₄ in brackets!" },
  { id: "fe2o3", name: "Fe₂O₃", cat: "Fe³⁺", an: "O²⁻", cVal: 3, aVal: 2, res: "Fe₂O₃", note: "Roman numeral (III) means Fe³⁺ charge — NOT 3 iron atoms!" },
  { id: "mgo", name: "MgO", cat: "Mg²⁺", an: "O²⁻", cVal: 2, aVal: 2, res: "MgO", note: "2 : 2 simplifies to 1 : 1 → always simplify ionic formulae!" },
  { id: "nh4co3", name: "(NH₄)₂CO₃", cat: "NH₄⁺", an: "CO₃²⁻", cVal: 1, aVal: 2, res: "(NH₄)₂CO₃", note: "Ammonium (NH₄⁺) is a compound cation — wrap in brackets when >1!" },
] as const;

function Ch4Diagram() {
  const [exId, setExId] = useState<string>("also4");
  const cur = FORMULA_EXAMPLES.find((e) => e.id === exId) ?? FORMULA_EXAMPLES[1];

  return (
    <div className={s.diagGrid}>
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>Interactive Swap-and-Drop Formula Visualizer</strong>
          <span>Tap any ionic compound to see charges cross and balance</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select ionic formula example">
          {FORMULA_EXAMPLES.map((e) => (
            <button
              key={e.id}
              type="button"
              aria-pressed={e.id === cur.id}
              className={s.diagTabBtn}
              onClick={() => setExId(e.id)}
            >
              {e.name}
            </button>
          ))}
        </div>

        <svg viewBox="0 0 500 175" className={s.diagSvg} role="img" aria-label={`Swap and drop formula derivation for ${cur.res}`}>
          <rect x="44" y="28" width="110" height="50" rx="10" fill="#00747d" />
          <text x="99" y="59" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff">{cur.cat}</text>

          <rect x="196" y="28" width="110" height="50" rx="10" fill="#b32245" />
          <text x="251" y="59" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff">{cur.an}</text>

          {/* Cross arrows */}
          <line x1="120" y1="84" x2="225" y2="128" stroke="#00747d" strokeWidth="2.5" />
          <line x1="225" y1="84" x2="120" y2="128" stroke="#b32245" strokeWidth="2.5" />
          <text x="172" y="146" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="currentColor">
            Swap charges ({cur.cVal} &amp; {cur.aVal}){cur.cVal === cur.aVal ? " → simplify 1:1" : ""}
          </text>

          {/* Arrow to result */}
          <line x1="322" y1="78" x2="352" y2="78" stroke="var(--bio-teal)" strokeWidth="2.8" />
          <polygon points="350,72 362,78 350,84" fill="var(--bio-teal)" />

          <rect x="368" y="48" width="112" height="60" rx="12" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="2.8" />
          <text x="424" y="84" textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--bio-teal)">{cur.res}</text>
        </svg>

        <div className={s.diagCallout}>
          <p><strong>Rule Check:</strong> {cur.note}</p>
        </div>
      </div>

      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>Ionic Equation · Cancelling Spectator Ions (Extended)</strong>
          <span>Split ONLY (aq) ionic compounds · Keep (s), (l), (g) intact</span>
        </div>
        <svg viewBox="0 0 420 175" className={s.diagSvg} role="img" aria-label="Cancelling Na+ and NO3- spectator ions to leave Ag+ + Cl- -> AgCl(s)">
          <text x="210" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">
            Ag⁺(aq) + NO₃⁻(aq) + Na⁺(aq) + Cl⁻(aq) → AgCl(s) + Na⁺(aq) + NO₃⁻(aq)
          </text>
          {/* Strike-through lines on spectator ions */}
          <line x1="88" y1="30" x2="210" y2="30" stroke="var(--bio-crimson)" strokeWidth="2.5" />
          <line x1="316" y1="30" x2="404" y2="30" stroke="var(--bio-crimson)" strokeWidth="2.5" />
          <text x="210" y="64" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">
            Cancel identical spectator ions (Na⁺ and NO₃⁻)
          </text>
          <line x1="210" y1="74" x2="210" y2="104" stroke="var(--bio-teal)" strokeWidth="2.5" />
          <polygon points="204,100 210,112 216,100" fill="var(--bio-teal)" />
          <rect x="44" y="118" width="332" height="40" rx="10" fill="var(--bio-teal)" opacity="0.14" stroke="var(--bio-teal)" strokeWidth="2" />
          <text x="210" y="143" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--bio-teal)">
            Ag⁺(aq) + Cl⁻(aq) → AgCl(s)
          </text>
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Double Check:</strong> Atoms balanced (1 Ag, 1 Cl) AND total charge balanced (+1 + −1 = 0 on left, 0 on right)!</p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   Chapter 5: Interactive 3-Path Mole Hub + Empirical Formula Ladder SVG
   ============================================================================ */
const MOLE_PATHS = [
  {
    id: "mass",
    label: "Solid / Mass (g)",
    formula: "n = mass (g) ÷ Mᵣ",
    reverse: "mass (g) = n × Mᵣ",
    trap: "Convert kg → g (× 1000) or tonnes → g (× 10⁶) before dividing by Mᵣ!",
  },
  {
    id: "gas",
    label: "Gas at r.t.p.",
    formula: "n = V (dm³) ÷ 24",
    reverse: "V (dm³) = n × 24",
    trap: "1 mole of ANY gas occupies 24 dm³ (24 000 cm³) at r.t.p. — never use Mᵣ for gas volume!",
  },
  {
    id: "solution",
    label: "Solution (Titration)",
    formula: "n = c (mol/dm³) × V (dm³)",
    reverse: "c = n ÷ V (dm³)",
    trap: "ALWAYS divide cm³ by 1000 to get dm³ first! Multiply mol/dm³ by Mᵣ to get g/dm³.",
  },
] as const;

function Ch5Diagram() {
  const [pathId, setPathId] = useState<string>("solution");
  const cur = MOLE_PATHS.find((p) => p.id === pathId) ?? MOLE_PATHS[0];

  return (
    <div className={s.diagGrid}>
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>Interactive 3-Path Mole Hub (Chapter 5 Master Map)</strong>
          <span>Tap any branch to see the exact equation and unit rule</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select mole calculation branch">
          {MOLE_PATHS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={p.id === cur.id}
              className={s.diagTabBtn}
              onClick={() => setPathId(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>

        <svg viewBox="0 0 500 185" className={s.diagSvg} role="img" aria-label={`Central Mole Hub highlighting ${cur.label}`}>
          {/* Central MOLE hub */}
          <circle cx="250" cy="92" r="44" fill="#006d76" />
          <text x="250" y="90" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff">MOLES</text>
          <text x="250" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e0f2fe">(n)</text>

          {/* Left: Mass */}
          <g onClick={() => setPathId("mass")} style={{ cursor: "pointer" }}>
            <line x1="140" y1="54" x2="210" y2="78" stroke={pathId === "mass" ? "var(--bio-crimson)" : "var(--bio-rule)"} strokeWidth={pathId === "mass" ? 3.5 : 2} />
            <rect x="22" y="26" width="122" height="52" rx="10" fill={pathId === "mass" ? "#b32245" : "var(--bio-paper)"} stroke={pathId === "mass" ? "#b32245" : "var(--bio-rule)"} strokeWidth="2" />
            <text x="83" y="48" textAnchor="middle" fontSize="12" fontWeight="800" fill={pathId === "mass" ? "#fff" : "currentColor"}>Mass (g)</text>
            <text x="83" y="65" textAnchor="middle" fontSize="10.5" fill={pathId === "mass" ? "#ffe4e6" : "var(--bio-teal)"}>÷ Mᵣ / × Mᵣ</text>
          </g>

          {/* Bottom-left: Gas */}
          <g onClick={() => setPathId("gas")} style={{ cursor: "pointer" }}>
            <line x1="140" y1="132" x2="210" y2="108" stroke={pathId === "gas" ? "var(--bio-crimson)" : "var(--bio-rule)"} strokeWidth={pathId === "gas" ? 3.5 : 2} />
            <rect x="22" y="108" width="122" height="52" rx="10" fill={pathId === "gas" ? "#b32245" : "var(--bio-paper)"} stroke={pathId === "gas" ? "#b32245" : "var(--bio-rule)"} strokeWidth="2" />
            <text x="83" y="130" textAnchor="middle" fontSize="12" fontWeight="800" fill={pathId === "gas" ? "#fff" : "currentColor"}>Gas (dm³)</text>
            <text x="83" y="147" textAnchor="middle" fontSize="10.5" fill={pathId === "gas" ? "#ffe4e6" : "var(--bio-teal)"}>÷ 24 / × 24</text>
          </g>

          {/* Right: Solution */}
          <g onClick={() => setPathId("solution")} style={{ cursor: "pointer" }}>
            <line x1="294" y1="92" x2="354" y2="92" stroke={pathId === "solution" ? "var(--bio-crimson)" : "var(--bio-rule)"} strokeWidth={pathId === "solution" ? 3.5 : 2} />
            <rect x="354" y="64" width="126" height="56" rx="10" fill={pathId === "solution" ? "#b32245" : "var(--bio-paper)"} stroke={pathId === "solution" ? "#b32245" : "var(--bio-rule)"} strokeWidth="2" />
            <text x="417" y="87" textAnchor="middle" fontSize="12" fontWeight="800" fill={pathId === "solution" ? "#fff" : "currentColor"}>Solution</text>
            <text x="417" y="105" textAnchor="middle" fontSize="10.5" fill={pathId === "solution" ? "#ffe4e6" : "var(--bio-teal)"}>n = c × V(dm³)</text>
          </g>
        </svg>

        <div className={s.diagCallout}>
          <p><strong>Formula:</strong> {cur.formula} &nbsp;|&nbsp; <strong>Rearranged:</strong> {cur.reverse}</p>
          <p><strong>Unit Rule:</strong> {cur.trap}</p>
        </div>
      </div>

      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>3-Step Stoichiometry Bridge (Reacting Mass &amp; Titration)</strong>
          <span>Never jump straight from g to g — ALWAYS cross through MOLES!</span>
        </div>
        <svg viewBox="0 0 420 185" className={s.diagSvg} role="img" aria-label="Three step stoichiometry bridge from Known to Moles A to Moles B to Target">
          {[
            { x: 18, t: "1. Known", sub: "g / dm³ / c×V" },
            { x: 118, t: "2. Moles A", sub: "n(known)" },
            { x: 218, t: "3. Ratio", sub: "Eq. coeffs" },
            { x: 318, t: "4. Target", sub: "×Mᵣ / ×24 / ÷V" },
          ].map((box, i) => (
            <g key={box.t}>
              <rect x={box.x} y="56" width="84" height="68" rx="10" fill={i === 1 || i === 2 ? "#00747d" : "var(--bio-paper)"} stroke="#00747d" strokeWidth="2" />
              <text x={box.x + 42} y="85" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={i === 1 || i === 2 ? "#fff" : "currentColor"}>{box.t}</text>
              <text x={box.x + 42} y="105" textAnchor="middle" fontSize="10" fontWeight="700" fill={i === 1 || i === 2 ? "#e0f2fe" : "var(--bio-teal)"}>{box.sub}</text>
              {i < 3 && (
                <>
                  <line x1={box.x + 84} y1="90" x2={box.x + 97} y2="90" stroke="#00747d" strokeWidth="2.2" />
                  <polygon points={`${box.x + 95},85 ${box.x + 101},90 ${box.x + 95},95`} fill="#00747d" />
                </>
              )}
            </g>
          ))}
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Exam Secret:</strong> Even if a question asks for <strong>% yield</strong> or <strong>% purity</strong>, run Steps 1–4 first to get theoretical/pure mass, then divide by actual/impure mass × 100!</p>
        </div>
      </div>
    </div>
  );
}

export function ChemistryChapterDiagram({ chapterNumber }: { chapterNumber: number }) {
  return (
    <section
      id={`chem-diagram-${chapterNumber}`}
      className={s.diagSection}
      aria-label={`Chapter ${chapterNumber} Interactive Visual Diagrams`}
    >
      <div className={s.diagHeader}>
        <Atom size={17} aria-hidden="true" />
        <h3>Chapter {chapterNumber} Interactive Visual Diagrams</h3>
      </div>
      {chapterNumber === 3 && <Ch3Diagram />}
      {chapterNumber === 4 && <Ch4Diagram />}
      {chapterNumber === 5 && <Ch5Diagram />}
    </section>
  );
}
