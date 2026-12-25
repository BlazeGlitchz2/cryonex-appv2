"use client";

import React from "react";

export type CoursebookDiagramId =
  | "door-push-compare"
  | "zero-moment-hinge"
  | "beam-moment"
  | "angled-spanner"
  | "uniform-ruler-midpoint"
  | "worked-4-beam"
  | "equilibrium-forces"
  | "tilting-glass"
  | "stability-f1-vs-bus"
  | "plumb-line-lamina"
  | "elastic-vs-plastic-examples"
  | "extension-subtract-l0"
  | "hooke-apparatus"
  | "load-extension-graph"
  | "stiff-vs-soft-springs"
  | "elastic-vs-plastic-unload"
  | "worked-5-spring"
  | "energy-bank-accounts"
  | "energy-stores-map"
  | "bouncing-ball-stores"
  | "torch-energy-flow"
  | "rocket-sankey"
  | "lamps-sankey"
  | "worked-6-powerstation"
  | "gpe-and-ke"
  | "heavy-light-drop-drag"
  | "worked-6-drop"
  | "sun-origin-map"
  | "world-energy-pie"
  | "thermal-power-station"
  | "fusion-vs-fission"
  | "horizontal-push-friction"
  | "crane-and-slide"
  | "ramp-work"
  | "zero-work-cases"
  | "power-compare-visual"
  | "steady-speed-power"
  | "worked-8-braking"
  | "worked-8-lift";

const FONT = "system-ui, -apple-system, 'Segoe UI', sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

/**
 * Shared SVG arrow markers so every textbook diagram has crisp Cambridge-style arrowheads.
 */
