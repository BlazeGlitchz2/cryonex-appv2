"use client";

import { useState } from "react";
import { Flame, RotateCcw, AlertTriangle, CheckCircle2, Sparkles } from "lucide-react";
import s from "./BiologyChapter.module.css";

/* ============================================================================
   CHAPTER 4 LAB: Interactive 5-Food-Test Bench + DNA Base-Pair Calculator
   ============================================================================ */
type FoodKey = "potato" | "grape" | "egg" | "oil" | "orange";
type ReagentKey = "iodine" | "benedicts" | "biuret" | "ethanol" | "dcpip";

const FOODS: Record<
  FoodKey,
  {
    name: string;
    present: ReagentKey[];
    summary: string;
  }
> = {
  potato: { name: "Crushed potato", present: ["iodine"], summary: "Rich in stored plant starch." },
  grape: { name: "Grape juice", present: ["benedicts", "dcpip"], summary: "High in reducing sugar (glucose) + some vitamin C." },
  egg: { name: "Egg white", present: ["biuret"], summary: "Rich in soluble animal protein (albumin)." },
  oil: { name: "Olive oil", present: ["ethanol"], summary: "Pure liquid lipid (fatty acids + glycerol)." },
  orange: { name: "Fresh orange juice", present: ["benedicts", "dcpip"], summary: "High in vitamin C and natural reducing sugars." },
};

const REAGENTS: Record<
  ReagentKey,
  {
    name: string;
    target: string;
    needsHeat: boolean;
    flammable?: boolean;
    negLabel: string;
    negHex: string;
    posLabel: string;
    posHex: string;
    explain: string;
  }
> = {
  iodine: {
    name: "Iodine solution",
    target: "Starch",
    needsHeat: false,
    negLabel: "Stays orange-brown",
    negHex: "#B45309",
    posLabel: "Turns blue-black",
    posHex: "#172038",
    explain: "Iodine slips inside coiled starch spirals at room temperature, producing an instant blue-black colour.",
  },
  benedicts: {
    name: "Benedict's solution",
    target: "Reducing sugar",
    needsHeat: true,
    negLabel: "Stays clear blue",
    negHex: "#2563EB",
    posLabel: "Brick-red precipitate",
    posHex: "#C2410C",
    explain: "Benedict's REQUIRES heating in an 80 °C water bath to turn from blue through green/yellow/orange to a brick-red precipitate.",
  },
  biuret: {
    name: "Biuret reagent",
    target: "Protein",
    needsHeat: false,
    negLabel: "Stays pale blue",
    negHex: "#3B82F6",
    posLabel: "Turns lilac / purple",
    posHex: "#7C3AED",
    explain: "Biuret reacts cold with peptide bonds in proteins, turning blue → lilac/purple.",
  },
  ethanol: {
    name: "Ethanol + cold water",
    target: "Fats & oils (lipids)",
    needsHeat: false,
    flammable: true,
    negLabel: "Remains clear colourless",
    negHex: "#E2E8F0",
    posLabel: "Cloudy milky-white emulsion",
    posHex: "#F8FAFC",
    explain: "Lipids dissolve in ethanol first, then form tiny suspended white droplets (an emulsion) when poured into cold distilled water.",
  },
  dcpip: {
    name: "DCPIP solution",
    target: "Vitamin C",
    needsHeat: false,
    negLabel: "Stays blue / purple",
    negHex: "#4338CA",
    posLabel: "Turns colourless",
    posHex: "#F1F5F9",
    explain: "Vitamin C reduces purple/blue DCPIP to colourless at room temperature — fewer drops = higher concentration!",
  },
};

