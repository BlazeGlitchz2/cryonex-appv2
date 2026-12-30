"use client";

import { useState } from "react";
import { Atom } from "lucide-react";
import s from "./BiologyChapter.module.css";

/* ============================================================================
   Chapter 3: Interactive Bonding, Dot-and-Cross & Mechanism Visual Plates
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
    id: "diamond",
    name: "Diamond (Giant Cov.)",
    mp: "Very High (>3550 °C)",
    cond: "Insulator (no free e⁻)",
    rule: "Each C atom forms 4 strong covalent bonds in a rigid 3D tetrahedral lattice. Extremely hard (cutting tools); all 4 outer electrons locked in bonds.",
  },
  {
    id: "graphite",
    name: "Graphite (Giant Cov.)",
    mp: "Very High (>3600 °C)",
    cond: "Conducts (delocalised e⁻)",
    rule: "Each C bonded to 3 C in hexagonal layers. Weak forces between layers let layers slide (lubricant); 4th electron per C is delocalised (electrodes).",
  },
  {
    id: "sio2",
    name: "Silicon(IV) Oxide (Ext.)",
    mp: "Very High (1710 °C)",
    cond: "Insulator (no free e⁻)",
    rule: "Giant covalent tetrahedral lattice similar to diamond: each Si atom is bonded to 4 O atoms and each O atom is bonded to 2 Si atoms → very hard, high MP.",
  },
  {
    id: "metallic",
    name: "Metallic Lattice (Ext.)",
    mp: "High MP",
    cond: "Conducts (delocalised e⁻)",
    rule: "Positive metal ions in regular layers surrounded by a sea of delocalised electrons. Layers slide when hammered (malleable); delocalised electrons carry charge.",
  },
] as const;

const DOT_CROSS_LIST = [
  {
    id: "h2o",
    label: "H₂O (Core)",
    kind: "covalent" as const,
    title: "Water · H₂O (2 single bonds + 2 lone pairs on O)",
    check: "Each H has 2 outer e⁻; O has 2 shared pairs (4) + 2 lone pairs (4) = 8 outer e⁻!",
  },
  {
    id: "ch4",
    label: "CH₄ (Core)",
    kind: "covalent" as const,
    title: "Methane · CH₄ (4 single bonds, tetrahedral)",
    check: "C shares 1 pair with each of 4 H atoms → C has 8 outer e⁻, every H has 2!",
  },
  {
    id: "co2",
    label: "CO₂ (Ext.)",
    kind: "covalent" as const,
    title: "Carbon dioxide · CO₂ (O=C=O, two double bonds)",
    check: "2 shared pairs (4 e⁻) in each overlap + 2 lone pairs on each O → every atom has 8!",
  },
  {
    id: "n2",
    label: "N₂ (Ext.)",
    kind: "covalent" as const,
    title: "Nitrogen · N₂ (N≡N, triple bond = 6 shared e⁻)",
    check: "3 shared pairs (6 e⁻) in the centre + 1 lone pair on each N → both N atoms have 8!",
  },
  {
    id: "nacl",
    label: "NaCl (Core)",
    kind: "ionic" as const,
    title: "Sodium chloride · [Na]⁺ [Cl]⁻ (1 e⁻ transferred)",
    check: "Na (2,8,1) loses 1 e⁻ → [2,8]⁺; Cl (2,8,7) gains 1 e⁻ → [2,8,8]⁻. Separate brackets + charges!",
  },
  {
    id: "mgcl2",
    label: "MgCl₂ (Ext.)",
    kind: "ionic" as const,
    title: "Magnesium chloride · [Mg]²⁺ 2[Cl]⁻ (2 e⁻ transferred)",
    check: "Mg (2,8,2) transfers 1 e⁻ to EACH of two Cl atoms → [Mg]²⁺ (2,8) and two [Cl]⁻ (2,8,8)!",
  },
] as const;

function Ch3Diagram() {
  const [selected, setSelected] = useState<string>("ionic");
  const [dcId, setDcId] = useState<string>("co2");
  const [mechId, setMechId] = useState<"conductivity" | "malleability">("conductivity");

  const active = BOND_TYPES.find((b) => b.id === selected) ?? BOND_TYPES[1];
  const dc = DOT_CROSS_LIST.find((d) => d.id === dcId) ?? DOT_CROSS_LIST[2];

  return (
    <div className={s.diagGrid}>
      {/* Panel 1: 6-Structure Visual Explorer */}
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>1. Interactive 6-Structure Comparison Plate</strong>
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

        <svg viewBox="0 0 500 190" className={s.diagSvg} role="img" aria-label={`${active.name} structure diagram`}>
          {active.id === "covalent" && (
            <g>
              <g transform="translate(82, 95)">
                <line x1="0" y1="0" x2="-28" y2="22" stroke="#0f172a" strokeWidth="4" />
                <line x1="0" y1="0" x2="28" y2="22" stroke="#0f172a" strokeWidth="4" />
                <circle cx="0" cy="0" r="22" fill="#b32245" />
                <text x="0" y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">O</text>
                <circle cx="-30" cy="24" r="13" fill="#00747d" />
                <text x="-30" y="28" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">H</text>
                <circle cx="30" cy="24" r="13" fill="#00747d" />
                <text x="30" y="28" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">H</text>
              </g>
              <line x1="126" y1="95" x2="222" y2="95" stroke="var(--bio-crimson)" strokeWidth="2.8" strokeDasharray="6 5" />
              <text x="174" y="75" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">Weak intermolecular</text>
              <text x="174" y="88" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">forces (breaks on boiling)</text>
              <text x="82" y="152" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--bio-teal)">Strong O–H stays intact!</text>
              <g transform="translate(272, 95)">
                <line x1="0" y1="0" x2="-28" y2="22" stroke="#0f172a" strokeWidth="4" />
                <line x1="0" y1="0" x2="28" y2="22" stroke="#0f172a" strokeWidth="4" />
                <circle cx="0" cy="0" r="22" fill="#b32245" />
                <text x="0" y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">O</text>
                <circle cx="-30" cy="24" r="13" fill="#00747d" />
                <text x="-30" y="28" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">H</text>
                <circle cx="30" cy="24" r="13" fill="#00747d" />
                <text x="30" y="28" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">H</text>
              </g>
              <rect x="344" y="52" width="140" height="86" rx="10" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.5" />
              <text x="414" y="82" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--bio-teal)">{active.mp}</text>
              <text x="414" y="106" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-crimson)">{active.cond}</text>
              <text x="414" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">Neutral molecules</text>
            </g>
          )}

          {active.id === "ionic" && (
            <g>
              {[0, 1, 2, 3].map((col) =>
                [0, 1, 2].map((row) => {
                  const pos = (col + row) % 2 === 0;
                  const cx = 70 + col * 58;
                  const cy = 42 + row * 52;
                  return (
                    <g key={`${col}-${row}`}>
                      {col < 3 && <line x1={cx + 20} y1={cy} x2={cx + 38} y2={cy} stroke="var(--bio-rule)" strokeWidth="2" />}
                      {row < 2 && <line x1={cx} y1={cy + 20} x2={cx} y2={cy + 32} stroke="var(--bio-rule)" strokeWidth="2" />}
                      <circle cx={cx} cy={cy} r="20" fill={pos ? "#00747d" : "#1e7a4c"} opacity="0.94" />
                      <text x={cx} y={cy + 5} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
                        {pos ? "Na⁺" : "Cl⁻"}
                      </text>
                    </g>
                  );
                }),
              )}
              <rect x="314" y="34" width="170" height="122" rx="10" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.5" />
              <text x="399" y="62" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--bio-teal)">Giant 3D Ionic Lattice</text>
              <text x="399" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">Strong electrostatic</text>
              <text x="399" y="99" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">attraction (+ ↔ −)</text>
              <text x="399" y="122" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-teal)">{active.mp}</text>
              <text x="399" y="142" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">{active.cond}</text>
            </g>
          )}

          {active.id === "diamond" && (
            <g>
              {/* Tetrahedral 3D diamond network */}
              {[
                [150, 36, 98, 86],
                [150, 36, 202, 86],
                [150, 36, 150, 96],
                [98, 86, 56, 146],
                [98, 86, 126, 146],
                [202, 86, 174, 146],
                [202, 86, 244, 146],
                [150, 96, 126, 146],
                [150, 96, 174, 146],
              ].map(([x1, y1, x2, y2], i) => (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#00747d" strokeWidth="3.2" />
              ))}
              {[
                [150, 36],
                [98, 86],
                [202, 86],
                [150, 96],
                [56, 146],
                [126, 146],
                [174, 146],
                [244, 146],
              ].map(([cx, cy], i) => (
                <g key={i}>
                  <circle cx={cx} cy={cy} r="14" fill="#1e293b" stroke="#00747d" strokeWidth="2.5" />
                  <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">C</text>
                </g>
              ))}
              <rect x="292" y="34" width="192" height="122" rx="10" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.5" />
              <text x="388" y="62" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--bio-teal)">4 Bonds per Carbon</text>
              <text x="388" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">Rigid 3D tetrahedral</text>
              <text x="388" y="100" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">→ Extremely hard</text>
              <text x="388" y="122" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">NO delocalised e⁻</text>
              <text x="388" y="140" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bio-teal)">Use: Cutting tools</text>
            </g>
          )}

          {active.id === "graphite" && (
            <g>
              {[52, 134].map((y, li) => (
                <g key={li}>
                  <line x1="48" y1={y} x2="278" y2={y} stroke="#00747d" strokeWidth="4" />
                  {[58, 110, 162, 214, 266].map((x) => (
                    <g key={x}>
                      <circle cx={x} cy={y} r="12" fill="#1e293b" stroke="#00747d" strokeWidth="2" />
                      <text x={x} y={y + 4} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">C</text>
                    </g>
                  ))}
                </g>
              ))}
              {[84, 162, 240].map((x) => (
                <line key={x} x1={x} y1="66" x2={x} y2="120" stroke="var(--bio-crimson)" strokeDasharray="4 4" strokeWidth="2.2" />
              ))}
              {[123, 201].map((x) => (
                <g key={x}>
                  <circle cx={x} cy="93" r="10" fill="#d97724" />
                  <text x={x} y="96.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">e⁻</text>
                </g>
              ))}
              <rect x="304" y="32" width="180" height="126" rx="10" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.5" />
              <text x="394" y="58" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--bio-teal)">3 Bonds per Carbon</text>
              <text x="394" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--bio-crimson)">Weak forces between</text>
              <text x="394" y="95" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--bio-crimson)">layers → layers slide</text>
              <text x="394" y="120" textAnchor="middle" fontSize="11" fontWeight="800" fill="#d97724">4th e⁻ delocalised</text>
              <text x="394" y="139" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">Lubricant &amp; Electrodes</text>
            </g>
          )}

          {active.id === "sio2" && (
            <g>
              {/* SiO2 tetrahedral: Si bonded to 4 O, each O to 2 Si */}
              {[
                [148, 92, 92, 46],
                [148, 92, 204, 46],
                [148, 92, 92, 138],
                [148, 92, 204, 138],
                [92, 46, 48, 46],
                [204, 46, 250, 46],
                [92, 138, 48, 138],
                [204, 138, 250, 138],
              ].map(([x1, y1, x2, y2], i) => (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0e5081" strokeWidth="3" />
              ))}
              {/* Central & outer Si */}
              {[
                [148, 92],
                [48, 46],
                [250, 46],
                [48, 138],
                [250, 138],
              ].map(([cx, cy], i) => (
                <g key={`si-${i}`}>
                  <circle cx={cx} cy={cy} r="15" fill="#0e5081" />
                  <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">Si</text>
                </g>
              ))}
              {/* Bridging O atoms */}
              {[
                [92, 46],
                [204, 46],
                [92, 138],
                [204, 138],
              ].map(([cx, cy], i) => (
                <g key={`o-${i}`}>
                  <circle cx={cx} cy={cy} r="12" fill="#b32245" />
                  <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">O</text>
                </g>
              ))}
              <rect x="292" y="32" width="192" height="126" rx="10" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.5" />
              <text x="388" y="58" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--bio-teal)">Diamond Twin (SiO₂)</text>
              <text x="388" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">Each Si → 4 O atoms</text>
              <text x="388" y="97" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">Each O → 2 Si atoms</text>
              <text x="388" y="121" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">Very hard · High MP</text>
              <text x="388" y="139" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="currentColor">Insulator (no free e⁻)</text>
            </g>
          )}

          {active.id === "metallic" && (
            <g>
              <rect x="34" y="24" width="256" height="140" rx="12" fill="#00747d" opacity="0.12" stroke="#00747d" strokeWidth="1.8" />
              {[0, 1, 2, 3].map((col) =>
                [0, 1].map((row) => (
                  <g key={`${col}-${row}`}>
                    <circle cx={72 + col * 60} cy={64 + row * 60} r="19" fill="#00747d" />
                    <text x={72 + col * 60} y={69 + row * 60} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">M⁺</text>
                  </g>
                )),
              )}
              {[102, 162, 222, 132, 192, 54].map((x, i) => (
                <g key={i}>
                  <circle cx={x} cy={i < 3 ? 94 : 38} r="8.5" fill="#d97724" />
                  <text x={x} y={(i < 3 ? 94 : 38) + 3} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff">e⁻</text>
                </g>
              ))}
              <rect x="306" y="34" width="178" height="122" rx="10" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.5" />
              <text x="395" y="60" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--bio-teal)">Regular Ion Layers</text>
              <text x="395" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">Layers slide smoothly</text>
              <text x="395" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">→ Malleable &amp; ductile</text>
              <text x="395" y="122" textAnchor="middle" fontSize="11" fontWeight="800" fill="#d97724">Sea of delocalised e⁻</text>
              <text x="395" y="140" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="currentColor">Conducts solid &amp; liquid</text>
            </g>
          )}
        </svg>

        <div className={s.diagCallout}>
          <p><strong>Cambridge [B1] Explanation:</strong> {active.rule}</p>
        </div>
      </div>

      {/* Panel 2: Interactive Dot-and-Cross Explorer */}
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>2. Interactive Dot-and-Cross Diagram Trainer</strong>
          <span>Tap Core &amp; Extended molecules to inspect shared pairs, lone pairs &amp; brackets</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select dot-and-cross molecule">
          {DOT_CROSS_LIST.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === dc.id}
              className={s.diagTabBtn}
              onClick={() => setDcId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <svg viewBox="0 0 440 190" className={s.diagSvg} role="img" aria-label={dc.title}>
          <text x="220" y="22" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-teal)">
            {dc.title}
          </text>

          {dc.id === "h2o" && (
            <g>
              <circle cx="220" cy="96" r="44" fill="none" stroke="var(--bio-crimson)" strokeWidth="2.4" />
              <circle cx="152" cy="116" r="32" fill="none" stroke="var(--bio-teal)" strokeWidth="2.4" />
              <circle cx="288" cy="116" r="32" fill="none" stroke="var(--bio-teal)" strokeWidth="2.4" />
              <text x="220" y="101" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--bio-crimson)">O</text>
              <text x="142" y="121" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--bio-teal)">H</text>
              <text x="298" y="121" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--bio-teal)">H</text>
              {/* Shared pairs */}
              <text x="180" y="112" textAnchor="middle" fontSize="13" fontWeight="900" fill="currentColor">•×</text>
              <text x="260" y="112" textAnchor="middle" fontSize="13" fontWeight="900" fill="currentColor">•×</text>
              {/* 2 lone pairs on O */}
              <text x="200" y="65" textAnchor="middle" fontSize="13" fontWeight="900" fill="var(--bio-crimson)">••</text>
              <text x="240" y="65" textAnchor="middle" fontSize="13" fontWeight="900" fill="var(--bio-crimson)">••</text>
              <text x="220" y="172" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="currentColor">
                Don&apos;t forget the 2 unshared lone pairs on Oxygen!
              </text>
            </g>
          )}

          {dc.id === "ch4" && (
            <g>
              <circle cx="220" cy="100" r="36" fill="none" stroke="var(--bio-crimson)" strokeWidth="2.4" />
              <circle cx="220" cy="52" r="22" fill="none" stroke="var(--bio-teal)" strokeWidth="2.2" />
              <circle cx="220" cy="148" r="22" fill="none" stroke="var(--bio-teal)" strokeWidth="2.2" />
              <circle cx="172" cy="100" r="22" fill="none" stroke="var(--bio-teal)" strokeWidth="2.2" />
              <circle cx="268" cy="100" r="22" fill="none" stroke="var(--bio-teal)" strokeWidth="2.2" />
              <text x="220" y="105" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--bio-crimson)">C</text>
              <text x="220" y="45" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-teal)">H</text>
              <text x="220" y="162" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-teal)">H</text>
              <text x="160" y="104" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-teal)">H</text>
              <text x="280" y="104" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-teal)">H</text>
              <text x="220" y="70" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="currentColor">•×</text>
              <text x="220" y="135" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="currentColor">•×</text>
              <text x="188" y="104" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="currentColor">•×</text>
              <text x="252" y="104" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="currentColor">•×</text>
            </g>
          )}

          {dc.id === "co2" && (
            <g>
              <circle cx="130" cy="100" r="44" fill="none" stroke="var(--bio-teal)" strokeWidth="2.4" />
              <circle cx="220" cy="100" r="44" fill="none" stroke="var(--bio-crimson)" strokeWidth="2.4" />
              <circle cx="310" cy="100" r="44" fill="none" stroke="var(--bio-teal)" strokeWidth="2.4" />
              <text x="116" y="105" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--bio-teal)">O</text>
              <text x="220" y="105" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--bio-crimson)">C</text>
              <text x="324" y="105" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--bio-teal)">O</text>
              {/* Double bond pairs */}
              <text x="175" y="94" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="currentColor">•×</text>
              <text x="175" y="111" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="currentColor">•×</text>
              <text x="265" y="94" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="currentColor">•×</text>
              <text x="265" y="111" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="currentColor">•×</text>
              {/* Lone pairs on both O */}
              <text x="108" y="72" textAnchor="middle" fontSize="12" fontWeight="900" fill="var(--bio-teal)">××</text>
              <text x="108" y="135" textAnchor="middle" fontSize="12" fontWeight="900" fill="var(--bio-teal)">××</text>
              <text x="332" y="72" textAnchor="middle" fontSize="12" fontWeight="900" fill="var(--bio-teal)">××</text>
              <text x="332" y="135" textAnchor="middle" fontSize="12" fontWeight="900" fill="var(--bio-teal)">××</text>
              <text x="220" y="170" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="currentColor">
                O=C=O · 2 shared pairs (4 e⁻) on EACH side + 2 lone pairs per O
              </text>
            </g>
          )}

          {dc.id === "n2" && (
            <g>
              <circle cx="176" cy="100" r="48" fill="none" stroke="var(--bio-teal)" strokeWidth="2.4" />
              <circle cx="264" cy="100" r="48" fill="none" stroke="var(--bio-crimson)" strokeWidth="2.4" />
              <text x="158" y="105" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--bio-teal)">N</text>
              <text x="282" y="105" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--bio-crimson)">N</text>
              {/* Triple bond: 3 pairs = 6 electrons */}
              <text x="220" y="84" textAnchor="middle" fontSize="12" fontWeight="900" fill="currentColor">•×</text>
              <text x="220" y="102" textAnchor="middle" fontSize="12" fontWeight="900" fill="currentColor">•×</text>
              <text x="220" y="120" textAnchor="middle" fontSize="12" fontWeight="900" fill="currentColor">•×</text>
              {/* Lone pair on each N */}
              <text x="139" y="104" textAnchor="middle" fontSize="13" fontWeight="900" fill="var(--bio-teal)">••</text>
              <text x="301" y="104" textAnchor="middle" fontSize="13" fontWeight="900" fill="var(--bio-crimson)">××</text>
              <text x="220" y="172" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="currentColor">
                N≡N · 3 shared pairs = 6 shared electrons + 1 lone pair each!
              </text>
            </g>
          )}

          {dc.id === "nacl" && (
            <g>
              {/* [Na]+ */}
              <rect x="74" y="48" width="98" height="96" rx="10" fill="none" stroke="var(--bio-teal)" strokeWidth="2.5" />
              <circle cx="123" cy="96" r="30" fill="none" stroke="var(--bio-teal)" strokeWidth="1.8" strokeDasharray="4 3" />
              <text x="123" y="101" textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--bio-teal)">Na</text>
              <text x="184" y="60" fontSize="18" fontWeight="900" fill="var(--bio-teal)">+</text>
              <text x="123" y="164" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bio-teal)">[2, 8]⁺</text>

              {/* [Cl]- */}
              <rect x="242" y="48" width="112" height="96" rx="10" fill="none" stroke="var(--bio-crimson)" strokeWidth="2.5" />
              <circle cx="298" cy="96" r="34" fill="none" stroke="var(--bio-crimson)" strokeWidth="1.8" />
              <text x="298" y="101" textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--bio-crimson)">Cl</text>
              <text x="298" y="67" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="var(--bio-crimson)">××</text>
              <text x="298" y="132" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="var(--bio-crimson)">××</text>
              <text x="268" y="100" textAnchor="middle" fontSize="12" fontWeight="900" fill="var(--bio-teal)">•×</text>
              <text x="328" y="100" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="var(--bio-crimson)">××</text>
              <text x="366" y="60" fontSize="20" fontWeight="900" fill="var(--bio-crimson)">−</text>
              <text x="298" y="164" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bio-crimson)">[2, 8, 8]⁻ (1 • from Na)</text>
            </g>
          )}

          {dc.id === "mgcl2" && (
            <g>
              {/* Cl- left */}
              <rect x="26" y="54" width="96" height="86" rx="8" fill="none" stroke="var(--bio-crimson)" strokeWidth="2.2" />
              <text x="74" y="102" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--bio-crimson)">Cl</text>
              <text x="129" y="64" fontSize="16" fontWeight="900" fill="var(--bio-crimson)">−</text>
              <text x="74" y="158" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--bio-crimson)">[2,8,8]⁻</text>

              {/* Mg2+ center */}
              <rect x="166" y="54" width="96" height="86" rx="8" fill="none" stroke="var(--bio-teal)" strokeWidth="2.5" />
              <text x="214" y="102" textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--bio-teal)">Mg</text>
              <text x="269" y="64" fontSize="14" fontWeight="900" fill="var(--bio-teal)">2+</text>
              <text x="214" y="158" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--bio-teal)">[2,8]²⁺</text>

              {/* Cl- right */}
              <rect x="308" y="54" width="96" height="86" rx="8" fill="none" stroke="var(--bio-crimson)" strokeWidth="2.2" />
              <text x="356" y="102" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--bio-crimson)">Cl</text>
              <text x="411" y="64" fontSize="16" fontWeight="900" fill="var(--bio-crimson)">−</text>
              <text x="356" y="158" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--bio-crimson)">[2,8,8]⁻</text>
            </g>
          )}
        </svg>

        <div className={s.diagCallout}>
          <p><strong>Exam Self-Check:</strong> {dc.check}</p>
        </div>
      </div>

      {/* Panel 3 (Full-Width): Mechanism Lab — Solid vs Molten Conductivity & Metal Malleability vs Ionic Brittleness */}
      <div className={`${s.diagPanel} ${s.diagPanelWide}`}>
        <div className={s.diagPanelHead}>
          <strong>3. Visual Mechanism Diagrams · Why Properties Happen</strong>
          <span>Toggle between the Conductivity Circuit and the Hammer-Force Diagram</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select mechanism diagram">
          <button
            type="button"
            aria-pressed={mechId === "conductivity"}
            className={s.diagTabBtn}
            onClick={() => setMechId("conductivity")}
          >
            Solid vs Molten/Aqueous Ionic Conductivity
          </button>
          <button
            type="button"
            aria-pressed={mechId === "malleability"}
            className={s.diagTabBtn}
            onClick={() => setMechId("malleability")}
          >
            Why Metals Bend (Malleable) vs Ionic Crystals Shatter (Brittle)
          </button>
        </div>

        {mechId === "conductivity" ? (
          <svg viewBox="0 0 760 175" className={s.diagSvg} role="img" aria-label="Solid ionic lattice does not conduct while molten ionic compound conducts via mobile ions">
            {/* Left: Solid NaCl - Bulb OFF */}
            <rect x="20" y="16" width="345" height="145" rx="12" fill="var(--bio-paper)" stroke="var(--bio-crimson)" strokeWidth="1.8" />
            <text x="192" y="38" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--bio-crimson)">
              SOLID NaCl(s) — Bulb OFF (Insulator)
            </text>
            <circle cx="322" cy="40" r="13" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
            <text x="322" y="44" textAnchor="middle" fontSize="9" fontWeight="800" fill="#334155">OFF</text>
            {[0, 1, 2, 3].map((c) =>
              [0, 1].map((r) => {
                const pos = (c + r) % 2 === 0;
                return (
                  <g key={`s-${c}-${r}`}>
                    <circle cx={96 + c * 52} cy={76 + r * 44} r="16" fill={pos ? "#00747d" : "#1e7a4c"} />
                    <text x={96 + c * 52} y={81 + r * 44} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">
                      {pos ? "Na⁺" : "Cl⁻"}
                    </text>
                  </g>
                );
              }),
            )}
            <text x="192" y="150" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
              Ions LOCKED in fixed lattice positions — cannot move!
            </text>

            {/* Right: Molten / (aq) NaCl - Bulb ON */}
            <rect x="395" y="16" width="345" height="145" rx="12" fill="var(--bio-paper)" stroke="#1e7a4c" strokeWidth="2" />
            <text x="560" y="38" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e7a4c">
              MOLTEN / (aq) NaCl — Bulb ON (Conducts!)
            </text>
            <circle cx="702" cy="40" r="14" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
            <text x="702" y="44" textAnchor="middle" fontSize="9" fontWeight="900" fill="#713f12">ON!</text>
            {/* Electrodes */}
            <rect x="415" y="54" width="14" height="72" rx="3" fill="#b32245" />
            <text x="422" y="138" textAnchor="middle" fontSize="10" fontWeight="800" fill="#b32245">− Cathode</text>
            <rect x="706" y="54" width="14" height="72" rx="3" fill="#0e5081" />
            <text x="706" y="138" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0e5081">+ Anode</text>
            {/* Moving ions with arrows */}
            <circle cx="505" cy="78" r="15" fill="#00747d" />
            <text x="505" y="82" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">Na⁺</text>
            <line x1="485" y1="78" x2="446" y2="78" stroke="#00747d" strokeWidth="2.5" />
            <polygon points="448,73 438,78 448,83" fill="#00747d" />

            <circle cx="622" cy="112" r="15" fill="#1e7a4c" />
            <text x="622" y="116" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">Cl⁻</text>
            <line x1="642" y1="112" x2="686" y2="112" stroke="#1e7a4c" strokeWidth="2.5" />
            <polygon points="684,107 694,112 684,117" fill="#1e7a4c" />

            <text x="568" y="152" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
              Lattice breaks → MOBILE IONS carry charge (NEVER say electrons!)
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 760 175" className={s.diagSvg} role="img" aria-label="Comparison showing regular metal ion layers sliding smoothly versus ionic crystal shattering when hammered">
            {/* Left: Metal malleable */}
            <rect x="20" y="16" width="345" height="145" rx="12" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="2" />
            <text x="192" y="38" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--bio-teal)">
              PURE METAL — Layers Slide → Malleable!
            </text>
            {/* Force arrow */}
            <line x1="36" y1="72" x2="78" y2="72" stroke="#d97724" strokeWidth="3.5" />
            <polygon points="75,66 87,72 75,78" fill="#d97724" />
            <text x="58" y="61" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#d97724">FORCE</text>
            {/* Shifted top row */}
            {[0, 1, 2, 3].map((c) => (
              <g key={`mt-${c}`}>
                <circle cx={126 + c * 54} cy={72} r="16" fill="#00747d" />
                <text x={126 + c * 54} y={76} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">M⁺</text>
              </g>
            ))}
            {/* Bottom row */}
            {[0, 1, 2, 3].map((c) => (
              <g key={`mb-${c}`}>
                <circle cx={102 + c * 54} cy={116} r="16" fill="#00747d" />
                <text x={102 + c * 54} y={120} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">M⁺</text>
              </g>
            ))}
            <text x="192" y="150" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="currentColor">
              Sea of delocalised e⁻ still holds layers together!
            </text>

            {/* Right: Ionic brittle */}
            <rect x="395" y="16" width="345" height="145" rx="12" fill="var(--bio-paper)" stroke="var(--bio-crimson)" strokeWidth="2" />
            <text x="568" y="38" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--bio-crimson)">
              IONIC CRYSTAL — Like Charges Repel → Brittle!
            </text>
            <line x1="410" y1="72" x2="450" y2="72" stroke="#b32245" strokeWidth="3.5" />
            <polygon points="447,66 459,72 447,78" fill="#b32245" />
            {[0, 1, 2, 3].map((c) => {
              const pos = c % 2 === 0;
              return (
                <g key={`ib-${c}`}>
                  <circle cx={496 + c * 54} cy={70} r="15" fill={pos ? "#00747d" : "#1e7a4c"} />
                  <text x={496 + c * 54} y={74} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">{pos ? "+" : "−"}</text>
                  <circle cx={496 + c * 54} cy={116} r="15" fill={pos ? "#00747d" : "#1e7a4c"} />
                  <text x={496 + c * 54} y={120} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">{pos ? "+" : "−"}</text>
                  <text x={496 + c * 54} y={97} textAnchor="middle" fontSize="10" fontWeight="900" fill="var(--bio-crimson)">⚡</text>
                </g>
              );
            })}
            <text x="568" y="150" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="currentColor">
              Shift aligns + over + and − over − → strong repulsion splits crystal!
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   Chapter 4: Ion-Charge Periodic Map, Swap-and-Drop & Ionic Equation Canceller
   ============================================================================ */
