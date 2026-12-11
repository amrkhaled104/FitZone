# FitZone — Architecture

> شرح نصي بسيط لبنية المشروع. مفيش Backend ومفيش Build step.

---

## 1. نظرة عامة

FitZone موقع **Multi-Page** ثابت، متقسّم بـ **Feature-Driven Architecture**:

- كل صفحة HTML مسؤولة عن الهيكل والمحتوى الثابت.
- Bootstrap مسؤول عن التخطيط والمكونات (Modals, Carousel, Accordion, Toast).
- JavaScript مسؤول عن أي حاجة متغيرة: رسم الكروت من الداتا، الفورمات، الحفظ في المتصفح، الحماية.
- كل البيانات الثابتة في مكان واحد: `core/data.js`.
- كل بيانات المستخدم في `localStorage`.
- المشترك بين الصفحات في `core/`، وكل ميزة في مجلدها تحت `features/`، والأصول في `assets/`.

```text
HTML (structure)  +  Bootstrap (UI)  +  Vanilla JS (behavior)
                              │
                              ├── core/data.js    → static content
                              ├── core/auth.js    → users & protection
                              ├── core/ui.js      → shared UI (navbar/footer/toast)
                              └── features/*/*.js → page-specific behavior
```

---

## 2. طبقات الملفات

### 2.1 `core/data.js` — مصدر الداتا الوحيد

بيحتوي على كل الداتا الثابتة:

| الاسم | المحتوى |
|---|---|
| `PLANS` | 3 باقات + السعر والمدة والمميزات |
| `TRAINERS` | 4 مدربين + التخصص والخبرة والصورة |
| `ARTICLES` | 4 مقالات + التصنيف والمحتوى |
| `MUSCLES` | مجموعات العضلات المستخدمة في الفلترة |
| `LEVELS` | مستويات التمرين (مبتدئ / متوسط / محترف) |
| `EXERCISES` | 15 تمرين + الصورة والعضلة والنصيحة |
| `SCHEDULE` | جدول الأسبوع (7 أيام) |

ومعاهم دوال مساعدة صغيرة:

- `getExercise(id)` — ترجّع التمرين بالـ ID.
- `getAmount(exercise, level)` — ترجّع عدد التكرارات/المدة حسب المستوى.

**قاعدة:** أي محتوى جديد (باقة، مدرب، مقال، تمرين) يتضاف هنا بس. ممنوع تكرار الداتا في صفحة أو ملف تاني.

### 2.2 `core/auth.js` — المستخدمون والحماية

مسؤول عن:

- `Auth.getUsers()` / `Auth.saveUsers()` — قراءة وكتابة قائمة الحسابات.
- `Auth.getCurrentEmail()` — إيميل المستخدم الحالي من `localStorage` (لو "افتكرني") أو `sessionStorage`.
- `Auth.currentUser()` — بيرجّع بيانات المستخدم الحالي، وبيطبع الحقول الناقصة للحسابات القديمة.
- `Auth.register()` / `Auth.login()` / `Auth.logout()`.
- `Auth.updateUser()` — تحديث مستخدم بعد اشتراك أو حجز أو تعديل بيانات.
- `Auth.requireLogin(page)` — حماية الصفحات والرجوع للصفحة المطلوبة بعد الدخول.
- `Auth.redirectIfLoggedIn()` — منع فتح login/register لمستخدم داخل.
- توجيه مسارات login/profile تلقائيًا حسب هل الصفحة في الجذر أو في `pages/`.

ومعاه أدوات التحقق:

- `Validate` — قواعد الاسم والإيميل والموبايل المصري والباسورد.
- `setFieldState(input, isValid)` — إضافة/إزالة كلاسات Bootstrap (`is-valid` / `is-invalid`).

### 2.3 `core/ui.js` — الواجهة المشتركة

مسؤول عن:

- رسم الـ **Navbar** في `#navbar` حسب حالة الدخول.
- رسم الـ **Footer** في `#footer`.
- `showToast(message, type)` — رسائل سريعة.
- `initCounters()` — عدّاد الأرقام في الصفحة الرئيسية.
- دوال مساعدة: `escapeHTML`, `formatDate`, `todayISO`, `addMonths`, `daysBetween`.
- تشغيل الـ Navbar والـ Footer والعدّاد عند `DOMContentLoaded`.
- ضبط مسارات الـ Navbar والـ Footer تلقائيًا حسب هل الصفحة في الجذر (`index.html`) أو في `pages/`.

### 2.4 ملفات الميزات — سلوك كل صفحة

كل صفحة ليها ملف واحد داخل مجلد الميزة:

| الملف | المسؤولية |
|---|---|
| `features/auth/register.js` | فورم التسجيل + قوة الباسورد |
| `features/auth/login.js` | فورم الدخول + "افتكرني" |
| `features/auth/profile.js` | بيانات الحساب + الإحصائيات + التعديل |
| `features/plans/plans.js` | كروت الباقات + المقارنة + الاشتراك |
| `features/workouts/workouts.js` | الجدول + المستويات + المكتبة + المفضلة |
| `features/trainers/trainers.js` | كروت المدربين + الحجز |
| `features/articles/articles.js` | كروت المقالات + البحث + Modal |
| `features/bmi/bmi.js` | الحساب + المقياس + النصيحة |
| `features/contact/contact.js` | فورم التواصل + عداد الحروف |

