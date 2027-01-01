import type { BookCatalogEntry } from "@/lib/types/cryonex";

// Al-Hussan G9 British — Semester 1 Study List (AH-AC-FM-081 REV. 01, 02 Aug 2026)
// Chapter titles and page ranges below match the issued study list form exactly.
// Textbooks themselves are not redistributed: students attach their own PDF
// in the Book Studio, and freeResources link only to official syllabus pages.

const CAMBRIDGE = "https://www.cambridgeinternational.org/programmes-and-qualifications/";

/** A student's own copy dropped at public/books/<id>.pdf is served here and auto-loaded in the reader. */
export const bookPdfPath = (bookId: string) => `/books/${bookId}.pdf`;

export const G9_BOOKS_CATALOG: BookCatalogEntry[] = [
  {
    id: "eng-0500-bundle",
    subjectCode: "english_0500",
    title: "IGCSE First Language English Worksheets & Packs",
    authorOrPublisher: "Al-Hussan / Cambridge",
    edition: "2026 Pack",
    syllabusCode: "0500",
    officialSyllabusUrl: `${CAMBRIDGE}cambridge-igcse-english-first-language-0500/`,
    freeResources: [
      {
        label: "Official syllabus & past papers (0500)",
        url: `${CAMBRIDGE}cambridge-igcse-english-first-language-0500/`,
      },
    ],
    coverBg: "#F6EFE3",
    coverAccent: "#E3D2B8",
    spineColor: "#CDB99B",
    badgeCode: "ENG 0500",
    notes: "Worksheet bundle issued with the Semester 1 study list (items 8–12).",
    chapters: [
      {
        title: "Reading Comprehension (item 8)",
        pages: "Unseen — Reading worksheet bundle",
        objectiveIds: ["eng-reading"],
      },
      {
        title: "Vocabulary (item 9)",
        pages: "Unseen — Vocabulary practice worksheets",
        objectiveIds: ["eng-vocab"],
      },
      {
        title: "Figurative Language (item 10)",
        pages: "External resources — Worksheets / literary extracts",
        objectiveIds: ["eng-figurative"],
      },
      {
        title: "Grammar — Colons & Semicolons; Dangling and Misplaced Modifiers (item 11)",
        pages: "Grammar worksheets",
        objectiveIds: ["eng-grammar"],
      },
      {
        title: "Writing — Email Writing & Informal Letters (item 12)",
        pages: "Unseen — PowerPoint presentation",
        objectiveIds: ["eng-writing"],
      },
    ],
  },
  {
    id: "math-core-extended",
    subjectCode: "math_0580",
    title: "Cambridge IGCSE Mathematics Core and Extended",
    authorOrPublisher: "Karen Morrison & Nick Hamshaw · Cambridge University Press",
    edition: "3rd Edition (2023) · Core & Extended",
    syllabusCode: "0580",
    officialSyllabusUrl: `${CAMBRIDGE}cambridge-igcse-mathematics-0580/`,
    freeResources: [
      {
        label: "Official syllabus & past papers (0580)",
        url: `${CAMBRIDGE}cambridge-igcse-mathematics-0580/`,
      },
    ],
    coverBg: "#F8EDE6",
    coverAccent: "#EACBB8",
    spineColor: "#D6B29B",
    badgeCode: "MATH 0580",
    chapters: [
      {
        title: "Chapter 3 — Lines, Angles and Shapes",
        pages: "pp. 77–102",
        exercises: [
          "Ex 3.1: p. 77–78",
          "Ex 3.2: p. 79",
          "Ex 3.3: pp. 82–83",
          "Ex 3.4: pp. 84–85",
          "Ex 3.5: pp. 90–91",
          "Ex 3.6: pp. 93–94",
          "Ex 3.7: p. 97",
          "Ex 3.8: pp. 98–99",
          "Ex 3.9: p. 102",
        ],
        objectiveIds: ["math-ch3-angles", "math-ch3-circles"],
      },
      {
        title: "Chapter 5 — Fractions, Percentages and Standard Form",
        pages: "pp. 152–176",
        exercises: [
          "Ex 5.1: p. 152",
          "Ex 5.2: p. 154",
          "Ex 5.3: p. 155",
          "Ex 5.4: p. 157",
          "Ex 5.5: p. 158",
          "Ex 5.6: p. 159",
          "Ex 5.7: p. 162",
          "Ex 5.8: pp. 163–164",
          "Ex 5.9: p. 164",
          "Ex 5.10: pp. 166–167",
          "Ex 5.11: pp. 169–170",
          "Ex 5.12: p. 172",
          "Ex 5.13: p. 173",
          "Ex 5.14: p. 176",
        ],
        objectiveIds: ["math-ch5-fractions", "math-ch5-stdform"],
      },
    ],
  },
  {
    id: "combined-0653-coursebook",
    subjectCode: "combined_0653",
    title: "Cambridge IGCSE Combined and Co-ordinated Sciences Coursebook",
    authorOrPublisher: "Cambridge University Press",
    edition: "Coursebook",
    syllabusCode: "0653",
    officialSyllabusUrl: `${CAMBRIDGE}cambridge-igcse-science-combined-0653/`,
    freeResources: [
      {
        label: "Official syllabus & past papers (0653)",
        url: `${CAMBRIDGE}cambridge-igcse-science-combined-0653/`,
      },
    ],
    coverBg: "#F4EFE0",
    coverAccent: "#DCD6B6",
    spineColor: "#BFB994",
    badgeCode: "COMB 0653",
    chapters: [
      {
        title: "Physics — P-2 Work and Power (Lessons 2.1–2.5)",
        pages: "p. 556–580",
        objectiveIds: ["comb-p2-work"],
      },
      {
        title: "Biology — B-4 Enzymes (4.1–4.2) & B-5 Plant Nutrition (5.1–5.3)",
        pages: "p. 42–52 · p. 54–72",
        objectiveIds: ["comb-b45-bio"],
      },
      {
        title: "Chemistry — C3 Stoichiometry (Lessons 1–3) & C4 Electrochemistry (1–2)",
        pages: "p. 303–320 · p. 328–338",
        objectiveIds: ["comb-c34-chem"],
      },
    ],
  },
  {
    id: "ict-0417-3e",
    subjectCode: "ict_0417",
    title: "ICT 0417 3rd Edition IGCSE",
    authorOrPublisher: "Cambridge University Press",
    edition: "3rd Edition",
    syllabusCode: "0417",
    officialSyllabusUrl: `${CAMBRIDGE}cambridge-igcse-information-and-communication-technology-0417/`,
    freeResources: [
      {
        label: "Official syllabus & past papers (0417)",
        url: `${CAMBRIDGE}cambridge-igcse-information-and-communication-technology-0417/`,
      },
    ],
    coverBg: "#F3EFE7",
    coverAccent: "#D8D2C4",
    spineColor: "#B9B2A2",
    badgeCode: "ICT 0417",
    chapters: [
      {
        title: "Chapter 4 — Networks and Effects of Using Them (4.2 Network Issues and Communication)",
        pages: "pp. 87–98",
        objectiveIds: ["ict-ch4-networks"],
      },
      {
        title: "Chapter 5 — Effects of Using ICT (5.1 Microprocessor-Controlled Devices)",
        pages: "pp. 99–109",
        objectiveIds: ["ict-ch5-micro"],
      },
      {
        title: "Chapter 18 — Databases (Practical, incl. IGCSE Past Papers)",
        pages: "pp. 359–383",
        objectiveIds: ["ict-ch18-db"],
      },
    ],
  },
  {
    id: "bio-david-sang-4e",
    subjectCode: "biology_0610",
    title: "Cambridge IGCSE Biology Coursebook (Fourth Edition)",
    authorOrPublisher: "Mary Jones & Geoff Jones · Cambridge University Press",
    edition: "4th Edition",
    syllabusCode: "0610",
    officialSyllabusUrl: `${CAMBRIDGE}cambridge-igcse-biology-0610/`,
    freeResources: [
      {
        label: "Official syllabus & past papers (0610)",
        url: `${CAMBRIDGE}cambridge-igcse-biology-0610/`,
      },
    ],
    coverBg: "#F2F0E2",
    coverAccent: "#CFD6BC",
    spineColor: "#AEBAA0",
    badgeCode: "BIO 0610",
    chapters: [
      {
        title: "Chapter 4 — Biological Molecules",
        pages: "p. 68–77",
        objectiveIds: ["bio-ch4-molecules"],
      },
      {
        title: "Chapter 5 — Enzymes",
        pages: "p. 83–91",
        objectiveIds: ["bio-ch5-enzymes"],
      },
      {
        title: "Chapter 6 — Plant Nutrition",
        pages: "p. 98–116",
        objectiveIds: ["bio-ch6-plant"],
      },
      {
        title: "Chapter 7 — Human Nutrition",
        pages: "p. 127–142",
        objectiveIds: ["bio-ch7-human"],
      },
    ],
  },
  {
    id: "physics-david-sang-3e",
    subjectCode: "physics_0625",
    title: "Cambridge IGCSE Physics Coursebook (Third Edition)",
    authorOrPublisher: "Cambridge University Press",
    edition: "3rd Edition · 2021 reference · ISBN 9781108888073 · check your school copy",
    syllabusCode: "0625",
    officialSyllabusUrl: `${CAMBRIDGE}cambridge-igcse-physics-0625/`,
    freeResources: [
      {
        label: "Official syllabus & past papers (0625)",
        url: `${CAMBRIDGE}cambridge-igcse-physics-0625/`,
      },
    ],
    coverBg: "#F5EDE9",
    coverAccent: "#DEC9C0",
    spineColor: "#C4AFA6",
    badgeCode: "PHY 0625",
    chapters: [
      {
        title: "Chapter 4 — Turning Effects",
        pages: "p. 68–85",
        objectiveIds: ["phys-ch4-moments"],
      },
      {
        title: "Chapter 5 — Forces and Matter (Excluding Pressure)",
        pages: "p. 86–92",
        objectiveIds: ["phys-ch5-matter"],
      },
      {
        title: "Chapter 6 — Energy Stores and Transfers",
        pages: "p. 104–124",
        objectiveIds: ["phys-ch6-energy"],
      },
      {
        title: "Chapter 7 — Energy Resources",
        pages: "p. 125–140",
        objectiveIds: ["phys-ch7-resources"],
      },
      {
        title: "Chapter 8 — Work and Power",
        pages: "p. 141–154",
        objectiveIds: ["phys-ch8-workpower"],
      },
    ],
  },
  {
    id: "chem-5e",
    subjectCode: "chemistry_0620",
    title: "Chemistry for Cambridge IGCSE (Fifth Edition)",
    authorOrPublisher: "Cambridge University Press",
    edition: "5th Edition",
    syllabusCode: "0620",
    officialSyllabusUrl: `${CAMBRIDGE}cambridge-igcse-chemistry-0620/`,
    freeResources: [
      {
        label: "Official syllabus & past papers (0620)",
        url: `${CAMBRIDGE}cambridge-igcse-chemistry-0620/`,
      },
    ],
    coverBg: "#F7F1E5",
    coverAccent: "#E6D6BC",
    spineColor: "#CBB89C",
    badgeCode: "CHEM 0620",
    chapters: [
      {
        title: "Chapter 3 — Chemical Bonding",
        pages: "p. 49–71",
        objectiveIds: ["chem-ch3-bonding"],
      },
      {
        title: "Chapter 4 — Chemical Formulae and Equations",
        pages: "p. 75–97",
        objectiveIds: ["chem-ch4-formulae"],
      },
      {
        title: "Chapter 5 — Chemical Calculations",
        pages: "p. 101–123",
        objectiveIds: ["chem-ch5-calc"],
      },
    ],
  },
  {
    id: "business-cambridge",
    subjectCode: "business_0450",
    title: "Cambridge AS and A Level for Business",
    authorOrPublisher: "Cambridge University Press",
    edition: "AS & A Level",
    syllabusCode: "0450",
    officialSyllabusUrl: `${CAMBRIDGE}cambridge-igcse-business-studies-0450/`,
    freeResources: [
      {
        label: "Official syllabus & past papers (0450)",
        url: `${CAMBRIDGE}cambridge-igcse-business-studies-0450/`,
      },
    ],
    coverBg: "#F6EFE6",
    coverAccent: "#DFCDB4",
    spineColor: "#C3AF93",
    badgeCode: "BUS 0450",
    chapters: [
      {
        title: "Chapter 4 — Business Objectives and Stakeholder Objectives",
        pages: "p. 47–58",
        objectiveIds: ["bus-ch4-objectives"],
      },
      {
        title: "Chapter 5 — Human Resource Management",
        pages: "p. 61–80",
        objectiveIds: ["bus-ch5-hrm"],
      },
      {
        title: "Chapter 6 — Organisation and Management",
        pages: "p. 81–99",
        objectiveIds: ["bus-ch6-org"],
      },
    ],
  },
  {
    id: "french-0520-livre",
    subjectCode: "french_0520",
    title: "Cambridge IGCSE and O Level French as a Foreign Language",
    authorOrPublisher: "Cambridge University Press",
    edition: "Unité 1 et 2",
    syllabusCode: "0520",
    officialSyllabusUrl: `${CAMBRIDGE}cambridge-igcse-french-foreign-language-0520/`,
    freeResources: [
      {
        label: "Official syllabus & past papers (0520)",
        url: `${CAMBRIDGE}cambridge-igcse-french-foreign-language-0520/`,
      },
    ],
    coverBg: "#F8EEE9",
    coverAccent: "#E9C9C2",
    spineColor: "#D1AEA6",
    badgeCode: "FR 0520",
    chapters: [
      {
        title: "Les verbes au présent et l'infinitif · Les articles partitifs",
        pages: "Unité 1 et 2 — Worksheets",
        objectiveIds: ["fr-verbs-partitifs"],
      },
      {
        title: "Les aliments · Les parties du corps · Avoir mal à",
        pages: "Worksheets",
        objectiveIds: ["fr-aliments-corps"],
      },
      {
        title: "Les adjectifs démonstratifs",
        pages: "Worksheets",
        objectiveIds: ["fr-demonstratifs"],
      },
      {
        title: "Writing — Parlez de ce que vous mangez pendant une journée",
        pages: "Unité 1 et 2",
        objectiveIds: ["fr-writing-repas"],
      },
    ],
  },
  {
    id: "urdu-0539-salim",
    subjectCode: "urdu_0539",
    title: "اُردو بطور ثانوی زبان (0539)",
    authorOrPublisher: "ماریہ سلیم",
    edition: "2026 Edition",
    syllabusCode: "0539",
    officialSyllabusUrl: `${CAMBRIDGE}cambridge-igcse-urdu-as-a-second-language-0539/`,
    freeResources: [
      {
        label: "Official syllabus & past papers (0539)",
        url: `${CAMBRIDGE}cambridge-igcse-urdu-as-a-second-language-0539/`,
      },
    ],
    coverBg: "#F7F0E4",
    coverAccent: "#E2CFB0",
    spineColor: "#C7B190",
    badgeCode: "URDU 0539",
    rtl: true,
    chapters: [
      {
        title: "تفہیم — ان دیکھی عبارت",
        pages: "ان دیکھی عبارت",
        objectiveIds: ["urdu-tafheem"],
      },
      {
        title: "مضمون نگاری — ان دیکھا",
        pages: "ان دیکھا",
        objectiveIds: ["urdu-mazmoon"],
      },
    ],
  },
  {
    id: "arabic-lughati-g9",
    subjectCode: "arabic_sa",
    title: "كتاب لغتي الجميلة — الصف الثالث المتوسط — الجزء الأول",
    authorOrPublisher: "وزارة التعليم — المملكة العربية السعودية",
    edition: "ط 2026",
    syllabusCode: "Lughati G9",
    officialSyllabusUrl: "https://ien.edu.sa/",
    freeResources: [
      { label: "بوابة وزارة التعليم / iEN", url: "https://ien.edu.sa/" },
      { label: "منصة مدرستي", url: "https://schools.madrasati.sa/" },
    ],
    coverBg: "#F8F2E6",
    coverAccent: "#E7D6B6",
    spineColor: "#CCB894",
    badgeCode: "AR G9",
    rtl: true,
    chapters: [
      {
        title: "القراءة والمفردات: الملك سلمان ملك الحزم والعزم + نص خارجي + النص الشعري «دين الكريم» (حفظ أول خمسة أبيات)",
        pages: "122 – 132 · Unseen",
        objectiveIds: ["ar-reading-salman"],
      },
      {
        title: "القواعد والإملاء: الوظيفة النحوية (الحال) والوظيفة النحوية (التمييز)",
        pages: "72 – 78 · 170 – 175",
        objectiveIds: ["ar-hal-tamyeez"],
      },
      {
        title: "الأسلوب اللغوي: الشرط والأسلوب اللغوي: التفضيل",
        pages: "167 – 169 · 251 – 254",
        objectiveIds: ["ar-shart-tafdeel"],
      },
      {
        title: "الرسم الإملائي: رسم الألف اللينة في الأفعال غير الثلاثية",
        pages: "153 – 158",
        objectiveIds: ["ar-alif-layyinah"],
      },
      {
        title: "التعبير الكتابي: قصة قصيرة – حوار – مقال (150–200 كلمة)",
        pages: "التعبير الكتابي",
        objectiveIds: ["ar-tabeer"],
      },
    ],
  },
  {
    id: "asl-lughat-alghad-4",
    subjectCode: "asl_ar",
    title: "كتاب العربية لغة الغد 4",
    authorOrPublisher: "School study list",
    edition: "Book 4 · edition unconfirmed",
    syllabusCode: "ASL 4",
    officialSyllabusUrl: `${CAMBRIDGE}cambridge-igcse-arabic-foreign-language-0544/`,
    freeResources: [
      {
        label: "Optional 0544 reference · not a confirmed school syllabus",
        url: `${CAMBRIDGE}cambridge-igcse-arabic-foreign-language-0544/`,
      },
    ],
    coverBg: "#F6F1E8",
    coverAccent: "#DED1BC",
    spineColor: "#C2B49E",
    badgeCode: "ASL 4",
    rtl: true,
    chapters: [
      {
        title: "درس 9: عادات صحية مفيدة",
        pages: "p. 70–77",
        objectiveIds: ["asl-lesson9"],
      },
      {
        title: "درس 10: أميرة البحار السبعة",
        pages: "p. 78–85",
        objectiveIds: ["asl-lesson10"],
      },
    ],
  },
];
