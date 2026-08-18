(function () {
  "use strict";

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Sticky header shadow ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var mainNav = document.getElementById("main-nav");

  function closeNav() {
    if (!navToggle || !mainNav) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    mainNav.classList.remove("is-open");
  }

  function openNav() {
    if (!navToggle || !mainNav) return;
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close menu");
    mainNav.classList.add("is-open");
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      if (isOpen) closeNav(); else openNav();
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });

    document.addEventListener("click", function (e) {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      if (!isOpen) return;
      if (!mainNav.contains(e.target) && !navToggle.contains(e.target)) {
        closeNav();
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Before / After sliders ---------- */
  document.querySelectorAll("[data-ba]").forEach(function (slider) {
    var afterPanel = slider.querySelector(".ba-after");
    var handle = slider.querySelector(".ba-handle");
    var range = slider.querySelector(".ba-range");
    if (!afterPanel || !handle || !range) return;

    function setPosition(value) {
      var v = Math.min(100, Math.max(0, value));
      afterPanel.style.clipPath = "inset(0 " + (100 - v) + "% 0 0)";
      handle.style.left = v + "%";
    }

    range.addEventListener("input", function () {
      setPosition(Number(range.value));
    });

    setPosition(Number(range.value));
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var question = item.querySelector(".faq-question");
    if (!question) return;
    question.addEventListener("click", function () {
      var isOpen = item.getAttribute("data-open") === "true";
      item.closest(".faq-list").querySelectorAll(".faq-item").forEach(function (other) {
        other.setAttribute("data-open", "false");
        var q = other.querySelector(".faq-question");
        if (q) q.setAttribute("aria-expanded", "false");
      });
      item.setAttribute("data-open", isOpen ? "false" : "true");
      question.setAttribute("aria-expanded", isOpen ? "false" : "true");
    });
  });

  /* ---------- Gallery lightbox ---------- */
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll("[data-gallery-item]"));
  var lightbox = document.getElementById("lightbox");
  if (galleryItems.length && lightbox) {
    var lightboxVisual = lightbox.querySelector("[data-lightbox-visual]");
    var lightboxCaption = lightbox.querySelector("[data-lightbox-caption]");
    var closeBtn = lightbox.querySelector(".lightbox-close");
    var prevBtn = lightbox.querySelector(".lightbox-prev");
    var nextBtn = lightbox.querySelector(".lightbox-next");
    var currentIndex = 0;
    var lastFocused = null;

    function show(index) {
      currentIndex = (index + galleryItems.length) % galleryItems.length;
      var item = galleryItems[currentIndex];
      var swatch = item.getAttribute("data-swatch") || "gallery-removal";
      var caption = item.getAttribute("data-caption") || "";
      if (lightboxVisual) {
        lightboxVisual.className = "gallery-visual " + swatch;
      }
      if (lightboxCaption) lightboxCaption.textContent = caption;
    }

    function openLightbox(index) {
      lastFocused = document.activeElement;
      show(index);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      if (closeBtn) closeBtn.focus();
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused) lastFocused.focus();
    }

    galleryItems.forEach(function (item, index) {
      item.addEventListener("click", function () { openLightbox(index); });
    });
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", function () { show(currentIndex - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { show(currentIndex + 1); });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") show(currentIndex + 1);
      if (e.key === "ArrowLeft") show(currentIndex - 1);
    });
  }

  /* ---------- Estimate form (no backend — concept placeholder) ---------- */
  var form = document.getElementById("estimate-form-el");
  var status = document.getElementById("form-status");
  if (form && status) {
    var submitBtn = form.querySelector("button[type='submit']");

    function clearErrors() {
      form.querySelectorAll(".form-row.has-error").forEach(function (row) {
        row.classList.remove("has-error");
      });
    }

    function showError(field) {
      var row = field.closest(".form-row");
      if (row) row.classList.add("has-error");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearErrors();
      status.classList.remove("is-error");

      var requiredFields = form.querySelectorAll("[required]");
      var firstInvalid = null;
      requiredFields.forEach(function (field) {
        if (!field.checkValidity()) {
          showError(field);
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (firstInvalid) {
        status.textContent = "Please fill in the required fields highlighted below.";
        status.classList.add("is-error");
        firstInvalid.focus();
        return;
      }

      if (submitBtn) submitBtn.setAttribute("disabled", "true");
      status.textContent = "Sending your request…";

      window.setTimeout(function () {
        if (submitBtn) submitBtn.removeAttribute("disabled");
        status.textContent =
          "Thanks! This concept form isn't connected to a live inbox yet — on the finished site this would notify Prime Time Tree Service right away. Please call (863) 249-0125 for an immediate response.";
        form.reset();
      }, 900);
    });
  }
})();
