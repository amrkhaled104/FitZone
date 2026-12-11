// =====================================================
// trainers.js — صفحة المدربين وحجز السيشنات
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("trainersGrid");
  const modal = new bootstrap.Modal(document.getElementById("bookingModal"));
  const form = document.getElementById("bookingForm");
  const bookDate = document.getElementById("bookDate");
  const bookTime = document.getElementById("bookTime");
  let selectedTrainer = null;

  grid.innerHTML = TRAINERS.map(t => `
    <div class="col-sm-6 col-lg-3">
      <div class="card-fz">
        <img src="${t.image}" class="trainer-img" alt="${t.name}">
        <div class="p-4 text-center">
          <h5 class="mb-1">${t.name}</h5>
          <span class="badge bg-dark-3 border border-secondary text-brand mb-3">${t.specialty}</span>
          <p class="text-secondary small">${t.bio}</p>
          <p class="small mb-3"><i class="bi bi-award text-brand"></i> خبرة ${t.experience} سنين</p>
          <button class="btn btn-brand w-100 book-btn" data-id="${t.id}"><i class="bi bi-calendar-plus"></i> احجز سيشن خاصة</button>
        </div>
      </div>
    </div>`).join("");

  grid.addEventListener("click", e => {
    const btn = e.target.closest(".book-btn");
    if (!btn) return;

    if (!Auth.isLoggedIn()) {
      showToast("سجّل دخول الأول عشان تحجز", "warning");
      setTimeout(() => Auth.requireLogin("trainers.html"), 1200);
      return;
    }

    selectedTrainer = TRAINERS.find(t => t.id === +btn.dataset.id);
    document.getElementById("bookTrainerName").textContent = selectedTrainer.name;
    form.reset();
    form.querySelectorAll(".is-invalid, .is-valid").forEach(el => el.classList.remove("is-invalid", "is-valid"));
    bookDate.min = todayISO();
    bookDate.max = addMonths(todayISO(), 1);
    modal.show();
  });

  form.addEventListener("submit", e => {
    e.preventDefault();

    const dateOk = setFieldState(bookDate, bookDate.value >= todayISO() && bookDate.value <= addMonths(todayISO(), 1));
    const timeFeedback = document.getElementById("timeFeedback");
    timeFeedback.textContent = "اختار الميعاد";
    let timeOk = setFieldState(bookTime, bookTime.value !== "");
    if (!dateOk || !timeOk) return;

    const user = Auth.currentUser();

    // ميحجزش نفس الميعاد مرتين
    const duplicate = user.bookings.some(b => b.date === bookDate.value && b.time === bookTime.value);
    if (duplicate) {
      timeFeedback.textContent = "عندك حجز تاني في نفس الميعاد ده";
      setFieldState(bookTime, false);
      return;
    }

    user.bookings.push({
      id: Date.now(),
      trainer: selectedTrainer.name,
      specialty: selectedTrainer.specialty,
      date: bookDate.value,
      time: bookTime.value,
      notes: document.getElementById("bookNotes").value.trim()
    });
    Auth.updateUser(user);

    modal.hide();
    showToast(`تم الحجز مع ${selectedTrainer.name} يوم ${formatDate(bookDate.value)} ✅`);
  });
});
