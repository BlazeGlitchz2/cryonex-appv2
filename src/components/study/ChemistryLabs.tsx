"use client";

import { useState } from "react";
import { FlaskConical } from "lucide-react";
import s from "./BiologyChapter.module.css";

/* Ch. 3 Lab: Substance Structure-Property Diagnostic Bench */
const SUBSTANCES = [
  { name: "Sodium chloride (NaCl)", type: "Giant ionic lattice", mp: "801 °C (High)", solidCond: "No (ions fixed)", liquidCond: "Yes (mobile ions)", why: "Strong electrostatic attraction between Na⁺ and Cl⁻ ions." },
  { name: "Methane (CH₄)", type: "Simple molecular covalent", mp: "−182 °C (Very low)", solidCond: "No", liquidCond: "No (neutral molecules)", why: "Weak intermolecular forces between CH₄ molecules need little energy to overcome." },
  { name: "Diamond (C)", type: "Giant covalent", mp: "> 3550 °C (Very high)", solidCond: "No (all 4 e⁻ bonded)", liquidCond: "No", why: "Each C forms 4 strong covalent bonds in a rigid tetrahedral network." },
  { name: "Graphite (C)", type: "Giant covalent (layered)", mp: "> 3600 °C (Very high)", solidCond: "YES (delocalised e⁻)", liquidCond: "YES", why: "Each C forms 3 bonds in hexagonal layers; weak forces between layers slide; 4th e⁻ conducts." },
  { name: "Silicon(IV) oxide (SiO₂)", type: "Giant covalent (Ext.)", mp: "1710 °C (Very high)", solidCond: "No (no free e⁻)", liquidCond: "No", why: "Each Si bonded to 4 O and each O to 2 Si — tetrahedral lattice like diamond." },
  { name: "Copper (Cu)", type: "Giant metallic lattice (Ext.)", mp: "1085 °C (High)", solidCond: "YES (delocalised e⁻)", liquidCond: "YES", why: "Regular layers of Cu²⁺ ions in a sea of delocalised electrons → malleable & conductive." },
] as const;

function Ch3BondLab() {
  const [idx, setIdx] = useState(0);
  const sub = SUBSTANCES[idx];
  return (
    <div className={s.labCard}>
      <div className={s.labHead}>
        <div>
          <h4 className={s.labTitle}>Interactive Bonding &amp; Property Lab</h4>
          <p className={s.labSub}>Select any Cambridge 0620 substance to inspect its structure, melting point, and electrical conductivity.</p>
        </div>
      </div>
      <div className={s.labBody}>
        <div className={s.diagTabs} role="group" aria-label="Select substance">
          {SUBSTANCES.map((item, i) => (
            <button key={item.name} type="button" aria-pressed={i === idx} className={s.diagTabBtn} onClick={() => setIdx(i)}>
              {item.name}
            </button>
          ))}
        </div>
        <div className={s.diagCallout} style={{ marginTop: "0.75rem" }}>
          <p><strong>Structure:</strong> {sub.type} &nbsp;·&nbsp; <strong>Melting point:</strong> {sub.mp}</p>
          <p><strong>Conducts solid?</strong> {sub.solidCond} &nbsp;·&nbsp; <strong>Conducts molten/aq?</strong> {sub.liquidCond}</p>
          <p><strong>Exam reasoning:</strong> {sub.why}</p>
        </div>
      </div>
    </div>
  );
}

/* Ch. 4 Lab: Interactive Ionic Formula & Mr Builder */
const CATIONS = [
  { label: "Na⁺", sym: "Na", ch: 1, ar: 23, poly: false },
  { label: "Mg²⁺", sym: "Mg", ch: 2, ar: 24, poly: false },
  { label: "Ca²⁺", sym: "Ca", ch: 2, ar: 40, poly: false },
  { label: "Al³⁺", sym: "Al", ch: 3, ar: 27, poly: false },
  { label: "Fe²⁺", sym: "Fe", ch: 2, ar: 56, poly: false },
  { label: "Fe³⁺", sym: "Fe", ch: 3, ar: 56, poly: false },
  { label: "NH₄⁺", sym: "NH₄", ch: 1, ar: 18, poly: true },
] as const;

const ANIONS = [
  { label: "Cl⁻", sym: "Cl", ch: 1, ar: 35.5, poly: false },
  { label: "O²⁻", sym: "O", ch: 2, ar: 16, poly: false },
  { label: "OH⁻", sym: "OH", ch: 1, ar: 17, poly: true },
  { label: "NO₃⁻", sym: "NO₃", ch: 1, ar: 62, poly: true },
  { label: "CO₃²⁻", sym: "CO₃", ch: 2, ar: 60, poly: true },
  { label: "SO₄²⁻", sym: "SO₄", ch: 2, ar: 96, poly: true },
] as const;

