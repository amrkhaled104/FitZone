




if (Auth.getCurrentUser()) {
  window.location.href = "profile.html";
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const alertBox = document.getElementById("formAlert");

  
  document.getElementById("togglePass").addEventListener("click", () => {
    password.type = password.type === "password" ? "text" : "password";
  });

  
  document.getElementById("forgotLink").addEventListener("click", e => {
    e.preventDefault();
    showToast("كلّم الريسيبشن على 01012345678 وهيساعدوك", "info");
  });

  form.addEventListener("submit", e => {
    e.preventDefault();

    const emailValue = email.value.trim().toLowerCase();
    const user = Auth.getUsers().find(
      u => u.email === emailValue && u.password === password.value
    );

    if (!user) {
      alertBox.innerHTML = `<div class="alert alert-danger">الإيميل أو الباسورد غلط</div>`;
      return;
    }

    Auth.setCurrentUser(user.email);
    window.location.href = "profile.html";
  });
});
