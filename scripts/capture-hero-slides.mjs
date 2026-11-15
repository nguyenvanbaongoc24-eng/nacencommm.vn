import { chromium } from "@playwright/test";
import path from "path";

async function captureRemainingSlides() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto("https://nacencommm-k1wlvhalp-ngoc-nguyens-projects-c2fd1451.vercel.app", { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  const hero = page.locator("section").first();

  // Slide 2
  const btn2 = page.locator('button[aria-label*="slide 2"]');
  await btn2.click();
  await page.waitForTimeout(800);
  await hero.screenshot({ path: path.join("docs/screenshots/preview-verification", "hero-slide-2-1440x900.png") });
  console.log("Captured slide 2");

  // Slide 3
  const btn3 = page.locator('button[aria-label*="slide 3"]');
  await btn3.click();
  await page.waitForTimeout(800);
  await hero.screenshot({ path: path.join("docs/screenshots/preview-verification", "hero-slide-3-1440x900.png") });
  console.log("Captured slide 3");

  // Slide 4
  const btn4 = page.locator('button[aria-label*="slide 4"]');
  await btn4.click();
  await page.waitForTimeout(800);
  await hero.screenshot({ path: path.join("docs/screenshots/preview-verification", "hero-slide-4-1440x900.png") });
  console.log("Captured slide 4");

  await browser.close();
}

captureRemainingSlides().catch(console.error);