const SUB = ["", "", "₂", "₃", "₄"];
function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function Ch4FormulaLab() {
  const [ci, setCi] = useState(3); // Al3+
  const [ai, setAi] = useState(5); // SO4 2-
  const cat = CATIONS[ci];
  const an = ANIONS[ai];
  const g = gcd(cat.ch, an.ch);
  const cCount = an.ch / g;
  const aCount = cat.ch / g;
  const catPart = cCount > 1 && cat.poly ? `(${cat.sym})${SUB[cCount]}` : `${cat.sym}${SUB[cCount]}`;
  const anPart = aCount > 1 && an.poly ? `(${an.sym})${SUB[aCount]}` : `${an.sym}${SUB[aCount]}`;
  const formula = `${catPart}${anPart}`;
  const mr = cCount * cat.ar + aCount * an.ar;

  return (
    <div className={s.labCard}>
      <div className={s.labHead}>
        <div>
          <h4 className={s.labTitle}>Interactive Ionic Formula &amp; Mᵣ Builder</h4>
          <p className={s.labSub}>Pick any cation and anion to watch swap-and-drop, brackets, and Mᵣ compute live.</p>
        </div>
      </div>
      <div className={s.labBody}>
        <p style={{ margin: "0 0 0.4rem", fontSize: "0.8rem", fontWeight: 700 }}>1. Positive Cation:</p>
        <div className={s.diagTabs} role="group" aria-label="Select cation">
          {CATIONS.map((c, i) => (
            <button key={c.label} type="button" aria-pressed={i === ci} className={s.diagTabBtn} onClick={() => setCi(i)}>
              {c.label}
            </button>
          ))}
        </div>
        <p style={{ margin: "0.7rem 0 0.4rem", fontSize: "0.8rem", fontWeight: 700 }}>2. Negative Anion:</p>
        <div className={s.diagTabs} role="group" aria-label="Select anion">
          {ANIONS.map((a, i) => (
            <button key={a.label} type="button" aria-pressed={i === ai} className={s.diagTabBtn} onClick={() => setAi(i)}>
              {a.label}
            </button>
          ))}
        </div>
        <div className={s.diagCallout} style={{ marginTop: "0.8rem" }}>
          <p>
            <strong>Balanced Formula:</strong>{" "}
            <span style={{ fontSize: "1.08rem", fontWeight: 800, color: "var(--bio-teal)" }}>{formula}</span>
            &nbsp;·&nbsp; <strong>Mᵣ = {Number.isInteger(mr) ? mr : mr.toFixed(1)}</strong>
          </p>
          <p>
            <strong>Charge check:</strong> {cCount} × (+{cat.ch}) + {aCount} × (−{an.ch}) = 0
          </p>
        </div>
      </div>
    </div>
  );
}

/* Ch. 5 Lab: Interactive Mole, Gas Volume & Concentration Calculator */
function Ch5MoleLab() {
  const [massCaCO3, setMassCaCO3] = useState(10);
  const [volCm3, setVolCm3] = useState(25);
  const [concNaOH, setConcNaOH] = useState(0.2);

  const molesCO2 = massCaCO3 / 100;
  const volCO2Dm3 = molesCO2 * 24;
  const volCO2Cm3 = volCO2Dm3 * 1000;
  const molesNaOH = concNaOH * (volCm3 / 1000);
  const molesH2SO4 = molesNaOH / 2;

  return (
    <div className={s.labCard}>
      <div className={s.labHead}>
        <div>
          <h4 className={s.labTitle}>Interactive Mole, Gas Volume &amp; Titration Simulator</h4>
          <p className={s.labSub}>Slide mass or volume to see every Paper 4 stoichiometry step update live.</p>
        </div>
      </div>
      <div className={s.labBody}>
        <div style={{ display: "grid", gap: "0.85rem", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
          <div className={s.diagCallout}>
            <p><strong>1. Gas at r.t.p.: CaCO₃ → CaO + CO₂ (Mᵣ = 100)</strong></p>
            <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700 }}>
              Mass of CaCO₃: {massCaCO3} g
              <input
                type="range"
                min={2}
                max={50}
                step={2}
                value={massCaCO3}
                onChange={(e) => setMassCaCO3(Number(e.target.value))}
                style={{ width: "100%", marginTop: "0.35rem" }}
              />
            </label>
            <p>n(CaCO₃) = {massCaCO3} ÷ 100 = <strong>{molesCO2.toFixed(2)} mol</strong></p>
            <p>V(CO₂ at r.t.p.) = {molesCO2.toFixed(2)} × 24 = <strong>{volCO2Dm3.toFixed(2)} dm³</strong> ({Math.round(volCO2Cm3)} cm³)</p>
          </div>

          <div className={s.diagCallout}>
            <p><strong>2. Titration: 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O</strong></p>
            <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700 }}>
              Volume of NaOH: {volCm3} cm³ ({(volCm3 / 1000).toFixed(3)} dm³)
              <input
                type="range"
                min={10}
                max={50}
                step={5}
                value={volCm3}
                onChange={(e) => setVolCm3(Number(e.target.value))}
                style={{ width: "100%", marginTop: "0.35rem" }}
              />
            </label>
            <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700 }}>
              Conc. of NaOH: {concNaOH.toFixed(2)} mol/dm³
              <input
                type="range"
                min={0.1}
                max={1.0}
                step={0.1}
                value={concNaOH}
                onChange={(e) => setConcNaOH(Number(e.target.value))}
                style={{ width: "100%", marginTop: "0.35rem" }}
              />
            </label>
            <p>n(NaOH) = <strong>{molesNaOH.toFixed(4)} mol</strong> → n(H₂SO₄) (÷2) = <strong>{molesH2SO4.toFixed(4)} mol</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChemistryChapterLab({ id }: { id: string }) {
  return (
    <div aria-label="Interactive Chemistry Lab">
      <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginBottom: "0.4rem", color: "var(--bio-teal)", fontWeight: 800, fontSize: "0.82rem" }}>
        <FlaskConical size={15} aria-hidden="true" />
        <span>HANDS-ON CHEMISTRY LAB</span>
      </div>
      {id === "chem-ch3-bonding" && <Ch3BondLab />}
      {id === "chem-ch4-formulae" && <Ch4FormulaLab />}
      {id === "chem-ch5-calc" && <Ch5MoleLab />}
    </div>
  );
}
