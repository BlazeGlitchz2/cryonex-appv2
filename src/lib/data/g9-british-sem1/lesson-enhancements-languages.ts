import type { LessonEnhancement } from "./lesson-enhancements-sciences";

export const LANGUAGE_ENHANCEMENTS: Record<string, LessonEnhancement> = {
  "fr-verbs-partitifs": {
    studyListRef: "Subject 9 · French 0520 · Items 1–2 · Unité 1 et 2 + Worksheets",
    readingMinutes: 5,
    subTopics: [
      "1. Les verbes au présent et l'infinitif (Unité 1 et 2)",
      "2. Les articles partitifs (du, de la, de l', des)",
      "Negation rule (ne...pas de / d')",
      "Preference verbs keep le / la / l' / les",
    ],
    intuition:
      "In French, eating or drinking unspecified amounts requires 'some' (`du / de la / de l' / des`), unless the sentence turns negative (`ne...pas`), where every partitive collapses cleanly to `de / d'`.",
    keyTerms: [
      { term: "du / de la / de l' / des", definition: "Partitive articles ('some'): masc `du`, fem `de la`, vowel `de l'`, plural `des`." },
      { term: "Negation collapse", definition: "`ne...pas + de / d'` replaces ALL partitives in negative quantity sentences." },
      { term: "Preference exception", definition: "`aimer / adorer / préférer / détester` ALWAYS keep `le / la / l' / les`, even in negatives." },
      { term: "Verb + Infinitive", definition: "Two-verb structures conjugate ONLY verb 1 (`Je vais manger`, `Il faut boire`)." },
    ],
    doVsDont: [
      {
        dont: "Je ne mange pas du pain",
        doInstead: "Je ne mange pas de pain (ou Je n'aime pas le pain)",
        why: "After negation (`ne...pas`), partitives change to `de`, whereas preference verbs keep `le/la/les`.",
      },
      {
        dont: "Conjugate `prendre` as `ils prendent`",
        doInstead: "je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent",
        why: "Double-n in `ils prennent` and single-d in `il prend` are tested directly.",
      },
    ],
    quickCheck: {
      prompt: "Choose the grammatically correct French sentence:",
      options: [
        "Je ne bois pas du café.",
        "Je ne bois pas de café.",
        "Je ne bois pas des café.",
        "Je ne bois le café pas.",
      ],
      correctIndex: 1,
      explanation:
        "In negative sentences (`ne ... pas`), partitive articles (`du, de la, des`) change to `de` (`d'` before vowel).",
    },
    secondCheck: {
      prompt: "Pick the right completion after a preference verb: 'Elle n'aime pas _____ légumes.'",
      options: ["de", "des", "les", "du"],
      correctIndex: 2,
      explanation:
        "Preference verbs (`aimer, préférer, détester, adorer`) ALWAYS keep definite articles `le / la / l' / les`, even when negative!",
    },
    examTip:
      "Ask yourself two fast questions on every article blank: Is the verb preference (`le/la/les`)? If not, is it negative (`de/d'`)?",
  },
  "fr-aliments-corps": {
    studyListRef: "Subject 9 · French 0520 · Items 3–5 · Unité 1 et 2 + Worksheets",
    readingMinutes: 5,
    subTopics: [
      "3. Les aliments (food & drinks vocab)",
      "4. Les parties du corps (body parts)",
      "5. Avoir mal à + contractions (au / à la / à l' / aux)",
      "Il faut + infinitive health advice",
    ],
    intuition:
      "Expressing where it hurts follows one fixed French contraction rule: `avoir mal à` + body part (`à + le = au`, `à + la = à la`, `à + l' = à l'`, `à + les = aux`).",
    keyTerms: [
      { term: "avoir mal au...", definition: "Used for masculine singular body parts (`au dos`, `au ventre`)." },
      { term: "avoir mal à la / à l'", definition: "Used for feminine (`à la tête`, `à la gorge`) or vowel (`à l'estomac`)." },
      { term: "avoir mal aux...", definition: "Used for plural body parts (`aux yeux`, `aux dents`, `aux pieds`)." },
      { term: "Il faut + infinitif", definition: "'One must...' followed by an unconjugated infinitive (`Il faut dormir`)." },
    ],
    doVsDont: [
      {
        dont: "J'ai mal à le dos / à les yeux",
        doInstead: "J'ai mal au dos / aux yeux",
        why: "`à + le` MUST contract to `au`, and `à + les` MUST contract to `aux`.",
      },
      {
        dont: "Il faut prends des vitamines",
        doInstead: "Il faut prendre des vitamines",
        why: "After `il faut`, the second verb always stays in the base infinitive.",
      },
    ],
    quickCheck: {
      prompt: "How do you say 'My eyes hurt' cleanly in French?",
      options: [
        "J'ai mal à les yeux",
        "J'ai mal au yeux",
        "J'ai mal aux yeux",
        "J'ai mal de yeux",
      ],
      correctIndex: 2,
      explanation: "`les yeux` is plural, so `à + les` contracts to `aux` → `J'ai mal aux yeux`.",
    },
    secondCheck: {
      prompt: "Complete accurately: 'Depuis ce matin, j'ai mal _____ tête (fém).' ",
      options: ["au", "aux", "à la", "du"],
      correctIndex: 2,
      explanation: "`la tête` is feminine singular, so it uses `à la tête`.",
    },
    examTip:
      "Memorize plural irregular `les yeux` (eyes) → `aux yeux` and feminine `la gorge / la tête / la main`!",
  },
  "fr-demonstratifs": {
    studyListRef: "Subject 9 · French 0520 · Item 6 · Les adjectifs démonstratifs · Worksheets",
    readingMinutes: 4,
    subTopics: [
      "6. Les adjectifs démonstratifs",
      "ce (masc. consonant) vs cet (masc. vowel/h)",
      "cette (feminine singular)",
      "ces (all plurals)",
    ],
    intuition:
      "`Ce / cet / cette / ces` simply points at 'this / that / these / those' — and `cet` exists purely so masculine words starting with a vowel or silent `h` don't clash awkwardly with `ce`.",
    keyTerms: [
      { term: "ce", definition: "Masculine singular noun beginning with a consonant (`ce repas`, `ce jus`)." },
      { term: "cet", definition: "Masculine singular noun beginning with vowel or silent h (`cet ananas`, `cet hôpital`)." },
      { term: "cette", definition: "ALL feminine singular nouns (`cette pomme`, `cette orange`)." },
      { term: "ces", definition: "ALL plural nouns regardless of gender (`ces fruits`, `ces légumes`)." },
    ],
    doVsDont: [
      {
        dont: "Ce hôpital / ce ananas",
        doInstead: "Cet hôpital / cet ananas",
        why: "Masculine singular nouns starting with vowel or silent `h` require `cet`, never `ce`.",
      },
      {
        dont: "Cet orange est sucrée",
        doInstead: "Cette orange est sucrée",
        why: "`orange` is FEMININE — never use `cet` for feminine nouns even before a vowel!",
      },
    ],
    quickCheck: {
      prompt: "Pick the correct demonstrative adjective for '_____ orange est délicieuse' (orange is feminine):",
      options: ["Ce", "Cet", "Cette", "Ces"],
      correctIndex: 2,
      explanation: "`Orange` is feminine singular, so `cette` is always used even before a vowel (`cet` is strictly masculine).",
    },
    secondCheck: {
      prompt: "Which phrase uses `cet` accurately?",
      options: ["Cet pomme", "Cet enfant", "Cet légumes", "Cet croissants"],
      correctIndex: 1,
      explanation: "`enfant` here is masculine singular starting with vowel `e` → `cet enfant`.",
    },
    examTip:
      "Always check gender FIRST (masc vs fem) before looking at the opening vowel — `cet` never touches feminine words!",
  },
  "fr-writing-repas": {
    studyListRef: "Subject 9 · French 0520 · Item 7 · Writing (Unité 1 et 2)",
    readingMinutes: 5,
    subTopics: [
      "7. Writing: Ce que vous mangez pendant une journée",
      "Q1: Petit-déjeuner, déjeuner, dîner",
      "Q2: Boissons pendant vos repas",
      "Q3–4: Grignotage entre les repas & être en forme",
    ],
    intuition:
      "Form AH-AC-FM-081 gives you the exact 4 French writing questions in advance! Answer all 4 directly using meals vocab + partitives + a past or future tense + clear health opinion.",
    keyTerms: [
      { term: "Au petit-déjeuner / déjeuner / dîner", definition: "Exact meal prepositions for breakfast, lunch, and dinner." },
      { term: "Je bois / J'ai bu", definition: "Drinking verb in present and passé composé ('I drink / I drank')." },
      { term: "Entre les repas", definition: "'Between meals' — use `parfois / rarement` for snacking." },
      { term: "Être en forme", definition: "'To be fit / healthy' — explain why with `parce que` + `il faut`." },
    ],
    doVsDont: [
      {
        dont: "Skip one of the 4 Study List bullet questions (especially snacks or fitness)",
        doInstead: "Write one crisp mini-paragraph answering each of the 4 questions directly",
        why: "Communication marks deduct points whenever a bullet question is omitted.",
      },
      {
        dont: "Write only present tense (`Je mange... Je bois...`)",
        doInstead: "Include 1 passé composé (`Hier j'ai mangé...`) and 1 futur (`Demain je vais prendre...`)",
        why: "Cambridge 0520 Accuracy & Range reward varied tenses cleanly.",
      },
    ],
    quickCheck: {
      prompt: "Which sentence answers ALL of 'boissons + snacks + en forme' accurately?",
      options: [
        "Je mange du pain.",
        "Pendant mes repas je bois de l'eau ; je ne grignote pas entre les repas parce que je veux être en forme.",
        "Je suis en forme très bien merci.",
        "Entre les repas je bois du gâteau.",
      ],
      correctIndex: 1,
      explanation:
        "Uses partitive `de l'eau`, negative `ne grignote pas entre les repas`, reason connector `parce que`, and exact phrase `être en forme`.",
    },
    secondCheck: {
      prompt: "Which phrase expresses a past dinner accurately in passé composé?",
      options: [
        "Hier soir je mange du poulet",
        "Hier soir j'ai mangé du poulet avec du riz",
        "Hier soir je vais manger du poulet",
        "Hier soir j'ai manger du poulet",
      ],
      correctIndex: 1,
      explanation: "`j'ai mangé` (auxiliary `avoir` + past participle `mangé`) forms the correct passé composé.",
    },
    examTip:
      "Memorize one clean 4-sentence skeleton answering all 4 PDF bullet questions (meals, drinks, snacking, fitness) + 1 past meal.",
  },
  "urdu-tafheem": {
    studyListRef: "Subject 10 · Urdu 0539 · Item 1 · تفہیم (ان دیکھی عبارت) — ماریہ سلیم",
    readingMinutes: 5,
    subTopics: [
      "1. تفہیم (ان دیکھی عبارت / Unseen passage)",
      "سوالات کے جوابات اپنے مختصر الفاظ میں",
      "نمبروں کے مطابق الگ نکات کا تعین",
    ],
    intuition:
      "تفہیم (Comprehension) اس بات کا امتحان ہے کہ آپ نے عبارت کا اصل مفہوم کتنا سمجھا — پورے جملے نقل کرنے کے بجائے سوال کے مطابق مختصر، صاف اور اپنے الفاظ میں جواب لکھیں۔",
    keyTerms: [
      { term: "تفہیم (Comprehension)", definition: "ان دیکھی عبارت پڑھ کر اس کے بنیادی اور ضمنی نکات اپنے الفاظ میں بیان کرنا۔" },
      { term: "نقل سے گریز", definition: "پورا پیراگراف جوں کا توں نہ اتارنا؛ صرف مطلوبہ مفہوم لکھنا۔" },
      { term: "نمبروں کی تقسیم", definition: "ہر 1 نمبر کے بدلے عبارت سے ایک واضح اور الگ نکتہ لکھنا۔" },
    ],
    doVsDont: [
      {
        dont: "پورا پیراگراف جوں کا توں نقل کر دینا",
        doInstead: "سوال کے عین مطابق مختصر اور واضح جملہ اپنے الفاظ میں لکھیں",
        why: "غیر متعلقہ حصے نقل کرنے سے اختصار اور فہم کے نمبر کٹتے ہیں۔",
      },
      {
        dont: "2 نمبر کے سوال میں صرف ایک نکتہ لکھنا",
        doInstead: "نمبروں کی تعداد دیکھ کر 2 الگ نکات واضح کریں",
        why: "ہر نمبر عبارت کے ایک الگ نکتے پر ملتا ہے۔",
      },
    ],
    quickCheck: {
      prompt: "تفہیم کے سوالات حل کرتے وقت بہترین طریقہ کیا ہے؟",
      options: [
        "پورا پیراگراف نقل کر دینا",
        "سوال کے مطلوبہ نکات کو اپنے مختصر الفاظ میں لکھنا",
        "اپنی ذاتی کہانی شامل کرنا",
        "صرف ایک لفظ لکھ کر چھوڑ دینا",
      ],
      correctIndex: 1,
      explanation:
        "مختصر، جامع اور عبارت پر مبنی جواب پورے نمبر دلاتا ہے جبکہ غیر متعلقہ نقل نمبر کم کرتی ہے۔",
    },
    secondCheck: {
      prompt: "اگر کسی سوال کے 3 نمبر ہوں تو عبارت سے کم از کم کتنے نکات اخذ کرنے چاہئیں؟",
      options: ["صرف 1 نکتہ", "3 الگ اور واضح نکات", "عبارت کے آخری دو جملے", "ذاتی رائے کا ایک پیراگراف"],
      correctIndex: 1,
      explanation:
        "3 نمبر کے سوال میں 3 علیحدہ اور عبارت پر مبنی نکات لکھنا ضروری ہے، اپنی طرف سے اضافی کہانی نہیں۔",
    },
    examTip:
      "پہلے تمام سوالات پڑھیں، پھر ان دیکھی عبارت میں ہر سوال کا جواب نمبر لگا کر نشان زد کریں۔",
  },
  "urdu-mazmoon": {
    studyListRef: "Subject 10 · Urdu 0539 · Item 2 · مضمون نگاری (ان دیکھا) — ماریہ سلیم",
    readingMinutes: 5,
    subTopics: [
      "2. مضمون نگاری (ان دیکھا / Unseen essay)",
      "تمہید + مربوط پیراگراف + اختتام",
      "تذکیر و تانیث، املا اور ربط کے الفاظ",
    ],
    intuition:
      "اچھا اردو مضمون تین ستونوں پر کھڑا ہوتا ہے: جاندار آغاز، دلیلوں اور مثالوں پر مبنی مربوط پیراگراف، اور بامعنی اختتام — درست تذکیر و تانیث اور ربط کے الفاظ کے ساتھ۔",
    keyTerms: [
      { term: "تمہید", definition: "موضوع کا مختصر اور متاثر کن تعارف (پہلا پیراگراف)۔" },
      { term: "ربط کے الفاظ", definition: "چنانچہ، مزید برآں، اس کے برعکس، آخر کار — جو جملوں میں روانی لاتے ہیں۔" },
      { term: "تذکیر و تانیث", definition: "مذکر/مؤنث اور 'نے/کا/کی/کے' کی درست مطابقت۔" },
    ],
    doVsDont: [
      {
        dont: "پورا مضمون ایک ہی لمبے پیراگراف میں لکھنا",
        doInstead: "تعارف، 2–3 درمیانی پیراگراف (دلائل/مثالیں) اور اختتامی پیراگراف بنائیں",
        why: "پیراگراف کی تقسیم اور تنظیم زبان و اسلوب کے نمبر بڑھاتی ہے۔",
      },
      {
        dont: "ربط کے الفاظ کے بغیر بکھرے جملے لکھنا",
        doInstead: "چنانچہ، مزید برآں، اس کے برعکس، آخر کار جیسے ربط کے الفاظ استعمال کریں",
        why: "ربط کے الفاظ تحریر میں تسلسل اور اعلیٰ معیار پیدا کرتے ہیں۔",
      },
    ],
    quickCheck: {
      prompt: "اردو مضمون میں بلند معیار (High Band) حاصل کرنے کے لیے کیا لازمی ہے؟",
      options: [
        "بغیر پیراگراف کے صرف مشکل الفاظ بھر دینا",
        "واضح پیراگراف، موضوع سے مطابقت، درست تذکیر و تانیث اور بامقصد اختتام",
        "صرف اشعار لکھنا",
        "الفاظ کی حد سے دوگنا لکھنا",
      ],
      correctIndex: 1,
      explanation:
        "مربوط پیراگراف، درست گرامر اور موضوع کے تمام نکات پر توجہ سب سے زیادہ نمبر دلاتی ہے۔",
    },
    secondCheck: {
      prompt: "ان دیکھے مضمون کی تحریر سے پہلے ابتدائی 2 منٹ میں کیا کرنا مفید ہے؟",
      options: [
        "فوراً بغیر سوچے لکھنا شروع کر دینا",
        "تین سے چار اہم نکات کا مختصر خاکہ بنانا تاکہ ہر پیراگراف واضح رہے",
        "صرف عنوان دس بار لکھنا",
        "اختتام سب سے پہلے لکھنا",
      ],
      correctIndex: 1,
      explanation:
        "مختصر خاکہ (Outline) دلائل کی تکرار روکتا ہے اور وقت کے اندر مضمون مکمل کراتا ہے۔",
    },
    examTip:
      "آخری 5 منٹ 'نے'، 'کا/کی/کے' اور تذکیر و تانیث کی غلطیاں درست کرنے کے لیے بچا کر رکھیں۔",
  },
  "ar-reading-salman": {
    studyListRef: "Subject 11 · Arabic · Item 1 · لغتي الجميلة ط 2026 · ص 122–132 + Unseen",
    readingMinutes: 6,
    subTopics: [
      "أ) الفهم القرائي: خادم الحرمين الشريفين الملك سلمان بن عبد العزيز ملك الحزم والعزم (ص 122–132)",
      "ب) نص خارجي للفهم والاستيعاب (Unseen)",
      "النص الشعري: دين الكريم (حفظ أول خمسة أبيات + المفردات والأسئلة كاملة)",
    ],
    intuition:
      "هذا الدرس يجمع ثلاثة أركان رسمية في قائمة الاختبار: قراءة نص الملك سلمان (ملك الحزم والعزم ص 122–132)، والتدرب على نص خارجي، وحفظ أول خمسة أبيات من قصيدة «دين الكريم» مع مفرداتها وأسئلتها كاملة.",
    keyTerms: [
      { term: "الملك سلمان: ملك الحزم والعزم", definition: "نص قرائي (ص 122–132) يبرز مواقف الحزم في القرار والعزم في البناء وخدمة الحرمين." },
      { term: "قصيدة: دين الكريم", definition: "المطلوب رسمياً حفظ أول خمسة أبيات ضبطاً وإملاءً + المفردات وأسئلة الدرس كاملة." },
      { term: "النص الخارجي (Unseen)", definition: "استخراج الفكرة الرئيسة، المرادف السياقي، والتعليل من النص دون معلومات خارجية." },
    ],
    doVsDont: [
      {
        dont: "حفظ ثلاثة أبيات فقط أو إهمال مفردات وأسئلة قصيدة «دين الكريم»",
        doInstead: "حفظ أول خمسة أبيات كاملة كتابةً وتشكيلًا + حفظ المفردات وإجابات أسئلة الدرس كاملة",
        why: "قائمة الدراسة تنص صراحةً على: «حفظ أول خمسة أبيات + المفردات والأسئلة للدرس كاملاً».",
      },
      {
        dont: "تفسير مفردة النص الخارجي بعيداً عن جملتها",
        doInstead: "قراءة الجملة السابقة واللاحقة لاختيار المرادف الدقيق حسب السياق",
        why: "المعنى الدقيق في أسئلة المفردات يرتبط دائماً بسياق النص.",
      },
    ],
    quickCheck: {
      prompt: "ما المطلوب حفظه رسمياً من النص الشعري «دين الكريم» في قائمة AH-AC-FM-081؟",
      options: [
        "قراءة صامتة فقط بدون حفظ",
        "حفظ أول خمسة أبيات + المفردات وأسئلة الدرس كاملة",
        "حفظ البيت الأول والأخير فقط",
        "حفظ الشرح دون الأبيات",
      ],
      correctIndex: 1,
      explanation:
        "تنص قائمة الدراسة الرسمية في لغتي الجميلة ص 122–132 على حفظ أول خمسة أبيات مع المفردات والأسئلة للدرس كاملاً.",
    },
    secondCheck: {
      prompt: "عند تحليل شخصية الملك سلمان بن عبد العزيز في الدرس، ماذا يُقصد بـ «الحزم والعزم»؟",
      options: [
        "التردد وتأجيل القرارات",
        "الصرامة والحكمة في اتخاذ القرار الصائب مع الإرادة والثبات في التنفيذ",
        "الاقتصار على السفر",
        "تغيير النصوص الشعرية",
      ],
      correctIndex: 1,
      explanation:
        "الحزم هو القوة والحكمة في القرار، والعزم هو المضيّ بثبات وإصرار نحو الإنجاز والعدل.",
    },
    examTip:
      "اكتب أول 5 أبيات من «دين الكريم» غيباً ثلاث مرات وصحّح التشكيل والهمزات قبل ليلة الاختبار.",
  },
  "ar-hal-tamyeez": {
    studyListRef: "Subject 11 · Arabic · Items 2–3 · الحال (ص 72–78) والتمييز (ص 170–175)",
    readingMinutes: 6,
    subTopics: [
      "2. الوظيفة النحوية: الحال (ص 72–78)",
      "3. الوظيفة النحوية: التمييز (ص 170–175)",
      "الفرق بين الحال (جواب كيف؟) والتمييز (إزالة الإبهام)",
    ],
    intuition:
      "الحال يصف هيئةَ صاحبه المعرفةَ ويجيب عن سؤال «كيف؟»، بينما التمييز يرفع الإبهام عن اسمٍ مبهم (عدد/وزن/مساحة) أو نسبةٍ غامضة بعد أفعال مثل «ازداد» أو صيغ «أفعل التفضيل».",
    keyTerms: [
      { term: "الحال", definition: "اسم نكرة منصوب يبيّن هيئة صاحبه المعرفة عند وقوع الفعل (كيف؟)." },
      { term: "صاحب الحال", definition: "يكون معرفة دائماً (فاعل أو مفعول به مثل: عاد الطالبُ مسروراً)." },
      { term: "التمييز الملفوظ", definition: "يزيل إبهام اسم مفرد قبله (عدد 11–99، وزن، كيل، مساحة)." },
      { term: "التمييز الملحوظ", definition: "يزيل إبهام نسبة في الجملة، غالباً بعد (ازداد، طاب، نعم، أفعل التفضيل)." },
    ],
    doVsDont: [
      {
        dont: "إعراب الحال مرفوعاً أو جعله معرفة دون تأويل",
        doInstead: "الحال نكرة منصوبة دائماً وصاحبها معرفة (جاء الطالبُ مسروراً)",
        why: "الحال المفردة تُنصب بالفتحة أو الياء (جمع المذكر/المثنى) أو الكسرة (جمع المؤنث السالم).",
      },
      {
        dont: "الخلط بين التمييز الملحوظ والحال",
        doInstead: "تمييز العدد/الوزن أو ما بعد «ازداد/أكثر» = تمييز؛ ما يجيب عن «كيف؟» = حال",
        why: "سؤال التمييز بين الحال والتمييز وإعرابهما يتكرر في كل اختبار فصلي.",
      },
    ],
    quickCheck: {
      prompt: "ما إعراب كلمة «عِلماً» في جملة: «ازدادَ الطالبُ عِلماً»؟",
      options: ["حال منصوبة", "تمييز منصوب", "مفعول به ثانٍ", "نعت منصوب"],
      correctIndex: 1,
      explanation:
        "«ازداد» يدل على الزيادة و«علماً» نكرة منصوبة تزيل إبهام جهة الزيادة (تمييز ملحوظ).",
    },
    secondCheck: {
      prompt: "ما علامة إعراب الحال في جملة: «أقبل المتسابقون متحمسين»؟",
      options: [
        "مرفوع بالواو",
        "منصوب وعلامة نصبه الياء لأنه جمع مذكر سالم",
        "منصوب بالفتحة المقدرة",
        "مجرور بالياء",
      ],
      correctIndex: 1,
      explanation:
        "الحال «متحمسين» منصوب بالياء لأنه جمع مذكر سالم، وصاحب الحال «المتسابقون».",
    },
    examTip:
      "اختبر الكلمة المنصوبة بـ «كيف؟» فإن استقامت فهي حال، وإن رفعت غموضاً بعد عدد (11–99) أو تفضيل أو «ازداد» فهي تمييز.",
  },
  "ar-shart-tafdeel": {
    studyListRef: "Subject 11 · Arabic · Items 4–5 · الشرط (ص 167–169) والتفضيل (ص 251–254)",
    readingMinutes: 5,
    subTopics: [
      "4. الأسلوب اللغوي: الشرط (ص 167–169)",
      "5. الأسلوب اللغوي: التفضيل (ص 251–254)",
      "تحديد الأركان الثلاثة لكل أسلوب",
      "جزم المضارع بحذف حرف العلة أو النون",
    ],
    intuition:
      "أسلوب الشرط يربط سبباً بنتيجة فتُجزم الأفعال المضارعة، بينما أسلوب التفضيل يوازن بين شيئين على وزن «أفعل» مثل «الصدقُ أعظمُ من الكذب».",
    keyTerms: [
      { term: "أركان الشرط", definition: "أداة الشرط (إن، من، متى، مهما، لو، إذا) + فعل الشرط + جواب الشرط." },
      { term: "أركان التفضيل", definition: "المفضَّل + اسم التفضيل (على وزن أفعل) + المفضَّل عليه." },
      { term: "علامات جزم الشرط", definition: "السكون (صحيح الآخر)، حذف حرف العلة (معتل)، حذف النون (الأفعال الخمسة)." },
    ],
    doVsDont: [
      {
        dont: "إبقاء حرف العلة أو النون في فعل الشرط أو جوابه المجزوم",
        doInstead: "جزم المضارع بحذف حرف العلة (مَنْ يسعَ ينلْ) أو حذف النون (إن تدرسوا تنجحوا)",
        why: "الاختبارات تركز على تصحيح الفعل المجزوم في الشرط.",
      },
      {
        dont: "استخدام «أفعل» مباشرة من فعل غير ثلاثي أو يدل على لون",
        doInstead: "فعل مساعد + المصدر الصريح (أشدُّ حمرةً / أكثرُ اجتهاداً)",
        why: "يشترط لصياغة «أفعل» مباشرة أن يكون ثلاثياً لا يدل على لون أو عيب.",
      },
    ],
    quickCheck: {
      prompt: "أي جملة صِيغ فيها أسلوب الشرط صياغةً نحوية صحيحة؟",
      options: [
        "من يجتهدون ينجحون",
        "من يَسعى في الخير ينالُ الأجر",
        "من يَسْعَ في الخيرِ يَنَلْ رضا الله",
        "إن تدرسُ تنجحُ",
      ],
      correctIndex: 2,
      explanation:
        "فعل الشرط «يَسْعَ» مجزوم بحذف حرف العلة، وجواب الشرط «يَنَلْ» مجزوم بالسكون.",
    },
    secondCheck: {
      prompt: "ما أركان أسلوب التفضيل بالترتيب في جملة: «القراءةُ أنفعُ من السهر»؟",
      options: [
        "القراءة (المفضّل) + أنفع (اسم التفضيل) + السهر (المفضّل عليه)",
        "السهر + من + أنفع",
        "أداة + فعل + جواب",
        "أنفع + القراءة + السهر",
      ],
      correctIndex: 0,
      explanation:
        "الترتيب المنطقي للتفضيل: المفضّل (القراءة) ← اسم التفضيل (أنفع) ← المفضّل عليه (السهر).",
    },
    examTip:
      "اكتب أركان الجملة الثلاثة صراحةً في ورقة الإجابة (الأداة / الفعل / الجواب) دون دمج حتى لا تنقص درجة التحديد.",
  },
  "ar-alif-layyinah": {
    studyListRef: "Subject 11 · Arabic · Item 6 · رسم الألف اللينة في الأفعال غير الثلاثية · ص 153–158",
    readingMinutes: 4,
    subTopics: [
      "6. الرسم الإملائي: رسم الألف اللينة في الأفعال غير الثلاثية (ص 153–158)",
      "القاعدة: ألف مقصورة (ى) في غير الثلاثي (استدعى، اهتدى، صلى)",
      "الاستثناء: ألف قائمة (ا) إذا سُبقت بياء (أحيا، استحيا، أعيا)",
    ],
    intuition:
      "في الأفعال غير الثلاثية (الرباعية والخماسية والسداسية) لا تحتاج للرجوع إلى المضارع — انظر فقط للحرف الذي يسبق الألف: إذا سبقتها ياء اكتبها قائمة (ا)، وإلا فاكتبها مقصورة (ى) دائماً!",
    keyTerms: [
      { term: "الفعل غير الثلاثي", definition: "فعل ماضٍ عدد حروفه أكثر من 3 (رباعي، خماسي، سداسي) مثل صلّى، اهتدى، استدعى." },
      { term: "الألف المقصورة (ى)", definition: "الأصل في آخر الفعل غير الثلاثي ما لم تُسبق بياء (ارتضى، التقى، استشفى)." },
      { term: "الاستثناء بعد الياء (ا)", definition: "تُرسم الألف قائمة إذا سُبقت بياء مباشرة لمنع توالي ياءين (أحيا، أعيا، استحيا)." },
    ],
    doVsDont: [
      {
        dont: "كتابة «استدعا» أو «اهتدا» بألف قائمة",
        doInstead: "تُكتب مقصورة (استدعى، اهتدى، صلّى) لأنها غير ثلاثية ولم تُسبق بياء",
        why: "جميع الأفعال غير الثلاثية غير المسبوقة بياء تُرسم ألفها مقصورةً (ى).",
      },
      {
        dont: "كتابة «أحيى» أو «استحيى» بألف مقصورة",
        doInstead: "تُكتب قائمة (أحيا، استحيا، أعيا) لأن الألف سُبقت بياء",
        why: "وجود الياء قبل الألف يقلبها ألفاً قائمةً (ا) في الأفعال غير الثلاثية.",
      },
    ],
    quickCheck: {
      prompt: "لماذا كُتبت الألف اللينة مقصورةً في «استشفى» وقائمةً في «أحيا»؟",
      options: [
        "لأننا نردها إلى المضارع الثلاثي",
        "كلاهما فعلان غير ثلاثيين؛ «استشفى» لم تُسبق ألفه بياء (ى)، و«أحيا» سُبقت ألفه بياء (ا)",
        "لأن الحرف الأول مهموز في أحيا فقط",
        "كلاهما يجوز فيه الشكلان",
      ],
      correctIndex: 1,
      explanation:
        "القاعدة في ص 153–158: الفعل غير الثلاثي تُرسم ألفه مقصورة (ى) إلا إذا سُبقت بياء فتُكتب قائمة (ا).",
    },
    secondCheck: {
      prompt: "اختر الرسم الإملائي الصحيح للفعلين غير الثلاثيين:",
      options: [
        "تولّا ، أعيى",
        "تولّى ، أعيا",
        "تولّا ، أعيا",
        "تولّى ، أعيى",
      ],
      correctIndex: 1,
      explanation:
        "«تولّى» غير ثلاثي لم يسبقه ياء ← مقصورة (ى)؛ «أعيا» غير ثلاثي سبقته ياء ← قائمة (ا).",
    },
    examTip:
      "قاعدة ثانية واحدة: عُدّ حروف الفعل الماضي؛ أكثر من 3 ← مقصورة (ى)، إلا بعد الياء ← قائمة (ا)!",
  },
  "ar-tabeer": {
    studyListRef: "Subject 11 · Arabic · Item 7 · التعبير الكتابي (150–200 كلمة)",
    readingMinutes: 5,
    subTopics: [
      "7. التعبير الكتابي: كتابة قصة قصيرة أو حوار أو مقال",
      "عدد الكلمات: 150–200 كلمة",
      "العناصر الفنية للقصة، الحوار، والمقال وعلامات الترقيم",
    ],
    intuition:
      "التعبير المتميّز يجمع بين الفكرة الواضحة والعناصر الفنية الكاملة للشكل المطلوب (قصة قصيرة أو حوار أو مقال) ضمن المدى الرسمي (150–200 كلمة) مع فقرات منظمة وعلامات ترقيم دقيقة.",
    keyTerms: [
      { term: "عناصر القصة القصيرة", definition: "الشخصيات، الزمان، المكان، تسلسل الأحداث، العقدة (المشكلة)، الحل." },
      { term: "عناصر المقال", definition: "عنوان معبّر، مقدمة ممهدة، عرض بأفكار متسلسلة وأدلة، خاتمة مركّزة." },
      { term: "عناصر الحوار", definition: "تحديد المتحاورين، تبادل منطقي منظم، استخدام علامات (: ، ؟ !)." },
      { term: "المدى المطلوب", definition: "150–200 كلمة تقريباً (قرابة 14–18 سطراً بخط متوسط)." },
    ],
    doVsDont: [
      {
        dont: "تعبئة الصفحة بسطر واحد متواصل دون فقرات أو علامات ترقيم",
        doInstead: "تقسيم النص لفقرات واضحة وتوظيف الفاصلة والنقطة والاستفهام والتنوين الصحيح",
        why: "الترقيم والتنسيق لهما درجات مباشرة في سلم التصحيح.",
      },
      {
        dont: "كتابة قصة خالية من العقدة أو الحل",
        doInstead: "بناء مشكلة واضحة يتدرج حلها بنهاية هادفة خلال 150–200 كلمة",
        why: "تفقد القصة عناصرها الفنية إذا انتهت دون عقدة وحل.",
      },
    ],
    quickCheck: {
      prompt: "ما العناصر الفنية الأساسية التي لا تكتمل القصة القصيرة بدونها في التعبير الكتابي؟",
      options: [
        "مقدمة وخاتمة فقط",
        "الشخصيات، الزمان والمكان، الأحداث، العقدة، والحل",
        "أبيات شعرية فقط",
        "جدول بيانات رقمية",
      ],
      correctIndex: 1,
      explanation:
        "تنص قائمة الدراسة على اشتمال النص على العناصر الفنية للقصة (شخصيات/زمان/مكان/أحداث/عقدة/حل).",
    },
    secondCheck: {
      prompt: "ما عدد الكلمات الرسمي المطلوب في التعبير الكتابي (قصة/حوار/مقال)؟",
      options: ["30–50 كلمة", "70–90 كلمة", "150–200 كلمة", "500–600 كلمة"],
      correctIndex: 2,
      explanation:
        "النطاق المحدد في استمارة الدراسة AH-AC-FM-081 هو من 150 إلى 200 كلمة.",
    },
    examTip:
      "احسب متوسط كلمات السطر (نحو 10 كلمات) لتصل تلقائياً إلى 15–18 سطراً فتستوفي 150–200 كلمة بسهولة.",
  },
  "asl-lesson9": {
    studyListRef: "Subject 12 · ASL · Item 1 · العربية لغة الغد 4 — درس 9: عادات صحية مفيدة (p. 70–77)",
    readingMinutes: 5,
    subTopics: [
      "درس 9: عادات صحية مفيدة (ص 70–77)",
      "مفردات الغذاء المتوازن، النوم المبكر، والرياضة",
      "التمييز بين العادات الصحية والضارة وتكوين جمل تامة",
    ],
    intuition:
      "يركّز الدرس التاسع على المفردات والجمل اليومية لوصف الروتين الصحي السليم: ماذا نأكل لنبقى نشيطين، متى ننام، ولماذا نمارس الرياضة يومياً.",
    keyTerms: [
      { term: "عادات صحية مفيدة", definition: "سلوكيات يومية تحفظ الجسم كالنوم المبكر وشرب الماء والرياضة." },
      { term: "غذاء متوازن", definition: "طعام يضم الفواكه والخضروات والبروتينات بعيداً عن الوجبات السريعة." },
      { term: "الجملة التامة في ASL", definition: "جملة تبدأ بفعل مضارع أو مبتدأ وخبر متطابقين + تعليل بسيط (لأن/لكي)." },
    ],
    doVsDont: [
      {
        dont: "الرد بكلمة واحدة في أسئلة الاستيعاب (مثل: الرياضة)",
        doInstead: "الرد بجملة عربية تامة واضحة: أمارس الرياضة كل يوم لأحافظ على صحتي",
        why: "تُحسب الدرجة الكاملة في ASL على توظيف المفردة في جملة صحيحة.",
      },
      {
        dont: "إهمال التطابق في التذكير والتأنيث (مثل: الغذاء المفيدة)",
        doInstead: "مطابقة الصفة للموصوف: الغذاء المفيد / العادة الصحية المفيدة",
        why: "دقة المطابقة بين الاسم والصفة معيار أساس في العربية لغير الناطقين.",
      },
    ],
    quickCheck: {
      prompt: "أي جملة عربية صحيحة وتعبّر عن الدرس التاسع (عادات صحية مفيدة)؟",
      options: [
        "أنا ننام متأخرة في الليل",
        "أتناول الفواكه الطازجة وأمارس الرياضة لأحافظ على صحة جسمي",
        "الوجبات السريعة مفيد جداً",
        "نأكل الحلويات دائماً قبل النوم",
      ],
      correctIndex: 1,
      explanation:
        "استخدام الأفعال المضارعة الصحيحة مع «أنا» وربطها بالغذاء الصحي والرياضة.",
    },
    secondCheck: {
      prompt: "ما الكلمة المضادة لـ «مفيدة» في سياق العادات الصحية والغذائية؟",
      options: ["سليمة", "ضارة", "قوية", "نظيفة"],
      correctIndex: 1,
      explanation:
        "عكس العادات المفيدة هو العادات الضارة (مثل السهر وكثرة السكريات).",
    },
    examTip:
      "احفظ ثلاث جمل جاهزة من الدرس 9 (ص 70–77): النوم المبكر، الغذاء المتوازن، والرياضة اليومية.",
  },
  "asl-lesson10": {
    studyListRef: "Subject 12 · ASL · Item 2 · العربية لغة الغد 4 — درس 10: أميرة البحار السبعة (p. 78–85)",
    readingMinutes: 5,
    subTopics: [
      "درس 10: أميرة البحار السبعة (ص 78–85)",
      "الشخصيات والأحداث الرئيسة ومفردات البحر والرحلة",
      "استخلاص القيم (الشجاعة، التعاون، حب الاستكشاف)",
    ],
    intuition:
      "الدرس العاشر نص قصصي مشوّق عن «أميرة البحار السبعة» — تدرّب على استخراج مَن قام بالحدث وأين وقع، ثم عبّر عن الدروس المستفادة بجمل واضحة.",
    keyTerms: [
      { term: "أميرة البحار السبعة", definition: "بطلة القصة التي تواجه تحديات البحر بشجاعة وحكمة وتعاون." },
      { term: "مفردات الرحلة البحرية", definition: "السفينة، الأمواج، الجزيرة، الشراع، البحّار، الإبحار." },
      { term: "القيمة المستفادة", definition: "الدرس التربوي من القصة كالشجاعة والثقة بالنفس وحماية البيئة البحرية." },
    ],
    doVsDont: [
      {
        dont: "الخلط بين أفعال الماضي والمضارع عند سرد أحداث القصة",
        doInstead: "استعمال الفعل الماضي للأحداث التي وقعت (أبحرت السفينةُ، اكتشفت الأميرةُ...)",
        why: "السرد القصصي يعتمد زمن الماضي الدقيق مع الفاعل الصحيح.",
      },
      {
        dont: "كتابة ترجمة إنجليزية عند سؤال «ما معنى الكلمة؟»",
        doInstead: "تفسير الكلمة أو توظيفها في جملة عربية بسيطة واضحة",
        why: "الأسئلة تقيّم القدرة على الفهم والتعبير باللغة العربية.",
      },
    ],
    quickCheck: {
      prompt: "أي جملة تصف حدثاً من قصة «أميرة البحار السبعة» بلغة عربية سليمة؟",
      options: [
        "السفينة يبحرون في البحر الكبير",
        "أبحرت السفينةُ وسط الأمواج العالية نحو الجزيرة البعيدة",
        "البحر أميرة في سفينة سبعة",
        "تذهب الأميرة أمس على القارب",
      ],
      correctIndex: 1,
      explanation:
        "فعل ماضٍ مؤنث مطابق لـ «السفينةُ» + تعبير سليم عن أحداث الدرس.",
    },
    secondCheck: {
      prompt: "ما الطريقة الصحيحة لتوظيف كلمة جديدة من ص 78–85 مثل «الشجاعة» في الامتحان؟",
      options: [
        "كتابتها مفردة على السطر",
        "إدخالها في جملة تامة مثل: واجهت الأميرةُ الصعابَ بشجاعةٍ وثقة",
        "كتابة حروفها متفرقة",
        "إضافتها بنهاية كلمة إنجليزية",
      ],
      correctIndex: 1,
      explanation:
        "التوظيف السليم يضع الكلمة في جملة مفيدة تضبط معناها وتوافق السياق.",
    },
    examTip:
      "لخّص أحداث درس 10 (ص 78–85) في أربع جمل مرتبة زمنياً: البداية، الرحلة، التحدي، النهاية.",
  },
};