export function BioMoleculesLab() {
  const [mode, setMode] = useState<"food" | "dna">("food");
  const [food, setFood] = useState<FoodKey>("grape");
  const [reagent, setReagent] = useState<ReagentKey>("benedicts");
  const [heated, setHeated] = useState(true);
  const [pctA, setPctA] = useState(22);

  const f = FOODS[food];
  const r = REAGENTS[reagent];
  const hasNutrient = f.present.includes(reagent);
  const fireHazard = Boolean(r.flammable && heated);
  const missingHeat = Boolean(r.needsHeat && !heated);
  const positive = hasNutrient && !missingHeat && !fireHazard;

  const pctT = pctA;
  const pctCG = 100 - pctA * 2;
  const pctC = pctCG / 2;
  const pctG = pctCG / 2;
  const sampleStrand = ["A", "T", "G", "C", "C", "A", "T", "G"] as const;
  const pairOf = (b: string) => (b === "A" ? "T" : b === "T" ? "A" : b === "C" ? "G" : "C");

  return (
    <div className={s.labCard}>
      <div className={s.labHead}>
        <div>
          <h4 className={s.labTitle}>Interactive Biology Bench · Food Tests &amp; DNA Calculator</h4>
          <p className={s.labSub}>Test real food extracts with reagents (watch heating rules!) or calculate DNA base pairs.</p>
        </div>
        <div role="tablist" aria-label="Chapter 4 interactive lab modes" className={s.labTabs}>
          <button type="button" role="tab" aria-selected={mode === "food"} onClick={() => setMode("food")}>
            5 Food Tests
          </button>
          <button type="button" role="tab" aria-selected={mode === "dna"} onClick={() => setMode("dna")}>
            DNA Base-Pair Calc
          </button>
        </div>
      </div>

      {mode === "food" ? (
        <div className={s.labBody}>
          <div className={s.labGrid2}>
            <div className={s.labControls}>
              <div>
                <span className={s.labLabel}>1. Choose food sample</span>
                <div className={s.chipRow}>
                  {(Object.keys(FOODS) as FoodKey[]).map((k) => (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={food === k}
                      className={s.chip}
                      onClick={() => setFood(k)}
                    >
                      {FOODS[k].name}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <span className={s.labLabel}>2. Choose biochemical reagent</span>
                <div className={s.chipRow}>
                  {(Object.keys(REAGENTS) as ReagentKey[]).map((k) => (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={reagent === k}
                      className={s.chip}
                      onClick={() => {
                        setReagent(k);
                        setHeated(k === "benedicts");
                      }}
                    >
                      {REAGENTS[k].name}
                    </button>
                  ))}
                </div>
              </div>
              <div className={s.toggleRow}>
                <button
                  type="button"
                  aria-pressed={heated}
                  className={s.heatToggle}
                  onClick={() => setHeated((v) => !v)}
                >
                  <Flame size={15} aria-hidden="true" />
                  80 °C Water Bath: <strong>{heated ? "ON" : "OFF (Cold)"}</strong>
                </button>
              </div>
            </div>

            <div className={s.tubeStage}>
              <div className={s.tubePair}>
                <div className={s.tubeCol}>
                  <div className={s.tubeGlass}>
                    <div className={s.tubeFill} style={{ background: r.negHex }} />
                  </div>
                  <span>Control (start)</span>
                </div>
                <span className={s.tubeArrow} aria-hidden="true">→</span>
                <div className={s.tubeCol}>
                  <div className={s.tubeGlass} data-emulsion={positive && reagent === "ethanol" ? "true" : undefined}>
                    <div
                      className={s.tubeFill}
                      style={{ background: positive ? r.posHex : r.negHex }}
                    />
                  </div>
                  <strong>{f.name}</strong>
                </div>
              </div>

              <div className={s.labReadout} role="status" data-tone={fireHazard ? "danger" : missingHeat ? "warn" : positive ? "pass" : "neutral"}>
                {fireHazard ? (
                  <p>
                    <AlertTriangle size={15} aria-hidden="true" /> <strong>Fire hazard!</strong> Never heat ethanol near a flame — switch the water bath OFF and pour ethanol into cold distilled water.
                  </p>
                ) : missingHeat ? (
                  <p>
                    <AlertTriangle size={15} aria-hidden="true" /> <strong>Stays blue (no reaction yet):</strong> {f.name} {hasNutrient ? "DOES contain reducing sugar, but " : ""}Benedict&apos;s solution MUST be heated in an 80 °C water bath! Turn the water bath ON.
                  </p>
                ) : positive ? (
                  <p>
                    <CheckCircle2 size={15} aria-hidden="true" /> <strong>Positive ({r.posLabel}):</strong> {r.target} confirmed in {f.name.toLowerCase()}! {r.explain}
                  </p>
                ) : (
                  <p>
                    <strong>Negative ({r.negLabel}):</strong> No {r.target.toLowerCase()} detected in {f.name.toLowerCase()}. ({f.summary})
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className={s.labBody}>
          <div className={s.dnaWrap}>
            <label className={s.sliderRow}>
              <span>Adenine (%A) in DNA sample: <strong>{pctA}%</strong></span>
              <input
                type="range"
                min={5}
                max={45}
                step={1}
                value={pctA}
                onChange={(e) => setPctA(Number(e.target.value))}
              />
            </label>

            <div className={s.dnaBars}>
              {[
                { base: "A", pair: "T", pct: pctA, color: "#00747D" },
                { base: "T", pair: "A", pct: pctT, color: "#0E5081" },
                { base: "C", pair: "G", pct: pctC, color: "#B32245" },
                { base: "G", pair: "C", pct: pctG, color: "#D97724" },
              ].map((row) => (
                <div key={row.base} className={s.dnaStat}>
                  <span className={s.dnaBase} style={{ background: row.color }}>{row.base}</span>
                  <strong>{row.pct}%</strong>
                  <small>pairs with {row.pair}</small>
                </div>
              ))}
            </div>

            <div className={s.dnaLadder} aria-label="Complementary DNA base pairing example">
              {sampleStrand.map((b, i) => (
                <div key={i} className={s.dnaRung}>
                  <span className={s.dnaChip} data-base={b}>{b}</span>
                  <span className={s.dnaBond} aria-hidden="true">═</span>
                  <span className={s.dnaChip} data-base={pairOf(b)}>{pairOf(b)}</span>
                </div>
              ))}
            </div>

            <p className={s.labReadout} role="status">
              <strong>3-step exam math:</strong> Since A = T, both are <strong>{pctA}%</strong> (total A + T = {pctA * 2}%). Remaining C + G = 100% − {pctA * 2}% = <strong>{pctCG}%</strong> → divide by 2 → <strong>C = {pctC}%</strong> and <strong>G = {pctG}%</strong>!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   CHAPTER 5 LAB: Dual Temperature & pH Enzyme Active-Site Simulator
   ============================================================================ */
type EnzymePreset = "pepsin" | "amylase" | "trypsin";

const ENZYMES: Record<
  EnzymePreset,
  { name: string; organ: string; optTemp: number; optPh: number; phSpread: number; sub: string; prod: string }
> = {
  pepsin: { name: "Pepsin (Protease)", organ: "Stomach (acidic HCl)", optTemp: 37, optPh: 2, phSpread: 2.3, sub: "Protein", prod: "Polypeptides / Amino acids" },
  amylase: { name: "Salivary Amylase", organ: "Mouth (neutral saliva)", optTemp: 37, optPh: 7, phSpread: 2.4, sub: "Starch", prod: "Maltose" },
  trypsin: { name: "Trypsin (Protease)", organ: "Small intestine (alkaline bile)", optTemp: 37, optPh: 8.5, phSpread: 2.3, sub: "Protein", prod: "Amino acids" },
};

export function BioEnzymesLab() {
  const [preset, setPreset] = useState<EnzymePreset>("amylase");
  const [temp, setTemp] = useState(37);
  const [ph, setPh] = useState(7);

  const enz = ENZYMES[preset];

  const tempFactor = (t: number) => {
    if (t <= enz.optTemp) return Math.max(0.04, Math.pow(t / enz.optTemp, 1.8));
    if (t >= 58) return 0;
    return Math.max(0, 1 - Math.pow((t - enz.optTemp) / (58 - enz.optTemp), 1.65));
  };
  const phFactor = (p: number) => {
    const dist = Math.abs(p - enz.optPh);
    if (dist >= enz.phSpread * 1.45) return 0;
    return Math.max(0, Math.exp(-Math.pow(dist / (enz.phSpread * 0.72), 2)));
  };

  const tf = tempFactor(temp);
  const pf = phFactor(ph);
  const ratePct = Math.round(tf * pf * 100);
  const tempDenatured = temp > 46;
  const phDenatured = Math.abs(ph - enz.optPh) > enz.phSpread;
  const denatured = tempDenatured || phDenatured;
  const coldSlow = !denatured && temp < 18;

  const curvePts = Array.from({ length: 66 }, (_, t) => {
    const x = 44 + (t / 65) * 290;
    const y = 136 - tempFactor(t) * pf * 104;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  const dotX = 44 + (Math.min(65, temp) / 65) * 290;
  const dotY = 136 - tf * pf * 104;

  return (
    <div className={s.labCard}>
      <div className={s.labHead}>
        <div>
          <h4 className={s.labTitle}>Interactive Enzyme Simulator · Temperature, pH &amp; Active Site</h4>
          <p className={s.labSub}>Switch human digestive enzymes and drag both sliders to watch collisions vs denaturation live.</p>
        </div>
        <button
          type="button"
          className={s.resetBtn}
          onClick={() => {
            setTemp(enz.optTemp);
            setPh(enz.optPh);
          }}
        >
          <RotateCcw size={14} aria-hidden="true" /> Optimal
        </button>
      </div>

      <div className={s.labBody}>
        <div className={s.chipRow} role="group" aria-label="Choose enzyme">
          {(Object.keys(ENZYMES) as EnzymePreset[]).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={preset === k}
              className={s.chip}
              onClick={() => {
                setPreset(k);
                setTemp(ENZYMES[k].optTemp);
                setPh(ENZYMES[k].optPh);
              }}
            >
              {ENZYMES[k].name} (pH {ENZYMES[k].optPh})
            </button>
          ))}
        </div>

        <div className={s.labGrid2}>
          <svg viewBox="0 0 365 162" className={s.labSvg} role="img" aria-label={`${enz.name} rate curve at ${temp} degrees Celsius and pH ${ph}`}>
            <line x1="44" y1="136" x2="342" y2="136" stroke="currentColor" strokeWidth="1.6" />
            <line x1="44" y1="18" x2="44" y2="136" stroke="currentColor" strokeWidth="1.6" />
            <text x="193" y="156" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="650">Temperature (°C)</text>
            <text x="16" y="78" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="650" transform="rotate(-90 16 78)">Reaction Rate</text>
            {[0, 20, 37, 60].map((t) => (
              <text key={t} x={44 + (t / 65) * 290} y="148" textAnchor="middle" fontSize="9.5" fill="currentColor" opacity="0.72">{t}</text>
            ))}
            <line x1={44 + (37 / 65) * 290} y1="24" x2={44 + (37 / 65) * 290} y2="136" stroke="#00747D" strokeDasharray="3 3" opacity="0.45" />
            <polyline points={curvePts} fill="none" stroke={denatured ? "#B32245" : "#00747D"} strokeWidth="3" strokeLinecap="round" />
            <circle cx={dotX} cy={dotY} r="6.5" fill={denatured ? "#B32245" : "#1E7A4C"} stroke="#fff" strokeWidth="2" />
            <text x={Math.min(295, Math.max(70, dotX))} y={Math.max(20, dotY - 11)} textAnchor="middle" fontSize="10.5" fontWeight="750" fill={denatured ? "#B32245" : "#00747D"}>
              {ratePct}% rate
            </text>
          </svg>

          <div className={s.activeSiteBox} data-state={denatured ? "denatured" : coldSlow ? "cold" : "ok"}>
            <span className={s.labLabel}>Active Site Geometry ({enz.organ})</span>
            <svg viewBox="0 0 210 92" className={s.siteSvg} role="img" aria-label={denatured ? "Denatured active site that no longer fits substrate" : "Intact active site complementary to substrate"}>
              {denatured ? (
                <>
                  <path d="M22 24 H66 Q76 48 92 22 Q102 36 116 24 H134 V74 H22 Z" fill="#FDE8EE" stroke="#B32245" strokeWidth="2.2" />
                  <path d="M150 32 L166 52 L182 32 Z" fill="#0E5081" opacity="0.85" />
                  <text x="166" y="72" textAnchor="middle" fontSize="10" fill="#B32245" fontWeight="700">No fit!</text>
                </>
              ) : (
                <>
                  <path d="M22 24 H66 L82 48 L98 24 H134 V74 H22 Z" fill="#E3F5F1" stroke="#00747D" strokeWidth="2.2" />
                  <path d="M68 18 L82 40 L96 18 Z" fill="#0E5081" />
                  <text x="166" y="42" textAnchor="middle" fontSize="10" fill="#00747D" fontWeight="700">{enz.sub}</text>
                  <text x="166" y="56" textAnchor="middle" fontSize="10" fill="#1E7A4C" fontWeight="700">→ {enz.prod.split(" ")[0]}</text>
                </>
              )}
            </svg>
            <div className={s.slidersStack}>
              <label className={s.sliderRow}>
                <span>Temperature: <strong>{temp} °C</strong></span>
                <input type="range" min={0} max={65} value={temp} onChange={(e) => setTemp(Number(e.target.value))} />
              </label>
              <label className={s.sliderRow}>
                <span>pH level: <strong>pH {ph.toFixed(1)}</strong></span>
                <input type="range" min={1} max={12} step={0.5} value={ph} onChange={(e) => setPh(Number(e.target.value))} />
              </label>
            </div>
          </div>
        </div>

        <div className={s.labReadout} role="status" data-tone={denatured ? "danger" : coldSlow ? "warn" : "pass"}>
          {denatured ? (
            <p>
              <strong>DENATURED ({ratePct}% activity):</strong>{" "}
              {tempDenatured ? `${temp} °C exceeds optimum heat limits` : `pH ${ph.toFixed(1)} is far from ${enz.name}'s optimum (pH ${enz.optPh})`} — bonds holding the 3D protein break, so the <strong>active site changes shape and is no longer complementary</strong> to {enz.sub.toLowerCase()}. (Never write &ldquo;enzyme died&rdquo;!)
            </p>
          ) : coldSlow ? (
            <p>
              <strong>COLD &amp; INACTIVE ({ratePct}% activity):</strong> At {temp} °C molecules have low <strong>kinetic energy</strong> and collide infrequently. The active site is <strong>NOT denatured</strong> — warming back to {enz.optTemp} °C restores full speed!
            </p>
          ) : (
            <p>
              <strong>ACTIVE ({ratePct}% rate):</strong> High kinetic energy + intact <strong>complementary active site</strong> → frequent effective collisions forming <strong>enzyme–substrate complexes</strong> ({enz.sub} → {enz.prod}).
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   CHAPTER 6 LAB: Leaf Layer Inspector + Limiting Factors & Hydrogencarbonate
   ============================================================================ */
const LEAF_LAYERS = [
  { id: "cuticle", name: "Waxy cuticle", color: "#D9E8A8", adapt: "Thin, waterproof, transparent waxy seal that reduces water evaporation while letting sunlight enter freely." },
  { id: "upper", name: "Upper epidermis", color: "#EDF7D2", adapt: "Single protective layer of transparent cells with NO chloroplasts so light passes straight through to palisade cells." },
  { id: "palisade", name: "Palisade mesophyll", color: "#3B8C4F", adapt: "Tall, tightly packed vertical cells right near the top, crammed with chloroplasts to capture maximum light energy." },
  { id: "spongy", name: "Spongy mesophyll & air spaces", color: "#80BA78", adapt: "Loosely arranged rounder cells with large air spaces allowing rapid CO₂ diffusion to moist cell walls." },
  { id: "xylem", name: "Vascular bundle · Xylem (top)", color: "#2563EB", adapt: "Hollow vessels delivering water and mineral ions (NO₃⁻, Mg²⁺) from the roots up into the leaf." },
  { id: "phloem", name: "Vascular bundle · Phloem (bottom)", color: "#D97724", adapt: "Living tubes transporting dissolved sucrose and amino acids away from the leaf to roots, stems, and fruits." },
  { id: "stomata", name: "Lower epidermis · Guard cells & Stoma", color: "#1E7A4C", adapt: "Microscopic pores opened/closed by paired guard cells (the ONLY epidermal cells with chloroplasts!) for CO₂ entry and O₂ exit." },
] as const;

export function BioPlantNutritionLab() {
  const [tab, setTab] = useState<"leaf" | "limit">("leaf");
  const [layerIdx, setLayerIdx] = useState(2);
  const [light, setLight] = useState(65);
  const [highCo2, setHighCo2] = useState(false);
  const [warmTemp, setWarmTemp] = useState(true);

  const curLayer = LEAF_LAYERS[layerIdx];
  const cap = (highCo2 ? 84 : 50) * (warmTemp ? 1 : 0.65);
  const rate = Math.min(cap, light * 1.15);
  const limiting =
    light === 0
      ? "Total darkness — photosynthesis stops; plant respires ONLY!"
      : light * 1.15 < cap
        ? "Light intensity is the limiting factor (rising slope)."
        : !highCo2
          ? "CO₂ concentration (0.04%) is now limiting on this flat plateau! Toggle CO₂ to 0.4% to watch the plateau jump."
          : !warmTemp
            ? "Temperature (15 °C) is now limiting photosynthetic enzymes! Toggle to 25 °C."
            : "High light, high CO₂, and warm 25 °C — near maximum photosynthetic capacity!";

  const indicator =
    light < 12
      ? { color: "#EAB308", label: "YELLOW (High CO₂)", desc: "Dark / very dim: respiration > photosynthesis → net CO₂ release acidifies indicator." }
      : light < 30
        ? { color: "#DC2626", label: "RED (Compensation point)", desc: "Dim light: photosynthesis rate ≈ respiration rate → balanced CO₂." }
        : { color: "#7C3AED", label: "PURPLE (Low CO₂)", desc: "Bright light: photosynthesis > respiration → net CO₂ uptake turns indicator purple!" };

  const gx = 44 + (light / 100) * 288;
  const gy = 136 - (rate / 100) * 106;

  return (
    <div className={s.labCard}>
      <div className={s.labHead}>
        <div>
          <h4 className={s.labTitle}>Interactive Plant Lab · Leaf Layers &amp; Limiting Factors</h4>
          <p className={s.labSub}>Click any leaf layer to check its Cambridge adaptation, or test limiting factors + hydrogencarbonate indicator.</p>
        </div>
        <div role="tablist" aria-label="Chapter 6 interactive lab modes" className={s.labTabs}>
          <button type="button" role="tab" aria-selected={tab === "leaf"} onClick={() => setTab("leaf")}>
            Leaf Layers
          </button>
          <button type="button" role="tab" aria-selected={tab === "limit"} onClick={() => setTab("limit")}>
            Limiting Factors &amp; CO₂ Tube
          </button>
        </div>
      </div>

      {tab === "leaf" ? (
        <div className={s.labBody}>
          <div className={s.labGrid2}>
            <div className={s.leafStack} role="group" aria-label="Dicot leaf cross-section layers">
              {LEAF_LAYERS.map((layer, idx) => (
                <button
                  key={layer.id}
                  type="button"
                  aria-pressed={layerIdx === idx}
                  className={s.leafBand}
                  style={{ "--band-color": layer.color } as React.CSSProperties}
                  onClick={() => setLayerIdx(idx)}
                >
                  <span className={s.leafSwatch} />
                  <span>{layer.name}</span>
                </button>
              ))}
            </div>
            <div className={s.leafInspector} role="status">
              <span className={s.labLabel}>Selected Leaf Layer</span>
              <h5>{curLayer.name}</h5>
              <p>{curLayer.adapt}</p>
              <p className={s.leafHint}>
                <Sparkles size={14} aria-hidden="true" /> Tip: Always state BOTH what the layer has (feature) AND how it helps photosynthesis (benefit) for full Paper 4 marks!
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className={s.labBody}>
          <div className={s.chipRow}>
            <button type="button" aria-pressed={highCo2} className={s.chip} onClick={() => setHighCo2((v) => !v)}>
              CO₂: {highCo2 ? "High (0.4%)" : "Low (0.04%)"}
            </button>
            <button type="button" aria-pressed={warmTemp} className={s.chip} onClick={() => setWarmTemp((v) => !v)}>
              Temperature: {warmTemp ? "25 °C (Warm)" : "15 °C (Cool)"}
            </button>
          </div>
          <div className={s.labGrid2}>
            <svg viewBox="0 0 365 162" className={s.labSvg} role="img" aria-label="Photosynthesis limiting factor rate graph">
              <line x1="44" y1="136" x2="342" y2="136" stroke="currentColor" strokeWidth="1.6" />
              <line x1="44" y1="18" x2="44" y2="136" stroke="currentColor" strokeWidth="1.6" />
              <text x="193" y="156" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="650">Light Intensity ({light}%)</text>
              <text x="16" y="78" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="650" transform="rotate(-90 16 78)">O₂ Rate</text>
              {/* Low CO2 baseline */}
              <path d={`M44 136 L${44 + ((50 * (warmTemp ? 1 : 0.65)) / 1.15 / 100) * 288} ${136 - ((50 * (warmTemp ? 1 : 0.65)) / 100) * 106} H332`} fill="none" stroke="#D97724" strokeWidth={highCo2 ? "1.6" : "3"} strokeDasharray={highCo2 ? "4 3" : undefined} />
              {/* High CO2 curve */}
              <path d={`M44 136 L${44 + ((84 * (warmTemp ? 1 : 0.65)) / 1.15 / 100) * 288} ${136 - ((84 * (warmTemp ? 1 : 0.65)) / 100) * 106} H332`} fill="none" stroke="#1E7A4C" strokeWidth={highCo2 ? "3" : "1.6"} opacity={highCo2 ? 1 : 0.45} />
              <circle cx={gx} cy={gy} r="6.5" fill="#00747D" stroke="#fff" strokeWidth="2" />
            </svg>
            <div className={s.hcBox}>
              <span className={s.labLabel}>Hydrogencarbonate Indicator Tube</span>
              <div className={s.hcTubeRow}>
                <div className={s.tubeGlass}>
                  <div className={s.tubeFill} style={{ background: indicator.color }} />
                </div>
                <div>
                  <strong>{indicator.label}</strong>
                  <p>{indicator.desc}</p>
                </div>
              </div>
              <label className={s.sliderRow}>
                <span>Light Intensity: <strong>{light}%</strong></span>
                <input type="range" min={0} max={100} value={light} onChange={(e) => setLight(Number(e.target.value))} />
              </label>
            </div>
          </div>
          <p className={s.labReadout} role="status">
            <strong>Diagnosis:</strong> {limiting}
          </p>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   CHAPTER 7 LAB: Interactive Human Alimentary Canal & Bile-Block Simulator
   ============================================================================ */
const GUT_STAGES = [
  {
    name: "1. Mouth",
    ph: "pH ~7 (Neutral)",
    physical: "Teeth cut (incisors), tear (canines), and crush/grind (premolars & molars) food to increase surface area.",
    chemical: "Salivary amylase (from salivary glands) breaks starch → maltose.",
    absorption: "None yet — food is swallowed as a bolus down the oesophagus by peristalsis.",
  },
  {
    name: "2. Stomach",
    ph: "pH ~2 (Acidic HCl)",
    physical: "Muscular walls churn and mix food with gastric juice into liquid chyme.",
    chemical: "HCl kills harmful bacteria & provides pH 2 for pepsin (protease): protein → polypeptides / amino acids.",
    absorption: "Minimal — chyme passes through a sphincter into the duodenum.",
  },
  {
    name: "3. Duodenum",
    ph: "pH ~8 (Alkaline via bile)",
    physical: "Bile salts (made in liver, stored in gall bladder — NOT an enzyme!) emulsify large fat droplets into tiny droplets.",
    chemical: "Pancreatic amylase (starch → maltose), trypsin (protein → amino acids), and lipase (fats → fatty acids + glycerol).",
    absorption: "Alkaline bile neutralises stomach acid so pancreatic enzymes work at peak speed!",
  },
  {
    name: "4. Ileum (Villi)",
    ph: "pH ~8 (Alkaline)",
    physical: "Villi + microvilli fold the lining into a massive internal surface area.",
    chemical: "Maltase on epithelial cell membranes finishes breaking maltose → glucose!",
    absorption: "Glucose & amino acids → blood capillaries (hepatic portal vein → liver); Fatty acids & glycerol → central lacteal; MOST water absorbed here!",
  },
  {
    name: "5. Colon & Rectum",
    ph: "Neutral",
    physical: "Dietary fibre (cellulose) adds bulk to stimulate peristalsis.",
    chemical: "No digestive enzymes act here — nutrients were already digested and absorbed in the small intestine.",
    absorption: "Remaining water is absorbed in the colon; faeces stored in rectum and egested via anus.",
  },
] as const;

export function BioHumanNutritionLab() {
  const [idx, setIdx] = useState(2);
  const [bileBlocked, setBileBlocked] = useState(false);
  const cur = GUT_STAGES[idx];

  return (
    <div className={s.labCard}>
      <div className={s.labHead}>
        <div>
          <h4 className={s.labTitle}>Interactive Digestion &amp; Absorption Tracker</h4>
          <p className={s.labSub}>Follow a meal through every organ — and test what happens if a gallstone blocks the bile duct!</p>
        </div>
        <button
          type="button"
          aria-pressed={bileBlocked}
          className={s.heatToggle}
          onClick={() => {
            setBileBlocked((v) => !v);
            setIdx(2);
          }}
        >
          <AlertTriangle size={14} aria-hidden="true" />
          Bile duct: <strong>{bileBlocked ? "BLOCKED" : "Open"}</strong>
        </button>
      </div>

      <div className={s.labBody}>
        <div className={s.chipRow} role="tablist" aria-label="Organs of the alimentary canal">
          {GUT_STAGES.map((st, i) => (
            <button
              key={st.name}
              type="button"
              role="tab"
              aria-selected={idx === i}
              className={s.chip}
              onClick={() => setIdx(i)}
            >
              {st.name}
            </button>
          ))}
        </div>

        <div className={s.gutPanel} role="status">
          <div className={s.gutHeader}>
            <h5>{cur.name}</h5>
            <span className={s.phBadge} data-alert={bileBlocked && idx === 2 ? "true" : undefined}>
              {bileBlocked && idx === 2 ? "pH ~3–4 (Acidic — NOT neutralised!)" : cur.ph}
            </span>
          </div>

          <dl className={s.gutGrid}>
            <div>
              <dt>Physical digestion</dt>
              <dd>
                {bileBlocked && idx === 2
                  ? "NO bile reaches the duodenum → fats remain as huge globules with TINY surface area!"
                  : cur.physical}
              </dd>
            </div>
            <div>
              <dt>Chemical digestion &amp; enzymes</dt>
              <dd>
                {bileBlocked && idx === 2
                  ? "Fat digestion by lipase drops sharply: (1) tiny surface area without emulsification, AND (2) acidic pH moves lipase away from its alkaline optimum!"
                  : cur.chemical}
              </dd>
            </div>
            <div>
              <dt>Absorption &amp; next step</dt>
              <dd>{cur.absorption}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

export function BiologyChapterLab({ id }: { id: string }) {
  if (id === "bio-ch4-molecules") return <BioMoleculesLab />;
  if (id === "bio-ch5-enzymes") return <BioEnzymesLab />;
  if (id === "bio-ch6-plant") return <BioPlantNutritionLab />;
  if (id === "bio-ch7-human") return <BioHumanNutritionLab />;
  return null;
}
