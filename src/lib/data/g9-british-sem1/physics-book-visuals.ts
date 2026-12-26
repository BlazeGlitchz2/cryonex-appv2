import type { CoursebookDiagramId } from "@/components/study/CoursebookDiagrams";

export type BookFigure =
  | {
      kind: "photo";
      src: string;
      fallbackDiagramId?: CoursebookDiagramId;
      figure: string;
      caption: string;
      wide?: boolean;
      /** Set true for white-background textbook drawings so dark mode wraps them in a clean paper plate */
      paperFrame?: boolean;
      /** Index of the `explain` paragraph (0-based) this figure appears directly underneath */
      afterParagraph?: number;
    }
  | {
      kind: "diagram";
      diagramId: CoursebookDiagramId;
      figure: string;
      caption: string;
      wide?: boolean;
      afterParagraph?: number;
    };

export interface ChapterBookVisuals {
  hero?: { src: string; alt: string; caption: string; fallbackSrc?: string };
  gettingStarted?: BookFigure | BookFigure[];
  sections: Record<string, BookFigure[]>;
}

/**
 * Authentic Cambridge IGCSE Physics 3rd Edition Coursebook visual library:
 * - Real textbook-style illustrated artwork (`public/study-media/physics/book-art/` + spotless HD
 *   local Coursebook figures in gitignored `public/books/physics-figures/`) for ALL physical scenes,
 *   people, doors, vehicles, levers, springs, power stations, ramps, cranes, and orbits.
 * - Theme-aware vector SVGs (`kind: "diagram"` or `fallbackDiagramId`) reserved strictly for crisp
 *   mathematical graphs, calculation diagrams, and cheat-sheet tables — plus seamless fallback if
 *   local gitignored book figures are absent on remote builds.
 */
