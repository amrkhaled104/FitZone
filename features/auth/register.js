if (Auth.getCurrentUser()) {
  window.location.href = "profile.html";
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registerForm");
  const alertBox = document.getElementById("formAlert");

  document.querySelectorAll(".toggle-pass").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      input.type = input.type === "password" ? "text" : "password";
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const terms = document.getElementById("terms").checked;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alertBox.innerHTML = `<div class="alert alert-danger">اكتب إيميل صحيح</div>`;
      return;
    }

    if (!name || !email || !phone || !password) {
      alertBox.innerHTML = `<div class="alert alert-danger">املأ كل الحقول الأول</div>`;
      return;
    }

    if (password !== confirmPassword) {
      alertBox.innerHTML = `<div class="alert alert-danger">الباسورد مش متطابق</div>`;
      return;
    }

    if (!terms) {
      alertBox.innerHTML = `<div class="alert alert-danger">لازم توافق على الشروط والأحكام</div>`;
      return;
    }

    const users = Auth.getUsers();
    if (users.some((u) => u.email === email)) {
      alertBox.innerHTML = `<div class="alert alert-danger">الإيميل ده متسجل قبل كده</div>`;
      return;
    }

    users.push({
      name,
      email,
      phone,
      password,
      gender,
      joinedAt: new Date().toISOString().slice(0, 10),
      plan: null,
      bookings: [],
      favorites: [],
      workoutLog: [],
    });
    Auth.saveUsers(users);

    alertBox.innerHTML = `<div class="alert alert-success">تم إنشاء الحساب، هنحوّلك لصفحة الدخول...</div>`;
    setTimeout(() => (window.location.href = "login.html"), 1000);
  });
});
