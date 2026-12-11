# FitZone 💪 — موقع جيم ولياقة

مشروع تعليمي (Frontend فقط) لموقع جيم، مبني بـ **HTML + Bootstrap 5 RTL + JavaScript**، وكل بيانات المستخدم بتتخزن محليًا في المتصفح من غير أي Backend.

## حالة المشروع

- كل صفحات الموقع (10 صفحات) وكل ملفات الـ JavaScript موجودة وشغالة.
- المشروع متقسّم بـ **Feature-Driven Architecture**: كل ميزة ليها مجلدها في `features/`، والمشترك في `core/`، والأصول في `assets/`.
- الفحص الحالي: **مفيش Console errors** على أي صفحة، ومفيش صور أو ملفات مكسورة، ومفيش overflow على الموبايل.
- **5 ملاحظات** اتسجلت واتصلحت كلها — مفيش أخطاء معروفة مفتوحة. التفاصيل في [`docs/BUGS.md`](docs/BUGS.md).
- سجل كل ملف ووظيفته وحالته في [`docs/INVENTORY.md`](docs/INVENTORY.md).

## التشغيل

الأفضل تشغيل المشروع عن طريق **Live Server** في VS Code:

1. افتح فولدر المشروع في VS Code.
2. كليك يمين على `index.html` في جذر المشروع → **Open with Live Server**.
3. المتصفح هيفتح على حاجة زي `http://127.0.0.1:5500/index.html`.

بديل: افتح `index.html` مباشرة في المتصفح. لازم يكون فيه **إنترنت** عشان Bootstrap وBootstrap Icons وخط Cairo جايين من CDN.

> يفضل دايمًا استخدام Live Server لأن تسجيل الدخول والحماية بيعتمدوا على `localStorage` و`sessionStorage`، وبعض المتصفحات بتتعامل معاهم بشكل مختلف لو الصفحات مفتوحة بـ `file://`.

## التقنيات

| التقنية | الاستخدام |
|---|---|
| HTML5 | هيكل الصفحات |
| Bootstrap 5.3.3 (RTL) | التخطيط، المكونات، الـ Modals، الـ Carousel |
| Bootstrap Icons 1.11.3 | الأيقونات |
| Google Fonts — Cairo | الخط العربي |
| Vanilla JavaScript (ES6) | كل المنطق والتفاعل |
| `localStorage` / `sessionStorage` | حفظ الحسابات وبيانات المستخدم |

مفيش Build tools، ولا Bundlers، ولا ES Modules، ولا أي مكتبات إضافية.

## الصفحات

| الصفحة | الوصف |
|---|---|
| `index.html` | الرئيسية: Carousel، مميزات، عدّاد أرقام، عن الجيم، CTA |
| `pages/register.html` | حساب جديد + Validation + مؤشر قوة الباسورد + Modal الشروط |
| `pages/login.html` | تسجيل دخول + "افتكرني" + إظهار الباسورد |
| `pages/plans.html` | الباقات + جدول مقارنة + أسئلة شائعة + اشتراك (Modal) |
| `pages/workouts.html` | جدول تمارين الأسبوع بالمستويات + مكتبة التمارين + بحث وفلترة + مفضلة |
| `pages/trainers.html` | المدربين + حجز سيشن (Modal) |
| `pages/articles.html` | مقالات + بحث حي + Modal المقال |
| `pages/bmi.html` | حاسبة BMI + المقياس + الوزن المثالي + السعرات |
| `pages/contact.html` | بيانات التواصل + فورم رسالة + عداد حروف |
| `pages/profile.html` | حسابي (محمية): البيانات، الإحصائيات، الباقة، الحجوزات، المفضلة، تعديل البيانات |

## ملفات الـ JavaScript

### المشترك — `core/`

- `core/data.js`: المصدر الوحيد للداتا الثابتة — الباقات، المدربين، المقالات، التمارين، العضلات، المستويات، جدول الأسبوع. **أي محتوى جديد يتضاف هنا بس.**
- `core/auth.js`: `Auth` (تسجيل / دخول / خروج / حماية الصفحات / تحديث المستخدم) + `Validate` + `setFieldState`.
- `core/ui.js`: الـ Navbar والـ Footer والـ Toast والعدّاد، والدوال المساعدة المشتركة.

### الميزات — `features/`

| الميزة | الملف | الصفحة |
|---|---|---|
| Auth | `features/auth/login.js` | `pages/login.html` |
| Auth | `features/auth/register.js` | `pages/register.html` |
| Auth | `features/auth/profile.js` | `pages/profile.html` |
| Plans | `features/plans/plans.js` | `pages/plans.html` |
| Workouts | `features/workouts/workouts.js` | `pages/workouts.html` |
| Trainers | `features/trainers/trainers.js` | `pages/trainers.html` |
| Articles | `features/articles/articles.js` | `pages/articles.html` |
| BMI | `features/bmi/bmi.js` | `pages/bmi.html` |
| Contact | `features/contact/contact.js` | `pages/contact.html` |

