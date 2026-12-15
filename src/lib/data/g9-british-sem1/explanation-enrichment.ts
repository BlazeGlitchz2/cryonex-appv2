// Original enrichment layer for AH-AC-FM-081 Grade 9 British Semester 1.
// Merged onto the base explanations in alhussan-seed.ts so every lesson ships
// with a deeper overview, extra mark-scheme key points, and extra worked steps.

export interface ExplanationEnrichment {
  overviewAddendum: string;
  keyPoints: string[];
  steps: string[];
}

export const EXPLANATION_ENRICHMENT: Record<string, ExplanationEnrichment> = {
  // -------------------------------------------------------------- English
  "eng-reading": {
    overviewAddendum:
      "Examiners reward evidence you can point to on the page, in your own words, matched to the exact question focus. Retrieval answers stay short and literal; inference answers name the feeling or motive and then prove it with a quoted clue.",
    keyPoints: [
      "Underline the question focus before reading: a name, feeling, reason, or contrast decides which lines matter.",
      "For 'how do you know' answers, quote or closely paraphrase the exact phrase that proves your inference — no quote, no mark.",
      "Keep answers the length the marks ask for: 1 mark = one point, 2 marks = point plus evidence, never a paragraph dump.",
    ],
    steps: [
      "Check: does every inference sentence contain both the deduction and the textual evidence that supports it?",
      "Trap check: if the question asks why, answer with a cause from the text, not a retelling of what happened next.",
    ],
  },
  "eng-vocab": {
    overviewAddendum:
      "A replacement word must preserve meaning, connotation, and grammar in the original sentence. Test yours by swapping it in and reading the sentence aloud — if the tone or part of speech breaks, choose again.",
    keyPoints: [
      "Match the part of speech first: if the target is an adjective, your answer must be an adjective too.",
      "Check connotation: 'cheap' and 'economical' share a denotation but opposite attitudes — examiners test exactly that gap.",
      "Context clues sit in the same sentence or the next one: look for contrast words (but, however) and cause words (because, so).",
    ],
    steps: [
      "Substitute your word into the sentence and re-read the whole line to confirm the meaning survives unchanged.",
      "If two synonyms both fit, pick the one whose formality matches the passage register.",
    ],
  },
  "eng-figurative": {
    overviewAddendum:
      "Figurative language questions always have two halves: name the device, then state its effect on the reader. Effect verbs examiners accept include suggests, emphasises, creates, highlights, and conveys.",
    keyPoints: [
      "Metaphor transfers qualities from one thing to another ('the city devoured the night'); simile compares explicitly with like or as.",
      "Personification gives human actions or feelings to objects — the effect usually makes the scene feel alive or threatening.",
      "Always finish the sentence: 'this creates a sense of...' and tie it to the writer's purpose in that paragraph, not just the image itself.",
    ],
    steps: [
      "Isolate the exact words doing the comparing before you name the device — examiners mark the effect, not the label alone.",
      "Link the effect to mood or message: what should the reader feel or understand at this precise point in the text?",
    ],
  },
  "eng-grammar": {
    overviewAddendum:
      "Colon use is strict: only after a complete independent clause, to introduce a list, explanation, or quotation. A semicolon joins two independent clauses that are closely related, or separates items in a list that already contains commas.",
    keyPoints: [
      "Never place a colon after a verb or preposition ('ingredients are: flour...') — that breaks the clause.",
      "A dangling modifier has no logical subject to attach to: 'Walking to school, the rain soaked my bag' — fix by naming the walker.",
      "Misplaced modifiers sit too far from the word they describe: 'I almost ate twenty biscuits' changes meaning when almost moves.",
      "Repair strategy: find the subject each modifier describes, move it next to that subject, then re-read for sense.",
    ],
    steps: [
      "For each sentence, ask 'who is doing this action?' — if the opening phrase does not answer it, rewrite the opener.",
      "Replace a full stop with a semicolon only where both sides could stand alone as sentences.",
    ],
  },
  "eng-writing": {
    overviewAddendum:
      "Both formats are judged on purpose, audience, and tone before correctness. An email to a teacher keeps formal openings and closings; an informal letter to a friend uses contractions, questions, and personal anecdotes.",
    keyPoints: [
      "Email structure: subject line, greeting matched to formality, grouped paragraphs, polite closing with your name.",
      "Informal letter structure: friendly greeting, news opening, body moving topic by topic, questions back to the reader, warm sign-off.",
      "Cover every bullet in the task explicitly — examiners tick bullet coverage before they judge style.",
      "Register control: formal writing avoids slang and contractions; informal writing avoids stiff phrases like 'I am writing to inform you'.",
    ],
    steps: [
      "Plan three bullet blocks first, then draft — bullet coverage is where most marks are lost, not spelling.",
      "Final pass: check greeting matches closing formality, and every paragraph opens with a topic sentence.",
    ],
  },
  // ---------------------------------------------------------- Mathematics
  "math-ch3-angles": {
    overviewAddendum:
      "Almost every angle question reduces to three facts: angles on a straight line sum to $180^{\\circ}$, angles in a triangle sum to $180^{\\circ}$, and parallel lines cut by a transversal create equal corresponding and alternate angles.",
    keyPoints: [
      "Interior angles of an $n$-sided polygon sum to $(n-2) \\times 180^{\\circ}$; each exterior angle of a regular polygon is $360^{\\circ} \\div n$.",
      "Isosceles triangles have equal base angles opposite equal sides; mark equal angles with matching arcs on the diagram.",
      "Quadrilateral test: opposite sides parallel means parallelogram; all sides equal and all angles $90^{\\circ}$ means square.",
      "State the reason next to every angle you write (corresponding angles, angles on a straight line) — reasons carry method marks.",
    ],
    steps: [
      "Write the geometric reason beside each calculated angle before moving on, so a later slip cannot erase method marks.",
      "Sanity check: any angle read off a diagram must still be plausible against the drawing's proportions.",
    ],
  },
  "math-ch3-circles": {
    overviewAddendum:
      "Circle language is precise: the radius joins centre to circumference, the chord joins two points on the circumference, and the tangent touches at exactly one point perpendicular to the radius.",
    keyPoints: [
      "Arc length $= \\frac{\\theta}{360} \\times 2\\pi r$ and sector area $= \\frac{\\theta}{360} \\times \\pi r^2$ for angle $\\theta$ in degrees.",
      "Construction basics: perpendicular bisector uses equal-radius arcs from both endpoints; angle bisector uses an arc cutting both arms.",
      "Ex 3.7–3.9 constructions are judged on visible arc marks — never rub out your construction arcs.",
      "A tangent at a point is perpendicular to the radius at that point: the classic right-angle angle chase.",
    ],
    steps: [
      "Label the centre first on every circle diagram; most circle theorems and tangent properties reference it.",
      "For arc and sector questions, write the fraction $\\frac{\\theta}{360}$ before substituting numbers to protect method marks.",
    ],
  },
  "math-ch5-fractions": {
    overviewAddendum:
      "Non-calculator fraction work is procedural: convert to a common denominator before adding, flip and multiply when dividing, and reverse percentages by dividing by the multiplier, not by subtracting the percent.",
    keyPoints: [
      "Percentage change: multiplier for increase is $1 + \\frac{p}{100}$, for decrease $1 - \\frac{p}{100}$; reverse by dividing by that multiplier.",
      "Percentage of a quantity without a calculator: find 10% by dividing by 10, then build 1%, 17%, etc. from parts.",
      "Mixed numbers: convert to improper fractions before multiplying or dividing; convert back only at the final answer if mixed form is requested.",
      "Order-of-operations traps: $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$ — flip only the second fraction.",
    ],
    steps: [
      "Estimate the answer size first (bigger or smaller than 1?) so a flipped fraction is caught immediately.",
      "For reverse percentages, verify by applying the original percentage to your answer and checking you return to the start value.",
    ],
  },
  "math-ch5-stdform": {
    overviewAddendum:
      "Standard form $A \\times 10^n$ requires $1 \\le A < 10$ no matter how large or small the number. Multiplying and dividing in standard form means handling the coefficients and the powers of ten as two separate calculations.",
    keyPoints: [
      "Count decimal moves carefully: moving right gives negative $n$ for numbers below 1; moving left gives positive $n$.",
      "Division in standard form: divide coefficients, subtract exponents, then renormalise so the coefficient sits between 1 and 10.",
      "Comparing magnitudes: bigger exponent wins first; only compare coefficients when exponents match.",
      "Keep exact forms where possible — rounding a coefficient early compounds error through reverse operations.",
    ],
    steps: [
      "After renormalising, read the number back in ordinary form once to confirm the exponent direction is correct.",
      "Check: a coefficient of 35 or 0.35 in a final answer means the renormalisation step was skipped.",
    ],
  },
  // ---------------------------------------------------------------- ICT
  "ict-ch4-networks": {
    overviewAddendum:
      "Chapter 4.2 focuses on what goes wrong on networks and how data is protected in transit: packet switching, encryption, authentication, and the communication problems caused by bandwidth, latency, and security threats.",
    keyPoints: [
      "Packet switching splits data into addressed packets routed independently and reassembled at the destination — contrast with circuit switching, which reserves a fixed path.",
      "Encryption scrambles data with a key so intercepted packets are unreadable; public key systems use a public encrypt key and a private decrypt key.",
      "Authentication checks identity before access: passwords, PINs, biometrics, and two-factor combinations appear as standard exam examples.",
      "Network issues examiners love: bandwidth limits slow transfers, latency delays interactive communication, and packet loss forces retransmission.",
    ],
    steps: [
      "For any 'explain encryption' answer, include all three elements: data is scrambled, a key is needed, and the receiver decrypts with the matching key.",
      "Name the direction of the problem: bandwidth affects volume per second, latency affects delay — do not swap them.",
    ],
  },
  "ict-ch5-micro": {
    overviewAddendum:
      "Microprocessor-controlled devices follow one loop: inputs sense the environment, the processor decides, outputs act. Sensors, actuators, and ADC/DAC conversion are the vocabulary this chapter is examined on.",
    keyPoints: [
      "Analogue sensors (temperature, light, pressure) feed an ADC to become digital values the processor can compare with stored thresholds.",
      "Actuators convert processor decisions back into action: motors, heaters, valves, buzzers, and display screens.",
      "Exam pattern: describe the device by naming its input sensor, the decision rule, and its output actuator in that order.",
      "Advantages over manual control: faster reactions, consistency, 24-hour operation; disadvantages: cost, power dependence, and failure modes.",
    ],
    steps: [
      "Draw or list input → process → output for any device question before writing prose; markers award one point per element.",
      "Quote a threshold example ('if temperature exceeds 25°C the fan switches on') to turn a description into an explanation.",
    ],
  },
  "ict-ch18-db": {
    overviewAddendum:
      "Database practicals test design before typing: choose the right data type for each field, nominate a primary key that uniquely identifies every record, and split data into related tables instead of one flat list.",
    keyPoints: [
      "Phone numbers, postcodes, and IDs containing leading zeros must be Text type — numeric types silently strip the zero.",
      "Primary key rules: unique, non-empty, and ideally never changed once records exist (student ID numbers are the textbook example).",
      "Validation (presence checks, range checks, format masks) catches errors at entry; it does not improve data already stored.",
      "Queries filter with criteria: text criteria need quotes, wildcard * finds partial matches, and AND narrows while OR widens results.",
    ],
    steps: [
      "Before building any table, write the field list with types and circle the primary key — design marks are awarded there.",
      "Test your query with a value that should and should not match; a query you have not tested is a guess.",
    ],
  },
  // ------------------------------------------------------------- Business
  "bus-ch4-objectives": {
    overviewAddendum:
      "Business objectives classify by timescale and by who benefits: survival, profit, and growth are common corporate aims, while stakeholders such as employees, customers, and shareholders each rank those aims differently.",
    keyPoints: [
      "SMART objectives are Specific, Measurable, Achievable, Realistic, and Time-bound — examiners award one point per correctly applied element.",
      "Stakeholder conflict example: shareholders want dividends now, employees want wage rises, customers want lower prices — the same profit cannot fund all three.",
      "Mission statements state purpose and values; aims are broader intentions, objectives are the quantified targets that follow.",
      "Public-sector and not-for-profit objectives replace profit with service levels, access, or social welfare metrics.",
    ],
    steps: [
      "When a case names a stakeholder, write their objective first, then the trade-off against another stakeholder's objective.",
      "Quantify every objective you invent ('increase market share by 5% within two years') — vague aims earn no application marks.",
    ],
  },
  "bus-ch5-hrm": {
    overviewAddendum:
      "Human resource management connects workforce planning to business performance: job analysis produces the job description and person specification, recruitment fills the vacancy, and training raises productivity after hiring.",
    keyPoints: [
      "Internal recruitment (promotion, transfer) is cheaper and motivates staff; external recruitment brings new skills but costs more and takes longer.",
      "Job description states duties and responsibilities; person specification states the qualities, qualifications, and experience an applicant needs.",
      "Training types: induction for new starters, on-the-job coaching/shadowing, and off-the-job courses away from the workplace.",
      "Four workforce-plan questions: how many staff, with what skills, employed how (full/part-time, permanent/temporary), and at what cost.",
    ],
    steps: [
      "For any recruitment advantage question, always pair the advantage with its cost (speed vs familiarity, cost vs new skills).",
      "Link training back to the business: better skills → higher productivity → lower unit costs or higher quality.",
    ],
  },
  "bus-ch6-org": {
    overviewAddendum:
      "Organisation structure describes who reports to whom: hierarchy levels, span of control, and chain of command. Management style — autocratic, democratic, or laissez-faire — then decides how authority inside that structure is exercised.",
    keyPoints: [
      "Span of control counts direct subordinates per manager: wide spans flatten hierarchies, narrow spans add layers and slow communication.",
      "Delegation passes authority and responsibility down; accountability stays with the manager who delegated.",
      "Autocratic leaders decide alone (fast, demotivating), democratic leaders consult (slower, motivating), laissez-faire leaders step back (needs expert, self-driven teams).",
      "Centralisation keeps decisions at head office for consistency; decentralisation pushes them to branches for local speed.",
    ],
    steps: [
      "Draw the hierarchy vertically before writing: markers award structure points for correctly placed levels and spans.",
      "Finish style answers with a suitability judgement ('this suits because...') — evaluation is where top-band marks sit.",
    ],
  },
  // -------------------------------------------------------------- Physics
  "phys-ch4-moments": {
    overviewAddendum:
      "A moment measures turning effect: $M = F \\times d$, with $d$ measured perpendicular from the pivot to the line of action. For equilibrium, clockwise and anticlockwise moments must balance and the forces must cancel.",
    keyPoints: [
      "Units are newton metres (N m), never joules, even though the formula looks like work.",
      "Principle of moments for equilibrium: sum of clockwise moments about any pivot equals sum of anticlockwise moments about the same pivot.",
      "Centre of gravity is the point where the whole weight appears to act; when the object hangs freely, this point lies vertically below the support.",
      "Increasing $d$ increases the moment for the same force — why door handles sit far from hinges and spanners are long.",
    ],
    steps: [
      "Convert every distance to metres before multiplying; centimetre answers in N m are the most common lost mark in this chapter.",
      "State the pivot you used, then list clockwise moments on one side and anticlockwise on the other before equating them.",
    ],
  },
  "phys-ch5-matter": {
    overviewAddendum:
      "Hooke's law links force to extension: $F = kx$, where $k$ is the spring constant in N/m. The load–extension graph is a straight line through the origin only up to the limit of proportionality.",
    keyPoints: [
      "Extension $x$ is stretched length minus original length ($L - L_0$) — using total length is the single biggest error in this topic.",
      "On the straight part of a force-against-extension graph, the slope is $k$. A bend means the ratio changes. To check for a permanent stretch, remove the load and measure again.",
      "An elastic spring returns to its starting length when unloaded. A permanent change in length is called plastic deformation.",
      "Extra (not a named 1.5.1 requirement): ideal springs in series share the same tension but extensions add, so the effective $k$ falls. This assumes the proportional range.",
    ],
    steps: [
      "Read two clear points off the straight section through zero and compute $k = \\Delta F / \\Delta x$ rather than reading one point.",
      "Check units: $k$ in N/m with extension in metres — a centimetre extension must be divided by 100 first.",
    ],
  },
  "phys-ch6-energy": {
    overviewAddendum:
      "Energy chapters track stores and transfers: gravitational potential energy $E_p = mgh$, kinetic energy $E_k = \\frac{1}{2}mv^2$, and the rule that total energy is conserved while transferred energy spreads to the surroundings.",
    keyPoints: [
      "Efficiency $= \\frac{\\text{useful energy out}}{\\text{total energy in}} \\times 100\\%$ — always define useful for the named device before calculating.",
      "Doubling speed quadruples kinetic energy because of the $v^2$ term; examiners test this proportional thinking relentlessly.",
      "GPE depends on height change, not absolute height: use $\\Delta h$ and a consistent $g$ value given in the question.",
      "Energy transfers dissipate: friction and air resistance convert organised stores into thermal energy spread to the environment.",
    ],
    steps: [
      "Write the store-to-store transfer as an equation first (GPE → KE plus losses) before substituting any numbers.",
      "Verify with units: $mgh$ gives joules only when $m$ is kg, $g$ is N/kg, and $h$ is metres.",
    ],
  },
  "phys-ch7-resources": {
    overviewAddendum:
      "Energy resources are compared on renewability, pollution, reliability, and cost. Nearly all renewable energy ultimately derives from the Sun — solar, wind, waves, and biomass — with geothermal and tidal as the exceptions.",
    keyPoints: [
      "Non-renewables (coal, oil, gas, nuclear fuels) are finite; burning fossil fuels releases carbon dioxide and other pollutants.",
      "Intermittency is the key limitation of wind and solar: output depends on weather, so storage or backup generation is required.",
      "Hydroelectric power converts stored gravitational energy of water; output falls in dry seasons despite being renewable.",
      "Exam answers compare two resources on the same criteria: availability, environmental impact, reliability, and start-up/running costs.",
    ],
    steps: [
      "Structure every comparison as point-plus-evidence per criterion instead of writing one paragraph per resource.",
      "State the primary source explicitly ('wind energy originates from solar heating of the atmosphere') when the question asks about energy origins.",
    ],
  },
  "phys-ch8-workpower": {
    overviewAddendum:
      "Work done is energy transferred by a force: $W = F \\times d$ when the force acts in the direction of motion. Power is the rate of doing work, $P = \\frac{W}{t} = Fv$ for steady motion with the force along the velocity. The $Fv$ shortcut is extra; use $W/t$ for 0625.",
    keyPoints: [
      "Only the component of force along the movement does work — pushing perpendicular to motion transfers no energy to that movement.",
      "Power is measured in watts (J/s): a 1000 W motor does 1000 J of work every second it runs at full power.",
      "Lifting questions combine both ideas: $W = mgh$ for the energy, then divide by time for the useful lifting power. Input power may be higher.",
      "Efficiency links back to Chapter 6: useful power out divided by total power in — never compare a power with an energy.",
    ],
    steps: [
      "Write $W = Fd$ with $d$ in metres and note the angle trap: at $90^{\\circ}$ to the motion, work done is zero.",
      "For $P = Fv$, check the force suits the motion (driving force at constant speed) before substituting speed.",
    ],
  },
  // -------------------------------------------------------------- Biology
  "bio-ch4-molecules": {
    overviewAddendum:
      "Biological molecules are tested through food tests and structure–function links: carbohydrates and lipids for energy and storage, proteins built from amino acids, and DNA whose base pairing explains replication.",
    keyPoints: [
      "Iodine solution tests starch (blue-black), Benedict's solution reducing sugars (brick-red precipitate on heating), and biuret protein test (purple).",
      "Lipids are insoluble in water and form a layer; the emulsion test produces a cloudy white suspension in ethanol.",
      "DNA bases pair specifically: adenine with thymine, cytosine with guanine — complementary strands let DNA copy itself.",
      "Enzymes are proteins, so their properties (denaturation shapes) connect this chapter directly to Chapter 5 examiners' favourite crossover questions.",
    ],
    steps: [
      "For food-test questions, always state reagent, colour change, and conclusion as three separate points.",
      "In DNA pairing items, count both strands before answering a percentage question — percentages refer to the whole molecule.",
    ],
  },
  "bio-ch5-enzymes": {
    overviewAddendum:
      "Enzymes work because their active site is complementary to one substrate: the enzyme–substrate complex forms, products are released, and the enzyme is unchanged and reusable. Heat or extreme pH denatures the enzyme by altering the active-site shape.",
    keyPoints: [
      "Lock-and-key and induced-fit models both stress specificity: only substrates fitting the active site can react.",
      "Below the optimum temperature enzymes slow because molecules have less kinetic energy and collide less often — they are not denatured.",
      "At high temperature or extreme pH the active site changes shape (denatures); the enzyme stops working and this is not reversible by cooling alone in exam terms.",
      "Amylase in the mouth and pancreatic amylase in the small intestine are standard examples of enzymes acting on starch at different pH optima.",
    ],
    steps: [
      "Use the word denatured plus 'active site changes shape' together — 'enzyme dies' earns nothing in mark schemes.",
      "On rate graphs, identify the optimum point first, then explain both sides with different mechanisms (kinetic energy vs denaturation).",
    ],
  },
  "bio-ch6-plant": {
    overviewAddendum:
      "Plant nutrition centres on photosynthesis (light, chlorophyll, carbon dioxide and water producing glucose and oxygen) and mineral ions: nitrate for protein-building nitrogen, magnesium for chlorophyll, phosphates for roots and flowers.",
    keyPoints: [
      "Limiting factors cap the photosynthesis rate: whichever of light intensity, carbon dioxide concentration, or temperature is scarcest controls the rate.",
      "Leaf structure matches function: palisade cells packed with chloroplasts near the top surface, stomata for gas exchange, xylem up and phloem down.",
      "Nitrate deficiency stunts growth and yellows older leaves; magnesium deficiency yellows between veins because chlorophyll cannot form.",
      "Glucose made in photosynthesis is used for respiration, starch storage, cellulose cell walls, and protein synthesis with nitrates.",
    ],
    steps: [
      "For limiting-factor graphs, name the plateau resource and say 'until another factor becomes limiting' before describing the rise.",
      "Mineral-ion answers must give ion, role, and deficiency symptom — two of three earns partial credit only.",
    ],
  },
  "bio-ch7-human": {
    overviewAddendum:
      "Human nutrition links a balanced diet (carbohydrates, proteins, fats, vitamins, minerals, fibre, water) to chemical digestion in the gut and absorption across the villus wall into blood capillaries and lacteals.",
    keyPoints: [
      "Chemical digestion breaks large molecules with enzymes: amylase on starch, proteases on proteins, lipases on fats into glycerol and fatty acids.",
      "Villi adapt for absorption: huge surface area, single-cell-thick wall, dense capillary network, and lacteals for fatty-acid products.",
      "Deficiency diseases are exam staples: scurvy from vitamin C lack, rickets from vitamin D/calcium lack, kwashiorkor from protein lack.",
      "Fibre adds bulk that prevents constipation and feeds gut bacteria; water is required for transport, temperature control, and as a solvent.",
    ],
    steps: [
      "Trace any food molecule through mouth → stomach → small intestine naming the enzyme at each stage.",
      "For villus questions, pair every structural feature with its absorption benefit in the same sentence.",
    ],
  },
  // ------------------------------------------------------------ Chemistry
  "chem-ch3-bonding": {
    overviewAddendum:
      "Bonding explains properties: ionic lattices transfer electrons between metals and non-metals, covalent molecules share electrons, and metallic lattices of positive ions in a sea of delocalised electrons conduct electricity.",
    keyPoints: [
      "Ionic compounds have high melting points and conduct when molten or dissolved, but not as solids because ions cannot move.",
      "Simple covalent molecules (methane, water) have low melting points and do not conduct; giant covalent structures such as diamond and silicon dioxide are hard and very high-melting.",
      "Metallic bonding: layers of positive metal ions slide over each other, giving malleability, while delocalised electrons carry charge and heat.",
      "Dot-and-cross diagrams must show only outer-shell electrons, with shared pairs counted for both atoms in covalent bonds.",
    ],
    steps: [
      "For property questions, state structure first, then bonding force, then the property — markers award in that order.",
      "Check charges balance before drawing an ionic lattice diagram: total positive charge must equal total negative charge.",
    ],
  },
  "chem-ch4-formulae": {
    overviewAddendum:
      "Formulae and equations are bookkeeping: charges determine ionic formulae ratios, atom counts must balance on both sides of an equation, and state symbols (s), (l), (g), (aq) complete the standard answer format.",
    keyPoints: [
      "Ionic formula method: write charges, cross them down as subscripts (for example Mg$^{2+}$ with O$^{2-}$ gives MgO; Al$^{3+}$ with Cl$^{-}$ gives AlCl$_{3}$).",
      "Balancing: change coefficients only, never subscripts — changing a subscript changes the substance itself.",
      "Polyatomic ions such as sulfate (SO$_{4}^{2-}$) and nitrate (NO$_{3}^{-}$) keep their bracket when more than one is needed: Ca(OH)$_{2}$, Al$_{2}$(SO$_{4}$)$_{3}$.",
      "Word equations come first in school marking: name products correctly before symbols, then balance atoms element by element.",
    ],
    steps: [
      "Count atoms on both sides in a table before finalising any equation; balance metals first, then non-metals, then oxygen/hydrogen last.",
      "Add state symbols last and check them against the physical state in the question's conditions.",
    ],
  },
  "chem-ch5-calc": {
    overviewAddendum:
      "Mole calculations convert between mass, particles, gas volume, and solution concentration: $n = \\frac{m}{M_r}$, 1 mole of gas occupies 24 dm$^{3}$ at room temperature and pressure, and $n = c \\times V$ (V in dm$^{3}$) for solutions.",
    keyPoints: [
      "Reacting-mass questions scale by the equation ratio: moles of A reacting multiplied by the A:B mole ratio gives moles of B, then convert to mass.",
      "Concentration questions punish unit slips: always convert cm$^{3}$ to dm$^{3}$ by dividing by 1000 before using $n = cV$.",
      "Percentage yield $= \\frac{\\text{actual yield}}{\\text{theoretical yield}} \\times 100$; actual yield is always lower because of losses and side reactions in practice.",
      "Empirical formula work divides each element's moles by the smallest mole value, then multiplies to clear fractions into whole numbers.",
    ],
    steps: [
      "Set up a moles table (substance, $M_r$, mass, moles) for every reacting-mass question before touching the equation ratio.",
      "Carry units through the final line and sanity-check the magnitude: mole answers near $10^{-2}$–$10^{2}$ are typical for school quantities.",
    ],
  },
  // ----------------------------------------------------- Combined Science
  "comb-p2-work": {
    overviewAddendum:
      "Combined Science Physics P-2 revisits work and power at coursebook depth: $W = F \\times d$, power as work per second, and energy transfers that link the physics of machines to the biology and chemistry of fuels.",
    keyPoints: [
      "Work is done when a force moves an object along its line of action; forces perpendicular to motion do zero work on that motion.",
      "Power $P = \\frac{W}{t}$ in watts lets examiners compare machines doing the same work in different times.",
      "Gravitational work lifting a mass gives $W = mgh$; the same quantity reappears as GPE gain in the energy-store questions.",
      "Combined-paper questions often cross topics: calculate the work, then state which energy store increased and where losses went.",
    ],
    steps: [
      "Show the formula, substitute with units, then box the answer with its unit — combined papers mark method steps separately.",
      "Convert distances and times to metres and seconds before any substitution.",
    ],
  },
  "comb-b45-bio": {
    overviewAddendum:
      "Combined Biology B-4 and B-5 compress enzymes and plant nutrition into core facts: enzyme specificity and denaturation, plus photosynthesis requirements, limiting factors, and the mineral ions plants need.",
    keyPoints: [
      "Enzymes lower activation energy without being used up; active-site shape change at extremes of temperature or pH stops the reaction.",
      "Photosynthesis needs light, chlorophyll, carbon dioxide, and water; oxygen is released and glucose feeds respiration and growth.",
      "Nitrates supply nitrogen for proteins; magnesium is needed for chlorophyll; deficiency symptoms are standard 2-mark answers.",
      "Limiting-factor logic: raising a non-limiting factor does nothing until the scarcest factor is raised.",
    ],
    steps: [
      "For enzyme-rate graphs, explain the fall on the right with denaturation and the rise on the left with kinetic energy — different mechanisms, both required.",
      "In photosynthesis equations, balance the word equation and state where the oxygen comes from (water splitting).",
    ],
  },
  "comb-c34-chem": {
    overviewAddendum:
      "Combined Chemistry C3 and C4 cover stoichiometry essentials — mole calculations and reacting masses — and electrochemistry basics: electrolysis products at electrodes, electrolytes, and the difference between simple cells and electrolysis driven by a supply.",
    keyPoints: [
      "Stoichiometry in the combined coursebook uses the mole ratio from the balanced equation to convert between reacting masses.",
      "Electrolysis: positive ions move to the negative cathode, negative ions to the positive anode; products depend on ion discharge order.",
      "An electrolyte conducts because its ions are free to move when molten or dissolved — solids with locked ions do not electrolyse.",
      "Simple cells generate a voltage from two dissimilar metals in electrolyte; the more reactive metal is the negative terminal.",
    ],
    steps: [
      "Predict electrolysis products by listing ions present first, then applying discharge rules at each electrode.",
      "Balance the equation before any mole-ratio calculation — ratios read from an unbalanced equation earn no credit.",
    ],
  },
  // --------------------------------------------------------------- French
  "fr-verbs-partitifs": {
    overviewAddendum:
      "Au présent, les verbes réguliers en -er gardent le radical devant les terminaisons -e, -es, -e, -ons, -ez, -ent ; les verbes fréquents manger, boire, prendre et vouloir sont irréguliers et doivent être appris par cœur.",
    keyPoints: [
      "Les articles partitifs servent à parler d'une quantité indéfinie : du pain, de la soupe, des légumes — choisis selon le genre et l'initiale.",
      "Devant une voyelle ou un h muet, de la devient de l' : de l'eau, de l'huile, de l'agneau.",
      "Après une négation, du/de la/des deviennent simplement de : je ne mange pas de pain, je ne bois pas d'eau.",
      "L'infinitif suit les verbes de goût et les modaux : j'aime manger, je veux boire, je vais prendre.",
    ],
    steps: [
      "Conjugue le verbe avec le sujet d'abord, puis accorde l'article partitif avec le nom — les deux accords sont notés séparément.",
      "Relis chaque phrase en vérifiant le genre du nom avant de choisir du, de la ou des.",
    ],
  },
  "fr-aliments-corps": {
    overviewAddendum:
      "Le vocabulaire alimentaire distingue les repas (petit-déjeuner, déjeuner, dîner) et les aliments sains ou mauvais pour la santé ; les parties du corps permettent d'exprimer la douleur avec avoir mal à suivi de l'article contracté.",
    keyPoints: [
      "Avoir mal à se contracte : mal à la tête, mal au ventre, mal aux dents, mal à l'œil — jamais 'mal à le' ou 'mal à les'.",
      "Les mots de liaison du repas : souvent, toujours, ne...jamais, surtout, parce que — ils structurent le paragraphe écrit.",
      "Adjectifs de goût et de santé : délicieux, sain, gras, sucré, équilibré — accorde-les avec le nom masculin ou féminin.",
      "Pour être en forme : faire du sport, manger équilibré, dormir assez — phrases modèles à réutiliser dans l'écrit.",
    ],
    steps: [
      "Apprends chaque aliment avec son article défini (le pain, la soupe...) pour ne jamais hésiter entre du et de la.",
      "Dans l'écrit, une phrase par repas avec un verbe au présent et un connecteur donne un paragraphe complet et noté.",
    ],
  },
  "fr-demonstratifs": {
    overviewAddendum:
      "Les adjectifs démonstratifs indiquent quel objet on montre : ce/cet/cette/ces selon le genre du nom et son initiale, avec cet obligatoire devant un nom masculin commençant par une voyelle ou un h muet.",
    keyPoints: [
      "Masculin singulier : ce livre, mais cet arbre ; féminin singulier : cette pomme, cet après-midi (devant voyelle).",
      "Pluriel invariable : ces livres, ces pommes — l'adjectif démonstratif ne change pas au pluriel.",
      "-ci et -là précisent la proximité : ce livre-ci (celui-ci, près de moi), ce livre-là (plus loin).",
      "Ne confonds pas ce (démonstratif) avec se (réfléchi) et ne...pas : ce n'est pas la même fonction dans la phrase.",
    ],
    steps: [
      "Accorde d'abord le genre avec le nom, puis vérifie l'initiale : voyelle ou h muet → cet/cette devient cet pour les deux genres au singulier.",
      "Lis la phrase à voix haute : 'cet pomme' sonne faux et signale immédiatement la faute d'accord.",
    ],
  },
  "fr-writing-repas": {
    overviewAddendum:
      "L'écrit guidé répond aux quatre questions dans l'ordre : petit-déjeuner, déjeuner, dîner, boissons, grignotage entre les repas et forme physique — chaque réponse avec un verbe au présent et un connecteur temporel.",
    keyPoints: [
      "Structure type : d'abord / ensuite / enfin pour les repas, et aussi / en plus / parce que pour justifier ses habitudes.",
      "Varie les verbes : je prends, je mange, je bois, j'aime, je déteste — répéter 'je mange' partout limite la note.",
      "Réponds à la question 'est-ce que vous mangez entre les repas ?' par oui/non explicite avec une raison, pas par le silence.",
      "Accords à surveiller : articles partitifs, adjectifs avec les noms féminins, et la négation ne...jamais / ne...pas.",
    ],
    steps: [
      "Écris une phrase complète par question avant de relier : le correcteur coche chaque élément demandé séparément.",
      "Relis en soulignant les verbes : tout l'écrit doit rester au présent, la question porte sur les habitudes.",
    ],
  },
  // ---------------------------------------------------------------- Urdu
  "urdu-tafheem": {
    overviewAddendum:
      "ان دیکھی عبارت کا امتحان فہم کی جانچ ہے: جواب عبارت کے اندر موجود معلومات پر مبنی ہو، اپنے الفاظ میں لکھا جائے، اور ہر جواب میں متعلقہ جملے کا حوالہ یا خلاصہ شامل ہو۔ عبارت نئی ہوتی ہے، اس لیے پہلے پورا متن توجہ سے پڑھنا اور مشکل الفاظ کے معنی سیاق سے اخذ کرنا کامیابی کی کنجی ہے۔",
    keyPoints: [
      "ہر سوال کو غور سے پڑھو: 'کس نے'، 'کیوں'، 'کیسے' اور 'کہاں' مختلف قسم کے جواب مانگتے ہیں — سوال کا لفظ ہی جواب کی شکل طے کرتا ہے۔",
      "جواب اپنے الفاظ میں لکھو؛ عبارت کی طویل نقل نہ کرو، صرف کلیدی الفاظ یا مختصر حوالہ کافی ہوتا ہے۔",
      "سوال نمبر کے مطابق جواب لکھو اور ہر جواب ایک سے دو جملوں میں مکمل کرو — موضوع سے ہٹ کر بات نمبر نہیں دیتی۔",
      "اگر سوال 'مصنف کے مطابق' پوچھے تو رائے عبارت کے اندر کی ہونی چاہیے، اپنی ذاتی رائے نہیں۔",
    ],
    steps: [
      "پہلے عبارت غور سے پڑھ کر مرکزی خیال نوٹ کرو، پھر ہر سوال کے نیچے متعلقہ سطر نشان زد کرو۔",
      "جواب لکھنے کے بعد سوال دوبارہ پڑھو کہ ہر حصے کا جواب دیا گیا ہے یا کوئی لفظ رہ گیا ہے۔",
    ],
  },
  "urdu-mazmoon": {
    overviewAddendum:
      "مضمون نگاری میں تمہید، مرکزی پیراگراف اور اختتام کی ساخت سب سے اہم ہے: آغاز دلچسپ جملے سے ہو، درمیان میں دلائل اور مثالیں ترتیب سے آئیں، اور اختتام میں نتیجہ یا پیغام واضح ہو۔",
    keyPoints: [
      "تمہید میں موضوع کا تعارف اور مرکزی خیال بیان کرو — قاری کو پہلے پیراگراف میں معلوم ہو جائے کہ مضمون کس بارے میں ہے۔",
      "ہر پیراگراف ایک دلیل یا پہلو پر ہو؛ رابطے کے الفاظ (مزید برآں، اسی طرح، اس کے باوجود) پیراگرافوں کو جوڑتے ہیں۔",
      "مثالیں اور روزمرہ واقعات دلیل کو مضبوط کرتے ہیں؛ صرف دعوے بغیر مثال کے کمزور رہتے ہیں۔",
      "اختتام میں خلاصہ اور اختتامی پیغام ہو؛ نیا موضوع اختتام میں پیش نہ کرو۔",
    ],
    steps: [
      "لکھنے سے پہلے چار نکات کی فہرست بناؤ: تمہید، دو دلائل، مثال، نتیجہ — پھر اسی ترتیب میں لکھو۔",
      "آخری جائزے میں رابطے کے الفاظ اور اختتامی جملے کی موجودگی ضرور چیک کرو۔",
    ],
  },
  // --------------------------------------------------------------- Arabic
  "ar-reading-salman": {
    overviewAddendum:
      "نص «خادم الحرمين الشريفين الملك سلمان بن عبد العزيز ملك الحزم والعزم» يركز على صفات القيادة والقرار والعزم؛ ويُقرأ مع نص خارجي للفهم والاستيعاب، ويُحفظ النص الشعري «دين الكريم» كاملاً مع المفردات وأسئلة الدرس.",
    keyPoints: [
      "الفهم القرائي يبدأ بتحديد المطلوب في السؤال: السبب، الصفة، أو المقارنة، ثم البحث عن العبارة الدالة في النص قبل الكتابة.",
      "المفردات تُشرح في سياق الجملة لا بمعناها العام فقط؛ وأول خمسة أبيات من «دين الكريم» تُحفظ حرفياً مع فهم معانيها.",
      "أسئلة النص الخارجي (Unseen) تُجاب من داخل النص حصراً، كما في تدريب الفهم القرائي تماماً.",
      "روابط النص (ثم، وبعد ذلك، لذلك) ترتب الأحداث وتساعد على الإجابة عن أسئلة الترتيب والسببية.",
    ],
    steps: [
      "اقرأ النص مرة للفهم العام، ومرة ثانية مع استخراج الإجابات تحت كل سؤال مباشرة.",
      "راجع الأبيات الخمسة المحفوظة بصوت مرتفع، وتأكد من ضبط أواخر الكلمات كما في الكتاب.",
    ],
  },
  "ar-hal-tamyeez": {
    overviewAddendum:
      "الحال نكرة منصوبة تبين هيئة صاحبها وقت وقوع الفعل وتجيب عن سؤال «كيف جاء؟»، أما التمييز نكرة منصوبة تفسر المبهم قبلها؛ ويأتي بعد اسم التفضيل غالباً تمييزاً لا حالاً.",
    keyPoints: [
      "علامة الحال: اسأل «كيف؟» عن الفعل؛ مثال: جاء الطالبُ مسرعاً — «مسرعاً» حال منصوبة تبين هيئة الطالب.",
      "التمييز يزيل إبهام الاسم قبله: اشتريتُ كيلوغراماً تفّاحاً — «تفاحاً» تمييز يبين نوع المقدار المبهم.",
      "بعد اسم التفضيل (أكثر، أفضل، أشد) النكرة المنصوبة تُعرب تمييزاً: هو أكثرُ اجتهاداً من أخيه.",
      "الحال قد تكون جملة اسمية أو فعلية مرتبطة بواو الحال، بينما التمييز يكون مفرداً دائماً تقريباً.",
    ],
    steps: [
      "طبّق اختبار «كيف؟» أولاً؛ فإن أجاب عن هيئة الفاعل فهو حال، وإن فسّر مقداراً أو اسماً مبهماً فهو تمييز.",
      "انتبه إلى اسم التفضيل قبل الإعراب: وحده يغيّر الحكم من الحال إلى التمييز في أخطاء الامتحان الشائعة.",
    ],
  },
  "ar-shart-tafdeel": {
    overviewAddendum:
      "أسلوب الشرط يجزم الفعلين بأدوات مثل إنْ ومن وما ومهما، فيكون الفعل الأول فعل الشرط والثاني جوابه؛ وأسلوب التفضيل يقارن بين شيئين باسم على وزن «أفعل» مثل أكبر وأفضل وأسرع.",
    keyPoints: [
      "إنْ ومن وما تجزم فعل الشرط وجوابه بالسكون أو حذف حرف العلة: من يجتهدْ ينجحْ.",
      "أدوات غير الجازمة مثل إذا ولولا لا تجزم، لكنها تؤدي معنى الشرط نفسه في الجملة.",
      "اسم التفضيل يكون للمذكر والمؤنث بالصورة نفسها (هو الأكبر، هي الكبرى) ويُضاف غالباً إلى جمع: أكبرُ الكتب.",
      "التمييز بعد اسم التفضيل منصوب كما في: زيدٌ أكثرُ علماً من عمرو — لا تعربه حالاً.",
    ],
    steps: [
      "حدّد أداة الشرط أولاً ثم اعرب الفعلين معاً: شرط مجزوم وجواب شرط مجزوم.",
      "في المقارنة، اكتب المفضل والمفضل عليه واسم التفضيل في ثلاثة مواضع واضحة قبل الإعراب.",
    ],
  },
  "ar-alif-layyinah": {
    overviewAddendum:
      "رسم الألف اللينة في الأفعال غير الثلاثية يكون ياءً (ى) إن كان أصلها ياء، وألفاً (ا) إن كان أصلها واواً؛ ويُعرف الأصل بتصريف الفعل إلى المضارع أو المصدر أو جمع المؤنث.",
    keyPoints: [
      "قاعدة غير الثلاثي: الألف اللينة إذا كانت في المرتبة الرابعة فأكثر كُتبت ياءً (اهتدى، استدعى)، إلا إذا سبقتها ياء فتُكتب ألفاً قائمة (استحيا).",
      "مثال الياء: اهتدى (مضارعه يهتدي)، رمى — أصل الألف ياء فتُكتب ى.",
      "مثال الواو: دعا يدعو، سما يسمو — أصل الألف واو فتُكتب ألفاً قائمة.",
      "الأفعال الثلاثية تُرسم بحسب الأصل أيضاً: عصا (واو) مقابل رمى (ياء)، ويُكشف الأصل بالمضارع.",
    ],
    steps: [
      "حوّل الفعل إلى المضارع فوراً عند الشك: ظهرت ياء فاكتب ى، وظهرت واو فاكتب ا.",
      "جرّب المصدر والمثنى عند غموض المضارع؛ تكرار الأصل في صورتين يؤكد نوع الألف.",
    ],
  },
  "ar-tabeer": {
    overviewAddendum:
      "التعبير الكتابي يطلب قصة قصيرة أو حواراً أو مقالاً بين 150 و200 كلمة مشتملة على العناصر الفنية للنوع المختار: للقصة بداية وعقدة وحل وخاتمة، وللحوار تناوب متحدثين، وللمقال مقدمة وعرض وخاتمة.",
    keyPoints: [
      "القصة تحتاج شخصيات ومكاناً وزمناً وحدثاً متدرجاً، مع حوار مختصر يكشف الشخصيات بدل السرد الطويل.",
      "الحوار يُبنى على تناوب واضح بين المتحدثين مع علامات الترقيم وعبارات الربط، وينتهي بنتيجة أو قرار.",
      "المقال يقسم الأفكار إلى فقرات: مقدمة تعرض الموضوع، وفقرات عرض بالدلائل، وخاتمة تلخص الموقف.",
      "العنوان المناسب وعدد الكلمات المطلوب (150–200) جزء من التقييم، فاحسب طول نصك قبل التسليم.",
    ],
    steps: [
      "اختر النوع الذي تتقنه أولاً ثم اكتب مخططاً من ثلاثة أجزاء قبل الشروع في الصياغة.",
      "راجع في النهاية: العناصر الفنية موجودة؟ عدد الكلمات مناسب؟ الترقيم والإملاء سليمان؟",
    ],
  },
  // ----------------------------------------------------------------- ASL
  "asl-lesson9": {
    overviewAddendum:
      "درس 9 «عادات صحية مفيدة» من كتاب العربية لغة الغد 4 (ص 70–77) يبني مفردات الصحة والغذاء والرياضة والنوم، ويُدرّب على النصيحة والأمر والتراكيب المفيدة في الحوار اليومي.",
    keyPoints: [
      "مفردات الدرس الأساسية: الرياضة، الغذاء المتوازن، النوم الكافي، الماء، والابتعاد عن السهر والأكل السريع.",
      "تراكيب النصيحة: يجب أن، عليك أن، من المفيد أن — مع الفعل المضارع المنصوب بعد أن.",
      "أسئلة الفهم تعتمد على ترتيب العادات وربط كل عادة بفائدتها الصحية المذكورة في النص.",
      "التعبير الشفهي والكتابي حول العادات الصحية يحتاج جملاً كاملة تبدأ بمبتدأ واضح ثم الخبر.",
    ],
    steps: [
      "احفظ مفردات الدرس في جمل من إنشائك، لا منفردة؛ السياق وحده يثبت الكلمة للاستعمال الامتحاني.",
      "عند كتابة فقرة عن عاداتك، اذكر عادتين على الأقل مع فائدة كل عادة كما في نص الدرس.",
    ],
  },
  "asl-lesson10": {
    overviewAddendum:
      "درس 10 «أميرة البحار السبعة» (ص 78–85) نص قصصي يبني مفردات البحر والسفر والشجاعة، ويُدرّب على فهم تسلسل الأحداث واستخراج الأفكار الرئيسة من كل مقطع مع الانتباه إلى الشخصيات والأماكن والأفعال المؤثرة في سير القصة.",
    keyPoints: [
      "الفهم القصصي يتتبع: من الشخصية؟ أين جرت الأحداث؟ ما المشكلة؟ وكيف حُلّت؟ — أسئلة الامتحان تدور حول هذه الأربعة.",
      "مفردات البحر والسفينة والموج والرياح مصاحبة لأفعال الحركة في النص، وتُحفظ بمعانيها داخل الجمل.",
      "التراكيب الزمنية (ثم، بعد ذلك، وفي النهاية) ترتب الأحداث وتظهر في إجابات أسئلة الترتيب.",
      "القيم المستفادة من القصة — الشجاعة والذكاء ومساعدة الآخرين — تصلح خاتمة لأي تعبير مرتبط بالنص.",
    ],
    steps: [
      "لخّص كل مقطع في جملة واحدة قبل الانتقال لما بعده؛ هذا التلخيص هو إجابة أسئلة الفهم غالباً.",
      "رتّب الأحداث بأدوات التتابع عند الكتابة عن القصة، وتجنب القفز بين المقاطع.",
    ],
  },
};
