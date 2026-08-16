/* Business Automation Portfolio — lightweight vanilla JS */
(function () {
  "use strict";

  /* ---- Theme toggle (persists) ---- */
  var root = document.documentElement;
  var saved = localStorage.getItem("theme");
  if (saved) root.setAttribute("data-theme", saved);
  var themeBtn = document.getElementById("themeToggle");
  function syncThemeIcon() {
    var isDark = root.getAttribute("data-theme") === "dark" ||
      (!root.getAttribute("data-theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
    if (themeBtn) themeBtn.textContent = isDark ? "☀" : "☾";
  }
  syncThemeIcon();
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var cur = root.getAttribute("data-theme");
    var next = cur === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    syncThemeIcon();
  });

  /* ---- Mobile nav ---- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");
  if (navToggle) navToggle.addEventListener("click", function () { navLinks.classList.toggle("open"); });
  if (navLinks) navLinks.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { navLinks.classList.remove("open"); });
  });

  /* ---- Scroll reveal ---- */
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll(".reveal").forEach(function (el) {
    if (io) io.observe(el); else el.classList.add("in");
  });

  /* ---- Project filtering ---- */
  var filters = document.querySelectorAll(".filter");
  var projects = document.querySelectorAll(".project");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filters.forEach(function (f) { f.classList.remove("active"); });
      btn.classList.add("active");
      var cat = btn.getAttribute("data-filter");
      projects.forEach(function (p) {
        var cats = (p.getAttribute("data-cats") || "").split(/\s+/);
        p.classList.toggle("hide", !(cat === "all" || cats.indexOf(cat) !== -1));
      });
    });
  });

  /* ---- Expandable case-study detail ---- */
  document.querySelectorAll(".toggle-detail").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var d = document.getElementById(btn.getAttribute("data-target"));
      if (!d) return;
      var open = d.classList.toggle("open");
      btn.innerHTML = open ? "Hide case study ▲" : "View case study ▼";
    });
  });

  /* ---- Lightbox (image or iframe) ---- */
  var lb = document.getElementById("lightbox");
  var lbBody = document.getElementById("lbBody");
  var lbCap = document.getElementById("lbCap");
  function openLB(html, cap) {
    lbBody.innerHTML = html;
    lbCap.textContent = cap || "";
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeLB() {
    lb.classList.remove("open");
    lbBody.innerHTML = "";
    document.body.style.overflow = "";
  }
  document.querySelectorAll("[data-lightbox]").forEach(function (el) {
    el.addEventListener("click", function () {
      var type = el.getAttribute("data-type") || "img";
      var src = el.getAttribute("data-lightbox");
      var cap = el.getAttribute("data-cap") || "";
      if (type === "iframe") openLB('<iframe title="' + cap.replace(/"/g, "") + '" src="' + src + '"></iframe>', cap);
      else openLB('<img alt="' + cap.replace(/"/g, "") + '" src="' + src + '">', cap);
    });
  });
  if (lb) {
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLB(); });
    document.getElementById("lbClose").addEventListener("click", closeLB);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLB(); });
  }

  /* ---- Copy to clipboard ---- */
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var val = btn.getAttribute("data-copy");
      var done = function () {
        var old = btn.textContent;
        btn.textContent = "Copied ✓";
        btn.classList.add("copied");
        setTimeout(function () { btn.textContent = old; btn.classList.remove("copied"); }, 1600);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(val).then(done).catch(done);
      else done();
    });
  });

  /* ---- Footer year ---- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
