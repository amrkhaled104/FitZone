// =====================================================
// workouts.js — جدول التمارين ومكتبة الصور
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
  let currentLevel = localStorage.getItem("fz_level") || "beginner";
  let currentMuscle = "all";
  const todayIndex = new Date().getDay();
  const exModal = new bootstrap.Modal(document.getElementById("exerciseModal"));

  // ---------- جدول الأسبوع ----------
  function renderSchedule() {
    const user = Auth.currentUser();
    const doneToday = user && user.workoutLog.includes(todayISO());

    document.getElementById("scheduleBody").innerHTML = SCHEDULE.map(day => {
      const isToday = day.day === todayIndex;
      const isRest = day.exercises.length === 0;

      const chips = isRest
        ? `<span class="rest-day"><i class="bi bi-moon-stars"></i> يوم راحة، جسمك بيبني العضل النهارده</span>`
        : day.exercises.map(id => {
            const ex = getExercise(id);
            return `<span class="exercise-chip" data-id="${ex.id}">${ex.nameAr} <small class="text-brand">${getAmount(ex, currentLevel)}</small></span>`;
          }).join("");

      let status = "";
      if (isToday) {
        status = doneToday
          ? `<span class="badge bg-success">تم ✅</span>`
          : `<span class="badge bg-warning text-dark">النهارده</span>`;
      }

      return `
        <tr class="${isToday ? "today" : ""}">
          <td>${day.dayName}</td>
          <td>${isRest ? '<span class="rest-day">راحة 😴</span>' : day.focus}</td>
          <td>${chips}</td>
          <td>${status}</td>
        </tr>`;
    }).join("");

    // معلومات المستوى
    const lvl = LEVELS[currentLevel];
    document.getElementById("levelInfo").innerHTML = `
      <i class="bi bi-info-circle-fill text-brand fs-5"></i>
      <span>مستوى <strong>${lvl.label}</strong>: ${lvl.sets} لكل تمرين، والراحة بين الجولات ${lvl.rest}.</span>`;

    // كارت تمرين النهارده
    const today = SCHEDULE.find(d => d.day === todayIndex);
    document.getElementById("todayFocus").textContent = today.exercises.length ? today.focus : "راحة 😴";
    const btn = document.getElementById("markDoneBtn");
    const statusText = document.getElementById("todayStatus");

    if (!today.exercises.length) {
      btn.disabled = true;
      statusText.textContent = "استريح كويس واشرب مية كتير.";
    } else if (doneToday) {
      btn.disabled = true;
      btn.innerHTML = '<i class="bi bi-check2-all"></i> اتسجّل خلاص';
      statusText.textContent = "عاش يا بطل! كمّل كده 🔥";
    } else {
      btn.disabled = false;
      btn.innerHTML = '<i class="bi bi-check2-circle"></i> خلصت تمرين النهارده';
      statusText.textContent = user ? "لما تخلص دوس على الزرار عشان يتسجل في حسابك." : "سجّل دخول عشان تتابع تمارينك.";
    }
  }

  // تغيير المستوى
  document.getElementById("levelBtns").addEventListener("click", e => {
    const btn = e.target.closest("[data-level]");
    if (!btn) return;
    currentLevel = btn.dataset.level;
    localStorage.setItem("fz_level", currentLevel);
    document.querySelectorAll("#levelBtns .btn").forEach(b => b.classList.toggle("active", b === btn));
    renderSchedule();
    renderExercises();
  });

  // تسجيل تمرين النهارده
  document.getElementById("markDoneBtn").addEventListener("click", () => {
    if (!Auth.isLoggedIn()) {
      showToast("سجّل دخول الأول عشان نسجّلك التمرين", "warning");
      setTimeout(() => Auth.requireLogin("workouts.html"), 1200);
      return;
    }
    const user = Auth.currentUser();
    if (!user.workoutLog.includes(todayISO())) {
      user.workoutLog.push(todayISO());
      Auth.updateUser(user);
    }
    showToast("برافو! اتسجّل تمرين النهارده 💪");
    renderSchedule();
  });

  // ---------- أزرار فلترة العضلات ----------
  document.getElementById("muscleFilters").innerHTML = Object.entries(MUSCLES).map(([key, m]) => `
    <button class="btn btn-outline-brand ${key === "all" ? "active" : ""}" data-muscle="${key}">
      <i class="bi ${m.icon}"></i> ${m.label}
    </button>`).join("");

  document.getElementById("muscleFilters").addEventListener("click", e => {
    const btn = e.target.closest("[data-muscle]");
    if (!btn) return;
    currentMuscle = btn.dataset.muscle;
    document.querySelectorAll("#muscleFilters .btn").forEach(b => b.classList.toggle("active", b === btn));
    renderExercises();
  });

  document.getElementById("searchExercise").addEventListener("input", renderExercises);

  // ---------- كروت التمارين ----------
  function renderExercises() {
    const search = document.getElementById("searchExercise").value.trim().toLowerCase();
    const user = Auth.currentUser();
    const favorites = user ? user.favorites : [];

    const list = EXERCISES.filter(ex =>
      (currentMuscle === "all" || ex.muscle === currentMuscle) &&
      (ex.name.toLowerCase().includes(search) || ex.nameAr.includes(search))
    );

    document.getElementById("noResults").classList.toggle("d-none", list.length > 0);

    document.getElementById("exercisesGrid").innerHTML = list.map(ex => {
      const isFav = favorites.includes(ex.id);
      return `
        <div class="col-sm-6 col-lg-4 col-xl-3">
          <div class="card-fz">
            <div class="exercise-img-wrap">
              <img src="${ex.image}" class="exercise-img" alt="${ex.name}" loading="lazy" data-details="${ex.id}" role="button">
              <span class="badge muscle-badge">${MUSCLES[ex.muscle].label}</span>
              <button class="fav-btn ${isFav ? "active" : ""}" data-fav="${ex.id}" title="أضف للمفضلة">
                <i class="bi ${isFav ? "bi-star-fill" : "bi-star"}"></i>
              </button>
            </div>
            <div class="p-3">
              <h5 class="mb-0">${ex.nameAr}</h5>
              <small class="text-secondary" dir="ltr">${ex.name}</small>
              <div class="d-flex justify-content-between align-items-center mt-3">
                <span class="badge bg-dark-3 border border-secondary"><i class="bi bi-arrow-repeat"></i> ${getAmount(ex, currentLevel)}</span>
                <button class="btn btn-sm btn-brand" data-details="${ex.id}"><i class="bi bi-arrows-fullscreen"></i> كبّر</button>
              </div>
            </div>
          </div>
        </div>`;
    }).join("");
  }

  // ---------- فتح شرح التمرين ----------
  function openExercise(id) {
    const ex = getExercise(id);
    document.getElementById("exModalTitle").innerHTML = `${ex.nameAr} <small class="text-secondary" dir="ltr">(${ex.name})</small>`;
    document.getElementById("exModalImg").src = ex.image;
    document.getElementById("exModalImg").alt = ex.name;
    document.getElementById("exModalMuscle").textContent = MUSCLES[ex.muscle].label;
    document.getElementById("exModalSets").textContent = getAmount(ex, currentLevel);
    document.getElementById("exModalRest").textContent = LEVELS[currentLevel].rest;
    document.getElementById("exModalTip").textContent = ex.tip;
    exModal.show();
  }

  // الضغط على تمرين من الجدول
  document.getElementById("scheduleBody").addEventListener("click", e => {
    const chip = e.target.closest(".exercise-chip");
    if (chip) openExercise(chip.dataset.id);
  });

  // الضغط على كارت (تفاصيل أو مفضلة)
  document.getElementById("exercisesGrid").addEventListener("click", e => {
    const detailsBtn = e.target.closest("[data-details]");
    if (detailsBtn) return openExercise(detailsBtn.dataset.details);

    const favBtn = e.target.closest("[data-fav]");
    if (favBtn) {
      if (!Auth.isLoggedIn()) {
        showToast("سجّل دخول عشان تحفظ تمارينك المفضلة", "warning");
        return;
      }
      const user = Auth.currentUser();
      const id = favBtn.dataset.fav;
      if (user.favorites.includes(id)) {
        user.favorites = user.favorites.filter(f => f !== id);
        showToast("اتشال من المفضلة", "info");
      } else {
        user.favorites.push(id);
        showToast("اتضاف للمفضلة ⭐ هتلاقيه في حسابك");
      }
      Auth.updateUser(user);
      renderExercises();
    }
  });

  // تفعيل زرار المستوى المحفوظ
  document.querySelectorAll("#levelBtns .btn").forEach(b => b.classList.toggle("active", b.dataset.level === currentLevel));

  renderSchedule();
  renderExercises();
});
