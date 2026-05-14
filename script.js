/* =========================================================
   VIBE CODER · PORTFOLIO — лёгкая интерактивность
   ========================================================= */

(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Текущий год в футере ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Изменение шапки при скролле ---------- */
  const header = document.getElementById("siteHeader");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 16);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Бургер-меню (мобильное) ---------- */
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");

  if (burger && nav) {
    const closeMenu = () => {
      nav.classList.remove("is-mobile-open");
      burger.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };

    burger.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-mobile-open");
      burger.classList.toggle("is-open", isOpen);
      burger.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-mobile-open")) {
        closeMenu();
      }
    });
  }

  /* ---------- Появление блоков при скролле ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  if (revealEls.length && "IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    revealEls.forEach((el, i) => {
      // Лёгкий каскад — соседние элементы появляются с небольшим лагом
      el.style.transitionDelay = `${Math.min(i * 35, 280)}ms`;
      io.observe(el);
    });
  } else {
    // Фолбэк: сразу показываем всё (старые браузеры / reduce-motion)
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Параллакс фона hero ---------- */
  const heroBg = document.querySelector(".hero-bg");
  if (heroBg && !reduceMotion) {
    let ticking = false;
    const updateParallax = () => {
      const y = window.scrollY;
      // Сдвигаем фон в 5.5 раз медленнее скролла
      heroBg.style.transform = `translate3d(0, ${y * 0.18}px, 0) scale(1.04)`;
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
  }
})();
