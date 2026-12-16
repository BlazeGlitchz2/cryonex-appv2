/** A concrete starting point for each chapter. The full curriculum stays in the study notes. */
type FirstStep = {
  title: string;
  idea: string;
  example: string;
  prompt: string;
  compare: string;
};

const step = (title: string, idea: string, example: string, prompt: string, compare: string): FirstStep =>
  ({ title, idea, example, prompt, compare });

export const FIRST_STEPS: Record<string, FirstStep> = {
  "phys-ch4-moments": step(
    "Why is the handle far from the hinge?",
    "A push turns a door more easily when you push farther from the hinge. The turning effect is called a moment.",
    "Push at right angles with 10 N. At 0.2 m from the hinge, the moment is 10 × 0.2 = 2 N m. At 0.8 m, it’s 8 N m. Same push, four times the turning effect.",
    "A 12 N push acts at right angles 0.50 m from a hinge. What moment does it produce?",
    "12 N × 0.50 m = 6.0 N m. Use the perpendicular distance from the pivot to the force’s line of action."
  ),
  "phys-ch5-matter": step(
    "How much did the spring stretch?",
    "Extension is the extra length. Subtract the spring’s length before you hung the weight.",
    "A spring grows from 12 cm to 15 cm. Its extension is 3 cm, or 0.03 m. With a 6 N pull, its stiffness is 6 ÷ 0.03 = 200 N/m.",
    "A 10 cm spring measures 13 cm with a 4 N pull. If you raise the pull to 8 N and stay in the proportional range, what is the new length?",
    "16 cm. The original extension was 13 − 10 = 3 cm. At twice the force it doubles to 6 cm, added to the original 10 cm."
  ),
  "phys-ch6-energy": step(
    "Where does a falling ball’s energy go?",
    "As the ball loses height, its gravitational energy falls and its movement energy rises.",
    "If it loses 50 J and gains 45 J of kinetic energy, 5 J went elsewhere, for instance into heating the air.",
    "A falling object loses 60 J of gravitational energy and gains 42 J of kinetic energy. What percentage became kinetic energy?",
    "42 ÷ 60 × 100 = 70%. Compare the gain in kinetic energy with the total gravitational energy lost."
  ),
  "phys-ch7-resources": step(
    "Can a wind turbine run on sunlight?",
    "Sunlight heats Earth unevenly. The resulting air movement can turn a turbine, even after sunset.",
    "Wind is renewed on a short timescale. Coal also stores energy that once came from sunlight, but replacing coal takes millions of years.",
    "Why is coal classed as non-renewable?",
    "We use it much faster than it forms. The important distinction is how quickly the supply returns."
  ),
  "phys-ch8-workpower": step(
    "Same stairs. Why is running harder?",
    "Climbing the same height takes the same work against gravity. Doing it faster takes more power.",
    "A 500 N person climbs 3 m. That’s 500 × 3 = 1,500 J of work. In 5 s, the average power is 1,500 ÷ 5 = 300 W.",
    "A person weighing 450 N climbs through a vertical height of 4 m in 10 s. What is the average power against gravity?",
    "180 W. The work is 450 × 4 = 1,800 J. Divide by 10 s to find the average power."
  ),
  "bio-ch4-molecules": step(
    "What turned the iodine blue-black?",
    "A food test looks for a particular substance. Iodine changes colour when starch is present.",
    "On potato, brown iodine turns blue-black. On a glucose solution it stays brown, even though glucose is also a carbohydrate.",
    "Does brown iodine prove there’s no sugar?",
    "No. It tells you no starch was detected. A reducing sugar such as glucose needs a different test."
  ),
  "bio-ch5-enzymes": step(
    "Why can too much heat slow a reaction?",
    "An enzyme has a small region called the active site. The right molecule fits there so the reaction can happen.",
    "Warming can increase collisions. Too much heat changes the active site’s shape, so fewer molecules fit. The enzyme has denatured.",
    "Would cooling always restore a denatured enzyme? Why?",
    "No. The change in shape can be permanent. Being too cold usually just slows collisions."
  ),
  "bio-ch6-plant": step(
    "Why didn’t a brighter lamp help?",
    "A plant needs light, water and carbon dioxide to make sugars. Whichever supply holds the rate back is the limiting factor.",
    "A pond plant stops producing extra oxygen when the lamp gets closer. More light alone no longer speeds up photosynthesis.",
    "A pond plant’s photosynthesis rate levels off as you increase the light. What could you change next, keeping light and temperature constant?",
    "Try increasing carbon dioxide at the same temperature. If the rate rises, carbon dioxide was limiting it."
  ),
  "bio-ch7-human": step(
    "How does lunch reach your blood?",
    "Digestion breaks big molecules into small ones. Absorption moves the small molecules through the gut wall.",
    "Enzymes break starch down into sugars. Glucose passes through the thin surface of a villus into nearby blood capillaries.",
    "Why are there so many tiny villi?",
    "Together they give a large surface area, so more nutrients can cross the gut wall at once."
  ),
  "chem-ch3-bonding": step(
    "Why does salt conduct when melted?",
    "An electrical current needs moving charges. Solid salt has charged particles, but they’re locked in position.",
    "Sodium loses an electron and chlorine gains it. The opposite ions attract in a lattice. Melting lets the ions move.",
    "What carries charge through molten salt?",
    "Mobile positive and negative ions. In a metal the moving charges would be electrons."
  ),
  "chem-ch4-formulae": step(
    "How many ions make a neutral formula?",
    "Add the charges. The smallest whole-number ratio that gives zero tells you the formula.",
    "One Mg²⁺ needs two Cl⁻. The charges add to +2 − 1 − 1 = 0, so magnesium chloride is MgCl₂.",
    "What ratio of Al³⁺ to O²⁻ makes zero charge?",
    "2 to 3. Two aluminium ions give +6 and three oxide ions give −6, so the formula is Al₂O₃."
  ),
  "chem-ch5-calc": step(
    "How do you count particles with a balance?",
    "A mole is a fixed number of particles. Molar mass tells you what one mole weighs in grams.",
    "Water has a molar mass of 18 g/mol. A 36 g sample contains 36 ÷ 18 = 2 mol of water.",
    "You have 27 g of water. Water’s molar mass is 18 g/mol. How many moles do you have?",
    "27 ÷ 18 = 1.5 mol. That is one full mole (18 g) plus half a mole (9 g)."
  ),
  "comb-p2-work": step(
    "Can a strong push do no work?",
    "A force transfers energy by doing work when an object moves in the force’s direction.",
    "Push a box with 20 N for 3 m along the floor and you do 60 J of work. Push a wall that doesn’t move and you do no mechanical work on it.",
    "A 24 N force moves a box 5 m in the direction of the force in 6 s. What average power does the force deliver?",
    "24 × 5 = 120 J of work. Divide by 6 s to get 20 W. Power is energy transferred each second."
  ),
  "comb-b45-bio": step(
    "Why can a hot greenhouse slow growth?",
    "Enzymes control reactions in photosynthesis. Higher temperature helps only up to a point.",
    "A mild rise speeds up collisions. At high temperatures an enzyme’s active site can change shape, and the rate drops.",
    "At a good temperature, what else can limit photosynthesis?",
    "For example, little light or too little carbon dioxide. Both are needed to make sugars."
  ),
  "comb-c34-chem": step(
    "Which way do ions move?",
    "Opposite charges attract. During electrolysis, positive ions travel to the negative electrode, called the cathode.",
    "In molten lead bromide, a lead ion takes two electrons at the cathode: Pb²⁺ + 2e⁻ → Pb. Two negative charges cancel its +2 charge.",
    "How many electrons would one Na⁺ ion gain to become neutral?",
    "One electron. Gaining electrons is called reduction."
  ),
  "math-ch3-angles": step(
    "What stays the same when a line crosses parallel lines?",
    "Look at both crossings. Angles in the same relative corner are corresponding angles, and they’re equal.",
    "The top-right angle at the first crossing is 65°. The top-right angle at the second crossing is also 65°.",
    "An angle is 58°. Its neighbour forms a straight line with it. How large is the neighbouring angle?",
    "180° − 58° = 122°. Neighbours on a straight line add to 180°."
  ),
  "math-ch3-circles": step(
    "How much of a circle is one slice?",
    "The angle at the centre tells you the fraction of the whole circle. Divide that angle by 360°.",
    "A 90° slice is one quarter. If the whole rim measures 40 cm, the curved edge of the slice is 10 cm.",
    "A circle has a circumference of 36 cm. How long is an arc that spans 180°?",
    "18 cm. 180° is half a turn. Only include the two radii if you need the sector’s entire perimeter."
  ),
  "math-ch5-fractions": step(
    "What was the price before the sale?",
    "After a 20% discount you pay 80% of the original. Start by naming what the new number represents.",
    "You pay 80 riyals. That’s 0.8 of the original price, so the original was 80 ÷ 0.8 = 100 riyals.",
    "A shirt costs 60 riyals after 25% off. What did it cost before?",
    "You paid 75%. Divide 60 by 0.75 to get 80 riyals. Check: a quarter of 80 is 20."
  ),
  "math-ch5-stdform": step(
    "Which way should the power of ten go?",
    "The first number must be at least 1 but less than 10. The power of ten tells you how to move the decimal point.",
    "0.0042 = 4.2 × 10⁻³. Start at 4.2 and move the point three places left to get the original number.",
    "Write 42,000 in standard form.",
    "4.2 × 10⁴. Move four places right to recover 42,000, so the power is positive."
  ),
  "eng-reading": step(
    "What did the writer leave unsaid?",
    "Spot what the text actually says. Then explain what that detail suggests. The second part is an inference.",
    "“Mina checked the clock for the fifth time.” We know she looked repeatedly. She may be worried about being late.",
    "“He folded the results slip without reading it.” What might he feel, and which words suggest it?",
    "He may fear bad news. “Without reading it” shows that he avoids finding out. A different inference can work if the words support it."
  ),
  "eng-vocab": step(
    "Would a different word change the mood?",
    "Two words can mean nearly the same thing but carry different feelings. That extra feeling is the connotation.",
    "“Slim” and “scrawny” both describe someone thin. “Scrawny” sounds critical and suggests a lack of strength.",
    "How does “stormed out” change “walked out”?",
    "It adds anger and force to the movement. Name the feeling and explain what the person does differently."
  ),
  "eng-figurative": step(
    "What picture does the phrase create?",
    "Show how the image changes what you imagine. Naming the technique is only the start.",
    "“The fog swallowed the street.” The fog seems alive, like a creature that can make a whole road disappear.",
    "What does “the tired bus coughed” suggest?",
    "The bus seems old and unwell. “Coughed” makes its engine sound uneven and unreliable."
  ),
  "eng-grammar": step(
    "Who’s doing the action?",
    "The subject after an opening phrase should be the one doing that action.",
    "“Running for the bus, my bag split.” The bag wasn’t running. Try “As I ran for the bus, my bag split.”",
    "Fix “Walking home, the rain started.”",
    "“As I walked home, the rain started.” Now the reader knows who was walking."
  ),
  "eng-writing": step(
    "Who will read your message?",
    "Pick the person and the reason you’re writing. That tells you how formal to sound.",
    "To a friend: “Can you send me the notes?” To a teacher: “Could you please share the notes from Tuesday’s lesson?”",
    "Ask a teacher for an extra day and say why.",
    "“I missed yesterday’s lesson because I was ill. Could I hand in the report on Friday instead?” Give a reason and a specific request."
  ),
  "ict-ch4-networks": step(
    "What keeps a message private?",
    "Authentication checks who you are. Encryption makes the contents unreadable without the right key.",
    "Signing in proves your identity to your school portal. The encrypted connection protects the message while it travels.",
    "Which part checks your identity?",
    "Authentication. A password or an approved sign-in code is evidence that it’s you."
  ),
  "ict-ch5-micro": step(
    "How does the air conditioner know when to stop?",
    "A sensor takes a reading. A processor compares it with the target, sends a command and checks again.",
    "The target is 23°C. At 27°C the processor switches cooling on. When the room reaches the target it tells the unit to stop cooling.",
    "Which part measures the room temperature?",
    "The temperature sensor. The processor uses its reading to make the decision."
  ),
  "ict-ch18-db": step(
    "What if two students have the same name?",
    "A primary key identifies a single record. It must be unique and cannot be empty.",
    "Two students named Ali can have different IDs. A results table can store the matching student ID to link each score to the right Ali.",
    "Why is a birth date a bad primary key?",
    "Two students may share a birthday. A unique student ID avoids that ambiguity."
  ),
  "bus-ch4-objectives": step(
    "Why can a good decision upset someone?",
    "People affected by a business are its stakeholders. They don’t always want the same outcome.",
    "A shop raises prices. Owners may hope for higher profit, while customers want affordable products.",
    "Why might raising the price fail to increase profit?",
    "Customers may switch shops. Fewer sales can outweigh the extra profit per item."
  ),
  "bus-ch5-hrm": step(
    "Promote someone or hire from outside?",
    "Internal recruitment chooses someone already employed. External recruitment widens the pool of candidates.",
    "A café needs a manager tomorrow. An experienced team member already knows its staff, menu and routines.",
    "When would looking outside the café make sense?",
    "If nobody on the team has the skill needed, an outside candidate could bring it, even if hiring takes longer."
  ),
  "bus-ch6-org": step(
    "How many people report to one manager?",
    "The number of people reporting directly to a manager is their span of control.",
    "Three supervisors report to a manager. Each supervisor leads four staff. The manager’s span is three, even with twelve other workers below.",
    "What’s each supervisor’s span?",
    "Four. Count only the people who report directly to that supervisor."
  ),
  "fr-verbs-partitifs": step(
    "How do you say “some” in French?",
    "For an unspecified amount, choose du, de la or de l’ to fit the noun.",
    "Je mange du pain. Je mange de la soupe. Before a vowel, use de l’: Je bois de l’eau.",
    "Fill the gap: Je mange ___ fromage.",
    "Du fromage. Fromage is masculine singular and starts with a consonant sound."
  ),
  "fr-aliments-corps": step(
    "How do you say where it hurts?",
    "Start with j’ai mal. The word that follows depends on the body part.",
    "La tête gives j’ai mal à la tête. Le dos gives j’ai mal au dos because à + le becomes au.",
    "How would you say “My feet hurt” using les pieds?",
    "J’ai mal aux pieds. À + les becomes aux."
  ),
  "fr-demonstratifs": step(
    "When does ce become cet?",
    "For a masculine singular noun, use cet before a vowel sound or silent h. Use cette for a feminine singular noun.",
    "Ce livre, cet ami, cette amie. The last two sound the same but their spelling follows the noun’s gender.",
    "Which word goes before the plural noun livres?",
    "Ces livres. Use ces for plural nouns of either gender."
  ),
  "fr-writing-repas": step(
    "How do you turn a food list into a short paragraph?",
    "Anchor each sentence to a meal. Add what you eat, what you drink and one reason.",
    "Au petit déjeuner, je mange du pain et je bois du lait parce que j’aime ça.",
    "Write one sentence about lunch with je mange and je bois.",
    "For example: Au déjeuner, je mange du riz et je bois de l’eau. Check the article before each food or drink."
  ),
  "urdu-tafheem": step(
    "جواب کا ثبوت کہاں ہے؟",
    "پہلے سوال میں اہم لفظ تلاش کریں۔ پھر عبارت میں وہ جملہ ڈھونڈیں جو اس کا جواب دیتا ہے۔",
    "«علی بارش کی وجہ سے گھر پر رہا۔» اگر سوال ہو کہ علی گھر پر کیوں رہا، تو وجہ بتائیں: بارش ہو رہی تھی۔",
    "«سارہ جلدی نکلی تاکہ بس نہ چھوٹے۔» سارہ جلدی کیوں نکلی؟",
    "سارہ وقت پر بس پکڑنا چاہتی تھی۔ وجہ اپنے الفاظ میں لکھی گئی ہے۔"
  ),
  "urdu-mazmoon": step(
    "ایک پیراگراف میں کیا لکھیں؟",
    "ایک خیال پیش کریں، اس کی وجہ بتائیں، پھر مثال دیں۔",
    "«مطالعہ مفید ہے۔ اس سے نئے الفاظ سیکھنے کو ملتے ہیں۔ کل میں نے کہانی سے تین نئے الفاظ سیکھے۔»",
    "کھیل کا ایک فائدہ اور اس کی ایک مثال لکھیں۔",
    "مثلاً: کھیل سے مل جل کر کام کرنا آتا ہے۔ فٹ بال میں کھلاڑی ایک دوسرے کو پاس دیتے ہیں۔"
  ),
  "ar-reading-salman": step(
    "كيف أثبت صفة من النص؟",
    "اختر صفة ثم ابحث عن فعل يدل عليها. الفعل هو دليلك.",
    "في جملة «استمع القائد إلى آراء الجميع قبل أن يقرّر» نفهم أنه يتأنّى؛ لأنه استمع أولًا ثم اتخذ القرار.",
    "«حسم القائد الخلاف بعد أن تحقّق من الوقائع». ما الصفة التي يدل عليها الفعل حسم؟",
    "الحزم. الدليل أنه أنهى الخلاف باتخاذ قرار بعد التحقّق."
  ),
  "ar-hal-tamyeez": step(
    "كيف أفرّق بين الحال والتمييز؟",
    "الحال يصف الهيئة وقت الفعل، والتمييز يوضّح شيئًا مبهمًا قبله.",
    "«عاد الطالب مبتسمًا». كيف عاد؟ مبتسمًا، فهي حال. «اشتريت عشرين كتابًا». عشرين ماذا؟ كتابًا، فهي تمييز.",
    "في «دخل اللاعب مسرعًا»، ما إعراب مسرعًا؟ ولماذا؟",
    "حال منصوبة بالفتحة؛ لأنها تبيّن هيئة اللاعب عند دخوله."
  ),
  "ar-shart-tafdeel": step(
    "هل الجملة تربط حدثين أم تقارن بين شيئين؟",
    "الشرط يربط النتيجة بتحقّق أمر. والتفضيل يبيّن أن شيئًا زاد على آخر في صفة.",
    "«إن تجتهدْ تنجحْ» أسلوب شرط. «خالد أسرع من زيد» أسلوب تفضيل في السرعة.",
    "حدّد جواب الشرط في «إن تزرعْ تحصدْ».",
    "تحصدْ. الحصاد هو النتيجة المرتبطة بالزراعة."
  ),
  "ar-alif-layyinah": step(
    "متى أكتب الألف الأخيرة ا ومتى أكتبها ى؟",
    "في الفعل غير الثلاثي، انظر إلى الحرف قبل الألف اللينة. إذا كان ياءً فاكتب ا، وإلا فاكتب ى.",
    "«أحيا» قبل الألف ياء. أمّا «اهتدى» فقبل الألف دال، لذا نكتبها مقصورة.",
    "اختر الصواب: استدعا أم استدعى؟",
    "استدعى. الفعل غير ثلاثي والحرف قبل الألف عين، لا ياء."
  ),
  "ar-tabeer": step(
    "كيف أبدأ قصة قصيرة؟",
    "ضع الشخصية في مكان محدّد واجعلها تواجه مشكلة. هكذا يعرف القارئ ما الذي ينتظره.",
    "«عند باب المدرسة بحث سامي عن مفتاح البيت، فلم يجده». عرفنا الشخصية والمكان والمشكلة في جملة واحدة.",
    "اكتب جملة تفتح القصة باكتشاف مفاجئ.",
    "مثلًا: «حين فتح فهد حقيبته في الحافلة وجد فيها دفترًا يحمل اسمًا غير اسمه». ماذا سيفعل الآن؟"
  ),
  "asl-lesson9": step(
    "كيف أصف عادة صحية؟",
    "اذكر ما تفعله ومتى تفعله، ثم أضف الفائدة.",
    "«أمشي كل مساء لأحافظ على نشاطي». الفعل أمشي، والوقت كل مساء، والفائدة المحافظة على النشاط.",
    "اكتب جملة عن عادة نوم مفيدة وسببها.",
    "مثال: أنام مبكرًا كل ليلة لأستيقظ نشيطًا."
  ),
  "asl-lesson10": step(
    "كيف أرتّب أحداث القصة؟",
    "ابدأ بمن فعل ماذا، ثم اذكر المشكلة، وبعدها ما حدث لحلّها.",
    "في مثال من خيالنا: أبحرت فتاة، ثم ضاعت بوصلتها، فاستعانت بالنجوم لمعرفة الطريق.",
    "ما المشكلة في المثال السابق؟ وما الحل؟",
    "المشكلة ضياع البوصلة، والحل الاستعانة بالنجوم. جرّب الآن الترتيب نفسه مع قصة الدرس."
  ),
};