function Defs({ uid }: { uid: string }) {
  return (
    <defs>
      <marker id={`${uid}-g`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M1 1.5 L9 5 L1 8.5 z" fill="var(--cb-d-green)" />
      </marker>
      <marker id={`${uid}-r`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M1 1.5 L9 5 L1 8.5 z" fill="var(--cb-d-red)" />
      </marker>
      <marker id={`${uid}-t`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M1 1.5 L9 5 L1 8.5 z" fill="var(--cb-d-teal)" />
      </marker>
      <marker id={`${uid}-b`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M1 1.5 L9 5 L1 8.5 z" fill="var(--cb-d-blue)" />
      </marker>
      <marker id={`${uid}-k`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M1 1.5 L9 5 L1 8.5 z" fill="var(--cb-d-muted)" />
      </marker>
      <marker id={`${uid}-a`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M1 1.5 L9 5 L1 8.5 z" fill="var(--cb-d-amber)" />
      </marker>
    </defs>
  );
}

export function CoursebookDiagram({
  id,
  label,
}: {
  id: CoursebookDiagramId;
  label: string;
}) {
  const uid = `cbd-${id}`;
  switch (id) {
    /* ========================= CHAPTER 4 ========================= */
    case "door-push-compare":
      return (
        <svg viewBox="0 0 600 215" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          <text x="300" y="22" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--cb-d-teal)">
            Top-down view of a door: SAME 10 N push in two places
          </text>

          {/* Left: Near hinge (hard to open) */}
          <rect x="12" y="34" width="278" height="170" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-red)" strokeWidth="1.4" />
          <text x="151" y="54" textAnchor="middle" fontSize="12" fontWeight="750" fill="var(--cb-d-red)">Push near hinge → barely moves!</text>
          {/* Wall & door */}
          <rect x="34" y="100" width="16" height="44" fill="var(--cb-d-steel)" />
          <rect x="50" y="114" width="212" height="12" rx="2" fill="var(--cb-d-wood)" stroke="var(--cb-d-ink)" strokeWidth="1.4" />
          <circle cx="50" cy="120" r="7" fill="var(--cb-d-red)" stroke="var(--cb-d-ink)" strokeWidth="1.4" />
          <text x="44" y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--cb-d-red)">hinge</text>
          {/* Handle at far end */}
          <rect x="242" y="108" width="12" height="6" rx="2" fill="var(--cb-d-ink)" />
          {/* Push arrow close to hinge */}
          <line x1="94" y1="68" x2="94" y2="108" stroke="var(--cb-d-green)" strokeWidth="4" markerEnd={`url(#${uid}-g)`} />
          <text x="108" y="84" fontSize="12.5" fontWeight="800" fill="var(--cb-d-green)">10 N</text>
          {/* Short distance 0.2 m */}
          <line x1="54" y1="138" x2="92" y2="138" stroke="var(--cb-d-muted)" strokeWidth="1.6" markerStart={`url(#${uid}-k)`} markerEnd={`url(#${uid}-k)`} />
          <text x="92" y="156" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--cb-d-ink)">0.2 m</text>
          <rect x="36" y="168" width="230" height="24" rx="5" fill="var(--cb-d-red-soft)" />
          <text x="151" y="184" textAnchor="middle" fontSize="12" fontWeight="750" fontFamily={MONO} fill="var(--cb-d-red)">M = 10 × 0.2 = 2.0 N m (tiny)</text>

          {/* Right: At far handle (swings easily) */}
          <rect x="310" y="34" width="278" height="170" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-teal)" strokeWidth="1.6" />
          <text x="449" y="54" textAnchor="middle" fontSize="12" fontWeight="750" fill="var(--cb-d-teal)">Push at handle → swings easily! (4× turn)</text>
          <rect x="332" y="100" width="16" height="44" fill="var(--cb-d-steel)" />
          <rect x="348" y="114" width="212" height="12" rx="2" fill="var(--cb-d-wood)" stroke="var(--cb-d-ink)" strokeWidth="1.4" />
          <circle cx="348" cy="120" r="7" fill="var(--cb-d-red)" stroke="var(--cb-d-ink)" strokeWidth="1.4" />
          <text x="348" y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--cb-d-red)">hinge</text>
          <rect x="540" y="108" width="12" height="6" rx="2" fill="var(--cb-d-ink)" />
          {/* Push arrow at far handle */}
          <line x1="546" y1="68" x2="546" y2="108" stroke="var(--cb-d-green)" strokeWidth="4" markerEnd={`url(#${uid}-g)`} />
          <text x="534" y="84" textAnchor="end" fontSize="12.5" fontWeight="800" fill="var(--cb-d-green)">10 N</text>
          {/* Curved swing arrow */}
          <path d="M558 128 A 28 28 0 0 1 540 156" fill="none" stroke="var(--cb-d-teal)" strokeWidth="2.2" markerEnd={`url(#${uid}-t)`} />
          {/* Long distance 0.8 m */}
          <line x1="354" y1="138" x2="542" y2="138" stroke="var(--cb-d-teal)" strokeWidth="1.8" markerStart={`url(#${uid}-t)`} markerEnd={`url(#${uid}-t)`} />
          <text x="448" y="155" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--cb-d-teal)">0.8 m (4× further)</text>
          <rect x="334" y="168" width="230" height="24" rx="5" fill="var(--cb-d-teal-soft)" />
          <text x="449" y="184" textAnchor="middle" fontSize="12" fontWeight="750" fontFamily={MONO} fill="var(--cb-d-teal)">M = 10 × 0.8 = 8.0 N m (4×!)</text>
        </svg>
      );

    case "zero-moment-hinge":
      return (
        <svg viewBox="0 0 580 185" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Left: 90° push = MAX moment */}
          <rect x="10" y="10" width="272" height="165" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-teal)" strokeWidth="1.4" />
          <text x="146" y="31" textAnchor="middle" fontSize="12" fontWeight="750" fill="var(--cb-d-teal)">Push at 90° → MAXIMUM moment</text>
          <rect x="44" y="96" width="184" height="12" rx="2" fill="var(--cb-d-wood)" stroke="var(--cb-d-ink)" strokeWidth="1.3" />
          <circle cx="44" cy="102" r="7" fill="var(--cb-d-red)" />
          <line x1="220" y1="46" x2="220" y2="90" stroke="var(--cb-d-green)" strokeWidth="4" markerEnd={`url(#${uid}-g)`} />
          <rect x="208" y="84" width="12" height="12" fill="none" stroke="var(--cb-d-teal)" strokeWidth="1.6" />
          <text x="230" y="72" fontSize="12" fontWeight="750" fill="var(--cb-d-green)">F</text>
          <line x1="48" y1="124" x2="218" y2="124" stroke="var(--cb-d-teal)" strokeWidth="1.6" markerStart={`url(#${uid}-t)`} markerEnd={`url(#${uid}-t)`} />
          <text x="134" y="142" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--cb-d-teal)">Full perpendicular distance d</text>
          <text x="146" y="162" textAnchor="middle" fontSize="11.5" fontWeight="750" fontFamily={MONO} fill="var(--cb-d-ink)">M = F × d (biggest turn)</text>

          {/* Right: Push straight through hinge = ZERO moment */}
          <rect x="298" y="10" width="272" height="165" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-red)" strokeWidth="1.6" />
          <text x="434" y="31" textAnchor="middle" fontSize="12" fontWeight="750" fill="var(--cb-d-red)">Push straight into hinge → 0 N m!</text>
          <rect x="334" y="96" width="160" height="12" rx="2" fill="var(--cb-d-wood)" stroke="var(--cb-d-ink)" strokeWidth="1.3" />
          <circle cx="334" cy="102" r="7" fill="var(--cb-d-red)" />
          <text x="334" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--cb-d-red)">pivot</text>
          {/* Line of action straight through pivot */}
          <line x1="316" y1="102" x2="554" y2="102" stroke="var(--cb-d-red)" strokeDasharray="4 3" strokeWidth="1.6" />
          <line x1="554" y1="102" x2="500" y2="102" stroke="var(--cb-d-red)" strokeWidth="4.2" markerEnd={`url(#${uid}-r)`} />
          <text x="534" y="88" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--cb-d-red)">Push F</text>
          <text x="434" y="142" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--cb-d-muted)">Line of action hits pivot → d = 0 m</text>
          <text x="434" y="162" textAnchor="middle" fontSize="12" fontWeight="800" fontFamily={MONO} fill="var(--cb-d-red)">M = F × 0 = 0 N m (no turn!)</text>
        </svg>
      );

    case "uniform-ruler-midpoint":
      return (
        <svg viewBox="0 0 580 190" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Distance callouts */}
          <line x1="94" y1="24" x2="94" y2="70" stroke="var(--cb-d-muted)" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="194" y1="24" x2="194" y2="70" stroke="var(--cb-d-red)" strokeDasharray="3 3" strokeWidth="1.3" />
          <line x1="294" y1="24" x2="294" y2="70" stroke="var(--cb-d-amber)" strokeDasharray="3 3" strokeWidth="1.3" />

          <line x1="99" y1="38" x2="189" y2="38" stroke="var(--cb-d-teal)" strokeWidth="1.8" markerStart={`url(#${uid}-t)`} markerEnd={`url(#${uid}-t)`} />
          <text x="144" y="28" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--cb-d-teal)">30 − 10 = 20 cm</text>

          <line x1="199" y1="38" x2="289" y2="38" stroke="var(--cb-d-amber)" strokeWidth="1.8" markerStart={`url(#${uid}-a)`} markerEnd={`url(#${uid}-a)`} />
          <text x="244" y="28" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--cb-d-amber)">50 − 30 = 20 cm</text>

          {/* 0 to 100 cm uniform metre rule */}
          <rect x="44" y="72" width="500" height="22" rx="2" fill="var(--cb-d-amber-soft)" stroke="var(--cb-d-amber)" strokeWidth="1.6" />
          {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((cm) => (
            <g key={cm}>
              <line x1={44 + cm * 5} y1="72" x2={44 + cm * 5} y2={cm % 20 === 0 || cm === 50 ? "82" : "78"} stroke="var(--cb-d-ink)" strokeWidth="1.2" />
              {(cm === 0 || cm === 10 || cm === 30 || cm === 50 || cm === 100) && (
                <text x={44 + cm * 5} y="91" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--cb-d-ink)">{cm}</text>
              )}
            </g>
          ))}
          <text x="536" y="64" textAnchor="end" fontSize="10.5" fontWeight="700" fill="var(--cb-d-muted)">uniform 100 cm rule</text>

          {/* Pivot at 30 cm */}
          <polygon points="194,94 182,118 206,118" fill="var(--cb-d-red)" />
          <text x="194" y="133" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--cb-d-red)">pivot at 30 cm</text>

          {/* Load at 10 cm */}
          <line x1="94" y1="94" x2="94" y2="144" stroke="var(--cb-d-teal)" strokeWidth="3.8" markerEnd={`url(#${uid}-t)`} />
          <text x="94" y="160" textAnchor="middle" fontSize="12" fontWeight="750" fill="var(--cb-d-teal)">Load (ACW)</text>

          {/* Hidden beam weight at exact 50 cm midpoint */}
          <circle cx="294" cy="83" r="4.5" fill="var(--cb-d-amber)" stroke="var(--cb-d-ink)" strokeWidth="1.2" />
          <line x1="294" y1="94" x2="294" y2="144" stroke="var(--cb-d-amber)" strokeWidth="3.8" markerEnd={`url(#${uid}-a)`} />
          <text x="304" y="140" fontSize="12" fontWeight="800" fill="var(--cb-d-amber)">Ruler&rsquo;s own weight W (CW)</text>
          <text x="304" y="155" fontSize="11" fill="var(--cb-d-muted)">ALWAYS acts at 50 cm midpoint!</text>

          <rect x="44" y="167" width="500" height="20" rx="4" fill="var(--cb-d-teal-soft)" />
          <text x="294" y="181" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--cb-d-teal)">
            Always subtract the pivot reading (30 cm) — NEVER use the raw ruler marks (10 cm or 50 cm)!
          </text>
        </svg>
      );

    case "stability-f1-vs-bus":
      return (
        <svg viewBox="0 0 600 205" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Left: Formula 1 racing car (Low G + Wide Base) */}
          <rect x="10" y="10" width="282" height="185" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-teal)" strokeWidth="1.6" />
          <text x="151" y="31" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--cb-d-teal)">Formula 1 Car · VERY STABLE</text>
          <line x1="34" y1="142" x2="268" y2="142" stroke="var(--cb-d-ink)" strokeWidth="2.2" />
          {/* Wide low F1 front silhouette */}
          <rect x="52" y="116" width="32" height="26" rx="4" fill="var(--cb-d-ink)" />
          <rect x="218" y="116" width="32" height="26" rx="4" fill="var(--cb-d-ink)" />
          <path d="M80 128 L108 106 L194 106 L222 128 Z" fill="var(--cb-d-teal)" stroke="var(--cb-d-ink)" strokeWidth="1.5" />
          <rect x="64" y="132" width="174" height="6" rx="2" fill="var(--cb-d-red)" />
          {/* Low G dot */}
          <circle cx="151" cy="122" r="5" fill="var(--cb-d-red)" stroke="#fff" strokeWidth="1.5" />
          <text x="162" y="126" fontSize="12" fontWeight="800" fill="#fff">G</text>
          {/* Wide base bracket */}
          <line x1="68" y1="156" x2="234" y2="156" stroke="var(--cb-d-teal)" strokeWidth="2" markerStart={`url(#${uid}-t)`} markerEnd={`url(#${uid}-t)`} />
          <text x="151" y="172" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--cb-d-teal)">Wide base + Low G</text>
          <text x="151" y="187" textAnchor="middle" fontSize="10.5" fill="var(--cb-d-muted)">Must tilt far before G passes wheel edge</text>

          {/* Right: Tall narrow bus with passengers upstairs */}
          <rect x="308" y="10" width="282" height="185" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-red)" strokeWidth="1.6" />
          <text x="449" y="31" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--cb-d-red)">Tall Narrow Bus · LESS STABLE</text>
          <line x1="332" y1="142" x2="566" y2="142" stroke="var(--cb-d-ink)" strokeWidth="2.2" />
          {/* Tall narrow bus tilted slightly */}
          <g transform="rotate(14 484 142)">
            <rect x="408" y="46" width="76" height="90" rx="6" fill="var(--cb-d-red)" stroke="var(--cb-d-ink)" strokeWidth="1.5" />
            <rect x="416" y="54" width="60" height="24" rx="2" fill="var(--cb-d-amber-soft)" />
            <rect x="416" y="88" width="60" height="22" rx="2" fill="var(--cb-d-teal-soft)" />
            <rect x="412" y="136" width="14" height="8" rx="2" fill="var(--cb-d-ink)" />
            <rect x="466" y="136" width="14" height="8" rx="2" fill="var(--cb-d-ink)" />
          </g>
          {/* High G passing right of right wheel */}
          <circle cx="458" cy="74" r="5" fill="var(--cb-d-amber)" stroke="var(--cb-d-ink)" strokeWidth="1.5" />
          <text x="470" y="78" fontSize="12" fontWeight="800" fill="var(--cb-d-amber)">High G</text>
          <line x1="458" y1="79" x2="458" y2="152" stroke="var(--cb-d-amber)" strokeWidth="2.5" strokeDasharray="4 2" markerEnd={`url(#${uid}-a)`} />
          <text x="449" y="172" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--cb-d-red)">Narrow base + High G</text>
          <text x="449" y="187" textAnchor="middle" fontSize="10.5" fill="var(--cb-d-muted)">Small tilt tips G close to or past wheel edge</text>
        </svg>
      );

    case "beam-moment":
      return (
        <svg viewBox="0 0 560 190" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Dimension line */}
          <line x1="210" y1="30" x2="210" y2="74" stroke="var(--cb-d-muted)" strokeDasharray="4 3" strokeWidth="1.4" />
          <line x1="450" y1="30" x2="450" y2="74" stroke="var(--cb-d-muted)" strokeDasharray="4 3" strokeWidth="1.4" />
          <line x1="216" y1="42" x2="444" y2="42" stroke="var(--cb-d-muted)" strokeWidth="1.6" markerStart={`url(#${uid}-k)`} markerEnd={`url(#${uid}-k)`} />
          <rect x="292" y="29" width="76" height="24" rx="4" fill="var(--cb-d-bg)" />
          <text x="330" y="46" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--cb-d-ink)">2.0 m</text>

          {/* Beam */}
          <rect x="90" y="76" width="366" height="16" rx="2" fill="var(--cb-d-wood)" stroke="var(--cb-d-ink)" strokeWidth="1.5" />
          {/* Pivot triangle */}
          <polygon points="210,92 195,120 225,120" fill="var(--cb-d-red)" />
          <line x1="184" y1="120" x2="236" y2="120" stroke="var(--cb-d-ink)" strokeWidth="2" />

          {/* 40 N force arrow */}
          <line x1="450" y1="92" x2="450" y2="156" stroke="var(--cb-d-green)" strokeWidth="4.5" markerEnd={`url(#${uid}-g)`} />
          <text x="466" y="136" fontSize="15" fontWeight="700" fill="var(--cb-d-green)">40 N</text>

          {/* Clockwise arc */}
          <path d="M402 104 A 34 34 0 0 1 426 132" fill="none" stroke="var(--cb-d-red)" strokeWidth="2.2" strokeDasharray="4 3" markerEnd={`url(#${uid}-r)`} />
          <text x="366" y="144" fontSize="12.5" fontWeight="650" fill="var(--cb-d-red)">clockwise turn</text>

          {/* Labels */}
          <line x1="138" y1="92" x2="122" y2="126" stroke="var(--cb-d-muted)" strokeWidth="1.3" />
          <text x="116" y="142" textAnchor="middle" fontSize="13.5" fill="var(--cb-d-ink)">beam</text>
          <text x="210" y="142" textAnchor="middle" fontSize="13.5" fontWeight="650" fill="var(--cb-d-red)">pivot</text>

          {/* Formula pill */}
          <rect x="130" y="156" width="300" height="26" rx="13" fill="var(--cb-d-teal-soft)" stroke="var(--cb-d-teal)" strokeWidth="1" />
          <text x="280" y="173" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily={MONO} fill="var(--cb-d-teal)">
            M = 40 N × 2.0 m = 80 N m (CW)
          </text>
        </svg>
      );

    case "angled-spanner":
      return (
        <svg viewBox="0 0 600 245" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Left Panel: Force at 90 deg to handle */}
          <rect x="10" y="10" width="282" height="225" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-grid)" strokeWidth="1.2" />
          <text x="24" y="32" fontSize="12" fontWeight="750" fill="var(--cb-d-teal)">(a) Push at 90° to handle (Fig. 4.8)</text>

          {/* Spanner angled down-right */}
          <line x1="92" y1="84" x2="212" y2="174" stroke="var(--cb-d-steel)" strokeWidth="15" strokeLinecap="round" />
          <line x1="92" y1="84" x2="212" y2="174" stroke="var(--cb-d-ink)" strokeWidth="1.5" strokeDasharray="0" opacity="0.35" />
          <circle cx="92" cy="84" r="18" fill="var(--cb-d-steel)" stroke="var(--cb-d-ink)" strokeWidth="1.8" />
          <polygon points="92,73 101,78 101,90 92,95 83,90 83,78" fill="var(--cb-d-bg)" stroke="var(--cb-d-teal)" strokeWidth="2" />
          <text x="64" y="64" fontSize="11.5" fontWeight="650" fill="var(--cb-d-teal)">pivot (nut)</text>

          {/* Horizontal & vertical distractors */}
          <line x1="92" y1="62" x2="212" y2="62" stroke="var(--cb-d-muted)" strokeDasharray="3 3" strokeWidth="1.3" />
          <text x="152" y="56" textAnchor="middle" fontSize="11.5" fill="var(--cb-d-muted)">30 cm</text>
          <line x1="212" y1="62" x2="212" y2="174" stroke="var(--cb-d-muted)" strokeDasharray="3 3" strokeWidth="1.3" />
          <text x="234" y="122" fontSize="11.5" fill="var(--cb-d-muted)">40 cm</text>

          {/* 50 cm perpendicular span */}
          <text x="158" y="124" fontSize="12" fontWeight="750" fill="var(--cb-d-teal)" transform="rotate(37 158 124)">d = 50 cm ✓</text>

          {/* Force perpendicular to handle */}
          <line x1="212" y1="174" x2="174" y2="216" stroke="var(--cb-d-green)" strokeWidth="4" markerEnd={`url(#${uid}-g)`} />
          {/* 90° square */}
          <path d="M198 164 L189 175 L201 185" fill="none" stroke="var(--cb-d-red)" strokeWidth="1.8" />
          <text x="206" y="218" fontSize="12.5" fontWeight="700" fill="var(--cb-d-green)">30 N (at 90°)</text>
          <text x="24" y="226" fontSize="11.5" fontWeight="650" fill="var(--cb-d-ink)">M = 30 × 0.50 m = 15 N m</text>

          {/* Right Panel: Vertical force on angled handle */}
          <rect x="308" y="10" width="282" height="225" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-grid)" strokeWidth="1.2" />
          <text x="322" y="32" fontSize="12" fontWeight="750" fill="var(--cb-d-red)">(b) Vertical pull on slant (Exam trap!)</text>

          <line x1="390" y1="84" x2="510" y2="160" stroke="var(--cb-d-steel)" strokeWidth="15" strokeLinecap="round" />
          <circle cx="390" cy="84" r="18" fill="var(--cb-d-steel)" stroke="var(--cb-d-ink)" strokeWidth="1.8" />
          <polygon points="390,73 399,78 399,90 390,95 381,90 381,78" fill="var(--cb-d-bg)" stroke="var(--cb-d-red)" strokeWidth="2" />

          {/* Vertical force line of action */}
          <line x1="510" y1="64" x2="510" y2="160" stroke="var(--cb-d-green)" strokeDasharray="4 3" strokeWidth="1.6" />
          <line x1="510" y1="160" x2="510" y2="215" stroke="var(--cb-d-green)" strokeWidth="4" markerEnd={`url(#${uid}-g)`} />
          <text x="520" y="200" fontSize="12.5" fontWeight="700" fill="var(--cb-d-green)">30 N</text>

          {/* True perpendicular 90° horizontal distance */}
          <line x1="395" y1="84" x2="504" y2="84" stroke="var(--cb-d-red)" strokeWidth="2.4" markerStart={`url(#${uid}-r)`} markerEnd={`url(#${uid}-r)`} />
          <rect x="498" y="84" width="12" height="12" fill="none" stroke="var(--cb-d-red)" strokeWidth="1.8" />
          <text x="450" y="76" textAnchor="middle" fontSize="12" fontWeight="750" fill="var(--cb-d-red)">90° gap = 30 cm ✓</text>
          <text x="434" y="142" fontSize="11.5" fill="var(--cb-d-muted)" transform="rotate(32 434 142)">50 cm slant ✗</text>
          <text x="322" y="226" fontSize="11.5" fontWeight="650" fill="var(--cb-d-ink)">M = 30 × 0.30 m = 9.0 N m</text>
        </svg>
      );

    case "worked-4-beam":
      return (
        <svg viewBox="0 0 580 210" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Distance guides above beam */}
          <line x1="70" y1="30" x2="70" y2="82" stroke="var(--cb-d-muted)" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="185" y1="30" x2="185" y2="82" stroke="var(--cb-d-red)" strokeDasharray="3 3" strokeWidth="1.3" />
          <line x1="300" y1="30" x2="300" y2="82" stroke="var(--cb-d-muted)" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="530" y1="30" x2="530" y2="82" stroke="var(--cb-d-muted)" strokeDasharray="3 3" strokeWidth="1.2" />

          {/* Dimension arrows */}
          <line x1="75" y1="42" x2="180" y2="42" stroke="var(--cb-d-teal)" strokeWidth="1.6" markerStart={`url(#${uid}-t)`} markerEnd={`url(#${uid}-t)`} />
          <text x="128" y="35" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--cb-d-teal)">0.50 m (ACW)</text>

          <line x1="190" y1="42" x2="295" y2="42" stroke="var(--cb-d-amber)" strokeWidth="1.6" markerStart={`url(#${uid}-a)`} markerEnd={`url(#${uid}-a)`} />
          <text x="242" y="35" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--cb-d-amber)">0.50 m (CW)</text>

          <line x1="190" y1="62" x2="525" y2="62" stroke="var(--cb-d-red)" strokeWidth="1.6" markerStart={`url(#${uid}-r)`} markerEnd={`url(#${uid}-r)`} />
          <rect x="330" y="51" width="110" height="20" rx="4" fill="var(--cb-d-bg)" />
          <text x="385" y="65" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--cb-d-red)">1.50 m (CW)</text>

          {/* Upward reaction force R at pivot */}
          <line x1="185" y1="84" x2="185" y2="12" stroke="var(--cb-d-blue)" strokeWidth="3.5" markerEnd={`url(#${uid}-b)`} />
          <text x="194" y="21" fontSize="12.5" fontWeight="750" fill="var(--cb-d-blue)">R = 80 N ↑</text>

          {/* Uniform 2.0 m beam */}
          <rect x="64" y="84" width="472" height="16" rx="2" fill="var(--cb-d-wood)" stroke="var(--cb-d-ink)" strokeWidth="1.5" />
          <circle cx="300" cy="92" r="4.5" fill="var(--cb-d-amber)" stroke="var(--cb-d-ink)" strokeWidth="1.2" />
          <text x="310" y="96" fontSize="10.5" fontWeight="700" fill="var(--cb-d-ink)">midpoint G</text>

          {/* Pivot */}
          <polygon points="185,100 172,126 198,126" fill="var(--cb-d-red)" />
          <text x="185" y="142" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--cb-d-red)">pivot (0.50 m)</text>

          {/* Downward forces */}
          <line x1="70" y1="100" x2="70" y2="162" stroke="var(--cb-d-teal)" strokeWidth="4" markerEnd={`url(#${uid}-t)`} />
          <text x="70" y="180" textAnchor="middle" fontSize="13.5" fontWeight="750" fill="var(--cb-d-teal)">F = 50 N</text>

          <line x1="300" y1="100" x2="300" y2="152" stroke="var(--cb-d-amber)" strokeWidth="3.8" markerEnd={`url(#${uid}-a)`} />
          <text x="300" y="168" textAnchor="middle" fontSize="13" fontWeight="750" fill="var(--cb-d-amber)">20 N (beam)</text>

          <line x1="530" y1="100" x2="530" y2="148" stroke="var(--cb-d-green)" strokeWidth="3.8" markerEnd={`url(#${uid}-g)`} />
          <text x="530" y="166" textAnchor="middle" fontSize="13" fontWeight="750" fill="var(--cb-d-green)">10 N load</text>

          {/* Balance check footer */}
          <rect x="64" y="187" width="472" height="20" rx="4" fill="var(--cb-d-teal-soft)" />
          <text x="300" y="201" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily={MONO} fill="var(--cb-d-teal)">
            ACW: 50×0.50 = 25 N m   =   CW: (20×0.50) + (10×1.50) = 25 N m   |   Up 80 N = Down 80 N
          </text>
        </svg>
      );

    case "equilibrium-forces":
      return (
        <svg viewBox="0 0 560 205" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Upward contact force */}
          <line x1="280" y1="90" x2="280" y2="24" stroke="var(--cb-d-green)" strokeWidth="5" markerEnd={`url(#${uid}-g)`} />
          <rect x="300" y="24" width="184" height="26" rx="6" fill="var(--cb-d-teal-soft)" stroke="var(--cb-d-green)" strokeWidth="1.2" />
          <text x="392" y="42" textAnchor="middle" fontSize="13.5" fontWeight="750" fill="var(--cb-d-green)">contact force = 1400 N ↑</text>

          {/* Beam */}
          <rect x="80" y="92" width="400" height="14" rx="2" fill="var(--cb-d-wood)" stroke="var(--cb-d-ink)" strokeWidth="1.5" />
          {/* Pivot */}
          <polygon points="280,106 266,132 294,132" fill="var(--cb-d-red)" />

          {/* Downward weights: 500 N left, 200 N beam at pivot, 400 N right, 300 N far right */}
          <line x1="110" y1="106" x2="110" y2="164" stroke="var(--cb-d-red)" strokeWidth="4" markerEnd={`url(#${uid}-r)`} />
          <text x="110" y="182" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--cb-d-red)">500 N</text>

          <line x1="280" y1="132" x2="280" y2="164" stroke="var(--cb-d-amber)" strokeWidth="3.5" markerEnd={`url(#${uid}-a)`} />
          <text x="280" y="182" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--cb-d-amber)">200 N (beam)</text>

          <line x1="365" y1="106" x2="365" y2="164" stroke="var(--cb-d-red)" strokeWidth="3.8" markerEnd={`url(#${uid}-r)`} />
          <text x="365" y="182" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--cb-d-red)">400 N</text>

          <line x1="450" y1="106" x2="450" y2="164" stroke="var(--cb-d-red)" strokeWidth="3.5" markerEnd={`url(#${uid}-r)`} />
          <text x="450" y="182" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--cb-d-red)">300 N</text>

          <text x="280" y="199" textAnchor="middle" fontSize="12" fontWeight="650" fill="var(--cb-d-muted)">
            Condition 1: Up 1400 N = Down (500 + 200 + 400 + 300) N   ·   Condition 2: ACW 1000 N m = CW 1000 N m
          </text>
        </svg>
      );

    case "tilting-glass":
      return (
        <svg viewBox="0 0 600 225" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Table surface */}
          <line x1="20" y1="176" x2="580" y2="176" stroke="var(--cb-d-ink)" strokeWidth="2.5" />

          {/* (a) Upright */}
          <g transform="translate(88, 0)">
            <text x="28" y="24" textAnchor="middle" fontSize="13" fontWeight="750" fill="var(--cb-d-teal)">(a) Upright</text>
            <rect x="4" y="48" width="48" height="126" rx="3" fill="var(--cb-d-panel)" stroke="var(--cb-d-ink)" strokeWidth="2" />
            <rect x="6" y="76" width="44" height="96" fill="var(--cb-d-amber)" opacity="0.55" />
            <circle cx="28" cy="116" r="4.5" fill="var(--cb-d-red)" />
            <text x="38" y="114" fontSize="11.5" fontWeight="750" fill="var(--cb-d-red)">G</text>
            <line x1="28" y1="120" x2="28" y2="166" stroke="var(--cb-d-red)" strokeWidth="3" markerEnd={`url(#${uid}-r)`} />
            <line x1="28" y1="176" x2="28" y2="138" stroke="var(--cb-d-green)" strokeWidth="3" markerEnd={`url(#${uid}-g)`} opacity="0.85" />
            <text x="28" y="198" textAnchor="middle" fontSize="11.5" fontWeight="650" fill="var(--cb-d-ink)">Balanced</text>
            <text x="28" y="213" textAnchor="middle" fontSize="10.5" fill="var(--cb-d-muted)">Forces in line</text>
          </g>

          {/* (b) Slight tilt - returns */}
          <g transform="translate(274, 0)">
            <text x="24" y="24" textAnchor="middle" fontSize="13" fontWeight="750" fill="var(--cb-d-green)">(b) Slight tilt → Returns</text>
            <g transform="rotate(16 50 176)">
              <rect x="2" y="48" width="48" height="126" rx="3" fill="var(--cb-d-panel)" stroke="var(--cb-d-ink)" strokeWidth="2" />
              <rect x="4" y="78" width="44" height="94" fill="var(--cb-d-amber)" opacity="0.55" />
            </g>
            {/* G slightly left of right-edge pivot (50,176) */}
            <circle cx="44" cy="112" r="4.5" fill="var(--cb-d-red)" />
            <text x="31" y="110" fontSize="11.5" fontWeight="750" fill="var(--cb-d-red)">G</text>
            <line x1="44" y1="116" x2="44" y2="188" stroke="var(--cb-d-green)" strokeWidth="3" strokeDasharray="4 2" markerEnd={`url(#${uid}-g)`} />
            <circle cx="50" cy="176" r="4" fill="var(--cb-d-teal)" />
            <path d="M22 64 A 24 24 0 0 0 6 86" fill="none" stroke="var(--cb-d-green)" strokeWidth="2.4" markerEnd={`url(#${uid}-g)`} />
            <text x="28" y="198" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--cb-d-green)">Line INSIDE base</text>
            <text x="28" y="213" textAnchor="middle" fontSize="10.5" fill="var(--cb-d-muted)">ACW moment rights it</text>
          </g>

          {/* (c) Over-tilted - topples */}
          <g transform="translate(462, 0)">
            <text x="24" y="24" textAnchor="middle" fontSize="13" fontWeight="750" fill="var(--cb-d-red)">(c) Over-tilted → Topples!</text>
            <g transform="rotate(34 46 176)">
              <rect x="-2" y="48" width="48" height="126" rx="3" fill="var(--cb-d-panel)" stroke="var(--cb-d-ink)" strokeWidth="2" />
              <rect x="0" y="82" width="44" height="90" fill="var(--cb-d-amber)" opacity="0.55" />
            </g>
            {/* G clearly outside right of pivot (46,176) */}
            <circle cx="62" cy="116" r="4.5" fill="var(--cb-d-red)" />
            <text x="72" y="114" fontSize="11.5" fontWeight="750" fill="var(--cb-d-red)">G</text>
            <line x1="62" y1="120" x2="62" y2="190" stroke="var(--cb-d-red)" strokeWidth="3.2" strokeDasharray="4 2" markerEnd={`url(#${uid}-r)`} />
            <circle cx="46" cy="176" r="4" fill="var(--cb-d-teal)" />
            <path d="M74 68 A 24 24 0 0 1 92 92" fill="none" stroke="var(--cb-d-red)" strokeWidth="2.4" markerEnd={`url(#${uid}-r)`} />
            <text x="38" y="198" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--cb-d-red)">Line OUTSIDE base</text>
            <text x="38" y="213" textAnchor="middle" fontSize="10.5" fill="var(--cb-d-muted)">CW moment tips it over</text>
          </g>
        </svg>
      );

    case "plumb-line-lamina":
      return (
        <svg viewBox="0 0 580 195" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Step 1 */}
          <g transform="translate(24, 14)">
            <text x="76" y="16" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--cb-d-teal)">1. Hang from Hole A</text>
            <polygon points="76,34 128,56 116,124 44,116 30,62" fill="var(--cb-d-teal-soft)" stroke="var(--cb-d-teal)" strokeWidth="1.8" />
            <circle cx="76" cy="40" r="4" fill="var(--cb-d-ink)" />
            <line x1="76" y1="40" x2="76" y2="152" stroke="var(--cb-d-red)" strokeWidth="2" />
            <circle cx="76" cy="158" r="7" fill="var(--cb-d-red)" />
            <text x="92" y="162" fontSize="11" fill="var(--cb-d-muted)">plumb bob</text>
            <text x="76" y="176" textAnchor="middle" fontSize="11" fill="var(--cb-d-muted)">Trace vertical line 1</text>
          </g>
          {/* Step 2 */}
          <g transform="translate(212, 14)">
            <text x="76" y="16" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--cb-d-teal)">2. Hang from Hole B</text>
            <g transform="rotate(-72 76 82)">
              <polygon points="76,34 128,56 116,124 44,116 30,62" fill="var(--cb-d-teal-soft)" stroke="var(--cb-d-teal)" strokeWidth="1.8" />
              <line x1="76" y1="40" x2="76" y2="120" stroke="var(--cb-d-blue)" strokeWidth="1.6" strokeDasharray="4 3" />
            </g>
            <circle cx="76" cy="36" r="4" fill="var(--cb-d-ink)" />
            <line x1="76" y1="36" x2="76" y2="152" stroke="var(--cb-d-red)" strokeWidth="2" />
            <circle cx="76" cy="158" r="7" fill="var(--cb-d-red)" />
            <text x="76" y="176" textAnchor="middle" fontSize="11" fill="var(--cb-d-muted)">Trace vertical line 2</text>
          </g>
          {/* Step 3 */}
          <g transform="translate(400, 14)">
            <text x="76" y="16" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--cb-d-red)">3. Check with Hole C → G!</text>
            <polygon points="76,34 128,56 116,124 44,116 30,62" fill="var(--cb-d-teal-soft)" stroke="var(--cb-d-teal)" strokeWidth="1.8" />
            <line x1="76" y1="38" x2="76" y2="120" stroke="var(--cb-d-blue)" strokeWidth="1.6" />
            <line x1="120" y1="58" x2="38" y2="104" stroke="var(--cb-d-blue)" strokeWidth="1.6" />
            <line x1="112" y1="118" x2="46" y2="54" stroke="var(--cb-d-blue)" strokeWidth="1.6" />
            <circle cx="76" cy="83" r="6" fill="var(--cb-d-red)" />
            <text x="90" y="88" fontSize="14" fontWeight="800" fill="var(--cb-d-red)">G</text>
            <text x="76" y="156" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--cb-d-ink)">Lines cross at G</text>
            <text x="76" y="172" textAnchor="middle" fontSize="10.5" fill="var(--cb-d-muted)">3rd hole confirms accuracy</text>
          </g>
        </svg>
      );

    /* ========================= CHAPTER 5 ========================= */
    case "elastic-vs-plastic-examples":
      return (
        <svg viewBox="0 0 600 195" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Left: Rubber band (Elastic) */}
          <rect x="10" y="10" width="282" height="175" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-teal)" strokeWidth="1.6" />
          <text x="151" y="31" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--cb-d-teal)">Rubber band → ELASTIC</text>
          {/* Pulled */}
          <ellipse cx="151" cy="70" rx="84" ry="13" fill="none" stroke="var(--cb-d-amber)" strokeWidth="5" />
          <line x1="62" y1="70" x2="34" y2="70" stroke="var(--cb-d-green)" strokeWidth="3" markerEnd={`url(#${uid}-g)`} />
          <line x1="240" y1="70" x2="268" y2="70" stroke="var(--cb-d-green)" strokeWidth="3" markerEnd={`url(#${uid}-g)`} />
          <text x="151" y="52" textAnchor="middle" fontSize="10.5" fill="var(--cb-d-muted)">Pull with 2 opposite forces</text>
          {/* Released */}
          <line x1="151" y1="88" x2="151" y2="108" stroke="var(--cb-d-teal)" strokeWidth="2.2" markerEnd={`url(#${uid}-t)`} />
          <text x="196" y="102" fontSize="10.5" fontWeight="700" fill="var(--cb-d-teal)">let go!</text>
          <ellipse cx="151" cy="130" rx="44" ry="13" fill="none" stroke="var(--cb-d-teal)" strokeWidth="5" />
          <text x="151" y="168" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--cb-d-teal)">Snaps back to exact original length!</text>

          {/* Right: Bent paperclip (Plastic) */}
          <rect x="308" y="10" width="282" height="175" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-red)" strokeWidth="1.6" />
          <text x="449" y="31" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--cb-d-red)">Over-bent paperclip → PLASTIC</text>
          {/* Original neat paperclip */}
          <path d="M352 68 L412 68 A 10 10 0 0 1 412 88 L360 88 A 7 7 0 0 1 360 74 L402 74" fill="none" stroke="var(--cb-d-steel)" strokeWidth="3.5" strokeLinecap="round" />
          <text x="382" y="54" textAnchor="middle" fontSize="10.5" fill="var(--cb-d-muted)">Before</text>
          <line x1="436" y1="78" x2="466" y2="78" stroke="var(--cb-d-red)" strokeWidth="2.4" markerEnd={`url(#${uid}-r)`} />
          <text x="451" y="68" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--cb-d-red)">bend far</text>
          {/* Permanently bent open wire */}
          <path d="M478 86 L516 58 L544 102 L568 74" fill="none" stroke="var(--cb-d-red)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="524" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--cb-d-red)">After unloading</text>
          <text x="449" y="152" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--cb-d-red)">Stays permanently bent out of shape</text>
          <text x="449" y="169" textAnchor="middle" fontSize="10.5" fill="var(--cb-d-muted)">(passed its elastic limit)</text>
        </svg>
      );

    case "extension-subtract-l0":
      return (
        <svg viewBox="0 0 580 190" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Support beam */}
          <rect x="44" y="16" width="290" height="10" rx="3" fill="var(--cb-d-steel)" />
          {/* L0 dashed line */}
          <line x1="44" y1="88" x2="344" y2="88" stroke="var(--cb-d-teal)" strokeDasharray="4 4" strokeWidth="1.6" />

          {/* Unloaded spring L0 = 10 cm */}
          <path d="M110 26 L110 36 L100 42 L120 50 L100 58 L120 66 L100 74 L110 80 L110 88" fill="none" stroke="var(--cb-d-ink)" strokeWidth="2.5" />
          <line x1="76" y1="26" x2="76" y2="88" stroke="var(--cb-d-teal)" strokeWidth="1.8" markerStart={`url(#${uid}-t)`} markerEnd={`url(#${uid}-t)`} />
          <text x="68" y="61" textAnchor="end" fontSize="12" fontWeight="750" fill="var(--cb-d-teal)">L₀ = 10 cm</text>
          <text x="110" y="108" textAnchor="middle" fontSize="11" fill="var(--cb-d-muted)">0 N (resting)</text>

          {/* Loaded spring L = 16 cm */}
          <path d="M234 26 L234 40 L222 50 L246 64 L222 78 L246 92 L222 106 L246 120 L234 130 L234 140" fill="none" stroke="var(--cb-d-red)" strokeWidth="2.6" />
          <rect x="218" y="140" width="32" height="24" rx="4" fill="var(--cb-d-amber)" stroke="var(--cb-d-ink)" strokeWidth="1.3" />
          <text x="234" y="156" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">200 g</text>

          {/* Total length L */}
          <line x1="184" y1="26" x2="184" y2="140" stroke="var(--cb-d-muted)" strokeWidth="1.6" markerStart={`url(#${uid}-k)`} markerEnd={`url(#${uid}-k)`} />
          <text x="176" y="88" textAnchor="end" fontSize="11.5" fontWeight="700" fill="var(--cb-d-muted)">L = 16 cm</text>

          {/* Extension x highlighted */}
          <line x1="274" y1="88" x2="274" y2="140" stroke="var(--cb-d-red)" strokeWidth="2.8" markerStart={`url(#${uid}-r)`} markerEnd={`url(#${uid}-r)`} />
          <text x="284" y="112" fontSize="12.5" fontWeight="800" fill="var(--cb-d-red)">x = 6 cm ✓</text>
          <text x="284" y="128" fontSize="10.5" fill="var(--cb-d-muted)">(16 − 10)</text>

          {/* Right unit conversion box */}
          <rect x="372" y="24" width="194" height="142" rx="9" fill="var(--cb-d-panel)" stroke="var(--cb-d-teal)" strokeWidth="1.4" />
          <text x="469" y="46" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--cb-d-teal)">2-Step Pre-Check</text>
          <text x="386" y="70" fontSize="11.5" fontWeight="750" fill="var(--cb-d-red)">1. Subtract L₀ first:</text>
          <text x="386" y="88" fontSize="11.5" fontFamily={MONO} fill="var(--cb-d-ink)">x = 16 − 10 = 6 cm</text>
          <text x="386" y="114" fontSize="11.5" fontWeight="750" fill="var(--cb-d-amber)">2. Grams → Newtons:</text>
          <text x="386" y="132" fontSize="11.2" fontFamily={MONO} fill="var(--cb-d-ink)">200 g = 0.200 kg</text>
          <text x="386" y="150" fontSize="11.2" fontWeight="750" fontFamily={MONO} fill="var(--cb-d-teal)">F = 0.20×9.8 = 1.96 N</text>
        </svg>
      );

    case "stiff-vs-soft-springs":
      return (
        <svg viewBox="0 0 600 195" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Left: Car suspension vs click-pen spring */}
          <rect x="10" y="10" width="310" height="175" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-grid)" strokeWidth="1.2" />
          <text x="165" y="31" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--cb-d-ink)">Same 10 N load: Stiff vs Soft</text>
          {/* Stiff car spring */}
          <path d="M74 48 L74 56 L58 63 L90 73 L58 83 L90 93 L74 100 L74 108" fill="none" stroke="var(--cb-d-blue)" strokeWidth="6" strokeLinejoin="round" />
          <text x="74" y="128" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--cb-d-blue)">Car suspension</text>
          <text x="74" y="145" textAnchor="middle" fontSize="11" fill="var(--cb-d-muted)">Barely budges!</text>
          <text x="74" y="164" textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily={MONO} fill="var(--cb-d-blue)">HUGE k (stiff)</text>

          {/* Soft click-pen spring */}
          <path d="M236 48 L236 58 L228 66 L244 78 L228 90 L244 102 L228 114 L244 126 L236 134 L236 142" fill="none" stroke="var(--cb-d-red)" strokeWidth="2.2" strokeLinejoin="round" />
          <text x="236" y="159" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--cb-d-red)">Click-pen spring</text>
          <text x="236" y="175" textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily={MONO} fill="var(--cb-d-red)">TINY k (soft)</text>

          {/* Right: Gradient comparison on Load vs Extension */}
          <rect x="334" y="10" width="256" height="175" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-teal)" strokeWidth="1.4" />
          <text x="462" y="31" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--cb-d-teal)">Load (y) vs Extension (x)</text>
          <line x1="376" y1="158" x2="376" y2="44" stroke="var(--cb-d-ink)" strokeWidth="2" markerEnd={`url(#${uid}-k)`} />
          <line x1="376" y1="158" x2="570" y2="158" stroke="var(--cb-d-ink)" strokeWidth="2" markerEnd={`url(#${uid}-k)`} />
          <text x="356" y="102" fontSize="11" fontWeight="700" fill="var(--cb-d-muted)" transform="rotate(-90 356 102)">Load F</text>
          <text x="476" y="175" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--cb-d-muted)">Extension x</text>
          {/* Steep stiff line */}
          <line x1="376" y1="158" x2="432" y2="54" stroke="var(--cb-d-blue)" strokeWidth="3.5" />
          <text x="438" y="64" fontSize="11.5" fontWeight="800" fill="var(--cb-d-blue)">Steeper = larger k</text>
          {/* Shallow soft line */}
          <line x1="376" y1="158" x2="554" y2="108" stroke="var(--cb-d-red)" strokeWidth="3.2" />
          <text x="556" y="102" textAnchor="end" fontSize="11.5" fontWeight="800" fill="var(--cb-d-red)">Shallower = smaller k</text>
        </svg>
      );

    case "hooke-apparatus":
      return (
        <svg viewBox="0 0 580 265" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Lab bench */}
          <rect x="24" y="226" width="320" height="14" rx="2" fill="var(--cb-d-wood)" stroke="var(--cb-d-ink)" strokeWidth="1.4" />
          {/* Clamp stand base + rod */}
          <rect x="64" y="216" width="110" height="10" rx="2" fill="var(--cb-d-steel)" stroke="var(--cb-d-ink)" strokeWidth="1.3" />
          <rect x="92" y="22" width="10" height="194" fill="var(--cb-d-steel)" stroke="var(--cb-d-ink)" strokeWidth="1.3" />
          {/* G-clamp holding base */}
          <path d="M62 214 L46 214 L46 248 L74 248 L74 240" fill="none" stroke="var(--cb-d-red)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="42" y="205" fontSize="11.5" fontWeight="700" fill="var(--cb-d-red)">G-clamp</text>

          {/* Boss & horizontal arm */}
          <rect x="86" y="34" width="22" height="18" rx="3" fill="var(--cb-d-teal)" />
          <rect x="108" y="40" width="128" height="7" fill="var(--cb-d-steel)" stroke="var(--cb-d-ink)" strokeWidth="1.2" />
          <text x="128" y="28" fontSize="11.5" fontWeight="650" fill="var(--cb-d-ink)">clamp &amp; boss</text>

          {/* Vertical metre ruler */}
          <rect x="234" y="26" width="24" height="200" rx="2" fill="var(--cb-d-amber-soft)" stroke="var(--cb-d-amber)" strokeWidth="1.5" />
          {Array.from({ length: 16 }, (_, i) => (
            <line key={i} x1="234" y1={38 + i * 11.5} x2={i % 2 === 0 ? "248" : "242"} y2={38 + i * 11.5} stroke="var(--cb-d-ink)" strokeWidth="1.1" />
          ))}
          <text x="268" y="54" fontSize="12" fontWeight="700" fill="var(--cb-d-ink)">vertical metre</text>
          <text x="268" y="68" fontSize="12" fontWeight="700" fill="var(--cb-d-ink)">ruler</text>

          {/* Helical spring */}
          <path d="M180 47 L180 60 L169 66 L191 74 L169 82 L191 90 L169 98 L191 106 L169 114 L191 122 L169 130 L191 138 L180 144 L180 156" fill="none" stroke="var(--cb-d-teal)" strokeWidth="2.8" strokeLinejoin="round" />

          {/* Pointer pin */}
          <line x1="180" y1="154" x2="231" y2="154" stroke="var(--cb-d-red)" strokeWidth="2.6" markerEnd={`url(#${uid}-r)`} />
          <text x="148" y="102" textAnchor="end" fontSize="12" fontWeight="700" fill="var(--cb-d-teal)">spring</text>

          {/* Slotted mass hanger */}
          <rect x="166" y="160" width="28" height="32" rx="3" fill="var(--cb-d-amber)" stroke="var(--cb-d-ink)" strokeWidth="1.4" />
          <line x1="166" y1="170" x2="194" y2="170" stroke="var(--cb-d-ink)" strokeWidth="1.1" />
          <line x1="166" y1="180" x2="194" y2="180" stroke="var(--cb-d-ink)" strokeWidth="1.1" />
          <text x="158" y="182" textAnchor="end" fontSize="11.5" fontWeight="650" fill="var(--cb-d-ink)">slotted masses</text>

          {/* Eye-level sightline (no parallax) */}
          <line x1="258" y1="154" x2="342" y2="154" stroke="var(--cb-d-red)" strokeWidth="1.8" strokeDasharray="4 3" />
          <ellipse cx="358" cy="154" rx="14" ry="8" fill="none" stroke="var(--cb-d-red)" strokeWidth="2" />
          <circle cx="358" cy="154" r="4" fill="var(--cb-d-red)" />
          <text x="380" y="151" fontSize="12" fontWeight="750" fill="var(--cb-d-red)">Read at 90° eye level</text>
          <text x="380" y="166" fontSize="11" fill="var(--cb-d-muted)">(avoids parallax error)</text>

          {/* Extension callout box on right */}
          <rect x="380" y="28" width="184" height="96" rx="8" fill="var(--cb-d-panel)" stroke="var(--cb-d-teal)" strokeWidth="1.4" />
          <text x="394" y="50" fontSize="12.5" fontWeight="750" fill="var(--cb-d-teal)">Golden Extension Rule</text>
          <text x="394" y="72" fontSize="12" fill="var(--cb-d-ink)">1. Record resting length L₀</text>
          <text x="394" y="92" fontSize="12" fill="var(--cb-d-ink)">2. Add mass, read length L</text>
          <text x="394" y="112" fontSize="12.5" fontWeight="750" fontFamily={MONO} fill="var(--cb-d-red)">x = L − L₀</text>

          {/* Safety box */}
          <rect x="380" y="192" width="184" height="48" rx="8" fill="var(--cb-d-amber-soft)" stroke="var(--cb-d-amber)" strokeWidth="1.2" />
          <text x="394" y="211" fontSize="11.5" fontWeight="750" fill="var(--cb-d-amber)">Paper 6 Safety Marks:</text>
          <text x="394" y="228" fontSize="11" fill="var(--cb-d-ink)">Wear goggles + mat under load</text>
        </svg>
      );

    case "load-extension-graph":
      return (
        <svg viewBox="0 0 580 250" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Grid */}
          {Array.from({ length: 7 }, (_, i) => (
            <line key={`h${i}`} x1="78" y1={30 + i * 30} x2="368" y2={30 + i * 30} stroke="var(--cb-d-grid)" strokeWidth="1" />
          ))}
          {Array.from({ length: 8 }, (_, i) => (
            <line key={`v${i}`} x1={78 + i * 41.4} y1="30" x2={78 + i * 41.4} y2="210" stroke="var(--cb-d-grid)" strokeWidth="1" />
          ))}
          {/* Axes */}
          <line x1="78" y1="210" x2="78" y2="22" stroke="var(--cb-d-ink)" strokeWidth="2.2" markerEnd={`url(#${uid}-k)`} />
          <line x1="78" y1="210" x2="378" y2="210" stroke="var(--cb-d-ink)" strokeWidth="2.2" markerEnd={`url(#${uid}-k)`} />

          {/* Axis ticks */}
          {[0, 2, 4, 6].map((n, i) => (
            <text key={n} x="68" y={214 - i * 56} textAnchor="end" fontSize="11.5" fill="var(--cb-d-muted)">{n}</text>
          ))}
          {[0, 2, 4, 6].map((n, i) => (
            <text key={n} x={78 + i * 82.8} y="227" textAnchor="middle" fontSize="11.5" fill="var(--cb-d-muted)">{n}.0</text>
          ))}
          <text x="26" y="122" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--cb-d-ink)" transform="rotate(-90 26 122)">Load F / N</text>
          <text x="228" y="244" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--cb-d-ink)">Extension x / cm</text>

          {/* Stiffer spring dashed comparison */}
          <line x1="78" y1="210" x2="200" y2="42" stroke="var(--cb-d-blue)" strokeWidth="2.4" strokeDasharray="6 4" />
          <text x="150" y="54" fontSize="11.5" fontWeight="700" fill="var(--cb-d-blue)">Stiffer spring (larger k)</text>

          {/* Main Hooke's law line + curve */}
          <path d="M78 210 L244 82 Q294 46 350 38" fill="none" stroke="var(--cb-d-red)" strokeWidth="3.4" />
          {/* Data points */}
          {[[78,210],[119.5,178],[161,146],[202.5,114],[244,82],[288,58],[336,41]].map(([cx,cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="4" fill="var(--cb-d-ink)" />
          ))}

          {/* Limit of proportionality point P */}
          <circle cx="244" cy="82" r="7" fill="none" stroke="var(--cb-d-teal)" strokeWidth="2.4" />
          <line x1="252" y1="84" x2="394" y2="96" stroke="var(--cb-d-teal)" strokeWidth="1.6" />

          {/* Right legend notes */}
          <rect x="394" y="42" width="174" height="72" rx="8" fill="var(--cb-d-teal-soft)" stroke="var(--cb-d-teal)" strokeWidth="1.3" />
          <text x="406" y="62" fontSize="12" fontWeight="750" fill="var(--cb-d-teal)">Limit of proportionality</text>
          <text x="406" y="80" fontSize="11" fill="var(--cb-d-ink)">Exact point where the</text>
          <text x="406" y="96" fontSize="11" fill="var(--cb-d-ink)">straight line begins to curve.</text>

          <rect x="394" y="130" width="174" height="78" rx="8" fill="var(--cb-d-panel)" stroke="var(--cb-d-grid)" strokeWidth="1.2" />
          <text x="406" y="150" fontSize="12" fontWeight="750" fill="var(--cb-d-red)">Straight line from (0,0)</text>
          <text x="406" y="168" fontSize="11" fill="var(--cb-d-ink)">• F ∝ x (Hooke&rsquo;s law holds)</text>
          <text x="406" y="185" fontSize="11" fill="var(--cb-d-ink)">• Gradient = F ÷ x = k</text>
          <text x="406" y="201" fontSize="11" fill="var(--cb-d-ink)">• Steeper = stiffer spring</text>
        </svg>
      );

    case "elastic-vs-plastic-unload":
      return (
        <svg viewBox="0 0 580 215" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Panel (a) */}
          <rect x="10" y="10" width="272" height="195" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-grid)" strokeWidth="1.2" />
          <text x="24" y="32" fontSize="12.5" fontWeight="750" fill="var(--cb-d-teal)">(a) Loading past limit of proportionality</text>
          <line x1="54" y1="176" x2="54" y2="52" stroke="var(--cb-d-ink)" strokeWidth="2" markerEnd={`url(#${uid}-k)`} />
          <line x1="54" y1="176" x2="254" y2="176" stroke="var(--cb-d-ink)" strokeWidth="2" markerEnd={`url(#${uid}-k)`} />
          <text x="34" y="114" fontSize="11.5" fill="var(--cb-d-muted)" transform="rotate(-90 34 114)">Load</text>
          <text x="154" y="194" textAnchor="middle" fontSize="11.5" fill="var(--cb-d-muted)">Extension</text>
          <path d="M54 176 L146 92 Q180 64 236 60" fill="none" stroke="var(--cb-d-red)" strokeWidth="3.2" />
          <circle cx="146" cy="92" r="5" fill="var(--cb-d-teal)" />
          <text x="154" y="118" fontSize="11.5" fontWeight="700" fill="var(--cb-d-teal)">limit of</text>
          <text x="154" y="132" fontSize="11.5" fontWeight="700" fill="var(--cb-d-teal)">proportionality</text>

          {/* Panel (b) */}
          <rect x="298" y="10" width="272" height="195" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-grid)" strokeWidth="1.2" />
          <text x="312" y="32" fontSize="12.5" fontWeight="750" fill="var(--cb-d-red)">(b) Unloading shows permanent stretch</text>
          <line x1="342" y1="176" x2="342" y2="52" stroke="var(--cb-d-ink)" strokeWidth="2" markerEnd={`url(#${uid}-k)`} />
          <line x1="342" y1="176" x2="542" y2="176" stroke="var(--cb-d-ink)" strokeWidth="2" markerEnd={`url(#${uid}-k)`} />
          <text x="322" y="114" fontSize="11.5" fill="var(--cb-d-muted)" transform="rotate(-90 322 114)">Load</text>
          <text x="442" y="194" textAnchor="middle" fontSize="11.5" fill="var(--cb-d-muted)">Extension</text>
          {/* Load up curve */}
          <path d="M342 176 L422 96 Q456 64 514 62" fill="none" stroke="var(--cb-d-red)" strokeWidth="3" />
          {/* Unload down parallel line */}
          <line x1="514" y1="62" x2="424" y2="176" stroke="var(--cb-d-blue)" strokeWidth="3" strokeDasharray="6 3" markerEnd={`url(#${uid}-b)`} />
          <text x="488" y="128" fontSize="11" fontWeight="700" fill="var(--cb-d-blue)">unloading</text>
          <line x1="344" y1="168" x2="420" y2="168" stroke="var(--cb-d-amber)" strokeWidth="2.5" />
          <text x="386" y="160" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--cb-d-amber)">permanent stretch!</text>
        </svg>
      );

    case "worked-5-spring":
      return (
        <svg viewBox="0 0 580 195" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Top clamp bar */}
          <rect x="44" y="18" width="492" height="10" rx="3" fill="var(--cb-d-steel)" />
          {/* Reference L0 dashed line */}
          <line x1="44" y1="74" x2="536" y2="74" stroke="var(--cb-d-teal)" strokeDasharray="5 4" strokeWidth="1.5" />
          <text x="52" y="68" fontSize="11" fontWeight="700" fill="var(--cb-d-teal)">L₀ = 8.0 cm</text>

          {/* Spring 1: 0 N */}
          <path d="M136 28 L136 36 L126 41 L146 47 L126 53 L146 59 L126 65 L136 70 L136 74" fill="none" stroke="var(--cb-d-ink)" strokeWidth="2.4" />
          <text x="136" y="96" textAnchor="middle" fontSize="12.5" fontWeight="750" fill="var(--cb-d-ink)">0 N (Unloaded)</text>
          <text x="136" y="113" textAnchor="middle" fontSize="11.5" fill="var(--cb-d-muted)">L₀ = 8.0 cm · x = 0</text>

          {/* Spring 2: 20 N */}
          <path d="M294 28 L294 40 L282 49 L306 60 L282 71 L306 82 L282 93 L306 104 L282 115 L294 123 L294 132" fill="none" stroke="var(--cb-d-teal)" strokeWidth="2.6" />
          <rect x="278" y="132" width="32" height="22" rx="3" fill="var(--cb-d-amber)" stroke="var(--cb-d-ink)" strokeWidth="1.3" />
          <text x="294" y="147" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="#fff">20 N</text>
          <line x1="322" y1="74" x2="322" y2="132" stroke="var(--cb-d-red)" strokeWidth="2" markerStart={`url(#${uid}-r)`} markerEnd={`url(#${uid}-r)`} />
          <text x="330" y="106" fontSize="11.5" fontWeight="750" fill="var(--cb-d-red)">x = 10 cm</text>
          <text x="294" y="172" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--cb-d-teal)">L = 18.0 cm (k = 2.0 N/cm)</text>

          {/* Spring 3: 30 N */}
          <path d="M462 28 L462 42 L450 54 L474 68 L450 82 L474 96 L450 110 L474 124 L450 138 L462 148 L462 156" fill="none" stroke="var(--cb-d-red)" strokeWidth="2.6" />
          <rect x="446" y="156" width="32" height="22" rx="3" fill="var(--cb-d-red)" stroke="var(--cb-d-ink)" strokeWidth="1.3" />
          <text x="462" y="171" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="#fff">30 N</text>
          <line x1="490" y1="74" x2="490" y2="156" stroke="var(--cb-d-red)" strokeWidth="2" markerStart={`url(#${uid}-r)`} markerEnd={`url(#${uid}-r)`} />
          <text x="498" y="118" fontSize="11.5" fontWeight="750" fill="var(--cb-d-red)">x₂ = 15 cm</text>
          <text x="462" y="191" textAnchor="middle" fontSize="12" fontWeight="750" fill="var(--cb-d-red)">Total L = 8 + 15 = 23 cm</text>
        </svg>
      );

    /* ========================= CHAPTER 6 ========================= */
    case "energy-bank-accounts":
      return (
        <svg viewBox="0 0 600 225" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          <text x="300" y="22" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--cb-d-teal)">
            Energy is like cash in bank accounts — total ALWAYS stays 100 J!
          </text>
          {[
            { title: "1. Held high (rest)", x: 14, ballY: 74, gpe: 100, ke: 0, th: 0, accent: "var(--cb-d-teal)" },
            { title: "2. Just before floor", x: 210, ballY: 104, gpe: 0, ke: 100, th: 0, accent: "var(--cb-d-green)" },
            { title: "3. Stopped on floor", x: 406, ballY: 112, gpe: 0, ke: 0, th: 100, accent: "var(--cb-d-amber)" },
          ].map((s, idx) => (
            <g key={s.title}>
              <rect x={s.x} y="34" width="180" height="180" rx="10" fill="var(--cb-d-panel)" stroke={s.accent} strokeWidth="1.5" />
              <text x={s.x + 90} y="53" textAnchor="middle" fontSize="11.8" fontWeight="800" fill={s.accent}>{s.title}</text>
              {/* Floor line */}
              <line x1={s.x + 18} y1="124" x2={s.x + 162} y2="124" stroke="var(--cb-d-ink)" strokeWidth="2" />
              {/* Ball */}
              <circle cx={s.x + 90} cy={s.ballY} r="10" fill={s.accent} stroke="var(--cb-d-ink)" strokeWidth="1.2" />
              {idx === 1 && <line x1={s.x + 90} y1="65" x2={s.x + 90} y2="88" stroke="var(--cb-d-green)" strokeWidth="2.5" markerEnd={`url(#${uid}-g)`} />}
              {idx === 2 && <text x={s.x + 90} y="92" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--cb-d-amber)">warmth + sound!</text>}

              {/* 3 Account bars */}
              {[
                ["GPE", s.gpe, "var(--cb-d-teal)", 138],
                ["KE", s.ke, "var(--cb-d-green)", 160],
                ["Thermal", s.th, "var(--cb-d-amber)", 182],
              ].map(([lbl, val, col, y]) => (
                <g key={String(lbl)}>
                  <text x={s.x + 14} y={Number(y) + 11} fontSize="10.5" fontWeight="700" fill="var(--cb-d-muted)">{lbl}</text>
                  <rect x={s.x + 62} y={Number(y)} width="76" height="14" rx="3" fill="var(--cb-d-grid)" opacity="0.45" />
                  {Number(val) > 0 && <rect x={s.x + 62} y={Number(y)} width={(Number(val) / 100) * 76} height="14" rx="3" fill={String(col)} />}
                  <text x={s.x + 170} y={Number(y) + 11} textAnchor="end" fontSize="10.5" fontWeight="800" fontFamily={MONO} fill="var(--cb-d-ink)">{val} J</text>
                </g>
              ))}
              {idx < 2 && <line x1={s.x + 182} y1="124" x2={s.x + 194} y2="124" stroke="var(--cb-d-ink)" strokeWidth="2.4" markerEnd={`url(#${uid}-k)`} />}
            </g>
          ))}
        </svg>
      );

    case "bouncing-ball-stores":
      return (
        <svg viewBox="0 0 600 185" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          <line x1="26" y1="146" x2="574" y2="146" stroke="var(--cb-d-ink)" strokeWidth="2.4" />
          {/* Bounce arc */}
          <path d="M74 48 Q166 48 258 138 Q350 68 474 72" fill="none" stroke="var(--cb-d-muted)" strokeDasharray="5 4" strokeWidth="1.8" />
          {/* 1. Top */}
          <circle cx="74" cy="48" r="14" fill="var(--cb-d-teal)" />
          <text x="74" y="25" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--cb-d-teal)">1. Top: GPE</text>
          {/* 2. Falling */}
          <circle cx="172" cy="84" r="14" fill="var(--cb-d-green)" />
          <text x="180" y="62" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--cb-d-green)">2. Falling: KE</text>
          {/* 3. Squashed on floor */}
          <ellipse cx="268" cy="138" rx="20" ry="9" fill="var(--cb-d-red)" />
          <text x="268" y="168" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--cb-d-red)">3. Squashed: Elastic (strain)!</text>
          {/* 4. Rising */}
          <circle cx="366" cy="96" r="14" fill="var(--cb-d-green)" />
          <text x="372" y="74" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--cb-d-green)">4. Rebound: KE</text>
          {/* 5. Lower peak */}
          <circle cx="484" cy="72" r="14" fill="var(--cb-d-teal)" />
          <text x="488" y="48" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--cb-d-teal)">5. Lower peak: GPE</text>
          <text x="488" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--cb-d-amber)">(some heat dissipated!)</text>
        </svg>
      );

    case "heavy-light-drop-drag":
      return (
        <svg viewBox="0 0 600 195" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Left: Vacuum / No air resistance */}
          <rect x="10" y="10" width="282" height="175" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-teal)" strokeWidth="1.6" />
          <text x="151" y="31" textAnchor="middle" fontSize="12.2" fontWeight="800" fill="var(--cb-d-teal)">No air resistance: SAME landing speed!</text>
          <line x1="36" y1="146" x2="266" y2="146" stroke="var(--cb-d-ink)" strokeWidth="2.2" />
          {/* Heavy 5 kg ball */}
          <circle cx="96" cy="128" r="17" fill="var(--cb-d-blue)" />
          <text x="96" y="132" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">5 kg</text>
          <line x1="96" y1="54" x2="96" y2="106" stroke="var(--cb-d-blue)" strokeWidth="2.5" strokeDasharray="4 3" markerEnd={`url(#${uid}-b)`} />
          {/* Light 1 kg ball */}
          <circle cx="204" cy="135" r="10" fill="var(--cb-d-teal)" />
          <text x="204" y="120" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--cb-d-teal)">1 kg</text>
          <line x1="204" y1="54" x2="204" y2="106" stroke="var(--cb-d-teal)" strokeWidth="2.5" strokeDasharray="4 3" markerEnd={`url(#${uid}-t)`} />
          <text x="151" y="164" textAnchor="middle" fontSize="11.5" fontWeight="750" fontFamily={MONO} fill="var(--cb-d-ink)">mgh = ½mv² → m cancels → v = √(2gh)</text>
          <text x="151" y="179" textAnchor="middle" fontSize="10.2" fill="var(--cb-d-muted)">Both land together (5 kg ball just has 5× more KE)</text>

          {/* Right: WITH air resistance */}
          <rect x="308" y="10" width="282" height="175" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-amber)" strokeWidth="1.6" />
          <text x="449" y="31" textAnchor="middle" fontSize="12.2" fontWeight="800" fill="var(--cb-d-amber)">WITH air resistance / friction</text>
          <rect x="328" y="48" width="242" height="30" rx="6" fill="var(--cb-d-teal-soft)" stroke="var(--cb-d-teal)" strokeWidth="1.2" />
          <text x="449" y="67" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--cb-d-teal)">Total GPE lost = 100 J</text>
          <line x1="402" y1="78" x2="386" y2="102" stroke="var(--cb-d-green)" strokeWidth="2.4" markerEnd={`url(#${uid}-g)`} />
          <line x1="496" y1="78" x2="512" y2="102" stroke="var(--cb-d-amber)" strokeWidth="2.4" markerEnd={`url(#${uid}-a)`} />
          <rect x="324" y="106" width="120" height="36" rx="6" fill="var(--cb-d-green-soft)" stroke="var(--cb-d-green)" strokeWidth="1.2" />
          <text x="384" y="122" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--cb-d-green)">KE gained: 82 J</text>
          <text x="384" y="136" textAnchor="middle" fontSize="10" fill="var(--cb-d-muted)">slower than √(2gh)</text>
          <rect x="454" y="106" width="122" height="36" rx="6" fill="var(--cb-d-amber-soft)" stroke="var(--cb-d-amber)" strokeWidth="1.2" />
          <text x="515" y="122" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--cb-d-amber)">Thermal: 18 J</text>
          <text x="515" y="136" textAnchor="middle" fontSize="10" fill="var(--cb-d-muted)">work vs air drag</text>
          <text x="449" y="168" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--cb-d-ink)">Actual speed is ALWAYS &lt; ideal √(2gh)</text>
        </svg>
      );

    case "energy-stores-map":
      return (
        <svg viewBox="0 0 600 230" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Left box: 7 Energy Stores */}
          <rect x="10" y="10" width="330" height="210" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-blue)" strokeWidth="1.8" />
          <rect x="10" y="10" width="330" height="32" rx="10" fill="var(--cb-d-blue)" />
          <rect x="10" y="28" width="330" height="14" fill="var(--cb-d-blue)" />
          <text x="175" y="31" textAnchor="middle" fontSize="13" fontWeight="750" fill="#fff">7 ENERGY STORES (Where energy is kept)</text>

          {[
            ["1. Kinetic (Eₖ)", "moving objects", 24, 54],
            ["2. Gravitational (Eₚ)", "lifted higher up", 180, 54],
            ["3. Elastic (strain)", "stretched / bent", 24, 94],
            ["4. Chemical", "food, fuel, battery", 180, 94],
            ["5. Internal (thermal)", "hot particles", 24, 134],
            ["6. Nuclear", "uranium, Sun core", 180, 134],
            ["7. Electrostatic", "separated charges", 102, 174],
          ].map(([t, s, x, y]) => (
            <g key={String(t)} transform={`translate(${x}, ${y})`}>
              <rect width="144" height="32" rx="6" fill="var(--cb-d-teal-soft)" stroke="var(--cb-d-blue)" strokeWidth="1" />
              <text x="72" y="14" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--cb-d-ink)">{t}</text>
              <text x="72" y="27" textAnchor="middle" fontSize="10" fill="var(--cb-d-muted)">{s}</text>
            </g>
          ))}

          {/* Right box: 4 Transfer Pathways */}
          <rect x="356" y="10" width="234" height="210" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-green)" strokeWidth="1.8" />
          <rect x="356" y="10" width="234" height="32" rx="10" fill="var(--cb-d-green)" />
          <rect x="356" y="28" width="234" height="14" fill="var(--cb-d-green)" />
          <text x="473" y="31" textAnchor="middle" fontSize="13" fontWeight="750" fill="#fff">4 TRANSFER PATHWAYS</text>

          {[
            ["Mechanical work", "force pushing over distance", 54],
            ["Electrical work", "current flowing in circuit", 92],
            ["Heating", "hotter → cooler object", 130],
            ["Waves / Radiation", "light, infrared, sound", 168],
          ].map(([t, s, y]) => (
            <g key={String(t)} transform={`translate(370, ${y})`}>
              <rect width="206" height="30" rx="6" fill="var(--cb-d-green-soft)" stroke="var(--cb-d-green)" strokeWidth="1" />
              <text x="12" y="13" fontSize="11.5" fontWeight="750" fill="var(--cb-d-green)">→ {t}</text>
              <text x="12" y="25" fontSize="10" fill="var(--cb-d-muted)">{s}</text>
            </g>
          ))}
          <text x="473" y="212" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--cb-d-red)">
            Light, sound &amp; heat = PATHWAYS (not stores!)
          </text>
        </svg>
      );

    case "torch-energy-flow":
      return (
        <svg viewBox="0 0 600 220" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Labels above */}
          <text x="64" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--cb-d-muted)">battery</text>
          <text x="300" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--cb-d-muted)">lightbulb</text>
          <text x="536" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--cb-d-muted)">surroundings</text>

          {/* Store 1: Chemical */}
          <rect x="14" y="34" width="102" height="58" rx="7" fill="var(--cb-d-blue)" />
          <text x="65" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">chemical</text>
          <text x="65" y="69" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">energy</text>
          <text x="65" y="84" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">store</text>

          <line x1="116" y1="63" x2="140" y2="63" stroke="var(--cb-d-green)" strokeWidth="2.4" markerEnd={`url(#${uid}-g)`} />

          {/* Pathway 1: Electrical */}
          <rect x="144" y="39" width="84" height="48" rx="6" fill="var(--cb-d-green-soft)" stroke="var(--cb-d-green)" strokeWidth="1.6" />
          <text x="186" y="57" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--cb-d-green)">electrical</text>
          <text x="186" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--cb-d-green)">working</text>
          <text x="186" y="82" textAnchor="middle" fontSize="10" fill="var(--cb-d-muted)">(transfer)</text>

          <line x1="228" y1="63" x2="250" y2="63" stroke="var(--cb-d-green)" strokeWidth="2.4" markerEnd={`url(#${uid}-g)`} />

          {/* Store 2: Lightbulb internal */}
          <rect x="254" y="34" width="92" height="58" rx="7" fill="var(--cb-d-blue)" />
          <text x="300" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">internal</text>
          <text x="300" y="69" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">(thermal)</text>
          <text x="300" y="84" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">store</text>

          {/* Useful branch right */}
          <line x1="346" y1="63" x2="368" y2="63" stroke="var(--cb-d-green)" strokeWidth="2.4" markerEnd={`url(#${uid}-g)`} />
          <rect x="372" y="39" width="88" height="48" rx="6" fill="var(--cb-d-green-soft)" stroke="var(--cb-d-green)" strokeWidth="1.6" />
          <text x="416" y="57" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--cb-d-green)">light waves</text>
          <text x="416" y="70" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--cb-d-green)">(radiation)</text>
          <text x="416" y="82" textAnchor="middle" fontSize="10" fill="var(--cb-d-teal)">useful</text>

          <line x1="460" y1="63" x2="482" y2="63" stroke="var(--cb-d-green)" strokeWidth="2.4" markerEnd={`url(#${uid}-g)`} />
          <rect x="486" y="34" width="100" height="58" rx="7" fill="var(--cb-d-blue)" />
          <text x="536" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">internal</text>
          <text x="536" y="69" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">energy</text>
          <text x="536" y="84" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">store</text>

          {/* Wasted branch down */}
          <line x1="300" y1="92" x2="300" y2="112" stroke="var(--cb-d-amber)" strokeWidth="2.4" markerEnd={`url(#${uid}-a)`} />
          <rect x="246" y="116" width="108" height="36" rx="6" fill="var(--cb-d-amber-soft)" stroke="var(--cb-d-amber)" strokeWidth="1.5" />
          <text x="300" y="131" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--cb-d-amber)">heating transfer</text>
          <text x="300" y="145" textAnchor="middle" fontSize="10" fill="var(--cb-d-muted)">(wasted dissipation)</text>

          <line x1="300" y1="152" x2="300" y2="168" stroke="var(--cb-d-amber)" strokeWidth="2.4" markerEnd={`url(#${uid}-a)`} />
          <rect x="230" y="172" width="140" height="34" rx="7" fill="var(--cb-d-blue)" />
          <text x="300" y="193" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">surroundings internal store</text>

          {/* Key legend */}
          <rect x="14" y="174" width="16" height="16" rx="3" fill="var(--cb-d-blue)" />
          <text x="36" y="186" fontSize="11" fontWeight="650" fill="var(--cb-d-ink)">= Energy STORE</text>
          <rect x="14" y="196" width="16" height="16" rx="3" fill="var(--cb-d-green-soft)" stroke="var(--cb-d-green)" strokeWidth="1.4" />
          <text x="36" y="208" fontSize="11" fontWeight="650" fill="var(--cb-d-ink)">= Transfer PATHWAY</text>
        </svg>
      );

    case "rocket-sankey":
      return (
        <svg viewBox="0 0 580 215" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Input label */}
          <text x="16" y="70" fontSize="12.5" fontWeight="750" fill="var(--cb-d-ink)">Chemical energy</text>
          <text x="16" y="87" fontSize="11.5" fill="var(--cb-d-muted)">(stored in fuel</text>
          <text x="16" y="102" fontSize="11.5" fill="var(--cb-d-muted)">and oxygen)</text>

          {/* Top arrow: kinetic */}
          <path d="M132 54 L360 54 L360 44 L394 64 L360 84 L360 74 L132 74 Z" fill="var(--cb-d-teal)" />
          <text x="404" y="68" fontSize="12.5" fontWeight="750" fill="var(--cb-d-teal)">Kinetic energy (useful)</text>

          {/* Middle arrow: GPE */}
          <path d="M132 74 L262 74 Q320 74 358 106 L364 98 L392 126 L354 128 L359 120 Q320 92 262 92 L132 92 Z" fill="var(--cb-d-green)" />
          <text x="404" y="124" fontSize="12.5" fontWeight="750" fill="var(--cb-d-green)">Gravitational potential</text>
          <text x="404" y="140" fontSize="11.5" fill="var(--cb-d-muted)">energy (useful)</text>

          {/* Bottom wide arrow: Thermal dissipation */}
          <path d="M132 92 L182 92 Q280 92 292 162 L308 162 L276 196 L242 162 L258 162 Q248 118 182 118 L132 118 Z" fill="var(--cb-d-amber)" />
          <text x="318" y="182" fontSize="12.5" fontWeight="750" fill="var(--cb-d-amber)">Internal (thermal) energy</text>
          <text x="318" y="198" fontSize="11.5" fill="var(--cb-d-muted)">dissipated to surroundings + sound</text>
        </svg>
      );

    case "lamps-sankey":
      return (
        <svg viewBox="0 0 600 240" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Top: Energy-efficient lamp (25 J -> 15 J light + 10 J heat) */}
          <rect x="10" y="8" width="580" height="92" rx="9" fill="var(--cb-d-panel)" stroke="var(--cb-d-teal)" strokeWidth="1.2" />
          <text x="24" y="28" fontSize="12.5" fontWeight="750" fill="var(--cb-d-teal)">Energy-efficient LED lamp — 60% efficient</text>
          <text x="24" y="54" fontSize="12" fontWeight="700" fill="var(--cb-d-ink)">Electrical input</text>
          <text x="24" y="71" fontSize="13.5" fontWeight="800" fontFamily={MONO} fill="var(--cb-d-teal)">25 J</text>
          {/* Useful 15 J */}
          <path d="M148 40 L376 40 L376 34 L402 49 L376 64 L376 58 L148 58 Z" fill="var(--cb-d-green)" />
          <text x="412" y="53" fontSize="12.5" fontWeight="750" fill="var(--cb-d-green)">Light: 15 J (useful)</text>
          {/* Waste 10 J */}
          <path d="M148 58 L244 58 Q286 58 298 78 L306 78 L292 94 L276 78 L284 78 Q274 68 244 68 L148 68 Z" fill="var(--cb-d-amber)" />
          <text x="318" y="89" fontSize="11.5" fontWeight="700" fill="var(--cb-d-amber)">Waste heating: 10 J</text>

          {/* Bottom: Filament lamp (100 J -> 15 J light + 85 J heat) */}
          <rect x="10" y="112" width="580" height="120" rx="9" fill="var(--cb-d-panel)" stroke="var(--cb-d-red)" strokeWidth="1.2" />
          <text x="24" y="132" fontSize="12.5" fontWeight="750" fill="var(--cb-d-red)">Old filament lamp — only 15% efficient!</text>
          <text x="24" y="164" fontSize="12" fontWeight="700" fill="var(--cb-d-ink)">Electrical input</text>
          <text x="24" y="182" fontSize="13.5" fontWeight="800" fontFamily={MONO} fill="var(--cb-d-red)">100 J</text>
          {/* Same 15 J light width */}
          <path d="M148 142 L376 142 L376 136 L402 151 L376 166 L376 160 L148 160 Z" fill="var(--cb-d-green)" />
          <text x="412" y="155" fontSize="12.5" fontWeight="750" fill="var(--cb-d-green)">Same light: 15 J</text>
          {/* Massive 85 J waste */}
          <path d="M148 160 L226 160 Q296 160 318 206 L336 206 L292 228 L246 206 L264 206 Q254 196 226 196 L148 196 Z" fill="var(--cb-d-red)" opacity="0.82" />
          <text x="348" y="216" fontSize="12.5" fontWeight="750" fill="var(--cb-d-red)">Waste heating: 85 J</text>
        </svg>
      );

    case "worked-6-powerstation":
      return (
        <svg viewBox="0 0 580 185" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          <text x="14" y="56" fontSize="12.5" fontWeight="750" fill="var(--cb-d-ink)">Coal fuel input</text>
          <text x="14" y="75" fontSize="15" fontWeight="800" fontFamily={MONO} fill="var(--cb-d-teal)">3400 MW</text>

          {/* Useful 1135 MW (33%) */}
          <path d="M136 36 L374 36 L374 28 L406 49 L374 70 L374 62 L136 62 Z" fill="var(--cb-d-green)" />
          <text x="414" y="47" fontSize="12.5" fontWeight="750" fill="var(--cb-d-green)">Useful grid power</text>
          <text x="414" y="64" fontSize="13" fontWeight="800" fontFamily={MONO} fill="var(--cb-d-green)">1135 MW (33%)</text>

          {/* Wasted 2200 + 40 + 25 = 2265 MW */}
          <path d="M136 62 L212 62 Q284 62 302 138 L320 138 L278 172 L236 138 L254 138 Q242 104 212 104 L136 104 Z" fill="var(--cb-d-amber)" />
          <text x="332" y="128" fontSize="12.5" fontWeight="750" fill="var(--cb-d-amber)">Total wasted: 2265 MW (67%)</text>
          <text x="332" y="146" fontSize="11.5" fill="var(--cb-d-muted)">• 2200 MW thermal cooling losses</text>
          <text x="332" y="162" fontSize="11.5" fill="var(--cb-d-muted)">• 40 MW station use + 25 MW wires</text>
        </svg>
      );

    case "gpe-and-ke":
      return (
        <svg viewBox="0 0 600 235" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Left Panel: GPE steps (Coursebook Fig. 6.19) */}
          <rect x="8" y="8" width="284" height="219" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-grid)" strokeWidth="1.2" />
          <text x="22" y="29" fontSize="12.5" fontWeight="750" fill="var(--cb-d-teal)">(a) GPE = weight × vertical height</text>
          {/* Floor */}
          <line x1="22" y1="196" x2="278" y2="196" stroke="var(--cb-d-ink)" strokeWidth="2" />
          {/* Box at 0 m */}
          <rect x="34" y="166" width="38" height="30" rx="3" fill="var(--cb-d-amber)" stroke="var(--cb-d-ink)" strokeWidth="1.3" />
          <text x="53" y="185" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">40 N</text>
          <text x="53" y="212" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--cb-d-muted)">0 m → 0 J</text>

          {/* Table 1 m */}
          <rect x="108" y="142" width="56" height="54" fill="var(--cb-d-wood)" opacity="0.4" stroke="var(--cb-d-ink)" strokeWidth="1.2" />
          <rect x="117" y="112" width="38" height="30" rx="3" fill="var(--cb-d-amber)" stroke="var(--cb-d-ink)" strokeWidth="1.3" />
          <text x="136" y="131" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">40 N</text>
          <text x="136" y="102" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--cb-d-teal)">40 J</text>
          <text x="136" y="212" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--cb-d-teal)">1.0 m</text>

          {/* Cupboard 2.5 m */}
          <rect x="196" y="82" width="60" height="114" fill="var(--cb-d-wood)" opacity="0.55" stroke="var(--cb-d-ink)" strokeWidth="1.2" />
          <rect x="207" y="52" width="38" height="30" rx="3" fill="var(--cb-d-amber)" stroke="var(--cb-d-ink)" strokeWidth="1.3" />
          <text x="226" y="71" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">40 N</text>
          <text x="226" y="45" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--cb-d-red)">100 J!</text>
          <text x="226" y="212" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--cb-d-red)">2.5 m</text>

          {/* Right Panel: KE = 1/2 m v^2 curve (Coursebook Fig. 6.21) */}
          <rect x="308" y="8" width="284" height="219" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-grid)" strokeWidth="1.2" />
          <text x="322" y="29" fontSize="12.5" fontWeight="750" fill="var(--cb-d-red)">(b) Eₖ = ½mv² (2× speed → 4× KE!)</text>
          {/* Grid */}
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1="358" y1={186 - i * 44} x2="572" y2={186 - i * 44} stroke="var(--cb-d-grid)" strokeWidth="1" />
          ))}
          <line x1="358" y1="186" x2="358" y2="44" stroke="var(--cb-d-ink)" strokeWidth="2" markerEnd={`url(#${uid}-k)`} />
          <line x1="358" y1="186" x2="576" y2="186" stroke="var(--cb-d-ink)" strokeWidth="2" markerEnd={`url(#${uid}-k)`} />
          <text x="352" y="189" textAnchor="end" fontSize="10" fill="var(--cb-d-muted)">0</text>
          <text x="352" y="146" textAnchor="end" fontSize="10" fill="var(--cb-d-muted)">300</text>
          <text x="352" y="102" textAnchor="end" fontSize="10" fill="var(--cb-d-muted)">600</text>
          <text x="352" y="58" textAnchor="end" fontSize="10" fill="var(--cb-d-muted)">900</text>
          <text x="326" y="118" textAnchor="middle" fontSize="10.5" fill="var(--cb-d-muted)" transform="rotate(-90 326 118)">KE / kJ</text>
          {[10, 20, 30].map((v, i) => (
            <text key={v} x={358 + (i + 1) * 68} y="201" textAnchor="middle" fontSize="10.5" fill="var(--cb-d-muted)">{v}</text>
          ))}
          <text x="466" y="218" textAnchor="middle" fontSize="11" fontWeight="650" fill="var(--cb-d-ink)">Speed v / (m/s)</text>

          {/* Parabola y = 186 - (v/30)^2 * 132 */}
          <path d="M358 186 Q442 184 494 127 T562 54" fill="none" stroke="var(--cb-d-red)" strokeWidth="3.2" />
          <circle cx="426" cy="171" r="4" fill="var(--cb-d-teal)" />
          <text x="426" y="160" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--cb-d-teal)">100 kJ</text>
          <circle cx="494" cy="127" r="4.5" fill="var(--cb-d-amber)" />
          <text x="478" y="116" textAnchor="end" fontSize="10.5" fontWeight="750" fill="var(--cb-d-amber)">400 kJ (×4)</text>
          <circle cx="562" cy="54" r="4.5" fill="var(--cb-d-red)" />
          <text x="550" y="52" textAnchor="end" fontSize="10.5" fontWeight="750" fill="var(--cb-d-red)">900 kJ (×9)</text>
        </svg>
      );

    case "worked-6-drop":
      return (
        <svg viewBox="0 0 560 165" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Floor */}
          <line x1="36" y1="142" x2="270" y2="142" stroke="var(--cb-d-ink)" strokeWidth="2.5" />
          {/* Drop vertical track */}
          <line x1="120" y1="34" x2="120" y2="124" stroke="var(--cb-d-teal)" strokeDasharray="4 4" strokeWidth="2" markerEnd={`url(#${uid}-t)`} />
          {/* Top ball */}
          <circle cx="120" cy="28" r="14" fill="var(--cb-d-teal)" stroke="var(--cb-d-ink)" strokeWidth="1.4" />
          <text x="148" y="26" fontSize="12" fontWeight="750" fill="var(--cb-d-teal)">Top (rest): ΔEₚ = 2.47 J · Eₖ = 0 J</text>
          {/* Height bracket */}
          <line x1="68" y1="28" x2="68" y2="140" stroke="var(--cb-d-muted)" strokeWidth="1.6" markerStart={`url(#${uid}-k)`} markerEnd={`url(#${uid}-k)`} />
          <text x="58" y="88" textAnchor="end" fontSize="12.5" fontWeight="750" fill="var(--cb-d-ink)">1.4 m</text>
          {/* Bottom ball */}
          <circle cx="120" cy="128" r="14" fill="var(--cb-d-red)" stroke="var(--cb-d-ink)" strokeWidth="1.4" />
          <text x="148" y="132" fontSize="12" fontWeight="750" fill="var(--cb-d-red)">Floor: Eₚ = 0 J · Eₖ = 2.47 J → v = 5.2 m/s</text>
          {/* Mass note */}
          <rect x="356" y="46" width="190" height="62" rx="8" fill="var(--cb-d-teal-soft)" stroke="var(--cb-d-teal)" strokeWidth="1.2" />
          <text x="451" y="68" textAnchor="middle" fontSize="12" fontWeight="750" fill="var(--cb-d-teal)">m = 0.18 kg  ·  g = 9.8 N/kg</text>
          <text x="451" y="90" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily={MONO} fill="var(--cb-d-ink)">mgh = ½mv² → v = √(2gh)</text>
        </svg>
      );

    /* ========================= CHAPTER 7 ========================= */
    case "sun-origin-map":
      return (
        <svg viewBox="0 0 600 230" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Left: The Sun feeding 6 resources */}
          <rect x="10" y="10" width="388" height="210" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-amber)" strokeWidth="1.6" />
          <text x="204" y="30" textAnchor="middle" fontSize="12.5" fontWeight="750" fill="var(--cb-d-amber)">ORIGIN = NUCLEAR FUSION IN THE SUN</text>

          {/* Sun circle */}
          <circle cx="72" cy="122" r="32" fill="#f59e0b" />
          <circle cx="72" cy="122" r="38" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 5" />
          <text x="72" y="126" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">SUN</text>

          {[
            ["Solar cells & water heaters", "direct sunlight", 48],
            ["Wind & ocean waves", "uneven solar heating", 82],
            ["Hydroelectric", "Sun evaporates rain", 116],
            ["Biofuels (wood/crops)", "photosynthesis today", 150],
            ["Fossil fuels (coal/oil/gas)", "ancient stored sunlight", 184],
          ].map(([t, s, y]) => (
            <g key={String(t)}>
              <line x1="112" y1="122" x2="152" y2={Number(y) + 12} stroke="var(--cb-d-amber)" strokeWidth="1.8" markerEnd={`url(#${uid}-a)`} />
              <rect x="156" y={Number(y)} width="230" height="26" rx="5" fill="var(--cb-d-amber-soft)" stroke="var(--cb-d-amber)" strokeWidth="1" />
              <text x="166" y={Number(y) + 17} fontSize="11.5" fontWeight="700" fill="var(--cb-d-ink)">{t}</text>
              <text x="378" y={Number(y) + 17} textAnchor="end" fontSize="9.5" fill="var(--cb-d-muted)">{s}</text>
            </g>
          ))}

          {/* Right: 3 Non-Solar Exceptions */}
          <rect x="410" y="10" width="180" height="210" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-red)" strokeWidth="2" />
          <rect x="410" y="10" width="180" height="34" rx="10" fill="var(--cb-d-red)" />
          <rect x="410" y="30" width="180" height="14" fill="var(--cb-d-red)" />
          <text x="500" y="31" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">3 NOT FROM SUN!</text>

          {[
            ["Ge — Geothermal", "hot rocks inside Earth", 58],
            ["T — Tidal", "Moon's gravitational pull", 112],
            ["Nuclear", "uranium mined from Earth", 166],
          ].map(([t, s, y]) => (
            <g key={String(t)} transform={`translate(422, ${y})`}>
              <rect width="156" height="44" rx="7" fill="var(--cb-d-red-soft)" stroke="var(--cb-d-red)" strokeWidth="1.2" />
              <text x="78" y="19" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--cb-d-red)">{t}</text>
              <text x="78" y="35" textAnchor="middle" fontSize="10.5" fill="var(--cb-d-ink)">{s}</text>
            </g>
          ))}
        </svg>
      );

    case "world-energy-pie":
      return (
        <svg viewBox="0 0 600 225" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Donut segments around cx=126, cy=115, r=66, strokeWidth=34 (circumference = 414.69) */}
          <g transform="rotate(-90 126 115)">
            {/* Oil 34% = 141.0 */}
            <circle cx="126" cy="115" r="66" fill="none" stroke="#8b5cf6" strokeWidth="34" strokeDasharray="141.0 414.69" strokeDashoffset="0" />
            {/* Coal 27% = 112.0 */}
            <circle cx="126" cy="115" r="66" fill="none" stroke="#475569" strokeWidth="34" strokeDasharray="112.0 414.69" strokeDashoffset="-141.0" />
            {/* Gas 24% = 99.5 */}
            <circle cx="126" cy="115" r="66" fill="none" stroke="#f97316" strokeWidth="34" strokeDasharray="99.5 414.69" strokeDashoffset="-253.0" />
            {/* Hydro 7% = 29.0 */}
            <circle cx="126" cy="115" r="66" fill="none" stroke="#0ea5e9" strokeWidth="34" strokeDasharray="29.0 414.69" strokeDashoffset="-352.5" />
            {/* Nuclear 4% = 16.6 */}
            <circle cx="126" cy="115" r="66" fill="none" stroke="#eab308" strokeWidth="34" strokeDasharray="16.6 414.69" strokeDashoffset="-381.5" />
            {/* Renewables 4% = 16.6 */}
            <circle cx="126" cy="115" r="66" fill="none" stroke="#22c55e" strokeWidth="34" strokeDasharray="16.6 414.69" strokeDashoffset="-398.1" />
          </g>
          <text x="126" y="110" textAnchor="middle" fontSize="22" fontWeight="800" fill="var(--cb-d-ink)">85%</text>
          <text x="126" y="128" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--cb-d-red)">Fossil fuels</text>

          {/* Clean Legend */}
          <text x="242" y="34" fontSize="13" fontWeight="750" fill="var(--cb-d-teal)">World Energy Use by Fuel (Fig. 7.3)</text>
          {[
            ["#8b5cf6", "Oil — 34%", "Fossil fuel (non-renewable)", 50],
            ["#475569", "Coal — 27%", "Fossil fuel (non-renewable)", 78],
            ["#f97316", "Natural gas — 24%", "Fossil fuel (non-renewable)", 106],
            ["#0ea5e9", "Hydroelectric — 7%", "Renewable water turbine", 138],
            ["#eab308", "Nuclear — 4%", "Non-renewable (zero CO₂)", 166],
            ["#22c55e", "Wind & solar — 4%", "Renewable (growing fast)", 194],
          ].map(([color, title, note, y]) => (
            <g key={String(title)} transform={`translate(242, ${y})`}>
              <rect width="14" height="14" rx="3" fill={String(color)} />
              <text x="22" y="12" fontSize="12" fontWeight="750" fill="var(--cb-d-ink)">{title}</text>
              <text x="168" y="12" fontSize="11" fill="var(--cb-d-muted)">{note}</text>
            </g>
          ))}
        </svg>
      );

    case "thermal-power-station":
      return (
        <svg viewBox="0 0 600 195" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* 5 stage blocks */}
          {[
            ["1. Boiler", "Fuel burns /\nfission heats\nwater → steam", 14, "var(--cb-d-red)", "var(--cb-d-red-soft)"],
            ["2. Turbine", "High-pressure\nsteam spins\nblades (KE)", 134, "var(--cb-d-amber)", "var(--cb-d-amber-soft)"],
            ["3. Generator", "Spinning coils\nin magnet →\nelectricity", 254, "var(--cb-d-teal)", "var(--cb-d-teal-soft)"],
            ["4. Transformer", "Steps UP\nvoltage for\nlong cables", 374, "var(--cb-d-blue)", "var(--cb-d-panel)"],
            ["5. Grid Lines", "Power sent\nto homes &\nfactories", 494, "var(--cb-d-green)", "var(--cb-d-green-soft)"],
          ].map(([title, desc, x, stroke, fill], idx) => (
            <g key={String(title)} transform={`translate(${x}, 22)`}>
              <rect width="98" height="92" rx="8" fill={String(fill)} stroke={String(stroke)} strokeWidth="1.8" />
              <text x="49" y="22" textAnchor="middle" fontSize="12" fontWeight="800" fill={String(stroke)}>{title}</text>
              {String(desc).split("\n").map((line, li) => (
                <text key={li} x="49" y={44 + li * 16} textAnchor="middle" fontSize="10.8" fill="var(--cb-d-ink)">{line}</text>
              ))}
              {idx < 4 && (
                <line x1="98" y1="46" x2="118" y2="46" stroke="var(--cb-d-ink)" strokeWidth="2.5" markerEnd={`url(#${uid}-k)`} />
              )}
            </g>
          ))}

          {/* Condenser return loop from Turbine back to Boiler */}
          <path d="M183 114 L183 148 L63 148 L63 118" fill="none" stroke="var(--cb-d-blue)" strokeWidth="2.2" markerEnd={`url(#${uid}-b)`} />
          <rect x="86" y="136" width="76" height="22" rx="5" fill="var(--cb-d-bg)" stroke="var(--cb-d-blue)" strokeWidth="1.2" />
          <text x="124" y="151" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--cb-d-blue)">Condenser</text>

          {/* Note banner */}
          <rect x="218" y="132" width="374" height="48" rx="8" fill="var(--cb-d-teal-soft)" stroke="var(--cb-d-teal)" strokeWidth="1.2" />
          <text x="230" y="151" fontSize="10.8" fontWeight="750" fill="var(--cb-d-teal)">Skip boiler: Wind, Hydro, Waves &amp; Tides spin Stage 2 directly!</text>
          <text x="230" y="169" fontSize="10.8" fontWeight="750" fill="var(--cb-d-red)">No turbine at all: Solar cells turn sunlight straight into electricity.</text>
        </svg>
      );

    case "fusion-vs-fission":
      return (
        <svg viewBox="0 0 600 205" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Left: Nuclear FUSION (Sun) */}
          <rect x="10" y="10" width="284" height="185" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-amber)" strokeWidth="1.8" />
          <text x="152" y="32" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--cb-d-amber)">NUCLEAR FUSION (Powers the Sun)</text>
          <circle cx="58" cy="86" r="14" fill="var(--cb-d-blue)" />
          <text x="58" y="90" textAnchor="middle" fontSize="11" fontWeight="750" fill="#fff">H</text>
          <circle cx="58" cy="126" r="14" fill="var(--cb-d-teal)" />
          <text x="58" y="130" textAnchor="middle" fontSize="11" fontWeight="750" fill="#fff">H</text>
          <line x1="78" y1="90" x2="128" y2="104" stroke="var(--cb-d-amber)" strokeWidth="2.4" markerEnd={`url(#${uid}-a)`} />
          <line x1="78" y1="122" x2="128" y2="110" stroke="var(--cb-d-amber)" strokeWidth="2.4" markerEnd={`url(#${uid}-a)`} />
          <circle cx="158" cy="107" r="22" fill="var(--cb-d-amber)" stroke="var(--cb-d-red)" strokeWidth="2" />
          <text x="158" y="112" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">He</text>
          <line x1="184" y1="107" x2="218" y2="107" stroke="var(--cb-d-red)" strokeWidth="2.8" markerEnd={`url(#${uid}-r)`} />
          <text x="224" y="103" fontSize="12" fontWeight="800" fill="var(--cb-d-red)">HUGE</text>
          <text x="224" y="118" fontSize="12" fontWeight="800" fill="var(--cb-d-red)">ENERGY</text>
          <text x="152" y="164" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--cb-d-ink)">Light hydrogen nuclei JOIN together</text>
          <text x="152" y="180" textAnchor="middle" fontSize="10.5" fill="var(--cb-d-muted)">Still under research on Earth (needs extreme heat)</text>

          {/* Right: Nuclear FISSION (Power Stations) */}
          <rect x="306" y="10" width="284" height="185" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-teal)" strokeWidth="1.8" />
          <text x="448" y="32" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--cb-d-teal)">NUCLEAR FISSION (Power Stations)</text>
          <circle cx="332" cy="107" r="7" fill="var(--cb-d-ink)" />
          <text x="332" y="94" textAnchor="middle" fontSize="10" fill="var(--cb-d-muted)">neutron</text>
          <line x1="341" y1="107" x2="366" y2="107" stroke="var(--cb-d-ink)" strokeWidth="2" markerEnd={`url(#${uid}-k)`} />
          <circle cx="394" cy="107" r="24" fill="var(--cb-d-teal)" stroke="var(--cb-d-ink)" strokeWidth="1.6" />
          <text x="394" y="111" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">U-235</text>
          <line x1="422" y1="98" x2="466" y2="78" stroke="var(--cb-d-teal)" strokeWidth="2.4" markerEnd={`url(#${uid}-t)`} />
          <line x1="422" y1="116" x2="466" y2="134" stroke="var(--cb-d-teal)" strokeWidth="2.4" markerEnd={`url(#${uid}-t)`} />
          <circle cx="490" cy="74" r="15" fill="var(--cb-d-blue)" />
          <circle cx="490" cy="138" r="15" fill="var(--cb-d-blue)" />
          <text x="520" y="103" fontSize="11.5" fontWeight="800" fill="var(--cb-d-red)">HEAT</text>
          <text x="520" y="118" fontSize="11" fontWeight="700" fill="var(--cb-d-muted)">→ steam</text>
          <text x="448" y="164" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--cb-d-ink)">Heavy uranium nucleus SPLITS apart</text>
          <text x="448" y="180" textAnchor="middle" fontSize="10.5" fill="var(--cb-d-muted)">Used in today&rsquo;s stations (zero CO₂, radioactive waste)</text>
        </svg>
      );

    /* ========================= CHAPTER 8 ========================= */
    case "horizontal-push-friction":
      return (
        <svg viewBox="0 0 580 175" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          <line x1="28" y1="118" x2="552" y2="118" stroke="var(--cb-d-ink)" strokeWidth="2.4" />
          {/* Crate at start & end */}
          <rect x="134" y="72" width="66" height="44" rx="5" fill="var(--cb-d-wood)" stroke="var(--cb-d-ink)" strokeWidth="1.6" />
          <text x="167" y="98" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--cb-d-ink)">Crate</text>
          <rect x="404" y="72" width="66" height="44" rx="5" fill="none" stroke="var(--cb-d-muted)" strokeDasharray="5 4" strokeWidth="1.6" />
          <text x="437" y="98" textAnchor="middle" fontSize="11" fill="var(--cb-d-muted)">+5.0 m</text>

          {/* Push right 80 N */}
          <line x1="204" y1="88" x2="294" y2="88" stroke="var(--cb-d-green)" strokeWidth="4.2" markerEnd={`url(#${uid}-g)`} />
          <text x="250" y="76" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--cb-d-green)">Push = 80 N →</text>

          {/* Friction opposing left 20 N */}
          <line x1="132" y1="110" x2="62" y2="110" stroke="var(--cb-d-red)" strokeWidth="3.5" markerEnd={`url(#${uid}-r)`} />
          <text x="96" y="98" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--cb-d-red)">← Friction 20 N</text>

          {/* Distance arrow */}
          <line x1="167" y1="136" x2="437" y2="136" stroke="var(--cb-d-teal)" strokeWidth="2" markerStart={`url(#${uid}-t)`} markerEnd={`url(#${uid}-t)`} />
          <rect x="268" y="125" width="68" height="20" rx="4" fill="var(--cb-d-bg)" />
          <text x="302" y="139" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--cb-d-teal)">d = 5.0 m</text>

          <rect x="28" y="152" width="524" height="20" rx="4" fill="var(--cb-d-teal-soft)" />
          <text x="290" y="166" textAnchor="middle" fontSize="11" fontWeight="750" fontFamily={MONO} fill="var(--cb-d-teal)">
            Push = 400 J  |  Friction = 100 J  |  Net KE gained = (80−20)×5 = 300 J
          </text>
        </svg>
      );

    case "power-compare-visual":
      return (
        <svg viewBox="0 0 600 195" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Left: 2000 W kettle vs 1000 W kettle */}
          <rect x="10" y="10" width="282" height="175" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-amber)" strokeWidth="1.5" />
          <text x="151" y="31" textAnchor="middle" fontSize="12.2" fontWeight="800" fill="var(--cb-d-amber)">Same water: 2000 W vs 1000 W kettle</text>
          {/* 1000 W kettle */}
          <rect x="36" y="56" width="84" height="58" rx="8" fill="var(--cb-d-teal-soft)" stroke="var(--cb-d-teal)" strokeWidth="1.6" />
          <text x="78" y="80" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--cb-d-teal)">1000 W</text>
          <text x="78" y="98" textAnchor="middle" fontSize="10.5" fill="var(--cb-d-muted)">1000 J / s</text>
          <text x="78" y="134" textAnchor="middle" fontSize="12" fontWeight="750" fill="var(--cb-d-ink)">Boils in 120 s</text>
          {/* 2000 W kettle */}
          <rect x="176" y="56" width="90" height="58" rx="8" fill="var(--cb-d-amber-soft)" stroke="var(--cb-d-amber)" strokeWidth="1.8" />
          <text x="221" y="80" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--cb-d-amber)">2000 W</text>
          <text x="221" y="98" textAnchor="middle" fontSize="10.5" fill="var(--cb-d-muted)">2000 J / s</text>
          <text x="221" y="134" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--cb-d-amber)">Boils in 60 s! (2× fast)</text>
          <text x="151" y="168" textAnchor="middle" fontSize="11" fill="var(--cb-d-muted)">Same energy (120 kJ) — twice the rate = 2× power</text>

          {/* Right: Two motors lifting same crate to same roof */}
          <rect x="308" y="10" width="282" height="175" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-teal)" strokeWidth="1.5" />
          <text x="449" y="31" textAnchor="middle" fontSize="12.2" fontWeight="800" fill="var(--cb-d-teal)">Same crate lifted same height (2000 J)</text>
          {/* Motor A */}
          <rect x="350" y="56" width="52" height="36" rx="4" fill="var(--cb-d-wood)" stroke="var(--cb-d-ink)" strokeWidth="1.3" />
          <text x="376" y="78" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--cb-d-ink)">2000 J</text>
          <line x1="376" y1="120" x2="376" y2="96" stroke="var(--cb-d-muted)" strokeWidth="2.5" markerEnd={`url(#${uid}-k)`} />
          <text x="376" y="138" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--cb-d-ink)">Motor A: 10 s</text>
          <text x="376" y="155" textAnchor="middle" fontSize="12" fontWeight="800" fontFamily={MONO} fill="var(--cb-d-teal)">P = 200 W</text>

          {/* Motor B */}
          <rect x="496" y="56" width="52" height="36" rx="4" fill="var(--cb-d-wood)" stroke="var(--cb-d-ink)" strokeWidth="1.3" />
          <text x="522" y="78" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--cb-d-ink)">2000 J</text>
          <line x1="522" y1="120" x2="522" y2="96" stroke="var(--cb-d-green)" strokeWidth="3.2" markerEnd={`url(#${uid}-g)`} />
          <text x="522" y="138" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--cb-d-green)">Motor B: 5 s (½ time)</text>
          <text x="522" y="155" textAnchor="middle" fontSize="12.5" fontWeight="800" fontFamily={MONO} fill="var(--cb-d-green)">P = 400 W (2×!)</text>
          <text x="449" y="176" textAnchor="middle" fontSize="10.5" fill="var(--cb-d-muted)">Same useful work, half the time → double power</text>
        </svg>
      );

    case "steady-speed-power":
      return (
        <svg viewBox="0 0 580 160" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          <line x1="24" y1="108" x2="556" y2="108" stroke="var(--cb-d-ink)" strokeWidth="2.4" />
          {/* Car body */}
          <path d="M210 96 L226 68 L314 68 L344 88 L354 96 Z" fill="var(--cb-d-teal)" stroke="var(--cb-d-ink)" strokeWidth="1.5" />
          <circle cx="242" cy="100" r="11" fill="var(--cb-d-ink)" />
          <circle cx="326" cy="100" r="11" fill="var(--cb-d-ink)" />
          <text x="280" y="88" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fff">v = 25 m/s</text>

          {/* Resistive drag left */}
          <line x1="204" y1="84" x2="106" y2="84" stroke="var(--cb-d-red)" strokeWidth="4" markerEnd={`url(#${uid}-r)`} />
          <text x="152" y="72" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--cb-d-red)">Drag = 800 N</text>

          {/* Driving force right */}
          <line x1="358" y1="84" x2="458" y2="84" stroke="var(--cb-d-green)" strokeWidth="4" markerEnd={`url(#${uid}-g)`} />
          <text x="412" y="72" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--cb-d-green)">Drive F = 800 N</text>

          <text x="290" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--cb-d-teal)">
            Steady speed (constant v): Drive force balances resistive drag
          </text>
          <rect x="74" y="124" width="432" height="24" rx="5" fill="var(--cb-d-teal-soft)" stroke="var(--cb-d-teal)" strokeWidth="1" />
          <text x="290" y="140" textAnchor="middle" fontSize="12" fontWeight="800" fontFamily={MONO} fill="var(--cb-d-teal)">
            P = (F × d) ÷ t = F × v = 800 N × 25 m/s = 20 000 W (20 kW)
          </text>
        </svg>
      );

    case "crane-and-slide":
      return (
        <svg viewBox="0 0 600 225" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Left: Crane lifting 5.0 kN through 20 m (Coursebook Fig. 8.4) */}
          <rect x="8" y="8" width="284" height="209" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-grid)" strokeWidth="1.2" />
          <text x="22" y="29" fontSize="12.5" fontWeight="750" fill="var(--cb-d-teal)">(a) Crane lifting 5.0 kN by 20 m</text>
          {/* Crane boom */}
          <rect x="26" y="46" width="16" height="154" fill="var(--cb-d-amber)" opacity="0.85" />
          <rect x="26" y="46" width="194" height="14" fill="var(--cb-d-amber)" />
          <line x1="180" y1="60" x2="180" y2="112" stroke="var(--cb-d-ink)" strokeWidth="2" />
          {/* Crate lifted */}
          <rect x="160" y="112" width="40" height="32" rx="3" fill="var(--cb-d-wood)" stroke="var(--cb-d-ink)" strokeWidth="1.5" />
          <rect x="160" y="168" width="40" height="30" rx="3" fill="none" stroke="var(--cb-d-muted)" strokeDasharray="4 3" strokeWidth="1.4" />
          <line x1="138" y1="196" x2="138" y2="116" stroke="var(--cb-d-teal)" strokeWidth="2.2" markerEnd={`url(#${uid}-t)`} />
          <text x="128" y="160" textAnchor="end" fontSize="12" fontWeight="750" fill="var(--cb-d-teal)">20 m</text>
          <line x1="214" y1="146" x2="214" y2="112" stroke="var(--cb-d-green)" strokeWidth="3.5" markerEnd={`url(#${uid}-g)`} />
          <text x="224" y="134" fontSize="12" fontWeight="750" fill="var(--cb-d-green)">5.0 kN</text>
          <text x="224" y="149" fontSize="10.5" fill="var(--cb-d-muted)">= 5000 N</text>
          <text x="150" y="209" textAnchor="middle" fontSize="11.5" fontWeight="750" fontFamily={MONO} fill="var(--cb-d-ink)">W = 5000 × 20 = 100 000 J</text>

          {/* Right: Curved slide - vertical h ONLY (Coursebook Fig. 8.5) */}
          <rect x="308" y="8" width="284" height="209" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-grid)" strokeWidth="1.2" />
          <text x="322" y="29" fontSize="12.5" fontWeight="750" fill="var(--cb-d-red)">(b) Gravity uses VERTICAL height h only!</text>
          <line x1="326" y1="186" x2="574" y2="186" stroke="var(--cb-d-ink)" strokeWidth="2" />
          {/* Ladder */}
          <line x1="510" y1="68" x2="510" y2="186" stroke="var(--cb-d-wood)" strokeWidth="4" />
          <line x1="530" y1="68" x2="530" y2="186" stroke="var(--cb-d-wood)" strokeWidth="4" />
          {[88, 108, 128, 148, 168].map((y) => (
            <line key={y} x1="510" y1={y} x2="530" y2={y} stroke="var(--cb-d-wood)" strokeWidth="2.5" />
          ))}
          {/* Curved slide */}
          <path d="M510 68 Q450 116 352 184" fill="none" stroke="var(--cb-d-blue)" strokeWidth="6" strokeLinecap="round" />
          {/* Vertical h bracket */}
          <line x1="552" y1="68" x2="552" y2="184" stroke="var(--cb-d-red)" strokeWidth="2.2" markerStart={`url(#${uid}-r)`} markerEnd={`url(#${uid}-r)`} />
          <text x="562" y="130" fontSize="13.5" fontWeight="800" fill="var(--cb-d-red)">h ✓</text>
          <text x="412" y="108" fontSize="11.5" fontWeight="700" fill="var(--cb-d-muted)" transform="rotate(-33 412 108)">curve length ✗</text>
          <text x="450" y="209" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--cb-d-ink)">Work by gravity = weight × vertical h</text>
        </svg>
      );

    case "ramp-work":
      return (
        <svg viewBox="0 0 580 215" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Ground & Ramp */}
          <line x1="36" y1="176" x2="544" y2="176" stroke="var(--cb-d-ink)" strokeWidth="2.2" />
          <polygon points="86,176 380,176 380,74" fill="var(--cb-d-panel)" stroke="var(--cb-d-ink)" strokeWidth="2" />

          {/* Crate on ramp */}
          <g transform="translate(206, 114) rotate(-19)">
            <rect x="-26" y="-22" width="52" height="42" rx="3" fill="var(--cb-d-wood)" stroke="var(--cb-d-ink)" strokeWidth="1.6" />
            <text x="0" y="4" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--cb-d-ink)">Crate</text>
          </g>
          {/* Push arrow along slope */}
          <line x1="126" y1="142" x2="178" y2="124" stroke="var(--cb-d-green)" strokeWidth="4.2" markerEnd={`url(#${uid}-g)`} />
          <text x="128" y="114" fontSize="12.5" fontWeight="750" fill="var(--cb-d-green)">Push = 200 N</text>

          {/* Weight arrow straight down */}
          <line x1="210" y1="130" x2="210" y2="168" stroke="var(--cb-d-red)" strokeWidth="3.5" markerEnd={`url(#${uid}-r)`} />
          <text x="220" y="164" fontSize="12" fontWeight="750" fill="var(--cb-d-red)">Weight = 400 N</text>

          {/* Ramp length 2.5 m */}
          <text x="266" y="106" fontSize="12" fontWeight="750" fill="var(--cb-d-blue)" transform="rotate(-19 266 106)">slope = 2.5 m</text>
          {/* Vertical height 0.75 m */}
          <line x1="396" y1="76" x2="396" y2="174" stroke="var(--cb-d-teal)" strokeWidth="2" markerStart={`url(#${uid}-t)`} markerEnd={`url(#${uid}-t)`} />
          <text x="406" y="130" fontSize="12" fontWeight="750" fill="var(--cb-d-teal)">0.75 m</text>

          {/* Breakdown box */}
          <rect x="448" y="24" width="124" height="142" rx="8" fill="var(--cb-d-teal-soft)" stroke="var(--cb-d-teal)" strokeWidth="1.4" />
          <text x="510" y="44" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--cb-d-green)">Total push work</text>
          <text x="510" y="60" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily={MONO} fill="var(--cb-d-ink)">200×2.5 = 500 J</text>
          <text x="510" y="88" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--cb-d-teal)">Useful GPE gain</text>
          <text x="510" y="104" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily={MONO} fill="var(--cb-d-ink)">400×0.75 = 300 J</text>
          <text x="510" y="132" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--cb-d-red)">Work vs friction</text>
          <text x="510" y="148" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily={MONO} fill="var(--cb-d-red)">500−300 = 200 J</text>
          <text x="290" y="200" textAnchor="middle" fontSize="11.5" fill="var(--cb-d-muted)">
            Efficiency of ramp = (300 J ÷ 500 J) × 100% = 60%
          </text>
        </svg>
      );

    case "zero-work-cases":
      return (
        <svg viewBox="0 0 600 205" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Case 1: Pushing brick wall (d = 0) */}
          <rect x="8" y="10" width="188" height="185" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-red)" strokeWidth="1.5" />
          <text x="102" y="31" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--cb-d-red)">1. Push wall (d = 0)</text>
          {/* Brick wall */}
          <rect x="132" y="48" width="44" height="96" rx="3" fill="var(--cb-d-red-soft)" stroke="var(--cb-d-red)" strokeWidth="1.6" />
          {[68, 88, 108, 128].map((y) => (
            <line key={y} x1="132" y1={y} x2="176" y2={y} stroke="var(--cb-d-red)" strokeWidth="1" opacity="0.6" />
          ))}
          <text x="154" y="100" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--cb-d-red)">WALL</text>
          {/* Push arrow */}
          <line x1="32" y1="96" x2="122" y2="96" stroke="var(--cb-d-green)" strokeWidth="4" markerEnd={`url(#${uid}-g)`} />
          <text x="74" y="84" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--cb-d-green)">Hard push</text>
          <text x="102" y="164" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--cb-d-ink)">Wall won&rsquo;t budge!</text>
          <text x="102" y="182" textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily={MONO} fill="var(--cb-d-red)">d = 0 → W = 0 J</text>

          {/* Case 2: Carrying backpack horizontally (F ⊥ motion) */}
          <rect x="206" y="10" width="188" height="185" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-red)" strokeWidth="1.5" />
          <text x="300" y="31" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--cb-d-red)">2. Carry bag sideways</text>
          {/* Backpack */}
          <rect x="242" y="84" width="42" height="50" rx="7" fill="var(--cb-d-amber)" stroke="var(--cb-d-ink)" strokeWidth="1.4" />
          <text x="263" y="113" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">Bag</text>
          {/* Upward lifting force */}
          <line x1="263" y1="84" x2="263" y2="44" stroke="var(--cb-d-green)" strokeWidth="3.5" markerEnd={`url(#${uid}-g)`} />
          <text x="272" y="58" fontSize="10.5" fontWeight="800" fill="var(--cb-d-green)">Lift F ↑</text>
          {/* Sideways motion */}
          <line x1="286" y1="109" x2="366" y2="109" stroke="var(--cb-d-teal)" strokeWidth="3.5" markerEnd={`url(#${uid}-t)`} />
          <text x="330" y="127" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--cb-d-teal)">walk →</text>
          {/* 90° corner */}
          <rect x="284" y="96" width="10" height="10" fill="none" stroke="var(--cb-d-red)" strokeWidth="1.5" />
          <text x="300" y="164" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--cb-d-ink)">Lift is 90° to walking</text>
          <text x="300" y="182" textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily={MONO} fill="var(--cb-d-red)">F ⊥ motion → W = 0 J</text>

          {/* Case 3: Satellite in circular orbit */}
          <rect x="404" y="10" width="188" height="185" rx="10" fill="var(--cb-d-panel)" stroke="var(--cb-d-red)" strokeWidth="1.5" />
          <text x="498" y="31" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--cb-d-red)">3. Circular orbit</text>
          <circle cx="498" cy="100" r="44" fill="none" stroke="var(--cb-d-muted)" strokeDasharray="4 4" strokeWidth="1.5" />
          <circle cx="498" cy="100" r="19" fill="var(--cb-d-blue)" />
          <text x="498" y="104" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">Earth</text>
          <rect x="491" y="51" width="14" height="9" rx="2" fill="var(--cb-d-amber)" stroke="var(--cb-d-ink)" strokeWidth="1.1" />
          <line x1="506" y1="55" x2="554" y2="55" stroke="var(--cb-d-teal)" strokeWidth="2.8" markerEnd={`url(#${uid}-t)`} />
          <line x1="498" y1="60" x2="498" y2="79" stroke="var(--cb-d-green)" strokeWidth="2.8" markerEnd={`url(#${uid}-g)`} />
          <rect x="498" y="55" width="8" height="8" fill="none" stroke="var(--cb-d-red)" strokeWidth="1.4" />
          <text x="498" y="164" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--cb-d-ink)">Gravity 90° to orbit</text>
          <text x="498" y="182" textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily={MONO} fill="var(--cb-d-red)">F ⊥ motion → W = 0 J</text>
        </svg>
      );

    case "worked-8-braking":
      return (
        <svg viewBox="0 0 580 155" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Track */}
          <line x1="24" y1="106" x2="556" y2="106" stroke="var(--cb-d-ink)" strokeWidth="3" />
          {/* Moving train left */}
          <rect x="34" y="64" width="124" height="36" rx="8" fill="var(--cb-d-teal)" stroke="var(--cb-d-ink)" strokeWidth="1.5" />
          <text x="96" y="86" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">1.8 × 10⁵ kg</text>
          <line x1="164" y1="82" x2="216" y2="82" stroke="var(--cb-d-teal)" strokeWidth="3.2" markerEnd={`url(#${uid}-t)`} />
          <text x="190" y="72" textAnchor="middle" fontSize="12" fontWeight="750" fill="var(--cb-d-teal)">20 m/s</text>

          {/* Braking force opposing */}
          <line x1="362" y1="82" x2="296" y2="82" stroke="var(--cb-d-red)" strokeWidth="3.8" markerEnd={`url(#${uid}-r)`} />
          <text x="330" y="70" textAnchor="middle" fontSize="12" fontWeight="750" fill="var(--cb-d-red)">F = 1.5 × 10⁵ N</text>

          {/* Stopped train right */}
          <rect x="424" y="64" width="120" height="36" rx="8" fill="var(--cb-d-panel)" stroke="var(--cb-d-muted)" strokeDasharray="5 3" strokeWidth="1.8" />
          <text x="484" y="86" textAnchor="middle" fontSize="12" fontWeight="750" fill="var(--cb-d-muted)">v = 0 m/s (rest)</text>

          {/* Braking distance */}
          <line x1="158" y1="126" x2="424" y2="126" stroke="var(--cb-d-amber)" strokeWidth="2.2" markerStart={`url(#${uid}-a)`} markerEnd={`url(#${uid}-a)`} />
          <rect x="234" y="115" width="114" height="22" rx="4" fill="var(--cb-d-bg)" />
          <text x="291" y="130" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--cb-d-amber)">d = 240 m</text>
          <text x="290" y="34" textAnchor="middle" fontSize="12.5" fontWeight="750" fontFamily={MONO} fill="var(--cb-d-ink)">
            Work by brakes (F × d) = KE lost (½mv² = 3.6 × 10⁷ J)
          </text>
        </svg>
      );

    case "worked-8-lift":
      return (
        <svg viewBox="0 0 580 170" role="img" aria-label={label} className="cb-svg" fontFamily={FONT}>
          <Defs uid={uid} />
          {/* Shaft */}
          <rect x="64" y="18" width="94" height="136" rx="6" fill="var(--cb-d-panel)" stroke="var(--cb-d-grid)" strokeWidth="1.6" />
          <line x1="111" y1="18" x2="111" y2="48" stroke="var(--cb-d-ink)" strokeWidth="2.5" />
          {/* Lift car top */}
          <rect x="80" y="48" width="62" height="44" rx="4" fill="var(--cb-d-teal)" stroke="var(--cb-d-ink)" strokeWidth="1.4" />
          <text x="111" y="74" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">640 kg</text>
          {/* Lift start ghost */}
          <rect x="80" y="112" width="62" height="36" rx="4" fill="none" stroke="var(--cb-d-muted)" strokeDasharray="4 3" strokeWidth="1.4" />
          {/* Height arrow */}
          <line x1="42" y1="148" x2="42" y2="52" stroke="var(--cb-d-green)" strokeWidth="2.5" markerEnd={`url(#${uid}-g)`} />
          <text x="34" y="104" textAnchor="end" fontSize="12.5" fontWeight="800" fill="var(--cb-d-green)">18 m</text>

          {/* Pipeline cards */}
          <rect x="190" y="26" width="174" height="118" rx="8" fill="var(--cb-d-teal-soft)" stroke="var(--cb-d-teal)" strokeWidth="1.3" />
          <text x="204" y="48" fontSize="12" fontWeight="800" fill="var(--cb-d-teal)">1. Useful Work &amp; Power</text>
          <text x="204" y="70" fontSize="11.5" fontFamily={MONO} fill="var(--cb-d-ink)">W = 640×9.8×18</text>
          <text x="204" y="88" fontSize="12" fontWeight="750" fontFamily={MONO} fill="var(--cb-d-teal)">  = 112 896 J</text>
          <text x="204" y="112" fontSize="11.5" fontFamily={MONO} fill="var(--cb-d-ink)">P = 112 896 ÷ 15 s</text>
          <text x="204" y="130" fontSize="12.5" fontWeight="800" fontFamily={MONO} fill="var(--cb-d-green)">  = 7.5 kW useful</text>

          <rect x="382" y="26" width="184" height="118" rx="8" fill="var(--cb-d-amber-soft)" stroke="var(--cb-d-amber)" strokeWidth="1.3" />
          <text x="396" y="48" fontSize="12" fontWeight="800" fill="var(--cb-d-amber)">2. Efficiency Check</text>
          <text x="396" y="72" fontSize="11.5" fill="var(--cb-d-ink)">Input: 12 kW = 12 000 W</text>
          <text x="396" y="94" fontSize="11.5" fontFamily={MONO} fill="var(--cb-d-ink)">Eff = (7526 ÷ 12000)</text>
          <text x="396" y="112" fontSize="11.5" fontFamily={MONO} fill="var(--cb-d-ink)">      × 100%</text>
          <text x="396" y="133" fontSize="13.5" fontWeight="800" fontFamily={MONO} fill="var(--cb-d-red)">    = 63%</text>
        </svg>
      );
  }
}
