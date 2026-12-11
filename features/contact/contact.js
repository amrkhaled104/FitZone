// =====================================================
// contact.js — فورم تواصل معانا
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const name = document.getElementById("cName");
  const email = document.getElementById("cEmail");
  const subject = document.getElementById("cSubject");
  const message = document.getElementById("cMessage");
  const msgFeedback = document.getElementById("msgFeedback");

  // لو داخل، نملا الاسم والإيميل لوحدهم
  const user = Auth.currentUser();
  if (user) {
    name.value = user.name;
    email.value = user.email;
  }

  message.addEventListener("input", () => {
    document.getElementById("charCount").textContent = message.value.length;
  });

  form.addEventListener("submit", e => {
    e.preventDefault();

    const msgOk = message.value.trim().length >= 10;
    msgFeedback.classList.toggle("invisible", msgOk);

    const ok = [
      setFieldState(name, Validate.name(name.value)),
      setFieldState(email, Validate.email(email.value)),
      setFieldState(subject, subject.value !== ""),
      setFieldState(message, msgOk)
    ].every(Boolean);
    if (!ok) return;

    // نحفظ الرسالة في localStorage
    const messages = JSON.parse(localStorage.getItem("fz_messages") || "[]");
    messages.push({
      name: name.value.trim(),
      email: email.value.trim(),
      subject: subject.value,
      message: message.value.trim(),
      date: new Date().toISOString()
    });
    localStorage.setItem("fz_messages", JSON.stringify(messages));

    document.getElementById("contactAlert").innerHTML = `
      <div class="alert alert-success alert-dismissible fade show">
        <i class="bi bi-check-circle"></i> شكرًا يا ${escapeHTML(name.value.trim())}! رسالتك وصلت وهنرد عليك خلال 24 ساعة.
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      </div>`;

    form.reset();
    form.querySelectorAll(".is-valid").forEach(el => el.classList.remove("is-valid"));
    document.getElementById("charCount").textContent = 0;
    if (user) { name.value = user.name; email.value = user.email; }
  });
});
