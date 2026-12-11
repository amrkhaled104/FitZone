// =====================================================
// login.js — صفحة تسجيل الدخول
// =====================================================

Auth.redirectIfLoggedIn();

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const remember = document.getElementById("remember");
  const alertBox = document.getElementById("formAlert");

  // لو جاي من صفحة محمية نعرّفه ليه اتحوّل هنا
  if (sessionStorage.getItem("fz_redirect")) {
    alertBox.innerHTML = `<div class="alert alert-warning"><i class="bi bi-info-circle"></i> لازم تسجّل دخول الأول عشان تكمّل</div>`;
  }

  // إظهار/إخفاء الباسورد
  const toggleBtn = document.getElementById("togglePass");
  toggleBtn.addEventListener("click", () => {
    const show = password.type === "password";
    password.type = show ? "text" : "password";
    toggleBtn.innerHTML = `<i class="bi ${show ? "bi-eye-slash" : "bi-eye"}"></i>`;
  });

  document.getElementById("forgotLink").addEventListener("click", e => {
    e.preventDefault();
    showToast("كلّم الريسيبشن على 01012345678 وهيساعدوك", "info");
  });

  form.addEventListener("submit", e => {
    e.preventDefault();

    const emailOk = setFieldState(email, Validate.email(email.value));
    const passOk = setFieldState(password, Validate.notEmpty(password.value));
    if (!emailOk || !passOk) return;

    const result = Auth.login(email.value, password.value, remember.checked);

    if (!result.ok) {
      email.classList.add("is-invalid");
      password.classList.add("is-invalid");
      alertBox.innerHTML = `<div class="alert alert-danger"><i class="bi bi-x-circle"></i> ${result.message}</div>`;
      return;
    }

    alertBox.innerHTML = `<div class="alert alert-success"><i class="bi bi-check-circle"></i> أهلًا يا ${escapeHTML(result.user.name)}! جاري التحويل...</div>`;

    // يرجع للصفحة اللي كان عايزها، أو لحسابه
    const redirect = sessionStorage.getItem("fz_redirect") || "profile.html";
    sessionStorage.removeItem("fz_redirect");
    setTimeout(() => (window.location.href = redirect), 1000);
  });
});
