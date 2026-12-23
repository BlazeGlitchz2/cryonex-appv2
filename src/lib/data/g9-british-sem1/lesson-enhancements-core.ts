import type { LessonEnhancement } from "./lesson-enhancements-sciences";

export const CORE_ENHANCEMENTS: Record<string, LessonEnhancement> = {
  "eng-reading": {
    studyListRef: "Subject 1 · English · Item 8 · Reading worksheet bundle · Unseen",
    readingMinutes: 5,
    subTopics: [
      "Explicit fact retrieval",
      "Implicit meaning & inference",
      "Own-words paraphrasing vs lifted quotes",
    ],
    intuition:
      "Comprehension acts like detective work: pull the exact fact requested from the passage and express ideas in your own words rather than copying long blocks verbatim.",
    keyTerms: [
      { term: "Explicit meaning", definition: "Facts stated directly in the text." },
      { term: "Implicit meaning", definition: "Feelings, attitudes, or motives deduced from clues." },
      { term: "Own words", definition: "Restating the writer's key words using clear synonyms without losing meaning." },
      { term: "Concise evidence", definition: "A precise detail supporting your inference." },
    ],
    doVsDont: [
      {
        dont: "Copy full sentences straight from the passage",
        doInstead: "Restate the relevant idea accurately in your own words",
        why: "Direct lifting triggers a mark cap on explicit & implicit meaning questions.",
      },
      {
        dont: "Write long background paragraphs in 2-mark questions",
        doInstead: "Answer the question directly, including evidence or reasons where requested",
        why: "A relevant detail does more work than a long retelling.",
      },
    ],
    quickCheck: {
      prompt: "In an IGCSE 0500 reading task, what scores marks on 'Explain in your own words' items?",
      options: [
        "Repeating dramatic quotes from the text",
        "Adding personal opinion unrelated to the passage",
        "Restating each relevant idea clearly in fresh phrasing without copying key words",
        "Writing an introductory thesis paragraph first",
      ],
      correctIndex: 2,
      explanation:
        "Examiners mark own-words answers to verify you actually understood the vocabulary rather than copying sentences.",
    },
    secondCheck: {
      prompt: "How should you support an inference question asking 'How do you know Omar was anxious?'",
      options: [
        "Guess what happens in the next chapter",
        "State the feeling and support it with a precise detail from the text",
        "Copy the whole opening paragraph",
        "Only list punctuation marks used",
      ],
      correctIndex: 1,
      explanation:
        "Inference answers pair the clear emotion/motive with short supporting evidence pulled straight from the line.",
    },
    examTip:
      "Underline key nouns and verbs in the question before reading so your eye locks onto the exact paragraph lines that hold the marks.",
  },
  "eng-vocab": {
    studyListRef: "Subject 1 · English · Item 9 · Vocabulary practice worksheets · Unseen",
    readingMinutes: 4,
    subTopics: [
      "Contextual synonyms",
      "Matching part of speech & tense",
      "Positive vs negative connotation",
    ],
    intuition:
      "Unseen vocabulary questions are grammar-and-tone puzzles: inspect nearby contrast words ('despite', 'yet') and confirm your chosen synonym fits the exact part of speech.",
    keyTerms: [
      { term: "Part of speech match", definition: "Replace verb with verb, adjective with adjective, adverb with adverb." },
      { term: "Connotation", definition: "Emotional weight of a word (e.g. 'thrifty' positive vs 'stingy' negative)." },
      { term: "Context clues", definition: "Contrast or cause signals in neighboring words revealing meaning." },
      { term: "Word substitution test", definition: "Plugging your answer back into the sentence to verify flow." },
    ],
    doVsDont: [
      {
        dont: "Define a word using the same root word",
        doInstead: "Provide a distinct synonym or short phrase matching the sentence grammar",
        why: "Saying 'precariously means in a precarious way' scores 0 marks.",
      },
      {
        dont: "Ignore whether the word is an adjective, verb, or adverb",
        doInstead: "Match the exact part of speech in your replacement meaning",
        why: "Examiners test whether your synonym substitutes cleanly in context.",
      },
    ],
    quickCheck: {
      prompt:
        "In 'Despite the relentless downpour, the scouts remained resolute', what does 'resolute' most closely mean?",
      options: ["Soaked and shivering", "Determined and unwavering", "Lost in the forest", "Angry at the weather"],
      correctIndex: 1,
      explanation:
        "'Despite' signals contrast with hardship, showing the scouts stayed firm and determined.",
    },
    secondCheck: {
      prompt: "Which replacement best matches 'reluctantly' in 'He reluctantly handed over the key'?",
      options: ["Hesitation", "Unwillingly", "Reluctant", "Anger"],
      correctIndex: 1,
      explanation:
        "'Reluctantly' is an adverb ending in -ly; only 'unwillingly' keeps the same adverb part of speech and meaning.",
    },
    examTip:
      "Mentally plug your chosen word straight back into the sentence — if tense, tone, and grammar sound natural, you nailed it.",
  },
  "eng-figurative": {
    studyListRef: "Subject 1 · English · Item 10 · Worksheets / literary extracts · External resources",
    readingMinutes: 5,
    subTopics: [
      "Simile, metaphor & personification",
      "Word choice & sensory connotations",
      "PQEE (Point, Quote, Meaning, Effect)",
    ],
    intuition:
      "Merely labelling 'metaphor' or 'simile' scores next to nothing — the real marks come from unpacking the associations of two vivid words and linking them to the scene's mood.",
    keyTerms: [
      { term: "Metaphor", definition: "States one thing IS another implicitly to transfer vivid qualities." },
      { term: "Simile", definition: "Compares two distinct things explicitly using 'like' or 'as'." },
      { term: "Personification", definition: "Gives human actions, body parts, or emotions to non-human things." },
      { term: "Associative effect", definition: "What the word's image makes the reader picture, feel, or sense." },
    ],
    doVsDont: [
      {
        dont: "Write 'this makes the reader want to read more'",
        doInstead: "Quote the vivid phrase, unpack its literal association, and explain the exact mood created",
        why: "Generic comments like 'good imagery' or 'keeps the reader hooked' get zero credit.",
      },
      {
        dont: "Copy full three-line sentences as a quote",
        doInstead: "Zoom in on short high-impact 2–4 word choices",
        why: "Pinpoint quoting shows precision language analysis.",
      },
    ],
    quickCheck: {
      prompt: "Which sentence scores full marks for 'The storm hammered the shutters'?",
      options: [
        "It uses personification to make the text interesting.",
        "The verb 'hammered' suggests violent, repeated metallic blows like a heavy tool, creating a menacing mood.",
        "This is a metaphor showing it was raining hard outside.",
        "It helps the reader picture a storm in their head.",
      ],
      correctIndex: 1,
      explanation:
        "Strong responses isolate the exact verb ('hammered'), give its literal image, and tie it to atmosphere.",
    },
    secondCheck: {
      prompt: "Which phrase uses a simile rather than a metaphor or personification?",
      options: [
        "The wind whispered secrets through the pines",
        "The classroom was an oven at noon",
        "Her laugh rang across the hall like silver bells",
        "Night swallowed the village",
      ],
      correctIndex: 2,
      explanation:
        "'Like silver bells' makes an explicit comparison using 'like'.",
    },
    examTip:
      "Always finish every imagery point with a concrete effect verb: 'suggests', 'conveys', or 'reinforces the sense of…'.",
  },
  "eng-grammar": {
    studyListRef: "Subject 1 · English · Item 11 · Grammar worksheets",
    readingMinutes: 5,
    subTopics: [
      "Colons (:) after complete clauses",
      "Semicolons (;) joining independent clauses",
      "Dangling modifiers (missing true subject)",
      "Misplaced modifiers (wrong position in sentence)",
    ],
    intuition:
      "A colon announces what follows AFTER a full standalone clause; a semicolon links two equal complete clauses; and every opening modifier phrase MUST sit directly beside the person doing that action.",
    keyTerms: [
      { term: "Colon (:)", definition: "Follows a complete clause to introduce a list, explanation, or quotation." },
      { term: "Semicolon (;)", definition: "Joins two closely related complete independent clauses (or complex list items)." },
      { term: "Dangling modifier", definition: "Opening phrase with no logical subject named right after the comma." },
      { term: "Misplaced modifier", definition: "Word/phrase placed too far from what it modifies, creating accidental absurdity." },
    ],
    doVsDont: [
      {
        dont: "Pack your bag with: notebooks, pens, and chargers.",
        doInstead: "Pack your bag with three essentials: notebooks, pens, and chargers.",
        why: "Never place a colon right after a verb or preposition ('with:') — the text before ':' must be a complete clause.",
      },
      {
        dont: "Walking into the hall, the exam desks looked endless.",
        doInstead: "Walking into the hall, we saw that the exam desks looked endless.",
        why: "Exam desks cannot walk! Put the true doer ('we') immediately after the comma.",
      },
    ],
    quickCheck: {
      prompt: "Which sentence uses a colon (:) correctly?",
      options: [
        "For the science fair you need: copper wire, a bulb, and a battery.",
        "My favourites are: physics and geometry.",
        "For the science fair you need three items: copper wire, a bulb, and a battery.",
        "Although it rained: we reached school on time.",
      ],
      correctIndex: 2,
      explanation:
        "'For the science fair you need three items' is a complete independent clause before the colon.",
    },
    secondCheck: {
      prompt: "Identify which sentence corrects the dangling modifier: 'After finishing the paper, the bell finally rang.'",
      options: [
        "After finishing the paper; the bell finally rang.",
        "After we finished the paper, the bell finally rang.",
        "The bell finally rang, finishing the paper.",
        "Finishing the paper, the bell rang loudly.",
      ],
      correctIndex: 1,
      explanation:
        "Naming 'we' as the subject inside 'After we finished the paper' fixes the impossible claim that the bell finished the paper.",
    },
    examTip:
      "Test every semicolon by reading BOTH halves separately — if either half cannot stand alone as a sentence, replace the semicolon.",
  },
  "eng-writing": {
    studyListRef: "Subject 1 · English · Item 12 · PowerPoint presentation · Unseen",
    readingMinutes: 5,
    subTopics: [
      "Email writing (Subject line, clear greeting, purpose)",
      "Informal letters (warm conversational tone, contractions)",
      "Audience, Purpose & Register match",
      "Covering all prompt bullet points",
    ],
    intuition:
      "Emails and informal letters win marks when they sound like a real message written for a real person — emails open briskly with a focused Subject line, while informal letters lean into warm personal voice and contractions.",
    keyTerms: [
      { term: "Subject line", definition: "Short, specific email header telling the reader why you are writing." },
      { term: "Informal register", definition: "Warm conversational tone with contractions ('I'm', 'don't') and natural phrasing." },
      { term: "Salutation & sign-off", definition: "'Hi Karim,' / 'Talk soon,' for friends; 'Dear Ms. Sara,' / 'Kind regards,' for teachers." },
      { term: "Bullet coverage", definition: "Addressing every single requirement listed in the writing task." },
    ],
    doVsDont: [
      {
        dont: "Write 'I am writing this letter to formally inform you...' to your best friend",
        doInstead: "Open warmly: 'Hey Tariq! Guess what happened at football practice yesterday…'",
        why: "Stiff formal clichés break informal letter register immediately.",
      },
      {
        dont: "Use texting slang ('u', 'omg', 'thx') or skip the email Subject line",
        doInstead: "Keep informal writing grammatically clean with a crisp Subject line on emails",
        why: "Informal means warm and natural, never careless text-speak.",
      },
    ],
    quickCheck: {
      prompt: "Which opening fits an informal letter to your cousin about joining a robotics club?",
      options: [
        "Dear Sir/Madam, I hereby invite you to enroll.",
        "Hey Omar, Wait until I tell you about the robotics club I joined this week!",
        "Yo cuz what's up u gotta see dis lol",
        "To Whom It May Concern: Robotics Club Notice.",
      ],
      correctIndex: 1,
      explanation:
        "Natural contractions, enthusiastic greeting, and direct personal hook fit informal letter conventions cleanly.",
    },
    secondCheck: {
      prompt: "What happens if an email writing task has 3 bullet instructions and you only answer 2?",
      options: [
        "Full marks if vocabulary is strong",
        "Content & task-fulfilment marks are capped because every bullet carries required credit",
        "Spelling marks automatically double",
        "No penalty for omitting the third bullet",
      ],
      correctIndex: 1,
      explanation:
        "Examiners score bullet coverage before awarding top style bands — devote one clear paragraph per prompt point.",
    },
    examTip:
      "Draw 3 quick checkmarks beside the prompt bullets and tick each off as you finish its paragraph!",
  },
  "math-ch3-angles": {
    studyListRef: "Subject 2 · Mathematics 0580 · Ch. 3 (3.1–3.4) · Ex 3.1–3.6 (p. 77–94)",
    readingMinutes: 6,
    subTopics: [
      "3.1 Lines and angles (Ex 3.1–3.2, p. 77–79)",
      "3.2 Triangles & 3.3 Quadrilaterals (Ex 3.3–3.4, p. 82–85)",
      "3.4 Polygons interior/exterior angles (Ex 3.5–3.6, p. 90–94)",
      "Exact Cambridge reason wording",
    ],
    intuition:
      "Every parallel-line and polygon puzzle shrinks to two anchors: straight lines add to $180^\\circ$, and walking all the way around the outside of ANY convex polygon turns $360^\\circ$ total.",
    keyTerms: [
      { term: "Alternate angles", definition: "Equal angles inside a Z-shape between parallel lines." },
      { term: "Corresponding angles", definition: "Equal angles in matching F-shape corners along parallel lines." },
      { term: "Co-interior / Allied angles", definition: "C-shape angles between parallel lines adding to 180°." },
      { term: "Regular polygon exterior", definition: "e = 360° ÷ n; Interior + Exterior = 180°." },
    ],
    doVsDont: [
      {
        dont: "Write 'Z-angle' or 'F-angle' as a geometric reason",
        doInstead: "Write exact phrases: 'Alternate angles' or 'Corresponding angles'",
        why: "Nicknames like 'Z-angle' earn ZERO reason marks on 0580.",
      },
      {
        dont: "Divide $360^\\circ$ by the interior angle to find number of sides $n$",
        doInstead: "Subtract from $180^\\circ$ first to get exterior, THEN compute $n = 360^\\circ / \\text{ext}$",
        why: "Only exterior angles divide $360^\\circ$ directly.",
      },
    ],
    quickCheck: {
      prompt: "Each interior angle of a regular polygon is $150^\\circ$. How many sides does it have?",
      options: ["8", "10", "12", "15"],
      correctIndex: 2,
      explanation:
        "Exterior $= 180^\\circ - 150^\\circ = 30^\\circ$. Sides $n = 360^\\circ / 30^\\circ = 12$.",
    },
    secondCheck: {
      prompt: "Find the sum of interior angles of a regular hexagon ($6$ sides).",
      options: ["$360^\\circ$", "$540^\\circ$", "$720^\\circ$", "$900^\\circ$"],
      correctIndex: 2,
      explanation:
        "$(n - 2) \\times 180^\\circ = (6 - 2) \\times 180^\\circ = 4 \\times 180^\\circ = 720^\\circ$.",
    },
    examTip:
      "Write your geometric reason in brackets right beside every angle calculation so method marks stay locked.",
  },
  "math-ch3-circles": {
    studyListRef: "Subject 2 · Mathematics 0580 · Ch. 3 (3.5–3.6) · Ex 3.7–3.9 (p. 97–102)",
    readingMinutes: 5,
    subTopics: [
      "3.5 Circles, arc length & sector area (Ex 3.7–3.8, p. 97–99)",
      "3.6 Geometric constructions (Ex 3.9, p. 102)",
      "Sector perimeter = Arc + 2r",
      "Visible compass construction arcs",
    ],
    intuition:
      "A sector is simply a fraction $\\theta / 360$ of a full circle — multiply circumference $2\\pi r$ or area $\\pi r^2$ by that fraction, and never erase compass arcs in constructions.",
    keyTerms: [
      { term: "Arc length", definition: "(θ / 360) × 2πr along the curved edge." },
      { term: "Sector area", definition: "(θ / 360) × πr² enclosed inside the slice." },
      { term: "Sector perimeter", definition: "Arc length + 2r (including BOTH straight radii!)." },
      { term: "Three-side construction", definition: "Draw one side. Use each remaining length as the radius of an arc from one endpoint. Join the intersection to both endpoints." },
    ],
    doVsDont: [
      {
        dont: "Return arc length alone when asked for 'Perimeter of sector'",
        doInstead: "Add $+ 2r$ for the two straight radii closing the slice",
        why: "The perimeter includes every edge. The two radii add another $2r$ to the length.",
      },
      {
        dont: "Erase the compass arcs after constructing a triangle",
        doInstead: "Keep clean visible construction arcs clearly intact",
        why: "Ex 3.9 construction marks require seeing how lines were constructed.",
      },
    ],
    quickCheck: {
      prompt: "What is the exact arc length of a $90^\\circ$ sector with radius $8\\text{ cm}$?",
      options: ["$4\\pi\\text{ cm}$", "$16\\pi\\text{ cm}$", "$8\\pi\\text{ cm}$", "$2\\pi\\text{ cm}$"],
      correctIndex: 0,
      explanation:
        "Arc $= (90/360) \\times 2\\pi(8) = \\frac{1}{4} \\times 16\\pi = 4\\pi\\text{ cm}$.",
    },
    secondCheck: {
      prompt: "If a semicircle has radius $5\\text{ cm}$, what is its TOTAL perimeter in terms of $\\pi$?",
      options: ["$5\\pi\\text{ cm}$", "$10\\pi\\text{ cm}$", "$5\\pi + 10\\text{ cm}$", "$25\\pi\\text{ cm}$"],
      correctIndex: 2,
      explanation:
        "Curved arc $= \\pi r = 5\\pi$; straight diameter across base $= 2r = 10\\text{ cm}$ → $5\\pi + 10\\text{ cm}$.",
    },
    examTip:
      "Always check whether a question states radius $r$ or diameter $d$ before writing $\\pi r^2$!",
  },
  "math-ch5-fractions": {
    studyListRef: "Subject 2 · Mathematics 0580 · Ch. 5 (5.1–5.3) · Ex 5.1–5.10 (p. 152–167)",
    readingMinutes: 6,
    subTopics: [
      "5.1 Revisiting & 5.2 Operations on fractions (Ex 5.1–5.5, p. 152–158)",
      "5.3 Percentages, compound & reverse % (Ex 5.6–5.10, p. 159–167)",
      "Improper fractions and division by a fraction",
      "Multiplier decimals",
    ],
    intuition:
      "Think of percentages as scaling machines: $+15\\%$ means $\\times 1.15$, $-20\\%$ means $\\times 0.80$, and to reverse backwards to the original $100\\%$ price, divide by the multiplier.",
    keyTerms: [
      { term: "Multiplier", definition: "Increase p% → (1 + p/100); Decrease p% → (1 − p/100)." },
      { term: "Reverse percentage", definition: "Original value = final value ÷ multiplier (NEVER add back p% of final!)." },
      { term: "Compound interest", definition: "Final = Principal × (1 + r/100)^n years." },
      { term: "Fraction division", definition: "Convert mixed numbers to improper fractions, then multiply by reciprocal." },
    ],
    doVsDont: [
      {
        dont: "Take $20\\%$ of the sale price and add it back for Reverse %",
        doInstead: "Set sale price $= 80\\%$ ($0.80$), then divide by $0.80$",
        why: "$20\\%$ of the smaller sale price is less than $20\\%$ of the original price.",
      },
      {
        dont: "Leave 'Without using a calculator' fraction steps out",
        doInstead: "Show improper fractions, common denominators, or clear cancelling",
        why: "Non-calculator fraction questions specifically mark intermediate working lines.",
      },
    ],
    quickCheck: {
      prompt: "A jacket costs 120 riyals after a $20\\%$ discount. What was its original price?",
      options: ["144 riyals", "150 riyals", "140 riyals", "96 riyals"],
      correctIndex: 1,
      explanation:
        "The remaining 80% represents 120 riyals. Divide by 0.80 to recover the original 150 riyals.",
    },
    secondCheck: {
      prompt: "Without a calculator, compute $\\frac{3}{4} \\div \\frac{2}{5}$ as a mixed number.",
      options: ["$\\frac{3}{10}$", "$1\\frac{1}{2}$", "$1\\frac{7}{8}$", "$1\\frac{1}{8}$"],
      correctIndex: 2,
      explanation:
        "$\\frac{3}{4} \\times \\frac{5}{2} = \\frac{15}{8} = 1\\frac{7}{8}$.",
    },
    examTip:
      "Write '$80\\% = 120$' explicitly on Reverse % problems so your brain never accidentally multiplies by $1.20$.",
  },
  "math-ch5-stdform": {
    studyListRef: "Subject 2 · Mathematics 0580 · Ch. 5 (5.4) · Ex 5.11–5.14 (p. 169–176)",
    readingMinutes: 5,
    subTopics: [
      "5.4 Standard form a × 10ⁿ (1 ≤ a < 10)",
      "Ex 5.11–5.14 (p. 169–176)",
      "Multiplying & dividing with index laws",
      "Adding/subtracting aligned powers & bounds",
    ],
    intuition:
      "Standard form $a \\times 10^n$ puts giant astronomical numbers and microscopic decimals on one crisp scale where $a$ always has exactly ONE non-zero digit left of the decimal point.",
    keyTerms: [
      { term: "Standard form rule", definition: "a × 10ⁿ where 1 ≤ a < 10 and n is an integer." },
      { term: "Positive vs negative power", definition: "For positive numbers below 1 the exponent is negative. From 1 up to 10 (exclusive) it is zero. From 10 onwards it is positive." },
      { term: "Multiply/Divide rule", definition: "Multiply/divide front numbers, then add/subtract exponents of 10." },
      { term: "Add/Subtract rule", definition: "Convert to equal power of 10 (or ordinary numbers) before adding." },
    ],
    doVsDont: [
      {
        dont: "Leave an un-normalized answer like $20 \\times 10^3$ or $0.4 \\times 10^{-3}$",
        doInstead: "Shift the decimal so $1 \\le a < 10$: $2 \\times 10^4$ or $4 \\times 10^{-4}$",
        why: "Failing to normalize loses the final [A1] mark.",
      },
      {
        dont: "Add exponents when adding $(2 \\times 10^4) + (3 \\times 10^5)$",
        doInstead: "Rewrite as $(0.2 \\times 10^5) + (3 \\times 10^5) = 3.2 \\times 10^5$",
        why: "Index laws apply ONLY to multiplication and division, never addition.",
      },
    ],
    quickCheck: {
      prompt: "Calculate $(4 \\times 10^5) \\times (5 \\times 10^{-2})$ in standard form.",
      options: ["$20 \\times 10^3$", "$2 \\times 10^4$", "$2 \\times 10^3$", "$0.9 \\times 10^3$"],
      correctIndex: 1,
      explanation:
        "$(4 \\times 5) \\times 10^{5+(-2)} = 20 \\times 10^3 = 2 \\times 10^4$.",
    },
    secondCheck: {
      prompt: "Write $0.00072$ in standard form.",
      options: ["$7.2 \\times 10^{-3}$", "$7.2 \\times 10^{-4}$", "$72 \\times 10^{-5}$", "$7.2 \\times 10^{4}$"],
      correctIndex: 1,
      explanation:
        "Moving the decimal 4 places right to sit after $7$ gives $7.2 \\times 10^{-4}$.",
    },
    examTip:
      "When adjusting $20 \\times 10^3 \\to 2 \\times 10^4$, front gets 10× smaller so exponent gets +1 larger to balance!",
  },
  "ict-ch4-networks": {
    studyListRef: "Subject 4 · ICT 0417 · Item 1 (Theory Ch. 4.2) · pp. 87–98",
    readingMinutes: 5,
    subTopics: [
      "4.2 Network issues and communication (pp. 87–98)",
      "Router vs Switch vs Hub vs Bridge",
      "Authentication, passwords, biometrics & encryption",
      "Video / audio / web conferencing pros & cons",
    ],
    intuition:
      "A switch acts like a sharp local courier reading MAC addresses inside one building's LAN; a router acts like an international customs gate checking IP addresses between separate networks.",
    keyTerms: [
      { term: "Switch", definition: "Learns MAC addresses and sends data frames ONLY to the intended LAN port." },
      { term: "Router", definition: "Connects LAN to WAN/Internet and routes packets using IP addresses." },
      { term: "Encryption", definition: "Scrambles data with a key so intercepted packets cannot be read." },
      { term: "Two-factor auth", definition: "Proving identity with two independent factors (e.g. password + OTP)." },
    ],
    doVsDont: [
      {
        dont: "Say hubs and switches work identically",
        doInstead: "Hub broadcasts to ALL ports (collisions, insecure); Switch sends solely to destination MAC",
        why: "Switch vs Hub is a recurring 3–4 mark comparison.",
      },
      {
        dont: "Write 'passwords prevent hackers from reading intercepted data'",
        doInstead: "Authentication blocks unauthorized access; ENCRYPTION protects intercepted data",
        why: "Access control vs data scrambling are marked distinctly.",
      },
    ],
    quickCheck: {
      prompt: "Which device connects a school LAN to the Internet by inspecting IP addresses inside data packets?",
      options: ["Hub", "NIC", "Router", "Switch"],
      correctIndex: 2,
      explanation:
        "Routers examine destination IP addresses to route packets between networks.",
    },
    secondCheck: {
      prompt: "Why does replacing a network hub with a switch improve both security and speed?",
      options: [
        "Switches encrypt every hard drive automatically",
        "Switches learn MAC addresses and forward packets only to the target device, reducing collisions",
        "Switches provide wireless Wi-Fi signals without antennas",
        "Hubs cannot connect Ethernet cables",
      ],
      correctIndex: 1,
      explanation:
        "Sending packets strictly to the target MAC port cuts wasted traffic, packet collisions, and eavesdropping risk.",
    },
    examTip:
      "On conferencing evaluation questions, always weigh zero travel cost/time against time-zone friction & poor internet drop-outs.",
  },
  "ict-ch5-micro": {
    studyListRef: "Subject 4 · ICT 0417 · Item 2 (Theory Ch. 5.1) · pp. 99–109",
    readingMinutes: 5,
    subTopics: [
      "5.1 Microprocessor-controlled devices (pp. 99–109)",
      "Sensors → ADC → Microprocessor → Actuator loop",
      "Lifestyle, leisure & home-security impacts",
      "Social & health drawbacks (sedentary lifestyle, deskilling)",
    ],
    intuition:
      "Everyday smart appliances contain embedded microprocessors executing an invisible loop: read sensor → compare against stored threshold → trigger motor/heater actuator.",
    keyTerms: [
      { term: "Microprocessor", definition: "Embedded chip running control instructions inside smart household devices." },
      { term: "Sensor + ADC", definition: "Measures physical values (temp/moisture) and converts analogue to digital." },
      { term: "Actuator", definition: "Output mechanism (motor, relay, valve) carrying out physical actions." },
      { term: "Deskilling impact", definition: "Over-reliance on automated tech reducing human practical skills." },
    ],
    doVsDont: [
      {
        dont: "Write 'microprocessors clean clothes faster by themselves'",
        doInstead: "Sensor measures value → microprocessor compares to preset → actuator adjusts heating/motor",
        why: "Control loop questions award marks per stage of Input → Process → Output.",
      },
      {
        dont: "Mention only benefits on 6-mark Ch. 5 lifestyle questions",
        doInstead: "Balance convenience & 24/7 safety against privacy risks, unemployment/deskilling & lack of exercise",
        why: "Discuss/Evaluate questions require balanced positives AND negatives.",
      },
    ],
    quickCheck: {
      prompt: "What role does an actuator play inside a microprocessor-controlled smart oven?",
      options: [
        "Measures internal air temperature",
        "Converts physical heat into binary code",
        "Switches the heating element or cooling fan physically on/off",
        "Displays recipe suggestions online",
      ],
      correctIndex: 2,
      explanation:
        "Actuators convert digital control signals from the microprocessor into physical mechanical/electrical actions.",
    },
    secondCheck: {
      prompt: "Give one social drawback of widespread microprocessor-controlled household & leisure devices.",
      options: [
        "Electricity meters stop working",
        "More sedentary lifestyles, skill loss (deskilling), and privacy/cybersecurity risks",
        "They consume zero electrical power",
        "Human memory improves instantly",
      ],
      correctIndex: 1,
      explanation:
        "Automated home & gaming devices reduce physical activity, erode manual skills, and introduce data-privacy risks.",
    },
    examTip:
      "Always name BOTH lifestyle positives (free time, remote security) and negatives (health, privacy, reliability) on 6-markers.",
  },
  "ict-ch18-db": {
    studyListRef: "Subject 4 · ICT 0417 · Item 3 (Practical Ch. 18 Databases + Past Papers) · pp. 359–383",
    readingMinutes: 6,
    subTopics: [
      "Chapter 18 Databases (pp. 359–383 + IGCSE Past Papers)",
      "Flat-file vs relational tables (PK & FK)",
      "Exact field data types (Text, Numeric, Date, Boolean)",
      "Queries (AND / OR / wildcards *), computed fields & reports",
    ],
    intuition:
      "Relational databases eliminate messy duplicate typing by giving every row a unique Primary Key ID and linking child tables using a matching Foreign Key.",
    keyTerms: [
      { term: "Primary Key (PK)", definition: "Field that uniquely identifies every record in a table (no duplicates/nulls)." },
      { term: "Foreign Key (FK)", definition: "Field in another table matching a Primary Key to form a 1-to-Many link." },
      { term: "Boolean data type", definition: "Yes/No or True/False two-state field." },
      { term: "Calculated control/field", definition: "Dynamic report/query expression such as [Price]*1.15 or SUM([Marks])." },
    ],
    doVsDont: [
      {
        dont: "Store phone numbers like '0551234567' as Integer/Number",
        doInstead: "Store phone numbers and postcodes as Alphanumeric/Text so leading zeros remain intact",
        why: "Numeric fields strip leading zeros and waste arithmetic capacity.",
      },
      {
        dont: "Confuse AND vs OR criteria in database queries",
        doInstead: "AND requires BOTH criteria true (fewer rows); OR matches EITHER true (more rows)",
        why: "Practical Paper 2 database queries fail instantly if AND/OR is reversed.",
      },
    ],
    quickCheck: {
      prompt: "Which data type should store a Saudi mobile number like '0551234567'?",
      options: ["Integer", "Real / Decimal", "Text / Alphanumeric", "Boolean"],
      correctIndex: 2,
      explanation:
        "Phone numbers start with 0 and aren't used for arithmetic, so storing as Text preserves the leading zero.",
    },
    secondCheck: {
      prompt: "In an IGCSE Practical database report, how do you match records ending with 'Science'?",
      options: ["=Science", "LIKE '*Science'", "LIKE 'Science*'", "= '*Science*'"],
      correctIndex: 1,
      explanation:
        "Wildcard `*Science` matches any characters preceding 'Science' at the end of the text.",
    },
    examTip:
      "Always inspect CSV import headers during Practical Ch. 18 — match exact date formats (`dd/mm/yyyy`) and boolean display (`Yes/No`).",
  },
  "bus-ch4-objectives": {
    studyListRef: "Subject 8 · Business 0450 · Item 1 (Ch. 4) · p. 47–58",
    readingMinutes: 5,
    subTopics: [
      "Ch. 4 Business objectives & stakeholder objectives (p. 47–58)",
      "Survival, profit, growth, market share & social enterprise",
      "Internal vs external stakeholders",
      "Stakeholder conflict evaluation",
    ],
    intuition:
      "A startup fights to survive Year 1, an established firm pushes profit or market share, and a social enterprise balances profit with community impact — and every strategic choice pleases one stakeholder while frustrating another.",
    keyTerms: [
      { term: "Survival objective", definition: "Keeping revenues covering costs during startup launch or economic recession." },
      { term: "Market share", definition: "(Business sales ÷ total market sales) × 100%." },
      { term: "Stakeholder", definition: "Any internal or external group affected by or having an interest in a business." },
      { term: "Social enterprise", definition: "Business with social/environmental goals that reinvests profit into its mission." },
    ],
    doVsDont: [
      {
        dont: "Write generic textbook paragraphs with no company details",
        doInstead: "Name the company, its exact context/figures, and link your reason directly [App]",
        why: "Case-study papers reserve ~50% of structured marks for Application + Analysis.",
      },
      {
        dont: "Assume every stakeholder shares the exact same goal",
        doInstead: "Contrast opposing interests (e.g. dividends for shareholders vs wages for staff)",
        why: "Stakeholder conflict questions test clear identification of competing pressures.",
      },
    ],
    quickCheck: {
      prompt: "Why do shareholders and employees frequently have conflicting objectives?",
      options: [
        "Both groups want identical cost cuts",
        "Higher wages raise short-run business costs, leaving lower profit for shareholder dividends",
        "Employees automatically own all company shares",
        "Shareholders prefer zero sales revenue",
      ],
      correctIndex: 1,
      explanation:
        "Raising employee pay boosts costs unless productivity rises equally, reducing profit margins available for shareholder dividends.",
    },
    secondCheck: {
      prompt: "Which objective is typically the TOP priority for a brand-new small bakery in its first 6 months?",
      options: [
        "Global monopoly expansion",
        "Survival (covering initial startup costs and building steady cash flow)",
        "Maximising dividend payouts to foreign investors",
        "Reducing customer awareness",
      ],
      correctIndex: 1,
      explanation:
        "New startups face cash-flow vulnerability and fierce competition, making survival their primary Year-1 objective.",
    },
    examTip:
      "Use the 4-part Business answer chain: Knowledge → Case Application → Analysis ('this leads to…') → Justified Evaluation.",
  },
  "bus-ch5-hrm": {
    studyListRef: "Subject 8 · Business 0450 · Item 2 (Ch. 5 Human resource management) · p. 61–80",
    readingMinutes: 6,
    subTopics: [
      "Ch. 5 Human resource management (p. 61–80)",
      "Motivation theories: Taylor, Maslow & Herzberg",
      "Recruitment: internal vs external & training",
      "Full-time vs part-time & contract types",
    ],
    intuition:
      "Hiring is only half the equation: Taylor motivates through piece-rate cash, Maslow builds up from basic survival to self-actualisation, and Herzberg separates bare hygiene conditions from true job enrichment motivators.",
    keyTerms: [
      { term: "Taylor (Scientific)", definition: "Workers motivated purely by money — best matched to piece-rate pay." },
      { term: "Herzberg hygiene vs motivators", definition: "Base pay/conditions prevent dissatisfaction (hygiene); responsibility & recognition motivate." },
      { term: "Internal recruitment", definition: "Promoting existing staff — cheaper, faster induction, motivates team, fewer fresh ideas." },
      { term: "Off-the-job training", definition: "Specialist courses outside work — wide new skills, higher cost & lost output during class." },
    ],
    doVsDont: [
      {
        dont: "Mix up Maslow, Taylor, and Herzberg definitions",
        doInstead: "Match exact theorist mechanism (e.g. Herzberg treats pay as hygiene, growth/responsibility as motivator)",
        why: "Mixing theorist frameworks forfeits Knowledge marks immediately.",
      },
      {
        dont: "Give only pros of part-time staff without trade-offs",
        doInstead: "Balance flexible scheduling against higher recruitment/training costs & lower commitment",
        why: "Evaluation marks demand weighing both sides in context.",
      },
    ],
    quickCheck: {
      prompt: "According to Herzberg, which factor prevents dissatisfaction rather than motivating peak effort?",
      options: [
        "Promotion & meaningful responsibility",
        "Recognition for strong performance",
        "Safe working conditions & base salary (hygiene factor)",
        "Autonomous project ownership",
      ],
      correctIndex: 2,
      explanation:
        "Hygiene factors remove dissatisfaction when fair, but true motivation stems from achievement, recognition, and responsibility.",
    },
    secondCheck: {
      prompt: "What is a major advantage of INTERNAL recruitment when filling a supervisor vacancy?",
      options: [
        "Always brings brand-new competitor strategies",
        "Cheaper, faster, and boosts staff morale since employees see promotion paths",
        "Guarantees zero additional training anywhere else",
        "Eliminates the vacancy without creating another opening",
      ],
      correctIndex: 1,
      explanation:
        "Internal candidates already understand company culture and motivate peers by proving promotion is achievable.",
    },
    examTip:
      "Always link training directly to lower defect rates, faster productivity, and better retention — not vague 'workers get smarter'.",
  },
  "bus-ch6-org": {
    studyListRef: "Subject 8 · Business 0450 · Item 3 (Ch. 6 Organisation and management) · p. 81–99",
    readingMinutes: 5,
    subTopics: [
      "Ch. 6 Organisation and management (p. 81–99)",
      "Chain of command & span of control",
      "Delayering: tall vs flat hierarchies",
      "Delegation & autocratic / democratic / laissez-faire leadership",
    ],
    intuition:
      "An org chart is your business communication map: tall hierarchies stack many tiers (slow messages, tight control), while flat structures cut middle tiers so decisions speed up and delegation expands.",
    keyTerms: [
      { term: "Span of control", definition: "Number of subordinates reporting directly to one manager." },
      { term: "Chain of command", definition: "Vertical path through which authority and instructions pass top-to-bottom." },
      { term: "Delayering", definition: "Removing middle management layers to flatten hierarchy and cut costs." },
      { term: "Delegation", definition: "Giving authority to subordinates to complete tasks while retaining final responsibility." },
    ],
    doVsDont: [
      {
        dont: "Swap Span of Control and Chain of Command definitions",
        doInstead: "Span = direct reports per manager; Chain = vertical levels of authority",
        why: "Reversing these definitions drops both AO1 marks.",
      },
      {
        dont: "Claim delayering has zero risks",
        doInstead: "Weigh long-term wage savings & faster messages against redundancy costs & wider spans overloading managers",
        why: "Balanced evaluation needs both sides.",
      },
    ],
    quickCheck: {
      prompt: "What happens immediately when a business delayers by removing a middle management tier?",
      options: [
        "Chain of command lengthens and span narrows",
        "Chain of command shortens and remaining managers' span of control widens",
        "Every employee becomes a director",
        "Communication slows down",
      ],
      correctIndex: 1,
      explanation:
        "Removing a layer shortens the vertical chain of command and leaves each manager overseeing more direct reports.",
    },
    secondCheck: {
      prompt: "Which leadership style works best during an urgent factory safety emergency requiring instant obedience?",
      options: ["Laissez-faire", "Autocratic", "Fully delegated consensus", "No leadership"],
      correctIndex: 1,
      explanation:
        "Autocratic leadership delivers rapid top-down decisions without time-consuming consultation during emergencies.",
    },
    examTip:
      "Draw the causal chain in every org-chart answer: 'Shorter chain → fewer message distortions → faster response to customer demand.'",
  },
};
