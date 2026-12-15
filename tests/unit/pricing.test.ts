import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  USB_TOKEN_PLANS,
  REMOTE_SIGNING_PLANS,
  REMOTE_SIGNING_PER_SIGN,
  HSM_PLANS,
  CA2_SP_PLANS,
  EFY_PLANS,
  EFY_SETUP_FEE,
  EINVOICE_PLANS,
  EBH_PLANS,
  PRICING_META,
  VID_STAMP_PRO_CONFIRMED,
  formatVnd,
  estimateCa2SpPlan,
  estimateEInvoicePlan,
  getItemsNeedingConfirmation,
  getPricingJsonLd,
} from "../../data/pricing";

describe("data/pricing.ts — Kiểm tra toàn vẹn công thức giá và VAT", () => {
  it("có metadata ngày hiệu lực và nguồn file rõ ràng", () => {
    assert.equal(PRICING_META.sourceFile, "BÁO_GIÁ_SP_CA2.xlsx");
    assert.match(PRICING_META.effectiveFrom, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(PRICING_META.lastReviewed, /^\d{4}-\d{2}-\d{2}$/);
  });

  it("1. USB Token: preTax = certPrice + tokenFee, VAT = 8%, total = preTax + VAT", () => {
    assert.equal(USB_TOKEN_PLANS.length, 12);
    for (const plan of USB_TOKEN_PLANS) {
      assert.ok(plan.sourceCell.startsWith("Sheet1!"), `${plan.id} thiếu sourceCell`);
      assert.equal(plan.vatRate, 0.08, `${plan.id} phải áp dụng VAT 8%`);
      const expectedPreTax = plan.certPrice + plan.tokenFee;
      assert.equal(plan.preTaxTotal, expectedPreTax, `${plan.id} lệch giá trước thuế`);
      const expectedVat = Math.round(expectedPreTax * 0.08);
      assert.equal(plan.vatAmount, expectedVat, `${plan.id} lệch VAT 8%`);
      assert.equal(
        plan.totalWithVat,
        expectedPreTax + expectedVat,
        `${plan.id} lệch thành tiền`
      );
      if (plan.action === "new" && plan.durationMonths === 36) {
        assert.equal(plan.freeToken, true, `${plan.id} cấp mới 36 tháng phải miễn phí Token`);
        assert.equal(plan.tokenFee, 0);
      }
      if (plan.action === "new" && plan.durationMonths !== 36) {
        assert.equal(plan.tokenFee, 500_000);
      }
      if (plan.action === "renew") {
        assert.equal(plan.tokenFee, 0);
      }
    }
  });

  it("2. Remote Signing: VAT = 8%, total = serviceFee + VAT, RS-C10 đúng đơn giá lượt", () => {
    assert.equal(REMOTE_SIGNING_PLANS.length, 15);
    for (const plan of REMOTE_SIGNING_PLANS) {
      assert.ok(plan.sourceCell.startsWith("Sheet1!"), `${plan.id} thiếu sourceCell`);
      assert.equal(plan.vatRate, 0.08, `${plan.id} phải áp dụng VAT 8%`);
      const expectedVat = Math.round(plan.serviceFee * 0.08);
      assert.equal(plan.vatAmount, expectedVat, `${plan.id} lệch VAT 8%`);
      assert.equal(
        plan.totalWithVat,
        plan.serviceFee + expectedVat,
        `${plan.id} lệch thành tiền`
      );
    }
    const perSignVat = Math.round(REMOTE_SIGNING_PER_SIGN.serviceFee * 0.08);
    assert.equal(REMOTE_SIGNING_PER_SIGN.vatAmount, perSignVat);
    assert.equal(
      REMOTE_SIGNING_PER_SIGN.totalWithVat,
      REMOTE_SIGNING_PER_SIGN.serviceFee + perSignVat
    );
    assert.equal(
      REMOTE_SIGNING_PER_SIGN.unitPriceWithVat,
      Math.round(REMOTE_SIGNING_PER_SIGN.totalWithVat / REMOTE_SIGNING_PER_SIGN.signsCount)
    );
  });

  it("3. HSM: SE12 LAN khớp VAT 10% theo Excel; VID Stamp Pro phải có needsConfirmation=true", () => {
    assert.equal(HSM_PLANS.length, 6);
    for (const plan of HSM_PLANS) {
      assert.ok(plan.sourceCell.startsWith("Sheet1!"));
      const expectedVat = Math.round(plan.preTaxPrice * plan.vatRate);
      assert.equal(plan.vatAmount, expectedVat, `${plan.id} lệch VAT`);
      assert.equal(plan.totalWithVat, plan.preTaxPrice + expectedVat, `${plan.id} lệch tổng`);

      if (plan.subGroup === "device_rental") {
        assert.equal(plan.vatRate, 0.1);
        assert.ok(!plan.needsConfirmation);
      } else {
        assert.equal(plan.vatRate, 0.08);
        assert.equal(VID_STAMP_PRO_CONFIRMED, false, "VID_STAMP_PRO_CONFIRMED chưa được bật");
        assert.equal(
          plan.needsConfirmation,
          true,
          `${plan.id} (Mục 3.2 VID Stamp Pro) bắt buộc gắn needsConfirmation=true cho tới khi user xác nhận`
        );
      }
    }
    const vidVats = HSM_PLANS.filter((p) => p.subGroup === "vid_stamp_pro").map((p) => p.vatAmount);
    assert.deepEqual(vidVats, [185_760, 318_720, 452_480]);
  });

  it("4. CA2 Sign Platform: phần mềm không chịu VAT; mọi gói đã xác nhận khớp qty * unitPrice", () => {
    for (const plan of CA2_SP_PLANS) {
      assert.ok(plan.sourceCell.startsWith("Sheet1!"));
      assert.equal(plan.vatExempt, true, `${plan.id} phải không chịu VAT`);
      if (!plan.needsConfirmation && plan.quantity !== null && plan.totalPrice !== null) {
        assert.equal(
          plan.totalPrice,
          plan.quantity * plan.unitPrice,
          `${plan.id} lệch phép nhân số lượng × đơn giá`
        );
      }
    }
    const sp500 = CA2_SP_PLANS.find((p) => p.id === "sp-500");
    assert.equal(sp500?.needsConfirmation, true, "SP-500 lệch 10.000đ phải gắn needsConfirmation");
    const spMax = CA2_SP_PLANS.find((p) => p.id === "sp-max");
    assert.equal(spMax?.needsConfirmation, true, "SP-MAX vượt ngưỡng phải gắn needsConfirmation");
  });

  it("5. EFY: cả 2 tab (HĐLĐ và HĐTM) đều đủ 6 gói + Custom, phí khởi tạo 2.000.000đ, chỉ gắn Phổ biến cho Business", () => {
    assert.equal(EFY_SETUP_FEE, 2_000_000);
    const popularPlans = EFY_PLANS.filter((p) => p.isPopular);
    assert.equal(popularPlans.length, 2);
    for (const p of popularPlans) {
      assert.equal(p.name, "Business");
    }
    const laborPlans = EFY_PLANS.filter((p) => p.contractType === "labor");
    const commPlans = EFY_PLANS.filter((p) => p.contractType === "commercial");
    assert.equal(laborPlans.length, 7);
    assert.equal(commPlans.length, 7);
    assert.deepEqual(
      commPlans.map((p) => p.listPrice),
      [1_700_000, 3_300_000, 8_000_000, 15_500_000, 30_000_000, 70_000_000, null]
    );
  });

  it("6. Hóa đơn điện tử (eInvoice, MTT, IVM): không chịu VAT, các gói đã xác nhận đúng công thức", () => {
    for (const plan of EINVOICE_PLANS) {
      assert.ok(plan.sourceCell.startsWith("Sheet1!"));
      assert.equal(plan.vatExempt, true, `${plan.id} phải không chịu VAT`);
      if (!plan.needsConfirmation && plan.quantity !== null && plan.packageAmount !== null && plan.totalPayment !== null) {
        assert.equal(
          plan.totalPayment,
          plan.setupFee + plan.packageAmount,
          `${plan.id} lệch tổng = phí khởi tạo + thành tiền`
        );
        // IVM-300 (200.000/300 = 666.67 làm tròn 667) và IVM-700 (380.000/700 = 542.86 làm tròn 543)
        const expectedUnit = Math.round(plan.packageAmount / plan.quantity);
        assert.equal(
          plan.unitPrice,
          expectedUnit,
          `${plan.id} lệch đơn giá = thành tiền / số lượng`
        );
      }
    }
    const mtt50k = EINVOICE_PLANS.find((p) => p.id === "mtt-50000");
    assert.equal(mtt50k?.needsConfirmation, true);
    const ivm10k = EINVOICE_PLANS.find((p) => p.id === "ivm-10000");
    assert.equal(ivm10k?.needsConfirmation, true);
  });

  it("7. E-BH Basic đủ 3 gói 1/2/3 năm và công cụ ước tính hoạt động chính xác", () => {
    assert.equal(EBH_PLANS.length, 3);
    assert.equal(formatVnd(1_793_880), "1.793.880đ");

    const estSp100 = estimateCa2SpPlan(80);
    assert.equal(estSp100.plan.id, "sp-100");
    assert.equal(estSp100.requiresContact, false);

    const estSp500 = estimateCa2SpPlan(450);
    assert.equal(estSp500.plan.id, "sp-500");
    assert.equal(estSp500.requiresContact, true);

    const estEi1000 = estimateEInvoicePlan("einvoice", 800);
    assert.equal(estEi1000.plan.id, "ei-1000");
    assert.equal(estEi1000.requiresContact, false);

    const estEiExtra = estimateEInvoicePlan("einvoice", 15_000);
    assert.equal(estEiExtra.plan.id, "ei-extra");
    assert.equal(estEiExtra.requiresContact, true);
  });

  it("8. JSON-LD không chứa bất kỳ mục nào đang cần xác nhận", () => {
    const unconfirmed = getItemsNeedingConfirmation();
    assert.ok(unconfirmed.length >= 7);
    const ld = getPricingJsonLd("https://nacencomm.vn");
    const serialized = JSON.stringify(ld);
    assert.ok(!serialized.includes("VID Stamp Pro"), "JSON-LD không được chứa VID Stamp Pro chưa xác nhận");
    assert.ok(!serialized.includes("CA2-eIExtra"), "JSON-LD không được chứa gói Extra");
  });
});
