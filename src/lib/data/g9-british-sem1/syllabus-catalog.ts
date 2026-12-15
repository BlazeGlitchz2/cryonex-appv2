import type { SubjectCode } from "@/lib/types/cryonex";

// Exam-year documents are references, not proof of a pupil’s entry or school paper.
const CAMBRIDGE = "https://www.cambridgeinternational.org/programmes-and-qualifications/";

export interface SyllabakPaper {
  /** Paper number as printed on the front cover, e.g. "Paper 1". */
  paper: string;
  title: string;
  durationMin: number | string;
  marks: number;
  weighting: string;
  notes: string;
}

export interface SyllabusEntry {
  subjectCode: SubjectCode;
  syllabusCode: string;
  title: string;
  /** A local mirror or direct official PDF. No PDF for school-only courses. */
  localPath: string | null;
  /** Canonical Cambridge programme page. */
  officialUrl: string;
  /** Which exam series this version of the syllabus governs. */
  governs: string;
  papers: SyllabakPaper[];
  /** Assessment objectives, abbreviated from the syllabus. */
  assessmentObjectives: { code: string; statement: string }[];
  /** Topics that the study list names, mapped to syllabus sections. */
  studyListTopics: string[];
  routeGuide: string;
}

const SCIENCE_PAPERS: SyllabakPaper[] = [
  { paper: "Paper 1", title: "Core · Multiple Choice", durationMin: 45, marks: 40, weighting: "30%", notes: "Pair with Paper 3." },
  { paper: "Paper 2", title: "Extended · Multiple Choice", durationMin: 45, marks: 40, weighting: "30%", notes: "Pair with Paper 4." },
  { paper: "Paper 3", title: "Core · Theory", durationMin: 75, marks: 80, weighting: "50%", notes: "Pair with Paper 1." },
  { paper: "Paper 4", title: "Extended · Theory", durationMin: 75, marks: 80, weighting: "50%", notes: "Pair with Paper 2." },
  { paper: "Paper 5", title: "Practical Test", durationMin: 75, marks: 40, weighting: "20%", notes: "Either tier. Instead of Paper 6." },
  { paper: "Paper 6", title: "Alternative to Practical", durationMin: 60, marks: 40, weighting: "20%", notes: "Either tier. Instead of Paper 5." },
];
const SCIENCE_OBJECTIVES = [
  { code: "AO1", statement: "Explain scientific ideas and apply knowledge." },
  { code: "AO2", statement: "Interpret information and solve problems." },
  { code: "AO3", statement: "Plan, carry out and evaluate investigations." },
];
const SCIENCE_ROUTES = "Core: Papers 1 and 3. Extended: Papers 2 and 4. Both routes also take either Paper 5 or Paper 6. Your school confirms which one.";

