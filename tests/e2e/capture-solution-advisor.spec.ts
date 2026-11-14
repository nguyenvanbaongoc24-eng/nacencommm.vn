import { test } from "@playwright/test";
import path from "path";

test.describe("PHẦN E: Capture Solution Advisor Screenshots", () => {
  const outputDir = path.resolve(process.cwd(), "research/visual-v2-screenshots");

  test("Capture Solution Advisor Desktop (1440px) Initial & Result", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/chon-giai-phap", { waitUntil: "networkidle" });

    // Initial state screenshot
    await page.screenshot({
      path: path.join(outputDir, "solution-advisor-initial-1440.png"),
      fullPage: true,
    });

    // Complete wizard
    await page.getByRole("radio", { name: /Lãnh đạo & Nhà quản lý/i }).click();
    await page.getByRole("radio", { name: /Điện thoại thông minh/i }).click();
    await page.getByRole("radio", { name: /Dưới 200 văn bản/i }).click();
    await page.getByRole("radio", { name: /Sử dụng độc lập/i }).click();
    await page.waitForTimeout(300);

    // Result state screenshot
    await page.screenshot({
      path: path.join(outputDir, "solution-advisor-result-1440.png"),
      fullPage: true,
    });
  });

  test("Capture Solution Advisor Mobile (390px, dsf 2) Initial & Result", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("/chon-giai-phap", { waitUntil: "networkidle" });

    // Initial state screenshot
    await page.screenshot({
      path: path.join(outputDir, "solution-advisor-initial-390.png"),
      fullPage: true,
    });

    // Complete wizard
    await page.getByRole("radio", { name: /Lãnh đạo & Nhà quản lý/i }).click();
    await page.getByRole("radio", { name: /Điện thoại thông minh/i }).click();
    await page.getByRole("radio", { name: /Dưới 200 văn bản/i }).click();
    await page.getByRole("radio", { name: /Sử dụng độc lập/i }).click();
    await page.waitForTimeout(300);

    // Result state screenshot
    await page.screenshot({
      path: path.join(outputDir, "solution-advisor-result-390.png"),
      fullPage: true,
    });

    await context.close();
  });
});
