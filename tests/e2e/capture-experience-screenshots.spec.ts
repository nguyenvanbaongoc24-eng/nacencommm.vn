import { test } from "@playwright/test";
import path from "path";
import fs from "fs";

test.describe("Capture Experience Upgrade Screenshots", () => {
  const outputDir = path.join(process.cwd(), "research", "experience-screenshots");

  test.beforeAll(() => {
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
  });

  const pagesToCapture = [
    { url: "/", name: "home" },
    { url: "/product/chu-ky-so-tu-xa", name: "product-remote-signing" },
    { url: "/solution", name: "solution-index" },
    { url: "/solution/ke-toan-tai-chinh", name: "solution-ke-toan" },
    { url: "/support", name: "support-tasks" },
    { url: "/support/documents", name: "support-documents-library" },
    { url: "/quote", name: "quote-dock-hidden" },
  ];

  for (const pageItem of pagesToCapture) {
    test(`Capture ${pageItem.name} at 1440px and 390px`, async ({ page }) => {
      // 1440px Desktop
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(pageItem.url);
      await page.waitForLoadState("networkidle");
      await page.screenshot({
        path: path.join(outputDir, `${pageItem.name}-desktop-1440.png`),
        fullPage: true,
      });

      // 390px Mobile
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(pageItem.url);
      await page.waitForLoadState("networkidle");
      await page.screenshot({
        path: path.join(outputDir, `${pageItem.name}-mobile-390.png`),
        fullPage: true,
      });
    });
  }
});