const ION_GROUPS = [
  { id: "g1", label: "Group I", charge: "+1", examples: "Li⁺, Na⁺, K⁺", rule: "Lose 1 outer electron → +1 cation" },
  { id: "g2", label: "Group II", charge: "+2", examples: "Mg²⁺, Ca²⁺, Ba²⁺", rule: "Lose 2 outer electrons → +2 cation" },
  { id: "g3", label: "Group III", charge: "+3", examples: "Al³⁺", rule: "Lose 3 outer electrons → +3 cation" },
  { id: "tm", label: "Transition", charge: "Roman", examples: "Fe²⁺, Fe³⁺, Cu²⁺, Ag⁺, Zn²⁺", rule: "Roman numeral = exact charge (Ag⁺ & Zn²⁺ fixed!)" },
  { id: "g5", label: "Group V", charge: "−3", examples: "N³⁻, P³⁻", rule: "Gain 3 electrons → −3 anion" },
  { id: "g6", label: "Group VI", charge: "−2", examples: "O²⁻, S²⁻", rule: "Gain 2 electrons → −2 anion" },
  { id: "g7", label: "Group VII", charge: "−1", examples: "F⁻, Cl⁻, Br⁻, I⁻", rule: "Gain 1 electron → −1 halide anion" },
] as const;

