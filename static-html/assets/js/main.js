/* ==========================================================================
   NACENCOMM CA2 — SHARED VANILLA JS (main.js)
   Không dùng React / jQuery / thư viện ngoài.
   Xử lý: Mega Menu, Mobile Drawer, Logo Scroll-Top, Floating Contact Hub,
   Trust Ecosystem Tabs & Lightbox, FAQ Accordion, Reveal-on-Scroll, Lead Form.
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
     1. LOGO CLICK — Cuộn mượt lên đầu trang khi đang ở trang chủ
     ------------------------------------------------------------------------ */
  function initLogoScrollTop() {
    var logos = document.querySelectorAll('[data-logo-home="true"]');
    logos.forEach(function (link) {
      link.addEventListener("click", function (e) {
        if (document.body.getAttribute("data-page") === "home") {
          e.preventDefault();
          closeMegaMenu();
          closeMobileDrawer();
          window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion() ? "auto" : "smooth",
          });
          if (window.location.hash && window.history && window.history.replaceState) {
            window.history.replaceState(null, "", window.location.pathname);
          }
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. HEADER 3-COLUMN MEGA MENU
     ------------------------------------------------------------------------ */
  var megaWrap = null;
  var megaTrigger = null;
  var megaPanel = null;
  var hoverOpenTimer = null;
  var hoverCloseTimer = null;

  function openMegaMenu() {
    if (!megaTrigger || !megaPanel) return;
    megaPanel.classList.add("is-open");
    megaTrigger.setAttribute("aria-expanded", "true");
  }

  function closeMegaMenu() {
    if (!megaTrigger || !megaPanel) return;
    megaPanel.classList.remove("is-open");
    megaTrigger.setAttribute("aria-expanded", "false");
  }

  function initMegaMenu() {
    megaWrap = document.querySelector("[data-mega-wrap]");
    megaTrigger = document.querySelector("[data-mega-trigger]");
    megaPanel = document.getElementById("products-mega-menu");
    if (!megaWrap || !megaTrigger || !megaPanel) return;

    megaTrigger.addEventListener("click", function () {
      var isOpen = megaPanel.classList.contains("is-open");
      if (isOpen) closeMegaMenu();
      else openMegaMenu();
    });

    megaWrap.addEventListener("mouseenter", function () {
      if (hoverCloseTimer) {
        clearTimeout(hoverCloseTimer);
        hoverCloseTimer = null;
      }
      hoverOpenTimer = setTimeout(openMegaMenu, 120);
    });

    megaWrap.addEventListener("mouseleave", function () {
      if (hoverOpenTimer) {
        clearTimeout(hoverOpenTimer);
        hoverOpenTimer = null;
      }
      hoverCloseTimer = setTimeout(closeMegaMenu, 160);
    });

    megaWrap.addEventListener("keydown", function (e) {
      var isOpen = megaPanel.classList.contains("is-open");
      if (!isOpen) {
        if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
          if (document.activeElement === megaTrigger) {
            e.preventDefault();
            openMegaMenu();
            var first = megaPanel.querySelector("a[data-mega-item]");
            if (first) first.focus();
          }
        }
        return;
      }

      if (e.key === "Escape") {
        e.preventDefault();
        closeMegaMenu();
        megaTrigger.focus();
        return;
      }

      var items = Array.prototype.slice.call(
        megaPanel.querySelectorAll("a[data-mega-item]")
      );
      if (!items.length) return;
      var idx = items.indexOf(document.activeElement);

      if (e.key === "ArrowDown") {
        e.preventDefault();
        items[(idx + 1) % items.length].focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        items[(idx - 1 + items.length) % items.length].focus();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        items[Math.min(items.length - 1, Math.max(0, idx) + 4)].focus();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        items[Math.max(0, idx - 4)].focus();
      }
    });

    document.addEventListener("mousedown", function (e) {
      if (
        megaPanel.classList.contains("is-open") &&
        !megaWrap.contains(e.target)
      ) {
        closeMegaMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. FULL-SCREEN MOBILE DRAWER (<1024px)
     ------------------------------------------------------------------------ */
  var mobileDrawer = null;
  var burgerBtn = null;

  function openMobileDrawer() {
    if (!mobileDrawer || !burgerBtn) return;
    mobileDrawer.classList.add("is-open");
    burgerBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMobileDrawer() {
    if (!mobileDrawer || !burgerBtn) return;
    mobileDrawer.classList.remove("is-open");
    burgerBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  function initMobileDrawer() {
    mobileDrawer = document.getElementById("mobile-nav-drawer");
    burgerBtn = document.querySelector("[data-mobile-open]");
    if (!mobileDrawer || !burgerBtn) return;

    burgerBtn.addEventListener("click", function () {
      if (mobileDrawer.classList.contains("is-open")) closeMobileDrawer();
      else openMobileDrawer();
    });

    var closeBtns = mobileDrawer.querySelectorAll("[data-mobile-close]");
    closeBtns.forEach(function (btn) {
      btn.addEventListener("click", closeMobileDrawer);
    });

    // Đóng drawer khi click link điều hướng
    mobileDrawer.querySelectorAll("a[href]").forEach(function (a) {
      a.addEventListener("click", closeMobileDrawer);
    });

    // Accordion nhóm Sản phẩm trên mobile
    var mainAccBtn = mobileDrawer.querySelector("[data-mobile-products-toggle]");
    var mainAccPanel = mobileDrawer.querySelector("[data-mobile-products-panel]");
    if (mainAccBtn && mainAccPanel) {
      mainAccBtn.addEventListener("click", function () {
        var expanded = mainAccBtn.getAttribute("aria-expanded") === "true";
        mainAccBtn.setAttribute("aria-expanded", String(!expanded));
        mainAccPanel.hidden = expanded;
        var chev = mainAccBtn.querySelector(".icon");
        if (chev) chev.style.transform = expanded ? "" : "rotate(180deg)";
      });
    }

    // Accordion 3 danh mục con
    var catBtns = mobileDrawer.querySelectorAll("[data-mobile-cat-toggle]");
    catBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("aria-controls");
        var isExpanded = btn.getAttribute("aria-expanded") === "true";

        catBtns.forEach(function (other) {
          var otherId = other.getAttribute("aria-controls");
          var otherPanel = document.getElementById(otherId);
          other.setAttribute("aria-expanded", "false");
          if (otherPanel) otherPanel.hidden = true;
          var otherIcon = other.querySelector(".icon");
          if (otherIcon) otherIcon.style.transform = "";
        });

        if (!isExpanded) {
          var panel = document.getElementById(targetId);
          btn.setAttribute("aria-expanded", "true");
          if (panel) panel.hidden = false;
          var icon = btn.querySelector(".icon");
          if (icon) icon.style.transform = "rotate(180deg)";
        }
      });
    });

    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
        closeMobileDrawer();
        burgerBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. FLOATING CONTACT HUB (10s Auto-Peek + Manual Toggle)
     ------------------------------------------------------------------------ */
  function initContactHub() {
    var hub = document.querySelector("[data-contact-hub]");
    if (!hub) return;

    var trigger = hub.querySelector("[data-contact-trigger]");
    var menu = hub.querySelector("[data-contact-menu]");
    var wave = hub.querySelector("[data-contact-wave]");
    if (!trigger || !menu) return;

    var AUTO_INTERVAL = 10000;
    var AUTO_DURATION = 3200;
    var COLLAPSE_MS = 220;

    var manualOpen = false;
    var autoPeeking = false;
    var isHovering = false;
    var isFocusWithin = false;
    var peekTimer = null;
    var collapseTimer = null;
    var unmountTimer = null;

    function clearTimers() {
      if (peekTimer) { clearTimeout(peekTimer); peekTimer = null; }
      if (collapseTimer) { clearTimeout(collapseTimer); collapseTimer = null; }
      if (unmountTimer) { clearTimeout(unmountTimer); unmountTimer = null; }
    }

    function setVisualOpen(open, mode) {
      trigger.setAttribute("aria-expanded", String(open));
      if (wave) wave.style.display = open ? "none" : "";
      if (open) {
        menu.classList.remove("is-collapsing");
        menu.classList.add("is-open");
        menu.setAttribute("data-peek-mode", mode || "manual");
      } else {
        menu.classList.remove("is-open", "is-collapsing");
      }
    }

    function closeAll() {
      clearTimers();
      manualOpen = false;
      autoPeeking = false;
      setVisualOpen(false);
    }

    function startAutoCollapse() {
      if (collapseTimer) { clearTimeout(collapseTimer); collapseTimer = null; }
      if (unmountTimer) { clearTimeout(unmountTimer); unmountTimer = null; }
      menu.classList.add("is-collapsing");
      unmountTimer = setTimeout(function () {
        unmountTimer = null;
        autoPeeking = false;
        setVisualOpen(false);
        scheduleNextPeek(AUTO_INTERVAL);
      }, COLLAPSE_MS);
    }

    function scheduleNextPeek(delay) {
      if (manualOpen || prefersReducedMotion()) return;
      if (peekTimer) clearTimeout(peekTimer);
      peekTimer = setTimeout(function () {
        peekTimer = null;
        var visible =
          document.visibilityState === "visible" &&
          trigger.offsetParent !== null;
        if (
          manualOpen ||
          prefersReducedMotion() ||
          !visible ||
          isHovering ||
          isFocusWithin
        ) {
          scheduleNextPeek(AUTO_INTERVAL);
          return;
        }
        autoPeeking = true;
        setVisualOpen(true, "auto");
        collapseTimer = setTimeout(function () {
          collapseTimer = null;
          if (!isHovering && !isFocusWithin && !manualOpen) {
            startAutoCollapse();
          }
        }, AUTO_DURATION);
      }, delay);
    }

    trigger.addEventListener("click", function () {
      if (manualOpen || autoPeeking) {
        closeAll();
        scheduleNextPeek(AUTO_INTERVAL);
      } else {
        clearTimers();
        autoPeeking = false;
        manualOpen = true;
        setVisualOpen(true, "manual");
        var firstLink = menu.querySelector("a");
        if (firstLink) firstLink.focus();
      }
    });

    hub.addEventListener("mouseenter", function () {
      isHovering = true;
      if (autoPeeking && !manualOpen) {
        if (collapseTimer) { clearTimeout(collapseTimer); collapseTimer = null; }
        if (unmountTimer) {
          clearTimeout(unmountTimer);
          unmountTimer = null;
          menu.classList.remove("is-collapsing");
        }
      }
    });

    hub.addEventListener("mouseleave", function () {
      isHovering = false;
      if (autoPeeking && !manualOpen && !isFocusWithin) {
        if (collapseTimer) clearTimeout(collapseTimer);
        collapseTimer = setTimeout(function () {
          collapseTimer = null;
          if (!isHovering && !isFocusWithin && !manualOpen) startAutoCollapse();
        }, 500);
      }
    });

    hub.addEventListener("focusin", function () {
      isFocusWithin = true;
      if (autoPeeking && !manualOpen) {
        if (collapseTimer) { clearTimeout(collapseTimer); collapseTimer = null; }
        if (unmountTimer) {
          clearTimeout(unmountTimer);
          unmountTimer = null;
          menu.classList.remove("is-collapsing");
        }
      }
    });

    hub.addEventListener("focusout", function (e) {
      if (hub.contains(e.relatedTarget)) return;
      isFocusWithin = false;
      if (autoPeeking && !manualOpen && !isHovering) {
        if (collapseTimer) clearTimeout(collapseTimer);
        collapseTimer = setTimeout(function () {
          collapseTimer = null;
          if (!isHovering && !isFocusWithin && !manualOpen) startAutoCollapse();
        }, 300);
      }
    });

    menu.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", closeAll);
    });

    document.addEventListener("mousedown", function (e) {
      if ((manualOpen || autoPeeking) && !hub.contains(e.target)) {
        closeAll();
        scheduleNextPeek(AUTO_INTERVAL);
      }
    });

    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && (manualOpen || autoPeeking)) {
        closeAll();
        trigger.focus();
        scheduleNextPeek(AUTO_INTERVAL);
      }
    });

    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState !== "visible") {
        clearTimers();
        if (autoPeeking && !manualOpen) {
          autoPeeking = false;
          setVisualOpen(false);
        }
      } else if (!manualOpen && !prefersReducedMotion()) {
        scheduleNextPeek(AUTO_INTERVAL);
      }
    });

    if (!prefersReducedMotion()) {
      scheduleNextPeek(AUTO_INTERVAL);
    }
  }

  /* ------------------------------------------------------------------------
     5. TRUST ECOSYSTEM TABS & AWARDS LIGHTBOX MODAL
     ------------------------------------------------------------------------ */
  function initTrustEcosystem() {
    var sections = document.querySelectorAll("[data-trust-ecosystem]");
    sections.forEach(function (sec) {
      var tabs = Array.prototype.slice.call(sec.querySelectorAll('[role="tab"]'));
      var panels = Array.prototype.slice.call(sec.querySelectorAll('[role="tabpanel"]'));

      function activateTab(idx, shouldFocus) {
        tabs.forEach(function (t, i) {
          var active = i === idx;
          t.setAttribute("aria-selected", String(active));
          t.setAttribute("tabindex", active ? "0" : "-1");
        });
        panels.forEach(function (p, i) {
          p.hidden = i !== idx;
        });
        if (shouldFocus && tabs[idx]) tabs[idx].focus();
      }

      tabs.forEach(function (tab, idx) {
        tab.addEventListener("click", function () {
          activateTab(idx, false);
        });
        tab.addEventListener("keydown", function (e) {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            activateTab((idx + 1) % tabs.length, true);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            activateTab((idx - 1 + tabs.length) % tabs.length, true);
          } else if (e.key === "Home") {
            e.preventDefault();
            activateTab(0, true);
          } else if (e.key === "End") {
            e.preventDefault();
            activateTab(tabs.length - 1, true);
          }
        });
      });
    });

    // Lightbox Modal cho Chứng nhận / Giải thưởng
    var lightbox = document.getElementById("award-lightbox");
    if (!lightbox) return;

    var lbImg = lightbox.querySelector("[data-lightbox-img]");
    var lbTitle = lightbox.querySelector("[data-lightbox-title]");
    var lbIssuer = lightbox.querySelector("[data-lightbox-issuer]");
    var lbYear = lightbox.querySelector("[data-lightbox-year]");
    var lbCloseBtns = lightbox.querySelectorAll("[data-lightbox-close]");
    var lastTrigger = null;

    function openLightbox(trigger) {
      lastTrigger = trigger;
      if (lbImg) {
        lbImg.src = trigger.getAttribute("data-award-img") || "";
        lbImg.alt = trigger.getAttribute("data-award-title") || "";
      }
      if (lbTitle) lbTitle.textContent = trigger.getAttribute("data-award-title") || "";
      if (lbIssuer) lbIssuer.textContent = trigger.getAttribute("data-award-issuer") || "";
      var yearVal = trigger.getAttribute("data-award-year") || "";
      if (lbYear) {
        lbYear.textContent = yearVal ? "Năm: " + yearVal : "";
        lbYear.style.display = yearVal ? "" : "none";
      }
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
      var firstClose = lightbox.querySelector("[data-lightbox-close]");
      if (firstClose) firstClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      document.body.style.overflow = "";
      if (lastTrigger) {
        lastTrigger.focus();
        lastTrigger = null;
      }
    }

    document.querySelectorAll("[data-award-open]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openLightbox(btn);
      });
    });

    lbCloseBtns.forEach(function (btn) {
      btn.addEventListener("click", closeLightbox);
    });

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    window.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "Tab") {
        var focusables = lightbox.querySelectorAll(
          'button, [href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. FAQ ACCORDION (Dùng chung cho Trang chủ, Bảng giá, Sản phẩm)
     ------------------------------------------------------------------------ */
  function initFaqAccordions() {
    document.querySelectorAll("[data-faq-group]").forEach(function (group) {
      var btns = group.querySelectorAll("[data-faq-btn]");
      btns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var isOpen = btn.getAttribute("aria-expanded") === "true";
          var targetId = btn.getAttribute("aria-controls");
          var panel = document.getElementById(targetId);

          // Đóng các câu khác trong cùng nhóm
          btns.forEach(function (other) {
            var oid = other.getAttribute("aria-controls");
            var op = document.getElementById(oid);
            other.setAttribute("aria-expanded", "false");
            if (op) op.hidden = true;
          });

          if (!isOpen) {
            btn.setAttribute("aria-expanded", "true");
            if (panel) panel.hidden = false;
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. REVEAL ON SCROLL (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initRevealOnScroll() {
    var nodes = document.querySelectorAll("[data-reveal]");
    if (!nodes.length) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("is-revealed"); });
      return;
    }

    document.documentElement.classList.add("js-ready");

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    nodes.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     8. LEAD FORM VALIDATION & STATIC SUBMISSION
     TODO-BACKEND: Khi tích hợp API, thay đoạn redirect bằng fetch('/api/leads', { method: 'POST', ... })
     ------------------------------------------------------------------------ */
  function initLeadForms() {
    document.querySelectorAll("[data-lead-form]").forEach(function (form) {
      var errBox = form.querySelector("[data-form-error]");
      var errText = form.querySelector("[data-form-error-text]");
      var thankYouUrl = form.getAttribute("data-thankyou-url") || "cam-on/index.html";
      var formType = form.getAttribute("data-form-type") || "consult";

      // Đọc ?product= trên URL nếu có
      var params = new URLSearchParams(window.location.search);
      var qProd = params.get("product");
      var prodSelect = form.querySelector('select[name="product"]');
      if (qProd && prodSelect) {
        var exists = Array.prototype.some.call(prodSelect.options, function (o) {
          return o.value === qProd;
        });
        if (exists) prodSelect.value = qProd;
      }

      function showError(msg) {
        if (errText) errText.textContent = msg;
        if (errBox) errBox.classList.add("is-visible");
      }

      function hideError() {
        if (errBox) errBox.classList.remove("is-visible");
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        hideError();

        // Kiểm tra honeypot chống spam bot
        var honeypot = form.querySelector('input[name="website"]');
        if (honeypot && honeypot.value.trim() !== "") {
          return;
        }

        var nameInput = form.querySelector('input[name="name"]');
        var phoneInput = form.querySelector('input[name="phone"]');
        var emailInput = form.querySelector('input[name="email"]');
        var consentInput = form.querySelector('input[name="consent"]');

        var nameVal = nameInput ? nameInput.value.trim() : "";
        var phoneRaw = phoneInput ? phoneInput.value.trim() : "";
        var phoneClean = phoneRaw.replace(/[\s.\-()]/g, "");
        var emailVal = emailInput ? emailInput.value.trim() : "";
        var productVal = prodSelect ? prodSelect.value : "";

        if (!nameVal || nameVal.length < 2) {
          showError("Vui lòng nhập họ và tên người liên hệ.");
          if (nameInput) nameInput.focus();
          return;
        }

        if (!/^(0|\+84|84)\d{9,10}$/.test(phoneClean)) {
          showError("Vui lòng nhập số điện thoại hợp lệ (10 số, bắt đầu bằng số 0).");
          if (phoneInput) phoneInput.focus();
          return;
        }

        if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
          showError("Địa chỉ email không đúng định dạng.");
          if (emailInput) emailInput.focus();
          return;
        }

        if (consentInput && !consentInput.checked) {
          showError("Quý khách vui lòng tích đồng ý để Nacencomm xử lý thông tin liên hệ.");
          consentInput.focus();
          return;
        }

        // TODO-BACKEND: Gửi POST JSON lên endpoint thực tế (VD: /api/leads) trước khi chuyển trang cảm ơn
        var refCode =
          "CA2-" +
          new Date().getFullYear() +
          "-" +
          Math.floor(100000 + Math.random() * 900000);
        var qs =
          "?ref=" +
          encodeURIComponent(refCode) +
          "&type=" +
          encodeURIComponent(formType) +
          (productVal ? "&product=" + encodeURIComponent(productVal) : "");
        window.location.href = thankYouUrl + qs;
      });
    });
  }

  /* ------------------------------------------------------------------------
     KHỞI TẠO KHI DOM SẴN SÀNG
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initLogoScrollTop();
    initMegaMenu();
    initMobileDrawer();
    initContactHub();
    initTrustEcosystem();
    initFaqAccordions();
    initRevealOnScroll();
    initLeadForms();
  });
})();
