import { test, expect } from "@playwright/test";

test.describe("PHẦN E: Solution Advisor Wizard (/chon-giai-phap)", () => {
  test("1. Load /chon-giai-phap, verify single H1, breadcrumb and initial step", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/chon-giai-phap");

    // Single H1 tag
    const h1 = page.locator("h1");
    await expect(h1).toHaveCount(1);
    await expect(h1).toContainText("Tìm kiếm Giải pháp Chữ ký số Phù hợp");

    // Breadcrumb
    const breadcrumb = page.locator('nav[aria-label="Breadcrumb"]');
    await expect(breadcrumb).toBeVisible();

    // Step 1 question
    const step1Title = page.getByText("Bạn đang tìm kiếm giải pháp cho đối tượng hoặc vai trò nào?");
    await expect(step1Title).toBeVisible();

    // Progress bar
    const progress = page.locator('div[role="progressbar"]');
    await expect(progress).toBeVisible();
    await expect(page.getByText("Bước 1 / 4")).toBeVisible();
  });

  test("2. Complete wizard flow for Leadership & Mobile -> Recommends Remote Signing", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/chon-giai-phap");

    // Step 1: Lãnh đạo & Nhà quản lý
    await page.getByRole("radio", { name: /Lãnh đạo & Nhà quản lý/i }).click();

    // Step 2: Điện thoại thông minh & Máy tính bảng
    await page.getByRole("radio", { name: /Điện thoại thông minh/i }).click();

    // Step 3: Dưới 200 văn bản
    await page.getByRole("radio", { name: /Dưới 200 văn bản/i }).click();

    // Step 4: Sử dụng độc lập
    await page.getByRole("radio", { name: /Sử dụng độc lập/i }).click();

    // Recommendation Result Box
    const resultBox = page.locator('div[aria-label="Kết quả đề xuất giải pháp"]');
    await expect(resultBox).toBeVisible();

    // Product Title
    await expect(resultBox.locator("h2")).toContainText("Chữ ký số từ xa CA2 Remote Signing");

    // Action links
    const quoteBtn = resultBox.locator('a[href="/quote?product=chu-ky-so-tu-xa"]');
    await expect(quoteBtn).toBeVisible();

    const productDetailBtn = resultBox.locator('a[href="/product/chu-ky-so-tu-xa"]');
    await expect(productDetailBtn).toBeVisible();

    // Test Reset
    const resetBtn = resultBox.getByRole("button", { name: /Thay đổi tiêu chí/i });
    await resetBtn.click();
    await expect(page.getByText("Bước 1 / 4")).toBeVisible();
  });

  test("3. Complete wizard flow for Server & API -> Recommends HSM Server", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/chon-giai-phap");

    // Step 1: Khối Công nghệ & Tích hợp Hệ thống
    await page.getByRole("radio", { name: /Khối Công nghệ & Tích hợp/i }).click();

    // Step 2: Hệ thống Máy chủ tập trung
    await page.getByRole("radio", { name: /Hệ thống Máy chủ tập trung/i }).click();

    // Step 3: Khối lượng lớn liên tục
    await page.getByRole("radio", { name: /Khối lượng lớn liên tục/i }).click();

    // Step 4: Cần kết nối API
    await page.getByRole("radio", { name: /Cần kết nối API/i }).click();

    // Recommendation Result Box
    const resultBox = page.locator('div[aria-label="Kết quả đề xuất giải pháp"]');
    await expect(resultBox).toBeVisible();

    // Product Title
    await expect(resultBox.locator("h2")).toContainText("Chữ ký số Server HSM");

    // Action link to quote
    const quoteBtn = resultBox.locator('a[href="/quote?product=chu-ky-so-hsm-1"]');
    await expect(quoteBtn).toBeVisible();
  });

  test("4. Responsive layout at 390px mobile viewport without overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/chon-giai-phap");

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);

    // Interactive button accessible on mobile
    const option = page.getByRole("radio", { name: /Lãnh đạo & Nhà quản lý/i });
    await expect(option).toBeVisible();
  });
});
