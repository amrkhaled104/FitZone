// =====================================================
// articles.js — صفحة المقالات
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("articlesGrid");
  const search = document.getElementById("searchArticle");
  const modal = new bootstrap.Modal(document.getElementById("articleModal"));

  function render() {
    const q = search.value.trim();
    const list = ARTICLES.filter(a => a.title.includes(q) || a.summary.includes(q) || a.category.includes(q));
    document.getElementById("noArticles").classList.toggle("d-none", list.length > 0);

    grid.innerHTML = list.map(a => `
      <div class="col-md-6">
        <div class="card-fz article-card p-4 d-flex flex-column">
          <div class="d-flex justify-content-between mb-2">
            <span class="badge">${a.category}</span>
            <small class="text-secondary"><i class="bi bi-calendar3"></i> ${formatDate(a.date)}</small>
          </div>
          <h4>${a.title}</h4>
          <p class="text-secondary flex-grow-1">${a.summary}</p>
          <div class="d-flex justify-content-between align-items-center">
            <small class="text-secondary"><i class="bi bi-clock"></i> ${Math.max(1, Math.round(a.content.join(" ").split(" ").length / 120))} دقيقة قراءة</small>
            <button class="btn btn-outline-brand btn-sm" data-id="${a.id}">اقرأ المزيد <i class="bi bi-arrow-left"></i></button>
          </div>
        </div>
      </div>`).join("");
  }

  grid.addEventListener("click", e => {
    const btn = e.target.closest("[data-id]");
    if (!btn) return;
    const a = ARTICLES.find(x => x.id === +btn.dataset.id);
    document.getElementById("artModalCat").textContent = a.category;
    document.getElementById("artModalTitle").textContent = a.title;
    document.getElementById("artModalDate").textContent = formatDate(a.date);
    document.getElementById("artModalBody").innerHTML = a.content.map(p => `<p>${p}</p>`).join("");
    modal.show();
  });

  search.addEventListener("input", render);
  render();
});
