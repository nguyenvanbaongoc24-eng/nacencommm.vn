import { test } from "@playwright/test";
import path from "path";
import fs from "fs";

test.describe("Section-by-Section Visual v2 Capture", () => {
  const outputDir = path.join(process.cwd(), "research", "visual-v2-screenshots");

  test.beforeAll(() => {
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
  });

  const sections = [
    { selector: 'section[data-visual="hero-signed-document"]', name: "hero-showcase", fallbackParent: "section:first-of-type" },
    { selector: "#audience-select", name: "audience-select" },
    { selector: "#compare-section", name: "compare-section" },
    { selector: "#register-steps", name: "register-steps" },
    { selector: 'section:has(div[data-visual="trust-badges-grid"])', name: "trust-badges" },
    { selector: "#application-scenarios", name: "application-scenarios" },
    { selector: "#consult-form", name: "consult-form" },
  ];

  test("Capture Sections at Desktop (1440px)", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Full homepage desktop
    await page.screenshot({
      path: path.join(outputDir, "home-1440-after.png"),
      fullPage: true,
    });

    // Capture each individual section
    for (const sec of sections) {
      const el = page.locator(sec.selector).first();
      if (await el.count() > 0) {
        await el.scrollIntoViewIfNeeded();
        await el.screenshot({
          path: path.join(outputDir, `section-${sec.name}-1440.png`),
        });
      }
    }
  });

  test("Capture Sections at Mobile (390px, deviceScaleFactor 2)", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Full homepage mobile
    await page.screenshot({
      path: path.join(outputDir, "home-390-after.png"),
      fullPage: true,
    });

    // Capture each individual section
    for (const sec of sections) {
      const el = page.locator(sec.selector).first();
      if (await el.count() > 0) {
        await el.scrollIntoViewIfNeeded();
        await el.screenshot({
          path: path.join(outputDir, `section-${sec.name}-390.png`),
        });
      }
    }

    await context.close();
  });
});