export const G9_SYLLABUS: SyllabusEntry[] = [
  {
    subjectCode: "english_0500",
    syllabusCode: "0500",
    title: "Cambridge IGCSE First Language English",
    localPath: "https://www.cambridgeinternational.org/Images/635230-2024-2026-syllabus.pdf",
    officialUrl: `${CAMBRIDGE}cambridge-igcse-english-first-language-0500/`,
    governs: "Exams 2024–2026",
    papers: [
      { paper: "Paper 1", title: "Reading", durationMin: 120, marks: 80, weighting: "50%", notes: "Required." },
      { paper: "Paper 2", title: "Directed Writing and Composition", durationMin: 120, marks: 80, weighting: "50%", notes: "Instead of Component 3." },
      { paper: "Component 3", title: "Coursework Portfolio", durationMin: "Portfolio", marks: 80, weighting: "50%", notes: "Instead of Paper 2." },
      { paper: "Component 4", title: "Speaking and Listening", durationMin: "≈ 10–12 min", marks: 40, weighting: "Separate", notes: "Optional." },
  ],
    assessmentObjectives: [
      { code: "AO1", statement: "Read and interpret texts, including the writer’s choices." },
      { code: "AO2", statement: "Write clearly for the purpose and reader." },
      { code: "AO3", statement: "Speak and listen effectively (optional)." },
  ],
    studyListTopics: [
      "Reading comprehension (item 8)",
      "Vocabulary (item 9)",
      "Figurative language (item 10)",
      "Grammar — colons & semicolons; dangling and misplaced modifiers (item 11)",
      "Writing — email writing and informal letters (item 12)",
    ],
    routeGuide: "Take Paper 1 and either Paper 2 or coursework (Component 3). Optional speaking and listening is recorded separately.",
  },
  {
    subjectCode: "math_0580",
    syllabusCode: "0580",
    title: "Cambridge IGCSE Mathematics (Core and Extended)",
    localPath: "https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf",
    officialUrl: `${CAMBRIDGE}cambridge-igcse-mathematics-0580/`,
    governs: "Exams 2025–2027",
    papers: [
      { paper: "Paper 1", title: "Core · Non-calculator", durationMin: 90, marks: 80, weighting: "50%", notes: "Pair with Paper 3." },
      { paper: "Paper 2", title: "Extended · Non-calculator", durationMin: 120, marks: 100, weighting: "50%", notes: "Pair with Paper 4." },
      { paper: "Paper 3", title: "Core · Calculator", durationMin: 90, marks: 80, weighting: "50%", notes: "Pair with Paper 1." },
      { paper: "Paper 4", title: "Extended · Calculator", durationMin: 120, marks: 100, weighting: "50%", notes: "Pair with Paper 2." },
  ],
    assessmentObjectives: [
      { code: "AO1", statement: "Understand and apply mathematical methods." },
      { code: "AO2", statement: "Analyse, interpret and communicate mathematical reasoning." },
  ],
    studyListTopics: [
      "Chapter 3 — Lines, angles and shapes (3.1–3.6)",
      "Chapter 5 — Fractions, percentages and standard form (5.1–5.4)",
    ],
    routeGuide: "Core: Papers 1 and 3. Extended: Papers 2 and 4. Both routes have one non-calculator and one calculator paper.",
  },
  {
    subjectCode: "combined_0653",
    syllabusCode: "0653",
    title: "Cambridge IGCSE Combined Science",
    localPath: "/syllabus/combined-science-0653.pdf",
    officialUrl: `${CAMBRIDGE}cambridge-igcse-science-combined-0653/`,
    governs: "Exams 2025–2027",
    papers: SCIENCE_PAPERS,
    assessmentObjectives: SCIENCE_OBJECTIVES,
    studyListTopics: [
      "Physics P-2 — Work and power (2.1–2.5), pp. 556–580",
      "Biology B-4 — Enzymes (4.1–4.2), pp. 42–52",
      "Biology B-5 — Plant nutrition (5.1–5.3), pp. 54–72",
      "Chemistry C3 — Stoichiometry (lessons 1–3), pp. 303–320",
      "Chemistry C4 — Electrochemistry (lessons 1–2), pp. 328–338",
    ],
    routeGuide: SCIENCE_ROUTES,
  },
  {
    subjectCode: "ict_0417",
    syllabusCode: "0417",
    title: "Cambridge IGCSE Information & Communication Technology",
    localPath: "/syllabus/ict-0417.pdf",
    officialUrl: `${CAMBRIDGE}cambridge-igcse-information-and-communication-technology-0417/`,
    governs: "Exams 2026–2028",
    papers: [
      { paper: "Paper 1", title: "Theory", durationMin: 90, marks: 80, weighting: "40%", notes: "Sections 1–21." },
      { paper: "Paper 2", title: "Document Production, Databases and Presentations", durationMin: 135, marks: 70, weighting: "30%", notes: "Skills from 11–16 and 17–19." },
      { paper: "Component 3", title: "Spreadsheets and Website Authoring", durationMin: 135, marks: 70, weighting: "30%", notes: "Skills from 11–16 and 20–21." },
  ],
    assessmentObjectives: [
      { code: "AO1", statement: "Recall, select and communicate knowledge of ICT." },
      { code: "AO2", statement: "Apply skills, including practical file and document production." },
      { code: "AO3", statement: "Analyse and evaluate ICT systems and their effects." },
    ],
    studyListTopics: [
      "Chapter 4 — Networks and effects of using them (4.2), pp. 87–98",
      "Chapter 5 — Effects of using ICT (5.1), pp. 99–109",
      "Chapter 18 — Databases practical, pp. 359–383",
    ],
    routeGuide: "All three components count. Databases are in Paper 2, not Component 3.",
  },
  {
    subjectCode: "biology_0610",
    syllabusCode: "0610",
    title: "Cambridge IGCSE Biology",
    localPath: "/syllabus/biology-0610.pdf",
    officialUrl: `${CAMBRIDGE}cambridge-igcse-biology-0610/`,
    governs: "Exams 2026–2028",
    papers: SCIENCE_PAPERS,
    assessmentObjectives: SCIENCE_OBJECTIVES,
    studyListTopics: [
      "Chapter 4 — Biological molecules, pp. 68–77",
      "Chapter 5 — Enzymes, pp. 83–91",
      "Chapter 6 — Plant nutrition, pp. 98–116",
      "Chapter 7 — Human nutrition, pp. 127–142",
    ],
    routeGuide: SCIENCE_ROUTES,
  },
  {
    subjectCode: "physics_0625",
    syllabusCode: "0625",
    title: "Cambridge IGCSE Physics",
    localPath: "/syllabus/physics-0625.pdf",
    officialUrl: `${CAMBRIDGE}cambridge-igcse-physics-0625/`,
    governs: "Exams 2026–2028 · v2",
    papers: SCIENCE_PAPERS,
    assessmentObjectives: SCIENCE_OBJECTIVES,
    studyListTopics: [
      "Chapter 4 — Turning effects, pp. 68–85",
      "Chapter 5 — Forces and matter (excluding pressure), pp. 86–92",
      "Chapter 6 — Energy stores and transfers, pp. 104–124",
      "Chapter 7 — Energy resources, pp. 125–140",
      "Chapter 8 — Work and power, pp. 141–154",
    ],
    routeGuide: `${SCIENCE_ROUTES} Extended covers the Core plus Supplement. The five school chapters are only part of 0625; pressure is still in section 1.8.`,
  },
  {
    subjectCode: "chemistry_0620",
    syllabusCode: "0620",
    title: "Cambridge IGCSE Chemistry",
    localPath: "/syllabus/chemistry-0620.pdf",
    officialUrl: `${CAMBRIDGE}cambridge-igcse-chemistry-0620/`,
    governs: "Exams 2026–2028",
    papers: SCIENCE_PAPERS,
    assessmentObjectives: SCIENCE_OBJECTIVES,
    studyListTopics: [
      "Chapter 3 — Chemical bonding, pp. 49–71",
      "Chapter 4 — Chemical formulae and equations, pp. 75–97",
      "Chapter 5 — Chemical calculations, pp. 101–123",
    ],
    routeGuide: SCIENCE_ROUTES,
  },
  {
    subjectCode: "business_0450",
    syllabusCode: "0450",
    title: "Cambridge IGCSE Business Studies",
    localPath: "https://www.cambridgeinternational.org/Images/697146-2026-syllabus.pdf",
    officialUrl: `${CAMBRIDGE}cambridge-igcse-business-studies-0450/`,
    governs: "Exams 2026",
    papers: [
      { paper: "Paper 1", title: "Short Answer and Structured", durationMin: 90, marks: 80, weighting: "50%", notes: "Four compulsory questions." },
      { paper: "Paper 2", title: "Case Study and Structured", durationMin: 90, marks: 80, weighting: "50%", notes: "One insert, four questions." },
    ],
    assessmentObjectives: [
      { code: "AO1", statement: "Explain business concepts." },
      { code: "AO2", statement: "Apply them to the business in the question." },
      { code: "AO3", statement: "Analyse consequences and relationships." },
      { code: "AO4", statement: "Evaluate options and justify decisions." },
  ],
    studyListTopics: [
      "Chapter 4 — Business objectives and stakeholder objectives, pp. 47–58",
      "Chapter 5 — Human resource management, pp. 61–80",
      "Chapter 6 — Organisation and management, pp. 81–99",
    ],
    routeGuide: "Both papers count. From 2027 the qualification changes to Business 0264. Check your exam year before practising.",
  },
  {
    subjectCode: "french_0520",
    syllabusCode: "0520",
    title: "Cambridge IGCSE French as a Foreign Language",
    localPath: "/syllabus/french-0520.pdf",
    officialUrl: `${CAMBRIDGE}cambridge-igcse-french-foreign-language-0520/`,
    governs: "Exams 2028–2030",
    papers: [
      { paper: "Paper 1", title: "Listening", durationMin: "≈ 50 min", marks: 40, weighting: "25%", notes: "Recorded material." },
      { paper: "Paper 2", title: "Reading", durationMin: 60, marks: 40, weighting: "25%", notes: "Multiple choice and matching." },
      { paper: "Paper 3", title: "Speaking", durationMin: "≈ 10 min", marks: 40, weighting: "25%", notes: "Role play and two topic conversations." },
      { paper: "Paper 4", title: "Writing", durationMin: 60, marks: 40, weighting: "25%", notes: "Form, directed writing and a longer task." },
  ],
    assessmentObjectives: [
      { code: "AO1", statement: "Understand and respond to spoken French." },
      { code: "AO2", statement: "Understand and respond to written French." },
      { code: "AO3", statement: "Communicate in speech for a purpose." },
      { code: "AO4", statement: "Communicate in writing for a purpose." },
    ],
    studyListTopics: [
      "Les verbes au présent et l'infinitif (item 1)",
      "Les articles partitifs (item 2)",
      "Les aliments (item 3)",
      "Les parties du corps (item 4)",
      "Avoir mal à (item 5)",
      "Les adjectifs démonstratifs (item 6)",
      "Writing — Parlez de ce que vous mangez (item 7)",
    ],
    routeGuide: "All four language skills count equally.",
  },
  {
    subjectCode: "urdu_0539",
    syllabusCode: "0539",
    title: "Cambridge IGCSE Urdu as a Second Language",
    localPath: "/syllabus/urdu-0539.pdf",
    officialUrl: `${CAMBRIDGE}cambridge-igcse-urdu-as-a-second-language-0539/`,
    governs: "Exams 2028–2029",
    papers: [
      { paper: "Paper 1", title: "Reading and Writing", durationMin: 120, marks: 60, weighting: "67%", notes: "Six exercises." },
      { paper: "Paper 2", title: "Listening", durationMin: "≈ 35–45 min", marks: 30, weighting: "33%", notes: "Four exercises." },
      { paper: "Component 5", title: "Speaking", durationMin: "≈ 10–12 min", marks: 60, weighting: "Separate", notes: "Optional." },
  ],
    assessmentObjectives: [
      { code: "AO1", statement: "Understand written Urdu." },
      { code: "AO2", statement: "Write accurately for a purpose." },
      { code: "AO3", statement: "Understand spoken Urdu." },
      { code: "AO4", statement: "Speak effectively (optional)." },
  ],
    studyListTopics: [
      "تفہیم — comprehension of an unseen passage (item 1)",
      "مضمون نگاری — essay writing 150–200 words (item 2)",
    ],
    routeGuide: "Take Papers 1 and 2. Optional speaking is reported separately and does not change your overall grade.",
  },
  {
    subjectCode: "arabic_sa",
    syllabusCode: "School",
    title: "اللغة العربية — لغتي الجميلة (Ministry + Al-Hussan)",
    localPath: null,
    officialUrl: "https://ien.edu.sa/",
    governs: "School study list · Semester 1",
    papers: [],
    assessmentObjectives: [
      { code: "١", statement: "فهم المقروء واستخراج الأفكار والمفردات." },
      { code: "٢", statement: "تطبيق القواعد النحوية والإملائية تطبيقًا صحيحًا." },
      { code: "٣", statement: "التعبير الكتابي السليم المرتبط بالعناصر الفنية." },
    ],
    studyListTopics: [
      "القراءة والمفردات: نص خادم الحرمين الشريفين (item 1)",
      "النص الشعري: دين الكريم — حفظ الأبيات الخمسة الأولى (item 1)",
      "الوظيفة النحوية: الحال (item 2)",
      "الوظيفة النحوية: التمييز (item 3)",
      "الأسلوب اللغوي: الشرط (item 4)",
      "الأسلوب اللغوي: التفضيل (item 5)",
      "الرسم الإملائي: الألف اللينة في الأفعال غير الثلاثية (item 6)",
      "التعبير الكتابي: قصة / حوار / مقال (item 7)",
    ],
    routeGuide: "These are school topics, not an identified Cambridge exam. Check the dates, marks and format with your teacher.",
  },
  {
    subjectCode: "asl_ar",
    syllabusCode: "School",
    title: "اللغة العربية لغير الناطقين — لغة الغد 4",
    localPath: null,
    officialUrl: "https://ien.edu.sa/",
    governs: "School study list · Semester 1",
    papers: [],
    assessmentObjectives: [
      { code: "١", statement: "اكتساب مفردات الدرسين واستخدامها في جمل." },
      { code: "٢", statement: "فهم النص القصصي وتحديد الشخصيات والأحداث." },
      { code: "٣", statement: "التعبير الكتابي في فقرة مترابطة." },
    ],
    studyListTopics: [
      "الدرس 9: عادات صحية مفيدة — ص 70–77 (item 1)",
      "الدرس 10: أميرة البحار السبعة — ص 78–85 (item 2)",
    ],
    routeGuide: "These are school topics, not an identified Cambridge exam. Check the dates, marks and format with your teacher.",
  },
];

export const SYLLABUS_BY_SUBJECT: Record<string, SyllabusEntry> = Object.fromEntries(
  G9_SYLLABUS.map((entry) => [entry.subjectCode, entry]),
);

export function getSyllabus(subjectCode: string): SyllabusEntry | null {
  return SYLLABUS_BY_SUBJECT[subjectCode] ?? null;
}

/** Do not add mutually exclusive routes or optional endorsements together. */
export function syllabusWeightingSummary(entry: SyllabusEntry): string {
  if (!entry.papers.length) return "Format not confirmed";
  if (entry.syllabusCode === "0580") return "2 papers · Core 160 / Extended 200 raw marks";
  if (entry.syllabusCode === "0500") return "2 graded components · 160 raw marks";
  if (["0610", "0620", "0625", "0653"].includes(entry.syllabusCode)) return "3 papers · 160 raw marks";
  const counted = entry.papers.filter((paper) => paper.weighting !== "Separate");
  return `${counted.length} graded components · ${counted.reduce((sum, paper) => sum + paper.marks, 0)} raw marks`;
}
