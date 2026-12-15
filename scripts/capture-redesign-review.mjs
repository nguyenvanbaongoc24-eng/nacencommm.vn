import { chromium } from "@playwright/test";
import { spawn, execSync } from "child_process";
import fs from "fs";
import path from "path";

const PORT = 3009;
const BASE_URL = `http://localhost:${PORT}`;
const OUTPUT_DIR = path.resolve(process.cwd(), "research/screenshots/redesign-review");

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function waitForServer(url, maxRetries = 30) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return true;
    } catch {
      // wait 500ms
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  return false;
}

async function main() {
  console.log("Starting Next.js production server on port", PORT);
  const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
    shell: true,
    stdio: "inherit",
  });

  const ready = await waitForServer(BASE_URL);
  if (!ready) {
    console.error("Server failed to start within timeout.");
    server.kill();
    process.exit(1);
  }
  console.log("Server is ready at", BASE_URL);

  const browser = await chromium.launch({ headless: true });

  const viewports = [
    { name: "desktop-1440", width: 1440, height: 900 },
    { name: "mobile-375", width: 375, height: 812 },
  ];

  for (const vp of viewports) {
    console.log(`\nCapturing viewport: ${vp.name} (${vp.width}x${vp.height})...`);
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    await page.goto(BASE_URL, { waitUntil: "networkidle" });
    await page.waitForTimeout(4000); // Wait for signing moment animation to finish on initial load

    // Full page screenshot
    const fullPath = path.join(OUTPUT_DIR, `00-full-page-${vp.name}.png`);
    await page.screenshot({ path: fullPath, fullPage: true });
    console.log("Saved full page:", fullPath);

    // Section 1: Header (Logo check)
    const headerEl = page.locator("header");
    if (await headerEl.count()) {
      await headerEl.screenshot({ path: path.join(OUTPUT_DIR, `01a-header-${vp.name}.png`) });
      console.log("Saved 01a-header");
    }

    // Section 1b: Hero slides
    const heroEl = page.locator("main > section").first();
    if (await heroEl.count()) {
      await heroEl.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await heroEl.screenshot({ path: path.join(OUTPUT_DIR, `01b-hero-slide1-${vp.name}.png`) });
      console.log("Saved 01b-hero-slide1");

      // Click next button to capture slide 2
      const nextBtn = page.locator('button[aria-label="Slide tiếp theo"]');
      if (await nextBtn.count()) {
        await nextBtn.click();
        await page.waitForTimeout(600);
        await heroEl.screenshot({ path: path.join(OUTPUT_DIR, `01c-hero-slide2-${vp.name}.png`) });
        console.log("Saved 01c-hero-slide2");

        // Slide 3
        await nextBtn.click();
        await page.waitForTimeout(600);
        await heroEl.screenshot({ path: path.join(OUTPUT_DIR, `01d-hero-slide3-${vp.name}.png`) });
        console.log("Saved 01d-hero-slide3");

        // Slide 4
        await nextBtn.click();
        await page.waitForTimeout(600);
        await heroEl.screenshot({ path: path.join(OUTPUT_DIR, `01e-hero-slide4-${vp.name}.png`) });
        console.log("Saved 01e-hero-slide4");
      }
    }

    // Section 2: Role solutions
    const solEl = page.locator("#solutions");
    if (await solEl.count()) {
      await solEl.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await solEl.screenshot({ path: path.join(OUTPUT_DIR, `02-solutions-role-${vp.name}.png`) });
      console.log("Saved 02-solutions-role");
    }

    // Section 2b: Product carousel
    const prodEl = page.locator('section[aria-labelledby="products-heading"]');
    if (await prodEl.count()) {
      await prodEl.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await prodEl.screenshot({ path: path.join(OUTPUT_DIR, `02b-products-${vp.name}.png`) });
      console.log("Saved 02b-products");
    }

    // Section 3: Comparison
    const compEl = page.locator("#compare-section");
    if (await compEl.count()) {
      await compEl.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await compEl.screenshot({ path: path.join(OUTPUT_DIR, `03-comparison-${vp.name}.png`) });
      console.log("Saved 03-comparison");
    }

    // Section 4: Registration Steps
    const regEl = page.locator("#register-steps");
    if (await regEl.count()) {
      await regEl.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await regEl.screenshot({ path: path.join(OUTPUT_DIR, `04-register-steps-${vp.name}.png`) });
      console.log("Saved 04-register-steps");
    }

    // Section 5: Legal Block
    const legalEl = page.locator("#legal-section");
    if (await legalEl.count()) {
      await legalEl.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await legalEl.screenshot({ path: path.join(OUTPUT_DIR, `05-legal-block-${vp.name}.png`) });
      console.log("Saved 05-legal-block");
    }

    // Section 6: Public Pricing
    const priceEl = page.locator("#pricing-section");
    if (await priceEl.count()) {
      await priceEl.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await priceEl.screenshot({ path: path.join(OUTPUT_DIR, `06-pricing-${vp.name}.png`) });
      console.log("Saved 06-pricing");
    }

    // Section 7: FAQ
    const faqEl = page.locator("#faq-section");
    if (await faqEl.count()) {
      await faqEl.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await faqEl.screenshot({ path: path.join(OUTPUT_DIR, `07-faq-${vp.name}.png`) });
      console.log("Saved 07-faq");
    }

    // Section 8: Consult Form
    const formEl = page.locator("#consult-form");
    if (await formEl.count()) {
      await formEl.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await formEl.screenshot({ path: path.join(OUTPUT_DIR, `08-consult-form-${vp.name}.png`) });
      console.log("Saved 08-consult-form");
    }

    // Section 9: News Carousel
    const newsEl = page.locator('section[aria-labelledby="news-heading"]');
    if (await newsEl.count()) {
      await newsEl.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await newsEl.screenshot({ path: path.join(OUTPUT_DIR, `09-news-${vp.name}.png`) });
      console.log("Saved 09-news");
    }

    await page.close();
  }

  await browser.close();
  console.log("Screenshot capture complete. Shutting down server...");
  try {
    execSync(`taskkill /pid ${server.pid} /f /t`, { stdio: "ignore" });
  } catch {}
  process.exit(0);
}

main().catch((err) => {
  console.error("Error capturing screenshots:", err);
  process.exit(1);
});
