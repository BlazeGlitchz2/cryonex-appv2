"use client";

import { useState } from "react";
import { Microscope } from "lucide-react";
import s from "./BiologyChapter.module.css";

/* ============================================================================
   Chapter 4: Interactive Food Tests Colour Bench + DNA Base-Pairing Plate
   ============================================================================ */
const FOOD_TESTS = [
  {
    id: "starch",
    name: "Starch",
    reagent: "Iodine solution",
    method: "Add 2–3 drops directly at room temperature (NO heat).",
    negName: "Orange-brown",
    negHex: "#c97a2b",
    posName: "Blue-black",
    posHex: "#1b2559",
    examLine: "Iodine solution changes from orange-brown to blue-black if starch is present.",
  },
  {
    id: "sugar",
    name: "Reducing sugar",
    reagent: "Benedict's solution",
    method: "Add equal volume + heat in 80 °C water bath for 3–5 min.",
    negName: "Clear blue",
    negHex: "#2563eb",
    posName: "Brick-red ppt.",
    posHex: "#c2410c",
    examLine: "Benedict's turns blue → green → yellow → orange → brick-red precipitate (more red = higher concentration).",
  },
  {
    id: "protein",
    name: "Protein",
    reagent: "Biuret reagent",
    method: "Add Biuret (NaOH + CuSO₄) and gently shake at room temp.",
    negName: "Pale blue",
    negHex: "#3b82f6",
    posName: "Purple / lilac",
    posHex: "#7e22ce",
    examLine: "Biuret reagent changes from blue to purple/lilac when peptide bonds in proteins are present.",
  },
  {
    id: "lipid",
    name: "Fats & oils",
    reagent: "Ethanol + cold water",
    method: "Shake food in ethanol to dissolve fat, then pour into cold water.",
    negName: "Clear colourless",
    negHex: "#cbd5e1",
    posName: "Milky-white emulsion",
    posHex: "#f8fafc",
    examLine: "Lipids dissolve in ethanol but not water, forming a cloudy milky-white emulsion.",
  },
  {
    id: "vitc",
    name: "Vitamin C",
    reagent: "DCPIP (blue dye)",
    method: "Add juice drop-by-drop to 2 cm³ blue DCPIP; count drops until clear.",
    negName: "Deep blue",
    negHex: "#1d4ed8",
    posName: "Colourless",
    posHex: "#e2e8f0",
    examLine: "Vitamin C decolourises DCPIP from blue to colourless; FEWER drops = MORE concentrated Vitamin C.",
  },
] as const;

