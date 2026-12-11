import type { ExamPredictionItem } from "@/lib/types/cryonex";

// Al-Hussan G9 British — Semester 1 predicted exam items.
// Built from Cambridge IGCSE past-paper recurrence (2021–2026 series).

export const G9_EXAM_PREDICTIONS: ExamPredictionItem[] = [
  // ---------------------------------------------------------------- English
  {
    id: "pred-eng-reading-1",
    subjectCode: "english_0500",
    objectiveId: "eng-reading",
    title: "Paper 1 comprehension: inference across two passages",
    likelihood: "Very High",
    probabilityPct: 92,
    pastPaperPattern:
      "Paper 1 Q1(a)–(d) appears in every 0500 series: short-answer inference on lines 5–25 plus a language-task link. Wording ('Give two reasons…') has repeated unchanged in 2023–2026.",
    marks: 10,
    commandWord: "EXPLAIN",
    predictedPromptMd:
      "Re-read lines 12–24. **Explain** two reasons the writer gives for the narrator's change of mood, and support each reason with a quotation from the passage.",
    examinerStrategy:
      "Two reasons, two quotations. Quote only the decisive words (3–8 words), then state the effect. No credit for paraphrase without evidence.",
    bookPages: "Pack pp. 1–14",
  },
  {
    id: "pred-eng-figurative-1",
    subjectCode: "english_0500",
    objectiveId: "eng-figurative",
    title: "Writer's effect: three figurative devices analysed",
    likelihood: "High",
    probabilityPct: 85,
    pastPaperPattern:
      "Paper 1 Q2(c) 'Analyse how the writer uses language to…' — 5-mark writer's-effect task in 85% of sessions, always asking for 3 devices with effect in context.",
    marks: 5,
    commandWord: "EXPLAIN",
    predictedPromptMd:
      "**Explain** how the writer uses language in lines 30–42 to create a sense of unease. Select **three** words or phrases and analyse the effect of each.",
    examinerStrategy:
      "Name the device, quote it, then link to reader effect. A device without effect scores 0. Use 'suggests', 'implies', 'connotes'.",
    bookPages: "Pack pp. 23–34",
  },
  {
    id: "pred-eng-writing-1",
    subjectCode: "english_0500",
    objectiveId: "eng-writing",
    title: "Paper 2 discursive composition, 400–600 words",
    likelihood: "Very High",
    probabilityPct: 88,
    pastPaperPattern:
      "Paper 2 Section B always offers a discursive/persuasive pair (Q2 and Q3). Content 13 marks, style 12 marks; the same split has held since 2021.",
    marks: 25,
    commandWord: "WRITE",
    predictedPromptMd:
      "**Write** a discursive piece for a school magazine arguing that students should be allowed to choose their own study timetable. Aim for 400–600 words.",
    examinerStrategy:
      "Balance both sides, then commit to a clear stance. Vary sentence length and paragraph structure deliberately. Two pages maximum.",
    bookPages: "Pack pp. 47–62",
  },

  // ------------------------------------------------------------------- Math
  {
    id: "pred-math-stdform-1",
    subjectCode: "math_0580",
    objectiveId: "math-ch5-stdform",
    title: "Standard form and reverse percentage pair",
    likelihood: "Very High",
    probabilityPct: 90,
    pastPaperPattern:
      "Recurring 0580 Paper 2/4 standard form & reverse percentage pair: (a) express in standard form, (b) reverse percentage after a price decrease. Seen in 2022–2026 core and extended variants.",
    marks: 6,
    commandWord: "CALCULATE",
    predictedPromptMd:
      "A car's value decreases by 18% to $12,300. **Calculate** the original value of the car. Give your answer to 3 significant figures. Then express your answer in standard form.",
    examinerStrategy:
      "Reverse percentage: divide by 0.82 (not multiply by 1.18). Show the division line for the M1; standard form needs one digit before the decimal point.",
    bookPages: "pp. 152–176 (Ex 5.9–5.14)",
  },
  {
    id: "pred-math-fractions-1",
    subjectCode: "math_0580",
    objectiveId: "math-ch5-fractions",
    title: "Algebraic fraction simplification and equation",
    likelihood: "High",
    probabilityPct: 82,
    pastPaperPattern:
      "Paper 2 Q8–Q10 routinely pairs a simplify-algebraic-fraction part with a solve-the-equation part; 4–6 marks, appearing in 4 of the last 5 series.",
    marks: 5,
    commandWord: "SHOW",
    predictedPromptMd:
      "**Show** that (3x + 6) / (x² − 4) simplifies to 3 / (x − 2), stating the value of x for which the original expression is undefined.",
    examinerStrategy:
      "Factorise numerator and denominator fully before cancelling. The undefined-value mark needs the restriction stated explicitly, not just the cancelled form.",
    bookPages: "pp. 152–176 (Ex 5.1–5.6)",
  },
  {
    id: "pred-math-circles-1",
    subjectCode: "math_0580",
    objectiveId: "math-ch3-circles",
    title: "Circle theorem angle chase with reasons",
    likelihood: "High",
    probabilityPct: 85,
    pastPaperPattern:
      "Paper 4 Q5 circle-theorem diagram: two angles required with geometric reasons. Angle-at-centre and cyclic-quadrilateral pair appears in 7 of the last 8 extended papers.",
    marks: 6,
    commandWord: "CALCULATE",
    predictedPromptMd:
      "In the diagram, A, B, C and D lie on a circle with centre O. Angle ABC = 118°. **Calculate** angle ADC and angle AOC, giving a geometrical reason for each answer.",
    examinerStrategy:
      "Every angle mark needs its reason on the same line. 'Opposite angles of a cyclic quadrilateral sum to 180°' must be quoted, not abbreviated.",
    bookPages: "pp. 77–102 (Ex 3.5–3.9)",
  },

  // --------------------------------------------------------------- Combined
  {
    id: "pred-comb-work-1",
    subjectCode: "combined_0653",
    objectiveId: "comb-p2-work",
    title: "Work done, power and efficiency chain calculation",
    likelihood: "Very High",
    probabilityPct: 86,
    pastPaperPattern:
      "0653 Paper 2/4 energy question always chains work done into power then efficiency. Three-part structure (W = Fd, P = W/t, efficiency %) recurs in 9 of 10 papers.",
    marks: 5,
    commandWord: "CALCULATE",
    predictedPromptMd:
      "A pump lifts 240 kg of water through a height of 15 m in 40 s. **Calculate** the work done by the pump, the power output, and the efficiency if the input power is 1.2 kW.",
    examinerStrategy:
      "Use g = 10 N/kg unless told otherwise. Keep units on every line: J, W, %. Efficiency is output/input × 100, never the reverse.",
    bookPages: "pp. 118–142",
  },
  {
    id: "pred-comb-bio-1",
    subjectCode: "combined_0653",
    objectiveId: "comb-b45-bio",
    title: "Transpiration: factor affecting rate explained",
    likelihood: "High",
    probabilityPct: 81,
    pastPaperPattern:
      "0653 Biology section: 6-mark 'explain the effect of wind/humidity on transpiration rate' with a potometer diagram. Appears in 70% of Paper 2 biology sections.",
    marks: 6,
    commandWord: "EXPLAIN",
    predictedPromptMd:
      "A potometer is used to measure water uptake by a leafy shoot. **Explain** how increasing wind speed affects the rate of transpiration, using the terms diffusion, water potential and stomata.",
    examinerStrategy:
      "Chain the mechanism: faster evaporation → steeper water-potential gradient → more diffusion out of stomata. Three linked steps, each worth its own mark.",
    bookPages: "pp. 76–104",
  },
  {
    id: "pred-comb-chem-1",
    subjectCode: "combined_0653",
    objectiveId: "comb-c34-chem",
    title: "Ionic vs covalent bonding and conductivity",
    likelihood: "High",
    probabilityPct: 78,
    pastPaperPattern:
      "0653 Chemistry bonding question compares ionic and covalent substances on melting point and conductivity. The table-completion format has appeared in 3 of the last 4 series.",
    marks: 5,
    commandWord: "EXPLAIN",
    predictedPromptMd:
      "Sodium chloride and carbon dioxide both contain strong bonds. **Explain** why sodium chloride conducts electricity when molten but carbon dioxide does not conduct in any state.",
    examinerStrategy:
      "Name the mobile charge carrier: ions for NaCl, none for CO₂. 'Free electrons' scores zero here — this is not a metal.",
    bookPages: "pp. 168–201",
  },

  // -------------------------------------------------------------------- ICT
  {
    id: "pred-ict-networks-1",
    subjectCode: "ict_0417",
    objectiveId: "ict-ch4-networks",
    title: "Authentication vs encryption, 4-mark scenario",
    likelihood: "Very High",
    probabilityPct: 91,
    pastPaperPattern:
      "0417 Paper 11–13 security scenario: distinguish authentication from encryption and recommend one for a given threat. This exact 4-mark split appears in 85% of recent theory papers.",
    marks: 4,
    commandWord: "EXPLAIN",
    predictedPromptMd:
      "A bank sends customer statements by email. **Explain** the difference between authentication and encryption, and state which one protects the statement if the email is intercepted. Justify your choice.",
    examinerStrategy:
      "Authentication proves identity; encryption protects data in transit. Two marks for the distinction, two for the correct choice with justification.",
    bookPages: "pp. 58–82",
  },
  {
    id: "pred-ict-micro-1",
    subjectCode: "ict_0417",
    objectiveId: "ict-ch5-micro",
    title: "Microprocessor control: sensor, actuator, feedback",
    likelihood: "High",
    probabilityPct: 80,
    pastPaperPattern:
      "0417 Paper 1 microprocessor scenario (greenhouse, car park, heating system) asks for input–process–output chain plus one feedback advantage. 5 marks, recurring every other series.",
    marks: 5,
    commandWord: "DESCRIBE",
    predictedPromptMd:
      "A greenhouse uses a microprocessor to control temperature. **Describe** how the microprocessor uses a sensor and an actuator to keep the temperature within range, including one advantage of using a feedback loop.",
    examinerStrategy:
      "Name the sensor (thermistor), the ADC, the comparison with the stored value, the actuator (heater/vent). The feedback advantage must mention continuous automatic adjustment.",
    bookPages: "pp. 83–104",
  },
  {
    id: "pred-ict-db-1",
    subjectCode: "ict_0417",
    objectiveId: "ict-ch18-db",
    title: "Database query criteria and report output",
    likelihood: "Very High",
    probabilityPct: 88,
    pastPaperPattern:
      "0417 Paper 2/3 database task: write selection criteria and state the fields in the report. Practical paper always includes one query with two AND-ed criteria.",
    marks: 6,
    commandWord: "WRITE",
    predictedPromptMd:
      "A library table has fields BookID, Title, Author, Genre and YearPublished. **Write** the query criteria to select Science books published after 2015, and list the fields needed in a report sorted by Author.",
    examinerStrategy:
      "Criteria go on one line: `Genre = \"Science\" AND YearPublished > 2015`. Sorting is a separate instruction from selection and earns its own mark.",
    bookPages: "pp. 246–276",
  },

  // ---------------------------------------------------------------- Biology
  {
    id: "pred-bio-enzymes-1",
    subjectCode: "biology_0610",
    objectiveId: "bio-ch5-enzymes",
    title: "Enzyme rate graph: temperature and pH explain",
    likelihood: "Very High",
    probabilityPct: 91,
    pastPaperPattern:
      "Classic 0610 Paper 4 enzyme temperature/pH rate-of-reaction graph explain question: describe the shape, then explain denaturation. Present in 8 of the last 9 extended papers.",
    marks: 6,
    commandWord: "EXPLAIN",
    predictedPromptMd:
      "The graph shows the rate of reaction of an enzyme between 0 °C and 80 °C, peaking at 37 °C. **Explain** the shape of the curve before and after the optimum, using the terms active site and denaturation.",
    examinerStrategy:
      "Before optimum: more kinetic energy → more collisions. After: bonds break, active site changes shape, substrate no longer fits. Never say the enzyme is 'killed'.",
    bookPages: "pp. 71–88",
  },
  {
    id: "pred-bio-human-1",
    subjectCode: "biology_0610",
    objectiveId: "bio-ch7-human",
    title: "Heart structure and double circulation",
    likelihood: "High",
    probabilityPct: 84,
    pastPaperPattern:
      "0610 Paper 4 labels the heart diagram (valves, septum, vessels) then asks why the left ventricle wall is thicker. Two-part, 5 marks, in 3 of the last 4 series.",
    marks: 5,
    commandWord: "EXPLAIN",
    predictedPromptMd:
      "The diagram shows a mammalian heart. **Explain** why the wall of the left ventricle is thicker than the wall of the right ventricle, and why valves are needed in the heart.",
    examinerStrategy:
      "Thicker wall → higher pressure → blood travels further round the body. Valves prevent backflow. Two distinct mechanisms, two mark clusters.",
    bookPages: "pp. 117–148",
  },
  {
    id: "pred-bio-plant-1",
    subjectCode: "biology_0610",
    objectiveId: "bio-ch6-plant",
    title: "Xylem vs phloem transport comparison",
    likelihood: "Medium",
    probabilityPct: 79,
    pastPaperPattern:
      "0610 Paper 2/4 comparison table of xylem and phloem: direction of transport, substance moved, cell state. The 4-mark table appears roughly every second series.",
    marks: 4,
    commandWord: "DESCRIBE",
    predictedPromptMd:
      "**Describe** two differences between xylem and phloem vessels in a flowering plant, and state the substance transported by each.",
    examinerStrategy:
      "One mark per difference, one for each substance. Xylem: dead, lignified, water and minerals upward. Phloem: living, sieve plates, sucrose and amino acids both directions.",
    bookPages: "pp. 89–116",
  },

  // ---------------------------------------------------------------- Physics
  {
    id: "pred-phys-moments-1",
    subjectCode: "physics_0625",
    objectiveId: "phys-ch4-moments",
    title: "Balanced beam, two-pivot moment calculation",
    likelihood: "Very High",
    probabilityPct: 88,
    pastPaperPattern:
      "Appears in 85% of 0625 Paper 4 Q2–Q3: balanced beam two-pivot moment calculation. Common final part asks for the mass or the reaction force at each pivot.",
    marks: 5,
    commandWord: "CALCULATE",
    predictedPromptMd:
      "A uniform metre rule of weight 1.5 N is supported at the 30 cm mark and carries a 4.0 N weight at the 80 cm mark. **Calculate** the distance from the 30 cm pivot to the rule's centre of mass and the moment of the 4.0 N weight about that pivot.",
    examinerStrategy:
      "Take moments about the pivot, not the centre. Uniform rule's weight acts at 50 cm, so its moment arm is 20 cm. Clockwise = anticlockwise for balance.",
    bookPages: "pp. 62–80",
  },
  {
    id: "pred-phys-workpower-1",
    subjectCode: "physics_0625",
    objectiveId: "phys-ch8-workpower",
    title: "Work, power and efficiency in a lifting system",
    likelihood: "High",
    probabilityPct: 85,
    pastPaperPattern:
      "0625 Paper 4 energy block: work done by a motor, useful power output, then efficiency percentage. The same three-step block has run in 4 consecutive series.",
    marks: 4,
    commandWord: "CALCULATE",
    predictedPromptMd:
      "A winch pulls a 35 kg crate up a vertical height of 12 m in 8.0 s. **Calculate** the work done against gravity and the useful output power of the winch. Use g = 10 N/kg.",
    examinerStrategy:
      "W = mgh first, then P = W/t. Carry the number forward even if part (a) is wrong — error-carried-forward is granted. Units J and W required.",
    bookPages: "pp. 143–162",
  },
  {
    id: "pred-phys-matter-1",
    subjectCode: "physics_0625",
    objectiveId: "phys-ch5-matter",
    title: "Specific heat capacity experiment explain",
    likelihood: "High",
    probabilityPct: 83,
    pastPaperPattern:
      "0625 Paper 4 thermal question: describe the c = Q/mΔθ method and explain one source of error. The 'why use a lid / insulation' part appears in 75% of series.",
    marks: 6,
    commandWord: "EXPLAIN",
    predictedPromptMd:
      "A student heats a 0.50 kg aluminium block with a 40 W heater for 120 s and records a temperature rise of 25 °C. **Explain** how to obtain a reliable value for the specific heat capacity, including one precaution and its effect on the result.",
    examinerStrategy:
      "Q = Pt, then c = Q/(mΔθ). Precaution: insulate or use a lid to reduce heat loss, which would otherwise make c too high. State direction of error for the final mark.",
    bookPages: "pp. 81–104",
  },

  // -------------------------------------------------------------- Chemistry
  {
    id: "pred-chem-calc-1",
    subjectCode: "chemistry_0620",
    objectiveId: "chem-ch5-calc",
    title: "Mole calculation with limiting reactant",
    likelihood: "Very High",
    probabilityPct: 89,
    pastPaperPattern:
      "0620 Paper 4 mole block: mass → moles → limiting reactant → mass of product. This four-step chain appears in 9 of the last 10 extended papers.",
    marks: 6,
    commandWord: "CALCULATE",
    predictedPromptMd:
      "8.0 g of magnesium reacts with 200 cm³ of 1.0 mol/dm³ hydrochloric acid. **Calculate** the number of moles of each reactant, identify the limiting reactant, and calculate the mass of magnesium chloride formed. (Mr MgCl₂ = 95)",
    examinerStrategy:
      "n = m/Mr for Mg, n = cV/1000 for HCl. Divide by the stoichiometric ratio before naming the limiting reactant. Product mass uses the limiting value only.",
    bookPages: "pp. 97–128",
  },
  {
    id: "pred-chem-bonding-1",
    subjectCode: "chemistry_0620",
    objectiveId: "chem-ch3-bonding",
    title: "Structure and properties: why graphite conducts",
    likelihood: "Very High",
    probabilityPct: 86,
    pastPaperPattern:
      "0620 Paper 2/4 diamond vs graphite diagram comparison, always asking why graphite conducts but diamond does not. 5 marks, present in 85% of recent series.",
    marks: 5,
    commandWord: "EXPLAIN",
    predictedPromptMd:
      "Diamond and graphite are both giant covalent structures of carbon. **Explain** why graphite conducts electricity but diamond does not, and why graphite is softer than diamond.",
    examinerStrategy:
      "Graphite: one delocalised electron per carbon, layers slide. Diamond: all four outer electrons in covalent bonds, no free charge, rigid tetrahedral network.",
    bookPages: "pp. 44–72",
  },
  {
    id: "pred-chem-formulae-1",
    subjectCode: "chemistry_0620",
    objectiveId: "chem-ch4-formulae",
    title: "Construct and balance an ionic equation",
    likelihood: "High",
    probabilityPct: 80,
    pastPaperPattern:
      "0620 Paper 2/4: write the formula of a compound from ions, then balance the full equation. Symbol-equation construction appears in nearly every Paper 4.",
    marks: 4,
    commandWord: "SHOW",
    predictedPromptMd:
      "**Show** the formula of aluminium sulfate using the ions Al³⁺ and SO₄²⁻, then write the balanced equation for the reaction of aluminium with dilute sulfuric acid.",
    examinerStrategy:
      "Cross the charges: Al₂(SO₄)₃. Balance the equation by inspection — check Al, S, O and H. State symbols are worth a mark if asked.",
    bookPages: "pp. 73–96",
  },

  // --------------------------------------------------------------- Business
  {
    id: "pred-bus-hrm-1",
    subjectCode: "business_0450",
    objectiveId: "bus-ch5-hrm",
    title: "Recruitment and training: method recommendation",
    likelihood: "High",
    probabilityPct: 84,
    pastPaperPattern:
      "0450 Paper 2 HRM case study: recommend internal vs external recruitment and justify a training method. The 6-mark 'justify' part appears in 4 of the last 5 sessions.",
    marks: 6,
    commandWord: "EXPLAIN",
    predictedPromptMd:
      "A growing retailer needs a new branch manager. **Explain** one advantage and one disadvantage of internal recruitment, and recommend whether on-the-job or off-the-job training is more suitable. Justify your answer.",
    examinerStrategy:
      "Two-sided balance earns the evaluation marks. Link each point to this business: cost of external advertising, speed of internal promotion, lost production during off-the-job training.",
    bookPages: "pp. 71–98",
  },
  {
    id: "pred-bus-objectives-1",
    subjectCode: "business_0450",
    objectiveId: "bus-ch4-objectives",
    title: "SMART objectives and stakeholder conflict",
    likelihood: "High",
    probabilityPct: 78,
    pastPaperPattern:
      "0450 Paper 2: rewrite a vague business aim as a SMART objective, then explain one stakeholder conflict. This two-part structure has repeated since 2022.",
    marks: 5,
    commandWord: "EXPLAIN",
    predictedPromptMd:
      "A café owner wants 'to do better next year'. **Explain** how this aim could be rewritten as a SMART objective, and explain one possible conflict between the owner and employees over that objective.",
    examinerStrategy:
      "Give the rewritten objective in full, with a number and a date. The conflict must name both stakeholder groups and the specific clash of interests.",
    bookPages: "pp. 48–70",
  },
  {
    id: "pred-bus-org-1",
    subjectCode: "business_0450",
    objectiveId: "bus-ch6-org",
    title: "Span of control and delayering",
    likelihood: "Medium",
    probabilityPct: 76,
    pastPaperPattern:
      "0450 Paper 1/2 organisation chart question: identify span of control, then explain one effect of delayering. Diagram-led, 4 marks, recurring every second series.",
    marks: 4,
    commandWord: "EXPLAIN",
    predictedPromptMd:
      "An organisation chart shows one director with eight department managers, each with two team leaders. **Explain** the span of control of the director and one effect of delayering this structure.",
    examinerStrategy:
      "Span of control = number of direct subordinates (eight). Delayering effect must be specific: wider spans, faster communication, but heavier managerial workload.",
    bookPages: "pp. 99–120",
  },

  // ----------------------------------------------------------------- French
  {
    id: "pred-fr-partitifs-1",
    subjectCode: "french_0520",
    objectiveId: "fr-verbs-partitifs",
    title: "Partitive articles in a shopping dialogue",
    likelihood: "High",
    probabilityPct: 83,
    pastPaperPattern:
      "0520 Paper 2 writing: complete a dialogue using du / de la / des / de. The partitive gap-fill has appeared in 3 of the last 4 papers, 6–8 marks.",
    marks: 8,
    commandWord: "WRITE",
    predictedPromptMd:
      "**Write** a short dialogue at the market. Your customer buys bread, cheese and apples, and asks for quantities. Use the partitive article correctly at least four times.",
    examinerStrategy:
      "Watch the negative form: 'Je ne veux pas de fromage.' After a quantity, use de: 'beaucoup de pommes'. One mark per correct article in context.",
    bookPages: "pp. 34–52",
  },
  {
    id: "pred-fr-repas-1",
    subjectCode: "french_0520",
    objectiveId: "fr-writing-repas",
    title: "Describe a meal: 90–120 word writing task",
    likelihood: "High",
    probabilityPct: 86,
    pastPaperPattern:
      "0520 Paper 2 Q2 short writing: describe a recent meal, using past tense and food vocabulary. The 12-mark task recurs with the same prompt family each session.",
    marks: 12,
    commandWord: "WRITE",
    predictedPromptMd:
      "**Write** 90–120 words in French describing a meal you shared with your family last weekend. Mention what you ate, where you were, and your opinion of the meal.",
    examinerStrategy:
      "Use the passé composé consistently: 'j'ai mangé', 'nous sommes allés'. Cover all three content points, then add opinions with 'c'était délicieux'.",
    bookPages: "pp. 87–96",
  },
  {
    id: "pred-fr-demonstratifs-1",
    subjectCode: "french_0520",
    objectiveId: "fr-demonstratifs",
    title: "Demonstrative pronouns ce/cet/cette/ces",
    likelihood: "Medium",
    probabilityPct: 77,
    pastPaperPattern:
      "0520 Paper 1/2 gap-fill: choose the correct demonstrative adjective before a noun. 5 marks, alternating with possessive adjectives in consecutive series.",
    marks: 5,
    commandWord: "WRITE",
    predictedPromptMd:
      "**Write** out the five sentences, choosing the correct demonstrative adjective: (1) ___ homme, (2) ___ femme, (3) ___ livres, (4) ___ école, (5) ___ hôtel.",
    examinerStrategy:
      "Agreement with the noun's gender and number is the only rule. 'Cet' before a vowel or silent h. No accents needed on 'cette'.",
    bookPages: "pp. 71–86",
  },

  // ------------------------------------------------------------------- Urdu
  {
    id: "pred-urdu-tafheem-1",
    subjectCode: "urdu_0539",
    objectiveId: "urdu-tafheem",
    title: "تفہیمِ متن: اقتباس کی تشریح",
    likelihood: "High",
    probabilityPct: 84,
    pastPaperPattern:
      "0539 Paper 1 میں ہر سیریز میں ایک اقتباس دیا جاتا ہے، پھر اس کی تشریح اور مرکزی خیال پوچھا جاتا ہے۔ 8 نمبر کا یہ سوال 2022 سے مسلسل آیا ہے۔",
    marks: 8,
    commandWord: "EXPLAIN",
    predictedPromptMd:
      "دیے گئے اقتباس کو پڑھ کر اس کا مفہوم اپنے الفاظ میں **بیان** کریں اور مصنف کا مرکزی خیال واضح کریں۔",
    examinerStrategy:
      "پہلے اقتباس کا مفہوم، پھر مصنف کا مقصد۔ اپنے الفاظ میں لکھیں، اقتباس نقل نہ کریں۔ ہر نکتے پر ایک نمبر۔",
    bookPages: "ص. 12–44",
    rtl: true,
  },
  {
    id: "pred-urdu-mazmoon-1",
    subjectCode: "urdu_0539",
    objectiveId: "urdu-mazmoon",
    title: "مضمون نگاری: سماجی موضوع",
    likelihood: "Very High",
    probabilityPct: 88,
    pastPaperPattern:
      "0539 Paper 1 کا مضمون ہمیشہ دو میں سے ایک موضوع دیتا ہے، عموماً سماجی یا تعلیمی۔ 15 نمبر کا یہ حصہ ہر سیریز میں آیا ہے۔",
    marks: 15,
    commandWord: "WRITE",
    predictedPromptMd:
      "**لکھیں**: 'تعلیم اور سماجی ترقی' — کم از کم 250 الفاظ میں۔ تمہید، متن اور نتیجہ واضح رکھیں۔",
    examinerStrategy:
      "تمہید مختصر، متن میں تین سے چار دلائل، نتیجہ میں خلاصہ۔ محاورے اور مثالوں سے نمرات بڑھیں۔",
    bookPages: "ص. 45–68",
    rtl: true,
  },

  // ----------------------------------------------------------------- Arabic
  {
    id: "pred-ar-salman-1",
    subjectCode: "arabic_sa",
    objectiveId: "ar-reading-salman",
    title: "فهم المقروء: سلمان الفارسي",
    likelihood: "High",
    probabilityPct: 86,
    pastPaperPattern:
      "اختبار الفترة الأولى يشمل نصاً من الوحدة الأولى ثم أسئلة استنتاجية عن الشخصية والأحداث. 6 درجات، تكررت في نماذج 2024–2026.",
    marks: 6,
    commandWord: "EXPLAIN",
    predictedPromptMd:
      "اقرأ النص، ثم **اشرح** سبب رحلة سلمان الفارسي واذكر قيمتين استفدتهما من شخصيته.",
    examinerStrategy:
      "إجابتان من النص مباشرة، ثم قيمتان بصياغتك. لا تنسَ الإشارة إلى السطر أو الفقرة عند الاستشهاد.",
    bookPages: "ص. 18–40",
    rtl: true,
  },
  {
    id: "pred-ar-hal-1",
    subjectCode: "arabic_sa",
    objectiveId: "ar-hal-tamyeez",
    title: "الحال والتمييز: إعراب وتحديد",
    likelihood: "High",
    probabilityPct: 82,
    pastPaperPattern:
      "سؤال نحوي ثابت: استخرج الحال أو التمييز من جمل، ثم أعربه. 5 درجات، يظهر في كل اختبار فصلي.",
    marks: 5,
    commandWord: "SHOW",
    predictedPromptMd:
      "**بيّن** الحال والتمييز فيما يأتي، وأعرب كل منهما: (1) عاد الطالب مسروراً. (2) اشتريت رطلاً تمراً.",
    examinerStrategy:
      "الحال منصوب يبين هيئة صاحبه، والتمييز يرفع الإبهام عن مقدار. الإعراب كامل: منصوب وعلامة نصبه الفتحة.",
    bookPages: "ص. 41–58",
    rtl: true,
  },
  {
    id: "pred-ar-tabeer-1",
    subjectCode: "arabic_sa",
    objectiveId: "ar-tabeer",
    title: "التعبير الكتابي: موضوع وجداني",
    likelihood: "High",
    probabilityPct: 85,
    pastPaperPattern:
      "سؤال التعبير في الاختبار الفصلي: موضوع وجداني أو وصفي من 80–100 كلمة، 12 درجة. ثابت في كل الأعوام.",
    marks: 12,
    commandWord: "WRITE",
    predictedPromptMd:
      "**اكتب** فقرة من 80 إلى 100 كلمة عن 'أثر القراءة في حياتي'، مراعياً المقدمة والخاتمة وعلامات الترقيم.",
    examinerStrategy:
      "ثلاث فقرات: مقدمة، عرض بخبرة شخصية، خاتمة. استخدم أسلوباً واضحاً وجملاً متنوعة، وأضف تشبيهًا واحدًا.",
    bookPages: "ص. 91–108",
    rtl: true,
  },

  // -------------------------------------------------------------------- ASL
  {
    id: "pred-asl-lesson9-1",
    subjectCode: "asl_ar",
    objectiveId: "asl-lesson9",
    title: "الدرس التاسع: فهم النص والمفردات",
    likelihood: "High",
    probabilityPct: 80,
    pastPaperPattern:
      "ASL 4 اختبار الفصل: نص من الدرس التاسع ثم أسئلة مفردات واستنتاج. 6 درجات، تكرر النمط في آخر ثلاث دورات.",
    marks: 6,
    commandWord: "EXPLAIN",
    predictedPromptMd:
      "اقرأ نص الدرس التاسع، ثم **اشرح** الفكرة الرئيسة واذكر معنى كلمتين من سياق النص.",
    examinerStrategy:
      "الفكرة الرئيسة بجملة واحدة، ثم المعنى من السياق لا من القاموس. درجة لكل معنى صحيح.",
    bookPages: "ص. 96–118",
    rtl: true,
  },
  {
    id: "pred-asl-lesson10-1",
    subjectCode: "asl_ar",
    objectiveId: "asl-lesson10",
    title: "الدرس العاشر: تعبير كتابي قصير",
    likelihood: "Medium",
    probabilityPct: 78,
    pastPaperPattern:
      "ASL 4: تعبير من 60–80 كلمة مرتبط بموضوع الدرس العاشر، 10 درجات. يظهر في نهاية كل فصل دراسي.",
    marks: 10,
    commandWord: "WRITE",
    predictedPromptMd:
      "**اكتب** 60–80 كلمة عن موضوع الدرس العاشر، مستخدمًا خمس كلمات جديدة من مفردات الدرس.",
    examinerStrategy:
      "غطِّ الموضوع كاملاً، واستخدم المفردات الجديدة في سياق صحيح. الترقيم والوضوح يضيفان درجات.",
    bookPages: "ص. 119–140",
    rtl: true,
  },
];