export const PHYSICS_BOOK_VISUALS: Record<string, ChapterBookVisuals> = {
  "phys-ch4-moments": {
    hero: {
      src: "/books/physics-figures/ch4_hero.jpg",
      fallbackSrc: "/study-media/physics/book-art/ch4-self-righting-lifeboat.jpg",
      alt: "Slackliner balancing on a tightrope high above a valley, keeping their centre of gravity directly over the line",
      caption: "Turning effects & balance in real life",
    },
    gettingStarted: [
      {
        kind: "photo",
        src: "/study-media/physics/book-art/ch4-door-handle-hinge.jpg",
        figure: "Figure 4.1a",
        caption: "Push near the hinges (left) → barely moves. Push at the far brass handle at 90° (middle) → swings effortlessly! Push straight into the edge toward the hinge (right) → 0 N m turning effect!",
        paperFrame: true,
        wide: true,
      },
      {
        kind: "photo",
        src: "/study-media/physics/book-art/ch4-self-righting-lifeboat.jpg",
        figure: "Figure 4.1b",
        caption: "A self-righting lifeboat carries a heavy steel ballast keel low down in its hull — when waves tilt it sideways, its low centre of gravity creates a righting moment that flips it back upright.",
        paperFrame: true,
        wide: true,
      },
    ],
    sections: {
      "4.1": [
        {
          kind: "photo",
          src: "/books/physics-figures/ch4_41_door.jpg",
          figure: "Figure 4.3",
          caption: "Every turning motion has a pivot (the door hinge): push far from the hinge and at 90° to get the biggest moment.",
          paperFrame: true,
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch4_41_levers.jpg",
          figure: "Figure 4.4",
          caption: "Making use of turning effects: (a) a long crowbar lifting a heavy boulder and (b) a wheelbarrow's long handles both multiply your turning effect.",
          paperFrame: true,
          wide: true,
          afterParagraph: 1,
        },
        {
          kind: "photo",
          src: "/study-media/physics/book-art/ch4-door-handle-hinge.jpg",
          figure: "Figure 4.5",
          caption: "Compare all three pushes: far handle at 90° = maximum moment; pushing straight into the door edge toward the hinge (right) passes through the pivot → d = 0 m → moment = 0 N m!",
          paperFrame: true,
          wide: true,
          afterParagraph: 2,
        },
      ],
      "4.2": [
        {
          kind: "diagram",
          diagramId: "beam-moment",
          figure: "Figure 4.7",
          caption: "Calculating a moment: M = force × perpendicular distance = 40 N × 2.0 m = 80 N m clockwise about the pivot.",
          wide: true,
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch4_42_spanner.jpg",
          fallbackDiagramId: "angled-spanner",
          figure: "Figure 4.8",
          caption: "Perpendicular distance check on an angled spanner: always use the shortest 90° distance from the nut (pivot) to the force's line of action (here 50 cm because the 30 N arrow acts at 90° to the handle!).",
          paperFrame: true,
          wide: true,
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch4_41_seesaw.jpg",
          figure: "Figure 4.9",
          caption: "Balancing a see-saw: anticlockwise moment on the left must equal clockwise moment on the right.",
          paperFrame: true,
          afterParagraph: 1,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch4_42_3children.jpg",
          figure: "Figure 4.10",
          caption: "Two loads on one side: ACW = 500 × 2.0 = 1000 N m; CW = (400 × 1.0) + (300 × 2.0) = 1000 N m — add moments on the same side!",
          paperFrame: true,
          afterParagraph: 1,
        },
        {
          kind: "diagram",
          diagramId: "uniform-ruler-midpoint",
          figure: "Figure 4.11",
          caption: "The hidden uniform-beam weight: a uniform 100 cm metre rule's own weight pulls down at its exact 50 cm midpoint — always subtract the pivot reading (30 cm) to get each distance!",
          wide: true,
          afterParagraph: 2,
        },
        {
          kind: "diagram",
          diagramId: "equilibrium-forces",
          figure: "Figure 4.12",
          caption: "Two conditions for complete equilibrium: upward contact force (1400 N) cancels all downward weights AND total CW moments equal total ACW moments.",
          wide: true,
          afterParagraph: 3,
        },
      ],
      "4.3": [
        {
          kind: "photo",
          src: "/books/physics-figures/ch4_43_cog_shapes.jpg",
          figure: "Figure 4.20",
          caption: "Every object's whole weight acts through one point — its centre of gravity G (even in empty air beneath a table!).",
          paperFrame: true,
          wide: true,
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch4_43_glass.jpg",
          fallbackDiagramId: "tilting-glass",
          figure: "Figure 4.19",
          caption: "Why objects topple: while the vertical weight line from G stays INSIDE the base (middle), weight pulls it back upright; once it falls OUTSIDE the edge (right), it tips over!",
          paperFrame: true,
          wide: true,
          afterParagraph: 1,
        },
        {
          kind: "photo",
          src: "/study-media/physics/book-art/ch4-f1-vs-bus-stability.jpg",
          figure: "Figure 4.22",
          caption: "Formula 1 car (low G + wide wheelbase → vertical weight line stays inside tires even on a steep slope) vs tall narrow double-decker bus (high G → weight line falls outside tire edge and topples!).",
          paperFrame: true,
          wide: true,
          afterParagraph: 2,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch4_43_buses.jpg",
          figure: "Figure 4.23",
          caption: "Real bus tilt test: bus A has a lower centre of gravity (no standing passengers upstairs), so it tilts far further before tipping.",
          paperFrame: true,
          afterParagraph: 2,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch4_43_tightrope.jpg",
          figure: "Figure 4.18",
          caption: "A long pole lets the high-wire walker shift her centre of gravity G right back above the tightrope.",
          afterParagraph: 2,
        },
      ],
    },
  },

  "phys-ch5-matter": {
    hero: {
      src: "/books/physics-figures/ch5_hero.jpg",
      fallbackSrc: "/study-media/physics/book-art/ch5-rubberband-paperclip.jpg",
      alt: "Child holding a colourful stretched helical coil spring",
      caption: "Stretching springs, Hooke's law & deformation (Pressure excluded)",
    },
    gettingStarted: [
      {
        kind: "photo",
        src: "/study-media/physics/book-art/ch5-rubberband-paperclip.jpg",
        figure: "Figure 5.1a",
        caption: "Elastic vs plastic deformation: pull a rubber band and let go → snaps cleanly back to its original loop (elastic). Bend a metal paperclip too far → stays permanently bent out of shape (plastic)!",
        paperFrame: true,
        wide: true,
      },
      {
        kind: "photo",
        src: "/books/physics-figures/ch5_gs_popper.jpg",
        figure: "Figure 5.1b",
        caption: "Coursebook pop-up popper: turning it inside out stores elastic energy; snapping back elastically launches it metres into the air.",
        wide: true,
      },
    ],
    sections: {
      "5.1": [
        {
          kind: "photo",
          src: "/books/physics-figures/ch5_51_deform.jpg",
          figure: "Figure 5.3",
          caption: "Two opposing forces change a solid's size and shape: stretching (tensile), squashing (compressive), bending, or twisting.",
          paperFrame: true,
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch5_51_elastic.jpg",
          figure: "Figure 5.4",
          caption: "Elastic deformation in action: a kicked football squashes and rebounds; a bungee rope stretches and returns to its original length.",
          afterParagraph: 1,
        },
      ],
      "5.2": [
        {
          kind: "photo",
          src: "/books/physics-figures/ch5_52_setup.jpg",
          figure: "Figure 5.6",
          caption: "Always record the resting original length L₀ on a vertical ruler before hanging any weight.",
          paperFrame: true,
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch5_52_steps.jpg",
          figure: "Figure 5.7",
          caption: "Equal extra weights produce equal extra extensions along a straight line — until overloading permanently stretches the final spring!",
          paperFrame: true,
          wide: true,
          afterParagraph: 1,
        },
        {
          kind: "diagram",
          diagramId: "extension-subtract-l0",
          figure: "Figure 5.7b",
          caption: "Just like height growth (156 − 150 = 6 cm): always subtract L₀ first to get extension x = L − L₀, and convert mass in grams to load F = mg!",
          wide: true,
          afterParagraph: 2,
        },
      ],
      "5.3": [
        {
          kind: "photo",
          src: "/study-media/physics/book-art/ch5-car-vs-pen-spring.jpg",
          figure: "Figure 5.8a",
          caption: "Spring constant k measures stiffness: a heavy car suspension coil needs thousands of newtons per metre (huge k), while a tiny click-pen spring squashes easily between fingertips (tiny k)!",
          paperFrame: true,
          wide: true,
          afterParagraph: 0,
        },
        {
          kind: "diagram",
          diagramId: "load-extension-graph",
          figure: "Figure 5.8b",
          caption: "Hooke's law on a Load–Extension graph: a straight line through (0, 0) up to the limit of proportionality. Steeper line = stiffer spring (larger k)!",
          wide: true,
          afterParagraph: 1,
        },
        {
          kind: "diagram",
          diagramId: "elastic-vs-plastic-unload",
          figure: "Figure 5.9",
          caption: "(a) The exact bend point is the limit of proportionality. (b) Unloading after over-stretching leaves a permanent stretch (does not return to 0).",
          wide: true,
          afterParagraph: 2,
        },
      ],
    },
  },

  "phys-ch6-energy": {
    hero: {
      src: "/books/physics-figures/ch6_hero.jpg",
      fallbackSrc: "/study-media/physics/book-art/ch6-energy-rollercoaster.jpg",
      alt: "Stretched wooden slingshot storing elastic potential energy before launch",
      caption: "Energy stores, transfer pathways, conservation & efficiency",
    },
    gettingStarted: [
      {
        kind: "photo",
        src: "/study-media/physics/book-art/ch6-bouncing-ball-drop.jpg",
        figure: "Figure 6.1a",
        caption: "Follow a dropped ball: held high (GPE) → falling fast (KE) → squashed on the floor (elastic strain + warmth/sound) → rebounds lower because some energy transferred to the surroundings!",
        paperFrame: true,
        wide: true,
      },
      {
        kind: "diagram",
        diagramId: "energy-bank-accounts",
        figure: "Figure 6.1b",
        caption: "Energy works like cash moving between bank accounts: GPE 100 J → KE 100 J → Thermal 100 J — total energy NEVER vanishes!",
        wide: true,
      },
    ],
    sections: {
      "6.1": [
        {
          kind: "photo",
          src: "/books/physics-figures/ch6_61_runner.jpg",
          figure: "Figure 6.2",
          caption: "Sprinting transfers chemical energy stored in muscles into kinetic energy + thermal (heat) energy.",
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch6_61_catapult.jpg",
          figure: "Figure 6.7",
          caption: "Pulling back a catapult stores elastic (strain) energy → kinetic energy when released → GPE as the stone rises!",
          afterParagraph: 0,
        },
        {
          kind: "diagram",
          diagramId: "energy-stores-map",
          figure: "Table 6.1 Visual",
          caption: "Cambridge 0625 complete cheat-sheet: memorise the 7 Energy Stores (blue) and never confuse them with the 4 Transfer Pathways (green)!",
          wide: true,
          afterParagraph: 1,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch6_61_chemical.jpg",
          figure: "Figure 6.4",
          caption: "Food, fuel, and batteries all store energy in chemical stores.",
          afterParagraph: 2,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch6_61_light.jpg",
          figure: "Figure 6.3",
          caption: "A desk lamp transfers energy electrically into light waves (useful pathway) and heating (wasted pathway).",
          afterParagraph: 2,
        },
      ],
      "6.2": [
        {
          kind: "photo",
          src: "/books/physics-figures/ch6_62_torch_flow.jpg",
          fallbackDiagramId: "torch-energy-flow",
          figure: "Figure 6.9",
          caption: "Coursebook torch energy flow diagram: blue boxes = Energy STORES; green boxes = Transfer PATHWAYS moving energy between them.",
          paperFrame: true,
          wide: true,
          afterParagraph: 2,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch6_gs_objects.jpg",
          figure: "Figure 6.1c",
          caption: "Practice naming starting store → transfer pathway → final store for each everyday device.",
          paperFrame: true,
          wide: true,
          afterParagraph: 2,
        },
      ],
      "6.3": [
        {
          kind: "photo",
          src: "/study-media/physics/book-art/ch6-energy-rollercoaster.jpg",
          figure: "Figure 6.11",
          caption: "Conservation & dissipation on a roller coaster: GPE at the tall peak → KE at the deep dip → warm wheel friction dissipates energy to the surroundings so the next hill must be lower.",
          wide: true,
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch6_63_rocket_photo.jpg",
          figure: "Figure 6.12",
          caption: "A launching rocket converts chemical energy in fuel into kinetic energy, GPE, and huge thermal + sound dissipation.",
          afterParagraph: 1,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch6_63_rocket_sankey.jpg",
          fallbackDiagramId: "rocket-sankey",
          figure: "Figure 6.13",
          caption: "Coursebook Sankey diagram for the rocket: outgoing arrow widths add up to the incoming chemical fuel width.",
          paperFrame: true,
          afterParagraph: 1,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch6_63_lamps_sankey.jpg",
          fallbackDiagramId: "lamps-sankey",
          figure: "Figure 6.16",
          caption: "Coursebook Sankey comparison for two lamps making the SAME 15 J of light: the energy-efficient lamp needs only 25 J (60% efficient), while the filament lamp needs 100 J (15% efficient)!",
          paperFrame: true,
          wide: true,
          afterParagraph: 2,
        },
      ],
      "6.4": [
        {
          kind: "photo",
          src: "/books/physics-figures/ch6_64_moon.jpg",
          figure: "Figure 6.18",
          caption: "On the Moon, gravitational field strength g is ~6× weaker than on Earth (1.6 N/kg vs 9.8 N/kg), so lifting the same mass adds less ΔEₚ.",
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch6_64_gpe.jpg",
          fallbackDiagramId: "gpe-and-ke",
          figure: "Figure 6.19",
          caption: "Coursebook GPE visual: lifting a 40 N box 1 m adds 40 J; lifting it 2.5 m adds 100 J — only vertical height Δh matters!",
          paperFrame: true,
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch6_64_polevaulter.jpg",
          figure: "Figure 6.20",
          caption: "Coursebook height trick: by arching over the bar, the pole-vaulter raises his body over the bar while his centre of gravity stays lower — GPE depends strictly on the vertical height change Δh of G!",
          paperFrame: true,
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/study-media/physics/book-art/ch6-midair-diver.jpg",
          figure: "Figure 6.20b",
          caption: "10 m platform dive in action: when a diver is 4.0 m above the water, she has fallen Δh = 10 − 4.0 = 6.0 m — always use the height FALLEN (6.0 m) in ΔEₚ = mgΔh!",
          wide: true,
          afterParagraph: 1,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch6_64_ke_curve.jpg",
          fallbackDiagramId: "gpe-and-ke",
          figure: "Figure 6.21",
          caption: "Coursebook KE vs Speed curve (2000 kg van): 10 m/s → 100 kJ; double speed to 20 m/s → 400 kJ (4× bigger!); triple speed to 30 m/s → 900 kJ (9× bigger!) because Eₖ = ½mv².",
          paperFrame: true,
          wide: true,
          afterParagraph: 2,
        },
        {
          kind: "diagram",
          diagramId: "heavy-light-drop-drag",
          figure: "Figure 6.22",
          caption: "Left: with no air resistance, mass cancels out so a 5 kg ball and 1 kg ball land at the EXACT same speed v = √(2gh). Right: with air resistance, thermal dissipation makes actual speed lower.",
          wide: true,
          afterParagraph: 4,
        },
        {
          kind: "photo",
          src: "/study-media/physics/book-art/ch6-downhill-skier.jpg",
          figure: "Figure 6.23",
          caption: "Olympic downhill skier tucked to cut air resistance: even with a sleek tuck, snow friction + air drag still transfer part of the lost GPE into thermal energy (Thermal = ΔEₚ − Eₖ)!",
          wide: true,
          afterParagraph: 5,
        },
      ],
    },
  },

  "phys-ch7-resources": {
    hero: {
      src: "/books/physics-figures/ch7_71_wind.jpg",
      fallbackSrc: "/study-media/physics/book-art/ch7-renewable-panorama.jpg",
      alt: "Row of large wind turbines alongside a highway generating renewable electricity",
      caption: "Energy resources, power stations & energy from the Sun",
    },
    gettingStarted: {
      kind: "photo",
      src: "/study-media/physics/book-art/ch7-renewable-panorama.jpg",
      figure: "Figure 7.1",
      caption: "Trace every source in this landscape: Sun drives Hydro (rain), Solar panels, and Wind — while deep underground Geothermal hot rocks and the Moon-driven Tidal barrage do NOT come from sunlight!",
      wide: true,
    },
    sections: {
      "7.1": [
        {
          kind: "diagram",
          diagramId: "world-energy-pie",
          figure: "Figure 7.3",
          caption: "Global energy mix: ~85% still comes from finite fossil fuels (oil 34%, coal 27%, gas 24%), while hydro, nuclear, wind & solar make up the remaining 15%.",
          wide: true,
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch7_71_station.jpg",
          fallbackDiagramId: "thermal-power-station",
          figure: "Figure 7.9",
          caption: "Coursebook thermal power station cutaway: Fuel heats water in the Boiler → high-pressure Steam spins the Turbine → Generator makes electricity → Transformer steps up voltage for transmission lines.",
          paperFrame: true,
          wide: true,
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch7_71_coal.jpg",
          figure: "Figure 7.7",
          caption: "Coal (fossil fuel): reliable high-density chemical store, but non-renewable and emits CO₂ causing global warming.",
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch7_71_nuclear.jpg",
          figure: "Figure 7.8",
          caption: "Nuclear fission station: reliable, huge output, zero CO₂ during operation — but non-renewable uranium & hazardous radioactive waste.",
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch7_71_hydro.jpg",
          figure: "Figure 7.7b",
          caption: "Group 2 Direct fluid turbine — Hydroelectric dam (Itaipu): GPE of raised river water turns water turbines directly with fast on-demand startup.",
          afterParagraph: 1,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch7_71_solar.jpg",
          figure: "Figure 7.5",
          caption: "Group 3 Direct solar — Solar photovoltaic cells convert sunlight directly into electricity with zero boiler, zero turbine, and zero direct CO₂.",
          afterParagraph: 2,
        },
      ],
      "7.2": [
        {
          kind: "diagram",
          diagramId: "sun-origin-map",
          figure: "Figure 7.10 Summary",
          caption: "Exam cheat map: almost EVERY resource traces back to nuclear fusion in the Sun — ONLY Geothermal, Tidal (Moon), and Nuclear ('GeT Nuclear') do not!",
          wide: true,
          afterParagraph: 0,
        },
        {
          kind: "diagram",
          diagramId: "fusion-vs-fission",
          figure: "Figure 7.11 Diagram",
          caption: "Never mix these two up: the Sun releases energy by FUSION (joining light H nuclei); Earth's current stations use FISSION (splitting heavy U-235 nuclei).",
          wide: true,
          afterParagraph: 2,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch7_72_fusion.jpg",
          figure: "Figure 7.11",
          caption: "Inside an experimental tokamak fusion reactor: intense magnetic fields try to hold ultra-hot hydrogen plasma without melting the walls.",
          wide: true,
          afterParagraph: 2,
        },
      ],
    },
  },

  "phys-ch8-workpower": {
    hero: {
      src: "/books/physics-figures/ch8_hero.jpg",
      fallbackSrc: "/study-media/physics/book-art/ch8-work-vs-power-stairs.jpg",
      alt: "Tall orange port crane lifting a heavy shipping container vertically into the sky",
      caption: "Mechanical work done, ramps, braking & power",
    },
    gettingStarted: {
      kind: "photo",
      src: "/study-media/physics/book-art/ch8-work-vs-power-stairs.jpg",
      figure: "Figure 8.1",
      caption: "Walk slowly (10 s) vs sprint (5 s) up the exact same stairs: BOTH do the EXACT SAME work against gravity (mgh), but sprinting develops TWICE the power (P = W ÷ t)!",
      wide: true,
    },
    sections: {
      "8.1": [
        {
          kind: "photo",
          src: "/books/physics-figures/ch8_81_lift.jpg",
          figure: "Figure 8.2",
          caption: "Lifting a crate does work against gravity because the pulling force points upward AND the crate moves upward.",
          paperFrame: true,
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch8_81_examples.jpg",
          figure: "Figure 8.3",
          caption: "Work done = Energy transferred: pushing a trolley (gains KE), gravity pulling a falling apple (GPE → KE), and brakes slowing a bike (KE → thermal).",
          paperFrame: true,
          wide: true,
          afterParagraph: 1,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch8_82_chair.jpg",
          fallbackDiagramId: "zero-work-cases",
          figure: "Figure 8.6",
          caption: "Zero work #1 (d = 0 m): sitting still on a chair or pushing an immovable brick wall involves forces, yet zero distance is moved → W = 0 J!",
          paperFrame: true,
          afterParagraph: 2,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch8_82_orbit.jpg",
          figure: "Figure 8.7",
          caption: "Zero work #2 (force at 90° to motion): gravity pulls an orbiting satellite inward at 90° to its circular path — just like carrying a backpack sideways across a flat floor → W = 0 J!",
          paperFrame: true,
          afterParagraph: 2,
        },
      ],
      "8.2": [
        {
          kind: "diagram",
          diagramId: "horizontal-push-friction",
          figure: "Figure 8.3b",
          caption: "Horizontal push with opposing friction: total push work = 80 × 5 = 400 J, work against friction = 20 × 5 = 100 J (thermal), net work = (80 − 20) × 5 = 300 J gained as kinetic energy!",
          wide: true,
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch8_82_crane.jpg",
          fallbackDiagramId: "crane-and-slide",
          figure: "Figure 8.4",
          caption: "Coursebook crane lifting 5.0 kN (= 5000 N) vertically through 20 m: W = 5000 × 20 = 100 000 J (100 kJ).",
          paperFrame: true,
          afterParagraph: 1,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch8_82_slide.jpg",
          figure: "Figure 8.5",
          caption: "Coursebook curved slide: work done by gravity uses ONLY the vertical height drop h — NEVER the curved slide length!",
          paperFrame: true,
          afterParagraph: 1,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch8_84_braking.jpg",
          figure: "Figure 8.13",
          caption: "Emergency braking converts ½mv² into thermal energy via F × d: doubling speed quadruples braking distance!",
          afterParagraph: 2,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch8_82_ramp.jpg",
          fallbackDiagramId: "ramp-work",
          figure: "Figure 8.8",
          caption: "Coursebook inclined ramp: pushing 200 N along 2.5 m does 500 J total work → 300 J useful GPE gained (400 N × 0.75 m) + 200 J work against friction (60% efficient)!",
          paperFrame: true,
          wide: true,
          afterParagraph: 3,
        },
      ],
      "8.3": [
        {
          kind: "photo",
          src: "/study-media/physics/book-art/ch8-kettles-power.jpg",
          figure: "Figure 8.9",
          caption: "Power = speed of transferring energy: a 2000 W kettle (right) delivers 2000 J every second and boils the exact same water in half the time of a 1000 W kettle (left)!",
          paperFrame: true,
          wide: true,
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch8_83_gym.jpg",
          figure: "Figure 8.10",
          caption: "Fast working in the gym: lifting a heavier weight OR lifting the exact same weight faster both increase power.",
          wide: true,
          afterParagraph: 1,
        },
      ],
      "8.4": [
        {
          kind: "photo",
          src: "/books/physics-figures/ch8_84_gymnast.jpg",
          figure: "Figure 8.11",
          caption: "Holding an 'iron cross' motionless tires muscles chemically, yet distance moved = 0 m → mechanical work done = 0 J!",
          afterParagraph: 0,
        },
        {
          kind: "photo",
          src: "/books/physics-figures/ch8_84_horsepower.jpg",
          figure: "Figure 8.12",
          caption: "James Watt defined power as work done per second: 1 watt = 1 J/s (1 kW = 1000 W, 1 MW = 1 000 000 W).",
          paperFrame: true,
          afterParagraph: 1,
        },
        {
          kind: "diagram",
          diagramId: "steady-speed-power",
          figure: "Figure 8.14",
          caption: "Steady-speed power shortcut (P = F × v): at constant 25 m/s against 800 N of air resistance, useful engine power = 800 × 25 = 20 000 W (20 kW)!",
          wide: true,
          afterParagraph: 2,
        },
      ],
    },
  },
};
