/* ==========================================================================
   NACENCOMM CA2 — PRICING PAGE VANILLA JS (pricing.js)
   Xử lý: Chuyển đối tượng (DN / Cá nhân), Chuyển VAT (Chưa / Đã gồm VAT),
   Sticky Sub-Nav + Scroll-Spy, Segmented Controls, Ước tính HĐĐT & HĐĐ,
   Điền sẵn ghi chú khi chọn gói, Ẩn thanh CTA mobile khi thấy form.
   ========================================================================== */

(function () {
  "use strict";

  function formatVnd(n) {
    return Math.round(n).toLocaleString("vi-VN") + "đ";
  }

  var state = {
    persona: "business",
    includeVat: false,
    usbAudience: "organization",
    usbAction: "new",
    rsAudience: "organization",
    efyType: "labor",
    eInvoiceLine: "einvoice",
  };

  /* Dữ liệu tính toán cho Estimator (khớp 100% data/pricing.ts) */
  var CA2_SP_TIERS = [
    { name: "SP-Lite", qty: 10, qtyLabel: "10 HĐ", unit: 0, total: 0, contact: false },
    { name: "SP-100", qty: 100, qtyLabel: "100 HĐ", unit: 2500, total: 250000, contact: false },
    { name: "SP-300", qty: 300, qtyLabel: "300 HĐ", unit: 2300, total: 690000, contact: false },
    { name: "SP-500", qty: 500, qtyLabel: "500 HĐ", unit: 2200, total: null, contact: true, contactLabel: "Liên hệ" },
    { name: "SP-1000", qty: 1000, qtyLabel: "1.000 HĐ", unit: 2100, total: 2100000, contact: false },
    { name: "SP-2000", qty: 2000, qtyLabel: "2.000 HĐ", unit: 2000, total: 4000000, contact: false },
    { name: "SP-5000", qty: 5000, qtyLabel: "5.000 HĐ", unit: 1900, total: 9500000, contact: false },
    { name: "SP-MAX", qty: null, qtyLabel: "≥ 10.000 HĐ", unit: 1500, total: null, contact: true, contactLabel: "Liên hệ tư vấn" },
  ];

  var EINVOICE_TIERS = {
    einvoice: {
      label: "CA2-eInvoice",
      min: 100, max: 12000, step: 100, defaultVol: 1000,
      ticks: ["300", "1.000", "5.000", "10.000+"],
      plans: [
        { name: "CA2-eI300", qty: 300, unit: 1000, total: 800000, setup: 500000 },
        { name: "CA2-eI500", qty: 500, unit: 850, total: 925000, setup: 500000 },
        { name: "CA2-eI1.000", qty: 1000, unit: 675, total: 1175000, setup: 500000 },
        { name: "CA2-eI2.000", qty: 2000, unit: 550, total: 1600000, setup: 500000 },
        { name: "CA2-eI5.000", qty: 5000, unit: 450, total: 2750000, setup: 500000 },
        { name: "CA2-eI10.000", qty: 10000, unit: 350, total: 4000000, setup: 500000 },
        { name: "CA2-eIExtra", qty: null, unit: 300, total: null, setup: 500000, contact: true, contactLabel: "Liên hệ tư vấn" },
      ],
    },
    mtt: {
      label: "Hóa đơn máy tính tiền (MTT)",
      min: 1000, max: 55000, step: 1000, defaultVol: 10000,
      ticks: ["5.000", "10.000", "20.000", "50.000+"],
      plans: [
        { name: "CA2eI-MTT 5.000", qty: 5000, unit: 100, total: 1000000, setup: 500000 },
        { name: "CA2eI-MTT 10.000", qty: 10000, unit: 80, total: 1300000, setup: 500000 },
        { name: "CA2eI-MTT 20.000", qty: 20000, unit: 70, total: 1900000, setup: 500000 },
        { name: "CA2eI-MTT 50.000", qty: 50000, unit: 50, total: null, setup: 500000, contact: true, contactLabel: "Liên hệ" },
        { name: "CA2eI-MTT Extra", qty: null, unit: 50, total: null, setup: 500000, contact: true, contactLabel: "Liên hệ tư vấn" },
      ],
    },
    ivm: {
      label: "Quản lý HĐ đầu vào CA2-IVM",
      min: 100, max: 11000, step: 100, defaultVol: 1000,
      ticks: ["100", "1.000", "5.000", "10.000"],
      plans: [
        { name: "IVM-100", qty: 100, unit: 1000, total: 100000, setup: 0 },
        { name: "IVM-300", qty: 300, unit: 667, total: 200000, setup: 0 },
        { name: "IVM-500", qty: 500, unit: 580, total: 290000, setup: 0 },
        { name: "IVM-700", qty: 700, unit: 543, total: 380000, setup: 0 },
        { name: "IVM-1000", qty: 1000, unit: 500, total: 500000, setup: 0 },
        { name: "IVM-3000", qty: 3000, unit: 330, total: 990000, setup: 0 },
        { name: "IVM-5000", qty: 5000, unit: 240, total: 1200000, setup: 0 },
        { name: "IVM-10.000", qty: 10000, unit: 200, total: null, setup: 0, contact: true, contactLabel: "Liên hệ" },
      ],
    },
  };

  /* Cập nhật thanh trượt pill của SegmentedControl */
  function syncSegmented(groupEl, activeVal) {
    if (!groupEl) return;
    var btns = Array.prototype.slice.call(groupEl.querySelectorAll('[role="tab"]'));
    var pill = groupEl.querySelector(".segmented__pill");
    var activeIdx = 0;
    btns.forEach(function (b, i) {
      var on = b.getAttribute("data-seg-val") === activeVal;
      b.setAttribute("aria-selected", String(on));
      b.setAttribute("tabindex", on ? "0" : "-1");
      if (on) activeIdx = i;
    });
    if (pill && btns.length) {
      pill.style.width = "calc((100% - 8px) / " + btns.length + ")";
      pill.style.transform = "translateX(" + activeIdx * 100 + "%)";
    }
  }

  /* Cập nhật toàn bộ giá trị Chưa VAT / Đã gồm VAT & Hero mini preview */
  function updateVatDisplays() {
    var incl = state.includeVat;
    document.querySelectorAll("[data-price-excl][data-price-incl]").forEach(function (el) {
      el.textContent = incl
        ? el.getAttribute("data-price-incl")
        : el.getAttribute("data-price-excl");
    });

    document.querySelectorAll("[data-vat-label-8]").forEach(function (el) {
      el.textContent = incl ? "Đã gồm VAT (8%)" : "Chưa gồm VAT (8%)";
    });
    document.querySelectorAll("[data-vat-label-10]").forEach(function (el) {
      el.textContent = incl ? "Đã gồm VAT (10%)" : "Chưa gồm VAT (10%)";
    });
    document.querySelectorAll("[data-vat-short]").forEach(function (el) {
      el.textContent = incl ? "Đã gồm VAT" : "Chưa VAT";
    });

    // Hero mini preview theo persona + VAT
    var usbEl = document.querySelector("[data-preview-usb]");
    var rsEl = document.querySelector("[data-preview-rs]");
    var personaLabel = document.querySelector("[data-preview-persona]");
    if (personaLabel) {
      personaLabel.textContent =
        "Xem nhanh · " + (state.persona === "business" ? "Doanh nghiệp" : "Cá nhân & HKD");
    }
    if (usbEl) {
      var usbVal =
        state.persona === "business"
          ? incl ? "1.793.880đ" : "1.661.000đ"
          : incl ? "1.069.200đ" : "990.000đ";
      usbEl.textContent = usbVal;
    }
    if (rsEl) {
      var rsVal =
        state.persona === "business"
          ? incl ? "1.226.880đ" : "1.136.000đ"
          : incl ? "196.344đ" : "181.800đ";
      rsEl.textContent = rsVal;
    }
  }

  /* Lọc thẻ USB Token */
  function filterUsbCards() {
    document.querySelectorAll("[data-usb-card]").forEach(function (card) {
      var match =
        card.getAttribute("data-usb-aud") === state.usbAudience &&
        card.getAttribute("data-usb-act") === state.usbAction;
      card.classList.toggle("hidden", !match);
    });
  }

  /* Lọc thẻ Remote Signing */
  function filterRsCards() {
    document.querySelectorAll("[data-rs-card]").forEach(function (card) {
      var match = card.getAttribute("data-rs-aud") === state.rsAudience;
      card.classList.toggle("hidden", !match);
    });
  }

  /* Lọc thẻ EFY */
  function filterEfyCards() {
    document.querySelectorAll("[data-efy-card]").forEach(function (card) {
      var match = card.getAttribute("data-efy-type") === state.efyType;
      card.classList.toggle("hidden", !match);
    });
    var efyTitle = document.querySelector("[data-efy-notice-title]");
    if (efyTitle) {
      efyTitle.textContent =
        state.efyType === "labor"
          ? "Hợp đồng lao động điện tử EFY"
          : "Hợp đồng thương mại điện tử EFY";
    }
  }

  /* Lọc bảng/thẻ Hóa đơn điện tử */
  function filterEInvoice() {
    document.querySelectorAll("[data-inv-panel]").forEach(function (panel) {
      var match = panel.getAttribute("data-inv-panel") === state.eInvoiceLine;
      panel.classList.toggle("hidden", !match);
    });
    var desc = document.querySelector("[data-inv-desc]");
    if (desc) {
      desc.textContent =
        state.eInvoiceLine === "ivm"
          ? "CA2-IVM quản lý hóa đơn điện tử đầu vào theo năm — không tính phí khởi tạo, không chịu thuế VAT."
          : "Tổng thanh toán đã bao gồm phí khởi tạo 500.000đ thu duy nhất lần đầu đăng ký. Sản phẩm phần mềm không chịu thuế VAT.";
    }
    syncInvoiceEstimatorLine();
  }

  /* Contract Estimator */
  function initContractEstimator() {
    var slider = document.getElementById("contract-est-slider");
    var input = document.getElementById("contract-est-input");
    var codeEl = document.querySelector("[data-c-est-code]");
    var qtyEl = document.querySelector("[data-c-est-qty]");
    var priceEl = document.querySelector("[data-c-est-price]");
    var unitEl = document.querySelector("[data-c-est-unit]");
    var ctaBtn = document.querySelector("[data-c-est-cta]");
    if (!slider || !input) return;

    function update(raw) {
      var vol = Math.max(1, Math.min(15000, Math.floor(Number(raw) || 1)));
      slider.value = String(Math.min(12000, vol));
      input.value = String(vol);

      var found = CA2_SP_TIERS[CA2_SP_TIERS.length - 1];
      for (var i = 0; i < CA2_SP_TIERS.length; i++) {
        if (CA2_SP_TIERS[i].qty !== null && vol <= CA2_SP_TIERS[i].qty) {
          found = CA2_SP_TIERS[i];
          break;
        }
      }

      if (codeEl) codeEl.textContent = found.name;
      if (qtyEl) qtyEl.textContent = found.qtyLabel;
      if (priceEl) {
        if (found.contact || found.total === null) {
          priceEl.textContent = found.contactLabel || "Liên hệ tư vấn";
          priceEl.style.color = "var(--color-primary-700)";
        } else if (found.total === 0) {
          priceEl.textContent = "Miễn phí (vĩnh viễn)";
          priceEl.style.color = "var(--color-primary-700)";
        } else {
          priceEl.textContent = formatVnd(found.total);
          priceEl.style.color = "var(--color-fg)";
        }
      }
      if (unitEl) {
        unitEl.textContent = found.contact
          ? "Không chịu VAT · Liên hệ xác nhận"
          : found.unit === 0
          ? "0đ/HĐ · Không chịu VAT"
          : formatVnd(found.unit) + "/HĐ · Không chịu VAT";
      }
      if (ctaBtn) {
        ctaBtn.setAttribute(
          "data-quote-note",
          "Quan tâm gói Hợp đồng điện tử " + found.name + " (ước tính " + vol.toLocaleString("vi-VN") + " HĐ/năm)."
        );
      }
    }

    slider.addEventListener("input", function () { update(slider.value); });
    input.addEventListener("input", function () { update(input.value); });
    update(300);
  }

  /* Invoice Estimator */
  var invVolumes = { einvoice: 1000, mtt: 10000, ivm: 1000 };

  function syncInvoiceEstimatorLine() {
    var cfg = EINVOICE_TIERS[state.eInvoiceLine];
    var titleEl = document.querySelector("[data-i-est-title]");
    var slider = document.getElementById("invoice-est-slider");
    var input = document.getElementById("invoice-est-input");
    var ticksWrap = document.querySelector("[data-i-est-ticks]");
    if (!cfg || !slider || !input) return;

    if (titleEl) titleEl.textContent = "Ước tính gói " + cfg.label + " theo số hóa đơn/năm";
    slider.min = String(cfg.min);
    slider.max = String(cfg.max);
    slider.step = String(cfg.step);
    if (ticksWrap) {
      ticksWrap.innerHTML = cfg.ticks.map(function (t) { return "<span>" + t + "</span>"; }).join("");
    }
    updateInvoiceEstimator(invVolumes[state.eInvoiceLine]);
  }

  function updateInvoiceEstimator(raw) {
    var cfg = EINVOICE_TIERS[state.eInvoiceLine];
    var slider = document.getElementById("invoice-est-slider");
    var input = document.getElementById("invoice-est-input");
    var codeEl = document.querySelector("[data-i-est-code]");
    var labelEl = document.querySelector("[data-i-est-cost-label]");
    var priceEl = document.querySelector("[data-i-est-price]");
    var unitEl = document.querySelector("[data-i-est-unit]");
    var ctaBtn = document.querySelector("[data-i-est-cta]");
    if (!cfg || !slider || !input) return;

    var vol = Math.max(1, Math.min(200000, Math.floor(Number(raw) || 1)));
    invVolumes[state.eInvoiceLine] = vol;
    slider.value = String(Math.min(cfg.max, vol));
    input.value = String(vol);

    var plans = cfg.plans;
    var found = plans[plans.length - 1];
    for (var i = 0; i < plans.length; i++) {
      if (plans[i].qty !== null && vol <= plans[i].qty) {
        found = plans[i];
        break;
      }
    }

    if (codeEl) codeEl.textContent = found.name;
    if (labelEl) {
      labelEl.textContent = found.setup > 0 ? "Tổng thanh toán (gồm khởi tạo)" : "Chi phí theo năm";
    }
    if (priceEl) {
      if (found.contact || found.total === null) {
        priceEl.textContent = found.contactLabel || "Liên hệ tư vấn";
        priceEl.style.color = "var(--color-primary-700)";
      } else {
        priceEl.textContent = formatVnd(found.total);
        priceEl.style.color = "var(--color-fg)";
      }
    }
    if (unitEl) {
      unitEl.textContent = found.contact
        ? "Không chịu VAT · Liên hệ xác nhận"
        : formatVnd(found.unit) + "/tờ · Không chịu VAT";
    }
    if (ctaBtn) {
      ctaBtn.setAttribute(
        "data-quote-note",
        "Quan tâm gói " + found.name + " (" + cfg.label + ", ước tính " + vol.toLocaleString("vi-VN") + " hóa đơn/năm)."
      );
    }
  }

  /* Scroll-spy cho Sticky Sub-Nav & Ẩn Mobile Sticky Bar */
  function initStickySubnav() {
    var nav = document.querySelector("[data-pricing-subnav]");
    var track = document.querySelector("[data-subnav-track]");
    var indicator = document.querySelector("[data-subnav-indicator]");
    if (!nav || !track) return;

    var links = Array.prototype.slice.call(track.querySelectorAll("[data-subnav-link]"));

    function setActive(id) {
      var activeLink = null;
      links.forEach(function (l) {
        var on = l.getAttribute("data-subnav-link") === id;
        l.classList.toggle("is-active", on);
        if (on) activeLink = l;
      });
      if (indicator && activeLink) {
        indicator.style.width = activeLink.offsetWidth + "px";
        indicator.style.transform = "translateX(" + activeLink.offsetLeft + "px)";
      }
    }

    links.forEach(function (l) {
      l.addEventListener("click", function () {
        setActive(l.getAttribute("data-subnav-link"));
      });
    });

    window.addEventListener(
      "scroll",
      function () {
        nav.classList.toggle("is-compact", window.scrollY > 360);
      },
      { passive: true }
    );

    if ("IntersectionObserver" in window) {
      var ids = ["usb-token", "remote-signing", "hsm", "e-contract", "e-invoice", "e-bh"];
      var sections = ids
        .map(function (id) { return document.getElementById(id); })
        .filter(Boolean);

      var io = new IntersectionObserver(
        function (entries) {
          var vis = entries
            .filter(function (e) { return e.isIntersecting; })
            .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
          if (vis[0] && vis[0].target.id) setActive(vis[0].target.id);
        },
        { rootMargin: "-140px 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
      );
      sections.forEach(function (s) { io.observe(s); });
    }

    // Ẩn thanh CTA mobile khi form cuối trang xuất hiện
    var quoteSec = document.getElementById("pricing-quote-form");
    var mobileBar = document.querySelector("[data-pricing-mobile-bar]");
    if (quoteSec && mobileBar && "IntersectionObserver" in window) {
      var barIo = new IntersectionObserver(
        function (entries) {
          mobileBar.classList.toggle("is-hidden", Boolean(entries[0] && entries[0].isIntersecting));
        },
        { threshold: 0.08 }
      );
      barIo.observe(quoteSec);
    }

    setActive("usb-token");
    window.addEventListener("resize", function () {
      var cur = track.querySelector(".is-active");
      if (cur) setActive(cur.getAttribute("data-subnav-link"));
    });
  }

  /* Chọn gói → tự động điền sản phẩm + ghi chú và cuộn xuống Form */
  function initQuoteTriggers() {
    document.querySelectorAll("[data-scroll-quote]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var slug = btn.getAttribute("data-quote-product");
        var note = btn.getAttribute("data-quote-note");
        var formSec = document.getElementById("pricing-quote-form");
        if (formSec) {
          var sel = formSec.querySelector('select[name="product"]');
          var msg = formSec.querySelector('textarea[name="message"]');
          if (sel && slug) sel.value = slug;
          if (msg && note) msg.value = note;
          formSec.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    // 1. Persona Buttons
    var personaBtns = document.querySelectorAll("[data-persona-btn]");
    personaBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-persona-btn");
        state.persona = next;
        personaBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        state.usbAudience = next === "business" ? "organization" : "individual";
        state.rsAudience = next === "business" ? "organization" : "individual";
        syncSegmented(document.querySelector('[data-seg-group="usb-aud"]'), state.usbAudience);
        syncSegmented(document.querySelector('[data-seg-group="rs-aud"]'), state.rsAudience);
        filterUsbCards();
        filterRsCards();
        updateVatDisplays();
      });
    });

    // 2. All Segmented Controls
    document.querySelectorAll("[data-seg-group]").forEach(function (group) {
      var groupName = group.getAttribute("data-seg-group");
      var btns = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));

      function handleChange(val) {
        syncSegmented(group, val);
        if (groupName === "vat") {
          state.includeVat = val === "incl";
          updateVatDisplays();
        } else if (groupName === "usb-aud") {
          state.usbAudience = val;
          filterUsbCards();
        } else if (groupName === "usb-act") {
          state.usbAction = val;
          filterUsbCards();
        } else if (groupName === "rs-aud") {
          state.rsAudience = val;
          filterRsCards();
        } else if (groupName === "efy-type") {
          state.efyType = val;
          filterEfyCards();
        } else if (groupName === "inv-line") {
          state.eInvoiceLine = val;
          filterEInvoice();
        }
      }

      btns.forEach(function (btn, idx) {
        btn.addEventListener("click", function () {
          handleChange(btn.getAttribute("data-seg-val"));
        });
        btn.addEventListener("keydown", function (e) {
          var nextIdx = idx;
          if (e.key === "ArrowRight") nextIdx = (idx + 1) % btns.length;
          else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + btns.length) % btns.length;
          else if (e.key === "Home") nextIdx = 0;
          else if (e.key === "End") nextIdx = btns.length - 1;
          else return;
          e.preventDefault();
          handleChange(btns[nextIdx].getAttribute("data-seg-val"));
          btns[nextIdx].focus();
        });
      });

      // Khởi tạo vị trí pill ban đầu
      var initBtn = group.querySelector('[aria-selected="true"]') || btns[0];
      if (initBtn) syncSegmented(group, initBtn.getAttribute("data-seg-val"));
    });

    // 3. Invoice estimator inputs
    var invSlider = document.getElementById("invoice-est-slider");
    var invInput = document.getElementById("invoice-est-input");
    if (invSlider) invSlider.addEventListener("input", function () { updateInvoiceEstimator(invSlider.value); });
    if (invInput) invInput.addEventListener("input", function () { updateInvoiceEstimator(invInput.value); });

    initContractEstimator();
    syncInvoiceEstimatorLine();
    filterUsbCards();
    filterRsCards();
    filterEfyCards();
    filterEInvoice();
    updateVatDisplays();
    initStickySubnav();
    initQuoteTriggers();
  });
})();
