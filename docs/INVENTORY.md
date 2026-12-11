# FitZone — سجل الملفات والحالة

> **Phase 0 → Phase 5 (Delivery) + إعادة الهيكلة Feature-Driven**
> تاريخ المراجعة: 2026-12-11
> النطاق: كل ملفات المشروع + تشغيل فعلي لكل صفحة + اختبار التفاعلات الأساسية + اختبار المسارات بعد إعادة الهيكلة.

---

## 1. الملخص التنفيذي

- المشروع **مش ناقص ملفات**. الـ 12 ملف JavaScript موجودين موزّعين بين `core/` (3 ملفات) و`features/` (9 ملفات)، فيهم كود فعلي، وكلهم متحمّلين من صفحات HTML بالشكل الصحيح.
- **مفيش أي ملف stub فاضي** ومفيش أي `<script src>` بيشاور على ملف مش موجود.
- كل الصفحات العشرة بتفتح من غير أي **Console errors** أو **Console exceptions** أو **failed network requests** (تم الفحص بـ Chrome فعلي، مش قراءة كود بس).
- كل المسارات المحلية للصور والـ CSS والـ JS بتتحل صح. كل الـ custom classes المستخدمة في الـ HTML موجودة في `assets/css/style.css`.
- **إعادة الهيكلة Feature-Driven اتنفذت:** `index.html` في الجذر، و9 صفحات في `pages/`، والأصول في `assets/`، والمشترك في `core/`، وكل ميزة في مجلدها تحت `features/`. كل المسارات اتحدّثت واتاختبرت (64/64 فحص بنية + 68/68 فحص تفاعلي).
- الفجوة الحقيقية كانت في **التوثيق** (`docs/` مكانش موجود) + **4 ملاحظات**. اتصلحوا كلهم في المراحل 1 و3 و4، وفيه ملاحظة خامسة اتكتشفت واتصلحت في Phase 4.
- Phase 0 ما غيّرش كود التطبيق. إصلاحات BUG-001 → BUG-005 تمت في المراحل اللاحقة وكلها متختبرة، والملفات دي بقت ✅.

### نتيجة الفحص بالأرقام

| الفحص | النتيجة |
|---|---|
| صفحات HTML | 10 / 10 بتفتح |
| ملفات JS مرجعية موجودة | 12 / 12 |
| ملفات JS فاضية | 0 |
| أخطاء Console عند تحميل الصفحات | 0 — 10 / 10 صفحات نظيفة |
| طلبات شبكة فاشلة للملفات المحلية | 0 |
| صور/ملفات مفقودة | 0 |
| Custom classes ناقصة في CSS | 0 |
| فحص البنية بعد إعادة الهيكلة | 64 / 64 (صفحات + روابط + أصول + Console + responsive) |
| فحوصات القبول النهائية للتفاعلات | 68 / 68 |
| فحص التنقل بين الجذر و`pages/` | 10 / 10 |
| فحص مسارات المصادقة بعد إعادة الهيكلة | 13 / 13 |
| مشاكل موبايل (عرض 360px) | 0 بعد إصلاح BUG-004 — 20 / 20 فحص responsive |

---

## 2. طريقة المراجعة

1. تشغيل المشروع على سيرفر محلي HTTP (Node static server) على `http://127.0.0.1:8123`.
2. فتح كل صفحة في **Chrome Headless** بمقاس Desktop (1280×900) وتسجيل:
   - `Runtime.exceptionThrown`
   - `console.error`
   - `Log.entryAdded`
   - `Network.loadingFailed`
3. اختبار السيناريوهات الفعلية بالـ CDP (ضغط أزرار، تعبئة فورمات، فتح Modals، قراءة `localStorage`).
4. تكرار فحص التخطيط على عرض **360px** لكل صفحة وقياس `scrollWidth` مقابل `clientWidth`.
5. فحص ثابت لكل:
   - مسارات `src` / `href` المحلية.
   - IDs اللي بيستخدمها الـ JS مقابل الـ HTML.
   - classes الـ HTML مقابل `style.css` + Bootstrap CSS.

---

## 3. الصفحات (HTML)