function Ch4Diagram() {
  const [selected, setSelected] = useState<string>("sugar");
  const active = FOOD_TESTS.find((t) => t.id === selected) ?? FOOD_TESTS[0];

  return (
    <div className={s.diagGrid}>
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>Interactive 5 Food Tests Bench</strong>
          <span>Tap any test tube to inspect reagent &amp; colour shift</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select food test">
          {FOOD_TESTS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={t.id === active.id}
              className={s.diagTabBtn}
              onClick={() => setSelected(t.id)}
            >
              {t.name}
            </button>
          ))}
        </div>

        <svg
          viewBox="0 0 520 185"
          className={s.diagSvg}
          role="img"
          aria-label={`${active.name} food test showing ${active.negName} negative tube and ${active.posName} positive tube`}
        >
          {/* Rack base */}
          <rect x="28" y="152" width="464" height="12" rx="6" fill="var(--bio-rule)" opacity="0.45" />
          {/* Negative Tube */}
          <g transform="translate(88, 22)">
            <text x="32" y="10" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
              Negative (Start)
            </text>
            <rect x="12" y="20" width="40" height="106" rx="20" fill="var(--bio-paper)" stroke="currentColor" strokeWidth="2.2" />
            <path d="M14 70 H50 V106 A18 18 0 0 1 14 106 Z" fill={active.negHex} opacity="0.9" />
            <text x="32" y="144" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
              {active.negName}
            </text>
          </g>

          {/* Arrow + reagent label */}
          <g transform="translate(182, 68)">
            <line x1="0" y1="22" x2="136" y2="22" stroke="var(--bio-teal)" strokeWidth="2.5" />
            <polygon points="136,16 148,22 136,28" fill="var(--bio-teal)" />
            <text x="72" y="12" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--bio-teal)">
              + {active.reagent}
            </text>
            <text x="72" y="40" textAnchor="middle" fontSize="10.5" fill="currentColor" opacity="0.82">
              {active.id === "sugar" ? "Heat 80 °C water bath" : active.id === "lipid" ? "Shake + cold water" : "Room temperature"}
            </text>
          </g>

          {/* Positive Tube */}
          <g transform="translate(362, 22)">
            <text x="32" y="10" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--bio-teal)">
              Positive ({active.name})
            </text>
            <rect x="12" y="20" width="40" height="106" rx="20" fill="var(--bio-paper)" stroke="var(--bio-teal)" strokeWidth="2.6" />
            <path d="M14 70 H50 V106 A18 18 0 0 1 14 106 Z" fill={active.posHex} stroke={active.id === "lipid" ? "#94a3b8" : "none"} strokeWidth="1" />
            {active.id === "lipid" && (
              <>
                <circle cx="24" cy="92" r="3" fill="#cbd5e1" />
                <circle cx="38" cy="84" r="3.5" fill="#cbd5e1" />
                <circle cx="31" cy="105" r="2.5" fill="#cbd5e1" />
              </>
            )}
            <text x="32" y="144" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-teal)">
              {active.posName}
            </text>
          </g>
        </svg>

        <div className={s.diagCallout}>
          <p><strong>Method:</strong> {active.method}</p>
          <p><strong>Cambridge Mark-Scheme Sentence:</strong> {active.examLine}</p>
        </div>
      </div>

      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>DNA Double Helix · Complementary Base Pairing (Extended)</strong>
          <span>A always pairs with T · C always pairs with G</span>
        </div>
        <svg viewBox="0 0 420 185" className={s.diagSvg} role="img" aria-label="DNA ladder showing complementary base pairs A-T and C-G">
          {/* Sugar-phosphate rails */}
          <rect x="34" y="26" width="352" height="12" rx="6" fill="var(--bio-teal)" opacity="0.85" />
          <rect x="34" y="144" width="352" height="12" rx="6" fill="var(--bio-teal)" opacity="0.85" />
          <text x="210" y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bio-teal)">
            Sugar–Phosphate Backbone (Strand 1)
          </text>
          <text x="210" y="174" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bio-teal)">
            Sugar–Phosphate Backbone (Strand 2)
          </text>

          {[
            { x: 78, top: "A", bot: "T", cTop: "#00747d", cBot: "#c96214" },
            { x: 166, top: "C", bot: "G", cTop: "#b32245", cBot: "#1e7a4c" },
            { x: 254, top: "G", bot: "C", cTop: "#1e7a4c", cBot: "#b32245" },
            { x: 342, top: "T", bot: "A", cTop: "#c96214", cBot: "#00747d" },
          ].map((pair) => (
            <g key={pair.x}>
              <rect x={pair.x - 18} y="38" width="36" height="44" rx="6" fill={pair.cTop} />
              <text x={pair.x} y="65" textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffffff">
                {pair.top}
              </text>
              <line x1={pair.x - 6} y1="84" x2={pair.x - 6} y2="98" stroke="currentColor" strokeDasharray="3 2" strokeWidth="2" />
              <line x1={pair.x + 6} y1="84" x2={pair.x + 6} y2="98" stroke="currentColor" strokeDasharray="3 2" strokeWidth="2" />
              <rect x={pair.x - 18} y="100" width="36" height="44" rx="6" fill={pair.cBot} />
              <text x={pair.x} y="127" textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffffff">
                {pair.bot}
              </text>
            </g>
          ))}
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Exam Ratio Rule:</strong> If a DNA molecule has <strong>22% A</strong>, it must have <strong>22% T</strong> (44% total), leaving 56% split evenly into <strong>28% C</strong> and <strong>28% G</strong>.</p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   Chapter 5: Interactive Lock-and-Key Denaturation + Temperature Curve Plate
   ============================================================================ */
