import type { LessonEnhancement } from "./lesson-enhancements-sciences";

export const CORE_ENHANCEMENTS: Record<string, LessonEnhancement> = {
  "eng-reading": {
    intuition:
      "IGCSE Paper 1 treats comprehension like detective work: examiners want concise points pulled from the exact lines requested, written in your own words rather than giant copy-pasted quotes.",
    doVsDont: [
      {
        dont: "Copy full sentences straight from the passage",
        doInstead: "Paraphrase the idea cleanly in 8–12 own words",
        why: "Direct lifting triggers a mark cap on explicit & implicit meaning questions.",
      },
      {
        dont: "Write long background paragraphs in Summary Q1(f)",
        doInstead: "List 10–12 distinct bullet ideas woven smoothly in 120 words",
        why: "Paper 1 awards 1 mark per distinct content point + 5 marks for concise own-word style.",
      },
    ],
    quickCheck: {
      prompt: "In an IGCSE 0500 Summary task, what scores the highest Reading marks?",
      options: [
        "Repeating dramatic quotes from the text",
        "Adding your own personal opinion on the topic",
        "Extracting distinct relevant facts concisely in your own words without repetition",
        "Writing an introductory thesis paragraph first",
      ],
      correctIndex: 2,
      explanation:
        "Examiners mark from a strict checklist of content points; introductions and opinions waste words without earning points.",
    },
    examTip:
      "Underline key nouns/verbs in the question prompt and draw a faint bracket around the allowed paragraph lines before reading!",
  },
  "eng-vocab": {
    intuition:
      "Context clues turn unfamiliar words into solvable puzzles: check tone (positive/negative), nearby contrast words ('yet', 'however'), and word roots before committing.",
    doVsDont: [
      {
        dont: "Define a word using the same root word",
        doInstead: "Provide a clear synonym or short phrase that fits the sentence grammar",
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
    examTip:
      "Mentally plug your chosen meaning back into the sentence — if it sounds grammatical and preserves the tone, you nailed it.",
  },
  "eng-figurative": {
    intuition:
      "Naming 'metaphor' or 'simile' alone earns almost nothing on Writer's Effect — the marks live in zooming into the exact connotations and sensory image each word creates.",
    doVsDont: [
      {
        dont: "Write 'this makes the reader want to read more'",
        doInstead: "Quote the 2-word image, state literal meaning, then explain the emotional connotation",
        why: "Generic comments like 'good imagery' or 'keeps the reader hooked' get zero credit.",
      },
      {
        dont: "Pick weak filler words instead of strong verbs/adjectives",
        doInstead: "Select vivid sensory choices (e.g. 'clawed', 'velvet silence', 'shattered')",
        why: "Examiners look for specific lexical choices with layered imagery.",
      },
    ],
    quickCheck: {
      prompt: "Which sentence scores full Writer's Effect marks for 'The storm hammered the shutters'?",
      options: [
        "It uses personification to make the text interesting.",
        "The verb 'hammered' suggests violent, repeated metallic blows like a tool, conveying relentless threat.",
        "This is a metaphor showing it was raining hard outside.",
        "It helps the reader picture a storm in their head.",
      ],
      correctIndex: 1,
      explanation:
        "High-band responses isolate the specific verb ('hammered'), give its precise image (heavy tool strikes), and link to mood (relentless threat).",
    },
    examTip:
      "Aim for 3 distinct vivid word choices per paragraph using: Quote → Explicit Meaning → Associative Effect.",
  },
  "eng-grammar": {
    intuition:
      "Complex sentences and precise punctuation act like traffic lights for ideas — controlling pace, avoiding comma splices, and separating formal clarity from sloppy fragments.",
    doVsDont: [
      {
        dont: "Join two complete sentences with only a comma (comma splice)",
        doInstead: "Use a semicolon, a full stop, or comma + coordinating conjunction (FANBOYS)",
        why: "Comma splices drop your Writing Accuracy band below Level 4 immediately.",
      },
      {
        dont: "Leave sentence fragments standing alone unintentionally",
        doInstead: "Verify each main clause has a subject + finite verb",
        why: "Unintentional fragments lower SPaG accuracy scores.",
      },
    ],
    quickCheck: {
      prompt: "Which punctuation fixes the comma splice: 'The bell rang, everyone rushed outside'?",
      options: [
        "Leave it unchanged",
        "'The bell rang; everyone rushed outside.'",
        "'The bell rang, everyone, rushed outside.'",
        "'The bell rang: because everyone rushed outside.'",
      ],
      correctIndex: 1,
      explanation:
        "A semicolon cleanly links two closely related independent clauses without a coordinating conjunction.",
    },
    examTip:
      "Spend the last 4 minutes proofreading strictly for apostrophes (its vs it's), tense consistency, and comma splices.",
  },
  "eng-writing": {
    intuition:
      "Directed Writing asks you to step into a specific persona (letter, article, speech, report) and transform passage facts for a real audience — matching register is half the grade.",
    doVsDont: [
      {
        dont: "Write an essay with no greeting, sign-off, or audience awareness",
        doInstead: "Apply exact format features + open immediately with purpose & tone",
        why: "Writing marks (15 marks) reward VARP (Voice, Audience, Register, Purpose).",
      },
      {
        dont: "Invent fantasy facts unrelated to the reading passage",
        doInstead: "Cover all 3 bullet prompts using developed details rooted in the passage",
        why: "Reading marks (10 marks) come from adapting and evaluating passage ideas.",
      },
    ],
    quickCheck: {
      prompt: "What happens if you ignore the third bullet point in an IGCSE 0500 Directed Writing prompt?",
      options: [
        "Nothing, as long as your vocabulary is fancy",
        "Your Reading score is capped because coverage of all 3 bullets is mandatory",
        "Only 1 mark is deducted from spelling",
        "Examiners automatically move your marks to Writing",
      ],
      correctIndex: 1,
      explanation:
        "All three bullet points carry reading weight; skipping a bullet prevents entering top bands regardless of style.",
    },
    examTip:
      "Budget roughly 1 equal paragraph per bullet point, weaving evaluation & personal reaction to the persona's situation.",
  },
  "math-ch3-angles": {
    intuition:
      "Every polygon and parallel-line puzzle reduces to just two anchors: straight lines add to $180^\\circ$, and walking all the way around ANY polygon's outside turns $360^\\circ$ total.",
    doVsDont: [
      {
        dont: "Give numerical angle answers with no geometric reason when asked 'Give reasons'",
        doInstead: "State exact official phrasing: 'Alternate angles are equal' or 'Angles on a straight line = 180°'",
        why: "Saying 'Z-angle' instead of 'Alternate angles' earns ZERO reason marks in Cambridge 0580!",
      },
      {
        dont: "Mix up interior vs exterior angle sum formulas",
        doInstead: "Exterior sum is ALWAYS $360^\\circ$; regular exterior $= 360^\\circ / n$",
        why: "Finding exterior first ($180 - \\text{interior}$) solves regular polygon side-count in two lines.",
      },
    ],
    quickCheck: {
      prompt: "Each interior angle of a regular polygon is $150^\\circ$. How many sides does it have?",
      options: ["8", "10", "12", "15"],
      correctIndex: 2,
      explanation:
        "Exterior angle $= 180^\\circ - 150^\\circ = 30^\\circ$. Number of sides $n = 360^\\circ / 30^\\circ = 12$.",
    },
    examTip:
      "For 'find number of sides', ALWAYS convert interior → exterior ($180^\\circ - \\text{int}$) and divide $360^\\circ$ by exterior.",
  },
  "math-ch3-circles": {
    intuition:
      "A sector is simply a slice of pizza: multiply the whole circle's circumference or area by the fraction $\\theta / 360$ — and if asked for perimeter, remember the two straight crust edges ($+2r$).",
    doVsDont: [
      {
        dont: "Return arc length alone when asked for 'Perimeter of sector'",
        doInstead: "Perimeter $= \\frac{\\theta}{360} \\times 2\\pi r + 2r$",
        why: "Forgetting $+ 2r$ (the two straight radii) loses the final 2 marks on sector questions.",
      },
      {
        dont: "Round $\\pi$ prematurely in multi-step working",
        doInstead: "Keep full calculator precision until the final 3 s.f. rounding",
        why: "Early rounding causes drift outside Cambridge's answer tolerance.",
      },
    ],
    quickCheck: {
      prompt: "What is the exact arc length of a $90^\\circ$ sector with radius $8\\text{ cm}$?",
      options: ["$4\\pi\\text{ cm}$", "$16\\pi\\text{ cm}$", "$8\\pi\\text{ cm}$", "$2\\pi\\text{ cm}$"],
      correctIndex: 0,
      explanation:
        "Arc $= (90/360) \\times 2\\pi(8) = \\frac{1}{4} \\times 16\\pi = 4\\pi\\text{ cm}$.",
    },
    examTip:
      "Check whether the question gives radius $r$ or diameter $d$ before plugging into $\\pi r^2$!",
  },
  "math-ch5-fractions": {
    intuition:
      "Think of percentage multipliers as a single scaling machine: $+15\\%$ means $\\times 1.15$, $-15\\%$ means $\\times 0.85$ — and to undo a sale price, divide backwards instead of adding $15\\%$ back!",
    doVsDont: [
      {
        dont: "Find $20\\%$ of the sale price and add it back for Reverse %",
        doInstead: "Divide sale price by $(1 - 0.20) = 0.80$ to recover the $100\\%$ original",
        why: "Percentages apply to the ORIGINAL $100\\%$ price, never the discounted value.",
      },
      {
        dont: "Forget to convert mixed numbers to improper fractions before multiplying/dividing",
        doInstead: "Show all intermediate fraction steps cleanly for 'Without using a calculator'",
        why: "Calculator-banned fraction questions award marks specifically for improper + common-denominator steps.",
      },
    ],
    quickCheck: {
      prompt: "A jacket costs $\$120$ after a $20\\%$ discount. What was its original price?",
      options: ["$\$144$", "$\$150$", "$\$140$", "$\$96$"],
      correctIndex: 1,
      explanation:
        "After a $20\\%$ discount, $\$120 = 80\\%$ ($0.80$). Original $= 120 / 0.80 = \$150$.",
    },
    examTip:
      "Always write '$80\\% = 120$' first on Reverse Percentage problems so you never multiply by mistake.",
  },
  "math-ch5-stdform": {
    intuition:
      "Standard form $a \\times 10^n$ puts numbers into a universal ruler where the front digit $a$ is strictly between $1$ and $10$ (never $0.something$ or $12.something$).",
    doVsDont: [
      {
        dont: "Leave an answer like $32 \\times 10^4$ or $0.4 \\times 10^{-3}$",
        doInstead: "Normalize $a$ into $1 \\le a < 10$ ($3.2 \\times 10^5$ or $4 \\times 10^{-4}$)",
        why: "Un-normalized powers lose the final accuracy [A1] mark.",
      },
      {
        dont: "Add/subtract powers of 10 without matching exponents first",
        doInstead: "Align powers of $10$ (or expand to ordinary numbers) before adding/subtracting",
        why: "Exponent addition rules apply ONLY to multiplication/division.",
      },
    ],
    quickCheck: {
      prompt: "Calculate $(4 \\times 10^5) \\times (5 \\times 10^{-2})$ in standard form.",
      options: ["$20 \\times 10^3$", "$2 \\times 10^4$", "$2 \\times 10^3$", "$0.9 \\times 10^3$"],
      correctIndex: 1,
      explanation:
        "$(4 \\times 5) \\times 10^{5+(-2)} = 20 \\times 10^3 = 2 \\times 10^4$.",
    },
    examTip:
      "Check Ex 5.10–5.14 upper & lower bounds carefully: for a value rounded to nearest unit $u$, bounds are $\\pm \\frac{1}{2}u$.",
  },
  "ict-ch4-networks": {
    intuition:
      "A router acts like a postal sorting office reading destination IP addresses across the internet, whereas a switch acts like an internal office courier sending packets directly to MAC addresses on a LAN.",
    doVsDont: [
      {
        dont: "Say 'a hub and switch do the exact same thing'",
        doInstead: "Hub broadcasts data to ALL ports (less secure, collisions); Switch inspects MAC & sends only to target device",
        why: "Switch vs Hub efficiency/security is a classic 3-mark Ch.4 question.",
      },
      {
        dont: "Confuse authentication (passwords/biometrics) with encryption",
        doInstead: "Encryption scrambles data so intercepted packets are unreadable without a key",
        why: "Authentication stops entry; encryption protects data even if intercepted.",
      },
    ],
    quickCheck: {
      prompt: "Which network device connects a school LAN to the Internet by forwarding packets using IP addresses?",
      options: ["Hub", "NIC", "Router", "Repeater"],
      correctIndex: 2,
      explanation:
        "A router reads IP addresses inside data packets and forwards them between separate networks such as a LAN and WAN.",
    },
    examTip:
      "Include 'reduces packet collisions' and 'uses MAC address table' whenever comparing a switch against a hub.",
  },
  "ict-ch5-micro": {
    intuition:
      "Smart appliances contain dedicated microprocessors running continuous sensor-compare-actuator loops silently in the background — saving energy and enforcing safety without waiting for humans.",
    doVsDont: [
      {
        dont: "Write 'microprocessors make clothes cleaner automatically'",
        doInstead: "Sensor reads value → ADC converts if needed → Microprocessor compares to preset → Actuator adjusts heating/motor",
        why: "Every Ch.5 control scenario marks the exact Input → Process → Output loop.",
      },
      {
        dont: "Ignore social impacts like deskilling and work-life blurring",
        doInstead: "Balance convenience & 24/7 availability against health/eye strain & privacy risks",
        why: "6-mark evaluation questions require balanced pros AND cons.",
      },
    ],
    quickCheck: {
      prompt: "What role does an actuator play in a smart washing machine?",
      options: [
        "Measures the water temperature",
        "Converts physical movement into digital signals",
        "Carries out physical actions like opening valves or spinning the drum",
        "Stores the user's manual settings permanently",
      ],
      correctIndex: 2,
      explanation:
        "Actuators are output mechanisms (motors, relays, valves) triggered by the microprocessor to perform physical actions.",
    },
    examTip:
      "Whenever you see 'explain how microprocessor controls X', think: Sensor → Compare with stored threshold → Actuator.",
  },
  "ict-ch18-db": {
    intuition:
      "In a relational database, Primary Keys act like unique national ID numbers for rows, while Foreign Keys copy those IDs into a second table to connect records without duplicating messy data.",
    doVsDont: [
      {
        dont: "Use a non-unique field like FirstName or City as a Primary Key",
        doInstead: "Pick a guaranteed unique identifier (StudentID, ISBN, AutoNumber)",
        why: "Two students can share a name — a Primary Key must uniquely identify every record.",
      },
      {
        dont: "Leave numeric phone numbers stored as Number/Integer",
        doInstead: "Store phone numbers & postcodes as Alphanumeric/Text so leading zeros stay intact",
        why: "Integer strips leading zero from '0501234567' — classic Paper 1 & 2 trap!",
      },
    ],
    quickCheck: {
      prompt: "Which data type should store a Saudi mobile number like '0551234567'?",
      options: ["Integer", "Real / Decimal", "Text / Alphanumeric", "Boolean"],
      correctIndex: 2,
      explanation:
        "Phone numbers start with 0 and aren't used for arithmetic, so storing as Text preserves the leading zero.",
    },
    examTip:
      "Double-check query criteria syntax: AND narrows results (fewer records), OR widens results (more records).",
  },
  "bus-ch4-objectives": {
    intuition:
      "A startup fights to survive, an established firm chases profit or market share, and a social enterprise balances profit with community impact — objectives shift as a business grows.",
    doVsDont: [
      {
        dont: "Write generic definitions with zero reference to the case study",
        doInstead: "Name the company, its product, and WHY its situation drives that objective [App]",
        why: "Paper 1 & 2 reserve half of every 4/6-mark question for Application to the case.",
      },
      {
        dont: "Assume every stakeholder wants higher profit",
        doInstead: "Contrast stakeholders (owners want dividends; workers want wages/job security; locals want low pollution)",
        why: "Stakeholder conflict questions reward naming exact opposing interests.",
      },
    ],
    quickCheck: {
      prompt: "Why do shareholders and employees frequently have conflicting objectives?",
      options: [
        "Both groups want higher wages",
        "Higher wages increase business costs, potentially reducing profit available for shareholder dividends",
        "Employees own all company shares automatically",
        "Shareholders prefer zero revenue",
      ],
      correctIndex: 1,
      explanation:
        "Raising employee pay raises costs in the short run, creating tension with shareholders seeking maximum dividends.",
    },
    examTip:
      "On 6-mark evaluation questions: Knowledge (1–2m) + Application (2m) + Analysis ('this leads to...') + Final Justified Decision.",
  },
  "bus-ch5-hrm": {
    intuition:
      "Hiring is only half the cost — motivating employees (through fair pay, training, and involvement) boosts output per worker and stops expensive staff turnover.",
    doVsDont: [
      {
        dont: "Confuse Taylor (piece-rate pay), Maslow (needs hierarchy), and Herzberg (hygiene vs motivators)",
        doInstead: "Match the exact theorist's mechanism: e.g., Herzberg treats base pay as hygiene, responsibility as motivator",
        why: "Examiners mark motivational theory names strictly against their true mechanism.",
      },
      {
        dont: "List only benefits of part-time workers without drawbacks",
        doInstead: "Weigh flexibility & lower wage bill against higher training/communication costs",
        why: "Evaluation demands weighing both sides in context.",
      },
    ],
    quickCheck: {
      prompt: "According to Herzberg's Two-Factor Theory, which factor prevents dissatisfaction rather than creating true motivation?",
      options: ["Promotion and responsibility", "Recognition for achievement", "Safe working conditions and base pay (hygiene factor)", "Interesting creative work"],
      correctIndex: 2,
      explanation:
        "Herzberg classifies working conditions and base pay as hygiene factors: missing them demotivates, but improving them alone doesn't sustain motivation.",
    },
    examTip:
      "Always link training benefits to lower error/waste rates AND higher worker morale, not just 'better skills'.",
  },
  "bus-ch6-org": {
    intuition:
      "An org chart is your company's decision road map: a tall chart has many layers (slow messages, tight control), while a flat chart removes middle managers so decisions move fast.",
    doVsDont: [
      {
        dont: "Confuse Span of Control with Chain of Command",
        doInstead: "Span = number of direct subordinates under 1 manager; Chain = vertical line of authority top-to-bottom",
        why: "Swapping these two terms loses both definition marks.",
      },
      {
        dont: "Say delayering saves money with zero downsides",
        doInstead: "Note redundancy costs initially and heavier workload / wider span for remaining managers",
        why: "Balanced evaluation needs the short-term risk as well as long-term wage savings.",
      },
    ],
    quickCheck: {
      prompt: "What happens immediately when a business delayers by removing a layer of middle management?",
      options: [
        "Chain of command gets longer and span narrows",
        "Chain of command shortens and remaining managers' span of control widens",
        "All workers become directors",
        "Communication slows down permanently",
      ],
      correctIndex: 1,
      explanation:
        "Removing a management tier shortens the vertical chain of command and gives each remaining manager more direct reports (wider span).",
    },
    examTip:
      "Draw the 2-sentence consequence chain whenever analyzing flat structures: 'Shorter chain → faster upward/downward communication → quicker response to customers.'",
  },
};
