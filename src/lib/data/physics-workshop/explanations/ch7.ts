import type { ChapterDeepExplanations } from "./types";

export const CH7_EXPLANATIONS: ChapterDeepExplanations = {
  chapterNumber: 7,
  mcqs: {
    1: {
      inPlainEnglish:
        "Three of these fuels store energy inside chemical bonds that we release by burning them, while one stores energy in a completely different way. Pick the odd one out.",
      conceptFromZero:
        "A chemical energy store holds energy in the chemical bonds between atoms—you release it through a chemical reaction such as burning (combustion) in oxygen. Fossil fuels (coal, oil, natural gas) and biofuels (wood, ethanol, biogas) are all chemical energy stores. Nuclear fuel (like uranium) is NOT burned; its energy sits deep inside the tiny core (nucleus) of each atom, which is a nuclear energy store.",
      steps: [
        "Check what 'store of chemical energy' means: any fuel you burn in oxygen to release heat.",
        "Test biofuel (wood, crop ethanol, or biogas): it is burned in oxygen, so it IS a chemical energy store.",
        "Test coal and oil: both are fossil fuels burned in power stations and engines, so both ARE chemical energy stores.",
        "Test nuclear fuel (uranium): it does not burn at all—energy is released by splitting atomic nuclei (nuclear fission), so it holds a nuclear energy store, not a chemical one.",
      ],
      whyRightAndWrong:
        "C (nuclear fuel) is right because uranium stores energy in its nuclear store (inside atomic nuclei), not in chemical bonds. A (biofuel), B (coal), and D (oil) are all wrong because every one of them is a chemical fuel burned in oxygen to release energy.",
    },
    2: {
      inPlainEnglish:
        "Trace the exact order of machines inside a nuclear power station from the uranium fuel at the start to electricity coming out at the end.",
      conceptFromZero:
        "Almost every thermal power station—whether it uses coal, gas, or nuclear fuel—works like a giant kettle connected to a pinwheel. First, the fuel heats water into high-pressure steam inside a reactor and boiler. Next, that rushing steam pushes and spins the blades of a turbine. Finally, the spinning turbine turns a generator (spinning magnets and coils of wire) to produce electricity.",
      steps: [
        "Start with the energy source: nuclear fuel undergoes fission inside the reactor to release thermal (heat) energy.",
        "Follow the heat: the reactor and boiler use that thermal energy to boil water into high-pressure steam.",
        "Follow the steam: the fast-moving steam pushes and spins the turbines (kinetic energy).",
        "Finish at electricity: the spinning turbines turn the generator, which produces electrical energy. That gives the order: nuclear fuel → reactor and boiler → turbines → generator.",
      ],
      whyRightAndWrong:
        "D is right because it follows the real physical chain: fuel heats water in the reactor/boiler → steam spins turbines → turbines drive the generator. A and B are wrong because they put the generator right after the fuel before anything is even spinning. C is wrong because it swaps the last two steps—a generator cannot spin a turbine to make electricity; the turbine must spin the generator.",
    },
    3: {
      inPlainEnglish:
        "Pick the one energy resource from the list that will eventually run out because nature cannot replace it fast enough.",
      conceptFromZero:
        "Renewable energy resources are naturally replenished at least as fast as we use them, so they will not run out on a human timescale (solar, wind, waves, hydroelectric, tidal, geothermal, and replanted biofuels). Non-renewable resources exist in a fixed, finite amount—once we use them, they take millions of years to form again (or cannot form again at all). There are only two non-renewable groups in IGCSE Physics: fossil fuels (coal, oil, natural gas) and nuclear fuel (uranium).",
      steps: [
        "Recall the short list of non-renewable resources: coal, oil, natural gas (the three fossil fuels), and nuclear fuel.",
        "Scan the four options for anything on that non-renewable list.",
        "Spot natural gas in option B: it is a fossil fuel formed from ancient sea organisms buried for millions of years, so our underground supply is finite.",
        "Double-check the other three (geothermal, solar, wind): Earth's internal heat, sunlight, and moving air are all continuously replenished, so they are renewable.",
      ],
      whyRightAndWrong:
        "B (natural gas) is right because it is a finite fossil fuel that takes millions of years to form and will run out as we burn it. A (geothermal), C (solar), and D (wind) are all wrong because they are naturally replenished and classified as renewable.",
    },
    4: {
      inPlainEnglish:
        "Compare four types of power stations and pick the one that pumps the most polluting gases into the air for every unit of electricity it makes.",
      conceptFromZero:
        "Atmospheric pollution from power stations comes mainly from burning fossil fuels (coal, oil, natural gas), which releases carbon dioxide (a greenhouse gas that drives global warming) and other exhaust gases into the air. Power stations that do not burn any fuel during operation—like hydroelectric, wind, and nuclear—do not release smoke or greenhouse gases into the atmosphere.",
      steps: [
        "Notice the exact phrase 'atmospheric pollution'—this specifically means polluting gases released into the air.",
        "Check which power station burns a fuel in air: a gas-fired power station burns natural gas (methane), producing carbon dioxide (CO₂) and some nitrogen oxides.",
        "Check hydroelectric and wind: both use moving water or air to spin turbines with zero burning and zero exhaust gases.",
        "Check nuclear: although nuclear stations create hazardous radioactive waste, that waste is solid/sealed and stored away—the station burns nothing and releases no CO₂ or smoky gases into the atmosphere (only harmless water vapour from cooling towers).",
      ],
      whyRightAndWrong:
        "A (gas-fired power station) is right because burning natural gas directly emits carbon dioxide (a greenhouse gas) into the atmosphere. B (hydroelectric) and D (wind farm) are wrong because they emit no atmospheric pollutants during operation. C (nuclear power station) is a classic trap—it creates radioactive waste, not atmospheric pollution, during normal operation.",
    },
    5: {
      inPlainEnglish:
        "Read the two-column table carefully and pick the single row where the left column is a true advantage of wind turbines AND the right column is a true disadvantage.",
      conceptFromZero:
        "Wind turbines turn the kinetic energy of moving air directly into electricity with no burning involved. Their big advantages are that wind is renewable, free (no fuel needed), and releases no harmful gases or CO₂ while running. Their main disadvantages are that wind speed changes all the time (a variable/intermittent supply), they can be noisy or visually intrusive, and many turbines are needed to match one large thermal power station.",
      steps: [
        "Check both columns of every row—if even one column is false or in the wrong column, eliminate that row.",
        "Test Row A: 'no fuel needed' is a true advantage, but 'harmful gases released' is FALSE because wind turbines burn nothing.",
        "Test Row B: 'variable supply' is a disadvantage (placed in the Advantage column!), and 'fuel needed' is FALSE.",
        "Test Row C: 'no harmful gases released' is a TRUE advantage, and 'variable supply' (output depends on whether the wind blows) is a TRUE disadvantage.",
        "Test Row D: 'noisy' is a valid disadvantage, but 'constant supply' is FALSE because wind is intermittent, not constant.",
      ],
      whyRightAndWrong:
        "C is right because wind turbines release no harmful gases during operation (true advantage) and suffer from a variable supply when wind speed rises or falls (true disadvantage). A fails because wind turbines do not release harmful gases. B fails because both entries are wrong (variable supply is a disadvantage, and no fuel is needed). D fails because wind does not give a constant supply.",
    },
    6: {
      inPlainEnglish:
        "Each row gives a power station plus two yes/no facts: is it renewable, and does it emit CO₂? Find the only row where BOTH yes/no answers are true.",
      conceptFromZero:
        "Keep two separate checklists in your head so you never mix them up. First, 'Renewable?' asks whether nature keeps refilling the resource (yes for hydro, wind, solar, tidal, waves, geothermal, biofuels; no for coal, oil, gas, nuclear). Second, 'Emits CO₂?' asks whether the station burns carbon-based fuel during operation (yes for fossil fuels; no for hydro, wind, solar, tidal, geothermal, and nuclear).",
      steps: [
        "Check Row A (hydroelectric): water is refilled by rain in the water cycle → Renewable = yes (correct). Water spins turbines without burning fuel → Emits CO₂ = no (correct). Both match!",
        "Verify Row B (coal-fired): coal is finite → Renewable = no (correct), BUT burning coal releases huge amounts of CO₂, so 'Emits CO₂ = no' is FALSE.",
        "Verify Row C (wind turbine): wind IS renewable and does NOT emit CO₂, so 'no | yes' has both columns backwards.",
        "Verify Row D (nuclear power station): uranium is finite (non-renewable) and fission emits NO CO₂, so 'yes | yes' has both columns wrong.",
      ],
      whyRightAndWrong:
        "A is right because hydroelectric power is both renewable (replenished by the water cycle) and emits no CO₂ during operation. B is wrong because coal definitely emits CO₂. C is wrong because wind is renewable and emits no CO₂. D is wrong because nuclear fuel is non-renewable and emits no CO₂ during operation.",
    },
    7: {
      inPlainEnglish:
        "Pick the one energy resource where the power station has to boil water into steam first instead of letting moving water or air push the turbine directly.",
      conceptFromZero:
        "There are two main ways to spin a power-station turbine. Thermal power stations (coal, oil, gas, biofuel, nuclear, geothermal) first generate heat and use a boiler (or heat exchanger) to turn water into high-pressure steam, which blasts through steam turbines. Direct-flow renewable stations (wind, tides, waves, and hydroelectric water behind a dam) skip the boiler completely—the moving air or flowing water pushes the turbine blades directly.",
      steps: [
        "Ask for each option: 'Is this already moving fluid (water or air) that can push blades directly, or do we have to heat water to make steam?'",
        "Check B (tides): flowing ocean water pushes underwater tidal turbines directly—no boiler needed.",
        "Check C (water behind a dam): falling water from a hydroelectric reservoir pushes water turbines directly—no boiler needed.",
        "Check D (wind): moving air pushes wind turbine blades directly—no boiler needed.",
        "Check A (coal): coal is a solid rock-like fuel, so it must be burned in a furnace/boiler to boil water into steam, and that steam spins the turbines.",
      ],
      whyRightAndWrong:
        "A (coal) is right because coal is burned to heat water in a boiler and produce steam to turn the turbines. B (tides), C (water behind a dam), and D (wind) are wrong because moving water and moving air spin their turbines directly without any boiler or steam.",
    },
    8: {
      inPlainEnglish:
        "Which of these four energy sources is still in the research/experimental stage and is NOT yet used in working commercial power stations to sell electricity to the grid?",
      conceptFromZero:
        "Do not confuse nuclear FISSION with nuclear FUSION. Fission splits heavy uranium nuclei and IS used commercially in hundreds of nuclear power stations today. Fusion joins light hydrogen nuclei together—it is what powers the Sun, and it releases huge energy with very little long-lived radioactive waste. However, keeping plasma at over 100 million °C so that it produces more electricity than it consumes is extremely hard, so commercial fusion power stations do not exist yet.",
      steps: [
        "Check B (solar): rooftop solar panels and giant solar farms generate commercial electricity all over the world.",
        "Check C (tidal): tidal barrages and underwater tidal turbines already supply grid electricity (for example, La Rance in France and Sihwa Lake in South Korea).",
        "Check D (waves): wave-energy converters are already deployed at coastal sites to generate electricity.",
        "Check A (nuclear fusion): scientists can trigger brief fusion reactions in labs (like ITER and JET), but controlled commercial fusion power stations are not yet operating.",
      ],
      whyRightAndWrong:
        "A (nuclear fusion) is right because commercial fusion power stations have not been achieved yet (existing nuclear plants use fission, not fusion). B (solar), C (tidal), and D (waves) are wrong because all three are already used to generate electricity on Earth.",
    },
    9: {
      inPlainEnglish:
        "Most power stations spin a generator to make electricity. Which resource can produce electricity directly without any spinning turbine or generator?",
      conceptFromZero:
        "A generator produces electricity by spinning a coil of wire inside a magnetic field (electromagnetic induction), so coal, gas, nuclear, hydro, wind, tidal, and geothermal stations all rely on spinning turbines and generators. Solar photovoltaic (PV) cells are the standout IGCSE exception: special semiconductor materials (like silicon) absorb light radiation from the Sun and push electrons directly around a circuit with zero moving parts.",
      steps: [
        "Check how each resource turns its energy into electricity.",
        "Uranium (B) boils water into steam → spins a turbine → spins a generator.",
        "Water behind a dam (C) falls through pipes → spins a water turbine → spins a generator.",
        "Wind (D) pushes rotor blades → spins a generator inside the turbine hub.",
        "Radiation from the Sun (A) hits solar photovoltaic cells and is converted directly into electrical energy—no turbine and no generator needed.",
      ],
      whyRightAndWrong:
        "A (radiation from the Sun) is right because solar photovoltaic cells convert light directly into electricity with no moving generator. B (uranium), C (water behind a dam), and D (wind) are all wrong because every one of them must spin a turbine connected to a generator.",
    },
    10: {
      inPlainEnglish:
        "The Sun gets its energy from nuclear fusion. Pick the pair where BOTH resources can be traced all the way back to sunlight from the Sun.",
      conceptFromZero:
        "Almost every energy resource on Earth originally came from nuclear fusion in the Sun: sunlight grows plants (biofuels and ancient fossil fuels), heats air unevenly to create wind (which blows across seas to make waves), and evaporates ocean water to drive the water cycle (hydroelectric). Only THREE resources do NOT come from the Sun—memorise the acronym 'GeT Nuclear': Geothermal (heat from inside Earth), Tidal (mainly the Moon's gravitational pull), and Nuclear fuel (uranium formed in ancient stars before the Sun existed).",
      steps: [
        "Write down the 3 non-solar exceptions ('GeT Nuclear'): Geothermal, Tidal, Nuclear.",
        "Eliminate any pair that contains even ONE of those three exceptions.",
        "Check A (fossil fuels and tidal): contains tidal → eliminate.",
        "Check B (geothermal and nuclear fuel): contains BOTH geothermal and nuclear → eliminate.",
        "Check C (nuclear fuel and tidal): contains BOTH nuclear and tidal → eliminate.",
        "Confirm D (fossil fuels and waves): fossil fuels come from ancient plants/animals that trapped sunlight; waves are pushed by wind, which is caused by uneven solar heating of Earth. Both trace back to solar fusion!",
      ],
      whyRightAndWrong:
        "D (fossil fuels and waves) is right because both ultimately originate from energy radiated by nuclear fusion in the Sun. A, B, and C are all wrong because each includes at least one of the three non-solar exceptions (tidal, geothermal, or nuclear fuel).",
    },
    11: {
      inPlainEnglish:
        "Read all four claims about nuclear fuel and pick the one statement that is scientifically true.",
      conceptFromZero:
        "In a nuclear power station, heavy atomic nuclei (like uranium-235) are split apart in a controlled chain reaction called nuclear fission. This releases a huge amount of thermal energy, which boils water into steam to spin turbines and generators—just like a coal station, except without burning fuel or emitting CO₂. However, nuclear power is non-renewable, does not come from the Sun, and creates dangerous radioactive waste that must be stored safely for thousands of years.",
      steps: [
        "Test A ('obtains its energy from the Sun'): FALSE—nuclear fuel is one of the three non-solar resources (GeT Nuclear); uranium was formed in ancient supernova explosions, not from our Sun.",
        "Test B ('has no environmental impact'): FALSE—although it emits no CO₂, it produces highly toxic radioactive waste and carries serious accident/decommissioning risks.",
        "Test C ('do not need turbines'): FALSE—heat from the reactor boils water into steam specifically to spin turbines that drive generators.",
        "Test D ('energy is released by nuclear fission'): TRUE—splitting heavy uranium nuclei (fission) is exactly how commercial nuclear power stations release energy.",
      ],
      whyRightAndWrong:
        "D is right because commercial nuclear power stations release thermal energy by nuclear fission (splitting heavy nuclei). A is wrong because nuclear fuel does not originate from the Sun. B is wrong because radioactive waste is a major environmental impact. C is wrong because nuclear stations still use steam turbines to turn their generators.",
    },
    12: {
      inPlainEnglish:
        "Go through all seven energy resources one by one, decide whether each is renewable or non-renewable, and count how many are renewable.",
      conceptFromZero:
        "The fastest, zero-mistake way to classify renewable vs non-renewable in IGCSE Physics is to spot the tiny non-renewable list first: ONLY fossil fuels (coal, oil, natural gas) and nuclear fuel (uranium) are non-renewable. Every other standard resource—solar, wind, waves, hydroelectric, tidal, geothermal, and biofuels (because new plants can be grown)—is renewable.",
      steps: [
        "List and label items (1) to (4): (1) biofuels → RENEWABLE (crops/trees can be replanted); (2) fossil fuels → NON-RENEWABLE (finite, millions of years to form); (3) tides → RENEWABLE (driven continuously by the Moon's gravity); (4) geothermal → RENEWABLE (Earth's underground heat lasts billions of years).",
        "List and label items (5) to (7): (5) hydroelectric → RENEWABLE (rain refills reservoirs via the water cycle); (6) light from the Sun → RENEWABLE (continuous solar radiation); (7) nuclear fuel → NON-RENEWABLE (finite uranium ore).",
        "Count the RENEWABLE items: (1) biofuels, (3) tides, (4) geothermal, (5) hydroelectric, and (6) light from the Sun.",
        "Total renewable count = 5 (with only 2 non-renewable: fossil fuels and nuclear fuel), which matches option C.",
      ],
      whyRightAndWrong:
        "C (5) is right because five resources are renewable (biofuels, tides, geothermal, hydroelectric, sunlight) and only two are non-renewable (fossil fuels and nuclear fuel). A (3) and B (4) miss renewable resources—students most often wrongly mark biofuels or geothermal as non-renewable. D (6) mistakenly counts either nuclear fuel or fossil fuels as renewable.",
    },
  },
  structuredParts: {
    "1:(a)": {
      inPlainEnglish:
        "Give two clear reasons why generating electricity from ocean tides is better than burning coal—and do NOT mention money or building costs, because the question explicitly bans them.",
      conceptFromZero:
        "Tidal turbines sit underwater where ocean tides flow back and forth twice a day because of the Moon's gravitational pull. Unlike a coal-fired power station, a tidal turbine never runs out of its energy source (it is renewable), never needs fuel mined or delivered, never burns anything (so it releases zero CO₂ or greenhouse gases during operation), and—unlike wind or solar—tides can be predicted accurately years in advance.",
      steps: [
        "Notice the restriction '(ignore building and other costs)'—cross out 'cheaper' or 'low running cost' from your brain immediately so you do not throw away marks.",
        "Pick your strongest first advantage (1 mark): tidal energy is renewable / will not run out (whereas coal is finite and non-renewable).",
        "Pick your strongest second advantage (1 mark): tidal power produces no carbon dioxide (CO₂) or greenhouse gases during operation (whereas burning coal emits CO₂, causing global warming, and acid-rain gases like SO₂).",
        "Backup valid points if you prefer: no fuel is needed, or tides are highly predictable.",
      ],
      watchOut:
        "Two classic traps lose marks here: writing about cost ('no fuel cost' / 'cheaper') when the question explicitly says 'ignore building and other costs', and writing vague phrases like 'no pollution' or 'eco-friendly' instead of specifically naming 'no CO₂ / no greenhouse gas emissions'.",
    },
    "1:(b)": {
      inPlainEnglish:
        "Now give two clear drawbacks of using underwater tidal turbines compared with a coal-fired power station—again, without mentioning costs.",
      conceptFromZero:
        "A coal-fired power station can be built almost anywhere and can burn coal 24 hours a day to supply steady power whenever people switch on lights. Tidal turbines only work at specific coastal or estuary sites with strong tidal currents, their power drops to zero during slack tide (when the tide pauses to turn around), they generally produce less power per site, and underwater blades or cables can disturb marine wildlife or block ships.",
      steps: [
        "Keep the rule '(ignore building and other costs)' firmly in mind—do NOT write 'expensive to build' or 'high maintenance cost'.",
        "State your first clear disadvantage (1 mark): power output is intermittent / not continuous—it drops to zero at slack tide (between high and low tide), so it cannot always match peak demand on its own.",
        "State your second clear disadvantage (1 mark): it can only be built in specific coastal/estuary locations with strong tides (unlike coal stations, which can be built inland).",
        "Other valid mark-earning points: can harm marine habitats/wildlife (such as fish), can obstruct shipping, or gives lower power output per site than a large coal station.",
      ],
      watchOut:
        "Do NOT write 'expensive to build'—the prompt explicitly says to ignore costs, so examiners award 0 marks for money answers. Also do not say 'depends on the weather'—tides are caused by gravity, not wind or sunshine, so describe the problem as intermittent output / pauses at slack tide.",
    },
    "2:(a)": {
      inPlainEnglish:
        "This 2-mark 'State and explain' question asks you to do two jobs: first give a one-word verdict (renewable or non-renewable), then explain WHY using the proper definition of renewable.",
      conceptFromZero:
        "Wind is moving air created because the Sun heats different parts of Earth's surface unevenly, causing warm air to rise and cooler air to rush in. Because the Sun keeps shining every day, nature continuously creates new wind at least as fast as our wind turbines use it. Any resource that is naturally replenished and will not run out is called renewable.",
      steps: [
        "Job 1 — State (1 mark): write clearly 'It is renewable.'",
        "Job 2 — Explain (1 mark): explain what makes wind renewable—'Wind is naturally replenished (by uneven heating of the Earth by the Sun) at least as fast as it is used, so it will not run out.'",
        "Check that you have both parts: the verdict + the reason. Together they secure 2/2 marks.",
      ],
      watchOut:
        "Do not write 'it can be reused' or 'you can use the same wind again'—examiners reject 'reused'. Always use the exact phrase 'naturally replenished' or 'will not run out'.",
    },
    "2:(b)": {
      inPlainEnglish:
        "Name any two energy resources whose original energy does NOT come from the Sun.",
      conceptFromZero:
        "Sunlight drives almost everything on Earth: photosynthesis (biofuels and fossil fuels), uneven heating of air (wind and waves), and the water cycle (hydroelectric). Only three resources do NOT trace back to the Sun—remember 'GeT Nuclear': Geothermal (heat from radioactive decay and hot rocks deep inside Earth), Tidal (mainly the Moon's gravitational pull on oceans), and Nuclear fuel (energy stored inside uranium nuclei formed long before our Sun existed).",
      steps: [
        "Recall the 3-word memory hook 'GeT Nuclear': Geothermal, Tidal, Nuclear.",
        "Pick any two of the three (for example: 'geothermal' and 'nuclear').",
        "Double-check that neither answer is wind, waves, hydro, biofuel, or fossil fuels—all five of those DO come from the Sun.",
      ],
      watchOut:
        "Many students mistakenly write 'fossil fuels' or 'hydroelectric' because they don't look sunny—remember that coal/oil/gas came from ancient sunlight-fed plants, and hydro depends on the Sun evaporating water to make rain! Stick strictly to Geothermal, Tidal, or Nuclear.",
    },
    "2:(c)": {
      inPlainEnglish:
        "Name the exact physics energy store held inside (1) fossil fuels and (2) water trapped high up behind a hydroelectric dam.",
      conceptFromZero:
        "IGCSE 0625 uses specific official names for energy stores (such as chemical, gravitational potential, kinetic, elastic potential, thermal, nuclear). Fossil fuels (coal, oil, gas) hold energy in the chemical bonds between atoms—that is a chemical energy store. Water held high up behind a dam has been lifted against Earth's gravity, so it holds a gravitational potential energy store (it only transfers into kinetic energy once the gates open and the water starts rushing downhill).",
      steps: [
        "For (1) fossil fuels: energy is stored in chemical bonds and released by burning → write 'chemical (energy store)' [1 mark].",
        "For (2) water behind hydroelectric dams: the water is stored at a high elevation above the turbines → write 'gravitational potential (energy store)' [1 mark].",
        "Check that both answers use the exact syllabus store names rather than vague descriptions.",
      ],
      watchOut:
        "For (2), never write just 'potential energy'—examiners require the word 'gravitational' (gravitational potential energy) to distinguish it from elastic potential energy. Also do not write 'kinetic energy', because water *behind* a dam is still waiting at height, not yet falling.",
    },
    "3:(a)": {
      inPlainEnglish:
        "Explain step by step how a geothermal power station turns heat from deep underground into useful electricity.",
      conceptFromZero:
        "Deep underground in volcanic or geologically active regions, radioactive decay and Earth's hot interior keep rocks at very high temperatures. A geothermal power station cannot plug wires directly into hot rocks—instead, it uses those hot rocks as a natural underground boiler! Cold water is pumped down pipes into the hot rocks, boils into high-pressure steam, rushes back up to the surface, and spins a turbine connected to an electrical generator.",
      steps: [
        "Step 1 (1 mark): Cold water is pumped down underground pipes into hot rocks, where thermal energy heats the water and turns it into high-pressure steam.",
        "Step 2 (1 mark): The rising steam flows through and spins a turbine, which turns an electrical generator to produce electricity.",
        "Check the full chain in your sentence: cold water → hot underground rocks → steam → turbine → generator.",
      ],
      watchOut:
        "Students often lose the second mark by stopping at 'hot rocks turn water into steam' or claiming 'hot rocks generate electricity directly'. Always explicitly mention BOTH 'turbine' AND 'generator' to guarantee full marks.",
    },
    "3:(b) (i)": {
      inPlainEnglish:
        "A pumped-storage station lifts 4.0 × 10⁵ kg of water up a height of 180 m when electricity is cheap. Calculate how much gravitational potential energy (in joules) is stored in that raised water.",
      conceptFromZero:
        "Lifting an object higher in a gravitational field stores energy in its gravitational potential energy (GPE) store. The heavier the mass (m), the stronger gravity (g), and the greater the height gained (Δh), the more energy is stored: ΔEₚ = m × g × Δh. Pumped-storage hydroelectric stations use this idea like a giant water battery—pumping water uphill during quiet night hours so they can let it fall back down to generate electricity at peak times.",
      steps: [
        "Write down the known values with SI units: mass m = 4.0 × 10⁵ kg, gravitational field strength g = 9.8 N/kg, height change Δh = 180 m (all already in standard SI units: kg, N/kg, m).",
        "Write the formula for gravitational potential energy: ΔEₚ = m × g × Δh.",
        "Substitute the numbers carefully: ΔEₚ = (4.0 × 10⁵) × 9.8 × 180.",
        "Multiply step by step: first 4.0 × 10⁵ × 9.8 = 3.92 × 10⁶ N (the weight of the water), then 3.92 × 10⁶ × 180 = 705,600,000 J = 7.056 × 10⁸ J.",
        "Round to 2 significant figures (matching 4.0 × 10⁵, 9.8, and 180): 7.1 × 10⁸ J (and keep the unrounded 7.056 × 10⁸ J in your calculator for part (b)(ii)).",
      ],
      watchOut:
        "Two common mistakes: using g = 10 N/kg instead of the g = 9.8 N/kg stated in the question, and mistyping standard form on a calculator (use the ×10ˣ or EXP button for 4.0 × 10⁵ so you don't end up off by a factor of 10).",
    },
    "3:(b) (ii)": {
      inPlainEnglish:
        "When that stored water is released back downhill, the turbines produce 5.3 × 10⁸ J of useful electricity. Calculate what percentage of the stored energy became useful electricity (the efficiency).",
      conceptFromZero:
        "No machine is 100% efficient—as water rushes down pipes and spins turbines, some energy is always wasted as thermal energy due to friction, water drag, and electrical resistance in wires. Efficiency tells you what fraction (or percentage) of the total input energy ends up as useful output energy: Efficiency = (useful energy output ÷ total energy input) × 100%. Because useful output is always smaller than total input, efficiency must ALWAYS be less than 100%.",
      steps: [
        "Identify the useful output and total input: useful electrical energy output = 5.3 × 10⁸ J; total stored GPE input from part (b)(i) = 7.056 × 10⁸ J.",
        "Write the percentage efficiency formula: Efficiency = (useful energy output ÷ total energy input) × 100%.",
        "Substitute the numbers: Efficiency = (5.3 × 10⁸ ÷ 7.056 × 10⁸) × 100%. Notice that the 10⁸ on top and bottom cancel cleanly, leaving (5.3 ÷ 7.056) × 100%.",
        "Calculate the division: 5.3 ÷ 7.056 = 0.7511..., then multiply by 100% to get 75.1%.",
        "Round to 2 significant figures to match the data: 75% (note: using rounded 7.1 × 10⁸ J gives 74.6%, which also rounds to 75%, though keeping unrounded values is always best practice).",
      ],
      watchOut:
        "Never put the bigger number on top—doing (7.056 ÷ 5.3) × 100% gives 133%, which is physically impossible! Also remember to multiply by 100 because the answer line specifies '%' (writing 0.75 instead of 75 loses the final mark).",
    },
    "4:(a)": {
      inPlainEnglish:
        "Name the main energy transfer happening inside a solar photovoltaic (PV) panel—what energy goes in, and what energy comes straight out?",
      conceptFromZero:
        "A solar photovoltaic cell (the dark blue or black panel on roofs and calculators) is made of semiconductor layers that absorb light radiation from the Sun and directly push electrons around an electrical circuit. Unlike a coal, nuclear, or geothermal station, there is no heat engine, no boiling water, no steam, and no spinning turbine—it goes straight from light radiation to electrical energy.",
      steps: [
        "Identify the energy going IN to the solar cell: light (or solar radiation) from the Sun.",
        "Identify the useful energy coming OUT of the solar cell: electrical energy (transferred by electrical working).",
        "Write the transfer clearly in one line: 'Light (solar radiation) is transferred directly into electrical energy.'",
      ],
      watchOut:
        "Do NOT confuse a solar photovoltaic cell (which makes electricity) with a solar thermal water-heating panel (which heats water). Writing 'light to thermal energy' or mentioning 'turbines' will cost you the mark.",
    },
    "4:(b)": {
      inPlainEnglish:
        "Explain in two clear steps why a country or school cannot rely on solar panels alone—it also needs backup power stations or batteries.",
      conceptFromZero:
        "Solar panels only generate electricity when sunlight hits them, so their output is intermittent: it rises at midday in summer, drops sharply under thick clouds, and falls to zero every night. Meanwhile, homes, hospitals, and schools need a continuous, reliable supply of electricity 24 hours a day—often peaking in the evening right after sunset when solar output is zero. Backup generators or battery storage fill that gap so the lights stay on.",
      steps: [
        "Point 1 — Explain the supply problem (1 mark): solar panel output is intermittent / unreliable—it decreases on cloudy days (and in winter) and drops to zero at night when there is no sunlight.",
        "Point 2 — Link it to continuous demand (1 mark): customers require electricity continuously (including at night and during cloudy peaks), so backup power stations or batteries are needed to supply power whenever demand exceeds solar output.",
        "Check that your answer connects BOTH sides: fluctuating solar supply AND continuous electricity demand.",
      ],
      watchOut:
        "Writing only 'the Sun doesn't shine at night' usually earns just 1 of the 2 marks. To earn the second mark, always finish the thought by stating that backup stations or batteries are needed to maintain a continuous supply whenever demand is greater than solar output.",
    },
  },
};