const FORMULA_EXAMPLES = [
  { id: "caoh", name: "Ca(OH)₂", cat: "Ca²⁺", an: "OH⁻", cVal: 2, aVal: 1, res: "Ca(OH)₂", note: "Brackets are mandatory around OH⁻ when you need 2 hydroxide ions!" },
  { id: "also4", name: "Al₂(SO₄)₃", cat: "Al³⁺", an: "SO₄²⁻", cVal: 3, aVal: 2, res: "Al₂(SO₄)₃", note: "2 × (+3) = +6 cancels 3 × (−2) = −6. Wrap SO₄ in brackets!" },
  { id: "fe2o3", name: "Fe₂O₃", cat: "Fe³⁺", an: "O²⁻", cVal: 3, aVal: 2, res: "Fe₂O₃", note: "Roman numeral (III) means Fe³⁺ charge — NOT 3 iron atoms!" },
  { id: "mgo", name: "MgO", cat: "Mg²⁺", an: "O²⁻", cVal: 2, aVal: 2, res: "MgO", note: "2 : 2 simplifies to 1 : 1 → always simplify ionic formulae!" },
  { id: "nh4co3", name: "(NH₄)₂CO₃", cat: "NH₄⁺", an: "CO₃²⁻", cVal: 1, aVal: 2, res: "(NH₄)₂CO₃", note: "Ammonium (NH₄⁺) is a compound cation — wrap in brackets when >1!" },
] as const;

