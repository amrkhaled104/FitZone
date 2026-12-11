// =====================================================
// profile.js — صفحة حسابي (محمية)
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
  if (!Auth.isLoggedIn()) return;

  const editModal = new bootstrap.Modal(document.getElementById("editModal"));

  function render() {
    const user = Auth.currentUser();

    // ---------- البيانات الأساسية ----------
    document.getElementById("avatar").textContent = user.name.trim().charAt(0).toUpperCase();
    document.getElementById("pName").textContent = user.name;
    document.getElementById("pJoined").textContent = `عضو من ${formatDate(user.joinedAt)}`;
    document.getElementById("pEmail").textContent = user.email;
    document.getElementById("pPhone").textContent = user.phone;
    document.getElementById("pGender").textContent = user.gender === "male" ? "ذكر" : "أنثى";

    // ---------- الإحصائيات ----------
    const upcoming = user.bookings.filter(b => b.date >= todayISO());
    document.getElementById("statWorkouts").textContent = user.workoutLog.length;
    document.getElementById("statBookings").textContent = upcoming.length;
    document.getElementById("statFavs").textContent = user.favorites.length;

    // ---------- الباقة ----------
    const planBox = document.getElementById("planBox");
    if (!user.plan) {
      planBox.innerHTML = `
        <div class="text-center py-3">
          <p class="text-secondary">لسه مش مشترك في أي باقة</p>
          <a href="plans.html" class="btn btn-brand">اختار باقتك</a>
        </div>`;
    } else {
      const p = user.plan;
      const total = daysBetween(p.start, p.end);
      const notStarted = p.start > todayISO();
      const left = Math.max(0, daysBetween(todayISO(), p.end));
      const expired = p.end < todayISO();
      const used = notStarted ? 0 : Math.min(100, Math.round(((total - left) / total) * 100));

      planBox.innerHTML = `
        <div class="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
          <div>
            <h4 class="mb-0 text-brand">باقة ${p.name}</h4>
            <small class="text-secondary">الهدف: ${p.goal} • الدفع: ${p.payment}</small>
          </div>
          ${expired
            ? '<span class="badge bg-danger fs-6">منتهية</span>'
            : notStarted
              ? '<span class="badge bg-info fs-6">هتبدأ قريب</span>'
              : '<span class="badge bg-success fs-6">شغالة</span>'}
        </div>
        <div class="d-flex justify-content-between small text-secondary mb-1">
          <span>من ${formatDate(p.start)}</span><span>لحد ${formatDate(p.end)}</span>
        </div>
        <div class="progress mb-2" style="height: 10px;">
          <div class="progress-bar ${expired ? "bg-danger" : "bg-warning"}" style="width: ${used}%"></div>
        </div>
        <p class="mb-0">${expired
          ? 'الاشتراك خلص. <a href="plans.html" class="text-brand">جدّد دلوقتي</a>'
          : notStarted
            ? `هيبدأ بعد <strong class="text-brand">${Math.max(0, daysBetween(todayISO(), p.start))}</strong> يوم (${formatDate(p.start)})`
            : left === 0
              ? 'النهارده آخر يوم في اشتراكك 💪'
              : `فاضلك <strong class="text-brand">${left}</strong> يوم`}</p>`;
    }

    // ---------- الحجوزات ----------
    const bookingsBox = document.getElementById("bookingsBox");
    if (!user.bookings.length) {
      bookingsBox.innerHTML = `<p class="text-secondary mb-0">مفيش حجوزات. <a href="trainers.html" class="text-brand">احجز سيشن</a></p>`;
    } else {
      const sorted = [...user.bookings].sort((a, b) => a.date.localeCompare(b.date));
      bookingsBox.innerHTML = `
        <div class="table-responsive">
          <table class="table table-dark table-hover align-middle mb-0">
            <thead><tr><th>المدرب</th><th>اليوم</th><th>الميعاد</th><th>ملاحظات</th><th></th></tr></thead>
            <tbody>
              ${sorted.map(b => {
                const past = b.date < todayISO();
                return `
                  <tr class="${past ? "text-secondary" : ""}">
                    <td>${escapeHTML(b.trainer)}<br><small class="text-secondary">${escapeHTML(b.specialty)}</small></td>
                    <td>${formatDate(b.date)}</td>
                    <td>${escapeHTML(b.time)}</td>
                    <td><small>${escapeHTML(b.notes) || "—"}</small></td>
                    <td>${past
                      ? '<span class="badge bg-secondary">خلصت</span>'
                      : `<button class="btn btn-sm btn-outline-danger" data-cancel="${b.id}">إلغاء</button>`}</td>
                  </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>`;
    }

    // ---------- المفضلة ----------
    const favsBox = document.getElementById("favsBox");
    if (!user.favorites.length) {
      favsBox.innerHTML = `<p class="text-secondary mb-0">مضفتش تمارين للمفضلة. <a href="workouts.html" class="text-brand">شوف التمارين</a></p>`;
    } else {
      favsBox.innerHTML = user.favorites.map(id => getExercise(id)).filter(Boolean).map(ex => `
        <div class="col-6 col-md-4">
          <div class="bg-dark-3 rounded-3 overflow-hidden position-relative">
            <img src="${ex.image}" class="w-100" style="aspect-ratio: 3/2; object-fit: cover; background:#fff;" alt="${ex.name}">
            <div class="p-2 d-flex justify-content-between align-items-center">
              <small class="fw-bold">${ex.nameAr}</small>
              <button class="btn btn-sm text-warning p-0" data-unfav="${ex.id}" title="شيل من المفضلة"><i class="bi bi-star-fill"></i></button>
            </div>
          </div>
        </div>`).join("");
    }
  }

  // إلغاء حجز
  document.getElementById("bookingsBox").addEventListener("click", e => {
    const btn = e.target.closest("[data-cancel]");
    if (!btn) return;
    if (!confirmInline(btn)) return;
    const user = Auth.currentUser();
    user.bookings = user.bookings.filter(b => b.id !== +btn.dataset.cancel);
    Auth.updateUser(user);
    showToast("اتلغى الحجز", "info");
    render();
  });

  // أول ضغطة تسأل "متأكد؟"، والتانية تنفّذ
  function confirmInline(btn) {
    if (btn.dataset.confirm) return true;
    btn.dataset.confirm = "1";
    btn.textContent = "متأكد؟";
    btn.classList.replace("btn-outline-danger", "btn-danger");
    setTimeout(() => {
      if (document.body.contains(btn)) {
        delete btn.dataset.confirm;
        btn.textContent = "إلغاء";
        btn.classList.replace("btn-danger", "btn-outline-danger");
      }
    }, 3000);
    return false;
  }

  // شيل من المفضلة
  document.getElementById("favsBox").addEventListener("click", e => {
    const btn = e.target.closest("[data-unfav]");
    if (!btn) return;
    const user = Auth.currentUser();
    user.favorites = user.favorites.filter(f => f !== btn.dataset.unfav);
    Auth.updateUser(user);
    render();
  });

  document.getElementById("profileLogout").addEventListener("click", () => Auth.logout());

  // ---------- تعديل البيانات ----------
  const editName = document.getElementById("editName");
  const editPhone = document.getElementById("editPhone");
  const editPassword = document.getElementById("editPassword");

  document.getElementById("editModal").addEventListener("show.bs.modal", () => {
    const user = Auth.currentUser();
    editName.value = user.name;
    editPhone.value = user.phone;
    editPassword.value = "";
    [editName, editPhone, editPassword].forEach(i => i.classList.remove("is-invalid", "is-valid"));
  });

  document.getElementById("editForm").addEventListener("submit", e => {
    e.preventDefault();
    const ok = [
      setFieldState(editName, Validate.name(editName.value)),
      setFieldState(editPhone, Validate.phone(editPhone.value)),
      setFieldState(editPassword, editPassword.value === "" || Validate.password(editPassword.value))
    ].every(Boolean);
    if (!ok) return;

    const user = Auth.currentUser();
    user.name = editName.value.trim();
    user.phone = editPhone.value.trim();
    if (editPassword.value) user.password = editPassword.value;
    Auth.updateUser(user);

    editModal.hide();
    showToast("البيانات اتحفظت ✅");
    render();
    renderNavbar(); // عشان الاسم يتحدّث فوق
  });

  render();
});