| الملف | الغرض | ملفات JS | الحالة |
|---|---|---|---|
| `index.html` | الرئيسية: Hero Carousel، مميزات، عدّاد أرقام، عن الجيم، CTA | core/data, core/auth, core/ui | ✅ done |
| `pages/register.html` | إنشاء حساب: فورم + قوة الباسورد + Modal الشروط | core/*, features/auth/register.js | ✅ done |
| `pages/login.html` | تسجيل الدخول: "افتكرني" + إظهار الباسورد + redirect | core/*, features/auth/login.js | ✅ done |
| `pages/plans.html` | الباقات + جدول مقارنة + FAQ + Modal الاشتراك | core/*, features/plans/plans.js | ✅ done |
| `pages/workouts.html` | جدول أسبوعي بالمستويات + مكتبة تمارين + بحث/فلترة + Modal + مفضلة | core/*, features/workouts/workouts.js | ✅ done |
| `pages/trainers.html` | كروت المدربين + Modal حجز سيشن | core/*, features/trainers/trainers.js | ✅ done |
| `pages/articles.html` | كروت المقالات + بحث حي + Modal المقال | core/*, features/articles/articles.js | ✅ done |
| `pages/bmi.html` | حاسبة BMI + مقياس + وزن مثالي + سعرات + نصيحة | core/*, features/bmi/bmi.js | ✅ done |
| `pages/contact.html` | بيانات التواصل + فورم رسالة + عداد حروف | core/*, features/contact/contact.js | ✅ done |
| `pages/profile.html` | حسابي (محمية): بيانات، إحصائيات، باقة، حجوزات، مفضلة، تعديل | auth (في الـ head), core/data, core/ui, features/auth/profile.js | ✅ done |

> `core/*` = `core/data.js` + `core/auth.js` + `core/ui.js` بالترتيب.

### ملاحظة عن حماية `pages/profile.html`

الصفحة بتحمّل `core/auth.js` من مسار `../core/auth.js` في `<head>` وبعدها بتنادي `Auth.requireLogin("profile.html")` قبل تحميل باقي الصفحة. لو المستخدم مش داخل، بيتم التحويل لـ `pages/login.html` وبعد الدخول بيرجع لـ `pages/profile.html`. الفحص أكّد السلوك ده شغال.

---

## 4. الملفات المشتركة — `core/`

| الملف | الغرض | الحالة |
|---|---|---|
| `core/data.js` | المصدر الوحيد للداتا الثابتة: `PLANS`, `TRAINERS`, `ARTICLES`, `MUSCLES`, `LEVELS`, `EXERCISES`, `SCHEDULE` + دوال `getExercise` و `getAmount` | ✅ done — 15 تمرين، 4 مدربين، 4 مقالات، 3 باقات، جدول 7 أيام |
| `core/auth.js` | `Auth` (تسجيل/دخول/خروج/حماية/تحديث) + `Validate` + `setFieldState` | ✅ done — مع تطبيع الحسابات القديمة (BUG-003) وتوجيه مسارات login/profile حسب مكان الصفحة |
| `core/ui.js` | Navbar + Footer + Toast + العدّاد + `escapeHTML` / `formatDate` / `todayISO` / `addMonths` / `daysBetween` + مسارات الصفحات | ✅ done |
| `assets/css/style.css` | هوية الموقع (أسود + برتقالي) وكل الـ custom classes | ✅ done — 352 سطر، مفيش class ناقص |

### ترتيب تحميل السكربتات

كل الصفحات بتتبع نفس الترتيب:

```text
bootstrap.bundle.min.js → core/data.js → core/auth.js → core/ui.js → features/[feature]/[page].js
```

الصفحات اللي في `pages/` بتستخدم `../core/`، مثل:

```text
bootstrap → ../core/data.js → ../core/auth.js → ../core/ui.js → ../features/plans/plans.js
```

ما عدا `pages/profile.html`: بيحمّل `../core/auth.js` أولًا في الـ `<head>` لعمل الحماية، وبعدين باقي السكربتات في نهاية الـ body (من غير إعادة تحميل `core/auth.js`).

---

## 5. ملفات الميزات — `features/`

| الملف | الصفحة | الوظائف المنفذة | الحالة |
|---|---|---|---|
| `features/auth/register.js` | pages/register.html | Validation كامل (اسم/إيميل/موبايل مصري/باسورد/تأكيد/شروط)، مؤشر قوة الباسورد، إظهار/إخفاء الباسورد، منع تكرار الإيميل، حفظ عبر `Auth.register` | ✅ done |
| `features/auth/login.js` | pages/login.html | Validation، "افتكرني" (`localStorage` vs `sessionStorage`)، إظهار/إخفاء الباسورد، رسالة "نسيت الباسورد"، الرجوع للصفحة المطلوبة | ✅ done |
| `features/plans/plans.js` | pages/plans.html | رسم كروت الباقات، جدول مقارنة، Modal اشتراك، Validation للتاريخ والهدف، حفظ `user.plan` | ✅ done — BUG-001 متصلح |
| `features/trainers/trainers.js` | pages/trainers.html | رسم كروت المدربين، Modal حجز، Validation تاريخ (اليوم → +شهر) ووقت، منع تكرار نفس الميعاد، حفظ `user.bookings` | ✅ done |
| `features/workouts/workouts.js` | pages/workouts.html | جدول أسبوعي حسب المستوى، تبديل المستويات (محفوظ في `fz_level`)، تسجيل تمرين اليوم، مكتبة تمارين + بحث + فلترة عضلات، Modal تفاصيل، مفضلة | ✅ done |
| `features/articles/articles.js` | pages/articles.html | رسم الكروت، بحث حي، Modal مقال، رسالة "مفيش نتائج" | ✅ done |
| `features/bmi/bmi.js` | pages/bmi.html | حساب BMI، التصنيف، مؤشر المقياس، الوزن المثالي، السعرات (Mifflin-St Jeor)، النصيحة، Validation، إعادة تعيين | ✅ done |
| `features/contact/contact.js` | pages/contact.html | تعبئة تلقائية للاسم/الإيميل للمستخدم الحالي، Validation، عداد 0/500، حفظ الرسائل في `fz_messages`، رسالة نجاح | ✅ done |
| `features/auth/profile.js` | pages/profile.html | عرض البيانات والإحصائيات، الباقة وشريط التقدم، الحجوزات (وإلغاؤها)، المفضلة (وإزالتها)، تعديل البيانات/الباسورد، تسجيل الخروج | ✅ done — BUG-002 و BUG-005 متصلحين |

---

## 6. الصور والأصول

| المسار | العدد | الحالة |
|---|---|---|
| `assets/images/hero/` | 3 SVG | ✅ موجودة ومستخدمة |
| `assets/images/trainers/` | 4 SVG | ✅ موجودة، مطابقة لـ `TRAINERS[].image` |
| `assets/images/exercises/` | 15 GIF | ✅ موجودة، مطابقة لكل `EXERCISES[].image` |
| CDNs | Bootstrap 5.3.3 RTL + Bootstrap Icons 1.11.3 + Cairo | ✅ بتتحمل (محتاجة إنترنت) |

**مفيش أي مسار صورة مكسور** في أي صفحة أو أي ملف JS.

---

## 7. التوثيق

| الملف | الحالة قبل المراجعة | الحالة بعد المراجعة |
|---|---|---|
| `README.md` | موجود، لكن فيه جملة غير دقيقة عن localStorage ويحتاج توضيح الحالة | ✅ مصحح في Phase 0 |
| `docs/INVENTORY.md` | ❌ مش موجود | ✅ تم إنشاؤه |
| `docs/BUGS.md` | ❌ مش موجود | ✅ تم إنشاؤه |
| `docs/README-AR.md` | ❌ مش موجود | ✅ تم إنشاؤه في Phase 2 |
| `docs/ARCHITECTURE.md` | ❌ مش موجود | ✅ تم إنشاؤه في Phase 2 |
| `docs/STRUCTURE.md` | ❌ مش موجود | ✅ تم إنشاؤه في Phase 2 |
| `docs/TESTING.md` | ❌ مش موجود | ✅ تم إنشاؤه في Phase 2 |
| `docs/HOW-TO-RUN.md` | ❌ مش موجود | ✅ تم إنشاؤه في Phase 5 |

---

## 8. المفاتيح المستخدمة في المتصفح

| المفتاح | النوع | الاستخدام |
|---|---|---|
| `fz_users` | localStorage | كل الحسابات + بياناتها (`plan`, `bookings`, `favorites`, `workoutLog`) |
| `fz_current` | localStorage أو sessionStorage | إيميل المستخدم الحالي ("افتكرني" = localStorage) |
| `fz_messages` | localStorage | رسائل فورم التواصل |
| `fz_level` | localStorage | مستوى التمارين المختار |
| `fz_redirect` | sessionStorage | الصفحة المطلوبة قبل التحويل لتسجيل الدخول |

---

## 9. الخلاصة

المشروع **مكتمل**، وكل المراحل (0 → 5) خلصت:

1. الـ 5 ملاحظات اتصلحت واتختبرت — مفيش أخطاء مفتوحة في `docs/BUGS.md`.
2. كل ملفات `docs/` اتكتبت.
3. آخر تشغيل للفحوصات: **68/68** فحص تفاعلي، **64/64** فحص بنية بعد إعادة الهيكلة، **10/10** فحص تنقل، **13/13** فحص مصادقة، **10/10** صفحات من غير Console errors، **20/20** فحص responsive على 360px و1280px.
