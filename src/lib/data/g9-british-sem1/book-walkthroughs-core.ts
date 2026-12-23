import type { BookWalkthrough } from "./book-walkthroughs-sciences";

export const CORE_WALKTHROUGHS: Record<string, BookWalkthrough> = {
  /* ---------------- ENGLISH 0500 ---------------- */
  "eng-reading": {
    bookTitle: "Cambridge IGCSE First Language English 0500 — Coursebook & Revision Pack",
    chapterLabel: "Paper 1 Reading Comprehension (Explicit & Implicit)",
    sections: [
      {
        section: "Q1(a)–(e) Explicit Retrieval & Own-Words Paraphrase",
        summary:
          "Explicit comprehension questions ask for facts stated directly on the page inside a named paragraph range. When the command includes 'using your own words', copying the passage sentence verbatim scores zero even when the line is correct.",
        keyIdeas: [
          "Locate exact paragraph cues first (e.g. 'paragraph 3'), then underline the nouns, verbs, and reasons answering the question.",
          "Check how many details the question requests. If it asks for two reasons, choose two different causes.",
          "Paraphrase key words faithfully (e.g. 'relentless gale' $\\to$ 'continuous violent wind'; 'dwindled' $\\to$ 'gradually shrank').",
        ],
        miniExample: {
          question:
            "Text: 'The expedition abandoned camp because rations had dwindled and fog swallowed the ridge.' Using your own words, give TWO reasons why they left.",
          solution:
            "1) Their food supplies had dropped dangerously low. 2) Thick mist completely hid the mountain path ahead.",
        },
        commonMistake:
          "Dropping long quotes when the prompt specifies 'in your own words', or repeating one reason in slightly different phrasing to fill two lines.",
      },
      {
        section: "Q2 Implicit Inference & Embedded Evidence",
        summary:
          "Implicit questions test reading between the lines for unstated feelings, motives, or writer bias. Explain your deduction and support it with a precise detail in the form requested.",
        keyIdeas: [
          "Ask: 'What attitude or fear does the character show without naming it outright?'",
          "When quotation is appropriate, integrate the relevant words into your own sentence.",
          "Explain **how** the quoted action/word reveals the unstated feeling.",
        ],
        commonMistake:
          "Inventing dramatic backstories not supported by the passage — every inference must anchor directly to textual clues.",
      },
    ],
    examinerNote:
      "Write concise direct points rather than conversational waffle ('What this quote basically shows is that...'). Save time and pack in exact mark points.",
  },

  "eng-vocab": {
    bookTitle: "Cambridge IGCSE First Language English 0500 — Coursebook & Worksheets",
    chapterLabel: "Vocabulary in Context (Meaning Substitution)",
    sections: [
      {
        section: "The Three-Sentence Context Window",
        summary:
          "Words in Paper 1 frequently take secondary, figurative, or technical meanings depending on surroundings. Checking the sentence before and after reveals tone, contrast signals, and emotional register.",
        keyIdeas: [
          "Read the sentence **before**, the **target sentence**, and the sentence **after** to catch contrast markers (`however`, `despite`, `yet`).",
          "Cover the target word and test your candidate synonym aloud in the gap: check both meaning AND natural sentence flow.",
          "Capture intensity and tone — `'furious'` means angry, whereas `'livid'` or `'incandescent'` carries extreme uncontrolled rage.",
        ],
        miniExample: {
          question:
            "Passage: 'Though the crowd expected a hesitant apology, the captain offered a **curt** dismissal before walking off.' Explain the meaning of **curt**.",
          solution:
            "Notice contrast `'Though... hesitant'`: **curt** here means **abrupt, brief, and slightly rude** (not merely 'short in length').",
        },
        commonMistake:
          "Giving a dictionary guess ignoring context (e.g. explaining 'acute' in 'acute embarrassment' as 'less than $90^{\\circ}$').",
      },
      {
        section: "Part-of-Speech & Root-Word Rules",
        summary:
          "Cambridge examiners strip marks when definitions shift grammatical word class or lazily repeat the word stem.",
        keyIdeas: [
          "Match exact word class: define an adverb (`reluctantly`) as an adverbial phrase (`unwillingly / with hesitation`), not a noun.",
          "Never reuse the target root inside your answer (`'impenetrable'` $\\to$ NOT `'unable to be penetrated'`; write `'impossible to see or break through'`).",
          "Give ONE sharp synonym or tight phrase — never scatter three guesses separated by slashes.",
        ],
        commonMistake:
          "Writing `'kind of sad or tired'` — vague hedging fails when examiners want one exact semantic equivalent.",
      },
    ],
    examinerNote:
      "Test every meaning substitution back into the original sentence mentally before moving to the next question.",
  },

  "eng-figurative": {
    bookTitle: "Cambridge IGCSE First Language English 0500 — Coursebook (Q2d Writer's Effect)",
    chapterLabel: "Figurative Language & Literary Effect (PQEE)",
    sections: [
      {
        section: "Identifying Imagery Devices Accurately",
        summary:
          "Strong Paper 1 Q2d responses go beyond spotting metaphors or similes — they pick three rich, high-impact phrases from the specified paragraph and unpack exact sensory associations.",
        keyIdeas: [
          "**Metaphor / Simile:** direct or `'like/as'` comparison transferring sensory qualities (`'the glacier clawed the valley'`).",
          "**Personification & Pathetic Fallacy:** giving human emotions/agency to objects or weather to mirror inner mood (`'a brooding, vengeful sky'`).",
          "**Hyperbole, Onomatopoeia & Sibilance:** deliberate exaggeration, sound imitation (`'crackled'`), or repeated `s/sh` whispers creating tension.",
        ],
        commonMistake:
          "Feature-spotting without meaning: writing `'The writer uses a metaphor to create imagery'` scores 1 mark at best.",
      },
      {
        section: "The PQEE Framework (Point → Quote → Explain → Effect)",
        summary:
          "To earn Band 1 marks in Writer's Effect, structure each choice tightly with literal meaning first, followed by word connotations and overall atmospheric impact.",
        keyIdeas: [
          "**P (Point):** name the tone or impression created in one crisp phrase.",
          "**Q (Quote):** embed 1–4 powerful words (`'swallowed whole'`), never full sentences.",
          "**E (Explain literal + connotations):** unpack what `'swallowed'` suggests physically (helpless engulfment, being devoured by a monster).",
          "**E (Effect on reader):** explain how that image shapes tension, sympathy, awe, or claustrophobia in THIS scene.",
        ],
        miniExample: {
          question:
            "Analyse the writer's effect in: `'Rust bled down the iron hull like an old wound.'`",
          solution:
            "**Point:** creates an impression of painful decay. **Quote:** `'bled... like an old wound'`. **Explain:** compares staining rust to blood seeping from lingering injury. **Effect:** humanises the ruined ship as neglected and fatally damaged, evoking sympathy and unease.",
        },
        commonMistake:
          "Repeating generic filler `'this makes the reader want to read on'` — always describe the SPECIFIC emotion or picture evoked.",
      },
    ],
    examinerNote:
      "In Paper 1 Q2d, always state the overall paragraph impression first, then pick 3 strong images and give literal meaning + effect for each.",
  },

  "eng-grammar": {
    bookTitle: "Al-Hussan G9 English 0500 — Grammar & Punctuation Worksheets",
    chapterLabel: "Colons, Semicolons & Dangling / Misplaced Modifiers",
    sections: [
      {
        section: "Colons (:) vs Semicolons (;)",
        summary:
          "Grade 9 British worksheets test precision boundary punctuation. Colons point forward from a complete thought to an explanation or list, while semicolons join two balanced complete sentences of equal weight.",
        keyIdeas: [
          "**Colon (`:`):** the clause BEFORE the colon MUST stand alone as a full sentence (`'She brought three tools: pliers, wire, and tape.'` — NOT `'She brought: pliers...'`).",
          "**Semicolon (`;`):** joins two closely related **independent clauses** without `'and/but'` (`'The bell rang; nobody moved.'`) — kills **comma splices** cleanly.",
          "**Test trick:** replace a semicolon mentally with a full stop; if both halves remain grammatical sentences, the semicolon is legal.",
        ],
        miniExample: {
          question:
            "Correct the punctuation error: `'The tide surged higher, we dragged the skiff inland, three essentials waited on the quay, rope, oars, and lanterns.'`",
          solution:
            "`'The tide surged higher; we dragged the skiff inland. Three essentials waited on the quay: rope, oars, and lanterns.'`",
        },
        commonMistake:
          "Putting a colon directly after a verb or preposition (`'My favourites are: physics and math'`), or joining an incomplete fragment with a semicolon.",
      },
      {
        section: "Fixing Dangling & Misplaced Modifiers",
        summary:
          "Descriptive phrases placed in the wrong spot make unintended comedy or ambiguity because readers attach every opening participle directly to the subject right after the comma.",
        keyIdeas: [
          "**Misplaced modifier:** descriptive word/phrase sits beside the wrong noun (`'She served sandwiches to guests in foil wrappers'` $\\to$ put `'in foil wrappers'` beside `'sandwiches'`).",
          "**Dangling modifier:** opening `-ing` or `-ed` phrase lacks a logical doer right after the comma (`'Sprinting across the courtyard, my backpack tore open'` implies the backpack sprinted!).",
          "**Fix formula:** either insert the logical doer right after the comma (`'Sprinting across the courtyard, **I** felt my backpack tear'`) OR convert the opener into a full time clause (`'While **I** sprinted...'`).",
        ],
        miniExample: {
          question:
            "Rewrite to remove the dangling modifier: `'Covered in chalk dust, the bell dismissed the class.'`",
          solution:
            "`'Covered in chalk dust, **the teacher** paused as the bell dismissed the class.'` (Places the actual chalk-covered subject immediately after the comma).",
        },
        commonMistake:
          "Reordering adjectives without naming the missing human subject when an introductory `-ing/-ed` phrase dangles.",
      },
    ],
    examinerNote:
      "Read dangling-modifier fixes literally word for word: ask 'Who is doing the opening verb right after the comma?'",
  },

  "eng-writing": {
    bookTitle: "Cambridge IGCSE First Language English 0500 — Directed / Functional Writing",
    chapterLabel: "Email Writing & Informal Letters",
    sections: [
      {
        section: "Register, Format & Salutation Accuracy",
        summary:
          "Both emails and informal letters require friendly, natural warmth tailored to a classmate or cousin without slipping into text-speak slang. Getting the opening framing and voice right immediately puts the examiner on side.",
        keyIdeas: [
          "**Email format:** realistic crisp `Subject:` line summarizing purpose (`Subject: Plans for next weekend's robotics trip`), casual greeting (`Hi Tariq,`), warm sign-off (`Speak soon, / Hamza`).",
          "**Informal letter voice:** genuine conversational phrasing (`contractions` like `I'm / won't` fit well, rhetorical questions, shared memories), NOT stiff business-letter jargon (`Regarding your correspondence...`).",
          "**Avoid text slang:** never use `u`, `lol`, `idk`, emojis, or unpunctuated run-ons.",
        ],
        commonMistake:
          "Writing a formal business essay under `'Dear Friend'` or overusing SMS abbreviations that sink Language accuracy marks.",
      },
      {
        section: "Developing All Three Bullet Points Evenly",
        summary:
          "Top Content marks go to scripts that weave every bullet instruction smoothly into developed narrative paragraphs with concrete sensory details.",
        keyIdeas: [
          "Dedicate **one clear body paragraph per bullet prompt** plus a brisk warm intro and wrap-up.",
          "Expand beyond bare answers by adding **why, how, and feelings** (e.g. instead of `'We ate pizza'`, describe the noisy corner café and burning hot cheese).",
          "Vary sentence openings and slip in 1–2 accurate semicolons or colons naturally.",
        ],
        miniExample: {
          question:
            "Prompt asks you to (1) explain why you missed training, (2) describe your substitute weekend activity, and (3) arrange next week's meetup.",
          solution:
            "P1 (Warm hook + Bullet 1: twisted ankle + doctor note). P2 (Bullet 2: spent Saturday scoring basketball highlights & building circuit kit). P3 (Bullet 3 + warm sign-off: Tuesday 4 pm at court B with ice packs ready).",
        },
        commonMistake:
          "Writing 180 words on Bullet 1 and squeezing Bullet 3 into a single throwaway closing sentence.",
      },
    ],
    examinerNote:
      "Reserve 3 minutes at the end solely to inspect tense shifts, comma splices, and spelling of common homophones (`their/there/they're`).",
  },

  /* ---------------- MATHEMATICS 0580 ---------------- */
  "math-ch3-angles": {
    bookTitle: "Cambridge IGCSE Mathematics Core and Extended — Karen Morrison & Nick Hamshaw",
    chapterLabel: "Ch. 3.1–3.4 Lines, angles and polygons (Ex 3.1–3.6 · p. 77–94)",
    sections: [
      {
        section: "3.1 Lines & parallel angles (Ex 3.1–3.2 · p. 77–79)",
        summary:
          "Geometric proofs on Paper 2 and Paper 4 require exact angle calculation AND precise formal names for the rule used. Two parallel lines crossed by a transversal generate three signature angle patterns.",
        keyIdeas: [
          "Basic line rules: angles on a straight line sum to $180^{\\circ}$; around a point sum to $360^{\\circ}$; vertically opposite angles are equal.",
          "**Alternate angles (Z-shape):** lie on opposite sides of the transversal between parallel lines and are **equal**.",
          "**Corresponding angles (F-shape):** occupy matching corners and are **equal**. **Co-interior / Allied angles (C/U-shape):** lie inside between parallel lines and sum to $180^{\\circ}$.",
        ],
        commonMistake:
          "Writing 'Z angles' or 'F angles' on an exam script — examiners strictly reject letter nicknames; write **alternate** or **corresponding**.",
      },
      {
        section: "3.2–3.3 Triangles & Quadrilaterals (Ex 3.3–3.4)",
        summary:
          "Combine symmetry properties of triangles and quadrilaterals with exterior-angle theorems to chase unknown angles step by step.",
        keyIdeas: [
          "Angles in a triangle $= 180^{\\circ}$; isosceles triangles have two equal sides AND two equal **base angles**.",
          "Exterior angle of a triangle equals the **sum of the two opposite interior angles**.",
          "Quadrilateral interior sum $= 360^{\\circ}$: parallelograms/rhombuses have equal opposite angles and adjacent angles summing to $180^{\\circ}$; kites have one pair of equal opposite angles and perpendicular diagonals.",
        ],
        commonMistake:
          "Assuming the marked angle at the top vertex of an isosceles triangle is one of the two equal base angles — always trace which two sides carry the equal tick marks.",
      },
      {
        section: "3.4 Polygons (Ex 3.5–3.6 · p. 90–94)",
        summary:
          "Every convex polygon obeys clean sum rules: interior angles grow linearly with side count $n$, while exterior angles ALWAYS wrap around one full $360^{\\circ}$ circle.",
        keyIdeas: [
          "Sum of interior angles of an $n$-sided polygon $= (n - 2) \\times 180^{\\circ}$.",
          "Sum of exterior angles of a convex polygon $= 360^{\\circ}$. For a **regular** $n$-gon: $\\text{each exterior} = \\frac{360^{\\circ}}{n}$ and $\\text{interior} + \\text{exterior} = 180^{\\circ}$.",
          "**Optional school practice with bisectors:** set compass $> \\frac{1}{2}$ segment for perpendicular bisector arcs from both endpoints; draw equal arcs on arms then intersecting arcs for angle bisector — NEVER erase construction arcs.",
        ],
        miniExample: {
          question:
            "Each interior angle of a regular polygon is $156^{\\circ}$. Find the number of sides $n$.",
          solution:
            "Step 1 (fast exterior method): $\\text{exterior angle} = 180^{\\circ} - 156^{\\circ} = 24^{\\circ}$. Step 2: $n = \\frac{360^{\\circ}}{24^{\\circ}} = 15\\text{ sides}$.",
        },
        commonMistake:
          "Mixing up interior and exterior angles in $n = 360/\\text{angle}$, or erasing faint pencil compass arcs after drawing the bisector.",
      },
    ],
    examinerNote:
      "Always write the angle reason next to each step when 'Give a reason for your answer' appears.",
  },

  "math-ch3-circles": {
    bookTitle: "Cambridge IGCSE Mathematics Core and Extended — Karen Morrison & Nick Hamshaw",
    chapterLabel: "Ch. 3.5–3.6 Circles and constructions (Ex 3.7–3.9 · p. 97–102)",
    sections: [
      {
        section: "3.5 Circle terminology, circumference & area (Ex 3.7)",
        pages: "p. 97",
        summary:
          "Master the formal geometry names of every line and slice across a circle before scaling circumference and area formulas by central sector angle $\\theta$.",
        keyIdeas: [
          "**Terminology:** chord (connects two points on circumference), tangent (touches once at $90^{\\circ}$ to radius), sector (pizza slice between two radii), segment (slice cut off by a chord).",
          "**Circumference:** $C = \\pi d = 2\\pi r$; **Area:** $A = \\pi r^2$.",
          "Read carefully whether the diagram labels full diameter $d$ or radius $r = d/2$.",
        ],
        commonMistake:
          "Substituting diameter $d$ into $A = \\pi r^2$ instead of halving to get $r$ first (which makes area $4\\times$ too big).",
      },
      {
        section: "3.5 Arc length, sector area & perimeter (Ex 3.8)",
        pages: "p. 98–99",
        summary:
          "A sector of central angle $\\theta$ is simply the fraction $\\frac{\\theta}{360}$ of a full circle. When asked for the **perimeter** of a sector, trace the entire boundary around the pizza slice — curved edge PLUS both straight cuts.",
        keyIdeas: [
          "**Arc length:** $l = \\frac{\\theta}{360} \\times 2\\pi r$.",
          "**Sector area:** $A = \\frac{\\theta}{360} \\times \\pi r^2$.",
          "**Sector perimeter:** $P = \\frac{\\theta}{360} \\times 2\\pi r + 2r$ (arc length plus TWO radii!).",
        ],
        miniExample: {
          question:
            "A sector has radius $9\\text{ cm}$ and angle $80^{\\circ}$. Find (a) its area and (b) its perimeter, giving answers to 3 significant figures.",
          solution:
            "(a) Area $= \\frac{80}{360} \\times \\pi \\times 9^2 = 18\\pi \\approx 56.5\\text{ cm}^2$. (b) Arc $= \\frac{80}{360} \\times 2\\pi(9) = 4\\pi \\approx 12.566\\text{ cm}$. Perimeter $= 12.566 + 9 + 9 = 30.566 \\approx 30.6\\text{ cm}$.",
        },
        commonMistake:
          "Giving the curved arc length alone as the answer when the question asks for the **perimeter** of the sector (loses the $+2r$ [M1]+[A1] marks).",
      },
      {
        section: "3.6 Construct a triangle given three sides (Ex 3.9)",
        pages: "p. 102",
        summary: "A compass marks every point a fixed distance from its centre. Two arcs locate a vertex that satisfies two distance conditions at once. This is the construction required by 0580 section 4.2.",
        keyIdeas: [
          "For AB = 7 cm, AC = 5 cm and BC = 4 cm, draw the base AB with a ruler. Set the compass opening to 5 cm and draw an arc centred at A.",
          "Set the opening to 4 cm. Draw an arc centred at B crossing the first arc. Label the intersection C, then use the ruler to draw AC and BC. Leave the arcs visible.",
          "Check the side lengths. An intersection on the opposite side of AB gives a mirror image with the same three side lengths.",
        ],
        miniExample: {
          question: "Why can a triangle with sides 7 cm, 4 cm and 2 cm never be constructed?",
          solution: "The two shorter lengths total 6 cm. Even laid end to end they cannot span the 7 cm base. The arcs do not meet. Equality would give a flat line, so the sum must be strictly greater.",
        },
      },
    ],
    examinerNote:
      "Keep full calculator accuracy ($18\\pi$ or 5+ digits) until the final line, then round to 3 significant figures unless told otherwise.",
  },

  "math-ch5-fractions": {
    bookTitle: "Cambridge IGCSE Mathematics Core and Extended — Karen Morrison & Nick Hamshaw",
    chapterLabel: "Ch. 5.1–5.3 Fractions & Percentages (Ex 5.1–5.10 · p. 152–167)",
    sections: [
      {
        section: "5.1–5.2 Operations on fractions & mixed numbers (Ex 5.1–5.5)",
        pages: "p. 152–158",
        summary:
          "Non-calculator Paper 1/2 questions test exact written fraction arithmetic. Converting mixed numbers to improper fractions at line 1 prevents carry and sign mistakes during subtraction and division.",
        keyIdeas: [
          "First convert every mixed number $a\\frac{b}{c} \\to \\frac{ac+b}{c}$ before doing $+, -, \\times,$ or $\\div$.",
          "**Add/Subtract:** find the Lowest Common Denominator (LCD), scale numerators equally, then add/subtract numerators.",
          "**Multiply/Divide:** cross-cancel common factors before multiplying top $\\times$ top and bottom $\\times$ bottom; for $\\div$, use **Keep–Change–Flip** (multiply by reciprocal).",
        ],
        miniExample: {
          question:
            "Without a calculator, evaluate $2\\frac{1}{4} \\div 1\\frac{1}{2}$, leaving your answer as a mixed number.",
          solution:
            "Improper: $\\frac{9}{4} \\div \\frac{3}{2}$. Keep-Change-Flip: $\\frac{9}{4} \\times \\frac{2}{3}$. Cross-cancel ($9 \\div 3 = 3$; $4 \\div 2 = 2$): $\\frac{3}{2} = 1\\frac{1}{2}$.",
        },
        commonMistake:
          "Subtracting whole numbers and fractions separately ($3\\frac{1}{4} - 1\\frac{3}{4} = 2\\frac{2}{4}$ wrong!), or flipping the first fraction instead of the divisor.",
      },
      {
        section: "5.3 Percentages, multipliers & reverse percentage (Ex 5.6–5.10)",
        pages: "p. 159–167",
        summary:
          "Decimal multipliers unify percentage increase, decrease, compound interest, and reverse-percentage backtracking into one clean multiplicative relationship.",
        keyIdeas: [
          "**Multipliers:** $+r\\% \\implies \\times (1 + \\frac{r}{100})$ (e.g. $+12\\% = \\times 1.12$); $-r\\% \\implies \\times (1 - \\frac{r}{100})$ (e.g. $-15\\% = \\times 0.85$).",
          "**Compound interest / depreciation:** $\\text{Final} = P \\times (\\text{multiplier})^n$ over $n$ periods.",
          "**Reverse percentage (Original value):** NEVER take $r\\%$ of the final price and add/subtract; set $\\text{Original} \\times \\text{multiplier} = \\text{New} \\implies \\text{Original} = \\text{New} \\div \\text{multiplier}$.",
        ],
        miniExample: {
          question:
            "In a $20\\%$ off sale, a jacket costs 68 riyals. Find its original price before the discount.",
          solution:
            "Multiplier for $-20\\%$ is $1 - 0.20 = 0.80$. Original price $= 68 \\div 0.80 = 85$ riyals. (Check: $85 \\times 0.80 = 68$ ✓).",
        },
        commonMistake:
          "Adding $20\\%$ of 68 riyals ($68 \\times 1.20 = 81.60$) on a reverse-percentage question — $20\\%$ was taken off the larger original price, not off 68 riyals.",
      },
    ],
    examinerNote:
      "Always write out the improper fraction conversion and reciprocal step in non-calculator questions — jumping straight to the answer gets zero method marks.",
  },

  "math-ch5-stdform": {
    bookTitle: "Cambridge IGCSE Mathematics Core and Extended — Karen Morrison & Nick Hamshaw",
    chapterLabel: "Ch. 5.4 Standard Form (Ex 5.11–5.14 · p. 169–176)",
    sections: [
      {
        section: "5.4 Writing & ordering numbers in standard form (Ex 5.11–5.12)",
        pages: "p. 169–172",
        summary:
          "Standard form packs astronomical or microscopic numbers into $A \\times 10^n$. The lead coefficient $A$ is strictly trapped between $1$ and $10$, and $n$ counts decimal shifts from that anchor.",
        keyIdeas: [
          "Strict rule: $A \\times 10^n$ where $1 \\le A < 10$ and $n$ is an integer.",
          "Large numbers ($\\ge 10$) have **positive** $n$ (e.g. $450\\,000 = 4.5 \\times 10^5$); small decimals ($0 < x < 1$) have **negative** $n$ (e.g. $0.00072 = 7.2 \\times 10^{-4}$).",
          "To compare/order standard-form numbers rapidly, rank powers of $10$ first ($10^{-3} > 10^{-4}$!), then compare $A$ only on ties.",
        ],
        commonMistake:
          "Thinking $6.1 \\times 10^{-4}$ is smaller than $8.9 \\times 10^{-5}$ because $6.1 < 8.9$ ($-4 > -5$, so $0.00061 > 0.000089$).",
      },
      {
        section: "5.4 Calculating in standard form & re-normalising (Ex 5.13–5.14)",
        pages: "p. 173–176",
        summary:
          "Multiplying and dividing standard-form numbers combines index laws with ordinary arithmetic, whereas addition and subtraction require aligning both numbers to the same power of ten first.",
        keyIdeas: [
          "**Multiply / Divide:** $(A \\times 10^m) \\times (B \\times 10^n) = (A \\times B) \\times 10^{m+n}$; divide $A/B$ and subtract exponents $m - n$.",
          "**Re-normalise:** if $A \\ge 10$ (e.g. $32 \\times 10^4$), shift left once and **add 1** to exponent ($3.2 \\times 10^5$); if $A < 1$ (e.g. $0.4 \\times 10^6$), shift right once and **subtract 1** ($4 \\times 10^5$).",
          "**Add / Subtract:** NEVER add exponents; convert both numbers to ordinary decimals OR raise the smaller power to match the larger power first.",
        ],
        miniExample: {
          question:
            "Without a calculator, evaluate $(8 \\times 10^5) \\times (4 \\times 10^{-2})$ and $3.4 \\times 10^5 + 7 \\times 10^4$ in standard form.",
          solution:
            "Multiply: $(8 \\times 4) \\times 10^{5 + (-2)} = 32 \\times 10^3 = 3.2 \\times 10^4$. Add (rewrite $7 \\times 10^4 = 0.7 \\times 10^5$): $(3.4 + 0.7) \\times 10^5 = 4.1 \\times 10^5$.",
        },
        commonMistake:
          "Shifting the power the wrong way during re-normalisation (`$0.5 \\times 10^{-3} \\to 5 \\times 10^{-2}$` wrong; making $0.5$ ten times larger to $5$ demands making $10^{-3}$ ten times smaller to $10^{-4}$!).",
      },
    ],
    examinerNote:
      "Check EVERY final standard-form answer against $1 \\le A < 10$ before stopping.",
  },

  /* ---------------- ICT 0417 ---------------- */
  "ict-ch4-networks": {
    bookTitle: "Cambridge IGCSE ICT (3rd Ed) — Graham Brown & David Watson",
    chapterLabel: "Ch. 4.2 Network issues and communication (p. 87–98)",
    sections: [
      {
        section: "Network Security Threats, Firewalls, Encryption & Backups",
        pages: "p. 87–90",
        summary:
          "Connecting computers onto LANs and the internet exposes sensitive files to unauthorised access, credential theft, and malware. Schools and companies layer software filters, cryptography, and off-site copies to contain damage.",
        keyIdeas: [
          "**Hacking vs Malware:** hacking is unauthorised access to steal/alter/delete data; viruses, worms, trojans, and ransomware replicate or lock files.",
          "**Firewall (hardware or software):** sits between an internal network and the internet, filtering incoming/outgoing data packets against port/IP rules to block suspicious traffic.",
          "**Encryption & Backups:** encryption scrambles data using a key so intercepted packets are unreadable without the decryption key; regular **off-site / cloud backups** recover data after hardware failure or ransomware (encryption protects **confidentiality**, backups protect **availability**).",
        ],
        commonMistake:
          "Claiming encryption 'prevents hackers from intercepting or deleting data' — hackers can still intercept encrypted data; encryption simply prevents them from **understanding** it without the key.",
      },
      {
        section: "Authentication Methods (Passwords, Biometrics, 2FA)",
        pages: "p. 90–93",
        summary:
          "Before granting network access, systems verify identity using something you know, something you have, or something you uniquely are.",
        keyIdeas: [
          "**Passwords / PINs + User IDs:** cheap to deploy, weak if reused/short/phished; strengthen via upper/lower/digits/symbols and periodic changes.",
          "**Magnetic/Smart cards & Zero-login:** convenient physical access; cards can be lost or cloned unless paired with a PIN.",
          "**Biometrics (fingerprint, iris, retina, facial, voice):** practically impossible to forget or lend, unique to person, though sensors cost more and false-rejections happen when wet/injured.",
          "**Two-Factor / Multi-Factor Authentication (2FA/MFA):** combines two different categories (e.g. password + SMS/authenticator one-time code or biometric) so a stolen password alone fails.",
        ],
        miniExample: {
          question:
            "A school network upgrades from password-only login to password + fingerprint 2FA. Explain why security improves despite higher setup cost.",
          solution:
            "Even if an attacker guesses or steals a student's password via phishing, they cannot log in without the student's live physical fingerprint (biometric factor).",
        },
        commonMistake:
          "Writing 'a password plus a secret PIN question is 2FA' — both are 'something you know', so that is still single-factor knowledge authentication.",
      },
      {
        section: "Intranet vs Internet, Cloud Storage & Conferencing",
        pages: "p. 93–98",
        summary:
          "Organisations choose between private internal intranets and public internet/cloud infrastructure based on control, accessibility, and collaboration needs.",
        keyIdeas: [
          "**Intranet vs Internet:** an intranet is a **private internal network** accessible only to authorised staff/students (policed content, tighter firewall); the internet is the global public network of networks.",
          "**Cloud computing/storage:** pros = access from any device anywhere, automatic backup/scaling, easy file sharing; cons = requires fast reliable internet, recurring fees, less direct control over data sovereignty/privacy.",
          "**Audio, Video & Web Conferencing:** requires webcam, microphone, speakers, high-bandwidth connection, and conferencing software; saves travel cost/time while watching for time-zone gaps, lag, and hardware faults.",
        ],
        commonMistake:
          "Saying 'an intranet does not use web browsers or TCP/IP' — intranets run on the same web protocols, simply gated privately behind logins/firewalls.",
      },
    ],
    examinerNote:
      "Distinguish clearly between **authentication** (proving who you are) and **encryption** (scrambling data in transit/storage).",
  },

  "ict-ch5-micro": {
    bookTitle: "Cambridge IGCSE ICT (3rd Ed) — Graham Brown & David Watson",
    chapterLabel: "Ch. 5.1 Microprocessor-controlled devices in the home (p. 99–109)",
    sections: [
      {
        section: "Labour-Saving Appliances & Smart Home Controls",
        pages: "p. 99–104",
        summary:
          "Embedded microprocessors inside everyday appliances and smart-home networks read temperature, water-level, and motion sensors to run cycles automatically without constant human supervision.",
        keyIdeas: [
          "**Labour-saving white goods:** washing machines, dishwashers, automatic cookers, microwave ovens, robotic vacuums follow timed/sensor-driven programs (e.g. shutting off heat when food/water reaches target).",
          "**Smart home systems:** microprocessor-controlled heating (smart thermostats), lighting, curtains, and burglar alarms connect via Wi-Fi so owners control or schedule them remotely by smartphone.",
          "**Feedback control loop:** sensors measure physical input continuously $\\to$ microprocessor compares against preset user limits $\\to$ switches actuators (heaters/valves/motors) automatically.",
        ],
        commonMistake:
          "Confusing a general-purpose desktop PC with an embedded **microprocessor** built specifically inside a washing machine or thermostat.",
      },
      {
        section: "Effects on Lifestyle: Positive vs Negative Evaluation",
        pages: "p. 105–109",
        summary:
          "Paper 1 6-mark ICT questions ask you to evaluate how home automation affects daily human life — examiners award full marks only when both sides are concrete and non-repetitive.",
        keyIdeas: [
          "**Advantages:** frees up leisure/study time (no manual washing), lets appliances run overnight on cheaper off-peak tariffs, saves energy/heating bills (thermostats switch off in empty rooms), improves home security & supports elderly/disabled living.",
          "**Disadvantages:** encourages **sedentary lifestyle** (less physical housework), causes **loss of traditional skills** (cooking/budgeting reliance), creates **privacy/hacking risks** on Wi-Fi devices, incurs **high purchase/repair costs** (whole PCB replaced if chip fails), and adds **e-waste**.",
          "**Exam structure rule:** state separate physical, financial, and security impacts — never pad one idea twice.",
        ],
        miniExample: {
          question:
            "Evaluate the effects on a family of replacing standard home appliances with internet-connected microprocessor appliances (4 marks).",
          solution:
            "**Positives:** (1) Automatic scheduling saves daily chore time and lets them turn heating on before arriving home; (2) Sensor shutoff reduces wasted electricity and water. **Negatives:** (1) Over-reliance lowers physical activity and practical skills; (2) Smart-home hubs carry hacking/privacy risks and expensive circuit-board repairs.",
        },
        commonMistake:
          "Writing vague bullets like 'it makes life easier and faster' four different ways — state distinct impacts (time, energy, health, security, skill loss, repair cost).",
      },
    ],
    examinerNote:
      "Always pair any 'makes life easier' point with the concrete mechanism ('frees time for work/study' or 'schedules off-peak energy savings').",
  },

  "ict-ch18-db": {
    bookTitle: "Cambridge IGCSE ICT (3rd Ed) — Graham Brown & David Watson",
    chapterLabel: "Ch. 18 Databases (p. 359–383)",
    sections: [
      {
        section: "Tables, Records, Fields & Exact Data Types",
        pages: "p. 359–365",
        summary:
          "Databases organise structured information cleanly into tables made of rows and columns. Choosing the right field data type dictates how sorting, validation, leading zeros, and calculations behave.",
        keyIdeas: [
          "**Hierarchy:** **File / Database** contains **Tables**, each made of horizontal **Records** (one entity, e.g. one student) divided into vertical **Fields** (attributes like Name, DOB, FeePaid).",
          "**Data types:** **Alphanumeric / Text** (names, StudentIDs, **phone numbers with leading zero `05...`**), **Numeric** (Integer for counts; Decimal for heights/weights), **Currency** (money with 2 d.p.), **Date/Time**, and **Boolean / Logical** (Yes/No, True/False).",
          "**Field validation:** apply range checks, format masks (`DD/MM/YYYY`), presence checks, and length checks at field design time.",
        ],
        commonMistake:
          "Setting telephone numbers or ID codes starting with `0` to **Numeric** — Numeric strips the leading zero (`0501234` becomes `501234`).",
      },
      {
        section: "Primary Keys, Foreign Keys & Flat-File vs Relational",
        pages: "p. 366–371",
        summary:
          "Single flat-file tables repeat the same supplier or teacher address hundreds of times. Splitting entities into linked tables joined by keys removes duplication and update anomalies.",
        keyIdeas: [
          "**Primary Key (PK):** field (e.g. `Student_ID`) containing a **unique** value for every record — never repeated or left blank.",
          "**Foreign Key (FK):** a Primary Key from the 'one' side table placed inside the 'many' side table to create a **one-to-many relationship**.",
          "**Relational advantages:** stops **data redundancy** (no re-typing teacher phone numbers), maintains **referential integrity**, and saves storage.",
        ],
        commonMistake:
          "Picking `Last_Name` or `Grade` as a Primary Key — two students can share the same surname or grade.",
      },
      {
        section: "Forms, Search Queries & Calculated Reports",
        pages: "p. 372–383",
        summary:
          "Paper 2 practical and Paper 1 theory both test filtering records with Boolean operators and summarising grouped output into clean printable reports.",
        keyIdeas: [
          "**Forms:** user-friendly one-record-at-a-time screen with validation rules, drop-downs, and readable labels to cut input errors.",
          "**Queries:** filter rows using operators (`=`, `>`, `<`, `>=`, `<=`, `<>`), Boolean logic (`AND` narrows both true; `OR` matches either; `NOT` excludes), and wildcards (`*` / `?`, e.g. `Al*` starts with Al).",
          "**Reports:** present query output grouped/sorted nicely with header/footer **calculated fields** (`=SUM([Fee])`, `=AVG([Mark])`, `=COUNT([ID])`).",
        ],
        miniExample: {
          question:
            "Write query criteria to find all Grade 9 students scoring at least 80 in Physics OR Chemistry.",
          solution:
            "In Subject field: `\"Physics\" OR \"Chemistry\"` AND in Score field: `>= 80` (with `Grade = 9`).",
        },
        commonMistake:
          "Writing `Physics AND Chemistry` in a single Subject column — one exam entry row cannot be both Physics and Chemistry simultaneously, so `AND` returns 0 rows.",
      },
    ],
    examinerNote:
      "Always name the exact Primary Key + Foreign Key fields when answering 'How are these two tables linked?'.",
  },

  /* ---------------- BUSINESS STUDIES ---------------- */
  "bus-ch4-objectives": {
    bookTitle: "Cambridge International AS and A Level Business — Peter Stimpson & Alastair Farquharson",
    chapterLabel: "Ch. 4 Business objectives (p. 47–58)",
    sections: [
      {
        section: "4.1–4.2 Why set objectives & SMART criteria",
        pages: "p. 47–51",
        summary:
          "Without clear measurable targets, departments pull in conflicting directions and managers have no yardstick to evaluate success. Textbook Ch. 4 demands turning vague wishes into strict SMART targets.",
        keyIdeas: [
          "Objectives provide **direction**, **motivate** staff when linked to rewards, and give an objective **benchmark** to monitor performance.",
          "**SMART framework:** **S**pecific (exact metric), **M**easurable (numeric figure or %), **A**chievable (within resources), **R**ealistic / Relevant (aligned to market reality), **T**ime-bound (exact deadline).",
          "**Review cycle:** regularly audit actual figures against SMART milestones to trigger corrective action early.",
        ],
        miniExample: {
          question:
            "Rewrite the vague aim 'We want better café sales' into a valid SMART objective.",
          solution:
            "'Increase monthly coffee sales revenue at our Jubail branch by $12\\%$ within the **next 6 months** by launching a morning commuter bundle.' (Specific metric, Measurable $+12\\%$, Achievable/Realistic via bundle, Time-bound 6 months).",
        },
        commonMistake:
          "Leaving out the **deadline** or **percentage/number** — `'increase profit soon'` is neither Measurable nor Time-bound.",
      },
      {
        section: "4.3 Hierarchy of objectives",
        pages: "p. 51–53",
        summary:
          "Strategy cascades from long-term philosophical purpose at board level down to weekly departmental quotas, ensuring every employee's daily target feeds corporate survival and growth.",
        keyIdeas: [
          "**Hierarchy top-to-bottom:** Corporate **Aims** (broad long-term ideals) $\\to$ **Mission Statement** (concise motivating purpose for stakeholders) $\\to$ **Corporate / Strategic Objectives** (whole-firm 3–5 yr targets) $\\to$ **Divisional / Departmental (Tactical) Objectives** $\\to$ **Individual employee targets**.",
          "Mission statements work best when concise and authentic rather than empty PR clichés.",
          "Every lower tier must stay consistent with higher corporate objectives so Marketing, Operations, Finance, and HR work toward one goal.",
        ],
        commonMistake:
          "Confusing a **Mission Statement** (qualitative statement of purpose) with a **Corporate Objective** (quantified SMART target).",
      },
      {
        section: "4.4–4.6 Factors, Stakeholder Conflicts & CSR / Triple Bottom Line",
        pages: "p. 54–58",
        summary:
          "Objectives evolve as firms grow or hit recessions, and satisfying shareholders often clashes directly with worker pay, customer prices, or local environmental health.",
        keyIdeas: [
          "**Internal/External shifts:** new startups prioritise **survival**; mature public plcs pursue profit maximisation or market-share growth; recessions force cost-cutting survival.",
          "**Stakeholder conflicts:** raising wages motivates workers (raises costs $\\to$ lowers short-term shareholder dividends); cheaper plastics boost profit (harms community environment).",
          "**CSR & Triple Bottom Line:** firms measure success across **Profit** (economic), **People** (social/worker ethics), and **Planet** (environmental sustainability) — building long-term brand loyalty despite higher short-term ethics cost.",
        ],
        commonMistake:
          "Treating 'maximising profit' as the ONLY objective every business holds regardless of size, public-sector ownership, or recession.",
      },
    ],
    examinerNote:
      "In every Business case question, anchor your SMART or stakeholder evaluation to facts named in that specific business scenario.",
  },

  "bus-ch5-hrm": {
    bookTitle: "Cambridge International AS and A Level Business — Peter Stimpson & Alastair Farquharson",
    chapterLabel: "Ch. 5 Human Resource Management (p. 61–80)",
    sections: [
      {
        section: "5.1 Purpose of HRM & Workforce Planning",
        pages: "p. 61–64",
        summary:
          "Human Resource Management recruits, develops, motivates, and retains the right people to execute business strategy. Workforce planning audits current skills against future expansion or automation needs.",
        keyIdeas: [
          "**Workforce planning:** forecasting the **number** of workers AND exact **skills/qualifications** needed across future months/years.",
          "**Key HR metrics:** high **labour turnover** signals poor morale/pay (raising recruitment costs), while **labour productivity** ($\\text{output} / \\text{number of workers}$) drives unit cost down.",
          "**Supply vs demand factors:** retirements, new technology/automation, competitor poaching, and seasonal output swings all shift HR demand.",
        ],
        commonMistake:
          "Assuming hiring more staff always boosts productivity — if output rises slower than headcount, labour productivity per worker actually falls.",
      },
      {
        section: "5.2 Recruitment & Selection Documents",
        pages: "p. 65–72",
        summary:
          "Effective hiring begins by analysing what the vacant role demands before choosing whether to promote internally or advertise externally and screen applicants.",
        keyIdeas: [
          "**Job Analysis** splits into two distinct documents: **Job Description** (about the **JOB**: title, duties, working hours, reporting line, salary band) vs **Person Specification** (about the **APPLICANT**: required qualifications, experience, skills, personal traits).",
          "**Internal vs External:** internal saves advertising cost, lifts morale, and knows company culture (but brings no fresh ideas and leaves a new vacancy); external brings fresh skills/innovation (higher cost and longer induction).",
          "**Selection methods:** application forms/CVs, shortlisting, structured interviews, psychometric/aptitude tests, and assessment centres.",
        ],
        miniExample: {
          question:
            "Classify: (a) 'Responsible for auditing quarterly stock sheets' and (b) 'Must hold CPA certificate and 3 years retail experience'.",
          solution:
            "(a) describes the role's duties $\\to$ **Job Description**. (b) describes candidate qualifications $\\to$ **Person Specification**.",
        },
        commonMistake:
          "Swapping Job Description and Person Specification — always ask 'Is this describing the desk/task OR the human applying?'.",
      },
      {
        section: "5.3 Training, Contracts, Dismissal & Redundancy",
        pages: "p. 73–80",
        summary:
          "Training investments, contract flexibility, and fair termination policies shape both employee morale and the firm's fixed wage burden.",
        keyIdeas: [
          "**Three Training types:** **Induction** (Day-1 tour, safety, team intro), **On-the-job** (shadowing at workstation — cheap, tailored, may spread bad habits/cut output), **Off-the-job** (college/specialist — broad new expertise, expensive and loses work hours).",
          "**Employment contracts:** full-time permanent, part-time, temporary/fixed-term, and **zero-hours** (maximum firm flexibility for seasonal peaks, lower worker income security).",
          "**Dismissal vs Redundancy:** **Dismissal** happens due to employee fault (gross misconduct or repeated capability failure after warnings); **Redundancy** happens when the **job role itself disappears** due to falling demand or automation — NOT the employee's fault (triggers severance pay).",
        ],
        commonMistake:
          "Saying 'dismissal is when a factory closes down' — closing a plant eliminates jobs, making workers **redundant**, not dismissed.",
      },
    ],
    examinerNote:
      "When weighing On-the-job vs Off-the-job training, link cost vs skill complexity directly to the job role in the case study.",
  },

  "bus-ch6-org": {
    bookTitle: "Cambridge International AS and A Level Business — Peter Stimpson & Alastair Farquharson",
    chapterLabel: "Ch. 6 Organisation and Management (p. 81–99)",
    sections: [
      {
        section: "6.1 Organisation Structures, Span & Chain of Command",
        pages: "p. 81–88",
        summary:
          "Org charts map authority downward and accountability upward. Reshaping layers (delayering) changes manager workload, communication speed, and delegation.",
        keyIdeas: [
          "**Chain of Command:** vertical line along which orders pass down; **Span of Control:** number of subordinates reporting directly to one manager.",
          "**Tall vs Flat:** tall hierarchies have many layers, narrow spans (tight supervision, slow communication); flat structures have few layers, wide spans (fast messages, lower manager salary bill, empowers staff).",
          "**Delayering & Delegation:** removing a middle tier saves costs and speeds decisions, requiring managers to **delegate** tasks safely while **retaining ultimate accountability**.",
        ],
        commonMistake:
          "Believing a manager who delegates a task avoids responsibility if things go wrong — authority transfers, **accountability remains with the manager**.",
      },
      {
        section: "6.2 Centralisation vs Decentralisation",
        pages: "p. 89–91",
        summary:
          "Multi-branch businesses decide whether head office retains major spending and policy authority or pushes decisions out to regional managers.",
        keyIdeas: [
          "**Centralisation:** head office sets prices, menus, and hiring rules — guarantees uniform brand image, bulk-buying economies of scale, and decisive crisis action.",
          "**Decentralisation:** local branch managers adjust stock and hours for local culture — faster market response, motivates junior managers, prepares future senior leaders.",
          "**Hybrid practice:** firms often keep Finance/Legal centralised while decentralising local marketing and day-to-day branch staffing.",
        ],
        commonMistake:
          "Claiming decentralisation always lowers costs — duplicating HR/IT functions across regional branches can actually raise overheads.",
      },
      {
        section: "6.3 Fayol's Management Functions & Leadership Styles",
        pages: "p. 92–99",
        summary:
          "Henri Fayol defined five universal manager duties, while effective leaders shift between directing, consulting, caring, or stepping back depending on crisis urgency and workforce skill.",
        keyIdeas: [
          "**Henri Fayol's 5 Management Functions:** **Planning** (setting targets/resources), **Organising** (allocating tasks/staff), **Commanding** (guiding/motivating), **Coordinating** (aligning departments), **Controlling** (measuring variance vs targets).",
          "**Autocratic:** leader decides alone, one-way orders — suits emergencies, military/safety crises, or unskilled temporary staff.",
          "**Democratic:** consults team before deciding — lifts motivation and idea quality among skilled professionals, slower in emergencies.",
          "**Paternalistic vs Laissez-faire:** Paternalistic acts like a protective parent consulting for welfare; Laissez-faire hands full freedom to elite R&D/creative specialists (risks drift without clear milestones).",
        ],
        miniExample: {
          question:
            "A software studio of senior AI engineers faces a sudden factory-server outage tonight, while normally designing open-ended tools. Which two styles apply?",
          solution:
            "For day-to-day tool design, **Democratic** or **Laissez-faire** suits skilled engineers; during the midnight server emergency, temporary **Autocratic** command restores systems fast without debate.",
        },
        commonMistake:
          "Declaring 'Democratic leadership is always the best style' — top evaluation marks come from matching style to **context** (urgency + staff skill).",
      },
    ],
    examinerNote:
      "Always pair wide vs narrow span of control with the manager's trust/delegation capacity and staff experience level.",
  },
};
