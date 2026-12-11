# FitZone — Structure

> شجرة الملفات ووظيفة كل ملف. المسارات نسبية من جذر المشروع.
> المشروع متقسّم بـ **Feature-Driven Architecture**: المشترك في `core/`، كل ميزة في `features/`، والأصول في `assets/`.

```text
FitZone/
│
├── index.html              الصفحة الرئيسية: Hero Carousel + المميزات + العدّاد + عن الجيم + CTA
├── README.md               نظرة عامة + التشغيل + التقنيات + الصفحات + التخزين
│
├── pages/                  كل صفحات الموقع ما عدا الرئيسية
│   ├── login.html          تسجيل الدخول + "افتكرني" + نسيت الباسورد
│   ├── register.html       إنشاء حساب: فورم التسجيل + Modal الشروط والأحكام
│   ├── profile.html        حسابي (محمية): البيانات + الإحصائيات + الباقة + الحجوزات + المفضلة
│   ├── plans.html          الباقات + جدول المقارنة + الأسئلة الشائعة + Modal الاشتراك
│   ├── workouts.html       جدول الأسبوع + المستويات + مكتبة التمارين + Modal الشرح
│   ├── trainers.html       كروت المدربين + Modal حجز سيشن
│   ├── articles.html       كروت المقالات + البحث + Modal قراءة المقال
│   ├── bmi.html            حاسبة BMI + المقياس + الوزن المثالي + السعرات
│   └── contact.html        بيانات التواصل + فورم الرسالة + عداد الحروف
│
├── assets/
│   ├── css/
│   │   └── style.css       التصميم المخصص: الألوان، الـ Navbar، الكروت، الجداول، الـ Modals، الـ RTL
│   └── images/
│       ├── hero/
│       │   ├── hero1.svg   صورة الهيرو الأولى (ابدأ رحلتك)
│       │   ├── hero2.svg   صورة الهيرو الثانية (مدربين محترفين) + خلفية سكشن CTA
│       │   └── hero3.svg   صورة الهيرو الثالثة (اعرف جسمك) + صورة سكشن "مين إحنا؟"
│       ├── trainers/
│       │   ├── trainer1.svg    صورة المدرب عمر خالد
│       │   ├── trainer2.svg    صورة المدربة سارة أحمد
│       │   ├── trainer3.svg    صورة المدرب محمود علي
│       │   └── trainer4.svg    صورة المدربة نور حسن
│       └── exercises/
│           ├── bench-press.gif     Bench Press
│           ├── push-ups.gif        Push Ups
│           ├── dips.gif            Dips
│           ├── pull-ups.gif        Pull Ups
│           ├── barbell-row.gif     Barbell Row
│           ├── biceps-curl.gif     Biceps Curl
│           ├── squat.gif           Squat
│           ├── lunges.gif          Lunges
│           ├── leg-press.gif       Leg Press
│           ├── shoulder-press.gif  Shoulder Press
│           ├── lateral-raise.gif   Lateral Raise
│           ├── plank.gif           Plank
│           ├── crunches.gif        Crunches
│           ├── running.gif         Running
│           └── jump-rope.gif       Jump Rope
│
├── core/                   المشترك بين كل الصفحات
│   ├── data.js             المصدر الوحيد للداتا: الباقات، المدربين، المقالات، التمارين، الجدول
│   ├── auth.js             الحسابات: register/login/logout/requireLogin + Validation
│   └── ui.js               الواجهة المشتركة: Navbar + Footer + Toast + العدّاد + دوال مساعدة
│
├── features/               كل ميزة في مجلد مستقل
│   ├── auth/
│   │   ├── login.js        منطق تسجيل الدخول + "افتكرني"
│   │   ├── register.js     منطق التسجيل + قوة الباسورد
│   │   └── profile.js      بيانات الحساب + الإحصائيات + الباقة + الحجوزات + المفضلة + التعديل
│   ├── plans/
│   │   └── plans.js        رسم الباقات والمقارنة + الاشتراك
│   ├── workouts/
│   │   └── workouts.js     الجدول الأسبوعي + المستويات + البحث + الفلترة + المفضلة
│   ├── trainers/
│   │   └── trainers.js     رسم المدربين + الحجز
│   ├── articles/
│   │   └── articles.js     رسم المقالات + البحث + Modal
│   ├── bmi/
│   │   └── bmi.js          حساب BMI + التصنيف + المؤشر + السعرات
│   └── contact/
│       └── contact.js      فورم التواصل + عداد الحروف + حفظ الرسائل
│
└── docs/
    ├── INVENTORY.md        سجل كل ملف وحالته ونتائج المراجعة
    ├── BUGS.md             سجل الأخطاء والخطورة والحالة وخطوات الاختبار
    ├── README-AR.md        دليل سريع بالعربي للمشروع والتشغيل
    ├── ARCHITECTURE.md     شرح البنية وتدفق البيانات والمصادقة
    ├── STRUCTURE.md        الملف اللي انت بتقراه: شجرة الملفات
    ├── TESTING.md          خطة ونتائج اختبار كل صفحة
    └── HOW-TO-RUN.md       خطوات التشغيل والتحقق من البيانات
```

---

## ملاحظات

- **index.html في الجذر** وباقي الصفحات في `pages/`؛ عشان كده صفحات `pages/` بتستخدم `../` في مسارات `core/` و`assets/` و`features/`.
- **مفيش ملفات مشتركة زيادة.** الدوال المشتركة في `core/ui.js` أو `core/auth.js`، والداتا في `core/data.js`، وكل صفحة ليها ملف JS واحد في `features/`.
- **مفيش Build output.** المشروع بيتشغل مباشرة من الملفات دي.
- **الصور:** الهيرو والمدربين SVG مؤقتة، وتمارين الـ GIF من Free Exercise DB (ملكية عامة).
- **التوثيق:** `README.md` هو نقطة البداية، وباقي التفاصيل في `docs/`.
