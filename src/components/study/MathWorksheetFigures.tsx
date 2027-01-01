"use client";

import s from "@/app/biology/worksheets/biology-worksheets.module.css";

/**
 * Crisp Cambridge-0580-style "NOT TO SCALE" SVG figures for Math past-paper
 * worksheet MCQs and Structured questions.
 */
export function MathWorksheetFigure({
  chapterNumber,
  kind,
  number,
}: {
  chapterNumber: number;
  kind: "mcq" | "structured";
  number: number;
}) {
  const key = `ch${chapterNumber}-${kind}-${number}`;

  const wrap = (label: string, notToScale: boolean, svg: React.ReactNode) => (
    <figure
      style={{
        margin: "0.65rem 0 0.85rem",
        padding: "0.75rem 0.9rem",
        borderRadius: "12px",
        border: "1px solid color-mix(in srgb, var(--bio-teal) 28%, var(--bio-rule))",
        background: "var(--color-surface-subtle)",
      }}
      aria-label={label}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.35rem", fontSize: "0.74rem", fontWeight: 750, color: "var(--bio-teal)" }}>
        <span>{label}</span>
        {notToScale && <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--color-ink-muted)" }}>NOT TO SCALE</span>}
      </div>
      {svg}
    </figure>
  );

  switch (key) {
    case "ch3-mcq-1":
      return wrap(
        "Diagram · Parallel lines cut by transversal",
        true,
        <svg viewBox="0 0 420 120" style={{ width: "100%", maxWidth: 420, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label="Parallel lines cut by transversal with 116 degrees and unknown angle on same side">
          <line x1="30" y1="34" x2="390" y2="34" stroke="#0f172a" strokeWidth="2.6" />
          <line x1="30" y1="90" x2="390" y2="90" stroke="#0f172a" strokeWidth="2.6" />
          <path d="M 332 29 L 342 34 L 332 39 M 332 85 L 342 90 L 332 95" fill="none" stroke="var(--bio-teal)" strokeWidth="2.2" />
          <line x1="150" y1="10" x2="255" y2="112" stroke="#334155" strokeWidth="2.4" />
          <circle cx="206" cy="48" r="16" fill="#fff7ed" stroke="#d97724" strokeWidth="1.8" />
          <text x="206" y="52" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#d97724">116°</text>
          <circle cx="244" cy="76" r="15" fill="#e6f5f6" stroke="var(--bio-teal)" strokeWidth="1.8" />
          <text x="244" y="80" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="var(--bio-teal)">?</text>
        </svg>,
      );

    case "ch3-mcq-4":
      return wrap(
        "Diagram · Isosceles triangle PQR extended to S",
        true,
        <svg viewBox="0 0 420 128" style={{ width: "100%", maxWidth: 420, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label="Isosceles triangle PQR with PQ equals PR, angle P equals 48 degrees, and QR extended to S">
          <polygon points="180,18 106,104 254,104" fill="#00747d" fillOpacity="0.1" stroke="#0f172a" strokeWidth="2.6" />
          <line x1="254" y1="104" x2="352" y2="104" stroke="#0f172a" strokeWidth="2.6" />
          <line x1="134" y1="58" x2="148" y2="66" stroke="var(--bio-crimson)" strokeWidth="2.6" />
          <line x1="226" y1="58" x2="212" y2="66" stroke="var(--bio-crimson)" strokeWidth="2.6" />
          <text x="180" y="13" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#0f172a">P</text>
          <text x="180" y="42" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-teal)">48°</text>
          <text x="92" y="114" fontSize="11.5" fontWeight="900" fill="#0f172a">Q</text>
          <text x="252" y="118" fontSize="11.5" fontWeight="900" fill="#0f172a">R</text>
          <text x="356" y="108" fontSize="11.5" fontWeight="900" fill="#0f172a">S</text>
          <path d="M 243 90 A 18 18 0 0 1 274 104" fill="none" stroke="var(--bio-crimson)" strokeWidth="2.2" />
          <text x="286" y="94" fontSize="11.5" fontWeight="900" fill="var(--bio-crimson)">∠PRS = ?</text>
        </svg>,
      );

    case "ch3-mcq-7":
      return wrap(
        "Diagram · Circular pond with diameter 12 m",
        true,
        <svg viewBox="0 0 380 116" style={{ width: "100%", maxWidth: 380, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label="Circle with diameter 12 metres passing through centre O">
          <circle cx="190" cy="58" r="46" fill="#00747d" fillOpacity="0.1" stroke="#0f172a" strokeWidth="2.4" />
          <line x1="144" y1="58" x2="236" y2="58" stroke="var(--bio-crimson)" strokeWidth="2.6" />
          <circle cx="190" cy="58" r="3.5" fill="#0f172a" />
          <text x="190" y="51" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="var(--bio-crimson)">d = 12 m</text>
        </svg>,
      );

    case "ch3-mcq-8":
      return wrap(
        "Diagram · Semicircle of radius 5 cm",
        true,
        <svg viewBox="0 0 380 112" style={{ width: "100%", maxWidth: 380, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label="Semicircle with radius 5 cm showing curved arc and flat diameter">
          <path d="M 122 86 A 68 68 0 0 1 258 86" fill="#00747d" fillOpacity="0.12" stroke="var(--bio-teal)" strokeWidth="3" />
          <line x1="122" y1="86" x2="258" y2="86" stroke="var(--bio-crimson)" strokeWidth="3" />
          <circle cx="190" cy="86" r="3.5" fill="#0f172a" />
          <text x="156" y="79" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">r = 5 cm</text>
          <text x="224" y="79" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">r = 5 cm</text>
        </svg>,
      );

    case "ch3-mcq-9":
      return wrap(
        "Diagram · Regular hexagon & square sharing an edge",
        true,
        <svg viewBox="0 0 420 124" style={{ width: "100%", maxWidth: 420, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label="Regular hexagon sharing one edge with a square showing angle x in the gap at the shared vertex">
          <polygon points="154,28 206,28 232,73 206,118 154,118 128,73" fill="#00747d" fillOpacity="0.12" stroke="var(--bio-teal)" strokeWidth="2.4" />
          <polygon points="206,28 258,28 258,80 206,80" fill="#d97724" fillOpacity="0.14" stroke="#d97724" strokeWidth="2.4" transform="rotate(30 206 28)" />
          <circle cx="206" cy="28" r="4" fill="var(--bio-crimson)" />
          <text x="180" y="76" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-teal)">Hex (120°)</text>
          <text x="258" y="66" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#d97724">Square (90°)</text>
          <text x="206" y="18" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="var(--bio-crimson)">Gap angle x = ?</text>
        </svg>,
      );

    case "ch3-structured-1":
      return wrap(
        "Figure S1 · Parallel lines AB ∥ CD, co-interior angles & isosceles △PQR",
        true,
        <svg viewBox="0 0 480 142" style={{ width: "100%", maxWidth: 480, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label="Parallel lines AB and CD with co-interior angles 2x+15 and 3x-35 and attached isosceles triangle PQR">
          <line x1="28" y1="36" x2="452" y2="36" stroke="#0f172a" strokeWidth="2.6" />
          <line x1="28" y1="114" x2="452" y2="114" stroke="#0f172a" strokeWidth="2.6" />
          <path d="M 60 31 L 70 36 L 60 41 M 60 109 L 70 114 L 60 119" fill="none" stroke="var(--bio-teal)" strokeWidth="2.2" />
          <text x="18" y="40" fontSize="11" fontWeight="900" fill="#0f172a">A</text>
          <text x="458" y="40" fontSize="11" fontWeight="900" fill="#0f172a">B</text>
          <text x="18" y="118" fontSize="11" fontWeight="900" fill="#0f172a">C</text>
          <text x="458" y="118" fontSize="11" fontWeight="900" fill="#0f172a">D</text>
          {/* Transversal PQ */}
          <line x1="158" y1="12" x2="226" y2="136" stroke="#334155" strokeWidth="2.6" />
          <text x="160" y="29" fontSize="11" fontWeight="900" fill="#0f172a">P</text>
          <text x="200" y="130" fontSize="11" fontWeight="900" fill="#0f172a">Q</text>
          {/* PR making isosceles PQR */}
          <line x1="171" y1="36" x2="310" y2="114" stroke="var(--bio-teal)" strokeWidth="2.4" />
          <text x="314" y="130" fontSize="11" fontWeight="900" fill="var(--bio-teal)">R</text>
          <text x="218" y="54" fontSize="10.5" fontWeight="900" fill="var(--bio-crimson)">(2x + 15)°</text>
          <text x="234" y="106" fontSize="10.5" fontWeight="900" fill="#d97724">(3x − 35)°</text>
          <text x="352" y="76" fontSize="10" fontWeight="800" fill="var(--bio-teal)">PQ = PR (isosceles)</text>
        </svg>,
      );

    case "ch3-structured-2":
      return wrap(
        "Figure S2 · Irregular pentagon (Part c)",
        true,
        <svg viewBox="0 0 420 132" style={{ width: "100%", maxWidth: 420, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label="Irregular pentagon with interior angles 95, 110, 125, x, and 2x degrees">
          <polygon points="150,20 278,24 316,78 242,118 118,104" fill="#00747d" fillOpacity="0.1" stroke="#0f172a" strokeWidth="2.4" />
          <text x="164" y="42" fontSize="11" fontWeight="900" fill="#0f172a">95°</text>
          <text x="246" y="44" fontSize="11" fontWeight="900" fill="#0f172a">110°</text>
          <text x="274" y="84" fontSize="11" fontWeight="900" fill="#0f172a">125°</text>
          <text x="228" y="106" fontSize="11.5" fontWeight="900" fill="var(--bio-crimson)">2x°</text>
          <text x="136" y="96" fontSize="11.5" fontWeight="900" fill="var(--bio-teal)">x°</text>
        </svg>,
      );

    case "ch3-structured-3":
      return wrap(
        "Figure S3 · Circular pitch (diameter 14 m) & 90° sector",
        true,
        <svg viewBox="0 0 420 124" style={{ width: "100%", maxWidth: 420, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label="Circle of diameter 14 metres with a shaded 90 degree sector">
          <circle cx="210" cy="62" r="50" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.4" />
          <path d="M 210 62 L 260 62 A 50 50 0 0 0 210 12 Z" fill="#00747d" fillOpacity="0.28" stroke="var(--bio-teal)" strokeWidth="2.4" />
          <rect x="210" y="50" width="12" height="12" fill="none" stroke="#0f172a" strokeWidth="1.8" />
          <line x1="160" y1="62" x2="260" y2="62" stroke="var(--bio-crimson)" strokeWidth="2" strokeDasharray="4 3" />
          <text x="184" y="78" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-crimson)">d = 14 m</text>
          <text x="292" y="42" fontSize="11" fontWeight="900" fill="var(--bio-teal)">90° Sector</text>
        </svg>,
      );

    case "ch3-structured-4":
      return wrap(
        "Figure S4 · Kite ABCD (AB = AD, CB = CD)",
        true,
        <svg viewBox="0 0 420 132" style={{ width: "100%", maxWidth: 420, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label="Kite ABCD with top angle 74 degrees, bottom angle 42 degrees, and line of symmetry AC">
          <polygon points="210,16 276,58 210,118 144,58" fill="#00747d" fillOpacity="0.1" stroke="#0f172a" strokeWidth="2.4" />
          <line x1="210" y1="16" x2="210" y2="118" stroke="var(--bio-crimson)" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="210" y="12" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0f172a">A</text>
          <text x="284" y="62" fontSize="11" fontWeight="900" fill="#0f172a">B</text>
          <text x="210" y="130" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0f172a">C</text>
          <text x="130" y="62" fontSize="11" fontWeight="900" fill="#0f172a">D</text>
          <text x="210" y="38" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-teal)">74°</text>
          <text x="210" y="102" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-teal)">42°</text>
          <text x="252" y="62" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">x</text>
          <text x="168" y="62" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--bio-crimson)">x</text>
        </svg>,
      );

    case "ch5-mcq-4":
      return wrap(
        "Bar Model · 20% Off Reverse Percentage",
        false,
        <svg viewBox="0 0 420 74" style={{ width: "100%", maxWidth: 420, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label="Bar model showing 80 percent equals 480 dollars plus 20 percent discount equals 100 percent original">
          <rect x="12" y="10" width="396" height="22" rx="5" fill="#00747d" fillOpacity="0.14" stroke="var(--bio-teal)" strokeWidth="1.6" />
          <text x="210" y="25" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-teal)">100% Original Price = ?</text>
          <rect x="12" y="40" width="316" height="22" rx="5" fill="#1e7a4c" fillOpacity="0.2" stroke="#1e7a4c" strokeWidth="1.6" />
          <text x="170" y="55" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#1e7a4c">80% = $480</text>
          <rect x="328" y="40" width="80" height="22" rx="5" fill="#b32245" fillOpacity="0.18" stroke="#b32245" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="368" y="55" textAnchor="middle" fontSize="10" fontWeight="900" fill="#b32245">−20%</text>
        </svg>,
      );

    case "ch5-structured-2":
      return wrap(
        "Bar Model · Reverse Percentage Profit (115% = 276 SAR)",
        false,
        <svg viewBox="0 0 440 74" style={{ width: "100%", maxWidth: 440, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label="Bar model showing 100 percent cost price plus 15 percent profit equals 276 riyals">
          <rect x="12" y="10" width="356" height="22" rx="5" fill="#00747d" fillOpacity="0.16" stroke="var(--bio-teal)" strokeWidth="1.6" />
          <text x="190" y="25" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="var(--bio-teal)">100% Cost Price = ?</text>
          <rect x="368" y="10" width="60" height="22" rx="5" fill="#d97724" fillOpacity="0.22" stroke="#d97724" strokeWidth="1.6" />
          <text x="398" y="25" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#d97724">+15%</text>
          <rect x="12" y="40" width="416" height="22" rx="5" fill="#1e7a4c" fillOpacity="0.18" stroke="#1e7a4c" strokeWidth="1.6" />
          <text x="220" y="55" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#1e7a4c">Total Selling Price = 115% = 276 riyals</text>
        </svg>,
      );

    default:
      void s;
      return null;
  }
}
