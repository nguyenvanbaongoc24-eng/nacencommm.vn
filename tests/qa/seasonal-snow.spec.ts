import { test, expect } from "@playwright/test";
import axe from "axe-core";

const BASE_URL = process.env.QA_BASE_URL || "http://localhost:3000";

test.describe("Hiệu ứng tuyết rơi mùa Noel (SeasonalSnowfall)", () => {
  test("Hiển thị tuyết rơi không chặn click, nút tắt/bật lưu trạng thái, không tràn ngang", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/bang-gia`, { waitUntil: "networkidle" });

    const overlay = page.getByTestId("seasonal-snow-overlay");
    await expect(overlay).toBeVisible();
    await expect(overlay).toHaveAttribute("aria-hidden", "true");

    const pointerEvents = await overlay.evaluate((el) => getComputedStyle(el).pointerEvents);
    expect(pointerEvents).toBe("none");

    // Kiểm tra nút tắt/bật đạt vùng bấm >= 44px
    const toggle = page.getByTestId("seasonal-snow-toggle");
    await expect(toggle).toBeVisible();
    const box = await toggle.boundingBox();
    expect(box?.width).toBeGreaterThanOrEqual(44);
    expect(box?.height).toBeGreaterThanOrEqual(44);

    // Tắt tuyết rơi -> ẩn overlay và lưu qua reload
    await toggle.click();
    await expect(overlay).toHaveCount(0);
    await page.reload({ waitUntil: "networkidle" });
    await expect(page.getByTestId("seasonal-snow-overlay")).toHaveCount(0);

    // Bật lại tuyết rơi
    await page.getByTestId("seasonal-snow-toggle").click();
    await expect(page.getByTestId("seasonal-snow-overlay")).toBeVisible();

    // Không tràn ngang trên mobile 375x812
    await page.setViewportSize({ width: 375, height: 812 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);

    // axe-core 0 lỗi critical/serious
    await page.addScriptTag({ content: axe.source });
    const violations = await page.evaluate(async () => {
      const win = window as unknown as {
        axe: {
          run: (
            ctx: Document,
            opts: unknown
          ) => Promise<{ violations: Array<{ id: string; impact?: string }> }>;
        };
      };
      const res = await win.axe.run(document, {
        runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
      });
      return res.violations.filter((v) => v.impact === "critical" || v.impact === "serious");
    });
    expect(violations).toEqual([]);
  });

  test("Tự động ẩn hoàn toàn khi prefers-reduced-motion: reduce", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });

    await expect(page.getByTestId("seasonal-snow-overlay")).toHaveCount(0);
    await expect(page.getByTestId("seasonal-snow-toggle")).toHaveCount(0);
  });
});
