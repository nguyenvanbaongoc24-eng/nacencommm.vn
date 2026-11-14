import { test, expect } from "@playwright/test";

test.describe("PHẦN C: Product Detail Page v2 Enhancements", () => {
  const productUrl = "/product/chu-ky-so-tu-xa";

  test("1. Sticky subnav with 7 anchor tabs is present and links work", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(productUrl);

    const subnav = page.locator('nav[aria-label*="Thanh điều hướng nhanh nội dung"]');
    await expect(subnav).toBeVisible();

    const expectedTabs = [
      { id: "tong-quan", label: "Tổng quan" },
      { id: "tinh-nang", label: "Tính năng" },
      { id: "phu-hop-voi-ai", label: "Phù hợp với ai" },
      { id: "bang-gia", label: "Bảng giá" },
      { id: "huong-dan", label: "Hướng dẫn" },
      { id: "faq", label: "FAQ" },
      { id: "tai-lieu", label: "Tài liệu" },
    ];

    for (const tab of expectedTabs) {
      const link = subnav.locator(`a[role="menuitem"][href="#${tab.id}"]`);
      await expect(link).toBeVisible();
      // Ensure target section exists in DOM
      const targetSection = page.locator(`#${tab.id}`);
      await expect(targetSection).toHaveCount(1);
    }
  });

  test("2. Plan comparison table, target audience and guide steps are rendered", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(productUrl);

    // Target audience section
    const audienceSection = page.locator("#phu-hop-voi-ai");
    await expect(audienceSection).toBeVisible();
    await expect(audienceSection.getByText("Chủ tịch & Tổng Giám đốc")).toBeVisible();

    // Plan comparison table
    const comparisonTable = page.locator('section[aria-labelledby="plan-comparison-heading"]');
    await expect(comparisonTable).toBeVisible();
    await expect(comparisonTable.getByText("Thời hạn chứng thư số")).toBeVisible();

    // Guide steps
    const guideSection = page.locator("#huong-dan");
    await expect(guideSection).toBeVisible();
    await expect(guideSection.getByText("Chọn gói & Đăng ký")).toBeVisible();

    // Documents section
    const docSection = page.locator("#tai-lieu");
    await expect(docSection).toBeVisible();

    // Related products
    const relatedSection = page.locator('section[aria-labelledby="related-products-heading"]');
    await expect(relatedSection).toBeVisible();
  });

  test("3. Mobile Sticky CTA is visible at 390px with Xem báo giá and Nhận tư vấn", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(productUrl);

    const mobileCta = page.locator('aside[aria-label*="Thao tác nhanh cho"]');
    await expect(mobileCta).toBeVisible();

    const quoteBtn = mobileCta.locator('a[href*="/quote?product=chu-ky-so-tu-xa"]').first();
    await expect(quoteBtn).toBeVisible();
    await expect(quoteBtn).toContainText("Xem báo giá");

    const consultBtn = mobileCta.locator('a[href*="/quote?mode=tu-van&product=chu-ky-so-tu-xa"]').first();
    await expect(consultBtn).toBeVisible();
    await expect(consultBtn).toContainText("Nhận tư vấn");
  });
});
