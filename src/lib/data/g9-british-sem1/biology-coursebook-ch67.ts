import type { BioChapterGuide } from "./biology-coursebook-types";

export const BIOLOGY_CH6_AND_CH7: Record<string, BioChapterGuide> = {
  "bio-ch6-plant": {
    id: "bio-ch6-plant",
    chapterNumber: 6,
    title: "Plant nutrition",
    pages: "p. 98–116",
    syllabusCode: "6.1 – 6.2",
    studyMinutes: 45,
    chapterAudioScript:
      "Chapter 6: Plant nutrition. Unlike animals, plants build their own food from simple inorganic raw materials through photosynthesis: carbon dioxide plus water gives glucose plus oxygen, in the presence of light and chlorophyll. In balanced chemical symbols, six C O two plus six H two O gives C six H twelve O six plus six O two. Green chlorophyll inside chloroplasts transfers light energy into chemical energy inside glucose. Plants use that glucose in five ways: respiration for energy, insoluble starch for storage, cellulose to build tough cell walls, sucrose for transport through phloem, and nectar to attract pollinating insects. Plants also absorb two vital soil mineral ions: nitrate ions to make amino acids and proteins for growth, and magnesium ions to build chlorophyll — without magnesium, leaves turn yellow. Inside a leaf cross-section, light passes straight through the waxy cuticle and transparent upper epidermis into tightly packed palisade mesophyll cells loaded with chloroplasts. Below them, spongy mesophyll air spaces speed carbon dioxide diffusion from stomata guarded by guard cells, while vascular bundles bring water through xylem and export sucrose through phloem. Finally, light intensity, carbon dioxide concentration, and temperature act as limiting factors: wherever a graph climbs upward, the x-axis factor is limiting; wherever the curve levels off flat, a different factor has become limiting!",
    coreObjectives: [
      "Describe photosynthesis as the synthesis of carbohydrates from raw materials using light energy, and state the word equation: carbon dioxide + water → glucose + oxygen",
      "State that chlorophyll in chloroplasts transfers light energy into chemical energy for making carbohydrates",
      "Outline the 5 uses/storage of carbohydrates: starch (energy store), cellulose (cell walls), glucose (respiration), sucrose (transport in phloem), and nectar (attract insects)",
      "Explain the importance of nitrate ions (making amino acids/proteins) and magnesium ions (making chlorophyll)",
      "Identify all 10 structures in a dicot leaf cross-section and explain how each adapts the leaf for photosynthesis",
      "Investigate the necessity for chlorophyll, light, and CO₂ using the starch test, and investigate light/CO₂/temperature effects on aquatic plants",
    ],
    extendedObjectives: [
      "State the balanced chemical equation for photosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
      "Use hydrogencarbonate indicator to interpret gas exchange in aquatic plants under light and dark conditions (purple = low CO₂, red = balanced, yellow = high CO₂)",
      "Identify and explain limiting factors of photosynthesis in varying environmental conditions (including reading multi-curve light, CO₂, and temperature graphs)",
    ],
    gettingStarted: {
      hookTitle: "A forest is a silent solar-powered carbohydrate factory — how does a leaf turn thin air and rain into wood and sugar?",
      story:
        "Every calorie in the bread, fruit, and vegetables you eat — and every breath of oxygen in your lungs — was manufactured inside microscopic green discs called **chloroplasts**. Using nothing more than invisible **carbon dioxide** from the air, **water** pulled up from soil roots, and **sunlight** trapped by **chlorophyll**, a single leaf builds glucose, powers its own respiration, spins cellulose cell walls, and stores insoluble starch grains underground in potatoes!",
      takeaway:
        "Chapter 6 has three clear pillars: (1) The equation + 5 fates of glucose + Nitrate/Magnesium ions, (2) Leaf cross-section anatomy (every layer's exact job), and (3) Reading limiting-factor graphs & hydrogencarbonate indicator colours.",
    },
    sections: [
      {
        section: "6.1",
        title: "Making carbohydrates using light energy",
        audioScript:
          "Section 6.1: Making carbohydrates using light energy. Photosynthesis is the process by which plants synthesise carbohydrates from raw materials using energy from light. Memorise both equations cold. Word equation: carbon dioxide plus water gives glucose plus oxygen, in the presence of light and chlorophyll. Balanced chemical equation for Extended: six C O two plus six H two O gives C six H twelve O six plus six O two. Notice the energy transfer: green chlorophyll inside chloroplasts absorbs light energy and transfers it into chemical energy stored in glucose. Once a leaf makes glucose, what happens to it? Remember all five fates: first, glucose is used in respiration to release energy; second, it is joined into insoluble starch as an energy store so it does not upset osmosis; third, it builds straight cellulose chains for strong cell walls; fourth, it is converted into sucrose for transport through phloem tubes to roots and fruits; and fifth, flowers turn it into sweet nectar to attract pollinating insects. Plants also combine glucose with mineral ions absorbed from soil water: nitrate ions supply nitrogen to make amino acids and proteins for healthy growth, and magnesium ions are needed to make green chlorophyll — so magnesium deficiency causes yellow leaves.",
        easyHook:
          "Count the atoms in `6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂`: just slap a **6** in front of every small molecule (`CO₂`, `H₂O`, `O₂`) and leave big glucose (`C₆H₁₂O₆`) as **1** — instant perfection!",
        analogy:
          "Think of a chloroplast as a solar-powered bakery: sunlight is the electricity, carbon dioxide and water are flour and tap water, glucose is fresh bread, and starch is sliced bread sealed in the freezer so it stays put without dissolving.",
        markSchemeTraps: [
          {
            wrong: "Chlorophyll makes energy for photosynthesis.",
            right: "Chlorophyll transfers energy from light into chemical energy in carbohydrates (glucose).",
            why: "Energy cannot be created; Cambridge mark schemes require the exact phrase 'transfers light energy into chemical energy'.",
          },
          {
            wrong: "Plants only carry out photosynthesis in the day and only respire at night.",
            right: "Plants respire continuously 24 hours a day, and in bright light the rate of photosynthesis exceeds respiration.",
            why: "Living plant cells always need ATP from respiration; net gas exchange simply reverses in sunlight.",
          },
          {
            wrong: "Nitrate ions are needed to make chlorophyll.",
            right: "Nitrate ions are needed to make amino acids (for proteins); magnesium ions are needed to make chlorophyll.",
            why: "Swapping NO₃⁻ and Mg²⁺ is one of the most frequent 1-mark losses on Paper 2 and Paper 4.",
          },
        ],
        stepChain: {
          title: "From Sunlight to Stored Plant Food in 4 Clear Steps",
          steps: [
            { label: "1. Raw materials arrive", detail: "CO₂ diffuses in through open stomata; water is pulled up from soil roots through xylem vessels." },
            { label: "2. Light energy captured", detail: "Green chlorophyll inside chloroplasts transfers light energy into chemical energy inside glucose (C₆H₁₂O₆) + releases O₂." },
            { label: "3. 5 Fates of Glucose", detail: "Respired for energy (24/7!), stored as insoluble starch, built into cellulose cell walls, shipped in phloem as sucrose, or turned into flower nectar." },
            { label: "4. Mineral ions upgrade it", detail: "Nitrate ions (NO₃⁻) → amino acids/proteins (growth); Magnesium ions (Mg²⁺) → green chlorophyll." },
          ],
        },
        reactionCards: [
          {
            title: "Photosynthesis Equations (Word + Balanced Extended)",
            words: "carbon dioxide + water —(light & chlorophyll)→ glucose + oxygen",
            latex: "$$6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{light, chlorophyll}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$$",
            decoder: [
              "**6CO₂ (carbon dioxide):** diffuses into the leaf from air through open **stomata**.",
              "**6H₂O (water):** absorbed by root hairs and delivered up to the leaf through **xylem vessels**.",
              "**Chlorophyll (inside chloroplasts):** green pigment that **transfers energy from light into chemical energy** inside glucose.",
              "**C₆H₁₂O₆ (glucose):** the primary carbohydrate built (6 carbons, 12 hydrogens, 6 oxygens).",
              "**6O₂ (oxygen):** released as a by-product — partly used in plant respiration, excess diffuses out through stomata.",
            ],
            whyItMatters:
              "Every single plant cell still carries out **respiration 24 hours a day** (day AND night) — photosynthesis simply runs much faster than respiration in bright light!",
            tinyExample:
              "Atom balance check: Left = 6 C, 12 H, 18 O. Right = 6 C, 12 H, (6 + 12 = 18) O. Perfectly balanced!",
          },
        ],
        subheadings: {
          0: "Chlorophyll, energy transfer & the balanced equation",
          1: "The 5 fates of glucose made in photosynthesis",
          2: "Mineral ions: Nitrate (NO₃⁻) vs Magnesium (Mg²⁺)",
        },
        explain: [
          "**Photosynthesis** is the process by which plants **synthesise carbohydrates from raw materials using energy from light**. Inside green plant cells sit tiny organelles called **chloroplasts**, packed with the green pigment **chlorophyll**. In Cambridge mark schemes, describe chlorophyll's job with exact energy language: **chlorophyll transfers energy from light into energy in chemicals (glucose)** for the synthesis of carbohydrates. Never say chlorophyll 'makes' energy — energy is transferred, never created!",
          "A leaf makes far more **glucose** on a sunny afternoon than it can use immediately, so plants convert glucose into **five essential products** (learn all 5!): **(1) Respiration** — glucose is broken down inside cells to release energy; **(2) Starch** — an **insoluble** energy store inside chloroplasts and tubers (insoluble means it stays put and does NOT affect cell water potential/osmosis!); **(3) Cellulose** — tough straight glucose chains that build plant **cell walls**; **(4) Sucrose** — soluble sugar transported through **phloem** vessels to growing roots, seeds, and fruits; **(5) Nectar** — sweet solution in flowers that attracts insects for pollination.",
          "Glucose contains only **C, H, and O** — so to build proteins and fresh chlorophyll, plants must absorb **mineral ions** from soil water via their roots (often by active transport). Two mineral ions are tested constantly on Cambridge 0610: **(1) Nitrate ions (`NO₃⁻`)** supply nitrogen to make **amino acids**, which link into **proteins** — without nitrate, growth is severely **stunted** (small weak stems and small leaves). **(2) Magnesium ions (`Mg²⁺`)** are an essential building block of **chlorophyll** — without magnesium, the plant cannot build green pigment, so leaves turn **yellow** (chlorosis, Figure 6.7) and photosynthesise slowly!",
        ],
        comparisonTable: {
          title: "Mineral Ions & Carbohydrate Fates · Zero-Confusion Exam Table",
          headers: ["Substance", "Role in the Plant", "Why / Deficiency Symptom"],
          rows: [
            ["Starch", "Energy store inside cells (e.g. leaves, potato tubers)", "Insoluble in water → does not dissolve away or upset osmosis"],
            ["Sucrose", "Transported in phloem vessels", "Soluble, less reactive sugar moved from leaves to roots/fruits"],
            ["Cellulose", "Builds plant cell walls", "Strong straight chains give structural support and prevent bursting"],
            ["Nitrate ions (NO₃⁻)", "Used to make amino acids → proteins", "Deficiency → stunted growth (cannot make enzymes & new cell proteins)"],
            ["Magnesium ions (Mg²⁺)", "Used to make chlorophyll", "Deficiency → yellow leaves (chlorosis) → less light absorbed → poor growth"],
          ],
        },
        keyWords: [
          { term: "Photosynthesis", meaning: "Process by which plants synthesise carbohydrates from raw materials (CO₂ and H₂O) using light energy." },
          { term: "Chlorophyll", meaning: "Green pigment inside chloroplasts that transfers light energy into chemical energy in carbohydrates." },
          { term: "Sucrose", meaning: "Soluble sugar used to transport carbohydrates through phloem to other parts of the plant." },
          { term: "Nitrate ions (NO₃⁻)", meaning: "Mineral ions absorbed from soil needed to make amino acids and proteins." },
          { term: "Magnesium ions (Mg²⁺)", meaning: "Mineral ions absorbed from soil needed to make chlorophyll." },
        ],
        quickQuestions: [
          {
            q: "1. Why do plants store carbohydrates as starch rather than glucose, yet transport them in phloem as sucrose?",
            a: "Starch is **insoluble**, so it stays inside storage cells without changing water potential / upsetting osmosis. Sucrose must be **soluble** so it can dissolve in sap and flow through phloem tubes.",
          },
          {
            q: "2. A tomato plant has stunted stems and pale yellow leaves. Name BOTH missing mineral ions and explain each symptom.",
            a: "Lack of **nitrate ions** reduces amino acid & protein synthesis → stunted growth. Lack of **magnesium ions** reduces chlorophyll production → yellow leaves (chlorosis).",
          },
        ],
        examTip:
          "NEVER mix up the two ions! Memory hook: **N**itrate = ami**N**o acids/protei**N** (growth); **M**agnesium = **M**akes green chlorophyll (yellow leaves if missing).",
      },
      {
        section: "6.2",
        title: "Leaves: Structure & adaptations",
        audioScript:
          "Section 6.2: Leaves — structure and adaptations. A leaf is a flat solar collector designed to maximise light capture while shortening gas diffusion paths. Externally, a leaf has a large surface area to absorb as much sunlight as possible, and it is very thin so carbon dioxide diffuses quickly across to every photosynthesising cell. Now trace a dicot leaf cross-section from top to bottom. First, the waxy cuticle on top is transparent and waterproof, cutting water loss by evaporation while letting sunlight pass straight through. Second, the upper epidermis is a single layer of tightly packed transparent cells with no chloroplasts, protecting the leaf while letting light reach the layer beneath. Third, the palisade mesophyll sits directly below the upper epidermis — tall, tightly packed vertical cells crammed with chloroplasts to capture maximum sunlight. Fourth, the spongy mesophyll has loosely packed round cells separated by large interconnected air spaces so carbon dioxide diffuses rapidly from open stomata to every cell. Fifth, the vascular bundle forms veins: xylem vessels bring water and mineral ions up from the roots, and phloem tubes carry sucrose away. Finally, the lower epidermis contains tiny pores called stomata, each flanked by two guard cells that contain chloroplasts and open or close the pore to balance carbon dioxide entry against water loss.",
        easyHook:
          "Read a leaf cross-section like a 5-storey greenhouse building: waterproof glass roof (cuticle + upper epidermis) → solar-panel penthouse (palisade) → airy hallway for CO₂ (spongy) → water & sugar pipes (xylem & phloem) → smart doors underneath (stomata + guard cells)!",
        analogy:
          "Picture a leaf as a flat solar greenhouse: a clear glass roof keeps rain from evaporating out, solar panels sit right under the roof, open corridors below let CO₂ breeze in through smart bottom vents, and plumbing pipes bring water in and carry sugar out.",
        markSchemeTraps: [
          {
            wrong: "Upper epidermis cells have lots of chloroplasts to absorb light.",
            right: "Upper epidermis cells are transparent and contain NO chloroplasts so sunlight passes straight down to the palisade mesophyll.",
            why: "Only guard cells in the epidermis contain chloroplasts; regular epidermal cells must stay clear like glass.",
          },
          {
            wrong: "Palisade mesophyll is adapted because it has chloroplasts.",
            right: "Palisade cells are tightly packed near the upper surface with many chloroplasts to absorb maximum light energy.",
            why: "Cambridge 'Explain how adapted' questions award marks for linking each structural feature to its functional benefit.",
          },
        ],
        stepChain: {
          title: "Trace Light, Water & CO₂ Meeting Inside One Leaf",
          steps: [
            { label: "Top roof (Cuticle + Upper Epidermis)", detail: "Waterproof & completely transparent (ZERO chloroplasts!) so sunlight shoots straight through without drying out the leaf." },
            { label: "Solar floor (Palisade Mesophyll)", detail: "Tall tightly packed vertical cells loaded with chloroplasts right near the sunlit top — main photosynthesis factory." },
            { label: "Air highway (Stomata + Spongy Mesophyll)", detail: "CO₂ diffuses through guard-cell-controlled stomata into big spongy air spaces, then straight into moist mesophyll cells." },
            { label: "Plumbing (Vascular Bundle)", detail: "Xylem on top delivers water by osmosis; phloem underneath exports sucrose away to roots, stems, and fruits." },
          ],
        },
        subheadings: {
          0: "External shape: broad surface area + wafer-thin blade",
          1: "Internal leaf cross-section (TS): all 10 Cambridge exam layers top-to-bottom",
          2: "Micrographs & spotting guard cells vs regular epidermis",
          3: "Tracing how CO₂, water & light meet inside one palisade chloroplast",
        },
        explain: [
          "Before cutting a leaf open, look at its **external adaptations** (a favourite 2–4 mark Core question!). Most leaves have **(1) a large, broad surface area** (the lamina) so they intercept the maximum amount of sunlight and expose plenty of stomata for CO₂ entry, and **(2) they are very thin**, which gives a **short diffusion distance** so carbon dioxide reaches internal mesophyll cells rapidly and light penetrates cleanly through the blade. Branching **veins** both hold the flat leaf up toward the sun and carry water in and sugars out.",
          "Now walk straight down through a **dicotyledonous leaf transverse section (TS, Figure 6.11)** — know EVERY label and how its structure matches its function: at the very top sits the **waxy cuticle** (waterproof transparent film reducing water evaporation). Directly beneath is the **upper epidermis** (tightly fitted transparent cells with **no chloroplasts** so sunlight passes straight down unimpeded). Next comes the star layer: **palisade mesophyll** — tall, narrow, tightly packed vertical cells positioned right near the top surface and **crammed with chloroplasts** to maximise light absorption!",
          "Below the palisade layer lies the **spongy mesophyll** — rounder, loosely packed cells with **large air spaces** between them so `CO₂` diffuses freely around the leaf and dissolves into the moist thin films coating cell walls (they contain fewer chloroplasts than palisade cells). Running right through the mesophyll are **vascular bundles (veins)**: thick-walled **xylem vessels** deliver water and mineral ions from the roots, while **phloem tubes** transport manufactured **sucrose** away to the rest of the plant. At the bottom sits the **lower epidermis**, pierced by tiny pores called **stomata** (singular: stoma). Each stoma is framed by a pair of sausage-shaped **guard cells** — notice in Figure 6.14 that guard cells are the **ONLY epidermal cells that contain chloroplasts**, and they change shape to open stomata in daylight (letting CO₂ in) and close them when water is scarce!",
          "Follow all three inputs arriving inside a single **palisade cell** (Figure 6.15): **(1) Sunlight** passes unobstructed through the transparent cuticle and upper epidermis directly into chloroplasts; **(2) Water** exits xylem vessels and moves cell-to-cell into palisade cells by **osmosis**; **(3) Carbon dioxide** diffuses from the outside atmosphere through open **stomata**, travels rapidly through spongy mesophyll **air spaces**, and diffuses across cell walls and membranes straight to the chloroplasts!",
        ],
        comparisonTable: {
          title: "Leaf Cross-Section Master Adaptation Table (Structure → Exam Function)",
          headers: ["Leaf Structure", "Key Structural Feature", "How It Adapts the Leaf for Photosynthesis"],
          rows: [
            ["Waxy cuticle", "Thin, transparent, waterproof waxy layer", "Reduces water evaporation while allowing sunlight to pass through"],
            ["Upper epidermis", "Single thin layer of transparent cells; NO chloroplasts", "Protects inner tissues while letting light pass unhindered to palisade cells"],
            ["Palisade mesophyll", "Tall, closely packed vertical cells near top; packed with chloroplasts", "Maximises sunlight absorption for the highest rate of photosynthesis"],
            ["Spongy mesophyll & air spaces", "Loosely packed cells with large interconnected air spaces", "Provides rapid diffusion pathway for CO₂ (in) and O₂ (out) to moist cell surfaces"],
            ["Vascular bundle: Xylem", "Hollow thick-walled transport tubes", "Delivers water & mineral ions (NO₃⁻, Mg²⁺) from roots to leaf cells; supports leaf"],
            ["Vascular bundle: Phloem", "Living transport tubes", "Transports sucrose & amino acids away from leaves to roots, fruits & growing points"],
            ["Lower epidermis & Stomata", "Tiny pores (mostly on underside, shaded from direct sun)", "Allows CO₂ to diffuse in and O₂ to diffuse out while limiting excessive water loss"],
            ["Guard cells", "Paired cells around each stoma (contain chloroplasts)", "Change shape to open/close stomata, balancing CO₂ intake vs water conservation"],
          ],
        },
        keyWords: [
          { term: "Cuticle", meaning: "Thin, transparent, waterproof waxy layer secreted by epidermis to reduce water loss." },
          { term: "Palisade mesophyll", meaning: "Upper layer of tightly packed, chloroplast-rich vertical cells where most photosynthesis happens." },
          { term: "Spongy mesophyll", meaning: "Loosely packed lower mesophyll cells surrounded by air spaces for rapid gas diffusion." },
          { term: "Stomata & Guard cells", meaning: "Microscopic pores (stomata) opened and closed by paired guard cells to control gas exchange." },
          { term: "Vascular bundle", meaning: "A leaf vein containing xylem (water in) and phloem (sucrose out)." },
        ],
        quickQuestions: [
          {
            q: "3. Why do upper epidermal cells have NO chloroplasts, whereas palisade mesophyll cells right underneath are packed with them?",
            a: "Having no chloroplasts keeps the upper epidermis transparent so maximum sunlight passes straight through into the specialised palisade mesophyll cells below.",
          },
          {
            q: "4. Explain how closing stomata on a very hot afternoon protects the plant, yet slows photosynthesis.",
            a: "Closing stomata reduces water vapour loss (preventing wilting), but also stops carbon dioxide from diffusing into the leaf — making CO₂ concentration the limiting factor even in bright sunlight.",
          },
        ],
        examTip:
          "Always pair **FEATURE + BENEFIT** when asked 'Explain how a leaf is adapted': e.g. 'Palisade cells contain many chloroplasts → absorb maximum light energy' (feature alone often gets only half marks!).",
      },
      {
        section: "6.3",
        title: "Factors affecting photosynthesis & practicals",
        audioScript:
          "Section 6.3: Investigating photosynthesis and limiting factors. First, how do you test a green leaf for starch? Memorise the four exact steps and why each is done: one, boil the leaf in water for thirty seconds to kill the cells and break down cell membranes so iodine can enter; two, turn OFF the Bunsen burner flame and heat the leaf in a boiling tube of ethanol inside a hot water bath — ethanol dissolves out the green chlorophyll so you can see the colour clearly, and the flame MUST be off because ethanol is flammable; three, dip the brittle leaf briefly in warm water to soften it; four, spread it on a white tile and add iodine solution — blue-black confirms starch. Always destarch plants in darkness for 24 to 48 hours before any starch experiment so all existing starch is used up! Next, learn hydrogencarbonate indicator for Extended exams: it starts red at normal carbon dioxide levels; in bright light, aquatic pondweed photosynthesises faster than it respires, removing carbon dioxide and turning the indicator purple; in the dark, the plant only respires, releasing carbon dioxide and turning the indicator yellow! Finally, a limiting factor is something present in such short supply that it restricts life processes. On any rate graph, wherever the line slopes upward, the factor on the x-axis is limiting; wherever the line flattens into a horizontal plateau, a different factor — such as carbon dioxide concentration or temperature — has become the limiting factor.",
        easyHook:
          "A limiting factor is just the bottleneck in a kitchen: even if you have 100 ovens (bright sunlight!), you can't bake more pizzas if you ran out of dough (`CO₂`) or your chef froze (low temperature)!",
        analogy:
          "A limiting factor is the slowest worker on an assembly line: speeding up every other station changes nothing until you fix the bottleneck.",
        markSchemeTraps: [
          {
            wrong: "On the flat plateau of a light-intensity graph, light is still the limiting factor.",
            right: "On the flat plateau, increasing light intensity does not increase the rate, so another factor (CO₂ concentration or temperature) is now limiting.",
            why: "A factor is only limiting where increasing it causes the rate to rise.",
          },
          {
            wrong: "Heat the leaf directly in ethanol over a lit Bunsen burner to remove chlorophyll.",
            right: "Turn off the Bunsen flame and heat the ethanol tube in a hot water bath because ethanol is highly flammable.",
            why: "Paper 6 safety questions specifically test why direct flames must never be used near ethanol.",
          },
          {
            wrong: "Hydrogencarbonate indicator turns yellow when photosynthesis is fastest.",
            right: "Hydrogencarbonate indicator turns purple in bright light (net CO₂ uptake → low CO₂) and yellow in darkness (respiration releases CO₂ → high CO₂).",
            why: "Indicator colour tracks dissolved CO₂ acidity: purple = low CO₂, red = atmospheric, yellow = high CO₂.",
          },
        ],
        stepChain: {
          title: "The 3-Second Limiting-Factor Graph Formula (Extended)",
          steps: [
            { label: "1. Line climbing UP", detail: "Giving more of the x-axis factor raises the rate → the X-AXIS FACTOR IS LIMITING." },
            { label: "2. Line goes FLAT (plateau)", detail: "Giving more of the x-axis factor does NOTHING → something ELSE (CO₂ or temperature) is now limiting." },
            { label: "3. Compare stacked curves", detail: "If raising CO₂ jumps the flat line higher (Curve A → Curve B), CO₂ was proven to limit Curve A's plateau!" },
            { label: "4. Hydrogencarbonate tube", detail: "Bright light = Purple (low CO₂); Normal/Control = Red; Dark = Yellow (high CO₂ from respiration alone)." },
          ],
        },
        swatchCard: {
          title: "Hydrogencarbonate Indicator Colour Scale (Extended 0610)",
          subtitle: "Sensitive to dissolved CO₂ concentration (pH) around aquatic plants (Elodea / pondweed).",
          items: [
            {
              label: "Bright Light (Photosynthesis > Respiration)",
              reagent: "Net CO₂ UPTAKE (low CO₂)",
              condition: "Unwrapped tube near lamp",
              fromColorName: "Red (start)",
              fromHex: "#DC2626",
              toColorName: "Purple",
              toHex: "#7C3AED",
              note: "Plant consumes CO₂ faster than respiration releases it → less acidic → purple!",
            },
            {
              label: "Dim Light / Control (No Plant)",
              reagent: "Normal / balanced CO₂",
              condition: "Compensation point or empty control",
              fromColorName: "Red",
              fromHex: "#DC2626",
              toColorName: "Stays Red",
              toHex: "#DC2626",
              note: "At compensation point, photosynthesis rate = respiration rate (zero net CO₂ change).",
            },
            {
              label: "Total Darkness (Respiration ONLY)",
              reagent: "Net CO₂ RELEASE (high CO₂)",
              condition: "Tube wrapped in black foil",
              fromColorName: "Red (start)",
              fromHex: "#DC2626",
              toColorName: "Yellow",
              toHex: "#EAB308",
              note: "Photosynthesis stops, respiration continues → CO₂ dissolves to form weak acid → yellow!",
            },
          ],
        },
        subheadings: {
          0: "Proving chlorophyll, light & CO₂ are essential (destarching + 3 classic tests)",
          1: "Hydrogencarbonate indicator: gas exchange in light vs dark (Extended)",
          2: "Limiting factors: reading single-curve graphs (light, CO₂ & temperature)",
          3: "Reading dual-curve Extended graphs (proving WHICH factor limits a plateau!)",
        },
        explain: [
          "Before testing whether **chlorophyll, light, or CO₂** is required to make starch, you MUST **destarch** the potted plant by keeping it in a **dark cupboard for 24–48 hours** (so it uses up all stored starch in respiration — guaranteeing any starch found afterwards was made during the experiment!). Then test each factor: **(1) Chlorophyll (Figure 6.18):** use a **variegated leaf** (green centre + white border) in sunlight → only the green chlorophyll zone turns blue-black with iodine; **(2) Light (Figure 6.19):** clip a **black paper stencil** across part of a leaf in sunlight → only the uncovered areas exposed to light turn blue-black; **(3) Carbon dioxide (Figure 6.20):** seal one leaf in a flask containing **potassium hydroxide (KOH)** (which absorbs CO₂) and a control leaf in distilled water → only the distilled-water leaf turns blue-black!",
          "**Hydrogencarbonate indicator (Extended, Figure 6.22)** detects tiny shifts in dissolved `CO₂` because `CO₂` dissolves in water to form a weak acid. Put aquatic plant shoots in 4 sealed tubes of **red** indicator: **(1) Bright light:** photosynthesis runs faster than respiration → net `CO₂` uptake → indicator turns **purple**; **(2) Black foil (dark):** photosynthesis stops while respiration continues → net `CO₂` release → indicator turns **yellow**; **(3) Dim light (translucent paper):** photosynthesis ≈ respiration → stays **red**; **(4) No plant (control):** stays **red**, proving the plant caused the colour changes!",
          "A **limiting factor** is something present in the environment in such short supply that it restricts life processes. Three environmental factors limit photosynthesis: **light intensity**, **carbon dioxide concentration**, and **temperature** (because photosynthesis is controlled by **enzymes**!). Look at Figure 6.23 (light) and Figure 6.24 (`CO₂`): **(1) Rising straight slope (A → B):** increasing the x-axis factor directly increases the rate — so the **x-axis variable IS the limiting factor**! **(2) Flat horizontal plateau (B → C):** giving even MORE of the x-axis factor produces ZERO extra rate — proving the x-axis variable is **NO LONGER limiting**; one of the other two factors is now the bottleneck! (Temperature gives an enzyme-style curve: rises to an optimum ~30–35 °C as kinetic energy rises, then plunges steeply as photosynthetic enzymes **denature**!)",
          "**How to read dual-curve Extended graphs (Figure 6.25):** Suppose curve A (`0.04% CO₂`) levels off at 14 bubbles/min, while curve B (`0.4% CO₂`, at the same temperature) climbs all the way to 28 bubbles/min before levelling off! Why? Because raising `CO₂` lifted the plateau — **proving `CO₂` concentration was limiting curve A's plateau**! What is limiting curve B's plateau now? Either **temperature** (or chlorophyll/enzyme capacity) — which is why commercial glasshouses heat air, pump in extra `CO₂`, and use artificial lights to eliminate limiting factors and maximise crop yield!",
        ],
        keyWords: [
          { term: "Destarch", meaning: "Keep a plant in darkness for 24–48 hours so it uses up all stored starch before a photosynthesis investigation." },
          { term: "Variegated leaf", meaning: "A leaf with both green (chlorophyll-containing) and white (chlorophyll-free) patches." },
          { term: "Limiting factor", meaning: "Something present in the environment in such short supply that it restricts life processes." },
          { term: "Hydrogencarbonate indicator", meaning: "pH-sensitive indicator showing CO₂ levels: red (normal), purple (low CO₂ / bright light), yellow (high CO₂ / dark)." },
        ],
        workedExample: {
          number: "6.1",
          title: "Explaining a Dual-Curve Limiting Factor Graph (Paper 4 Extended)",
          problem:
            "In Figure 6.25, Curve A (0.04% CO₂, 20 °C) rises from 0 to 15 light units and levels off at 14 bubbles/min. Curve B (0.4% CO₂, 20 °C) rises to 25 light units and levels off at 28 bubbles/min. State the limiting factor (a) at 10 light units on Curve A, (b) at 30 light units on Curve A, and (c) suggest one factor limiting Curve B at 35 light units.",
          steps: [
            {
              heading: "Step 1 · At 10 light units on Curve A (Rising slope)",
              body: "The curve is still climbing upward as light increases, so light intensity IS the limiting factor.",
            },
            {
              heading: "Step 2 · At 30 light units on Curve A (Flat plateau — compare with Curve B!)",
              body: "Curve A is flat, so light is no longer limiting. Comparing directly vertically to Curve B at the same temperature (20 °C), increasing CO₂ doubled the rate → CO₂ concentration was limiting Curve A.",
            },
            {
              heading: "Step 3 · At 35 light units on Curve B (High light AND high CO₂)",
              body: "Both light and CO₂ are plentiful on Curve B's plateau, so temperature (limiting photosynthetic enzyme activity) is now the limiting factor.",
            },
          ],
          answer: "(a) Light intensity   ·   (b) Carbon dioxide concentration   ·   (c) Temperature",
        },
        practicalBox: {
          number: "6.1 & 6.5",
          title: "Experimental Skills · Leaf Starch Test & Pondweed O₂ Rate Apparatus",
          youWillNeed: [
            "Boiled leaf starch test: beaker of boiling water, ethanol in boiling tube, warm water, white tile, iodine solution",
            "Pondweed rate test: aquatic plant shoot (Elodea), beaker of NaHCO₃ solution (constant CO₂), lamp, metre rule, transparent heat shield, stopwatch",
          ],
          imageSrc: "/books/biology-figures/ch6_63_starch_test.jpg",
          imageFigure: "Figure 6.17",
          imageCaption: "Testing a leaf for starch: (1) boil 30 s in water to break membranes, (2) turn flame OFF and heat in ethanol water bath to remove chlorophyll, (3) rinse in warm water to soften, (4) test with iodine.",
          steps: [
            "Step 1 (Boil in water, 30 s): kills cells & breaks down cell membranes so ethanol and iodine can enter freely.",
            "Step 2 (Hot ethanol in water bath — TURN BUNSEN FLAME OFF!): dissolves out green chlorophyll so the blue-black iodine colour is clearly visible.",
            "Step 3 (Rinse briefly in warm water): washes off ethanol and softens the brittle, crispy leaf.",
            "Step 4 (Pondweed rate — Figure 6.21): place a transparent glass/water heat shield between the lamp and beaker so lamp heat does NOT change water temperature; add NaHCO₃ so CO₂ is in excess; count oxygen bubbles per minute (or measure O₂ volume in a gas syringe for higher accuracy!).",
          ],
          safetyNote: "CRITICAL EXAM SAFETY: Ethanol is highly flammable — ALWAYS turn off the Bunsen burner flame BEFORE bringing ethanol near the hot water bath!",
          paper6Tip: "Why is collecting O₂ gas in an inverted measuring cylinder/syringe MORE accurate than counting bubbles? Because bubbles vary in size and can be too fast to count accurately!",
        },
        quickQuestions: [
          {
            q: "5. State the exact reason for EACH step in the leaf starch test: (a) boiling in water, (b) heating in ethanol with the flame off, (c) rinsing in warm water.",
            a: "(a) Breaks cell membranes / kills cells so iodine can penetrate; (b) removes green chlorophyll safely (ethanol is flammable!) so colour change is visible; (c) softens the brittle leaf.",
          },
          {
            q: "6. Why is a glass tank of water (heat shield) placed between the lamp and pondweed beaker when investigating light intensity?",
            a: "To absorb heat from the lamp so water temperature stays constant — otherwise temperature would become an uncontrolled confounding variable affecting enzyme rate.",
          },
        ],
        examTip:
          "On a limiting-factor graph, NEVER say 'light is limiting' on a horizontal flat line! And remember in pondweed experiments: moving the lamp CLOSER increases light intensity (`I ∝ 1/d²`).",
      },
    ],
    examPrep: [
      {
        tag: "Paper 4 · Leaf Cross-Section",
        pattern: "Label an unfamiliar dicot leaf diagram & explain adaptations of 3 named layers",
        steps: [
          "Spot top vs bottom immediately: tightly packed tall vertical rectangles = palisade mesophyll (TOP); loose airy circles + stomata = spongy/lower epidermis (BOTTOM).",
          "Inside a vein (vascular bundle), Xylem sits on TOP (towards upper surface) and Phloem sits BELOW it!",
          "Always pair structure + function ('thin leaf → short diffusion distance for CO₂').",
        ],
        modelPhrase:
          "Palisade mesophyll cells are positioned near the upper surface and packed with chloroplasts to absorb maximum light; spongy mesophyll air spaces allow rapid diffusion of carbon dioxide from stomata.",
        watchOut: "Saying lower epidermis cells contain chloroplasts — ONLY the **guard cells** in the epidermis contain chloroplasts!",
        warmUp: {
          q: "In a leaf vascular bundle, which tissue sits on the upper side delivering water, and which sits below carrying sucrose?",
          a: "Xylem on top (water + mineral ions in); Phloem underneath (sucrose out).",
        },
      },
      {
        tag: "Paper 4 & 6 · Starch Test & Controls",
        pattern: "Explain why a plant was destarched, why ethanol needs a water bath, and predict iodine colours",
        steps: [
          "Destarching (darkness 24–48 h): removes all pre-existing starch so any starch tested afterwards was made during the experiment.",
          "Ethanol safety: flammable → heat in hot water bath with Bunsen flame OFF.",
          "Prediction rule: blue-black ONLY where ALL THREE (chlorophyll + light + CO₂) were present simultaneously; orange-brown anywhere one was missing!",
        ],
        modelPhrase:
          "The plant was kept in darkness for 48 hours to destarch it, ensuring any starch detected was produced during the investigation. Ethanol is flammable so it is heated in a hot water bath with the burner turned off.",
        watchOut: "Writing 'clear' or 'white' instead of 'orange-brown' for the negative iodine result!",
        warmUp: {
          q: "A destarched variegated leaf is half-covered with black paper and left in sunlight for 6 hours. Which region turns blue-black with iodine?",
          a: "ONLY the uncovered green region (the only part receiving light AND containing chlorophyll).",
        },
      },
      {
        tag: "Paper 4 Extended · Hydrogencarbonate & Limiting Factors",
        pattern: "Interpret purple/red/yellow indicator tubes & dual-curve limiting-factor plateaus",
        steps: [
          "Link plant processes: Light = Photosynthesis > Respiration → net CO₂ uptake → PURPLE. Dark = Respiration ONLY → net CO₂ release → YELLOW.",
          "On rate graphs: rising slope = x-axis factor limiting; flat plateau = another factor limiting (prove which by comparing stacked curves!).",
          "Remember plants respire 24/7 — they do NOT stop respiring in the light!",
        ],
        modelPhrase:
          "In bright light, photosynthesis uses carbon dioxide faster than respiration releases it, lowering dissolved CO₂ and turning hydrogencarbonate indicator from red to purple.",
        watchOut: "Claiming plants 'only photosynthesise in the day and only respire at night' — plants respire continuously day AND night!",
        warmUp: {
          q: "A pondweed tube wrapped in aluminium foil starts red. What colour is it after 2 hours, and why?",
          a: "Yellow — no photosynthesis occurs in darkness, while respiration continues and releases CO₂ into the water.",
        },
      },
    ],
    summaryRows: [
      { text: "Photosynthesis synthesises carbohydrates from CO₂ and H₂O using light energy trapped by chlorophyll in chloroplasts: carbon dioxide + water → glucose + oxygen." },
      { text: "Balanced symbol equation: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.", extended: true },
      { text: "Carbohydrates are used for respiration (glucose), stored as insoluble starch, built into cellulose cell walls, transported in phloem as sucrose, and used in nectar." },
      { text: "Nitrate ions (NO₃⁻) are needed for amino acids/proteins (deficiency = stunted growth); magnesium ions (Mg²⁺) are needed for chlorophyll (deficiency = yellow leaves)." },
      { text: "Dicot leaves are broad and thin with waxy cuticle, transparent upper epidermis, chloroplast-packed palisade cells, airy spongy mesophyll, xylem/phloem veins, and stomata with guard cells." },
      { text: "Leaf starch test: boil in water → hot ethanol water bath (flame OFF!) → warm water rinse → iodine solution (blue-black = starch)." },
      { text: "Hydrogencarbonate indicator turns purple in bright light (low CO₂), stays red at balanced CO₂, and turns yellow in darkness (high CO₂ from respiration).", extended: true },
      { text: "Limiting factors (light intensity, CO₂ concentration, temperature): rising line = x-axis factor limits; flat plateau = another factor limits.", extended: true },
    ],
  },

  "bio-ch7-human": {
    id: "bio-ch7-human",
    chapterNumber: 7,
    title: "Human nutrition",
    pages: "p. 127–142",
    syllabusCode: "7.1 – 7.5",
    studyMinutes: 45,
    chapterAudioScript:
      "Chapter 7: Human nutrition. A balanced diet supplies all seven components in the right proportions for a person's age, activity level, and pregnancy: carbohydrates and fats for energy, proteins for growth and repair, vitamins C and D, mineral ions calcium and iron, dietary fibre to stimulate peristalsis and prevent constipation, and water as a vital solvent. Deficiency of vitamin C causes scurvy; deficiency of vitamin D or calcium causes rickets; lack of iron reduces haemoglobin and causes anaemia. Follow food through the alimentary canal across five stages: ingestion at the mouth, digestion along the gut, absorption in the small intestine, assimilation inside body cells, and egestion of undigested faeces at the anus. Remember that food never passes through the four associated organs — salivary glands, liver, gall bladder, and pancreas — which pour digestive juices into the canal through ducts. Physical digestion breaks food into smaller pieces without changing its molecules, increasing surface area for enzymes: teeth cut, tear, and grind; stomach walls churn; and bile salts from the liver emulsify large fat droplets into tiny droplets. Chemical digestion uses specific enzymes to turn large insoluble molecules into small soluble ones: amylase breaks starch to maltose and maltase on the small intestine lining finishes maltose to glucose; pepsin in the acidic pH 2 stomach and trypsin in the alkaline duodenum digest proteins to amino acids; and lipase breaks fats into fatty acids and glycerol. Alkaline bile also neutralises stomach acid entering the duodenum. Finally, tiny finger-like villi topped with microvilli give the ileum an enormous surface area with a one-cell-thick wall, blood capillaries carrying glucose and amino acids to the liver, and a central lacteal absorbing fatty acids and glycerol.",
    coreObjectives: [
      "Describe a balanced diet and state the dietary sources and importance of carbohydrates, fats/oils, proteins, vitamins C & D, calcium & iron, fibre (roughage), and water — plus causes of scurvy and rickets",
      "Identify all organs of the alimentary canal and associated organs (salivary glands, liver, gall bladder, pancreas) and define ingestion, digestion, absorption, assimilation, and egestion",
      "Describe physical digestion (teeth types, tooth structure, stomach churning) as breaking food into smaller pieces to increase surface area for enzymes without chemical change",
      "Describe chemical digestion as breaking large insoluble molecules into small soluble molecules using amylase, protease, and lipase, plus the two roles of stomach HCl",
      "State that nutrients are absorbed in the small intestine and most water is absorbed in the small intestine (with some also in the colon)",
    ],
    extendedObjectives: [
      "Outline the dual role of bile: (1) physically emulsifying fats/oils into tiny droplets to increase surface area for lipase, and (2) neutralising acidic chyme from the stomach to provide an alkaline pH for small-intestine enzymes",
      "Describe starch digestion in two stages: amylase breaks starch → maltose, then maltase on the epithelial membranes of the small intestine breaks maltose → glucose",
      "Distinguish the two proteases: pepsin acts in acidic conditions in the stomach; trypsin acts in alkaline conditions in the small intestine",
      "Describe the structure of a villus and explain how villi, microvilli, one-cell-thick epithelium, blood capillaries (to hepatic portal vein), and lacteals adapt the ileum for rapid absorption",
    ],
    gettingStarted: {
      hookTitle: "You eat bread, chicken, and butter — why can't a single molecule of starch or protein enter your bloodstream as-is?",
      story:
        "The carbohydrates, proteins, and fats on your plate are **giant, insoluble molecules** — far too huge to squeeze across the microscopic wall of your intestine into blood. Your digestive system is an 8-metre biochemical disassembly line: first **teeth, stomach muscles, and bile** smash food into huge surface area (physical digestion), then targeted **enzymes** at custom pH zones chop every polymer down into tiny soluble monomers (glucose, amino acids, fatty acids + glycerol) ready to glide across millions of microscopic **villi**!",
      takeaway:
        "Nail four tables in Chapter 7 and you dominate the exam: (1) 7 Diet components + Scurvy/Rickets/Anaemia, (2) 5 Digestion stages + Organs map, (3) Teeth + Bile + ALL 5 Enzymes (site + pH + product), and (4) 4 Villus adaptations.",
    },
    sections: [
      {
        section: "7.1",
        title: "Balanced diet & deficiencies",
        audioScript:
          "Section 7.1: Balanced diet and deficiencies. A balanced diet contains all the essential nutrients — carbohydrates, fats, proteins, vitamins, mineral ions, water, and dietary fibre — in the correct amounts and proportions to keep the body healthy. Daily energy needs depend on age, sex, physical activity, and pregnancy: fast-growing teenagers, physically active workers, and pregnant women carrying a developing fetus need more daily energy and nutrients. Remember the principal food sources and roles: carbohydrates like bread, rice, and pasta provide quick energy; fats and oils like butter, cheese, and olive oil provide dense energy and thermal insulation; proteins like meat, fish, eggs, and beans provide amino acids for growth and repair. Now memorise the exact Cambridge vitamins and mineral ions. Vitamin C from citrus fruits and fresh vegetables keeps skin and blood vessels healthy — a lack of vitamin C causes scurvy, with bleeding gums and poor wound healing. Vitamin D from oily fish, eggs, and sunlight on skin helps the gut absorb calcium, and calcium from milk and dairy builds strong bones and teeth — a lack of vitamin D or calcium causes rickets, producing soft, bowed leg bones in children. Iron from red meat, liver, and dark green vegetables builds haemoglobin inside red blood cells to carry oxygen — lack of iron causes anaemia and fatigue. Finally, dietary fibre from plant cell walls is not digested for energy, but adds bulk to stimulate peristalsis and prevent constipation.",
        easyHook:
          "A balanced diet isn't 'equal amounts of everything' — it's the **right proportions** of all 7 components matched to your **age, activity level, sex, and pregnancy**!",
        analogy:
          "Fueling a body is like packing for a trip: an athlete climbing a mountain needs far more fuel (carbohydrates/lipids) and repair gear (protein) than someone resting at a desk.",
        markSchemeTraps: [
          {
            wrong: "A balanced diet means eating equal amounts of all seven food groups.",
            right: "A balanced diet provides all seven nutrients in the correct proportions to meet a person's energy and growth needs.",
            why: "You need much more carbohydrate and water than vitamins or minerals — never write 'equal amounts'.",
          },
          {
            wrong: "Dietary fibre is digested to release energy.",
            right: "Dietary fibre (cellulose) is not digested by humans; it adds bulk to stimulate peristalsis and prevent constipation.",
            why: "Humans lack cellulase, so fibre provides zero energy and acts purely mechanically.",
          },
        ],
        stepChain: {
          title: "Deficiency Diseases & Dietary Jobs in 10 Seconds",
          steps: [
            { label: "Vitamin C (Citrus) → Scurvy", detail: "Builds healthy skin & gums — lack causes bleeding gums and poor wound healing." },
            { label: "Vitamin D & Calcium → Rickets", detail: "Vitamin D helps absorb calcium for strong bones/teeth — lack causes soft, bowed bones." },
            { label: "Iron (Red meat/Spinach) → Anaemia", detail: "Builds haemoglobin in red blood cells to carry O₂ — lack causes fatigue & pale skin." },
            { label: "Dietary Fibre (Plant cellulose)", detail: "NOT digested for energy! Adds bulk to stimulate peristalsis and prevent constipation." },
          ],
        },
        subheadings: {
          0: "What is a balanced diet — and why do energy needs change?",
          1: "Macronutrients, Vitamins (C & D), Minerals (Ca & Fe), Fibre & Water",
        },
        explain: [
          "A **balanced diet** provides all **seven** dietary components — **carbohydrates, fats and oils, proteins, vitamins, mineral ions, fibre (roughage), and water** — in the **correct amounts and proportions** to maintain health and meet daily energy demands. Notice Figure 7.2: energy requirements aren't fixed! **Teenagers** need massive energy and protein for rapid growth; **males** generally have higher muscle mass and higher daily MJ needs than females of the same age; **physically active** people respire more glucose; and **pregnant women** need extra energy, protein, calcium (for the baby's skeleton), and iron (for extra red blood cells and haemoglobin)!",
          "Know the exact **Cambridge 0610** dietary sources, functions, and deficiency diseases: **Carbohydrates** (rice, bread, pasta, potatoes) supply energy; **Fats & oils** (olive oil, cheese, butter, oily fish) store energy & insulate (excess saturated fat raises risk of **coronary heart disease** and obesity); **Proteins** (fish, eggs, poultry, beans, peas) supply amino acids for growth & tissue repair. **Dietary fibre (roughage)** — cellulose from fruit, vegetables, and wholemeal bread — is **NOT digested** by human enzymes, yet it is essential because it adds bulk so gut muscles grip and squeeze food forward (**peristalsis**), preventing **constipation**. **Water** (~70% of body mass) acts as the vital solvent for chemical reactions, blood transport, and cooling via sweat.",
        ],
        comparisonTable: {
          title: "Vitamins (C & D) & Mineral Ions (Calcium & Iron) · Exam Mastery Table",
          headers: ["Micronutrient", "Principal Dietary Sources", "Importance in the Body", "Deficiency Disease & Symptoms"],
          rows: [
            ["Vitamin C", "Citrus fruits (oranges, lemons, grapefruit), tomatoes, raw green vegetables", "Healthy skin, gums & blood vessels (collagen); wound healing", "Scurvy — bleeding gums, loose teeth, poor healing, joint pain"],
            ["Vitamin D", "Oily fish, egg yolk, fortified dairy, made in skin using sunlight", "Helps small intestine absorb calcium for strong bones & teeth", "Rickets — soft, weak bones that bend under body weight (bowed legs)"],
            ["Calcium ions (Ca²⁺)", "Milk, cheese, yoghurt, bread, dark leafy greens", "Builds strong bones & teeth; required for blood clotting", "Rickets / brittle bones and teeth; poor blood clotting"],
            ["Iron ions (Fe²⁺)", "Red meat, liver, egg yolk, spinach & dark green vegetables", "Makes haemoglobin inside red blood cells to transport oxygen", "Anaemia — low haemoglobin, less O₂ delivered, tiredness & pale skin"],
          ],
        },
        keyWords: [
          { term: "Balanced diet", meaning: "A diet supplying all 6 nutrients plus fibre in suitable amounts and proportions for health." },
          { term: "Scurvy", meaning: "Deficiency disease caused by a lack of vitamin C (causes bleeding gums and poor wound healing)." },
          { term: "Rickets", meaning: "Deficiency disease caused by a lack of vitamin D (or calcium), producing soft, deformed bones." },
          { term: "Anaemia", meaning: "Condition caused by iron deficiency → insufficient haemoglobin → reduced oxygen transport and fatigue." },
          { term: "Fibre (roughage)", meaning: "Indigestible plant cellulose that stimulates gut muscle contractions (peristalsis) and prevents constipation." },
        ],
        quickQuestions: [
          {
            q: "1. Why does a pregnant woman need higher daily intakes of (a) iron and (b) calcium than a non-pregnant woman?",
            a: "(a) Extra **iron** is needed to make more **haemoglobin** for both the mother's increased blood volume and the developing fetus's red blood cells. (b) Extra **calcium** is needed to build the fetus's growing **bones and teeth**.",
          },
          {
            q: "2. State ONE food high in fibre and explain why eating fibre prevents constipation.",
            a: "Wholemeal bread, beans, fruit, or green vegetables. Fibre adds bulk to food in the gut, stimulating muscles in the gut wall to contract (**peristalsis**) and push waste smoothly along.",
          },
        ],
        examTip:
          "NEVER say fibre gives you energy! Humans lack the enzyme cellulase to digest cellulose — fibre works purely mechanically by stimulating **peristalsis**.",
      },
      {
        section: "7.2",
        title: "The human digestive system",
        audioScript:
          "Section 7.2: The human digestive system. First, separate two terms examiners love to test: the alimentary canal is the continuous hollow tube that food actually passes through — mouth, oesophagus, stomach, duodenum and ileum of the small intestine, and colon, rectum, and anus of the large intestine. The full digestive system includes that tube PLUS four associated organs that food NEVER enters: salivary glands, liver, gall bladder, and pancreas. Those four glands make digestive secretions and deliver them into the canal through narrow ducts. Now learn the exact five definitions in order. One, ingestion is taking substances like food and drink into the body through the mouth. Two, digestion is breaking down food — physically into smaller pieces and chemically into small soluble molecules. Three, absorption is the movement of small soluble nutrients from the small intestine across the gut wall into the blood and lymph. Four, assimilation is the uptake and use of absorbed nutrients by body cells — like liver and muscle cells turning amino acids into proteins. Five, egestion is the removal of undigested food from the body as faeces through the anus. Never confuse egestion with excretion!",
        easyHook:
          "Imagine a river highway (**alimentary canal**) fed by four side factories (**salivary glands, liver, gall bladder, pancreas**) pouring helpful liquids into the river through pipes (ducts)!",
        analogy:
          "The alimentary canal is a one-way factory conveyor belt; the liver, gall bladder, pancreas, and salivary glands are side workshops piping reagents onto the belt without food ever entering them.",
        markSchemeTraps: [
          {
            wrong: "The gall bladder makes bile.",
            right: "The liver produces bile, and the gall bladder stores and releases it into the duodenum via the bile duct.",
            why: "Examiners test this distinction constantly on diagram-labelling questions.",
          },
          {
            wrong: "Egestion and excretion are the same process.",
            right: "Egestion removes undigested food (faeces) through the anus; excretion removes metabolic waste products (like urea and CO₂) made inside cells.",
            why: "Undigested fibre never entered body cells, so passing faeces is egestion, never excretion.",
          },
        ],
        stepChain: {
          title: "Follow a Cheese & Bread Sandwich Through the 5 Stages",
          steps: [
            { label: "1. Ingestion (Mouth)", detail: "Sandwich enters the mouth; teeth crush it and salivary amylase starts breaking bread starch → maltose." },
            { label: "2. Digestion (Stomach → Duodenum)", detail: "Stomach HCl + pepsin start protein breakdown; alkaline bile emulsifies butter fat; pancreatic enzymes finish chopping molecules." },
            { label: "3. Absorption (Ileum Villi)", detail: "Tiny soluble glucose, amino acids, fatty acids & glycerol cross the 1-cell-thick villus wall into capillaries & lacteals." },
            { label: "4. Assimilation → 5. Egestion", detail: "Body cells uptake & use nutrients (assimilation); undigested fibre exits via anus as faeces (egestion — NOT excretion!)." },
          ],
        },
        subheadings: {
          0: "The 5 headline processes (Ingestion → Egestion) — exact 0610 definitions",
          1: "Alimentary canal vs Associated organs (where food DOES and DOES NOT go!)",
        },
        explain: [
          "Every meal moves through **five distinct stages** — memorise the exact Cambridge 0610 phrasing for each one: **(1) Ingestion** — taking substances (food and drink) into the body through the mouth; **(2) Digestion** — the breakdown of food (both physical and chemical); **(3) Absorption** — movement of small soluble nutrients from the intestines into the blood (and lymph); **(4) Assimilation** — **uptake and use of nutrients by body cells** (e.g. using glucose in respiration, storing glycogen in liver/muscles, or assembling amino acids into new proteins); **(5) Egestion** — removal of **undigested food** (mostly cellulose fibre + bacteria) from the body as faeces through the anus.",
          "Look carefully at **Figure 7.8** and spot the distinction between the **alimentary canal** (the single tube food travels inside) and the **associated organs** (glands outside the tube that pour secretions in via ducts). **Food passes through:** Mouth → Oesophagus (pushed by waves of muscle contraction called **peristalsis**) → Stomach → Small intestine (**duodenum** first, then **ileum**) → Large intestine (**colon** absorbs remaining water, **rectum** stores faeces, **anus** egests faeces). **Food NEVER passes through:** **Salivary glands** (make saliva + amylase), **Liver** (makes **bile** & processes absorbed nutrients), **Gall bladder** (stores & releases bile down the bile duct into the duodenum), and **Pancreas** (secretes pancreatic juice containing amylase, trypsin, and lipase into the duodenum).",
        ],
        comparisonTable: {
          title: "Organ-by-Organ Map of the Human Digestive System",
          headers: ["Organ", "Food Passes Through?", "Main Function(s)"],
          rows: [
            ["Mouth & Salivary glands", "Mouth: YES · Glands: NO", "Ingestion; teeth chew (physical); salivary amylase starts starch → maltose"],
            ["Oesophagus", "YES", "Muscular tube carrying swallowed food bolus to stomach by peristalsis"],
            ["Stomach", "YES", "Muscular walls churn food (physical); HCl kills bacteria & gives pH 2 for pepsin (protein digestion)"],
            ["Liver & Gall bladder", "NO (associated organs)", "Liver MAKES bile; gall bladder STORES bile & releases it via bile duct into duodenum"],
            ["Pancreas", "NO (associated organ)", "Secretes alkaline pancreatic juice (amylase, trypsin, lipase) into duodenum via pancreatic duct"],
            ["Small intestine (Duodenum & Ileum)", "YES", "Duodenum completes digestion (alkaline); Ileum absorbs nutrients via villi + absorbs MOST water"],
            ["Large intestine (Colon, Rectum, Anus)", "YES", "Colon absorbs remaining water; Rectum stores faeces; Anus egests faeces"],
          ],
        },
        keyWords: [
          { term: "Alimentary canal", meaning: "The continuous muscular tube from mouth to anus through which food passes." },
          { term: "Ingestion", meaning: "Taking substances (food and drink) into the body through the mouth." },
          { term: "Absorption", meaning: "Movement of small digested nutrients from the intestines into the blood." },
          { term: "Assimilation", meaning: "The uptake and use of absorbed nutrient molecules by body cells." },
          { term: "Egestion", meaning: "Removal of undigested food from the body as faeces through the anus (NOT excretion!)." },
        ],
        quickQuestions: [
          {
            q: "3. Name TWO organs of the digestive system that food NEVER passes through, and state what each contributes.",
            a: "Any two of: **Liver** (produces bile), **Gall bladder** (stores bile), **Pancreas** (secretes pancreatic amylase, trypsin, and lipase), or **Salivary glands** (secrete saliva containing amylase).",
          },
          {
            q: "4. Distinguish clearly between EGESTION and EXCRETION.",
            a: "**Egestion** is removing undigested food (which never entered body cells) as faeces via the anus; **excretion** is removing toxic metabolic waste products made inside cells (like urea or CO₂).",
          },
        ],
        examTip:
          "Classic 1-mark trap: the **LIVER** makes bile; the **GALL BLADDER** only STORES bile! Never write 'the gall bladder makes bile'.",
      },
      {
        section: "7.3",
        title: "Physical & chemical digestion (Teeth, Bile & Enzymes)",
        audioScript:
          "Section 7.3: Physical and chemical digestion. Physical digestion breaks food into smaller pieces WITHOUT any chemical change to the food molecules. Why? Because chopping big lumps into tiny fragments massively increases the surface area exposed for enzymes in chemical digestion! Three places do physical digestion: first, your four types of human teeth — chisel-shaped incisors bite and cut, pointed canines tear, and wide uneven premolars and molars crush and grind; second, muscular stomach walls churn food into liquid chyme; third, in the Extended syllabus, bile salts emulsify large fat globules into thousands of microscopic fat droplets, boosting surface area for lipase. Also know tooth anatomy from outside in: hard protective enamel, underlying dentine, living central pulp with nerves and blood vessels, plus gum, cement, and anchoring fibres in the jawbone. Now look at chemical digestion: breaking large insoluble molecules into small soluble molecules that can be absorbed. Three chemical families are digested at specific organs and pH values. First, starch: salivary and pancreatic amylase break starch into maltose, and then maltase embedded on the epithelial membranes of the small intestine breaks maltose into glucose. Second, protein: in the stomach, hydrochloric acid kills harmful microorganisms and creates acidic pH 2 for pepsin; then in the duodenum, alkaline bile neutralises stomach acid so pancreatic trypsin digests proteins into amino acids. Third, fats: after bile emulsifies them, pancreatic lipase breaks fats into fatty acids and glycerol. Remember the golden rule: bile is NOT an enzyme!",
        easyHook:
          "**Physical digestion** = smashing a big LEGO block into tiny separate chunks (bigger surface area, same molecules). **Chemical digestion** = snapping the chemical bonds between the bricks using **enzymes**!",
        analogy:
          "Physical digestion is chopping a whole chocolate bar into crumbs so more surface is exposed; chemical digestion is melting the bonds so individual molecules can pass through a sieve into the blood.",
        markSchemeTraps: [
          {
            wrong: "Bile is an enzyme that digests fats into fatty acids and glycerol.",
            right: "Bile contains NO enzymes; it emulsifies large fat droplets into smaller droplets (physical digestion) to increase surface area for lipase, and neutralises stomach acid.",
            why: "Calling bile an enzyme is the #1 mark-losing mistake in Chapter 7.",
          },
          {
            wrong: "Amylase breaks starch all the way down into glucose.",
            right: "Amylase breaks starch into maltose, and maltase (on the small intestine epithelium) breaks maltose into glucose.",
            why: "Extended 0610 requires the two-step carbohydrate digestion pathway: starch → maltose → glucose.",
          },
          {
            wrong: "Hydrochloric acid in the stomach digests protein.",
            right: "Hydrochloric acid kills pathogens in food and provides the acidic optimum pH (~2) for the protease enzyme pepsin.",
            why: "Pepsin performs the chemical digestion of protein; HCl only creates its optimal pH and kills bacteria.",
          },
        ],
        stepChain: {
          title: "Why pH Switches From Acid (pH 2) to Alkali (pH 8) Along Your Gut",
          steps: [
            { label: "Mouth (pH ~7)", detail: "Teeth cut/grind (physical); salivary amylase starts starch → maltose." },
            { label: "Stomach (pH ~2 via HCl)", detail: "Muscles churn; HCl kills harmful bacteria AND gives acidic optimum pH for pepsin (protein → polypeptides)." },
            { label: "Duodenum (pH ~8 via Bile)", detail: "Alkaline bile neutralises stomach acid AND emulsifies fats (NOT an enzyme!); pancreatic amylase, trypsin & lipase act at peak speed." },
            { label: "Small-Intestine Epithelium", detail: "Membrane-bound maltase completes the final step: maltose → absorbable glucose!" },
          ],
        },
        reactionCards: [
          {
            title: "The 3 Chemical Digestion Pathways (Extended Complete Map)",
            words: "Starch → Maltose → Glucose  ·  Protein → Amino acids  ·  Fats → Fatty acids + Glycerol",
            latex: "$$\\text{Starch} \\xrightarrow{\\text{amylase}} \\text{Maltose} \\xrightarrow{\\text{maltase (epithelium)}} \\text{Glucose}$$",
            decoder: [
              "**Starch (2-step Extended!):** **Amylase** (mouth & pancreas → duodenum) breaks starch → **maltose**; **Maltase** on the **membranes of the small-intestine epithelium** breaks maltose → **glucose**.",
              "**Proteins (2 proteases!):** **Pepsin** acts in the **acidic stomach (pH ~2)**; **Trypsin** (from pancreas) acts in the **alkaline duodenum (pH ~8)** → breaks protein → **amino acids**.",
              "**Fats & oils:** **Bile** (NOT an enzyme!) **emulsifies** fat droplets first (physical), then **Lipase** (from pancreas → duodenum) chemically breaks fats → **fatty acids + glycerol**.",
              "**No digestion needed:** Water, mineral ions, and vitamins are already small and soluble enough to be absorbed straight away!",
            ],
            whyItMatters:
              "Notice WHY **HCl** in the stomach AND **alkaline bile** in the duodenum both exist: HCl kills bacteria & creates acidic pH 2 for pepsin, then alkaline bile neutralises that acid so duodenum enzymes don't denature!",
          },
        ],
        subheadings: {
          0: "Physical digestion: human teeth types & tooth internal structure",
          1: "Stomach HCl & the TWO roles of Bile (Extended — NOT an enzyme!)",
          2: "Chemical digestion: Amylase, Maltase, Pepsin, Trypsin & Lipase",
        },
        explain: [
          "**Physical digestion** is the breakdown of food into smaller pieces **without chemical change to the food molecules** — its entire purpose is to **increase the surface area of food** for enzymes in chemical digestion! Start in the mouth with the **four types of human teeth (Figure 7.11)**: sharp chisel-edged **incisors** bite and cut food; pointed **canines** tear and hold food; broad ridged **premolars** and **molars** crush and grind food. Know every label on a **tooth cross-section (Figure 7.10)**: ultra-hard outer **enamel** protects the crown; bone-like **dentine** lies underneath; the hollow centre holds living **pulp** containing **nerves** (pain/temperature sensors) and **blood vessels** (feeding living dentine cells); **gum** surrounds the neck; and **cement** + tough **fibres** anchor the root securely into the **jawbone**!",
          "Physical digestion continues in two more places: the muscular **stomach** churns and mixes swallowed food with gastric juice, and in the **duodenum**, **bile** performs a vital Extended physical job: **bile salts emulsify** large globs of fat into thousands of microscopic droplets — dramatically increasing **surface area** so lipase works much faster! Meanwhile, check the two pH-control chemicals examiners ALWAYS ask about: **(1) Hydrochloric acid (HCl)** in stomach gastric juice has TWO jobs — **killing harmful microorganisms (bacteria)** swallowed with food, AND providing the **acidic optimum pH (~2)** for the stomach protease **pepsin**. **(2) Bile** (made in the liver, stored in the gall bladder) is an **alkaline mixture** that **neutralises** acidic chyme leaving the stomach, creating the slightly alkaline pH (~8) needed for pancreatic enzymes (**trypsin, amylase, lipase**) in the duodenum!",
          "**Chemical digestion** breaks **large insoluble molecules** into **small soluble molecules** so they can be absorbed (Figure 7.12). Study the master enzyme table below carefully — for Extended 0610, notice TWO high-mark specifics: **(1) Starch takes TWO enzymes** — **amylase** (secreted by salivary glands into the mouth AND by the pancreas into the duodenum) breaks starch into **maltose**, then **maltase** anchored directly on the **membranes of the epithelium lining the small intestine** finishes breaking maltose into **glucose**! **(2) Proteins use TWO pH-matched proteases** — **pepsin** secreted by stomach walls works at acidic pH 2, and **trypsin** secreted by the pancreas works in alkaline conditions in the duodenum, breaking proteins into **amino acids**! And **lipase** (from the pancreas into the duodenum) hydrolyses emulsified fats into **fatty acids and glycerol**.",
        ],
        comparisonTable: {
          title: "Complete Digestive Enzymes Master Sheet (0610 Core + Extended)",
          headers: ["Enzyme", "Where Secreted", "Where It Acts", "Optimum pH", "Substrate → Product(s)"],
          rows: [
            ["Salivary amylase", "Salivary glands", "Mouth", "Neutral (~7)", "Starch → Maltose (simple reducing sugar)"],
            ["Pancreatic amylase", "Pancreas", "Small intestine (duodenum)", "Slightly alkaline (~8)", "Starch → Maltose"],
            ["Maltase (Extended)", "Small-intestine epithelial cells", "Membranes of small-intestine epithelium", "Alkaline (~8)", "Maltose → Glucose"],
            ["Pepsin (protease)", "Stomach wall (gastric glands)", "Stomach", "Acidic (~2, via HCl)", "Protein → Polypeptides / Amino acids"],
            ["Trypsin (protease, Ext.)", "Pancreas", "Small intestine (duodenum)", "Slightly alkaline (~8)", "Protein → Polypeptides / Amino acids"],
            ["Lipase", "Pancreas", "Small intestine (duodenum)", "Slightly alkaline (~8)", "Fats & oils → Fatty acids + Glycerol"],
            ["Bile (NOT an enzyme!)", "Made in liver · Stored in gall bladder", "Small intestine (duodenum)", "Alkaline", "Physical emulsification of fats + neutralises stomach HCl"],
          ],
        },
        keyWords: [
          { term: "Physical digestion", meaning: "Breaking food into smaller pieces without chemical change, increasing surface area for enzymes." },
          { term: "Chemical digestion", meaning: "Breaking large insoluble food molecules into small soluble molecules that can be absorbed." },
          { term: "Emulsification", meaning: "Physical breakdown of large fat droplets into tiny droplets by bile salts, increasing surface area for lipase." },
          { term: "Maltase", meaning: "Enzyme on small-intestine epithelial membranes that breaks maltose into glucose." },
          { term: "Pepsin & Trypsin", meaning: "Two proteases: pepsin works in acidic stomach (pH 2); trypsin works in alkaline duodenum (pH ~8)." },
        ],
        workedExample: {
          number: "7.1",
          title: "Explaining Bile + Lipase Digestion of Fats (Full 4/4 Extended Answer)",
          problem:
            "Explain how bile and lipase work together in the duodenum to digest butter. [4]",
          steps: [
            {
              heading: "Step 1 · Bile's alkaline neutralisation role [1 mark]",
              body: "Bile is alkaline, so it neutralises the acidic mixture (HCl + chyme) arriving from the stomach, providing an optimum alkaline pH for pancreatic lipase.",
            },
            {
              heading: "Step 2 · Bile's physical emulsification role [2 marks]",
              body: "Bile physically emulsifies large butter fat globules into thousands of smaller droplets, massively increasing the surface area for lipase to act upon.",
            },
            {
              heading: "Step 3 · Lipase's chemical digestion role [1 mark]",
              body: "Pancreatic lipase then chemically breaks down the fat molecules into small, soluble fatty acids and glycerol.",
            },
          ],
          answer:
            "Bile neutralises acidic chyme from the stomach to provide optimum alkaline pH for lipase, and emulsifies large fat globules into tiny droplets to increase surface area; lipase then chemically digests fats into fatty acids and glycerol.",
        },
        quickQuestions: [
          {
            q: "5. State TWO functions of hydrochloric acid in the stomach.",
            a: "(1) Kills harmful microorganisms (bacteria) ingested with food; (2) provides the acidic optimum pH (~2) for the protease enzyme pepsin.",
          },
          {
            q: "6. Where EXACTLY in the small intestine does maltase break down maltose into glucose?",
            a: "On the **cell membranes of the epithelium lining the small intestine** (on the surface of microvilli!).",
          },
        ],
        examTip:
          "THE #1 BIOLOGY TRAP: NEVER call bile an enzyme, and NEVER say 'bile digests fats into fatty acids'! Bile **emulsifies** fats physically and **neutralises** acid; **lipase** digests fats chemically.",
      },
      {
        section: "7.4",
        title: "Absorption & assimilation (Villi & Microvilli)",
        audioScript:
          "Section 7.4: Absorption and assimilation. Once large food molecules have been broken down into small soluble glucose, amino acids, fatty acids, and glycerol, they must cross into the bloodstream. Absorption of nutrients happens in the small intestine, especially the ileum. To absorb nutrients at lightning speed, the inner lining of the ileum is folded into millions of tiny finger-like projections called villi — and the surface membrane of each epithelial cell is folded even further into microscopic microvilli. Memorise all four villus adaptations for guaranteed Paper 4 marks. First, villi and microvilli create an enormous internal surface area for rapid diffusion and active transport. Second, the epithelium covering each villus is only one cell thick, giving a very short diffusion distance. Third, each villus contains a dense network of blood capillaries that rapidly carry absorbed glucose, amino acids, vitamins, mineral ions, and water away into the hepatic portal vein to the liver — maintaining a steep concentration gradient. Fourth, a central vessel called a lacteal absorbs fatty acids and glycerol into the lymphatic system. Finally, remember two water facts: MOST water is absorbed in the small intestine, while the remaining water is absorbed in the colon before faeces are stored in the rectum and egested.",
        easyHook:
          "Picture the inside of your small intestine like a plush bath towel instead of a smooth plastic pipe: millions of tiny finger-like loops (**villi**) covered in even tinier bristles (**microvilli**) pack the surface area of a tennis court inside your belly!",
        analogy:
          "A villus works like a microscopic sponge with built-in express pipes: microvilli maximise contact area, a one-cell wall keeps the crossing instant, and flowing blood plus a central lacteal sweep nutrients away so diffusion never stalls.",
        markSchemeTraps: [
          {
            wrong: "All digested food molecules are absorbed into blood capillaries.",
            right: "Glucose and amino acids are absorbed into blood capillaries, while fatty acids and glycerol enter the central lacteal.",
            why: "Cambridge mark schemes explicitly separate the capillary route from the lacteal route.",
          },
          {
            wrong: "Villi have a thin cell wall for faster diffusion.",
            right: "The epithelium of a villus is one cell thick, giving a very short diffusion distance for faster absorption.",
            why: "Animal cells do NOT have cell walls! Always say 'wall of the villus is one cell thick' or 'thin epithelium', never 'thin cell wall'.",
          },
        ],
        stepChain: {
          title: "The 4 Diffusion Superpowers of Every Ileum Villus",
          steps: [
            { label: "1. Huge Surface Area", detail: "Millions of finger-like villi topped with microscopic microvilli let huge volumes of food cross at once." },
            { label: "2. Ultra-Short Distance", detail: "Epithelium covering each villus is just ONE cell thick so molecules cross in a fraction of a second." },
            { label: "3. Steep Gradient (Capillaries)", detail: "Dense blood capillaries sweep glucose & amino acids straight to the liver via the hepatic portal vein." },
            { label: "4. Lipid Express Lane (Lacteal)", detail: "Central lacteal vessel absorbs fatty acids & glycerol into lymph — and remember: MOST water is absorbed in the small intestine!" },
          ],
        },
        subheadings: {
          0: "Villi & microvilli: massive internal surface area in the ileum",
          1: "Structure of a single villus: Blood capillaries vs Lacteal & Water absorption",
        },
        explain: [
          "By the time digested food leaves the duodenum and enters the **ileum** (the second, longest region of the small intestine), starch has become **glucose**, proteins have become **amino acids**, and fats have become **fatty acids and glycerol**. **Absorption** is the movement of these small soluble nutrients from the small intestine into the blood (by **diffusion** and **active transport**). Look at the real scanning electron micrograph in **Figure 7.13**: the inner wall of the ileum is covered in millions of finger-like folds (~1 mm tall) called **villi** (singular: **villus**), and the outer cell membrane of every epithelial cell is folded again into thousands of microscopic **microvilli** — creating an astonishing internal surface area so huge quantities of nutrients cross simultaneously!",
          "Zoom inside a single villus (**Figure 7.14**) and learn its exact transport plumbing: **(1) One-cell-thick epithelium** gives a **very short diffusion distance** (and goblet cells secrete protective mucus, while microvilli membranes carry maltase!). **(2) Dense blood capillary network** absorbs **glucose, amino acids, vitamins, mineral ions, and water** — flowing blood constantly sweeps absorbed molecules away, maintaining a **steep concentration gradient** for continuous diffusion! All villus capillaries join into the **hepatic portal vein**, delivering nutrient-rich blood straight to the **liver** for **assimilation** (storing excess glucose as glycogen, building new proteins, or breaking down excess amino acids). **(3) Central lacteal** absorbs **fatty acids and glycerol** into lymph! And don't miss this Core favourite: **MOST water is absorbed in the small intestine**, while **some remaining water is also absorbed in the colon**!",
        ],
        comparisonTable: {
          title: "4-Mark Villus Adaptations Cheat Table (Feature → Functional Benefit)",
          headers: ["Villus Structure", "Exact Substances Handled", "Why It Speeds Up Absorption (Exam Mark!)"],
          rows: [
            ["Villi & Microvilli", "All digested nutrients (glucose, amino acids, fatty acids, glycerol, water)", "Creates a HUGE internal surface area for rapid diffusion & active transport"],
            ["One-cell-thick epithelium", "All absorbed molecules crossing wall", "Provides a very SHORT diffusion distance across into capillaries/lacteal"],
            ["Dense blood capillary network", "Glucose, amino acids, vitamins, mineral ions, water → hepatic portal vein → liver", "Rapidly carries nutrients away in flowing blood, maintaining a steep concentration gradient"],
            ["Central lacteal", "Fatty acids and glycerol (reassembled into fat droplets)", "Transports absorbed lipids away through the lymphatic system"],
          ],
        },
        keyWords: [
          { term: "Villi (singular: villus)", meaning: "Millions of tiny finger-like projections lining the small intestine wall that massively increase surface area." },
          { term: "Microvilli", meaning: "Microscopic folds on the surface cell membrane of villus epithelial cells that further increase surface area." },
          { term: "Lacteal", meaning: "Central lymph vessel inside a villus that absorbs fatty acids and glycerol." },
          { term: "Hepatic portal vein", meaning: "Blood vessel carrying absorbed glucose and amino acids from villi capillaries directly to the liver." },
        ],
        quickQuestions: [
          {
            q: "7. Name the exact vessel inside a villus that absorbs (a) glucose & amino acids, and (b) fatty acids & glycerol.",
            a: "(a) **Blood capillaries** (leading to the hepatic portal vein); (b) **Lacteal**.",
          },
          {
            q: "8. True or false: 'Most water is absorbed in the large intestine (colon).' Correct it if false!",
            a: "**False!** **Most** water is absorbed in the **small intestine**, and **some** remaining water is absorbed in the **colon**.",
          },
        ],
        examTip:
          "On a 3- or 4-mark 'Explain how villi are adapted for absorption' question, NEVER just list structures ('microvilli, thin wall, capillaries') — ALWAYS link each one to its benefit ('large surface area', 'short diffusion distance', 'maintains concentration gradient')!",
      },
    ],
    examPrep: [
      {
        tag: "Human Nutrition Extended · Q1–Q5",
        pattern: "Balanced diet tables, daily energy bar charts & pregnancy / calcium / fibre reasoning",
        steps: [
          "Define balanced diet using BOTH parts: contains ALL essential nutrient groups + in the **correct proportions/amounts** for age, sex, and activity.",
          "Match deficiencies instantly: Vitamin C → Scurvy; Vitamin D / Calcium → Rickets; Iron → Anaemia; Lack of Fibre → Constipation.",
          "For energy bar charts (Fig. 7.2 / Q3b): quote exact MJ values, note males > females, teenagers highest (rapid growth), pregnant females higher (fetus growth + carrying extra mass).",
        ],
        modelPhrase:
          "A balanced diet provides carbohydrates, fats, proteins, vitamins, mineral ions, water, and fibre in the right proportions for a person's age, sex, and activity level.",
        watchOut: "Forgetting to subtract bar-chart values accurately or saying 'excess fat causes scurvy' — excess fat/energy links to **obesity, coronary heart disease, and type 2 diabetes**!",
        warmUp: {
          q: "In a stacked food bar chart, meat has 0% fibre and 16% fat, while wholemeal bread has 8% fibre and 48% carbohydrate. Why does eating only meat cause constipation?",
          a: "Meat contains NO dietary fibre (cellulose), so there is insufficient bulk to stimulate peristalsis along the alimentary canal.",
        },
      },
      {
        tag: "Paper 4 · Digestive Enzymes & Bile",
        pattern: "Complete an enzyme table (secretion site, action site, pH, substrate → product) & bile function",
        steps: [
          "Starch: amylase (salivary/pancreatic) → maltose; maltase (small-intestine epithelial membranes) → glucose.",
          "Protein: pepsin (stomach, acidic pH 2 via HCl) and trypsin (pancreas → duodenum, alkaline pH ~8 via bile) → amino acids.",
          "Fats: bile EMULSIFIES (physical, NOT an enzyme!) + neutralises acid; lipase (pancreas → duodenum) → fatty acids + glycerol.",
        ],
        modelPhrase:
          "Amylase breaks down starch to maltose, and maltase on the epithelial membranes of the small intestine breaks down maltose to glucose.",
        watchOut: "Writing that starch goes straight to glucose via amylase in an Extended Paper 4 question — always include **maltose** and **maltase**!",
        warmUp: {
          q: "If a gallstone blocks the bile duct, explain TWO reasons why fat digestion slows down in the duodenum.",
          a: "(1) Fats are not emulsified into small droplets, so surface area for lipase stays low; (2) acidic stomach chyme is not neutralised, so lipase is not at its optimum alkaline pH.",
        },
      },
      {
        tag: "Paper 4 Extended · Villus Structure & Absorption",
        pattern: "Label villus diagram & explain 3–4 adaptations for rapid absorption",
        steps: [
          "Feature 1: Villi + microvilli → huge surface area.",
          "Feature 2: One-cell-thick epithelium → short diffusion distance.",
          "Feature 3: Dense capillary network → carries away glucose/amino acids (maintains steep concentration gradient).",
          "Feature 4: Central lacteal → absorbs fatty acids and glycerol.",
        ],
        modelPhrase:
          "Villi and microvilli provide a very large surface area; the one-cell-thick wall creates a short diffusion distance; dense capillaries transport glucose and amino acids away to maintain a steep concentration gradient; lacteals absorb fatty acids and glycerol.",
        watchOut: "Writing 'cell wall is one cell thick' instead of 'villus wall / epithelium is one cell thick' — animal cells do NOT have cell walls!",
        warmUp: {
          q: "Which organ receives glucose and amino acids first via the hepatic portal vein after absorption from the ileum?",
          a: "The **liver** (where nutrients are processed and assimilated, e.g. excess glucose stored as glycogen).",
        },
      },
    ],
    summaryRows: [
      { text: "A balanced diet supplies carbohydrates, fats/oils, proteins, vitamins (C, D), mineral ions (calcium, iron), fibre (peristalsis), and water in suitable proportions." },
      { text: "Lack of vitamin C causes scurvy; lack of vitamin D (or calcium) causes rickets; lack of iron causes anaemia." },
      { text: "Alimentary canal: mouth → oesophagus → stomach → duodenum & ileum → colon, rectum & anus. Associated organs: salivary glands, liver, gall bladder, pancreas." },
      { text: "Five stages: ingestion (in), digestion (breakdown), absorption (into blood), assimilation (use by cells), egestion (undigested faeces out)." },
      { text: "Physical digestion (teeth, stomach churning, bile emulsification) increases surface area without chemical change to food molecules." },
      { text: "HCl in gastric juice kills harmful bacteria and gives acidic pH (~2) for pepsin; alkaline bile neutralises stomach acid and emulsifies fats.", extended: true },
      { text: "Chemical digestion: amylase (starch → maltose), maltase on small-intestine epithelium (maltose → glucose), pepsin & trypsin (protein → amino acids), lipase (fats → fatty acids + glycerol).", extended: true },
      { text: "Ileum villi & microvilli maximise surface area with a one-cell-thick epithelium, blood capillaries (glucose/amino acids → hepatic portal vein), and lacteals (fatty acids & glycerol); most water is absorbed in the small intestine.", extended: true },
    ],
  },
};
