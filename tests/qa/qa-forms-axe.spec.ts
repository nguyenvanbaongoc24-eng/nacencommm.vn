import { test, expect } from "@playwright/test";
import axe from "axe-core";

const BASE_URL = process.env.QA_BASE_URL || "http://localhost:3000";

test.describe("QA Forms: Axe accessibility, Preselect ?product=, Consent & Quote CLS", () => {
  for (const route of ["/", "/quote", "/partner"]) {
    test(`Form trên ${route} không có vi phạm axe-core critical/serious trên input/select/form`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle" });
      await page.addScriptTag({ content: axe.source });
      const formViolations = await page.evaluate(async () => {
        const forms = Array.from(document.querySelectorAll("form"));
        if (forms.length === 0) return [];
        const win = window as unknown as {
          axe: { run: (el: Element, opts: unknown) => Promise<{ violations: Array<{ impact?: string }> }> };
        };
        const res = await win.axe.run(forms[0], { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] });
        return res.violations.filter((v) => v.impact === "critical" || v.impact === "serious");
      });
      expect(formViolations).toEqual([]);
    });
  }

  test("?product=slug tự chọn sẵn sản phẩm ở ClosingCta và /quote; slug sai bị bỏ qua", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/?product=hoa-don-dien-tu#consult-form`, { waitUntil: "networkidle" });
    await page.locator("#consult-form").scrollIntoViewIfNeeded();
    await expect(page.locator("#consult-form select#solution")).toHaveValue("hoa-don-dien-tu");

    await page.goto(`${BASE_URL}/?product=slug-khong-ton-tai#consult-form`, { waitUntil: "networkidle" });
    await page.locator("#consult-form").scrollIntoViewIfNeeded();
    await expect(page.locator("#consult-form select#solution")).toHaveValue("chu-ky-so-tu-xa");

    await page.goto(`${BASE_URL}/quote?product=chu-ky-so-usb-token`, { waitUntil: "networkidle" });
    const checkedRadio = page.locator('[role="radio"][aria-checked="true"]');
    await expect(checkedRadio).toContainText("USB Token");
  });

  test("CLS trên /quote <= 0.02 ở 768x1024 và 1920x1080", async ({ page }) => {
    for (const vp of [{ width: 768, height: 1024 }, { width: 1920, height: 1080 }]) {
      await page.addInitScript(() => {
        (window as unknown as { __CLS: number }).__CLS = 0;
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries() as Array<{ hadRecentInput?: boolean; value?: number }>) {
            if (!entry.hadRecentInput) (window as unknown as { __CLS: number }).__CLS += entry.value || 0;
          }
        }).observe({ type: "layout-shift", buffered: true });
      });
      await page.setViewportSize(vp);
      await page.goto(`${BASE_URL}/quote`, { waitUntil: "networkidle" });
      await page.waitForTimeout(500);
      const cls = await page.evaluate(() => (window as unknown as { __CLS: number }).__CLS);
      expect(cls).toBeLessThanOrEqual(0.02);
    }
  });
});
