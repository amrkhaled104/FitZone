// =====================================================
// ui.js — حاجات مشتركة في كل الصفحات:
// Navbar + Footer + Toast + العدّاد + دوال مساعدة
// =====================================================

const NAV_LINKS = [
  { href: "index.html",    label: "الرئيسية" },
  { href: "plans.html",    label: "الباقات" },
  { href: "workouts.html", label: "التمارين" },
  { href: "trainers.html", label: "المدربين" },
  { href: "articles.html", label: "المقالات" },
  { href: "bmi.html",      label: "حاسبة BMI" },
  { href: "contact.html",  label: "تواصل معانا" }
];

// الصفحات الداخلية في مجلد pages، والرئيسية في الجذر
const PAGES_DIR = window.location.pathname.includes("/pages/");

function pageHref(file) {
  if (file === "index.html") return PAGES_DIR ? "../index.html" : "index.html";
  return PAGES_DIR ? file : "pages/" + file;
}

function currentPage() {
  return window.location.pathname.split("/").pop() || "index.html";
}

// ---------- Navbar ----------
function renderNavbar() {
  const box = document.getElementById("navbar");
  if (!box) return;

  const page = currentPage();
  const user = Auth.currentUser();

  const links = NAV_LINKS.map(l => `
    <li class="nav-item">
      <a class="nav-link ${page === l.href ? "active" : ""}" href="${pageHref(l.href)}">${l.label}</a>
    </li>`).join("");

  // الجزء الشمال بيتغير حسب المستخدم داخل ولا لأ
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

// ---------- Footer ----------
function renderFooter() {
  const box = document.getElementById("footer");
  if (!box) return;

  box.innerHTML = `
    <footer class="footer-fz pt-5 pb-3">
      <div class="container">
        <div class="row g-4">
          <div class="col-md-4">
            <h4 class="brand-logo mb-3"><i class="bi bi-lightning-charge-fill"></i> FIT<span>ZONE</span></h4>
            <p class="text-secondary">مش مجرد جيم، ده المكان اللي هتبدأ فيه نسخة أقوى منك. أجهزة حديثة، مدربين محترفين، وجو بيشجعك تكمّل.</p>
          </div>
          <div class="col-md-4">
            <h5 class="mb-3">روابط سريعة</h5>
            <ul class="list-unstyled footer-links">
              ${NAV_LINKS.slice(0, 5).map(l => `<li><a href="${pageHref(l.href)}">${l.label}</a></li>`).join("")}
            </ul>
          </div>
          <div class="col-md-4">
            <h5 class="mb-3">تواصل معانا</h5>
            <p class="text-secondary mb-2"><i class="bi bi-geo-alt text-brand"></i> 15 شارع التسعين، التجمع الخامس، القاهرة</p>
            <p class="text-secondary mb-2"><i class="bi bi-telephone text-brand"></i> 01012345678</p>
            <p class="text-secondary mb-3"><i class="bi bi-clock text-brand"></i> مفتوح 24 ساعة طول الأسبوع</p>
            <div class="d-flex gap-3 fs-4 social-links">
              <a href="#" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
              <a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
              <a href="#" aria-label="TikTok"><i class="bi bi-tiktok"></i></a>
              <a href="#" aria-label="YouTube"><i class="bi bi-youtube"></i></a>
            </div>
          </div>
        </div>
        <hr class="border-secondary mt-4">
        <p class="text-center text-secondary small mb-0">© ${new Date().getFullYear()} FitZone — جميع الحقوق محفوظة</p>
      </div>
    </footer>`;
}

// ---------- Toast (رسالة صغيرة بتظهر وتختفي) ----------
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

// ---------- العدّاد (الأرقام اللي بتعد لحد ما توصل) ----------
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

  // يبدأ يعد لما السكشن يظهر على الشاشة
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

// ---------- دوال مساعدة ----------
// بتمنع إن حد يكتب كود HTML في الفورم ويتنفذ في الصفحة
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

// ---------- تشغيل الحاجات المشتركة ----------
document.addEventListener("DOMContentLoaded", () => {
  renderNavbar();
  renderFooter();
  initCounters();
});
