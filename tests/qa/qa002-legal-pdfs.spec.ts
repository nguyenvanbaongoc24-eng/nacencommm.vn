import { test, expect } from "@playwright/test";

const BASE_URL = process.env.QA_BASE_URL || "http://localhost:3000";

test.describe("QA-002: Kiểm tra toàn bộ link PDF pháp lý trên /policy còn sống (HTTP 200)", () => {
  test("Tất cả liên kết .pdf trên /policy trả về HTTP 200", async ({ page, request }) => {
    await page.goto(`${BASE_URL}/policy`, { waitUntil: "domcontentloaded" });
    const pdfLinks = await page.evaluate(() =>
      Array.from(document.querySelectorAll('a[href$=".pdf"]')).map((a) => a.getAttribute("href") || "")
    );
    expect(pdfLinks.length).toBeGreaterThanOrEqual(5);

    for (const url of pdfLinks) {
      const res = await request.get(url, { timeout: 15000 });
      expect(res.status(), `PDF link chết: ${url}`).toBe(200);
    }
  });
});
