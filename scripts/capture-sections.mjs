import { chromium } from "@playwright/test";
import fs from "fs";
import path from "path";

const VIEWPORTS = [
  { name: "1440", width: 1440, height: 900 },
  { name: "1024", width: 1024, height: 768 },
  { name: "768", width: 768, height: 1024 },
  { name: "390", width: 390, height: 844 },
];

const OUTPUT_DIR = path.resolve(process.cwd(), "research/screenshots/homepage-redesign");

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function run() {
  console.log("Starting screenshot capture across viewports: 1440, 1024, 768, 390...");
  const browser = await chromium.launch({ headless: true });

  for (const vp of VIEWPORTS) {
    console.log(`\n--- Capturing viewport: ${vp.name} (${vp.width}x${vp.height}) ---`);
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });

    // 1. Full page overview
    await page.screenshot({
      path: path.join(OUTPUT_DIR, `full-page-${vp.name}.png`),
      fullPage: true,
    });
    console.log(`Saved full page: full-page-${vp.name}.png`);

    // 2. Capture each section individually
    const sections = [
      { id: "hero", selector: "main > section:nth-of-type(1)" },
      { id: "trust-badges", selector: "main > section:nth-of-type(2)" },
      { id: "solutions", selector: "#solutions" },
      { id: "comparison", selector: "#compare-section" },
      { id: "register-steps", selector: "#register-steps" },
      { id: "customer-stats", selector: "main > section:has(div:text-matches('QUY MÔ & NĂNG LỰC', 'i'))" },
      { id: "customer-stories", selector: "#customer-stories" },
      { id: "knowledge-news", selector: "#knowledge-news" },
      { id: "closing-cta", selector: "#consult-form" },
    ];

    for (let i = 0; i < sections.length; i++) {
      const sec = sections[i];
      const el = page.locator(sec.selector).first();
      const count = await el.count();
      if (count > 0) {
        await el.scrollIntoViewIfNeeded();
        await page.waitForTimeout(200);
        const fileName = `sec-${String(i + 1).padStart(2, "0")}-${sec.id}-${vp.name}.png`;
        await el.screenshot({ path: path.join(OUTPUT_DIR, fileName) });
        console.log(`Saved Section ${i + 1} (${sec.id}) at ${vp.name}px: ${fileName}`);
      } else {
        console.warn(`Selector not found for ${sec.id}: ${sec.selector}`);
      }
    }

    // If 1440, also test form interaction and take screenshot of success state
    if (vp.name === "1440") {
      console.log("Testing consult form submission on 1440...");
      const formEl = page.locator("#consult-form form");
      if ((await formEl.count()) > 0) {
        await page.fill("#fullName", "Nguyễn Văn Bảo Ngọc");
        await page.fill("#phone", "0987654321");
        await page.fill("#company", "Công ty TNHH Doanh Nghiệp Mẫu");
        await page.selectOption("#solution", "remote-signing");
        await page.click("#consult-form button[type='submit']");
        await page.waitForTimeout(800);

        const formCard = page.locator("#consult-form .rounded-2xl").first();
        await formCard.screenshot({
          path: path.join(OUTPUT_DIR, `sec-09-consult-form-success-1440.png`),
        });
        console.log("Saved consult form success state: sec-09-consult-form-success-1440.png");
      }
    }

    await page.close();
  }

  await browser.close();
  console.log("\nAll section screenshots captured successfully!");
}

run().catch((err) => {
  console.error("Error during screenshot capture:", err);
  process.exit(1);
});
