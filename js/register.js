// =====================================================
// register.js — صفحة إنشاء حساب
// =====================================================

Auth.redirectIfLoggedIn();

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registerForm");
  const fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    phone: document.getElementById("phone"),
    password: document.getElementById("password"),
    confirmPassword: document.getElementById("confirmPassword"),
    terms: document.getElementById("terms")
  };

  // ---------- قواعد كل حقل ----------
  const rules = {
    name: () => Validate.name(fields.name.value),
    email: () => Validate.email(fields.email.value),
    phone: () => Validate.phone(fields.phone.value),
    password: () => Validate.password(fields.password.value),
    confirmPassword: () => fields.confirmPassword.value !== "" && fields.confirmPassword.value === fields.password.value,
    terms: () => fields.terms.checked
  };

  // Validation وهو بيكتب (بعد ما يسيب الحقل أول مرة)
  Object.keys(fields).forEach(key => {
    const input = fields[key];
    const event = input.type === "checkbox" ? "change" : "input";
    input.addEventListener(event, () => {
      if (input.classList.contains("is-invalid") || input.classList.contains("is-valid")) {
        setFieldState(input, rules[key]());
      }
      // لو غيّر الباسورد، نراجع التأكيد كمان
      if (key === "password" && fields.confirmPassword.value) {
        setFieldState(fields.confirmPassword, rules.confirmPassword());
      }
    });
    input.addEventListener("blur", () => {
      if (input.type !== "checkbox" && input.value) setFieldState(input, rules[key]());
    });
  });

  // الموبايل: أرقام بس
  fields.phone.addEventListener("input", () => {
    fields.phone.value = fields.phone.value.replace(/\D/g, "");
  });

  // ---------- قوة الباسورد ----------
  const bar = document.getElementById("strengthBar");
  const text = document.getElementById("strengthText");
  fields.password.addEventListener("input", () => {
    const p = fields.password.value;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[a-z]/.test(p) && /[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;

    const levels = [
      { w: 0,   c: "",           t: "" },
      { w: 25,  c: "bg-danger",  t: "ضعيف" },
      { w: 50,  c: "bg-warning", t: "متوسط" },
      { w: 75,  c: "bg-info",    t: "كويس" },
      { w: 100, c: "bg-success", t: "قوي جدًا 💪" }
    ];
    const lvl = p ? levels[Math.max(score, 1)] : levels[0];
    bar.style.width = lvl.w + "%";
    bar.className = "progress-bar " + lvl.c;
    text.textContent = lvl.t ? "قوة الباسورد: " + lvl.t : "";
  });

  // ---------- إظهار/إخفاء الباسورد ----------
  document.querySelectorAll(".toggle-pass").forEach(btn => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.innerHTML = `<i class="bi ${show ? "bi-eye-slash" : "bi-eye"}"></i>`;
    });
  });

  // ---------- إرسال الفورم ----------
  form.addEventListener("submit", e => {
    e.preventDefault();

    // نراجع كل الحقول
    let allValid = true;
    Object.keys(fields).forEach(key => {
      if (!setFieldState(fields[key], rules[key]())) allValid = false;
    });

    if (!allValid) {
      showToast("راجع البيانات المكتوبة باللون الأحمر", "danger");
      return;
    }

    const result = Auth.register({
      name: fields.name.value,
      email: fields.email.value,
      phone: fields.phone.value,
      password: fields.password.value,
      gender: document.querySelector('input[name="gender"]:checked').value
    });

    const alertBox = document.getElementById("formAlert");
    if (!result.ok) {
      setFieldState(fields.email, false);
      alertBox.innerHTML = `<div class="alert alert-danger"><i class="bi bi-x-circle"></i> ${result.message}</div>`;
      return;
    }

    alertBox.innerHTML = `<div class="alert alert-success"><i class="bi bi-check-circle"></i> ${result.message}، هنحوّلك لصفحة الدخول...</div>`;
    form.reset();
    form.querySelectorAll(".is-valid").forEach(el => el.classList.remove("is-valid"));
    setTimeout(() => (window.location.href = "login.html"), 1800);
  });
});
