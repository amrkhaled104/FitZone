
const NAV_LINKS = [
  { href: "index.html",    label: "الرئيسية" },
  { href: "plans.html",    label: "الباقات" },
  { href: "workouts.html", label: "التمارين" },
  { href: "trainers.html", label: "المدربين" },
  { href: "articles.html", label: "المقالات" },
  { href: "bmi.html",      label: "حاسبة BMI" },
  { href: "contact.html",  label: "تواصل معانا" }
];

const PAGES_DIR = window.location.pathname.includes("/pages/"); 

function pageHref(file) {
  if (file === "index.html") return PAGES_DIR ? "../index.html" : "index.html";
  return PAGES_DIR ? file : "pages/" + file;
}

function currentPage() {
  return window.location.pathname.split("/").pop() || "index.html";
}

function renderNavbar() {
  const box = document.getElementById("navbar");
  if (!box) return;

  const page = currentPage();
  const user = Auth.getCurrentUser();

  const links = NAV_LINKS.map(l => `
    <li class="nav-item">
      <a class="nav-link ${page === l.href ? "active" : ""}" href="${pageHref(l.href)}">${l.label}</a>
    </li>`).join("");

  const authPart = user
    ? `
      <div class="dropdown">
        <button class="btn btn-outline-light dropdown-toggle" data-bs-toggle="dropdown">
          <i class="bi bi-person-circle"></i> أهلًا يا ${escapeHTML(user.name.split(" ")[0])} 
        </button>
        <ul class="dropdown-menu dropdown-menu-end">
          <li><a class="dropdown-item" href="${pageHref("profile.html")}"><i class="bi bi-person"></i> حسابي</a></li>
          <li><hr class="dropdown-divider"></li>
          <li><button class="dropdown-item text-danger" id="logoutBtn"><i class="bi bi-box-arrow-left"></i> تسجيل خروج</button></li>
        </ul>
      </div>`
    : `
      <a href="${pageHref("login.html")}" class="btn btn-outline-light">دخول</a>
      <a href="${pageHref("register.html")}" class="btn btn-brand">حساب جديد</a>`;

  box.innerHTML = `
    <nav class="navbar navbar-expand-lg fixed-top navbar-fz">
      <div class="container">
        <a class="navbar-brand brand-logo" href="${pageHref("index.html")}">
          <i class="bi bi-lightning-charge-fill"></i> FIT<span>ZONE</span>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav mx-auto">${links}</ul>
          <div class="d-flex gap-2 mt-3 mt-lg-0">${authPart}</div>
        </div>
      </div>
    </nav>`;

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) logoutBtn.addEventListener("click", () => Auth.logout());
}


function showToast(message, type = "success") {
  let container = document.getElementById("toastBox");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastBox";
    container.className = "toast-container position-fixed bottom-0 start-0 p-3";
    document.body.appendChild(container);
  }

  const icons = { success: "bi-check-circle-fill", danger: "bi-x-circle-fill", warning: "bi-exclamation-triangle-fill", info: "bi-info-circle-fill" };

  const toastEl = document.createElement("div");
  toastEl.className = `toast align-items-center text-bg-${type} border-0`;
  toastEl.setAttribute("role", "alert");
  toastEl.innerHTML = `
    <div class="d-flex">
      <div class="toast-body"><i class="bi ${icons[type] || icons.info} ms-1"></i> ${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>`;
  container.appendChild(toastEl);

  const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
  toast.show();
  toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
}


function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  const animate = el => {
    const target = +el.dataset.count;
    const duration = 1500;
    const start = performance.now();
    const step = now => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  };

  
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}



function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

function formatDate(isoDate) {
  return new Date(isoDate + "T00:00:00").toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" });
}

function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function addMonths(isoDate, months) {
  const d = new Date(isoDate + "T00:00:00");
  d.setMonth(d.getMonth() + months);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function daysBetween(fromISO, toISO) {
  const ms = new Date(toISO + "T00:00:00") - new Date(fromISO + "T00:00:00");
  return Math.round(ms / 86400000);
}


function saveUser(user) {
  const users = Auth.getUsers();
  const index = users.findIndex(u => u.email === user.email);
  if (index !== -1) {
    users[index] = user;
    Auth.saveUsers(users);
  }
}

const Validate = {
  name: v => v.trim().length >= 3,
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
  phone: v => /^01[0125][0-9]{8}$/.test(v.trim()),
  password: v => v.length >= 8 && /[A-Za-z]/.test(v) && /[0-9]/.test(v),
  notEmpty: v => v.trim().length > 0
};

function setFieldState(input, isValid) {
  input.classList.toggle("is-invalid", !isValid);
  input.classList.toggle("is-valid", isValid);
  return isValid;
}

document.addEventListener("DOMContentLoaded", () => {
  renderNavbar();
  initCounters();
});
