// =====================================================
// auth.js — التسجيل وتسجيل الدخول والخروج وحماية الصفحات
// الداتا متخزنة في localStorage (للتعلّم بس، مش لموقع حقيقي)
// =====================================================

// مسار صفحات الدخول/البروفايل حسب مكان الصفحة الحالية
function authPagePath(file) {
  return window.location.pathname.includes("/pages/") ? file : "pages/" + file;
}

const Auth = {
  USERS_KEY: "fz_users",
  CURRENT_KEY: "fz_current",

  // كل المستخدمين
  getUsers() {
    try {
      return JSON.parse(localStorage.getItem(this.USERS_KEY)) || [];
    } catch {
      return [];
    }
  },

  saveUsers(users) {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  },

  // إيميل المستخدم اللي داخل دلوقتي
  // (localStorage لو اختار "افتكرني"، و sessionStorage لو لأ)
  getCurrentEmail() {
    return localStorage.getItem(this.CURRENT_KEY) || sessionStorage.getItem(this.CURRENT_KEY);
  },

  // بيانات المستخدم اللي داخل دلوقتي
  currentUser() {
    const email = this.getCurrentEmail();
    if (!email) return null;
    const user = this.getUsers().find(u => u.email === email) || null;
    if (!user) return null;

    // تطبيع الحسابات القديمة اللي ناقصةها حقول جديدة
    user.plan = user.plan || null;
    user.bookings = Array.isArray(user.bookings) ? user.bookings : [];
    user.favorites = Array.isArray(user.favorites) ? user.favorites : [];
    user.workoutLog = Array.isArray(user.workoutLog) ? user.workoutLog : [];

    return user;
  },

  isLoggedIn() {
    return this.currentUser() !== null;
  },

  // تحديث بيانات مستخدم (بعد اشتراك أو حجز مثلًا)
  updateUser(user) {
    const users = this.getUsers();
    const index = users.findIndex(u => u.email === user.email);
    if (index !== -1) {
      users[index] = user;
      this.saveUsers(users);
    }
  },

  // تسجيل حساب جديد
  register({ name, email, phone, password, gender }) {
    const users = this.getUsers();
    email = email.trim().toLowerCase();

    if (users.some(u => u.email === email)) {
      return { ok: false, message: "الإيميل ده متسجل قبل كده" };
    }

    const newUser = {
      name: name.trim(),
      email,
      phone: phone.trim(),
      password,
      gender,
      joinedAt: new Date().toISOString().slice(0, 10),
      plan: null,
      bookings: [],
      favorites: [],
      workoutLog: []
    };

    users.push(newUser);
    this.saveUsers(users);
    return { ok: true, message: "تم إنشاء الحساب بنجاح" };
  },

  // تسجيل الدخول
  login(email, password, remember) {
    email = email.trim().toLowerCase();
    const user = this.getUsers().find(u => u.email === email && u.password === password);

    if (!user) {
      return { ok: false, message: "الإيميل أو الباسورد غلط" };
    }

    if (remember) {
      localStorage.setItem(this.CURRENT_KEY, email);
    } else {
      sessionStorage.setItem(this.CURRENT_KEY, email);
    }
    return { ok: true, user };
  },

  // تسجيل الخروج
  logout() {
    localStorage.removeItem(this.CURRENT_KEY);
    sessionStorage.removeItem(this.CURRENT_KEY);
    window.location.href = authPagePath("login.html");
  },

  // حماية الصفحة: لو مش عامل لوجين يروح لصفحة الدخول
  // وبعد ما يدخل يرجع للصفحة اللي كان عايزها
  requireLogin(redirectBack) {
    if (!this.isLoggedIn()) {
      const page = redirectBack || window.location.pathname.split("/").pop() || "index.html";
      sessionStorage.setItem("fz_redirect", page);
      window.location.href = authPagePath("login.html");
      return false;
    }
    return true;
  },

  // لو المستخدم داخل أصلًا، ميفتحش صفحة login أو register
  redirectIfLoggedIn() {
    if (this.isLoggedIn()) {
      window.location.href = authPagePath("profile.html");
    }
  }
};

// =====================================================
// دوال الـ Validation (بنستخدمها في كل الفورمات)
// =====================================================
const Validate = {
  name: v => v.trim().length >= 3,
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
  // موبايل مصري: 11 رقم ويبدأ بـ 010 أو 011 أو 012 أو 015
  phone: v => /^01[0125][0-9]{8}$/.test(v.trim()),
  // 8 حروف على الأقل، وفيه حرف ورقم
  password: v => v.length >= 8 && /[A-Za-z]/.test(v) && /[0-9]/.test(v),
  notEmpty: v => v.trim().length > 0
};

// تعليم الحقل إنه صح أو غلط (Bootstrap classes)
function setFieldState(input, isValid) {
  input.classList.toggle("is-invalid", !isValid);
  input.classList.toggle("is-valid", isValid);
  return isValid;
}
