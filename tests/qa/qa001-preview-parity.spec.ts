import { test, expect } from "@playwright/test";

const BASE_URL = process.env.QA_BASE_URL || "http://localhost:3000";
const PROD_URL = process.env.QA_PROD_URL || "https://nacencommmvn.vercel.app";
const VIEWPORTS = [
  { width: 375, height: 812 },
  { width: 1366, height: 768 },
  { width: 1440, height: 900 },
];

test.describe("QA-001: Trang chủ không lỗi console/hydration ở 3 khung nhìn & parity với Production", () => {
  for (const vp of VIEWPORTS) {
    test(`Trang chủ sạch lỗi ở ${vp.width}x${vp.height}`, async ({ page }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];

      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });
      page.on("pageerror", (err) => pageErrors.push(err.message));

      await page.setViewportSize(vp);
      const res = await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
      expect(res?.status()).toBe(200);

      const h1 = await page.locator("h1").first().innerText();
      expect(h1.trim().length).toBeGreaterThan(5);
      expect(h1).not.toMatch(/couldn.t load/i);

      const hydrationErrors = [...consoleErrors, ...pageErrors].filter((e) =>
        /hydrat|did not match|441/i.test(e)
      );
      expect(hydrationErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
    });
  }

  test("Parity: Local/Preview render tiêu đề và cấu trúc tương đương Production", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded" });
    const localTitle = await page.title();
    const localH1 = (await page.locator("h1").first().innerText()).trim();

    await page.goto(`${PROD_URL}/`, { waitUntil: "domcontentloaded" });
    const prodTitle = await page.title();
    const prodH1 = (await page.locator("h1").first().innerText()).trim();

    expect(localTitle).toBe(prodTitle);
    expect(localH1.replace(/\s+/g, "")).toBe(prodH1.replace(/\s+/g, ""));
  });
});