const ENZYME_STATES = [
  {
    id: "cold",
    label: "Low Temp (10 °C)",
    rate: "Slow rate (reversible)",
    desc: "Enzyme and substrate molecules have LOW kinetic energy → move slowly → FEWER frequent effective collisions → fewer enzyme–substrate complexes per second. Active site is NOT damaged!",
  },
  {
    id: "optimum",
    label: "Optimum (37 °C)",
    rate: "Maximum rate (peak)",
    desc: "High kinetic energy + intact complementary active site → MAXIMUM frequency of effective collisions → maximum enzyme–substrate complexes formed per second.",
  },
  {
    id: "denatured",
    label: "Too Hot (60 °C) / Wrong pH",
    rate: "Rate drops to ZERO (irreversible)",
    desc: "Excess heat energy / extreme pH breaks bonds holding the enzyme's 3D shape → enzyme DENATURES → active site permanently changes shape → substrate is NO LONGER COMPLEMENTARY and cannot fit!",
  },
] as const;

function Ch5Diagram() {
  const [stateId, setStateId] = useState<"cold" | "optimum" | "denatured">("optimum");
  const cur = ENZYME_STATES.find((e) => e.id === stateId) ?? ENZYME_STATES[1];

  return (
    <div className={s.diagGrid}>
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>Interactive Lock-and-Key &amp; Denaturation Simulator</strong>
          <span>Switch temperature/pH state to see the active site</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select enzyme condition">
          {ENZYME_STATES.map((st) => (
            <button
              key={st.id}
              type="button"
              aria-pressed={st.id === stateId}
              className={s.diagTabBtn}
              onClick={() => setStateId(st.id)}
            >
              {st.label}
            </button>
          ))}
        </div>

        <svg viewBox="0 0 500 185" className={s.diagSvg} role="img" aria-label={`Enzyme active site in ${cur.label} condition`}>
          {/* Enzyme body */}
          {stateId === "denatured" ? (
            <path
              d="M70,40 C130,22 210,38 220,76 C225,95 190,82 175,98 C162,112 215,126 196,150 C165,168 85,165 60,130 C44,105 42,58 70,40 Z"
              fill="#b32245"
              opacity="0.88"
            />
          ) : (
            <path
              d="M65,36 L195,36 L195,68 L148,92 L195,116 L195,152 L65,152 A24,24 0 0 1 41,128 L41,60 A24,24 0 0 1 65,36 Z"
              fill="#00747d"
              opacity="0.9"
            />
          )}
          <text x="108" y="98" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">
            {stateId === "denatured" ? "Denatured" : "Enzyme"}
          </text>
          <text x="108" y="114" textAnchor="middle" fontSize="10.5" fill="#ffffff" opacity="0.9">
            {stateId === "denatured" ? "Active site warped" : "Complementary site"}
          </text>

          {/* Substrate wedge */}
          <g transform={stateId === "optimum" ? "translate(152, 68)" : stateId === "cold" ? "translate(232, 68)" : "translate(256, 68)"}>
            <polygon points="0,24 48,0 104,0 104,48 48,48" fill="#d97724" />
            <text x="64" y="28" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
              Substrate
            </text>
          </g>

          {/* Status badge */}
          <rect x="295" y="132" width="186" height="34" rx="8" fill={stateId === "denatured" ? "#b32245" : stateId === "optimum" ? "#1e7a4c" : "#0e5081"} opacity="0.14" />
          <text x="388" y="153" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={stateId === "denatured" ? "var(--bio-crimson)" : stateId === "optimum" ? "var(--bio-green)" : "var(--bio-blue)"}>
            {cur.rate}
          </text>
        </svg>

        <div className={s.diagCallout}>
          <p><strong>Why this happens:</strong> {cur.desc}</p>
        </div>
      </div>

      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>Cambridge Temperature Curve · Asymmetric Shape</strong>
          <span>Gradual KE rise → Peak optimum → Steep denaturation cliff</span>
        </div>
        <svg viewBox="0 0 420 185" className={s.diagSvg} role="img" aria-label="Asymmetric enzyme rate vs temperature graph">
          <line x1="48" y1="150" x2="390" y2="150" stroke="currentColor" strokeWidth="2" />
          <line x1="48" y1="22" x2="48" y2="150" stroke="currentColor" strokeWidth="2" />
          <text x="218" y="174" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">Temperature (°C)</text>
          <text x="18" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor" transform="rotate(-90 18 88)">Rate</text>

          {/* Curve */}
          <path d="M56,144 Q145,132 238,38 Q272,38 308,148" fill="none" stroke="var(--bio-teal)" strokeWidth="3.5" />
          {/* Optimum marker */}
          <line x1="248" y1="36" x2="248" y2="150" stroke="var(--bio-crimson)" strokeDasharray="4 3" strokeWidth="1.8" />
          <circle cx="248" cy="37" r="5" fill="var(--bio-crimson)" />
          <text x="248" y="25" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--bio-crimson)">Optimum</text>
          <text x="128" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bio-teal)">More KE →</text>
          <text x="128" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bio-teal)">more collisions</text>
          <text x="336" y="96" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--bio-crimson)">Denatured</text>
          <text x="336" y="110" textAnchor="middle" fontSize="10" fill="var(--bio-crimson)">(steep drop!)</text>
        </svg>
        <div className={s.diagCallout}>
          <p><strong>pH vs Temp difference:</strong> Temperature curves are <strong>asymmetric</strong> (steep drop right of optimum); pH curves are <strong>bell-shaped / symmetric</strong> around their optimum (e.g. pepsin pH 2, amylase pH 7, lipase pH 8).</p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   Chapter 6: Interactive Leaf Cross-Section Plate + Limiting Factors Graph
   ============================================================================ */
