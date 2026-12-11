// =====================================================
// bmi.js — حاسبة مؤشر كتلة الجسم
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("bmiForm");
  const age = document.getElementById("age");
  const height = document.getElementById("height");
  const weight = document.getElementById("weight");

  const inRange = (input, min, max) => {
    const v = parseFloat(input.value);
    return !isNaN(v) && v >= min && v <= max;
  };

  const CATEGORIES = [
    { max: 18.5, label: "نحيف", color: "info",
      advice: "وزنك أقل من الطبيعي. ركّز على أكل صحي فيه سعرات أعلى وبروتين، ومعاه تمارين مقاومة عشان تبني عضل." },
    { max: 25, label: "وزن طبيعي 👌", color: "success",
      advice: "ممتاز! وزنك مناسب لطولك. حافظ عليه بالتمرين المنتظم والأكل المتوازن." },
    { max: 30, label: "زيادة في الوزن", color: "warning",
      advice: "عندك زيادة بسيطة. قلّل السكريات والنشويات، وزوّد الكارديو لـ 3 مرات في الأسبوع على الأقل." },
    { max: Infinity, label: "سمنة", color: "danger",
      advice: "يُفضّل تبدأ برنامج تخسيس تحت إشراف مدرب ودكتور تغذية. ابدأ بالمشي اليومي وقلّل الأكل المصنّع." }
  ];

  form.addEventListener("submit", e => {
    e.preventDefault();

    const ok = [
      setFieldState(age, inRange(age, 10, 100)),
      setFieldState(height, inRange(height, 100, 250)),
      setFieldState(weight, inRange(weight, 25, 300))
    ].every(Boolean);
    if (!ok) return;

    const h = parseFloat(height.value) / 100;
    const w = parseFloat(weight.value);
    const a = parseInt(age.value);
    const gender = document.querySelector('input[name="bmiGender"]:checked').value;

    const bmi = w / (h * h);
    const cat = CATEGORIES.find(c => bmi < c.max);

    // الوزن المثالي = BMI من 18.5 لـ 24.9
    const minIdeal = (18.5 * h * h).toFixed(1);
    const maxIdeal = (24.9 * h * h).toFixed(1);

    // السعرات (معادلة Mifflin-St Jeor × نشاط متوسط 1.55)
    const bmr = 10 * w + 6.25 * h * 100 - 5 * a + (gender === "male" ? 5 : -161);
    const calories = Math.round(bmr * 1.55);

    document.getElementById("resultEmpty").classList.add("d-none");
    document.getElementById("resultContent").classList.remove("d-none");

    document.getElementById("bmiValue").textContent = bmi.toFixed(1);
    document.getElementById("bmiValue").className = `bmi-value text-${cat.color}`;
    document.getElementById("bmiCategory").textContent = cat.label;
    document.getElementById("bmiCategory").className = `mb-4 text-${cat.color}`;
    document.getElementById("idealWeight").textContent = `${minIdeal} - ${maxIdeal} كجم`;
    document.getElementById("calories").textContent = `${calories.toLocaleString("ar-EG")} سعر حراري`;

    const advice = document.getElementById("bmiAdvice");
    advice.className = `alert alert-${cat.color} mt-4 text-start mb-0`;
    advice.innerHTML = `<i class="bi bi-lightbulb"></i> <strong>نصيحتنا:</strong> ${cat.advice}`;

    // مكان المؤشر على الشريط (من 15 لـ 40)
    const percent = Math.min(Math.max((bmi - 15) / 25, 0), 1) * 100;
    document.getElementById("bmiPointer").style.right = `calc(${percent}% - 2px)`;
  });

  form.addEventListener("reset", () => {
    form.querySelectorAll(".is-invalid, .is-valid").forEach(el => el.classList.remove("is-invalid", "is-valid"));
    document.getElementById("resultEmpty").classList.remove("d-none");
    document.getElementById("resultContent").classList.add("d-none");
  });
});
