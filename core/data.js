// =====================================================
// data.js — كل داتا الموقع في مكان واحد
// عشان تضيف تمرين أو مدرب أو مقال جديد، ضيفه هنا بس
// =====================================================

// ---------- الباقات ----------
const PLANS = [
  {
    id: "basic",
    name: "أساسي",
    price: 500,
    months: 1,
    duration: "شهر",
    icon: "bi-lightning",
    features: ["دخول الجيم في أي وقت", "استخدام كل الأجهزة", "خزانة ملابس"],
    missing: ["مدرب خاص", "نظام غذائي", "ساونا وجاكوزي"],
    popular: false
  },
  {
    id: "premium",
    name: "مميز",
    price: 1300,
    months: 3,
    duration: "3 شهور",
    icon: "bi-fire",
    features: ["دخول الجيم في أي وقت", "استخدام كل الأجهزة", "خزانة ملابس", "4 سيشنات مع مدرب خاص", "نظام غذائي"],
    missing: ["ساونا وجاكوزي"],
    popular: true
  },
  {
    id: "vip",
    name: "VIP",
    price: 4500,
    months: 12,
    duration: "سنة",
    icon: "bi-trophy",
    features: ["دخول الجيم في أي وقت", "استخدام كل الأجهزة", "خزانة ملابس", "مدرب خاص طول السنة", "نظام غذائي متابَع", "ساونا وجاكوزي"],
    missing: [],
    popular: false
  }
];

// ---------- المدربين ----------
const TRAINERS = [
  { id: 1, name: "كابتن عمر خالد", specialty: "كمال أجسام", image: "../assets/images/trainers/trainer1.svg", experience: 8,
    bio: "بطل الجمهورية في كمال الأجسام سابقًا، متخصص في بناء العضلات وزيادة القوة." },
  { id: 2, name: "كابتن سارة أحمد", specialty: "يوجا ومرونة", image: "../assets/images/trainers/trainer2.svg", experience: 6,
    bio: "مدربة يوجا معتمدة دوليًا، بتساعدك تحسّن مرونتك وتقلل التوتر." },
  { id: 3, name: "كابتن محمود علي", specialty: "كروس فيت", image: "../assets/images/trainers/trainer3.svg", experience: 5,
    bio: "متخصص في تمارين الكروس فيت والتحمل العالي وحرق الدهون." },
  { id: 4, name: "كابتن نور حسن", specialty: "كارديو وتخسيس", image: "../assets/images/trainers/trainer4.svg", experience: 7,
    bio: "خبرة 7 سنين في برامج التخسيس وتمارين الكارديو مع متابعة غذائية." }
];

