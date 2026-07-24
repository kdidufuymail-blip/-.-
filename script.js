/* ==========================================================================
   Инструменты под рукой — script.js
   Минимальная интерактивность оболочки:
   — мобильное меню (бургер)
   — плавный скролл по якорям
   — форма-заглушка заявки
   — текущий год в футере
   — подсветка активного пункта навигации при скролле
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById("burger");
  var mobileMenu = document.getElementById("mobile-menu");

  function closeMobileMenu() {
    if (!burger || !mobileMenu) return;
    burger.setAttribute("aria-expanded", "false");
    mobileMenu.classList.remove("is-open");
  }

  function toggleMobileMenu() {
    if (!burger || !mobileMenu) return;
    var isOpen = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!isOpen));
    mobileMenu.classList.toggle("is-open", !isOpen);
  }

  if (burger && mobileMenu) {
    burger.addEventListener("click", toggleMobileMenu);
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileMenu);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMobileMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) closeMobileMenu();
    });
  }

  /* ---------- Smooth scroll (для старых браузеров без scroll-behavior) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      // Перенос фокуса для доступности
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });

  /* ---------- Форма-заглушка ---------- */
  var form = document.getElementById("rent-form");
  var successMsg = document.getElementById("form-success");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = form.querySelector('[name="name"]');
      var phone = form.querySelector('[name="phone"]');
      var ok = true;

      [name, phone].forEach(function (field) {
        if (!field) return;
        if (!field.value.trim()) {
          field.style.borderColor = "#e5484d";
          ok = false;
        } else {
          field.style.borderColor = "";
        }
      });

      if (!ok) return;

      // Заглушка: здесь потом будет реальная отправка (email / Telegram / CRM)
      if (successMsg) {
        successMsg.hidden = false;
        successMsg.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      form.reset();

      setTimeout(function () {
        if (successMsg) successMsg.hidden = true;
      }, 5000);
    });
  }

  /* ---------- Текущий год в футере ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Активный пункт навигации при скролле ---------- */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".main-nav a[href^='#']")
  );
  var sections = navLinks
    .map(function (l) {
      var id = l.getAttribute("href");
      return id && id.length > 1 ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (l) {
            l.classList.toggle(
              "is-active",
              l.getAttribute("href") === "#" + entry.target.id
            );
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { observer.observe(s); });
  }
})();