const IONIC_EQ_MODES = [
  {
    id: "precip",
    label: "Precipitation (AgCl)",
    full: "Ag⁺(aq) + NO₃⁻(aq) + Na⁺(aq) + Cl⁻(aq) → AgCl(s) + Na⁺(aq) + NO₃⁻(aq)",
    spectators: "Na⁺(aq) and NO₃⁻(aq)",
    net: "Ag⁺(aq) + Cl⁻(aq) → AgCl(s)",
    check: "Atoms: 1 Ag, 1 Cl both sides · Charge: (+1) + (−1) = 0 on both sides!",
  },
  {
    id: "neut",
    label: "Neutralisation (H₂O)",
    full: "H⁺(aq) + Cl⁻(aq) + Na⁺(aq) + OH⁻(aq) → Na⁺(aq) + Cl⁻(aq) + H₂O(l)",
    spectators: "Na⁺(aq) and Cl⁻(aq)",
    net: "H⁺(aq) + OH⁻(aq) → H₂O(l)",
    check: "True for EVERY acid + alkali! Remember water is ALWAYS H₂O(l), NEVER (aq)!",
  },
  {
    id: "disp",
    label: "Displacement (Zn + Cu²⁺)",
    full: "Zn(s) + Cu²⁺(aq) + SO₄²⁻(aq) → Zn²⁺(aq) + SO₄²⁻(aq) + Cu(s)",
    spectators: "SO₄²⁻(aq)",
    net: "Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)",
    check: "Atoms: 1 Zn, 1 Cu both sides · Charge: +2 on left = +2 on right!",
  },
] as const;