**مفيش `utils.js` مشترك عن قصد.** أي دالة مشتركة فعلًا مكانها `core/ui.js` أو `core/auth.js`، وأي حاجة خاصة بصفحة تفضل في ملفها داخل `features/`.

---

## 3. ترتيب التحميل

```text
bootstrap.bundle.min.js
        ↓
core/data.js
        ↓
core/auth.js
        ↓
core/ui.js
        ↓
features/[feature]/[page].js
```

الصفحات اللي في `pages/` بتستخدم `../` قبل مسارات `core/` و`assets/` و`features/`، مثل:

```text
../core/data.js → ../core/auth.js → ../core/ui.js → ../features/plans/plans.js
```

`pages/profile.html` استثناء بسيط: بيحمّل `../core/auth.js` في الـ `<head>` الأول عشان ينادي `Auth.requireLogin("profile.html")` قبل ما الصفحة تترسم.

---

## 4. تدفق البيانات

### 4.1 الاشتراك في باقة

```text
features/plans/plans.js → يقرأ PLANS من core/data.js
         → المستخدم يختار باقة
         → Modal يفتح
         → Validation للتاريخ والهدف
         → user.plan = {...}
         → Auth.updateUser(user)
         → localStorage: fz_users
         → features/auth/profile.js يقرأ user.plan ويعرضه
```

### 4.2 حجز سيشن

```text
features/trainers/trainers.js → يقرأ TRAINERS
            → المستخدم يختار مدرب
            → Validation للتاريخ (اليوم → +شهر) والوقت
            → user.bookings.push({...})
            → Auth.updateUser(user)
            → features/auth/profile.js يعرض الحجوزات ويسمح بإلغائها
```

### 4.3 المفضلة وسجل التمارين

```text
features/workouts/workouts.js → user.favorites / user.workoutLog
            → Auth.updateUser(user)
            → features/auth/profile.js يعرض الإحصائيات والمفضلة
```

### 4.4 رسائل التواصل

```text
features/contact/contact.js → Validation
           → localStorage: fz_messages
           → رسالة نجاح للمستخدم
```

---

## 5. المصادقة والحماية

| الحالة | السلوك |
|---|---|
| مستخدم جديد | `Auth.register` ينشئ حساب بكل الحقول (`plan`, `bookings`, `favorites`, `workoutLog`) |
| تسجيل دخول | `Auth.login` يتحقق من الإيميل والباسورد |
| "افتكرني" | الجلسة تتخزن في `localStorage`، وإلا في `sessionStorage` |
| تسجيل خروج | مسح `fz_current` من الاثنين والرجوع لـ login |
| صفحة محمية | `Auth.requireLogin` يحفظ الصفحة في `fz_redirect` ثم يحوّل لـ login |
| بعد الدخول | الرجوع للصفحة المحفوظة، أو `pages/profile.html` |

> الباسورد محفوظ كنص عادي. ده مقصود لمشروع تعليمي، ومش مناسب لموقع حقيقي.

---

## 6. التخزين المحلي

| المفتاح | النوع | المحتوى |
|---|---|---|
| `fz_users` | localStorage | كل الحسابات |
| `fz_current` | localStorage / sessionStorage | إيميل المستخدم الحالي |
| `fz_messages` | localStorage | رسائل التواصل |
| `fz_level` | localStorage | مستوى التمارين المختار |
| `fz_redirect` | sessionStorage | الصفحة المطلوبة قبل الدخول |

---

## 7. القيود المقصودة

- مفيش Backend ولا API.
- مفيش Framework ولا Bundler.
- مفيش TypeScript ولا Design Patterns معقدة.
- كل النصوص الظاهرة للمستخدم بالعربي واتجاه الصفحة RTL.
- التصميم موحّد من `assets/css/style.css`، ومفيش تعديل عليه إلا لإضافة كلاس ناقص.

---

## 8. إضافة محتوى جديد

1. **تمرين جديد:** ضيفه في `EXERCISES` داخل `core/data.js` + الصورة في `assets/images/exercises/` + ضيفه في `SCHEDULE` لو مطلوب.
2. **مدرب جديد:** ضيفه في `TRAINERS` + الصورة في `assets/images/trainers/`.
3. **مقال جديد:** ضيفه في `ARTICLES`.
4. **باقة جديدة:** ضيفها في `PLANS` (الكروت وجدول المقارنة هيترسموا تلقائيًا).
5. **صفحة جديدة:** ضيفها في `pages/` + ملف JS خاص بها في `features/[feature]/` + سكربتات `../core/data.js` و`../core/auth.js` و`../core/ui.js` قبلها.