// ---------- المقالات ----------
const ARTICLES = [
  {
    id: 1,
    title: "إزاي تبدأ في الجيم لو أول مرة",
    category: "للمبتدئين",
    date: "2026-11-20",
    summary: "خطوات بسيطة تخليك تبدأ صح من غير إصابات ولا إحباط في أول شهر.",
    content: [
      "أول يوم في الجيم ممكن يكون محيّر شوية، أجهزة كتير وناس بتتمرن بأوزان تقيلة. متقلقش، كل اللي هناك بدأوا زيك بالظبط.",
      "ابدأ بـ 3 أيام في الأسبوع بس، وخلّي بين كل يوم تمرين ويوم راحة. جسمك محتاج وقت يتعود ويبني عضلات.",
      "اتعلم الحركة الصح الأول بوزن خفيف، وبعدين زوّد الوزن تدريجيًا. الأداء الغلط بوزن تقيل هو أسرع طريق للإصابة.",
      "متنساش الإحماء 5 لـ 10 دقايق قبل التمرين، والإطالة بعده. والأهم: الاستمرارية أهم من الشدة."
    ]
  },
  {
    id: 2,
    title: "أهمية البروتين لبناء العضل",
    category: "تغذية",
    date: "2026-11-25",
    summary: "ليه البروتين مهم، ومحتاج منه قد إيه، وتجيبه منين من أكل عادي.",
    content: [
      "البروتين هو المادة الخام اللي جسمك بيبني بيها العضلات ويصلّح الألياف اللي بتتقطع أثناء التمرين.",
      "الشخص اللي بيتمرن بانتظام محتاج تقريبًا من 1.6 لـ 2 جرام بروتين لكل كيلو من وزنه في اليوم.",
      "مصادر البروتين متوفرة وسهلة: البيض، الفراخ، التونة، اللحمة، العدس، الفول، الزبادي والجبن القريش.",
      "وزّع البروتين على وجباتك طول اليوم بدل ما تاخده كله في وجبة واحدة، عشان جسمك يستفيد منه أكتر."
    ]
  },
  {
    id: 3,
    title: "تمارين البيت من غير أدوات",
    category: "تمارين",
    date: "2026-12-01",
    summary: "مش لازم جيم عشان تتمرن، دي تمارين تعملها في أوضتك.",
    content: [
      "وزن جسمك لوحده كفاية جدًا عشان تبني قوة ولياقة كويسة، خصوصًا في الأول.",
      "جرّب الدايرة دي: 15 Squat، بعدها 10 Push Ups، بعدها 20 Lunges، بعدها Plank لمدة 30 ثانية. كرّرها 3 مرات.",
      "استريح دقيقة بين كل دايرة والتانية، ولما تحس إنها بقت سهلة زوّد عدد التكرارات أو الدواير.",
      "التمرين ده ممكن تعمله في 20 دقيقة بس، يعني مفيش حجة إنك مش لاقي وقت!"
    ]
  },
  {
    id: 4,
    title: "النوم سلاحك السري",
    category: "صحة عامة",
    date: "2026-12-05",
    summary: "العضلات مبتتبنيش في الجيم، بتتبني وانت نايم. اعرف إزاي.",
    content: [
      "أثناء النوم العميق جسمك بيفرز هرمون النمو اللي بيصلّح العضلات ويبنيها.",
      "قلة النوم بتزوّد هرمون الكورتيزول اللي بيكسّر العضل وبيزوّد تخزين الدهون في البطن.",
      "حاول تنام من 7 لـ 9 ساعات كل يوم، وفي مواعيد ثابتة على قد ما تقدر.",
      "ابعد عن الموبايل قبل النوم بنص ساعة، واتجنب الكافيين بعد العصر."
    ]
  }
];

// ---------- العضلات (للفلترة) ----------
const MUSCLES = {
  all:       { label: "الكل",   icon: "bi-grid" },
  chest:     { label: "صدر",    icon: "bi-shield" },
  back:      { label: "ضهر",    icon: "bi-arrow-left-right" },
  legs:      { label: "رجل",    icon: "bi-person-walking" },
  shoulders: { label: "أكتاف",  icon: "bi-triangle" },
  arms:      { label: "دراع",   icon: "bi-hand-index-thumb" },
  abs:       { label: "بطن",    icon: "bi-grid-3x3" },
  cardio:    { label: "كارديو", icon: "bi-heart-pulse" }
};

// ---------- المستويات ----------
// sets: عدد التكرارات الافتراضي لكل مستوى
const LEVELS = {
  beginner:     { label: "مبتدئ", sets: "3 × 10", rest: "90 ثانية" },
  intermediate: { label: "متوسط", sets: "4 × 12", rest: "60 ثانية" },
  advanced:     { label: "محترف", sets: "5 × 15", rest: "45 ثانية" }
};

