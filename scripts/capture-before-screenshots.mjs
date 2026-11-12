import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const dir = path.resolve("research/visual-before-after");
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

async function capture() {
  const browser = await chromium.launch();

  // 1440 Desktop
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
    
    // Hero
    const hero = page.locator("section").first();
    await hero.screenshot({ path: path.join(dir, "before-hero-1440.png") });

    // Solutions
    const sol = page.locator("#solutions");
    if (await sol.count() > 0) {
      await sol.screenshot({ path: path.join(dir, "before-solutions-1440.png") });
    }

    // Comparison
    const comp = page.locator("#compare-section");
    if (await comp.count() > 0) {
      await comp.screenshot({ path: path.join(dir, "before-comparison-1440.png") });
    }
    await page.close();
  }

  // 390 Mobile
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });

    // Hero
    const hero = page.locator("section").first();
    await hero.screenshot({ path: path.join(dir, "before-hero-390.png") });

    // Solutions
    const sol = page.locator("#solutions");
    if (await sol.count() > 0) {
      await sol.screenshot({ path: path.join(dir, "before-solutions-390.png") });
    }

    // Comparison
    const comp = page.locator("#compare-section");
    if (await comp.count() > 0) {
      await comp.screenshot({ path: path.join(dir, "before-comparison-390.png") });
    }
    await page.close();
  }

  await browser.close();
  console.log("Captured all before screenshots in research/visual-before-after/");
}

capture();
