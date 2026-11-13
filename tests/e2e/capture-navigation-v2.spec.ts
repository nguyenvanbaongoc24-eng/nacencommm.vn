import { test } from "@playwright/test";
import path from "path";

test.describe("PHẦN D: Capture Navigation, Mega Menu & Footer Screenshots", () => {
  const outputDir = path.resolve(process.cwd(), "research/visual-v2-screenshots");

  test("Capture Mega Menus and Footer at Desktop 1440px", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // 1. Top Announcement Banner Desktop
    const banner = page.locator('aside[aria-label="Thông báo và chương trình ưu đãi"]');
    if (await banner.isVisible()) {
      await banner.screenshot({
        path: path.join(outputDir, "nav-announcement-banner-1440.png"),
      });
    }

    // 2. Mega Menu Solutions
    const solutionsBtn = page.getByRole("button", { name: "Giải pháp" });
    await solutionsBtn.click();
    await page.waitForTimeout(300);
    const headerWithSolutions = page.locator("header");
    await headerWithSolutions.screenshot({
      path: path.join(outputDir, "nav-mega-menu-solutions-1440.png"),
    });

    // 3. Mega Menu Products
    const productsBtn = page.getByRole("button", { name: "Sản phẩm" });
    await productsBtn.click();
    await page.waitForTimeout(300);
    await headerWithSolutions.screenshot({
      path: path.join(outputDir, "nav-mega-menu-products-1440.png"),
    });

    // 4. Footer Desktop
    const footer = page.locator('footer[aria-label="Chân trang"]');
    await footer.scrollIntoViewIfNeeded();
    await footer.screenshot({
      path: path.join(outputDir, "footer-desktop-1440.png"),
    });
  });

  test("Capture Mobile Drawer, Announcement & Footer at Mobile 390px (dsf 2)", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("/", { waitUntil: "networkidle" });

    // 1. Top Announcement Banner Mobile
    const banner = page.locator('aside[aria-label="Thông báo và chương trình ưu đãi"]');
    if (await banner.isVisible()) {
      await banner.screenshot({
        path: path.join(outputDir, "nav-announcement-banner-390.png"),
      });
    }

    // 2. Mobile Grouped Drawer
    const hamburger = page.locator('button[aria-controls="mobile-nav-drawer"]');
    await hamburger.click();
    await page.waitForTimeout(300);

    const drawer = page.locator("#mobile-nav-drawer");
    await drawer.screenshot({
      path: path.join(outputDir, "nav-mobile-drawer-390.png"),
    });

    // Close drawer
    await page.keyboard.press("Escape");
    await page.waitForTimeout(200);

    // 3. Footer Mobile
    const footer = page.locator('footer[aria-label="Chân trang"]');
    await footer.scrollIntoViewIfNeeded();
    await footer.screenshot({
      path: path.join(outputDir, "footer-mobile-390.png"),
    });

    await context.close();
  });
});
