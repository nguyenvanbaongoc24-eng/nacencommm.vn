import { test } from "@playwright/test";
import path from "path";

test.describe("PHẦN C: Capture Product v2 Screenshots", () => {
  const productUrl = "/product/chu-ky-so-tu-xa";
  const outputDir = path.resolve(process.cwd(), "research/visual-v2-screenshots");

  test("Capture Product Detail Full Page & Sections at Desktop (1440px)", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(productUrl, { waitUntil: "networkidle" });

    // Full page screenshot
    await page.screenshot({
      path: path.join(outputDir, "product-remote-signing-1440-after.png"),
      fullPage: true,
    });

    // Sticky Subnav
    const subnav = page.locator('nav[aria-label*="Thanh điều hướng nhanh nội dung"]');
    if (await subnav.isVisible()) {
      await subnav.screenshot({
        path: path.join(outputDir, "section-product-subnav-1440.png"),
      });
    }

    // Target Audience
    const audience = page.locator("#phu-hop-voi-ai");
    if (await audience.isVisible()) {
      await audience.screenshot({
        path: path.join(outputDir, "section-target-audience-1440.png"),
      });
    }

    // Plan Comparison Table
    const comparison = page.locator('section[aria-labelledby="plan-comparison-heading"]');
    if (await comparison.isVisible()) {
      await comparison.screenshot({
        path: path.join(outputDir, "section-plan-comparison-1440.png"),
      });
    }

    // Guide Steps
    const guide = page.locator("#huong-dan");
    if (await guide.isVisible()) {
      await guide.screenshot({
        path: path.join(outputDir, "section-product-guide-1440.png"),
      });
    }

    // Documents
    const docs = page.locator("#tai-lieu");
    if (await docs.isVisible()) {
      await docs.screenshot({
        path: path.join(outputDir, "section-product-docs-1440.png"),
      });
    }

    // Related Products
    const related = page.locator('section[aria-labelledby="related-products-heading"]');
    if (await related.isVisible()) {
      await related.screenshot({
        path: path.join(outputDir, "section-related-products-1440.png"),
      });
    }
  });

  test("Capture Product Detail Full Page & Sections at Mobile (390px, dsf 2)", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto(productUrl, { waitUntil: "networkidle" });

    // Full page screenshot
    await page.screenshot({
      path: path.join(outputDir, "product-remote-signing-390-after.png"),
      fullPage: true,
    });

    // Mobile Sticky CTA
    const mobileCta = page.locator('aside[aria-label*="Thao tác nhanh cho"]');
    if (await mobileCta.isVisible()) {
      await mobileCta.screenshot({
        path: path.join(outputDir, "section-mobile-sticky-cta-390.png"),
      });
    }

    // Sticky Subnav on mobile
    const subnav = page.locator('nav[aria-label*="Thanh điều hướng nhanh nội dung"]');
    if (await subnav.isVisible()) {
      await subnav.screenshot({
        path: path.join(outputDir, "section-product-subnav-390.png"),
      });
    }

    // Target Audience
    const audience = page.locator("#phu-hop-voi-ai");
    if (await audience.isVisible()) {
      await audience.screenshot({
        path: path.join(outputDir, "section-target-audience-390.png"),
      });
    }

    // Plan Comparison Table
    const comparison = page.locator('section[aria-labelledby="plan-comparison-heading"]');
    if (await comparison.isVisible()) {
      await comparison.screenshot({
        path: path.join(outputDir, "section-plan-comparison-390.png"),
      });
    }

    // Guide Steps
    const guide = page.locator("#huong-dan");
    if (await guide.isVisible()) {
      await guide.screenshot({
        path: path.join(outputDir, "section-product-guide-390.png"),
      });
    }

    // Documents
    const docs = page.locator("#tai-lieu");
    if (await docs.isVisible()) {
      await docs.screenshot({
        path: path.join(outputDir, "section-product-docs-390.png"),
      });
    }

    // Related Products
    const related = page.locator('section[aria-labelledby="related-products-heading"]');
    if (await related.isVisible()) {
      await related.screenshot({
        path: path.join(outputDir, "section-related-products-390.png"),
      });
    }

    await context.close();
  });
});
