const STORAGE_KEY = "harooSiteData_v3";
const ADMIN_SESSION_KEY = "devAgencyAdminSession";

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function createId(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

function escapeHTML(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function safeUrl(value = "") {
  const url = String(value || "").trim();
  if (!url || url === "#") return "";
  if (/^(https?:\/\/|mailto:|tel:|assets\/|\.\.\/assets\/)/i.test(url)) return url;
  return "";
}

function normalizeAssetPath(value, fallback) {
  const path = String(value || "").trim().replace(/^\.\.\//, "");
  return path || fallback;
}

function ensureData() {
  const seeded = localStorage.getItem(STORAGE_KEY);
  if (!seeded) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clone(window.DEFAULT_SITE_DATA)));
  }
}

function getData() {
  ensureData();
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { ...clone(window.DEFAULT_SITE_DATA), ...data };
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clone(window.DEFAULT_SITE_DATA)));
    return clone(window.DEFAULT_SITE_DATA);
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function resetData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clone(window.DEFAULT_SITE_DATA)));
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("theme_preference", theme);
}

function initTheme() {
  const saved = localStorage.getItem("theme_preference");
  if (saved) return setTheme(saved);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(prefersDark ? "dark" : "light");
}

function toggleTheme() {
  const current = document.documentElement.dataset.theme || "light";
  setTheme(current === "light" ? "dark" : "light");
}

function renderBrand() {
  const data = getData();
  const brand = data.brandName?.trim() || "HARØØ";
  document.querySelectorAll("[data-brand]").forEach((el) => (el.textContent = brand));
  const taglineEl = document.querySelector("[data-tagline]");
  if (taglineEl) taglineEl.textContent = data.tagline;
}

function projectCard(project) {
  const live = safeUrl(project.live);
  const github = ""; // HARØØ: GitHub/code links are intentionally hidden
  const image = normalizeAssetPath(project.image, "assets/images/project-1.svg");
  const actions = [
    live ? `<a class="btn btn-sm" href="${escapeHTML(live)}" target="_blank" rel="noreferrer">معاينة مباشرة</a>` : "",
    `<a class="btn btn-outline btn-sm" href="contact.html">اطلب مشروع مشابه</a>`
  ].join("");
  return `
    <article class="card project-card reveal">
      <img src="${escapeHTML(image)}" alt="${escapeHTML(project.name)}" loading="lazy">
      <div class="card-body">
        <span class="badge">${escapeHTML(project.type || (project.featured ? "مشروع مميز" : "مشروع"))}</span>
        <h3>${escapeHTML(project.name)}</h3>
        <p>${escapeHTML(project.description)}</p>
        ${project.problem ? `<p class="muted"><strong>التحدي:</strong> ${escapeHTML(project.problem)}</p>` : ""}
        ${project.duration ? `<p class="muted"><strong>مدة التنفيذ:</strong> ${escapeHTML(project.duration)}</p>` : ""}
        <div class="stack">${String(project.tech || "")
          .split(",")
          .filter(Boolean)
          .map((t) => `<span>${escapeHTML(t.trim())}</span>`)
          .join("")}</div>
        <div class="card-actions">${actions}</div>
      </div>
    </article>`;
}

function serviceCard(item) {
  return `
    <article class="card service-card reveal">
      <div class="icon">${escapeHTML(item.icon || "✨")}</div>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description)}</p>
    </article>`;
}

function teamCard(member) {
  const image = normalizeAssetPath(member.image, "assets/images/team-1.svg");
  return `
    <article class="card team-card reveal">
      <img src="${escapeHTML(image)}" alt="${escapeHTML(member.name)}" loading="lazy">
      <h3>${escapeHTML(member.name)}</h3>
      <p class="muted">${escapeHTML(member.role)}</p>
      <p>${escapeHTML(member.skills)}</p>
    </article>`;
}

function testimonialCard(item) {
  return `
    <article class="card testimonial-card reveal">
      <p>“${escapeHTML(item.text)}”</p>
      <div class="testimonial-meta">
        <strong>${escapeHTML(item.name)}</strong>
        <span>${escapeHTML(item.company)}</span>
      </div>
    </article>`;
}

function postCard(post) {
  return `
    <article class="card blog-card reveal">
      <span class="badge">${escapeHTML(post.category || "مقال")}</span>
      <h3>${escapeHTML(post.title)}</h3>
      <p>${escapeHTML(post.excerpt)}</p>
      <div class="meta-row"><span>${escapeHTML(post.date)}</span></div>
      <details>
        <summary>قراءة المزيد</summary>
        <p class="blog-full">${escapeHTML(post.content)}</p>
      </details>
    </article>`;
}

function processCard(item, index) {
  return `<article class="card service-card reveal"><span class="step-number">${String(index + 1).padStart(2, "0")}</span><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.text)}</p></article>`;
}

function pricingCard(item) {
  const features = (item.features || []).map((f) => `<li>${escapeHTML(f)}</li>`).join("");
  return `<article class="card pricing-card reveal"><h3>${escapeHTML(item.title)}</h3><strong>${escapeHTML(item.price)}</strong><p>${escapeHTML(item.details)}</p><ul>${features}</ul><a class="btn btn-outline" href="contact.html">اطلب عرض سعر</a></article>`;
}

