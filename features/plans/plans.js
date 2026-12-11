// =====================================================
// plans.js — صفحة الباقات والاشتراك
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("plansContainer");
  const modal = new bootstrap.Modal(document.getElementById("subscribeModal"));
  const form = document.getElementById("subscribeForm");
  const startDate = document.getElementById("startDate");
  const goal = document.getElementById("goal");
  let selectedPlan = null;

  // ---------- رسم الكروت ----------
  function renderPlans() {
    const user = Auth.currentUser();
    const activePlan = user && user.plan && user.plan.end >= todayISO() ? user.plan : null;

    container.innerHTML = PLANS.map(plan => {
      const isCurrent = activePlan && activePlan.id === plan.id;
      return `
        <div class="col-md-6 col-lg-4">
          <div class="card-fz plan-card ${plan.popular ? "popular" : ""} p-4 text-center">
            ${plan.popular ? '<div class="plan-badge">الأكثر طلبًا</div>' : ""}
            <div class="icon-circle mb-3"><i class="bi ${plan.icon}"></i></div>
            <h3>${plan.name}</h3>
            <div class="plan-price my-3">${plan.price.toLocaleString("ar-EG")} <small>جنيه / ${plan.duration}</small></div>
            <ul class="list-unstyled plan-features text-start my-4">
              ${plan.features.map(f => `<li><i class="bi bi-check-circle-fill text-success ms-2"></i>${f}</li>`).join("")}
              ${plan.missing.map(f => `<li class="text-secondary text-decoration-line-through"><i class="bi bi-x-circle ms-2"></i>${f}</li>`).join("")}
            </ul>
            ${isCurrent
              ? `<button class="btn btn-success w-100" disabled><i class="bi bi-check2"></i> باقتك الحالية</button>`
              : `<button class="btn ${plan.popular ? "btn-brand" : "btn-outline-brand"} w-100 subscribe-btn" data-id="${plan.id}">اشترك دلوقتي</button>`}
          </div>
        </div>`;
    }).join("");

    // تنبيه لو عنده باقة شغالة
    const alertBox = document.getElementById("currentPlanAlert");
    if (activePlan) {
      const notStarted = activePlan.start > todayISO();
      const left = daysBetween(todayISO(), activePlan.end);
      const daysToStart = daysBetween(todayISO(), activePlan.start);

      alertBox.innerHTML = notStarted
        ? `
        <div class="alert alert-info mb-4">
          <i class="bi bi-info-circle"></i> اشتراكك في باقة <strong>${activePlan.name}</strong> هيبدأ يوم
          <strong>${formatDate(activePlan.start)}</strong> (بعد <strong>${daysToStart}</strong> يوم).
          لو اشتركت في باقة تانية هتبدّل الحالية.
        </div>`
        : `
        <div class="alert alert-info mb-4">
          <i class="bi bi-info-circle"></i> انت مشترك في باقة <strong>${activePlan.name}</strong> وفاضلك <strong>${left}</strong> يوم.
          لو اشتركت في باقة تانية هتبدّل الحالية.
        </div>`;
    } else {
      alertBox.innerHTML = "";
    }
  }

  // ---------- جدول المقارنة ----------
  function renderCompareTable() {
    const allFeatures = [...new Set(PLANS.flatMap(p => [...p.features, ...p.missing]))];
    document.getElementById("compareTable").innerHTML = `
      <thead>
        <tr><th class="text-start">الميزة</th>${PLANS.map(p => `<th>${p.name}</th>`).join("")}</tr>
      </thead>
      <tbody>
        ${allFeatures.map(f => `
          <tr>
            <td class="text-start">${f}</td>
            ${PLANS.map(p => `<td>${p.features.includes(f)
              ? '<i class="bi bi-check-lg text-success fs-5"></i>'
              : '<i class="bi bi-x-lg text-danger"></i>'}</td>`).join("")}
          </tr>`).join("")}
        <tr class="fw-bold">
          <td class="text-start">السعر</td>
          ${PLANS.map(p => `<td class="text-brand">${p.price.toLocaleString("ar-EG")} ج</td>`).join("")}
        </tr>
      </tbody>`;
  }

  // ---------- زرار اشترك ----------
  container.addEventListener("click", e => {
    const btn = e.target.closest(".subscribe-btn");
    if (!btn) return;

    // لازم يكون عامل لوجين
    if (!Auth.isLoggedIn()) {
      showToast("سجّل دخول الأول عشان تشترك", "warning");
      setTimeout(() => Auth.requireLogin("plans.html"), 1200);
      return;
    }

    selectedPlan = PLANS.find(p => p.id === btn.dataset.id);
    document.getElementById("modalPlanName").textContent = selectedPlan.name;
    document.getElementById("modalPlanPrice").textContent = `${selectedPlan.price.toLocaleString("ar-EG")} جنيه`;

    form.reset();
    form.querySelectorAll(".is-invalid, .is-valid").forEach(el => el.classList.remove("is-invalid", "is-valid"));
    startDate.min = todayISO();
    startDate.value = todayISO();
    modal.show();
  });

  // ---------- تأكيد الاشتراك ----------
  form.addEventListener("submit", e => {
    e.preventDefault();

    const dateOk = setFieldState(startDate, startDate.value && startDate.value >= todayISO());
    const goalOk = setFieldState(goal, goal.value !== "");
    if (!dateOk || !goalOk) return;

    const user = Auth.currentUser();
    user.plan = {
      id: selectedPlan.id,
      name: selectedPlan.name,
      price: selectedPlan.price,
      start: startDate.value,
      end: addMonths(startDate.value, selectedPlan.months),
      goal: goal.value,
      payment: document.querySelector('input[name="payment"]:checked').value
    };
    Auth.updateUser(user);

    modal.hide();
    showToast(`مبروك! اشتركت في باقة ${selectedPlan.name} 🎉`);
    renderPlans();
  });

  renderPlans();
  renderCompareTable();
});
