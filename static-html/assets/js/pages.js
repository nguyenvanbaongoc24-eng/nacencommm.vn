/**
 * NACENCOMM CA2 — SCRIPT TƯƠNG TÁC CÁC TRANG CON (pages.js)
 * Vanilla JS thuần, không phụ thuộc framework.
 * Bao gồm:
 *  1. QuoteWizard 3 bước (lien-he/index.html)
 *  2. PartnerForm đăng ký đại lý (dai-ly/index.html)
 *  3. CertificateLookup khung tra cứu minh họa (ho-tro/index.html)
 *  4. ThankYouContent đọc mã tham chiếu ?ref= (cam-on/index.html)
 */

(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function genRef(prefix) {
    return prefix + "-" + Math.floor(100000 + Math.random() * 900000);
  }

  function showError(el, msg) {
    if (!el) return;
    if (msg) {
      el.textContent = msg;
      el.hidden = false;
    } else {
      el.textContent = "";
      el.hidden = true;
    }
  }

  /* ========================================================================
     1. QUOTE WIZARD 3 BƯỚC (lien-he/index.html)
     ======================================================================== */
  function initQuoteWizard() {
    var root = document.querySelector("[data-quote-wizard]");
    if (!root) return;

    // Danh sách thời hạn gói mặc định theo từng sản phẩm (đọc từ JSON nhúng trong trang)
    var plansMap = {};
    var plansEl = document.getElementById("wizard-plans-data");
    if (plansEl) {
      try {
        plansMap = JSON.parse(plansEl.textContent || "{}");
      } catch (e) {
        plansMap = {};
      }
    }

    var params = new URLSearchParams(window.location.search);
    var urlProduct = (params.get("product") || "").trim();
    var urlPlan = (params.get("plan") || "").trim();

    var state = {
      step: 1,
      productSlug: plansMap[urlProduct] ? urlProduct : "chu-ky-so-tu-xa",
      planId: urlPlan,
      channel: "phone",
    };

    var stepEls = root.querySelectorAll("[data-wizard-step]");
    var stepperItems = root.querySelectorAll("[data-stepper-item]");
    var stepperFill = root.querySelector("[data-stepper-fill]");
    var prodButtons = root.querySelectorAll("[data-wizard-prod]");
    var plansWrap = root.querySelector("[data-wizard-plans-wrap]");
    var plansGrid = root.querySelector("[data-wizard-plans-grid]");
    var channelBtns = root.querySelectorAll("[data-wizard-channel]");

    function renderPlans() {
      if (!plansWrap || !plansGrid) return;
      var plans = plansMap[state.productSlug] || [];
      if (!plans.length) {
        plansWrap.hidden = true;
        plansGrid.innerHTML = "";
        return;
      }
      plansWrap.hidden = false;
      plansGrid.innerHTML = "";
      plans.forEach(function (plan) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "wizard-plan-btn";
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", state.planId === plan.id ? "true" : "false");
        btn.innerHTML =
          "<div>" + plan.name + "</div>" +
          '<div class="wizard-plan-btn__sub">' + plan.durationMonths + " Tháng</div>";
        btn.addEventListener("click", function () {
          state.planId = plan.id;
          plansGrid.querySelectorAll(".wizard-plan-btn").forEach(function (b) {
            b.setAttribute("aria-checked", b === btn ? "true" : "false");
          });
        });
        plansGrid.appendChild(btn);
      });
    }

    function syncProductSelection() {
      prodButtons.forEach(function (btn) {
        var active = btn.getAttribute("data-wizard-prod") === state.productSlug;
        btn.setAttribute("aria-checked", active ? "true" : "false");
      });
      renderPlans();
    }

    function goToStep(nextStep) {
      state.step = nextStep;
      stepEls.forEach(function (el) {
        var s = parseInt(el.getAttribute("data-wizard-step"), 10);
        el.hidden = s !== state.step;
      });
      stepperItems.forEach(function (item) {
        var s = parseInt(item.getAttribute("data-stepper-item"), 10);
        item.classList.toggle("is-active", s <= state.step);
      });
      if (stepperFill) {
        stepperFill.style.width = ((state.step - 1) / 2) * 100 + "%";
      }
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    }

    prodButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.productSlug = btn.getAttribute("data-wizard-prod") || "chu-ky-so-tu-xa";
        state.planId = "";
        syncProductSelection();
      });
    });

    channelBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.channel = btn.getAttribute("data-wizard-channel") || "phone";
        channelBtns.forEach(function (b) {
          b.setAttribute("aria-checked", b === btn ? "true" : "false");
        });
      });
    });

    // Bước 1 -> Bước 2
    var next1 = root.querySelector("[data-wizard-next='1']");
    if (next1) {
      next1.addEventListener("click", function () {
        goToStep(2);
      });
    }

    // Bước 2 -> Bước 1 hoặc Bước 3
    var back2 = root.querySelector("[data-wizard-back='2']");
    if (back2) {
      back2.addEventListener("click", function () {
        goToStep(1);
      });
    }

    var next2 = root.querySelector("[data-wizard-next='2']");
    if (next2) {
      next2.addEventListener("click", function () {
        var company = document.getElementById("quote-company-name");
        var tax = document.getElementById("quote-tax-id");
        var rep = document.getElementById("quote-rep-name");
        var city = document.getElementById("quote-city");

        var errCompany = document.getElementById("quote-company-name-error");
        var errTax = document.getElementById("quote-tax-id-error");
        var errRep = document.getElementById("quote-rep-name-error");
        var errCity = document.getElementById("quote-city-error");

        var valid = true;

        if (!company || !company.value.trim()) {
          showError(errCompany, "Vui lòng nhập tên công ty hoặc tổ chức");
          valid = false;
        } else {
          showError(errCompany, "");
        }

        var taxVal = tax ? tax.value.trim() : "";
        if (!taxVal) {
          showError(errTax, "Vui lòng nhập mã số thuế");
          valid = false;
        } else if (!/^[0-9]{10}(-[0-9]{3})?$/.test(taxVal)) {
          showError(errTax, "Mã số thuế không hợp lệ (10 chữ số hoặc 13 chữ số có gạch nối)");
          valid = false;
        } else {
          showError(errTax, "");
        }

        if (!rep || !rep.value.trim()) {
          showError(errRep, "Vui lòng nhập họ tên người liên hệ");
          valid = false;
        } else {
          showError(errRep, "");
        }

        if (!city || !city.value.trim()) {
          showError(errCity, "Vui lòng chọn tỉnh / thành phố");
          valid = false;
        } else {
          showError(errCity, "");
        }

        if (valid) goToStep(3);
      });
    }

    // Bước 3 -> Bước 2 hoặc Submit
    var back3 = root.querySelector("[data-wizard-back='3']");
    if (back3) {
      back3.addEventListener("click", function () {
        goToStep(2);
      });
    }

    var form3 = root.querySelector("[data-wizard-form]");
    if (form3) {
      form3.addEventListener("submit", function (e) {
        e.preventDefault();

        var honeypot = document.getElementById("quote-website");
        if (honeypot && honeypot.value.trim()) return;

        var phone = document.getElementById("quote-phone");
        var email = document.getElementById("quote-email");
        var consent = document.getElementById("quote-consent");

        var errPhone = document.getElementById("quote-phone-error");
        var errEmail = document.getElementById("quote-email-error");
        var errConsent = document.getElementById("quote-consent-error");

        var valid = true;
        var cleanPhone = phone ? phone.value.replace(/[\s.-]/g, "") : "";
        if (!cleanPhone) {
          showError(errPhone, "Vui lòng nhập số điện thoại liên hệ");
          valid = false;
        } else if (!/^(0[3|5|7|8|9])[0-9]{8}$/.test(cleanPhone)) {
          showError(errPhone, "Số điện thoại di động không đúng định dạng Việt Nam (10 chữ số)");
          valid = false;
        } else {
          showError(errPhone, "");
        }

        var cleanEmail = email ? email.value.trim() : "";
        if (!cleanEmail) {
          showError(errEmail, "Vui lòng nhập địa chỉ email nhận báo giá");
          valid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
          showError(errEmail, "Địa chỉ email không hợp lệ");
          valid = false;
        } else {
          showError(errEmail, "");
        }

        if (!consent || !consent.checked) {
          showError(errConsent, "Quý khách vui lòng tích đồng ý để Nacencomm xử lý thông tin liên hệ.");
          valid = false;
        } else {
          showError(errConsent, "");
        }

        if (!valid) return;

        // TODO-BACKEND: Gửi payload báo giá lên API CRM / Backend (/api/leads) trước khi chuyển trang cảm ơn.
        var ref = genRef("CA2Q");
        window.location.href =
          "../cam-on/index.html?ref=" +
          encodeURIComponent(ref) +
          "&type=quote&product=" +
          encodeURIComponent(state.productSlug);
      });
    }

    syncProductSelection();
  }

  /* ========================================================================
     2. PARTNER FORM ĐĂNG KÝ ĐẠI LÝ (dai-ly/index.html)
     ======================================================================== */
  function initPartnerForm() {
    var form = document.querySelector("[data-partner-form]");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var honeypot = document.getElementById("partner-website");
      if (honeypot && honeypot.value.trim()) return;

      var name = document.getElementById("partner-name");
      var company = document.getElementById("partner-company");
      var phone = document.getElementById("partner-phone");
      var email = document.getElementById("partner-email");
      var consent = document.getElementById("partner-consent");

      var valid = true;

      if (!name || !name.value.trim()) {
        showError(document.getElementById("partner-name-error"), "Vui lòng nhập họ và tên");
        valid = false;
      } else {
        showError(document.getElementById("partner-name-error"), "");
      }

      if (!company || !company.value.trim()) {
        showError(document.getElementById("partner-company-error"), "Vui lòng nhập tên công ty hoặc tổ chức");
        valid = false;
      } else {
        showError(document.getElementById("partner-company-error"), "");
      }

      var cleanPhone = phone ? phone.value.replace(/[\s.-]/g, "") : "";
      if (!cleanPhone || !/^(0|\+84|84)[0-9]{9,10}$/.test(cleanPhone)) {
        showError(document.getElementById("partner-phone-error"), "Số điện thoại không đúng định dạng (10 chữ số)");
        valid = false;
      } else {
        showError(document.getElementById("partner-phone-error"), "");
      }

      var cleanEmail = email ? email.value.trim() : "";
      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        showError(document.getElementById("partner-email-error"), "Email không hợp lệ");
        valid = false;
      } else {
        showError(document.getElementById("partner-email-error"), "");
      }

      if (!consent || !consent.checked) {
        showError(
          document.getElementById("partner-consent-error"),
          "Quý khách vui lòng tích đồng ý để Nacencomm xử lý thông tin liên hệ."
        );
        valid = false;
      } else {
        showError(document.getElementById("partner-consent-error"), "");
      }

      if (!valid) return;

      // TODO-BACKEND: Gửi hồ sơ đăng ký đại lý lên API (/api/leads, formType = 'partner').
      var ref = genRef("CA2P");
      window.location.href =
        "../cam-on/index.html?ref=" +
        encodeURIComponent(ref) +
        "&type=partner&product=hop-tac-dai-ly";
    });
  }

  /* ========================================================================
     3. KHUNG TRA CỨU CHỨNG THƯ SỐ (ho-tro/index.html)
     ======================================================================== */
  function initCertLookup() {
    var root = document.querySelector("[data-cert-lookup]");
    if (!root) return;

    var input = root.querySelector("[data-lookup-input]");
    var submitBtn = root.querySelector("[data-lookup-submit]");
    var sampleBtn = root.querySelector("[data-lookup-sample]");
    var resultWrap = root.querySelector("[data-lookup-result]");
    var subjectEl = root.querySelector("[data-res-subject]");
    var taxEl = root.querySelector("[data-res-tax]");
    var serialEl = root.querySelector("[data-res-serial]");

    function runLookup(forcedCode) {
      var code = (forcedCode !== undefined ? forcedCode : input.value).trim();
      if (!code) return;

      // TODO-BACKEND: Thay đoạn mô phỏng giao diện này bằng gọi API tra cứu chứng thư số CA2 (OCSP / CRL).
      if (subjectEl) subjectEl.textContent = "DOANH NGHIỆP MINH HỌA — MST " + code;
      if (taxEl) taxEl.textContent = "Mã số thuế tra cứu: " + code;
      if (serialEl) serialEl.textContent = "54:01:0A:20:26:CA:02:00";
      if (resultWrap) resultWrap.hidden = false;
    }

    if (submitBtn) {
      submitBtn.addEventListener("click", function () {
        runLookup();
      });
    }

    if (input) {
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          runLookup();
        }
      });
    }

    if (sampleBtn) {
      sampleBtn.addEventListener("click", function () {
        if (input) input.value = "0101234567";
        runLookup("0101234567");
      });
    }
  }

  /* ========================================================================
     4. TRANG CẢM ƠN (cam-on/index.html)
     ======================================================================== */
  function initThankYou() {
    var root = document.querySelector("[data-thankyou-page]");
    if (!root) return;

    var params = new URLSearchParams(window.location.search);
    var ref = (params.get("ref") || "").trim();
    var type = (params.get("type") || "consult").trim();
    var product = (params.get("product") || "").trim();

    var refBox = root.querySelector("[data-ref-box]");
    var refCode = root.querySelector("[data-ref-code]");

    if (ref && refBox && refCode) {
      refCode.textContent = ref;
      refBox.hidden = false;
    }

    // Đẩy sự kiện đo lường chuyển đổi cho Google Tag Manager / GA4 (nếu tích hợp)
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "lead_submitted",
      lead_ref: ref,
      form_type: type,
      product_slug: product,
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initQuoteWizard();
    initPartnerForm();
    initCertLookup();
    initThankYou();
  });
})();