ترتيب التحميل في كل صفحة:

```text
Bootstrap bundle → core/data.js → core/auth.js → core/ui.js → features/[feature]/[page].js
```

الصفحات اللي في `pages/` بتستخدم `../` قبل مسارات `core/` و`assets/` و`features/`.

## الداتا والتخزين

- **الداتا الثابتة** (باقات، مدربين، مقالات، تمارين، جدول) في `core/data.js`، مش في `localStorage`.
- **بيانات المستخدم** بتتخزن في `localStorage`:

| المفتاح | المحتوى |
|---|---|
| `fz_users` | كل الحسابات وبياناتها (`plan`, `bookings`, `favorites`, `workoutLog`) |
| `fz_current` | إيميل المستخدم الحالي (في `localStorage` لو اختار "افتكرني"، أو `sessionStorage` لو لأ) |
| `fz_messages` | رسائل فورم التواصل |
| `fz_level` | مستوى التمارين المختار (مبتدئ / متوسط / محترف) |
| `fz_redirect` | الصفحة اللي المستخدم كان عايزها قبل تسجيل الدخول |

الحسابات بتتحفظ من غير تشفير للباسورد، وده **مناسب لمشروع تعليمي بس**. أي موقع حقيقي لازم يكون ليه Backend وقاعدة بيانات وتشفير للباسورد.

## هيكل المشروع

```text
FitZone/
├── index.html                     ← نقطة الدخول (في الجذر)
├── pages/
│   ├── login.html
│   ├── register.html
│   ├── profile.html
│   ├── plans.html
│   ├── workouts.html
│   ├── trainers.html
│   ├── articles.html
│   ├── bmi.html
│   └── contact.html
├── assets/
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── hero/                  (3 صور SVG)
│       ├── trainers/              (4 صور SVG)
│       └── exercises/             (15 صورة GIF)
├── core/
│   ├── data.js
│   ├── auth.js
│   └── ui.js
├── features/
│   ├── auth/
│   │   ├── login.js
│   │   ├── register.js
│   │   └── profile.js
│   ├── plans/
│   │   └── plans.js
│   ├── workouts/
│   │   └── workouts.js
│   ├── trainers/
│   │   └── trainers.js
│   ├── articles/
│   │   └── articles.js
│   ├── bmi/
│   │   └── bmi.js
│   └── contact/
│       └── contact.js
├── docs/
│   ├── INVENTORY.md
│   ├── BUGS.md
│   ├── README-AR.md
│   ├── ARCHITECTURE.md
│   ├── STRUCTURE.md
│   ├── TESTING.md
│   └── HOW-TO-RUN.md
└── README.md
```

## الصور

- **التمارين:** كل تمرين ليه GIF بيوضح الحركة في `assets/images/exercises/`. الصور من [Free Exercise DB](https://github.com/yuhonas/free-exercise-db) وهي ملكية عامة (Public Domain).
- **المدربين والهيرو:** صور مؤقتة (SVG). عشان تغيّرها حط صورك في `assets/images/trainers/` أو `assets/images/hero/` وعدّل مسار `image` في `core/data.js`.

## التوثيق

| الملف | المحتوى |
|---|---|
| [`docs/README-AR.md`](docs/README-AR.md) | دليل سريع بالعربي: الموقع بيعمل إيه وإزاي تشغّله |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | شرح البنية وتدفق البيانات والمصادقة والتخزين |
| [`docs/STRUCTURE.md`](docs/STRUCTURE.md) | شجرة الملفات ووظيفة كل ملف |
| [`docs/TESTING.md`](docs/TESTING.md) | خطة اختبار كل صفحة ونتائج آخر تشغيل |
| [`docs/HOW-TO-RUN.md`](docs/HOW-TO-RUN.md) | خطوات التشغيل وإعادة ضبط البيانات والمشاكل الشائعة |
| [`docs/INVENTORY.md`](docs/INVENTORY.md) | سجل كل ملف وحالته ونتائج المراجعة |
| [`docs/BUGS.md`](docs/BUGS.md) | سجل الأخطاء وخطورتها وحالتها |

## ملاحظات

- الصفحات المحمية حاليًا: `pages/profile.html` فقط، عن طريق `Auth.requireLogin("profile.html")`.
- الاشتراك والحجز بيتطلبوا تسجيل دخول. لو المستخدم مش داخل، بيتم تحويله لـ `pages/login.html` وبعد الدخول بيرجع لنفس الصفحة.
- المشاكل اللي اتصلحت وسجل الاختبار الكامل في [`docs/BUGS.md`](docs/BUGS.md).