// ---------- التمارين ----------
// كل تمرين ليه GIF بيوضح الحركة في assets/images/exercises
// الصور من Free Exercise DB (ملكية عامة - Public Domain)
// amount (اختياري): لو التمرين بالوقت مش بالعدّات
const EXERCISES = [
  { id: "bench-press", name: "Bench Press", nameAr: "بنش برس", muscle: "chest",
    image: "../assets/images/exercises/bench-press.gif",
    tip: "متقوّسش ضهرك جامد، وخلّي حد يسندلك لو بتشيل وزن تقيل." },
  { id: "push-ups", name: "Push Ups", nameAr: "ضغط", muscle: "chest",
    image: "../assets/images/exercises/push-ups.gif",
    tip: "لو صعب عليك، ابدأ على ركبك لحد ما تقوى." },
  { id: "dips", name: "Dips", nameAr: "متوازي", muscle: "arms",
    image: "../assets/images/exercises/dips.gif",
    tip: "خلّي جسمك مفرود لو عايز تركّز على التراي، ومايل لقدام لو عايز تركّز على الصدر." },
  { id: "pull-ups", name: "Pull Ups", nameAr: "عقلة", muscle: "back",
    image: "../assets/images/exercises/pull-ups.gif",
    tip: "لو مش قادر تعمل ولا عدّة، استخدم جهاز Assisted Pull Up أو أستك مساعد." },
  { id: "barbell-row", name: "Barbell Row", nameAr: "سحب بالبار", muscle: "back",
    image: "../assets/images/exercises/barbell-row.gif",
    tip: "ضهرك لازم يفضل مفرود طول الوقت، متقوّسهوش." },
  { id: "biceps-curl", name: "Biceps Curl", nameAr: "باي بالدمبل", muscle: "arms",
    image: "../assets/images/exercises/biceps-curl.gif",
    tip: "متمرجحش جسمك عشان ترفع الوزن، ده معناه إن الوزن تقيل عليك." },
  { id: "squat", name: "Squat", nameAr: "سكوات", muscle: "legs",
    image: "../assets/images/exercises/squat.gif",
    tip: "ركبتك متدخلش لجوه، وخليها في نفس اتجاه صوابعك." },
  { id: "lunges", name: "Lunges", nameAr: "طعن", muscle: "legs",
    image: "../assets/images/exercises/lunges.gif",
    tip: "الركبة اللي قدام متعدّيش صوابع رجلك." },
  { id: "leg-press", name: "Leg Press", nameAr: "دفع رجل", muscle: "legs",
    image: "../assets/images/exercises/leg-press.gif",
    tip: "أوعى تقفل ركبتك على الآخر وانت فوق، ده خطر عليها." },
  { id: "shoulder-press", name: "Shoulder Press", nameAr: "ضغط أكتاف", muscle: "shoulders",
    image: "../assets/images/exercises/shoulder-press.gif",
    tip: "شد عضلات بطنك عشان تحمي أسفل ضهرك." },
  { id: "lateral-raise", name: "Lateral Raise", nameAr: "رفرفة جانبي", muscle: "shoulders",
    image: "../assets/images/exercises/lateral-raise.gif",
    tip: "استخدم وزن خفيف، التمرين ده بيعتمد على التحكم مش الوزن." },
  { id: "plank", name: "Plank", nameAr: "بلانك", muscle: "abs",
    image: "../assets/images/exercises/plank.gif",
    amount: { beginner: "3 × 30 ثانية", intermediate: "3 × 45 ثانية", advanced: "4 × 60 ثانية" },
    tip: "متنزّلش وسطك ومترفعهوش، خليه على خط واحد." },
  { id: "crunches", name: "Crunches", nameAr: "كرانش", muscle: "abs",
    image: "../assets/images/exercises/crunches.gif",
    tip: "متشدّش راسك بإيدك، الحركة كلها من البطن." },
  { id: "running", name: "Running", nameAr: "جري", muscle: "cardio",
    image: "../assets/images/exercises/running.gif",
    amount: { beginner: "15 دقيقة", intermediate: "25 دقيقة", advanced: "35 دقيقة" },
    tip: "اختار جزمة جري مريحة، واشرب مية كفاية." },
  { id: "jump-rope", name: "Jump Rope", nameAr: "نط الحبل", muscle: "cardio",
    image: "../assets/images/exercises/jump-rope.gif",
    amount: { beginner: "5 × 30 ثانية", intermediate: "5 × 60 ثانية", advanced: "8 × 60 ثانية" },
    tip: "ابدأ على أرض مش ناشفة قوي عشان ركبك." }
];

// ---------- جدول الأسبوع ----------
// day: رقم اليوم في JavaScript (0 = الحد ... 6 = السبت)
const SCHEDULE = [
  { day: 6, dayName: "السبت",   focus: "صدر + تراي",  exercises: ["bench-press", "push-ups", "dips"] },
  { day: 0, dayName: "الحد",    focus: "ضهر + باي",   exercises: ["pull-ups", "barbell-row", "biceps-curl"] },
  { day: 1, dayName: "الاتنين", focus: "رجل",         exercises: ["squat", "lunges", "leg-press"] },
  { day: 2, dayName: "التلات",  focus: "راحة",        exercises: [] },
  { day: 3, dayName: "الأربع",  focus: "أكتاف + بطن", exercises: ["shoulder-press", "lateral-raise", "plank"] },
  { day: 4, dayName: "الخميس",  focus: "كارديو + بطن", exercises: ["running", "jump-rope", "crunches"] },
  { day: 5, dayName: "الجمعة",  focus: "راحة",        exercises: [] }
];

// دالة مساعدة: تجيب التمرين بالـ id
function getExercise(id) {
  return EXERCISES.find(e => e.id === id);
}

// دالة مساعدة: عدد التكرارات حسب المستوى
function getAmount(exercise, level) {
  if (exercise.amount) return exercise.amount[level];
  return LEVELS[level].sets;
}
