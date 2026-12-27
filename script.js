// جافاسكربت خفيف: الوضع الليلي وظهور الأقسام عند التمرير فقط

// زر الوضع الليلي مع حفظ اختيار الزائر
var themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("khalaf-theme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", function () {
  var isDark = document.body.classList.toggle("dark");
  themeBtn.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("khalaf-theme", isDark ? "dark" : "light");
});

// إظهار كل قسم بحركة خفيفة عند وصوله إلى الشاشة
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("shown");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(function (section) {
  observer.observe(section);
});