const LEAF_LAYERS = [
  {
    id: "cuticle",
    name: "Waxy cuticle",
    role: "Waterproof transparent wax layer on top — reduces water loss by evaporation while letting sunlight pass straight through.",
  },
  {
    id: "upper",
    name: "Upper epidermis",
    role: "Single layer of tightly packed transparent cells with NO chloroplasts — protects the leaf and transmits light down to palisade cells.",
  },
  {
    id: "palisade",
    name: "Palisade mesophyll",
    role: "Tall vertical cells packed tightly with chloroplasts near the top surface — main site of photosynthesis (maximises light absorption).",
  },
  {
    id: "spongy",
    name: "Spongy mesophyll & air spaces",
    role: "Loosely packed cells with large interconnected air spaces — creates a fast diffusion pathway for CO₂ from stomata to every cell.",
  },
  {
    id: "vascular",
    name: "Vascular bundle (Xylem & Phloem)",
    role: "Xylem delivers water & mineral ions (NO₃⁻, Mg²⁺) from roots; Phloem exports soluble sucrose away to roots, stems, and fruits.",
  },
  {
    id: "stomata",
    name: "Lower epidermis, Guard cells & Stoma",
    role: "Pores (stomata) let CO₂ diffuse in and O₂ out; paired guard cells contain chloroplasts and open/close the pore to control water loss.",
  },
] as const;

