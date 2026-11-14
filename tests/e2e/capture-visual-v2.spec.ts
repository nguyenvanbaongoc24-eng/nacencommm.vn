import { test } from "@playwright/test";
import path from "path";
import fs from "fs";

test.describe("PHẦN A: Capture Visual v2 Screenshots (After)", () => {
  const outputDir = path.join(process.cwd(), "research", "visual-v2-screenshots");

  test.beforeAll(() => {
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
  });

  const routes = [
    { url: "/", name: "home" },
    { url: "/product/chu-ky-so-tu-xa", name: "product-remote-signing" },
    { url: "/solution", name: "solution" },
    { url: "/support", name: "support" },
  ];

  for (const route of routes) {
    test(`Capture v2 ${route.name} at 1440px and 390px`, async ({ page }) => {
      // 1440px Desktop
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(route.url);
      await page.waitForLoadState("networkidle");
      await page.screenshot({
        path: path.join(outputDir, `${route.name}-1440-after.png`),
        fullPage: true,
      });

      // 390px Mobile
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(route.url);
      await page.waitForLoadState("networkidle");
      await page.screenshot({
        path: path.join(outputDir, `${route.name}-390-after.png`),
        fullPage: true,
      });
    });
  }
});
