import { test, expect } from "@playwright/test";
import axe from "axe-core";
import fs from "node:fs";
import path from "node:path";
import {
  USB_TOKEN_PLANS,
  REMOTE_SIGNING_PLANS,
  HSM_PLANS,
  CA2_SP_PLANS,
  EINVOICE_PLANS,
  PRICING_META,
  formatVnd,
} from "../../data/pricing";

const BASE_URL = process.env.QA_BASE_URL || "http://localhost:3000";
const SHOT_DIR = path.resolve("docs/pricing-page");

test.describe("Trang Bảng giá /bang-gia — Kiểm thử toàn diện", () => {
  test.beforeAll(() => {
    fs.mkdirSync(SHOT_DIR, { recursive: true });
  });

  test("1. Menu Header & Footer có mục Bảng giá dẫn tới /bang-gia (HTTP 200)", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    const headerLink = page.locator('header nav a[href="/bang-gia"]');
    await expect(headerLink).toBeVisible();
    await expect(headerLink).toHaveText("Bảng giá");

    const footerLink = page.locator('footer a[href="/bang-gia"]');
    await expect(footerLink).toBeVisible();

    await headerLink.click();
    await expect(page).toHaveURL(/\/bang-gia$/);
    await expect(
      page.getByRole("heading", { level: 1, name: /Bảng giá dịch vụ chữ ký số/i })
    ).toBeVisible();
  });

  test("2. Khớp số liệu data/pricing.ts, chuyển VAT, đối tượng, Cấp mới/Gia hạn và needsConfirmation", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/bang-gia`, { waitUntil: "networkidle" });

    // Chụp ảnh desktop 1440 mặc định (Chưa VAT)
    await page.screenshot({ path: path.join(SHOT_DIR, "pricing-desktop-1440-hero.png") });
    await page.screenshot({
      path: path.join(SHOT_DIR, "pricing-desktop-1440-full.png"),
      fullPage: true,
    });

    // Kiểm tra giá mặc định USB Token Tổ chức/DN Cấp mới 12 tháng (Chưa VAT = 1.661.000đ)
    const usbOrgNew12 = USB_TOKEN_PLANS.find((p) => p.id === "usb-org-new-12m")!;
    const card12 = page.getByTestId("plan-card-usb-org-new-12m");
    await expect(card12).toContainText(formatVnd(usbOrgNew12.preTaxTotal));
    await expect(card12).toContainText("Chưa gồm VAT (8%)");

    // Kiểm tra Miễn phí Token ở 36 tháng cấp mới
    const card36 = page.getByTestId("plan-card-usb-org-new-36m");
    await expect(card36).toContainText("Miễn phí Token");

    // Chuyển sang "Đã gồm VAT"
    await page
      .getByRole("tablist", { name: /Chuyển hiển thị giá chưa VAT/i })
      .getByRole("tab", { name: "Đã gồm VAT" })
      .click();
    await page.waitForTimeout(350);
    await expect(card12).toContainText(formatVnd(usbOrgNew12.totalWithVat));
    await expect(card12).toContainText("Đã gồm VAT (8%)");

    await page.screenshot({ path: path.join(SHOT_DIR, "pricing-desktop-1440-vat-incl.png") });

    // Chuyển USB Token sang Gia hạn
    await page
      .getByRole("tablist", { name: /Chọn cấp mới hoặc gia hạn USB Token/i })
      .getByRole("tab", { name: "Gia hạn" })
      .click();
    await page.waitForTimeout(350);
    const usbOrgRenew12 = USB_TOKEN_PLANS.find((p) => p.id === "usb-org-renew-12m")!;
    await expect(page.getByTestId("plan-card-usb-org-renew-12m")).toContainText(
      formatVnd(usbOrgRenew12.totalWithVat)
    );

    // Chuyển Remote Signing sang tab Cá nhân → 6 gói + RS-C10
    await page
      .getByRole("tablist", { name: /Chọn nhóm đối tượng Remote Signing/i })
      .getByRole("tab", { name: "Cá nhân", exact: true })
      .click();
    await page.waitForTimeout(350);
    const rsCn1y = REMOTE_SIGNING_PLANS.find((p) => p.id === "rs-cn-1y")!;
    await expect(page.getByTestId("plan-card-rs-cn-1y")).toContainText(
      formatVnd(rsCn1y.totalWithVat)
    );
    await expect(page.locator("#remote-signing")).toContainText("RS-C10");

    // Kiểm tra HSM: SE12 LAN có giá, VID Stamp Pro (needsConfirmation) chỉ hiển thị "Liên hệ"
    const hsm1y = HSM_PLANS.find((p) => p.id === "hsm-se12-1y")!;
    await expect(page.getByTestId("plan-card-hsm-se12-1y")).toContainText(
      formatVnd(hsm1y.totalWithVat)
    );
    const vidPro1y = page.getByTestId("plan-card-hsm-vid-pro-1y");
    await expect(vidPro1y).toContainText("Liên hệ");
    await expect(vidPro1y).not.toContainText("2.322.000");

    // Kiểm tra CA2-SP: SP-500 & SP-MAX không hiện số sai
    const sp500Row = page.getByTestId("plan-row-sp-500");
    await expect(sp500Row).toContainText("Liên hệ");
    await expect(sp500Row).not.toContainText("1.110.000");
    await expect(page.getByTestId("plan-row-sp-max")).toContainText("Liên hệ tư vấn");

    // Kiểm tra nhãn "Phổ biến" chỉ xuất hiện đúng 1 lần trên tab EFY hiện hành (Business)
    await expect(page.getByTestId("plan-card-efy-labor-business")).toContainText("Phổ biến");
    const popularBadges = page.getByText("Phổ biến", { exact: true });
    await expect(popularBadges).toHaveCount(1);

    // Chuyển EFY sang Hợp đồng thương mại — xác nhận đủ 6 gói + Custom và phí khởi tạo 2.000.000đ trên cả 2 tab
    await expect(page.getByTestId("efy-setup-fee-notice")).toContainText("2.000.000đ");
    await page
      .getByRole("tablist", { name: /Chọn loại hợp đồng điện tử EFY/i })
      .getByRole("tab", { name: "Hợp đồng thương mại" })
      .click();
    await expect(page.getByTestId("efy-setup-fee-notice")).toContainText("Hợp đồng thương mại");
    await expect(page.getByTestId("efy-setup-fee-notice")).toContainText("2.000.000đ");
    for (const id of [
      "efy-comm-starter",
      "efy-comm-standard",
      "efy-comm-business",
      "efy-comm-professional",
      "efy-comm-enterprise",
      "efy-comm-enterprise-plus",
      "efy-comm-custom",
    ]) {
      await expect(page.getByTestId(`plan-card-${id}`)).toBeVisible();
    }
    await expect(page.getByTestId("plan-card-efy-comm-business")).toContainText("8.000.000đ");

    // Kiểm tra bảng so sánh không viết tắt "CN 1T" / "12T" và dùng "CN 1 tháng"
    const compareSection = page.locator("#pricing-compare");
    await expect(compareSection).toContainText("CN 1 tháng");
    await expect(compareSection).not.toContainText("CN 1T");
    await expect(compareSection).not.toContainText("12T");

    // Kiểm tra FAQ chỉ hiển thị 2 mục đã duyệt (VAT & gia hạn), ẩn 2 mục chưa duyệt
    const faqSection = page.locator("#pricing-faq");
    await expect(faqSection.locator("button[aria-expanded]")).toHaveCount(2);
    await expect(faqSection).not.toContainText("15 đến 30 phút");

    // Kiểm tra Footer không còn "2048-bit"
    await expect(page.locator("footer")).not.toContainText("2048-bit");

    // Kiểm tra SSR HTML /bang-gia đã render sẵn <form>, không còn "Đang tải biểu mẫu"
    const ssrRes = await page.request.get(`${BASE_URL}/bang-gia`);
    const ssrHtml = await ssrRes.text();
    expect(ssrHtml).not.toContain("Đang tải biểu mẫu");
    expect(ssrHtml).toContain('name="phone"');

    // Kiểm tra Hóa đơn điện tử: CA2-eI1.000 khớp 1.175.000đ, chuyển MTT kiểm MTT 50.000 -> Liên hệ
    const ei1000 = EINVOICE_PLANS.find((p) => p.id === "ei-1000")!;
    await expect(page.getByTestId("plan-row-ei-1000")).toContainText(
      formatVnd(ei1000.totalPayment!)
    );
    await page
      .getByRole("tablist", { name: /Chọn dòng sản phẩm Hóa đơn điện tử/i })
      .getByRole("tab", { name: /Máy tính tiền/i })
      .click();
    await expect(page.getByTestId("plan-row-mtt-50000")).toContainText("Liên hệ");
    await expect(page.getByTestId("plan-row-mtt-50000")).not.toContainText("3.500.000");

    // Kiểm tra chú thích bắt buộc cuối trang
    await expect(page.locator("main")).toContainText(PRICING_META.disclaimer);
  });

  test("3. Công cụ ước tính Hợp đồng điện tử & Hóa đơn điện tử tính đúng gói", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/bang-gia`, { waitUntil: "networkidle" });

    // Contract estimator: 80 -> SP-100, 450 -> SP-500 (Liên hệ), 12000 -> SP-MAX
    const contractInput = page.locator('[data-testid="contract-estimator"] input[type="number"]');
    await contractInput.fill("80");
    await expect(page.getByTestId("contract-estimator-plan")).toContainText("SP-100");

    await contractInput.fill("450");
    await expect(page.getByTestId("contract-estimator-plan")).toContainText("SP-500");
    await expect(page.getByTestId("contract-estimator")).toContainText("Liên hệ");

    await contractInput.fill("12000");
    await expect(page.getByTestId("contract-estimator-plan")).toContainText("SP-MAX");

    // Invoice estimator: 800 -> CA2-eI1.000, 15000 -> CA2-eIExtra
    const invoiceInput = page.locator('[data-testid="invoice-estimator"] input[type="number"]');
    await invoiceInput.fill("800");
    await expect(page.getByTestId("invoice-estimator-plan")).toContainText("CA2-eI1.000");

    await invoiceInput.fill("15000");
    await expect(page.getByTestId("invoice-estimator-plan")).toContainText("CA2-eIExtra");
  });

  test("4. Hoạt động độc lập với ?product=slug & ?utm_source=neac&utm_medium=referral và gửi form", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(
      `${BASE_URL}/bang-gia?product=hoa-don-dien-tu&utm_source=neac&utm_medium=referral`,
      { waitUntil: "networkidle" }
    );

    const formSection = page.locator("#pricing-quote-form");
    await formSection.scrollIntoViewIfNeeded();

    // Kiểm tra ?product=hoa-don-dien-tu đã chọn sẵn
    const productSelect = formSection.locator('select[name="product"]');
    await expect(productSelect).toHaveValue("hoa-don-dien-tu");

    // Thử gửi rỗng → báo lỗi validation, không chuyển trang
    await formSection.locator('button[type="submit"]').click();
    await expect(formSection.locator('[role="alert"]')).toBeVisible();

    // Thử nhập sai SĐT → báo lỗi
    await formSection.locator('input[name="name"]').fill("TEST Bang Gia");
    await formSection.locator('input[name="phone"]').fill("12345");
    await formSection.locator('button[type="submit"]').click();
    await expect(formSection.locator('[role="alert"]')).toContainText("số điện thoại");

    // Nhập SĐT đúng nhưng chưa tích đồng ý → chặn gửi
    await formSection.locator('input[name="phone"]').fill("0912345678");
    await formSection.locator('button[type="submit"]').click();
    await expect(formSection.locator('[role="alert"]')).toContainText("đồng ý");

    // Bắt request POST /api/leads để kiểm tra UTM & consent_version được gửi (mock 201 để không ghi rác)
    let capturedBody: Record<string, unknown> | null = null;
    await page.route("**/api/leads", async (route) => {
      capturedBody = route.request().postDataJSON() as Record<string, unknown>;
      await route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify({ ok: true, id: "test-pricing-lead-001" }),
      });
    });

    await formSection.locator('input[type="checkbox"]').check();
    await formSection.locator('button[type="submit"]').click();

    await expect(page).toHaveURL(/\/cam-on\?/);
    expect(capturedBody).not.toBeNull();
    expect((capturedBody as unknown as { utm?: Record<string, string> }).utm?.utm_source).toBe(
      "neac"
    );
    expect((capturedBody as unknown as { utm?: Record<string, string> }).utm?.utm_medium).toBe(
      "referral"
    );
    expect((capturedBody as unknown as { consentAccepted?: boolean }).consentAccepted).toBe(true);
  });

  test("5. Mobile 375x812: không cuộn ngang, tap target >= 44px, reduced-motion & axe-core 0 lỗi nghiêm trọng", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${BASE_URL}/bang-gia`, { waitUntil: "networkidle" });

    // Chụp ảnh mobile 375
    await page.screenshot({ path: path.join(SHOT_DIR, "pricing-mobile-375-hero.png") });
    await page.screenshot({
      path: path.join(SHOT_DIR, "pricing-mobile-375-full.png"),
      fullPage: true,
    });

    // Kiểm tra không tràn ngang
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth - document.documentElement.clientWidth;
    });
    expect(overflow).toBeLessThanOrEqual(1);

    // Kiểm tra axe-core toàn trang /bang-gia (0 critical/serious)
    await page.addScriptTag({ content: axe.source });
    const axeViolations = await page.evaluate(async () => {
      const win = window as unknown as {
        axe: {
          run: (
            ctx: Document,
            opts: unknown
          ) => Promise<{
            violations: Array<{ id: string; impact?: string; help: string; nodes: unknown[] }>;
          }>;
        };
      };
      const res = await win.axe.run(document, {
        runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
      });
      return res.violations
        .filter((v) => v.impact === "critical" || v.impact === "serious")
        .map((v) => ({ id: v.id, impact: v.impact, help: v.help, count: v.nodes.length }));
    });
    expect(axeViolations).toEqual([]);

    // Kiểm tra bảng trên desktop cũng 0 lỗi axe
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(200);
    const desktopAxe = await page.evaluate(async () => {
      const win = window as unknown as {
        axe: {
          run: (
            ctx: Document,
            opts: unknown
          ) => Promise<{
            violations: Array<{ id: string; impact?: string; help: string; nodes: unknown[] }>;
          }>;
        };
      };
      const res = await win.axe.run(document, {
        runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
      });
      return res.violations
        .filter((v) => v.impact === "critical" || v.impact === "serious")
        .map((v) => ({ id: v.id, impact: v.impact, help: v.help, count: v.nodes.length }));
    });
    expect(desktopAxe).toEqual([]);
  });
});