function Ch4Diagram() {
  const [grpId, setGrpId] = useState<string>("tm");
  const [exId, setExId] = useState<string>("also4");
  const [eqId, setEqId] = useState<string>("precip");

  const grp = ION_GROUPS.find((g) => g.id === grpId) ?? ION_GROUPS[0];
  const cur = FORMULA_EXAMPLES.find((e) => e.id === exId) ?? FORMULA_EXAMPLES[1];
  const eq = IONIC_EQ_MODES.find((m) => m.id === eqId) ?? IONIC_EQ_MODES[0];

  return (
    <div className={s.diagGrid}>
      {/* Panel 1: Periodic Table Ion-Charge & 5 Compound Ions Visual Map */}
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>1. Ion-Charge Periodic Map &amp; 5 Compound Ions</strong>
          <span>Tap any Periodic Table group to inspect its exact ion charge</span>
        </div>
        <svg viewBox="0 0 490 185" className={s.diagSvg} role="img" aria-label="Periodic Table ion charge map and five compound ions">
          {ION_GROUPS.map((g, i) => {
            const x = 14 + i * 67;
            const active = g.id === grp.id;
            const fill =
              i < 3 ? "#00747d" : i === 3 ? "#d97724" : "#b32245";
            return (
              <g key={g.id} onClick={() => setGrpId(g.id)} style={{ cursor: "pointer" }}>
                <rect
                  x={x}
                  y="14"
                  width="61"
                  height="78"
                  rx="8"
                  fill={active ? fill : "var(--bio-paper)"}
                  stroke={fill}
                  strokeWidth={active ? 2.8 : 1.5}
                />
                <text x={x + 30.5} y="37" textAnchor="middle" fontSize="10" fontWeight="800" fill={active ? "#fff" : fill}>
                  {g.label}
                </text>
                <text x={x + 30.5} y="62" textAnchor="middle" fontSize="15" fontWeight="900" fill={active ? "#fff" : "currentColor"}>
                  {g.charge}
                </text>
                <text x={x + 30.5} y="82" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={active ? "#f8fafc" : "currentColor"} opacity="0.85">
                  {i < 3 ? "Cation" : i === 3 ? "Metals" : "Anion"}
                </text>
              </g>
            );
          })}

          {/* 5 Compound Ions Strip */}
          <text x="245" y="116" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--bio-teal)">
            5 MUST-MEMORISE COMPOUND IONS (BRACKET IF &gt;1!)
          </text>
          {[
            { f: "OH⁻", n: "Hydroxide" },
            { f: "NO₃⁻", n: "Nitrate" },
            { f: "CO₃²⁻", n: "Carbonate" },
            { f: "SO₄²⁻", n: "Sulfate" },
            { f: "NH₄⁺", n: "Ammonium" },
          ].map((ci, i) => {
            const x = 14 + i * 94;
            return (
              <g key={ci.f}>
                <rect x={x} y="124" width="86" height="48" rx="8" fill={ci.f === "NH₄⁺" ? "#00747d" : "#b32245"} opacity="0.12" stroke={ci.f === "NH₄⁺" ? "#00747d" : "#b32245"} strokeWidth="1.5" />
                <text x={x + 43} y="145" textAnchor="middle" fontSize="13.5" fontWeight="900" fill={ci.f === "NH₄⁺" ? "var(--bio-teal)" : "var(--bio-crimson)"}>{ci.f}</text>
                <text x={x + 43} y="162" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">{ci.n}</text>
              </g>
            );
          })}
        </svg>
        <div className={s.diagCallout}>
          <p><strong>{grp.label} ({grp.charge}):</strong> {grp.examples} — {grp.rule}</p>
        </div>
      </div>

      {/* Panel 2: Swap-and-Drop Visualizer */}
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>2. Interactive Swap-and-Drop Formula Visualizer</strong>
          <span>Tap any compound to watch charges cross, simplify &amp; bracket</span>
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
          <rect x="34" y="26" width="114" height="52" rx="10" fill="#00747d" />
          <text x="91" y="58" textAnchor="middle" fontSize="19" fontWeight="800" fill="#fff">{cur.cat}</text>

          <rect x="190" y="26" width="114" height="52" rx="10" fill="#b32245" />
          <text x="247" y="58" textAnchor="middle" fontSize="19" fontWeight="800" fill="#fff">{cur.an}</text>

          <line x1="112" y1="84" x2="220" y2="128" stroke="#00747d" strokeWidth="2.8" />
          <line x1="220" y1="84" x2="112" y2="128" stroke="#b32245" strokeWidth="2.8" />
          <text x="168" y="148" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="currentColor">
            Cross {cur.cVal} &amp; {cur.aVal}{cur.cVal === cur.aVal ? " → simplify 1:1!" : " → balance to 0"}
          </text>

          <line x1="316" y1="78" x2="348" y2="78" stroke="var(--bio-teal)" strokeWidth="2.8" />
          <polygon points="346,72 358,78 346,84" fill="var(--bio-teal)" />

          <rect x="364" y="46" width="120" height="64" rx="12" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="3" />
          <text x="424" y="84" textAnchor="middle" fontSize="18.5" fontWeight="900" fill="var(--bio-teal)">{cur.res}</text>
        </svg>

        <div className={s.diagCallout}>
          <p><strong>Rule Check:</strong> {cur.note}</p>
        </div>
      </div>

      {/* Panel 3 (Full-Width): Interactive Spectator-Ion Canceller */}
      <div className={`${s.diagPanel} ${s.diagPanelWide}`}>
        <div className={s.diagPanelHead}>
          <strong>3. Interactive Ionic Equation &amp; Spectator-Ion Canceller (Extended)</strong>
          <span>Split ONLY (aq) ionic compounds · Keep (s), (l), (g) intact · Cancel spectator ions</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select ionic equation reaction">
          {IONIC_EQ_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={m.id === eq.id}
              className={s.diagTabBtn}
              onClick={() => setEqId(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <svg viewBox="0 0 720 155" className={s.diagSvg} role="img" aria-label={`Ionic equation derivation: ${eq.net}`}>
          <rect x="20" y="14" width="680" height="36" rx="8" fill="var(--bio-paper)" stroke="var(--bio-rule)" strokeWidth="1.4" />
          <text x="360" y="37" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="currentColor">
            {eq.full}
          </text>
          <text x="360" y="72" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-crimson)">
            ✕ Cancel unchanged spectator ions: {eq.spectators}
          </text>
          <line x1="360" y1="80" x2="360" y2="98" stroke="var(--bio-teal)" strokeWidth="2.5" />
          <polygon points="354,95 360,105 366,95" fill="var(--bio-teal)" />
          <rect x="130" y="108" width="460" height="36" rx="10" fill="#00747d" opacity="0.14" stroke="#00747d" strokeWidth="2.2" />
          <text x="360" y="131" textAnchor="middle" fontSize="15" fontWeight="900" fill="var(--bio-teal)">
            {eq.net}
          </text>
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Atom &amp; Charge Balance Check:</strong> {eq.check}</p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   Chapter 5: 4-Path Mole Hub + Triangles, Limiting Reactant & Titration Flow
   ============================================================================ */
const MOLE_PATHS = [
  {
    id: "mass",
    label: "Solid / Mass (g)",
    top: "mass (g)",
    botL: "n (mol)",
    botR: "Mᵣ",
    formula: "n = mass (g) ÷ Mᵣ",
    reverse: "mass (g) = n × Mᵣ",
    trap: "Convert kg → g (× 1000) or tonnes → g (× 10⁶) BEFORE dividing by Mᵣ!",
  },
  {
    id: "gas",
    label: "Gas at r.t.p.",
    top: "V (dm³)",
    botL: "n (mol)",
    botR: "24 dm³",
    formula: "n = V (dm³) ÷ 24",
    reverse: "V (dm³) = n × 24",
    trap: "1 mole of ANY gas occupies 24 dm³ (24 000 cm³) at r.t.p. — NEVER use Mᵣ for gas volume!",
  },
  {
    id: "solution",
    label: "Solution (Titration)",
    top: "n (mol)",
    botL: "c (mol/dm³)",
    botR: "V (dm³)",
    formula: "n = c (mol/dm³) × V (dm³)",
    reverse: "c = n ÷ V (dm³)",
    trap: "ALWAYS divide cm³ by 1000 to get dm³ FIRST! Multiply mol/dm³ by Mᵣ to get g/dm³.",
  },
  {
    id: "particles",
    label: "Particles (Avogadro)",
    top: "Particles (N)",
    botL: "n (mol)",
    botR: "6.02×10²³",
    formula: "N = n × 6.02 × 10²³",
    reverse: "n = N ÷ (6.02 × 10²³)",
    trap: "1 mole of ANY atoms, molecules, or ions contains exactly 6.02 × 10²³ particles!",
  },
] as const;

function Ch5Diagram() {
  const [pathId, setPathId] = useState<string>("solution");
  const [flowMode, setFlowMode] = useState<"empirical" | "titration">("titration");
  const cur = MOLE_PATHS.find((p) => p.id === pathId) ?? MOLE_PATHS[0];

  return (
    <div className={s.diagGrid}>
      {/* Panel 1: Interactive 4-Path Mole Hub + Live Formula Triangle */}
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>1. Interactive 4-Path Mole Hub &amp; Formula Triangle</strong>
          <span>Tap any pathway to see its exact formula triangle &amp; unit rule</span>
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

        <svg viewBox="0 0 520 190" className={s.diagSvg} role="img" aria-label={`Mole hub and formula triangle for ${cur.label}`}>
          {/* Left half: Central Mole Hub */}
          <circle cx="155" cy="95" r="36" fill="#006d76" />
          <text x="155" y="93" textAnchor="middle" fontSize="14" fontWeight="900" fill="#fff">MOLES</text>
          <text x="155" y="109" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#e0f2fe">(n)</text>

          {[
            { id: "mass", x: 16, y: 18, w: 94, t: "Mass (g)", sub: "÷Mᵣ / ×Mᵣ", lx: 110, ly: 48, tx: 128, ty: 70 },
            { id: "gas", x: 16, y: 122, w: 94, t: "Gas (dm³)", sub: "÷24 / ×24", lx: 110, ly: 142, tx: 128, ty: 120 },
            { id: "solution", x: 204, y: 18, w: 102, t: "Solution", sub: "n = c × V", lx: 204, ly: 48, tx: 182, ty: 70 },
            { id: "particles", x: 204, y: 122, w: 102, t: "Particles", sub: "×6.02×10²³", lx: 204, ly: 142, tx: 182, ty: 120 },
          ].map((node) => {
            const on = node.id === cur.id;
            return (
              <g key={node.id} onClick={() => setPathId(node.id)} style={{ cursor: "pointer" }}>
                <line x1={node.lx} y1={node.ly} x2={node.tx} y2={node.ty} stroke={on ? "#b32245" : "var(--bio-rule)"} strokeWidth={on ? 3.2 : 1.8} />
                <rect x={node.x} y={node.y} width={node.w} height="48" rx="9" fill={on ? "#b32245" : "var(--bio-paper)"} stroke={on ? "#b32245" : "var(--bio-rule)"} strokeWidth="2" />
                <text x={node.x + node.w / 2} y={node.y + 20} textAnchor="middle" fontSize="11" fontWeight="800" fill={on ? "#fff" : "currentColor"}>{node.t}</text>
                <text x={node.x + node.w / 2} y={node.y + 36} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={on ? "#ffe4e6" : "var(--bio-teal)"}>{node.sub}</text>
              </g>
            );
          })}

          {/* Right half: Live Formula Triangle */}
          <polygon points="416,22 332,164 500,164" fill="var(--bio-paper)" stroke="#00747d" strokeWidth="2.8" />
          <line x1="366" y1="104" x2="466" y2="104" stroke="#00747d" strokeWidth="2.2" />
          <line x1="416" y1="104" x2="416" y2="164" stroke="#00747d" strokeWidth="2.2" />
          <text x="416" y="84" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="var(--bio-crimson)">{cur.top}</text>
          <text x="380" y="144" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--bio-teal)">{cur.botL}</text>
          <text x="452" y="144" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--bio-teal)">{cur.botR}</text>
          <text x="416" y="143" textAnchor="middle" fontSize="11" fontWeight="900" fill="currentColor">×</text>
        </svg>

        <div className={s.diagCallout}>
          <p><strong>Formula:</strong> {cur.formula} &nbsp;|&nbsp; <strong>Rearranged:</strong> {cur.reverse}</p>
          <p><strong>Unit Rule:</strong> {cur.trap}</p>
        </div>
      </div>

      {/* Panel 2: Limiting Reactant Visual Bar Model + 4-Step Bridge */}
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>2. 4-Step Mole Bridge &amp; Limiting Reactant Proof</strong>
          <span>Visualising Mg + 2HCl → MgCl₂ + H₂ (0.10 mol Mg + 0.15 mol HCl)</span>
        </div>
        <svg viewBox="0 0 440 190" className={s.diagSvg} role="img" aria-label="Four-step stoichiometry bridge and limiting reactant bar comparison">
          {/* Top: 4-step bridge */}
          {[
            { x: 10, t: "1. Known", sub: "g / dm³ / cV" },
            { x: 118, t: "2. Moles A", sub: "n(known)" },
            { x: 226, t: "3. Ratio", sub: "Eq. coeffs" },
            { x: 334, t: "4. Target", sub: "×Mᵣ/×24/÷V" },
          ].map((box, i) => (
            <g key={box.t}>
              <rect x={box.x} y="14" width="94" height="50" rx="8" fill={i === 1 || i === 2 ? "#00747d" : "var(--bio-paper)"} stroke="#00747d" strokeWidth="1.8" />
              <text x={box.x + 47} y="35" textAnchor="middle" fontSize="11" fontWeight="800" fill={i === 1 || i === 2 ? "#fff" : "currentColor"}>{box.t}</text>
              <text x={box.x + 47} y="52" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={i === 1 || i === 2 ? "#e0f2fe" : "var(--bio-teal)"}>{box.sub}</text>
              {i < 3 && (
                <polygon points={`${box.x + 98},34 ${box.x + 106},39 ${box.x + 98},44`} fill="#00747d" />
              )}
            </g>
          ))}

          {/* Bottom: Limiting reactant visual bars */}
          <text x="220" y="92" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">
            LIMITING REACTANT VISUAL (Ratio 1 Mg : 2 HCl)
          </text>
          {/* Mg bar */}
          <text x="16" y="118" fontSize="10.5" fontWeight="800" fill="currentColor">Mg (0.10 mol)</text>
          <rect x="122" y="104" width="165" height="20" rx="5" fill="#00747d" />
          <rect x="287" y="104" width="55" height="20" rx="5" fill="#00747d" opacity="0.28" stroke="#00747d" strokeDasharray="3 2" />
          <text x="204" y="118" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">0.075 used</text>
          <text x="386" y="118" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--bio-teal)">+0.025 EXCESS</text>

          {/* HCl bar */}
          <text x="16" y="152" fontSize="10.5" fontWeight="800" fill="currentColor">HCl (0.15 mol)</text>
          <rect x="122" y="138" width="165" height="20" rx="5" fill="#b32245" />
          <text x="204" y="152" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">ALL 0.150 mol USED UP!</text>
          <text x="366" y="152" textAnchor="middle" fontSize="10" fontWeight="900" fill="var(--bio-crimson)">LIMITING!</text>

          <text x="220" y="179" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">
            0.10 Mg needs 0.20 HCl, only 0.15 present → HCl sets n(H₂) = 0.075 mol!
          </text>
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Exam Rule:</strong> NEVER use the excess reactant&apos;s moles to find product mass or gas volume!</p>
        </div>
      </div>

      {/* Panel 3 (Full-Width): Titration Flowchart & Empirical Formula Ladder */}
      <div className={`${s.diagPanel} ${s.diagPanelWide}`}>
        <div className={s.diagPanelHead}>
          <strong>3. Visual Calculation Flowcharts · Titration &amp; Empirical Formula</strong>
          <span>Switch between the two highest-mark Paper 4 templates</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select Chapter 5 flowchart">
          <button
            type="button"
            aria-pressed={flowMode === "titration"}
            className={s.diagTabBtn}
            onClick={() => setFlowMode("titration")}
          >
            Titration 4-Step Lab Flowchart (2NaOH + H₂SO₄)
          </button>
          <button
            type="button"
            aria-pressed={flowMode === "empirical"}
            className={s.diagTabBtn}
            onClick={() => setFlowMode("empirical")}
          >
            Empirical → Molecular Formula Ladder (.5 ×2 Trick)
          </button>
        </div>

        {flowMode === "titration" ? (
          <svg viewBox="0 0 760 155" className={s.diagSvg} role="img" aria-label="Four-step titration calculation flowchart from pipette cm3 to concentration in mol/dm3 and g/dm3">
            {[
              { x: 14, w: 132, step: "STEP 1 · ÷ 1000", main: "25.0 cm³ → 0.025 dm³", sub: "20.0 cm³ → 0.020 dm³", fill: "#b32245" },
              { x: 164, w: 136, step: "STEP 2 · n = c × V", main: "n(NaOH) = 0.20 × 0.025", sub: "= 0.00500 mol", fill: "#00747d" },
              { x: 318, w: 132, step: "STEP 3 · RATIO 2:1", main: "n(H₂SO₄) = ÷ 2", sub: "= 0.00250 mol", fill: "#0e5081" },
              { x: 468, w: 132, step: "STEP 4 · c = n ÷ V", main: "0.00250 ÷ 0.020", sub: "= 0.125 mol/dm³", fill: "#1e7a4c" },
              { x: 618, w: 128, step: "BONUS · × Mᵣ", main: "0.125 × 98", sub: "= 12.25 g/dm³", fill: "#d97724" },
            ].map((b, i) => (
              <g key={b.step}>
                <rect x={b.x} y="24" width={b.w} height="104" rx="10" fill="var(--bio-paper)" stroke={b.fill} strokeWidth="2.2" />
                <rect x={b.x} y="24" width={b.w} height="28" rx="8" fill={b.fill} />
                <text x={b.x + b.w / 2} y="42" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#fff">{b.step}</text>
                <text x={b.x + b.w / 2} y="78" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="currentColor">{b.main}</text>
                <text x={b.x + b.w / 2} y="104" textAnchor="middle" fontSize="11" fontWeight="900" fill={b.fill}>{b.sub}</text>
                {i < 4 && (
                  <polygon points={`${b.x + b.w + 4},70 ${b.x + b.w + 13},76 ${b.x + b.w + 4},82`} fill="var(--bio-teal)" />
                )}
              </g>
            ))}
          </svg>
        ) : (
          <svg viewBox="0 0 760 155" className={s.diagSvg} role="img" aria-label="Empirical to molecular formula four-row ladder showing iron oxide 70% Fe and 30% O becoming Fe2O3">
            {[
              { x: 14, w: 168, step: "1. MASS OR %", main: "Fe: 70.0 g  |  O: 30.0 g", sub: "Treat % as grams / 100 g", fill: "#00747d" },
              { x: 202, w: 170, step: "2. DIVIDE BY Aᵣ", main: "70÷56 = 1.25 | 30÷16 = 1.875", sub: "Use O = 16 (NEVER 32!)", fill: "#0e5081" },
              { x: 392, w: 170, step: "3. ÷ SMALLEST (1.25)", main: "Fe: 1.00  |  O: 1.50", sub: "Spot .5 → DO NOT ROUND!", fill: "#b32245" },
              { x: 582, w: 164, step: "4. ×2 WHOLE RATIO", main: "Fe₂O₃ (×2 both!)", sub: "Molecular: ×(Mᵣ ÷ emp)", fill: "#1e7a4c" },
            ].map((b, i) => (
              <g key={b.step}>
                <rect x={b.x} y="24" width={b.w} height="104" rx="10" fill="var(--bio-paper)" stroke={b.fill} strokeWidth="2.2" />
                <rect x={b.x} y="24" width={b.w} height="28" rx="8" fill={b.fill} />
                <text x={b.x + b.w / 2} y="42" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#fff">{b.step}</text>
                <text x={b.x + b.w / 2} y="78" textAnchor="middle" fontSize="10.8" fontWeight="800" fill="currentColor">{b.main}</text>
                <text x={b.x + b.w / 2} y="105" textAnchor="middle" fontSize="10" fontWeight="800" fill={b.fill}>{b.sub}</text>
                {i < 3 && (
                  <polygon points={`${b.x + b.w + 5},70 ${b.x + b.w + 15},76 ${b.x + b.w + 5},82`} fill="var(--bio-teal)" />
                )}
              </g>
            ))}
          </svg>
        )}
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

/* ============================================================================
   Per-Lesson Inline Visual Micro-Diagrams (1 dedicated visual per section!)
   ============================================================================ */
export function ChemistrySectionDiagram({ section }: { section: string }) {
  switch (section) {
    case "3.1":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual diagram: boiling water overcomes weak intermolecular forces, not strong covalent bonds">
          <figcaption className={s.inlineDiagBar}>Visual Concept · Boiling Water vs Breaking Bonds</figcaption>
          <svg viewBox="0 0 640 120" className={s.inlineDiagSvg} role="img" aria-label="Liquid water molecules separating into steam while O-H covalent bonds stay intact">
            <rect x="14" y="16" width="230" height="88" rx="10" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.6" />
            <text x="129" y="34" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-teal)">Liquid H₂O (close together)</text>
            <circle cx="82" cy="68" r="16" fill="#00747d" />
            <text x="82" y="72" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">H₂O</text>
            <line x1="100" y1="68" x2="156" y2="68" stroke="#b32245" strokeWidth="2.4" strokeDasharray="5 4" />
            <text x="128" y="59" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#b32245">Weak IMF</text>
            <circle cx="174" cy="68" r="16" fill="#00747d" />
            <text x="174" y="72" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">H₂O</text>

            <line x1="256" y1="60" x2="364" y2="60" stroke="#d97724" strokeWidth="3" />
            <polygon points="360,54 372,60 360,66" fill="#d97724" />
            <text x="312" y="48" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#d97724">+ Little Heat (100 °C)</text>
            <text x="312" y="78" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">Overcomes weak IMF ONLY</text>

            <rect x="384" y="16" width="242" height="88" rx="10" fill="var(--bio-paper)" stroke="#1e7a4c" strokeWidth="1.6" />
            <text x="505" y="34" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e7a4c">Steam H₂O(g) — Molecules intact!</text>
            <circle cx="436" cy="68" r="16" fill="#00747d" />
            <text x="436" y="72" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">H₂O</text>
            <circle cx="574" cy="68" r="16" fill="#00747d" />
            <text x="574" y="72" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">H₂O</text>
            <text x="505" y="95" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#1e7a4c">Strong O–H covalent bonds NEVER break!</text>
          </svg>
        </figure>
      );

    case "3.2":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual diagram: electron transfer from sodium to chlorine">
          <figcaption className={s.inlineDiagBar}>Visual Concept · Electron Transfer (Metal → Non-Metal)</figcaption>
          <svg viewBox="0 0 640 120" className={s.inlineDiagSvg} role="img" aria-label="Sodium 2,8,1 transfers one outer electron to Chlorine 2,8,7 forming Na+ and Cl- ions">
            <rect x="16" y="18" width="128" height="84" rx="10" fill="#00747d" opacity="0.12" stroke="#00747d" strokeWidth="1.8" />
            <text x="80" y="45" textAnchor="middle" fontSize="14" fontWeight="900" fill="var(--bio-teal)">Na atom</text>
            <text x="80" y="66" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">2, 8, 1</text>
            <text x="80" y="88" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--bio-crimson)">Loses 1 e⁻</text>

            <path d="M148 44 Q212 10 274 44" fill="none" stroke="#d97724" strokeWidth="2.8" />
            <polygon points="269,38 280,46 268,50" fill="#d97724" />
            <text x="212" y="24" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#d97724">1 e⁻ transferred!</text>

            <rect x="150" y="56" width="126" height="46" rx="8" fill="#b32245" opacity="0.1" stroke="#b32245" strokeWidth="1.5" />
            <text x="213" y="76" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="var(--bio-crimson)">Cl atom (2,8,7)</text>
            <text x="213" y="93" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#1e7a4c">Gains 1 e⁻</text>

            <line x1="292" y1="60" x2="342" y2="60" stroke="var(--bio-teal)" strokeWidth="2.8" />
            <polygon points="340,54 352,60 340,66" fill="var(--bio-teal)" />

            <rect x="364" y="18" width="260" height="84" rx="10" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="2" />
            <text x="494" y="42" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="var(--bio-teal)">[Na]⁺ (2,8)  ↔  [Cl]⁻ (2,8,8)</text>
            <text x="494" y="66" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--bio-crimson)">Strong electrostatic attraction</text>
            <text x="494" y="88" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="currentColor">Both now have full noble-gas outer shells!</text>
          </svg>
        </figure>
      );

    case "3.3":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual summary comparing Diamond, Graphite, SiO2, and Metals">
          <figcaption className={s.inlineDiagBar}>Visual Concept · 4 Giant Structures Side-by-Side</figcaption>
          <svg viewBox="0 0 640 116" className={s.inlineDiagSvg} role="img" aria-label="Four cards comparing Diamond 4 bonds, Graphite 3 bonds, SiO2 4:2, and Metals sea of electrons">
            {[
              { x: 12, title: "Diamond", stat: "4 bonds / C", p1: "Tetrahedral · Hard", p2: "Insulator", c: "#00747d" },
              { x: 169, title: "Graphite", stat: "3 bonds / C", p1: "Layers slide", p2: "Conducts (e⁻)", c: "#d97724" },
              { x: 326, title: "SiO₂ (Ext.)", stat: "Si→4 O · O→2 Si", p1: "Diamond twin", p2: "Insulator", c: "#0e5081" },
              { x: 483, title: "Metals (Ext.)", stat: "+ ions + sea e⁻", p1: "Malleable layers", p2: "Conducts (e⁻)", c: "#1e7a4c" },
            ].map((card) => (
              <g key={card.title}>
                <rect x={card.x} y="12" width="145" height="92" rx="10" fill="var(--bio-paper)" stroke={card.c} strokeWidth="2" />
                <rect x={card.x} y="12" width="145" height="24" rx="8" fill={card.c} />
                <text x={card.x + 72.5} y="28" textAnchor="middle" fontSize="11" fontWeight="900" fill="#fff">{card.title}</text>
                <text x={card.x + 72.5} y="55" textAnchor="middle" fontSize="11" fontWeight="900" fill={card.c}>{card.stat}</text>
                <text x={card.x + 72.5} y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">{card.p1}</text>
                <text x={card.x + 72.5} y="93" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--bio-crimson)">{card.p2}</text>
              </g>
            ))}
          </svg>
        </figure>
      );

    case "4.1":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual diagram: reducing molecular formulae to empirical formulae">
          <figcaption className={s.inlineDiagBar}>Visual Concept · Molecular Formula vs Empirical Formula (÷ HCF)</figcaption>
          <svg viewBox="0 0 640 112" className={s.inlineDiagSvg} role="img" aria-label="Glucose C6H12O6 divides by 6 to CH2O; Ethane C2H6 divides by 2 to CH3; H2O2 divides by 2 to HO">
            {[
              { x: 14, mol: "C₆H₁₂O₆", div: "÷ 6", emp: "CH₂O", name: "Glucose" },
              { x: 224, mol: "C₂H₆", div: "÷ 2", emp: "CH₃", name: "Ethane" },
              { x: 434, mol: "H₂O₂", div: "÷ 2", emp: "HO", name: "Hydrogen peroxide" },
            ].map((item) => (
              <g key={item.name}>
                <rect x={item.x} y="14" width="192" height="84" rx="10" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="1.6" />
                <text x={item.x + 96} y="34" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--bio-teal)">{item.name}</text>
                <text x={item.x + 42} y="66" textAnchor="middle" fontSize="15" fontWeight="900" fill="currentColor">{item.mol}</text>
                <text x={item.x + 96} y="58" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#b32245">{item.div}</text>
                <line x1={item.x + 76} y1="64" x2={item.x + 114} y2="64" stroke="#b32245" strokeWidth="2.2" />
                <polygon points={`${item.x + 112},60 ${item.x + 120},64 ${item.x + 112},68`} fill="#b32245" />
                <text x={item.x + 152} y="66" textAnchor="middle" fontSize="15" fontWeight="900" fill="#1e7a4c">{item.emp}</text>
                <text x={item.x + 96} y="88" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="currentColor">Actual → Simplest ratio</text>
              </g>
            ))}
          </svg>
        </figure>
      );

    case "4.2":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual diagram: balancing equations using front coefficients only">
          <figcaption className={s.inlineDiagBar}>Visual Concept · Big Coefficients YES · Changing Subscripts NO!</figcaption>
          <svg viewBox="0 0 640 110" className={s.inlineDiagSvg} role="img" aria-label="Correct balancing 2Mg + O2 -> 2MgO versus forbidden subscript change MgO2">
            <rect x="14" y="14" width="330" height="82" rx="10" fill="#1e7a4c" opacity="0.1" stroke="#1e7a4c" strokeWidth="2" />
            <text x="179" y="36" textAnchor="middle" fontSize="11" fontWeight="900" fill="#1e7a4c">✓ CORRECT — Big Coefficients in Front ONLY</text>
            <text x="179" y="64" textAnchor="middle" fontSize="17" fontWeight="900" fill="currentColor">
              <tspan fill="#1e7a4c">2</tspan>Mg(s) + O₂(g) → <tspan fill="#1e7a4c">2</tspan>MgO(s)
            </text>
            <text x="179" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">Left: 2 Mg, 2 O  =  Right: 2 Mg, 2 O (Balanced!)</text>

            <rect x="364" y="14" width="262" height="82" rx="10" fill="#b32245" opacity="0.1" stroke="#b32245" strokeWidth="2" />
            <text x="495" y="36" textAnchor="middle" fontSize="11" fontWeight="900" fill="#b32245">✕ FORBIDDEN — Never Touch Subscripts!</text>
            <text x="495" y="64" textAnchor="middle" fontSize="16" fontWeight="900" fill="#b32245" textDecoration="line-through">
              Mg + O₂ → MgO₂
            </text>
            <text x="495" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">Changes the chemical formula (0 marks!)</text>
          </svg>
        </figure>
      );

    case "4.3":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual diagram: calculating Mr with brackets and hydrated salt water of crystallisation">
          <figcaption className={s.inlineDiagBar}>Visual Concept · Mᵣ Shopping Bill (Brackets × &amp; Hydrated Dot = PLUS!)</figcaption>
          <svg viewBox="0 0 640 116" className={s.inlineDiagSvg} role="img" aria-label="Al2(SO4)3 equals 342 and hydrated CuSO4.5H2O equals 160 plus 90 equals 250">
            <rect x="14" y="14" width="298" height="88" rx="10" fill="var(--bio-paper)" stroke="#00747d" strokeWidth="1.8" />
            <text x="163" y="35" textAnchor="middle" fontSize="12" fontWeight="900" fill="var(--bio-teal)">Brackets: Al₂(SO₄)₃</text>
            <text x="163" y="58" textAnchor="middle" fontSize="11" fontWeight="800" fill="currentColor">2×Al (54)  +  3×S (96)  +  12×O (192)</text>
            <text x="163" y="84" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="var(--bio-teal)">Mᵣ = 342  (NO units!)</text>

            <rect x="328" y="14" width="298" height="88" rx="10" fill="var(--bio-paper)" stroke="#b32245" strokeWidth="1.8" />
            <text x="477" y="35" textAnchor="middle" fontSize="12" fontWeight="900" fill="var(--bio-crimson)">Hydrated Salt: CuSO₄ · 5H₂O</text>
            <text x="477" y="58" textAnchor="middle" fontSize="11" fontWeight="800" fill="currentColor">CuSO₄ (160)   +   5 × H₂O (5 × 18 = 90)</text>
            <text x="477" y="84" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="var(--bio-crimson)">Dot means ADD → Mᵣ = 250!</text>
          </svg>
        </figure>
      );

    case "5.1":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual diagram: one mole of different substances has different masses but the exact same 6.02 x 10^23 particles">
          <figcaption className={s.inlineDiagBar}>Visual Concept · Same Particle Count (6.02 × 10²³), Different Mass (Mᵣ g)</figcaption>
          <svg viewBox="0 0 640 112" className={s.inlineDiagSvg} role="img" aria-label="1 mol Carbon equals 12g, 1 mol Water equals 18g, 1 mol CaCO3 equals 100g, all containing 6.02 x 10^23 particles">
            {[
              { x: 14, name: "1 mol Carbon (C)", mass: "12.0 g", c: "#00747d" },
              { x: 224, name: "1 mol Water (H₂O)", mass: "18.0 g", c: "#0e5081" },
              { x: 434, name: "1 mol CaCO₃", mass: "100.0 g", c: "#b32245" },
            ].map((b) => (
              <g key={b.name}>
                <rect x={b.x} y="14" width="192" height="84" rx="10" fill="var(--bio-paper)" stroke={b.c} strokeWidth="2" />
                <text x={b.x + 96} y="36" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={b.c}>{b.name}</text>
                <text x={b.x + 96} y="62" textAnchor="middle" fontSize="16" fontWeight="900" fill="currentColor">{b.mass}</text>
                <text x={b.x + 96} y="84" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1e7a4c">= 6.02 × 10²³ particles</text>
              </g>
            ))}
          </svg>
        </figure>
      );

    case "5.2":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual diagram: percentage yield versus percentage purity">
          <figcaption className={s.inlineDiagBar}>Visual Concept · % Yield vs % Purity (Don&apos;t Mix Them Up!)</figcaption>
          <svg viewBox="0 0 640 112" className={s.inlineDiagSvg} role="img" aria-label="Percentage yield compares actual to theoretical product while percentage purity compares pure substance to impure sample">
            <rect x="14" y="14" width="298" height="84" rx="10" fill="var(--bio-paper)" stroke="#00747d" strokeWidth="1.8" />
            <text x="163" y="34" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="var(--bio-teal)">% YIELD (About the PRODUCT)</text>
            <text x="163" y="58" textAnchor="middle" fontSize="12" fontWeight="800" fill="currentColor">(Actual ÷ Theoretical) × 100</text>
            <text x="163" y="82" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="currentColor">Always ≤ 100% (losses during filtering/transfer)</text>

            <rect x="328" y="14" width="298" height="84" rx="10" fill="var(--bio-paper)" stroke="#d97724" strokeWidth="1.8" />
            <text x="477" y="34" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#d97724">% PURITY (About the STARTING SAMPLE)</text>
            <text x="477" y="58" textAnchor="middle" fontSize="12" fontWeight="800" fill="currentColor">(Pure mass ÷ Impure sample) × 100</text>
            <text x="477" y="82" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="currentColor">Work backwards from product to find pure reactant!</text>
          </svg>
        </figure>
      );

    case "5.3":
      return (
        <figure className={s.inlineDiagCard} aria-label="Visual diagram: converting cm3 to dm3 and mol/dm3 to g/dm3">
          <figcaption className={s.inlineDiagBar}>Visual Concept · The Two Sacred Unit Conversion Bridges</figcaption>
          <svg viewBox="0 0 640 112" className={s.inlineDiagSvg} role="img" aria-label="Divide cm3 by 1000 to get dm3; multiply mol/dm3 by Mr to get g/dm3">
            {/* Volume conversion */}
            <rect x="14" y="16" width="298" height="80" rx="10" fill="var(--bio-paper)" stroke="#b32245" strokeWidth="1.8" />
            <rect x="30" y="36" width="76" height="40" rx="8" fill="#b32245" />
            <text x="68" y="61" textAnchor="middle" fontSize="14" fontWeight="900" fill="#fff">cm³</text>
            <text x="163" y="46" textAnchor="middle" fontSize="11" fontWeight="900" fill="#b32245">÷ 1000 →</text>
            <text x="163" y="74" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--bio-teal)">← × 1000</text>
            <rect x="220" y="36" width="76" height="40" rx="8" fill="#00747d" />
            <text x="258" y="61" textAnchor="middle" fontSize="14" fontWeight="900" fill="#fff">dm³</text>

            {/* Concentration conversion */}
            <rect x="328" y="16" width="298" height="80" rx="10" fill="var(--bio-paper)" stroke="#00747d" strokeWidth="1.8" />
            <rect x="342" y="36" width="90" height="40" rx="8" fill="#00747d" />
            <text x="387" y="60" textAnchor="middle" fontSize="12" fontWeight="900" fill="#fff">mol/dm³</text>
            <text x="477" y="46" textAnchor="middle" fontSize="11" fontWeight="900" fill="#1e7a4c">× Mᵣ →</text>
            <text x="477" y="74" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#d97724">← ÷ Mᵣ</text>
            <rect x="522" y="36" width="90" height="40" rx="8" fill="#1e7a4c" />
            <text x="567" y="60" textAnchor="middle" fontSize="12" fontWeight="900" fill="#fff">g/dm³</text>
          </svg>
        </figure>
      );

    default:
      return null;
  }
}