function Ch6Diagram() {
  const [layerId, setLayerId] = useState<string>("palisade");
  const active = LEAF_LAYERS.find((l) => l.id === layerId) ?? LEAF_LAYERS[2];

  return (
    <div className={s.diagGrid}>
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>Interactive Dicot Leaf Cross-Section Plate</strong>
          <span>Tap any layer to highlight it &amp; read its Cambridge [B1] adaptation</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select leaf layer">
          {LEAF_LAYERS.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={l.id === layerId}
              className={s.diagTabBtn}
              onClick={() => setLayerId(l.id)}
            >
              {l.name}
            </button>
          ))}
        </div>

        <svg viewBox="0 0 500 205" className={s.diagSvg} role="img" aria-label={`Leaf cross-section highlighting ${active.name}`}>
          {/* Waxy cuticle */}
          <rect x="24" y="14" width="452" height="12" rx="4" fill="#eab308" opacity={layerId === "cuticle" ? 1 : 0.4} stroke={layerId === "cuticle" ? "var(--bio-crimson)" : "none"} strokeWidth="2.5" onClick={() => setLayerId("cuticle")} style={{ cursor: "pointer" }} />
          {/* Upper epidermis */}
          <rect x="24" y="28" width="452" height="22" rx="3" fill="#bae6fd" opacity={layerId === "upper" ? 0.95 : 0.45} stroke={layerId === "upper" ? "var(--bio-crimson)" : "#0e5081"} strokeWidth={layerId === "upper" ? 2.5 : 1} onClick={() => setLayerId("upper")} style={{ cursor: "pointer" }} />
          {/* Palisade mesophyll */}
          <g onClick={() => setLayerId("palisade")} style={{ cursor: "pointer" }}>
            {Array.from({ length: 11 }).map((_, i) => (
              <rect key={i} x={26 + i * 41} y="53" width="38" height="48" rx="4" fill="#15803d" opacity={layerId === "palisade" ? 0.95 : 0.55} stroke={layerId === "palisade" ? "var(--bio-crimson)" : "#14532d"} strokeWidth={layerId === "palisade" ? 2 : 1} />
            ))}
          </g>
          {/* Spongy mesophyll + air spaces */}
          <g onClick={() => setLayerId("spongy")} style={{ cursor: "pointer" }}>
            <rect x="24" y="104" width="452" height="62" rx="4" fill="#dcfce7" opacity={layerId === "spongy" ? 0.95 : 0.35} stroke={layerId === "spongy" ? "var(--bio-crimson)" : "none"} strokeWidth="2" />
            {[60, 128, 200, 355, 424].map((cx) => (
              <circle key={cx} cx={cx} cy="126" r="16" fill="#22c55e" opacity="0.82" />
            ))}
            {[94, 166, 390].map((cx) => (
              <circle key={cx} cx={cx} cy="148" r="14" fill="#22c55e" opacity="0.82" />
            ))}
          </g>
          {/* Vascular bundle */}
          <g onClick={() => setLayerId("vascular")} style={{ cursor: "pointer" }}>
            <circle cx="275" cy="134" r="24" fill="#fef3c7" stroke={layerId === "vascular" ? "var(--bio-crimson)" : "#b45309"} strokeWidth={layerId === "vascular" ? 3 : 1.5} />
            <circle cx="275" cy="126" r="9" fill="#dc2626" opacity="0.85" />
            <circle cx="275" cy="144" r="8" fill="#2563eb" opacity="0.85" />
            <text x="275" y="129" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff">X</text>
            <text x="275" y="147" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff">P</text>
          </g>
          {/* Lower epidermis + Stoma */}
          <g onClick={() => setLayerId("stomata")} style={{ cursor: "pointer" }}>
            <rect x="24" y="170" width="170" height="20" rx="3" fill="#bae6fd" opacity={layerId === "stomata" ? 0.95 : 0.45} stroke={layerId === "stomata" ? "var(--bio-crimson)" : "#0e5081"} strokeWidth={layerId === "stomata" ? 2 : 1} />
            <ellipse cx="206" cy="180" rx="11" ry="9" fill="#15803d" />
            <ellipse cx="244" cy="180" rx="11" ry="9" fill="#15803d" />
            <text x="225" y="184" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--bio-crimson)">Stoma</text>
            <rect x="256" y="170" width="220" height="20" rx="3" fill="#bae6fd" opacity={layerId === "stomata" ? 0.95 : 0.45} stroke={layerId === "stomata" ? "var(--bio-crimson)" : "#0e5081"} strokeWidth={layerId === "stomata" ? 2 : 1} />
          </g>
        </svg>

        <div className={s.diagCallout}>
          <p><strong>{active.name}:</strong> {active.role}</p>
        </div>
      </div>

      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>Limiting Factors · 2-Curve Exam Graph Decoder</strong>
          <span>Slope = x-axis limits · Plateau = another factor limits</span>
        </div>
        <svg viewBox="0 0 420 185" className={s.diagSvg} role="img" aria-label="Limiting factor graph with two CO2 curves">
          <line x1="48" y1="150" x2="395" y2="150" stroke="currentColor" strokeWidth="2" />
          <line x1="48" y1="20" x2="48" y2="150" stroke="currentColor" strokeWidth="2" />
          <text x="220" y="174" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">Light Intensity</text>
          <text x="18" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor" transform="rotate(-90 18 88)">Rate</text>

          {/* Higher CO2 curve */}
          <path d="M52,146 Q115,66 198,42 L382,42" fill="none" stroke="var(--bio-teal)" strokeWidth="3.2" />
          <text x="310" y="34" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--bio-teal)">0.4% CO₂ (higher plateau)</text>

          {/* Lower CO2 curve */}
          <path d="M52,146 Q105,94 166,86 L382,86" fill="none" stroke="var(--bio-crimson)" strokeWidth="3.2" />
          <text x="310" y="102" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--bio-crimson)">0.04% CO₂ (CO₂ limits here!)</text>

          <text x="98" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">Light limits ↑</text>
        </svg>
        <div className={s.diagCallout}>
          <p><strong>Golden Graph Rule:</strong> On the flat plateau, adding more light does NOTHING — proof that light is no longer limiting. Raising CO₂ from 0.04% to 0.4% lifts the plateau, proving <strong>CO₂ was the limiting factor</strong>!</p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   Chapter 7: Interactive Alimentary Canal Map + Ileum Villus Cross-Section
   ============================================================================ */
