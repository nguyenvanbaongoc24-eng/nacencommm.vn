import { test, expect } from "@playwright/test";
import axe from "axe-core";

const BASE_URL = process.env.QA_BASE_URL || "http://localhost:3000";
const EXPECTED_ZALO_URL = "https://zalo.me/1730859950817279444";

test.describe("Nút liên hệ nổi (10s auto-peek) & Zalo OA mobile trên /bang-gia", () => {
  test("FloatingContactHub tự xổ ra sau ~10s không cướp focus rồi tự thu gọn lại", async ({
    page,
  }) => {
    test.setTimeout(35_000);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });

    const menu = page.locator("#contact-hub-menu");
    await expect(menu).toHaveCount(0);

    // Chờ menu tự xổ ra ở mốc ~10s
    await expect(menu).toBeVisible({ timeout: 13_500 });
    await expect(menu).toHaveAttribute("data-peek-mode", "auto");
    await expect(menu.locator('[role="menuitem"]')).toHaveCount(4);

    // Không được cướp focus khỏi trang khi tự xổ ra
    const focusInsideMenu = await page.evaluate(() => {
      const m = document.getElementById("contact-hub-menu");
      return Boolean(m && m.contains(document.activeElement));
    });
    expect(focusInsideMenu).toBe(false);

    // Tự thu gọn sau ~3.2s + 220ms transition
    await expect(menu).toHaveCount(0, { timeout: 5_500 });

    // Bấm thủ công -> mở ở chế độ manual, focus item đầu, và Escape đóng ngay
    const trigger = page.locator('[aria-controls="contact-hub-menu"]');
    await trigger.click();
    await expect(menu).toBeVisible();
    await expect(menu).toHaveAttribute("data-peek-mode", "manual");

    await page.keyboard.press("Escape");
    await expect(menu).toHaveCount(0);
  });

  test("FloatingContactHub không tự xổ ra khi bật prefers-reduced-motion: reduce", async ({
    page,
  }) => {
    test.setTimeout(25_000);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });

    await page.waitForTimeout(11_000);
    await expect(page.locator("#contact-hub-menu")).toHaveCount(0);
  });

  for (const vp of [
    { width: 360, height: 800 },
    { width: 375, height: 812 },
  ]) {
    test(`/bang-gia mobile ${vp.width}x${vp.height}: nút Zalo OA cạnh Nhận báo giá, >=44px, 0 tràn ngang, 0 lỗi axe`, async ({
      page,
    }) => {
      await page.setViewportSize(vp);
      await page.goto(`${BASE_URL}/bang-gia`, { waitUntil: "networkidle" });

      // Thanh sticky mobile
      const stickyBar = page.getByTestId("pricing-mobile-sticky-bar");
      await expect(stickyBar).toBeVisible();

      const stickyZalo = page.getByTestId("pricing-mobile-sticky-zalo");
      await expect(stickyZalo).toBeVisible();
      await expect(stickyZalo).toHaveAttribute("href", EXPECTED_ZALO_URL);
      await expect(stickyZalo).toHaveAttribute("target", "_blank");
      await expect(stickyZalo).toHaveAttribute("rel", /noopener/);

      const stickyQuoteBtn = stickyBar.getByRole("button", { name: /Nhận báo giá/i });
      await expect(stickyQuoteBtn).toBeVisible();

      const zaloBox = await stickyZalo.boundingBox();
      const quoteBox = await stickyQuoteBtn.boundingBox();
      expect(zaloBox).not.toBeNull();
      expect(quoteBox).not.toBeNull();
      expect(zaloBox!.height).toBeGreaterThanOrEqual(44);
      expect(quoteBox!.height).toBeGreaterThanOrEqual(44);

      // Nằm cùng một hàng và Zalo OA đứng ngay bên trái nút Nhận báo giá
      const zaloCenterY = zaloBox!.y + zaloBox!.height / 2;
      const quoteCenterY = quoteBox!.y + quoteBox!.height / 2;
      expect(Math.abs(zaloCenterY - quoteCenterY)).toBeLessThanOrEqual(2);
      expect(zaloBox!.x + zaloBox!.width).toBeLessThanOrEqual(quoteBox!.x);

      // Hero mobile cũng có nút Zalo OA cạnh Nhận báo giá
      const heroZalo = page.getByTestId("pricing-hero-mobile-zalo");
      await expect(heroZalo).toBeVisible();
      await expect(heroZalo).toHaveAttribute("href", EXPECTED_ZALO_URL);
      const heroZaloBox = await heroZalo.boundingBox();
      expect(heroZaloBox!.height).toBeGreaterThanOrEqual(44);

      // Không tràn ngang
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow).toBeLessThanOrEqual(1);

      // Không có lỗi axe critical/serious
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
  }
});
