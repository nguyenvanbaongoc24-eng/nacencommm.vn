/* ==========================================================================
   NACENCOMM CA2 — HOMEPAGE VANILLA JS (home.js)
   Xử lý: Hero Carousel 4 slide (5.5s), Demo Ký số 4 bước (6s),
   Giải pháp theo vai trò (4 tabs), Carousel sản phẩm (lọc + autoplay 6s),
   Carousel tin tức.
   ========================================================================== */

(function () {
  "use strict";

  var prefersReducedMotion = function () {
    return (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  };

  /* ------------------------------------------------------------------------
     1. HERO CAROUSEL (4 Slides, 5.5s Autoplay, Prev/Next, Dots, Play/Pause)
     ------------------------------------------------------------------------ */
  function initHeroCarousel() {
    var root = document.querySelector("[data-hero-carousel]");
    if (!root) return;

    var slides = Array.prototype.slice.call(root.querySelectorAll("[data-hero-slide]"));
    var dots = Array.prototype.slice.call(root.querySelectorAll("[data-hero-dot]"));
    var prevBtn = root.querySelector("[data-hero-prev]");
    var nextBtn = root.querySelector("[data-hero-next]");
    var pauseBtn = root.querySelector("[data-hero-pause]");
    if (!slides.length) return;

    var active = 0;
    var isPaused = false;
    var isHovered = false;
    var isFocused = false;
    var isTabVisible = !document.hidden;
    var isInView = true;
    var timer = null;
    var INTERVAL = 5500;

    function render() {
      slides.forEach(function (s, i) {
        var on = i === active;
        s.classList.toggle("is-active", on);
        s.setAttribute("aria-hidden", String(!on));
      });
      dots.forEach(function (d, i) {
        d.classList.toggle("is-active", i === active);
        d.setAttribute("aria-current", i === active ? "true" : "false");
      });
    }

    function goNext() {
      active = (active + 1) % slides.length;
      render();
    }

    function goPrev() {
      active = (active - 1 + slides.length) % slides.length;
      render();
    }

    function syncTimer() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      var shouldRun =
        !isPaused &&
        !isHovered &&
        !isFocused &&
        isTabVisible &&
        isInView &&
        !prefersReducedMotion();
      if (shouldRun) {
        timer = setInterval(goNext, INTERVAL);
      }
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { goPrev(); syncTimer(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goNext(); syncTimer(); });

    dots.forEach(function (dot, idx) {
      dot.addEventListener("click", function () {
        active = idx;
        render();
        syncTimer();
      });
    });

    if (pauseBtn) {
      pauseBtn.addEventListener("click", function () {
        isPaused = !isPaused;
        pauseBtn.setAttribute(
          "aria-label",
          isPaused ? "Bật tự động chuyển slide" : "Tạm dừng tự động chuyển slide"
        );
        var pauseIcon = pauseBtn.querySelector("[data-icon-pause]");
        var playIcon = pauseBtn.querySelector("[data-icon-play]");
        if (pauseIcon) pauseIcon.style.display = isPaused ? "none" : "";
        if (playIcon) playIcon.style.display = isPaused ? "" : "none";
        syncTimer();
      });
    }

    root.addEventListener("mouseenter", function () { isHovered = true; syncTimer(); });
    root.addEventListener("mouseleave", function () { isHovered = false; syncTimer(); });
    root.addEventListener("focusin", function () { isFocused = true; syncTimer(); });
    root.addEventListener("focusout", function (e) {
      if (!root.contains(e.relatedTarget)) { isFocused = false; syncTimer(); }
    });

    document.addEventListener("visibilitychange", function () {
      isTabVisible = !document.hidden;
      syncTimer();
    });

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          isInView = Boolean(entries[0] && entries[0].isIntersecting);
          syncTimer();
        },
        { threshold: 0.1 }
      );
      io.observe(root);
    }

    render();
    syncTimer();
  }

  /* ------------------------------------------------------------------------
     2. SIGNING MOMENT 4-STEP DEMO (6s auto-advance + reset on scroll into view)
     ------------------------------------------------------------------------ */
  function initSigningMoment() {
    var sec = document.getElementById("signing-moment-demo");
    if (!sec) return;

    var phoneFrame = sec.querySelector("[data-iphone-frame]");
    var views = Array.prototype.slice.call(sec.querySelectorAll("[data-phone-view]"));
    var stepCards = Array.prototype.slice.call(sec.querySelectorAll("[data-signing-step]"));
    var replayBtn = sec.querySelector("[data-signing-replay]");
    if (!views.length || !stepCards.length) return;

    var current = 0;
    var timer = null;
    var inView = false;
    var wasOut = true;
    var DURATION = 6000;

    function renderStep() {
      if (phoneFrame) {
        phoneFrame.classList.toggle("is-dark-screen", current === 2);
      }
      views.forEach(function (v, i) {
        v.classList.toggle("is-active", i === current);
      });
      stepCards.forEach(function (card, i) {
        var isActive = i === current;
        var isPast = i < current;
        card.classList.toggle("is-active", isActive);
        card.classList.toggle("is-past", isPast);

        // Khởi động lại thanh tiến trình CSS cho bước đang chạy
        var bar = card.querySelector(".step-card__progress");
        if (bar && isActive) {
          bar.style.animation = "none";
          void bar.offsetWidth;
          bar.style.animation = "";
        }

        var statusEl = card.querySelector("[data-step-status]");
        if (statusEl) {
          statusEl.textContent = isActive
            ? "Đang xử lý (6s)"
            : isPast
            ? "Đã xong"
            : "Chờ";
        }
      });
    }

    function startTimer() {
      if (timer) clearInterval(timer);
      if (!inView || prefersReducedMotion()) return;
      timer = setInterval(function () {
        current = (current + 1) % stepCards.length;
        renderStep();
      }, DURATION);
    }

    stepCards.forEach(function (card, idx) {
      card.addEventListener("click", function () {
        current = idx;
        renderStep();
        startTimer();
      });
    });

    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        current = 0;
        renderStep();
        startTimer();
      });
    }

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          var entry = entries[0];
          if (entry && entry.isIntersecting) {
            if (wasOut) {
              current = 0;
              wasOut = false;
              renderStep();
            }
            inView = true;
            startTimer();
          } else {
            wasOut = true;
            inView = false;
            if (timer) {
              clearInterval(timer);
              timer = null;
            }
          }
        },
        { threshold: 0.25 }
      );
      io.observe(sec);
    }

    renderStep();
  }

  /* ------------------------------------------------------------------------
     3. SOLUTION GROUPS (4-ROLE SWITCHER)
     ------------------------------------------------------------------------ */
  function initRoleSolutions() {
    var root = document.querySelector("[data-role-solutions]");
    if (!root) return;

    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(root.querySelectorAll("[data-role-panel]"));

    tabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t, i) {
          t.setAttribute("aria-selected", String(i === idx));
        });
        panels.forEach(function (p, i) {
          p.hidden = i !== idx;
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. PRODUCT CAROUSEL (Category Filter + Track Scroll + Dots + Autoplay 6s)
     ------------------------------------------------------------------------ */
  function initProductCarousel() {
    var sec = document.getElementById("products");
    if (!sec) return;

    var track = sec.querySelector("[data-prod-track]");
    var cards = Array.prototype.slice.call(sec.querySelectorAll("[data-prod-card]"));
    var tabs = Array.prototype.slice.call(sec.querySelectorAll("[data-prod-tab]"));
    var prevBtn = sec.querySelector("[data-prod-prev]");
    var nextBtn = sec.querySelector("[data-prod-next]");
    var pauseBtn = sec.querySelector("[data-prod-pause]");
    var dotsWrap = sec.querySelector("[data-prod-dots]");
    if (!track || !cards.length) return;

    var isPaused = false;
    var isHovered = false;
    var isFocused = false;
    var timer = null;
    var totalPages = 3;

    function getVisibleCards() {
      return cards.filter(function (c) { return !c.classList.contains("hidden"); });
    }

    function rebuildDots() {
      if (!dotsWrap) return;
      var count = getVisibleCards().length;
      totalPages = count <= 3 ? 1 : Math.ceil(count / 3);
      dotsWrap.innerHTML = "";
      if (pauseBtn) pauseBtn.style.display = totalPages > 1 ? "" : "none";
      if (totalPages <= 1) return;

      for (var i = 0; i < totalPages; i++) {
        (function (pageIdx) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "carousel-dot-btn" + (pageIdx === 0 ? " is-active" : "");
          btn.setAttribute("aria-label", "Trang sản phẩm " + (pageIdx + 1) + " trên " + totalPages);
          var bar = document.createElement("span");
          bar.className = "carousel-dot-bar";
          btn.appendChild(bar);
          btn.addEventListener("click", function () {
            track.scrollTo({ left: pageIdx * track.clientWidth, behavior: "smooth" });
          });
          dotsWrap.appendChild(btn);
        })(i);
      }
    }

    function updateNavState() {
      if (prevBtn) prevBtn.disabled = track.scrollLeft <= 10;
      if (nextBtn) {
        nextBtn.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 10;
      }
      if (dotsWrap && totalPages > 1) {
        var page = Math.min(
          Math.round(track.scrollLeft / Math.max(track.clientWidth, 1)),
          totalPages - 1
        );
        var dotBtns = dotsWrap.querySelectorAll(".carousel-dot-btn");
        dotBtns.forEach(function (d, i) {
          d.classList.toggle("is-active", i === page);
        });
      }
    }

    function syncAutoplay() {
      if (timer) { clearInterval(timer); timer = null; }
      if (isPaused || isHovered || isFocused || document.hidden || prefersReducedMotion() || totalPages <= 1) {
        return;
      }
      timer = setInterval(function () {
        var maxScroll = track.scrollWidth - track.clientWidth;
        if (track.scrollLeft >= maxScroll - 15) {
          track.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          track.scrollTo({ left: track.scrollLeft + track.clientWidth, behavior: "smooth" });
        }
      }, 6000);
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var cat = tab.getAttribute("data-prod-tab");
        tabs.forEach(function (t) {
          t.setAttribute("aria-selected", String(t === tab));
        });
        cards.forEach(function (card) {
          var match = cat === "all" || card.getAttribute("data-prod-cat") === cat;
          card.classList.toggle("hidden", !match);
        });
        track.scrollTo({ left: 0, behavior: "smooth" });
        rebuildDots();
        setTimeout(updateNavState, 60);
        syncAutoplay();
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        track.scrollTo({ left: Math.max(0, track.scrollLeft - track.clientWidth * 0.85), behavior: "smooth" });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        var max = track.scrollWidth - track.clientWidth;
        track.scrollTo({ left: Math.min(max, track.scrollLeft + track.clientWidth * 0.85), behavior: "smooth" });
      });
    }
    if (pauseBtn) {
      pauseBtn.addEventListener("click", function () {
        isPaused = !isPaused;
        var lbl = pauseBtn.querySelector("[data-pause-label]");
        if (lbl) lbl.textContent = isPaused ? "Tiếp tục" : "Tạm dừng";
        pauseBtn.setAttribute(
          "aria-label",
          isPaused ? "Bật tự động chuyển trang" : "Tạm dừng tự động chuyển trang"
        );
        syncAutoplay();
      });
    }

    // Nút "Nhận báo giá" trên card sản phẩm → tự chọn sản phẩm trong form tư vấn cuối trang
    sec.querySelectorAll("[data-select-product]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        var slug = btn.getAttribute("data-select-product");
        var sel = document.getElementById("solution");
        if (sel && slug) sel.value = slug;
        var formSec = document.getElementById("consult-form");
        if (formSec) {
          formSec.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
        }
      });
    });

    track.addEventListener("scroll", updateNavState, { passive: true });
    sec.addEventListener("mouseenter", function () { isHovered = true; syncAutoplay(); });
    sec.addEventListener("mouseleave", function () { isHovered = false; syncAutoplay(); });
    sec.addEventListener("focusin", function () { isFocused = true; syncAutoplay(); });
    sec.addEventListener("focusout", function (e) {
      if (!sec.contains(e.relatedTarget)) { isFocused = false; syncAutoplay(); }
    });

    rebuildDots();
    updateNavState();
    syncAutoplay();
  }

  /* ------------------------------------------------------------------------
     5. NEWS CAROUSEL
     ------------------------------------------------------------------------ */
  function initNewsCarousel() {
    var sec = document.getElementById("knowledge-news");
    if (!sec) return;
    var track = sec.querySelector("[data-news-track]");
    var prevBtn = sec.querySelector("[data-news-prev]");
    var nextBtn = sec.querySelector("[data-news-next]");
    if (!track) return;

    function updateState() {
      if (prevBtn) prevBtn.disabled = track.scrollLeft <= 4;
      if (nextBtn) nextBtn.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
    }

    function scrollByCard(dir) {
      var first = track.firstElementChild;
      var step = first ? first.offsetWidth + 24 : 340;
      var target =
        dir === "right"
          ? Math.min(track.scrollLeft + step, track.scrollWidth - track.clientWidth)
          : Math.max(track.scrollLeft - step, 0);
      track.scrollTo({ left: target, behavior: "smooth" });
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { scrollByCard("left"); });
    if (nextBtn) nextBtn.addEventListener("click", function () { scrollByCard("right"); });
    track.addEventListener("scroll", updateState, { passive: true });
    updateState();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeroCarousel();
    initSigningMoment();
    initRoleSolutions();
    initProductCarousel();
    initNewsCarousel();
  });
})();