const DIGESTION_STOPS = [
  {
    id: "mouth",
    organ: "Mouth (pH 7)",
    enzyme: "Salivary amylase",
    reaction: "Starch → Maltose",
    detail: "Teeth carry out mechanical digestion (increasing surface area); salivary amylase starts chemical digestion of starch.",
  },
  {
    id: "stomach",
    organ: "Stomach (pH 2)",
    enzyme: "Pepsin (protease)",
    reaction: "Proteins → Amino acids / shorter polypeptides",
    detail: "HCl kills pathogens in food AND provides the acidic optimum pH (~2) for pepsin. Muscular walls churn food into chyme.",
  },
  {
    id: "duodenum",
    organ: "Duodenum + Liver/Pancreas (pH 8)",
    enzyme: "Bile (NO enzymes!) + Amylase, Trypsin, Lipase",
    reaction: "Bile emulsifies fats + neutralises stomach acid; Pancreas digests starch, protein & lipids",
    detail: "Bile is made in the LIVER, stored in the GALL BLADDER, and released into the duodenum. Emulsification is physical (not chemical) digestion!",
  },
  {
    id: "ileum",
    organ: "Ileum — Absorption (pH 7–8)",
    enzyme: "Maltase (on epithelial membranes)",
    reaction: "Maltose → Glucose; all small soluble molecules absorbed via VILLI",
    detail: "Glucose & amino acids enter blood CAPILLARIES (to liver via hepatic portal vein); fatty acids & glycerol enter the LACTEAL.",
  },
] as const;

