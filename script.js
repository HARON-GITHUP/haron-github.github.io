// سنة الفوتر
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// منيو الموبايل (في الصفحة الرئيسية فقط)
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => nav.classList.toggle("is-open"));
  document.querySelectorAll(".nav__link, .nav__btn").forEach((a) => {
    a.addEventListener("click", () => nav.classList.remove("is-open"));
  });
}

// Reveal animation
const revealEls = document.querySelectorAll(".reveal");
if (revealEls.length) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.12 },
  );
  revealEls.forEach((el) => io.observe(el));
}

// Active link on scroll (الرئيسية فقط)
const navLinks = document.querySelectorAll(".nav__link");
const sections = ["home", "stages", "apply", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function setActiveLink() {
  if (!sections.length || !navLinks.length) return;
  const y = window.scrollY + 130;
  let currentId = sections[0].id;

  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    if (y >= top && y < top + height) currentId = sec.id;
  });

  navLinks.forEach((l) => {
    l.classList.toggle("active", l.getAttribute("href") === `#${currentId}`);
  });
}

window.addEventListener("scroll", setActiveLink);
setActiveLink();

// عدادات الأرقام في الهيرو
const counters = document.querySelectorAll("[data-count]");
let countersStarted = false;

function animateCounters() {
  if (countersStarted) return;
  countersStarted = true;

  counters.forEach((el) => {
    const target = Number(el.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.floor(target / 120));

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target.toLocaleString("ar-EG");
        clearInterval(timer);
      } else {
        el.textContent = current.toLocaleString("ar-EG");
      }
    }, 18);
  });
}

const hero = document.querySelector(".hero");
if (hero && counters.length) {
  const heroIO = new IntersectionObserver(
    (entries) => entries[0].isIntersecting && animateCounters(),
    { threshold: 0.3 },
  );
  heroIO.observe(hero);
}

// ====== الفورم: واتساب + إيميل ======
const WHATSAPP_NUMBER = "201206170448"; // +20 بدون صفر
const EMAIL_TO = "info@saeedcenter.com"; // عدّلها لو عندك إيميل رسمي

const form = document.getElementById("applyForm");
const hint = document.getElementById("formHint");
const sendEmailBtn = document.getElementById("sendEmailBtn");

function buildMessage(data) {
  const lines = [
    "طلب تسجيل جديد - سنتر سعيد التعليمي",
    "---------------------------",
    `اسم الطالب: ${data.studentName || "-"}`,
    `رقم الطالب: ${data.studentPhone || "-"}`,
    `المرحلة: ${data.stage || "-"}`,
    `الصف: ${data.grade || "-"}`,
    `اسم ولي الأمر: ${data.parentName || "-"}`,
    `رقم ولي الأمر: ${data.parentPhone || "-"}`,
    `المواد: ${data.subjects || "-"}`,
    `ملاحظة: ${data.note || "-"}`,
    "---------------------------",
    "العنوان: 20 المعاون، الورديان غرب، قسم مينا البصل، الإسكندرية",
  ];
  return lines.join("\n");
}

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
}

function openEmail(message) {
  const subject = "طلب تسجيل - سنتر سعيد التعليمي";
  const url = `mailto:${EMAIL_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  window.location.href = url;
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(form).entries());
    const msg = buildMessage(data);

    if (hint) {
      hint.textContent = `✅ تمام يا ${data.studentName || ""} — هنفتح واتساب برسالة جاهزة.`;
      hint.style.color = "#0f766e";
    }

    openWhatsApp(msg);
    form.reset();
  });
}

if (sendEmailBtn && form) {
  sendEmailBtn.addEventListener("click", () => {
    const data = Object.fromEntries(new FormData(form).entries());
    const msg = buildMessage(data);
    openEmail(msg);
  });
}
