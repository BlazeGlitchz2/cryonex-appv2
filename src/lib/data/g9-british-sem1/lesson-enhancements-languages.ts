import type { LessonEnhancement } from "./lesson-enhancements-sciences";

export const LANGUAGE_ENHANCEMENTS: Record<string, LessonEnhancement> = {
  "fr-verbs-partitifs": {
    intuition:
      "In French, you don't just say 'I drink water' — you say 'I drink SOME water' (`de l'eau`), unless it's negative, when every `du / de la / des` collapses immediately to simple `de / d'`.",
    doVsDont: [
      {
        dont: "Je ne mange pas du pain",
        doInstead: "Je ne mange pas de pain (ou Je n'aime pas le pain)",
        why: "After negation (`ne...pas`), partitives change to `de`, whereas preference verbs (`aimer`) keep `le/la/les`.",
      },
      {
        dont: "Conjugate `prendre` as `il prendt` or `nous prenons` wrongly",
        doInstead: "je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent",
        why: "Double-n in `ils prennent` and single-d in `il prend` are strictly checked in 0520.",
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
    examTip:
      "Preference verbs (`aimer, adorer, préférer, détester`) ALWAYS keep definite articles `le / la / l' / les` even in negatives!",
  },
  "fr-aliments-corps": {
    intuition:
      "Saying where it hurts uses one fixed formula: `avoir mal à + body part` (`à + le = au`, `à + la = à la`, `à + les = aux`) — and never English-style `mon ventre fait mal`.",
    doVsDont: [
      {
        dont: "J'ai mal à le dos / à les yeux",
        doInstead: "J'ai mal au dos / aux yeux",
        why: "`à + le` MUST contract to `au`, and `à + les` MUST contract to `aux`.",
      },
      {
        dont: "Confuse `il faut` with conjugated infinitives (`il faut prends`)",
        doInstead: "Il faut + infinitive (`Il faut manger des légumes`)",
        why: "Wait for `il faut` → verb stays in base `-er/-ir/-re` infinitive form.",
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
      explanation: "`les yeux` is plural, so `à + les` contracts cleanly to `aux` → `J'ai mal aux yeux`.",
    },
    examTip:
      "Memorize 4 high-frequency meals/health verbs (`manger, boire, dormir, faire du sport`) for easy 80-word writing credit.",
  },
  "fr-demonstratifs": {
    intuition:
      "`Ce / cet / cette / ces` acts like pointing a finger ('this/that'): `cet` exists purely to rescue masculine words starting with a vowel or silent `h` so French flows smoothly.",
    doVsDont: [
      {
        dont: "Ce hôpital / ce ananas",
        doInstead: "Cet hôpital / cet ananas",
        why: "Masculine singular nouns starting with vowel or silent `h` require `cet`, never `ce`.",
      },
      {
        dont: "Use `ce` for plural nouns (`ce fruits`)",
        doInstead: "Use `ces` for ALL plural nouns regardless of gender (`ces fruits`, `ces pommes`)",
        why: "Plural nouns always take `ces`.",
      },
    ],
    quickCheck: {
      prompt: "Pick the correct demonstrative adjective for '_____ orange est délicieuse' (orange is feminine):",
      options: ["Ce", "Cet", "Cette", "Ces"],
      correctIndex: 2,
      explanation: "`Orange` is feminine singular, so `cette` is always used even though it starts with a vowel (`cet` is ONLY masculine).",
    },
    examTip:
      "Double-check gender before choosing `cet` vs `cette` — `cet` is strictly masculine singular before a vowel/h!",
  },
  "fr-writing-repas": {
    intuition:
      "In IGCSE French writing, hitting 3 time frames (present routine + past meal + future plan) with food connectors elevates a basic list into an A* response.",
    doVsDont: [
      {
        dont: "Write only present tense (`Je mange... Je bois...`)",
        doInstead: "Include passé composé (`Hier j'ai mangé...`) and futur proche (`Demain je vais prendre...`)",
        why: "Cambridge 0520 Communication & Quality marks require varied tenses when asked about past/future meals.",
      },
      {
        dont: "Write `c'est très bon` repeatedly",
        doInstead: "Vary opinions: `à mon avis`, `c'est savoureux`, `c'est équilibré mais trop sucré`",
        why: "Justified opinions (`parce que c'est...`) lift Language scores cleanly.",
      },
    ],
    quickCheck: {
      prompt: "Which phrase correctly expresses a past breakfast in passé composé?",
      options: [
        "Hier je mange des croissants",
        "Hier j'ai mangé des croissants",
        "Hier je vais manger des croissants",
        "Hier j'ai manger des croissants",
      ],
      correctIndex: 1,
      explanation: "`avoir` + past participle `mangé` (`j'ai mangé`) forms the correct passé composé.",
    },
    examTip:
      "Tick off every bullet prompt in the writing box and count your words (target ~90 words for 80–90 word tasks).",
  },
  "urdu-tafheem": {
    intuition:
      "تفہیم (Comprehension) tests whether you understood the passage's real meaning — write short, direct answers in your own Urdu sentences instead of copying entire lines blindly.",
    doVsDont: [
      {
        dont: "پورا پیراگراف جوں کا توں نقل کر دینا",
        doInstead: "سوال کے عین مطابق مختصر اور واضح جملہ اپنے الفاظ میں لکھیں",
        why: "Direct copying without trimming irrelevant clauses costs marks in 0539 Paper 1.",
      },
      {
        dont: "2 نمبر کے سوال میں صرف ایک نکتہ لکھنا",
        doInstead: "نمبروں کی تعداد دیکھ کر 2 الگ نکات واضح کریں",
        why: "Each mark corresponds to one distinct content point from the text.",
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
    examTip:
      "پہلے تمام سوالات پڑھیں، پھر پیراگراف میں ہر سوال کا جواب نمبر لگا کر نشان زد کریں۔",
  },
  "urdu-mazmoon": {
    intuition:
      "اچھا مضمون تین حصوں پر کھڑا ہوتا ہے: جاندار آغاز، مربوط دلائل (پیراگراف میں تقسیم)، اور بامعنی اختتام — تذکیر و تانیث اور املا کی درستگی کے ساتھ۔",
    doVsDont: [
      {
        dont: "پورا مضمون ایک ہی لمبے پیراگراف میں لکھنا",
        doInstead: "تعارف، 2–3 درمیانی پیراگراف (دلائل/مثالیں) اور اختتامی پیراگراف بنائیں",
        why: "Organization & paragraphing directly earn language structure marks in 0539.",
      },
      {
        dont: "ربط کے الفاظ کے بغیر بکھرے جملے لکھنا",
        doInstead: "چنانچہ، مزید برآں، اس کے برعکس، آخر کار جیسے ربط کے الفاظ استعمال کریں",
        why: "Cohesive linkers elevate writing fluency immediately.",
      },
    ],
    quickCheck: {
      prompt: "اردو مضمون میں بلند معیار (High Band) حاصل کرنے کے لیے کیا لازمی ہے؟",
      options: [
        "بغیر پیراگراف کے صرف مشکل الفاظ بھر دینا",
        "واضح پیراگراف، موضوع سے مطابقت، درست تذکیر و تانیث اور بامقصد اختتام",
        "صرف اشعار لکھنا",
        "الفاظ کی مقررہ حد سے دوگنا لکھنا",
      ],
      correctIndex: 1,
      explanation:
        "مربوط پیراگراف، درست گرامر اور موضوع کے تمام نکات پر توجہ سب سے زیادہ نمبر دلاتی ہے۔",
    },
    examTip:
      "آخری 5 منٹ 'نے'، 'کا/کی/کے' اور تذکیر و تانیث کی غلطیاں درست کرنے کے لیے بچا کر رکھیں۔",
  },
  "ar-reading-salman": {
    intuition:
      "نص «سلمان الفارسي رضي الله عنه» يركّز على رحلة البحث الصادق عن الحق والثبات في المشورة (حفر الخندق)؛ في الفهم الاستيعابي اربط السبب بالنتيجة واستشهد من النص بدقة.",
    doVsDont: [
      {
        dont: "ذكر أحداث خارج الدرس دون إسناد للنص",
        doInstead: "تحديد الفكرة الرئيسة والسبب الدقيق كما ورد في درس سلمان الفارسي",
        why: "أسئلة الفهم والاستيعاب تقيس الدقة في استخراج المعنى والمرادفات من السياق.",
      },
      {
        dont: "تفسير المفردة بمعنى بعيد عن سياق الجملة",
        doInstead: "الرجوع للجملة قبل الكلمة وبعدها لتحديد معناها السياقي الصحيح",
        why: "الكلمة العربية يتغيّر معناها الدقيق باختلاف سياقها.",
      },
    ],
    quickCheck: {
      prompt: "ما الفائدة الأبرز التي أشار إليها سلمان الفارسي رضي الله عنه في غزوة الأحزاب؟",
      options: [
        "بناء السفن الحربية",
        "حفر الخندق حول المدينة المنورة حمايةً للمسلمين",
        "الانسحاب إلى مكة",
        "تأجيل القتال عاماً كاملاً",
      ],
      correctIndex: 1,
      explanation:
        "أشار سلمان الفارسي رضي الله عنه بحفر الخندق في الجهة المكشوفة من المدينة، وهي خطة لم تكن معروفة لدى العرب آنذاك.",
    },
    examTip:
      "احفظ معاني المفردات والأضداد الواردة في الهامش وحلل القيم المستفادة في جملة فعلية واضحة.",
  },
  "ar-hal-tamyeez": {
    intuition:
      "الحال يجيب عن سؤال «كيف؟» ويكون نكرةً منصوبة تصف صاحبها، أما التمييز فيرفع الإبهام عن عدد أو وزن أو مساحة أو نسبة (مثل: اشتريت عشرين كتاباً، أو طاب الطالب نفساً).",
    doVsDont: [
      {
        dont: "إعراب الحال مرفوعاً أو جعله معرفة دون تأويل",
        doInstead: "الحال نكرة منصوبة دائماً وصاحبها معرفة (جاء الطالبُ مسروراً)",
        why: "القاعدة الشهيرة في الاختبارات: «الجمل وأشباه الجمل بعد المعارف أحوال» والحال المفردة نكرة منصوبة.",
      },
      {
        dont: "الخلط بين التمييز الملحوظ (محوّل عن فاعل/مفعول) والتمييز الملفوظ",
        doInstead: "تمييز العدد/الكيل/الوزن/المساحة = ملفوظ؛ تمييز النسبة بعد «ازداد/أكثر/نعم» = ملحوظ",
        why: "تحديد نوع التمييز من أبرز أسئلة المراجعة والاختبار النهائي.",
      },
    ],
    quickCheck: {
      prompt: "ما إعراب كلمة «عَلماً» في جملة: «ازدادَ الطالبُ عِلماً»؟",
      options: ["حال منصوبة", "تمييز منصوب", "مفعول به ثانٍ", "نعت منصوب"],
      correctIndex: 1,
      explanation:
        "«ازداد» فعل يدل على الزيادة و«علماً» اسم نكرة منصوب يفسّر جهة الزيادة (تمييز ملحوظ محول عن فاعل).",
    },
    examTip:
      "اختبر الجملة بأداة «كيف؟»: إذا صلحت فهي حال غالباً؛ وإذا رفعت غموضاً بعد عدد أو «أفعل التفضيل / ازداد» فهي تمييز.",
  },
  "ar-shart-tafdeel": {
    intuition:
      "أسلوب الشرط يربط سبباً بنتيجة بأداة مثل (مَنْ يزرعْ يحصدْ) فتُجزم الأفعال المضارعة، أما أسلوب التفضيل فيوازن بين شيئين على وزن «أفعل» مثل (العلمُ أنفعُ من المال).",
    doVsDont: [
      {
        dont: "إبقاء حرف العلة أو النون في فعل الشرط أو جوابه المجزوم",
        doInstead: "جزم المضارع بحذف حرف العلة (مَنْ يسعَ ينلْ) أو حذف النون في الأفعال الخمسة",
        why: "حذف حرف العلة وحذف النون في الجزم موضع اختبار دائم في الإعراب.",
      },
      {
        dont: "استخدام «أفعل» مباشرة من فعل غير ثلاثي أو يدل على لون",
        doInstead: "الإتيان بفعل مساعد + المصدر الصريح (أشدُّ حمرةً / أكثرُ اجتهاداً)",
        why: "صياغة التفضيل من غير المستوفي للشروط تتم بالمصدر الصريح بعد اسم تفضيل مساعد.",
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
        "فعل الشرط «يَسْعَ» مجزوم بحذف حرف العلة، وجواب الشرط «يَنَلْ» مجزوم بالسكون وحُذفت الألف لعدم التقاء الساكنين.",
    },
    examTip:
      "حدّد أركان الجملة في ورقة الإجابة: الأداة + فعل الشرط + جواب الشرط؛ وفي التفضيل: المفضَّل + اسم التفضيل + المفضَّل عليه.",
  },
  "ar-alif-layyinah": {
    intuition:
      "لمعرفة رسم الألف اللينة آخر الكلمة الثلاثية: حوّلها إلى المضارع أو المصدر — إن انقلبت واواً تُكتب قائمة (دعا ← يدعو)، وإن انقلبت ياءً تُكتب مقصورة (رمى ← يرمي).",
    doVsDont: [
      {
        dont: "كتابة «قضى» قائمة (قضا) أو «سما» مقصورة (سمى)",
        doInstead: "قضى ← يقضي (ياء = مقصورة ى)؛ سما ← يسمو (واو = قائمة ا)",
        why: "ردّ الفعل الثلاثي لمضارعه يكشف أصل الألف في ثانية واحدة.",
      },
      {
        dont: "كتابة ألف «يحيا» الفعلية مقصورة مثل الاسم «يحيى»",
        doInstead: "الفعل «يحيا» والاسم غير الثلاثي المسبوق بياء «دنيا / هدايا» تُكتب قائمة ا",
        why: "ما زاد على ثلاثة أحرف تُرسم ألفه مقصورةً (مصطفى) إلا إذا سُبقت بياء فتُكتب قائمة (دنيا).",
      },
    ],
    quickCheck: {
      prompt: "لماذا كُتبت الألف اللينة في كلمة «عُلا» قائمةً بينما كُتبت في «مُستشفى» مقصورة؟",
      options: [
        "لأنها أسماء غير عربية",
        "«عُلا» ثلاثي أصل ألفه واو (علو)، و«مستشفى» غير ثلاثي لم تُسبق ألفه بياء",
        "لأن الحرف الأول مضموم فقط",
        "كلاهما يجوز كتابته بأي شكل",
      ],
      correctIndex: 1,
      explanation:
        "في الثلاثي نردها للأصل (علا/علو ← قائمة)، وفي غير الثلاثي تُرسم مقصورةً ما لم تُسبق بياء.",
    },
    examTip:
      "تذكّر الاستثناء في غير الثلاثي: قبل الألف ياء = قائمة (`دنيا، هدايا`)، عدا اسم العلم `يحيى` للتفريق بينه وبين الفعل `يحيا`.",
  },
  "ar-tabeer": {
    intuition:
      "التعبير الإبداعي أو التلخيص الموفق يقوم على فكرة محورية واضحة، وتسلسل منطقي (مقدمة + عرض + خاتمة)، وعلامات ترقيم دقيقة وخلوٍّ من الأخطاء الإملائية.",
    doVsDont: [
      {
        dont: "تعبئة الصفحة بأسطر طويلة دون فواصل أو علامات ترقيم",
        doInstead: "تقسيم الموضوع إلى فقرات مع الفاصلة والنقطة وعلامات الاستفهام والتعجب",
        why: "تنظيم الفقرات وعلامات الترقيم لها درجات مخصصة في سلم التصحيح.",
      },
      {
        dont: "تكرار نفس المعنى في جمل متعددة لإطالة النص",
        doInstead: "توظيف شاهد قرآني أو حديث أو مثل عربي مع ربط كل فقرة بالفكرة العامة",
        why: "الاستشهاد والتنويع الأسلوبي يرفعان درجة الأسلوب وجودة التعبير.",
      },
    ],
    quickCheck: {
      prompt: "ما العنصر الأهم عند كتابة التلخيص في الاختبار؟",
      options: [
        "نقل الجملة الأولى والأخيرة فقط حرفياً",
        "حذف التفاصيل الثانوية والاحتفاظ بالأفكار الرئيسة بأسلوبك وبنحو ثلث الحجم",
        "إضافة أمثلة جديدة من عندك غير موجودة في النص",
        "تغيير فكرة الكاتب الأصلية",
      ],
      correctIndex: 1,
      explanation:
        "التلخيص الجيد يحافظ على الأفكار الأساس للنص الأصلي دون أمثلة متكررة وبأسلوب واضح موجز.",
    },
    examTip:
      "خصّص دقيقتين لوضع مخطط سريع (3 أفكار رئيسة + شاهد مناسب) قبل البدء بالكتابة.",
  },
  "asl-lesson9": {
    intuition:
      "في الدرس التاسع من كتاب «لغة الغد 4»، ركّز على فهم المقروء والربط بين المفردات اليومية وبناء جمل اسمية وفعلية سليمة بدون أخطاء في الضمائر.",
    doVsDont: [
      {
        dont: "نسيان التطابق في التذكير والتأنيث بين المبتدأ والخبر أو الصفة والموصوف",
        doInstead: "مراجعة كل جملة للتأكد من تطابق المفرد/الجمع والمذكر/المؤنث",
        why: "المطابقة النحوية هي المعيار الأساس في تقييم متعلمي العربية كلغة ثانية.",
      },
      {
        dont: "الرد بكلمة واحدة في أسئلة الاستيعاب",
        doInstead: "الإجابة بجملة عربية تامة المعنى واضحة العناصر",
        why: "الجملة التامة تثبت الفهم واستخدام المفردات معاً.",
      },
    ],
    quickCheck: {
      prompt: "ما الطريقة الصحيحة للإجابة عن سؤال استيعاب في مادة ASL؟",
      options: [
        "كتابة رقم السطر فقط",
        "الإجابة بجملة كاملة مفيدة مستندة إلى النص",
        "كتابة الترجمة الإنجليزية فقط",
        "ترك الفراغ بدون إجابة",
      ],
      correctIndex: 1,
      explanation:
        "الجملة الكاملة الصحيحة لغوياً هي التي تمنح الدرجة الكاملة في الفهم والتعبير.",
    },
    examTip:
      "راجع كلمات الدرس التاسع في «لغة الغد 4» واكتب لكل مفردة جديدة جملة من إنشائك قبل الامتحان.",
  },
  "asl-lesson10": {
    intuition:
      "الدرس العاشر يدمج قراءة النص التطبيقي مع استخلاص الأفكار والردود التواصلية الصحيحة وتوظيف الروابط الزمنية والسببية في التعبير.",
    doVsDont: [
      {
        dont: "استخدام أفعال مضارعة دون تحديد زمن الجملة عند سرد حدث ماضٍ",
        doInstead: "توظيف الفعل الماضي أو أداة الاستقبال المناسبة لزمن الجملة",
        why: "تحديد الزمن بوضوح يرفع دقة القواعد في الكتابة.",
      },
      {
        dont: "إهمال حروف الجر الملازمة للأفعال (يذهب إلى، يبحث عن)",
        doInstead: "حفظ الفعل مع حرف الجر المصاحب له",
        why: "تغيّر حرف الجر يغيّر المعنى أو يضعف صحة التركيب.",
      },
    ],
    quickCheck: {
      prompt: "أي تركيب صحيح باستخدام حرف الجر المناسب؟",
      options: [
        "أبحث في كتابي الضائع",
        "أبحث عن كتابي الضائع",
        "أبحث إلى كتابي الضائع",
        "أبحث من كتابي الضائع",
      ],
      correctIndex: 1,
      explanation: "الفعل «بحث» يتعدّى بمعنى التفتيش بحرف الجر «عن» (`بحث عن`).",
    },
    examTip:
      "تدرّب على كتابة فقرة من 5 أسطر تلخص الدرس العاشر باستخدام: أولاً، ثم، لأن، وأخيراً.",
  },
};