function renderHome() {
  const data = getData();
  const services = document.getElementById("home-services");
  const projects = document.getElementById("featured-projects");
  const testimonials = document.getElementById("home-testimonials");
  const posts = document.getElementById("home-posts");
  const process = document.getElementById("process-grid");
  const pricing = document.getElementById("pricing-grid");
  if (services) services.innerHTML = data.services.slice(0, 4).map(serviceCard).join("");
  if (projects) projects.innerHTML = data.projects.filter((p) => p.featured).slice(0, 3).map(projectCard).join("");
  if (testimonials) {
    const list = data.testimonials || [];
    testimonials.innerHTML = list.length
      ? list.slice(0, 3).map(testimonialCard).join("")
      : `<article class="card testimonial-card reveal"><p>تم إخفاء الآراء التجريبية. أضف آراء عملاء حقيقية من لوحة التحكم عند توفرها.</p></article>`;
  }
  if (posts) posts.innerHTML = data.posts.slice(0, 2).map(postCard).join("");
  if (process) process.innerHTML = (data.process || []).map(processCard).join("");
  if (pricing) pricing.innerHTML = (data.pricing || []).map(pricingCard).join("");
  const aboutText = document.getElementById("about-short");
  if (aboutText) aboutText.textContent = data.about.text;
}

function renderAbout() {
  const data = getData();
  const fields = { "about-title": data.about.title, "about-text": data.about.text, mission: data.about.mission, vision: data.about.vision };
  Object.entries(fields).forEach(([id, value]) => { const el = document.getElementById(id); if (el) el.textContent = value; });
}

function renderServices() {
  const data = getData();
  const container = document.getElementById("services-grid");
  const pricing = document.getElementById("pricing-grid");
  const process = document.getElementById("process-grid");
  if (container) container.innerHTML = data.services.map(serviceCard).join("");
  if (pricing) pricing.innerHTML = (data.pricing || []).map(pricingCard).join("");
  if (process) process.innerHTML = (data.process || []).map(processCard).join("");
}

function renderPortfolio() {
  const data = getData();
  const container = document.getElementById("portfolio-grid");
  if (container) container.innerHTML = data.projects.map(projectCard).join("");
}

function renderTeam() {
  const data = getData();
  const container = document.getElementById("team-grid");
  if (container) {
    if (!data.team || data.team.length === 0) {
      container.innerHTML = `<article class="card service-card reveal"><h3>سيتم إضافة بيانات الفريق لاحقًا</h3><p>تم إخفاء الأسماء التجريبية حتى لا يظهر الموقع ببيانات وهمية. يمكنك إضافة أعضاء حقيقيين من لوحة التحكم.</p><a class="btn btn-outline" href="contact.html">تواصل معنا</a></article>`;
    } else {
      container.innerHTML = data.team.map(teamCard).join("");
    }
  }
}

function renderTestimonials() {
  const data = getData();
  const container = document.getElementById("testimonials-grid");
  if (container) container.innerHTML = (data.testimonials || []).map(testimonialCard).join("");
}

function renderBlog() {
  const data = getData();
  const container = document.getElementById("blog-grid");
  if (container) container.innerHTML = data.posts.map(postCard).join("");
}

function renderCounters() {
  const data = getData();
  const stats = { projectsCount: data.projects.length, servicesCount: data.services.length, teamCount: data.team.length, postsCount: data.posts.length };
  Object.entries(stats).forEach(([id, value]) => { const el = document.getElementById(id); if (el) el.textContent = String(value).padStart(2, "0"); });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const data = getData();
    data.contactMessages.unshift({
      id: createId("msg"),
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      service: String(fd.get("service") || "").trim(),
      message: String(fd.get("message") || "").trim(),
      createdAt: new Date().toISOString(),
    });
    saveData(data);
    form.reset();
    const success = document.getElementById("form-success");
    if (success) {
      success.textContent = "تم حفظ الرسالة داخل لوحة التحكم المحلية. للربط الحقيقي استخدم Formspree أو Firebase لاحقًا.";
      success.hidden = false;
    }
  });
}

function initMobileMenu() {
  const btn = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav-links");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => nav.classList.toggle("open"));
}

function initReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("show"));
    return;
  }
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add("show"); }), { threshold: 0.15 });
  elements.forEach((el) => observer.observe(el));
}

function initThemeButton() {
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => btn.addEventListener("click", toggleTheme));
}

function markActiveLink() {
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach((a) => { if (a.getAttribute("href") === path) a.classList.add("active"); });
}

function initWhatsAppLinks() {
  const data = getData();
  const number = data.contact?.whatsapp || "201000000000";
  const message = encodeURIComponent("مرحبًا، أريد الاستفسار عن تنفيذ موقع أو مشروع رقمي.");
  document.querySelectorAll("[data-whatsapp]").forEach((a) => {
    a.setAttribute("href", `https://wa.me/${number}?text=${message}`);
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noreferrer");
  });
  document.querySelectorAll("[data-email]").forEach((a) => {
    const email = data.contact?.email || "hyperbyte396@gmail.com";
    a.textContent = email;
    a.setAttribute("href", `mailto:${email}`);
  });
  document.querySelectorAll("[data-phone]").forEach((el) => {
    el.textContent = data.contact?.phoneDisplay || "01013333389";
  });
}

window.SiteApp = { getData, saveData, resetData, createId, escapeHTML, ADMIN_SESSION_KEY, STORAGE_KEY };

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderBrand();
  renderHome();
  renderAbout();
  renderServices();
  renderPortfolio();
  renderTeam();
  renderTestimonials();
  renderBlog();
  renderCounters();
  initContactForm();
  initMobileMenu();
  initThemeButton();
  markActiveLink();
  initWhatsAppLinks();
  initReveal();
});