function Ch7Diagram() {
  const [stopId, setStopId] = useState<string>("duodenum");
  const stop = DIGESTION_STOPS.find((d) => d.id === stopId) ?? DIGESTION_STOPS[2];

  return (
    <div className={s.diagGrid}>
      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>Interactive Alimentary Canal Enzyme &amp; pH Map</strong>
          <span>Tap each organ to trace pH, enzyme, and chemical reaction</span>
        </div>
        <div className={s.diagTabs} role="group" aria-label="Select digestive organ">
          {DIGESTION_STOPS.map((d) => (
            <button
              key={d.id}
              type="button"
              aria-pressed={d.id === stopId}
              className={s.diagTabBtn}
              onClick={() => setStopId(d.id)}
            >
              {d.organ.split(" (")[0]}
            </button>
          ))}
        </div>

        <svg viewBox="0 0 500 135" className={s.diagSvg} role="img" aria-label={`Digestive tract map highlighting ${stop.organ}`}>
          {DIGESTION_STOPS.map((d, i) => {
            const x = 18 + i * 120;
            const active = d.id === stopId;
            return (
              <g key={d.id} onClick={() => setStopId(d.id)} style={{ cursor: "pointer" }}>
                <rect
                  x={x}
                  y="24"
                  width="102"
                  height="78"
                  rx="12"
                  fill={active ? "var(--bio-teal)" : "var(--bio-paper)"}
                  stroke={active ? "var(--bio-teal)" : "var(--bio-rule)"}
                  strokeWidth={active ? 2.5 : 1.5}
                />
                <text x={x + 51} y="54" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={active ? "#ffffff" : "currentColor"}>
                  {d.organ.split(" (")[0].split(" —")[0].split(" +")[0]}
                </text>
                <text x={x + 51} y="74" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={active ? "#e0f2fe" : "var(--bio-teal)"}>
                  {d.organ.match(/pH [^)]+/)?.[0] ?? ""}
                </text>
                {i < 3 && (
                  <>
                    <line x1={x + 102} y1="63" x2={x + 116} y2="63" stroke="var(--bio-teal)" strokeWidth="2.2" />
                    <polygon points={`${x + 114},58 ${x + 121},63 ${x + 114},68`} fill="var(--bio-teal)" />
                  </>
                )}
              </g>
            );
          })}
        </svg>

        <div className={s.diagCallout}>
          <p><strong>{stop.organ} · Enzymes/Secretions:</strong> {stop.enzyme}</p>
          <p><strong>Reaction:</strong> {stop.reaction}</p>
          <p><strong>Exam Detail:</strong> {stop.detail}</p>
        </div>
      </div>

      <div className={s.diagPanel}>
        <div className={s.diagPanelHead}>
          <strong>Ileum Villus Cross-Section · 4 Absorption Adaptations</strong>
          <span>Microvilli + 1-cell wall + Capillary network + Central lacteal</span>
        </div>
        <svg viewBox="0 0 420 185" className={s.diagSvg} role="img" aria-label="Ileum villus cross-section showing epithelium, blood capillaries, and central lacteal">
          {/* Outer epithelium (one-cell thick) */}
          <path d="M135,168 L135,68 A75,54 0 0 1 285,68 L285,168" fill="#fef3c7" stroke="#d97706" strokeWidth="4.5" />
          {/* Blood capillary loop */}
          <path d="M168,168 L168,72 A42,30 0 0 1 252,72 L252,168" fill="none" stroke="#dc2626" strokeWidth="4" />
          {/* Central lacteal */}
          <rect x="200" y="56" width="20" height="112" rx="10" fill="#eab308" opacity="0.88" stroke="#a16207" strokeWidth="1.5" />

          {/* Labels */}
          <text x="64" y="48" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="currentColor">1-cell wall +</text>
          <text x="64" y="62" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="currentColor">Microvilli</text>
          <line x1="104" y1="54" x2="136" y2="58" stroke="currentColor" strokeWidth="1.4" />

          <text x="352" y="64" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#dc2626">Blood Capillary</text>
          <text x="352" y="78" textAnchor="middle" fontSize="9.5" fill="currentColor">Glucose + Amino acids</text>
          <line x1="254" y1="74" x2="294" y2="70" stroke="#dc2626" strokeWidth="1.4" />

          <text x="352" y="132" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#a16207">Central Lacteal</text>
          <text x="352" y="146" textAnchor="middle" fontSize="9.5" fill="currentColor">Fatty acids + Glycerol</text>
          <line x1="220" y1="134" x2="294" y2="134" stroke="#a16207" strokeWidth="1.4" />
        </svg>
        <div className={s.diagCallout}>
          <p><strong>4-Mark Villus Checklist:</strong> (1) Microvilli give huge surface area; (2) Epithelium is one cell thick for short diffusion distance; (3) Dense capillary network maintains steep concentration gradient for glucose &amp; amino acids; (4) Lacteal absorbs lipids.</p>
        </div>
      </div>
    </div>
  );
}

export function BiologyChapterDiagram({ chapterNumber }: { chapterNumber: number }) {
  return (
    <section
      id={`bio-diagram-${chapterNumber}`}
      className={s.diagSection}
      aria-label={`Chapter ${chapterNumber} Interactive Visual Diagrams`}
    >
      <div className={s.diagHeader}>
        <Microscope size={17} aria-hidden="true" />
        <h3>Chapter {chapterNumber} Interactive Visual Diagrams</h3>
      </div>
      {chapterNumber === 4 && <Ch4Diagram />}
      {chapterNumber === 5 && <Ch5Diagram />}
      {chapterNumber === 6 && <Ch6Diagram />}
      {chapterNumber === 7 && <Ch7Diagram />}
    </section>
  );
}
