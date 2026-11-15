import { chromium } from "@playwright/test";
import fs from "fs";
import path from "path";

const LIVE_URL = "https://nacencommmvn.vercel.app/";
const OUTPUT_DIR = path.resolve(process.cwd(), "research/screenshots/live-check");

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function main() {
  console.log("Launching Playwright to inspect live URL:", LIVE_URL);
  const browser = await chromium.launch({ headless: true });

  // Desktop 1440
  console.log("Capturing Desktop 1440...");
  const pageDesktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await pageDesktop.goto(LIVE_URL, { waitUntil: "networkidle" });
  await pageDesktop.waitForTimeout(3500); // Wait for signing moment animation

  const fullDesktopPath = path.join(OUTPUT_DIR, "00-live-full-page-desktop-1440.png");
  await pageDesktop.screenshot({ path: fullDesktopPath, fullPage: true });
  console.log("Saved:", fullDesktopPath);

  const heroEl = pageDesktop.locator("main > section").first();
  if (await heroEl.count()) {
    await heroEl.scrollIntoViewIfNeeded();
    await pageDesktop.waitForTimeout(300);
    const heroPath = path.join(OUTPUT_DIR, "01-live-hero-desktop-1440.png");
    await heroEl.screenshot({ path: heroPath });
    console.log("Saved:", heroPath);
  }

  const compEl = pageDesktop.locator("#compare-section");
  if (await compEl.count()) {
    await compEl.scrollIntoViewIfNeeded();
    await pageDesktop.waitForTimeout(500);
    const compPath = path.join(OUTPUT_DIR, "03-live-comparison-desktop-1440.png");
    await compEl.screenshot({ path: compPath });
    console.log("Saved:", compPath);
  }

  await pageDesktop.close();

  // Mobile 375
  console.log("Capturing Mobile 375...");
  const pageMobile = await browser.newPage({ viewport: { width: 375, height: 812 } });
  await pageMobile.goto(LIVE_URL, { waitUntil: "networkidle" });
  await pageMobile.waitForTimeout(3500);

  const fullMobilePath = path.join(OUTPUT_DIR, "00-live-full-page-mobile-375.png");
  await pageMobile.screenshot({ path: fullMobilePath, fullPage: true });
  console.log("Saved:", fullMobilePath);

  const compMobileEl = pageMobile.locator("#compare-section");
  if (await compMobileEl.count()) {
    await compMobileEl.scrollIntoViewIfNeeded();
    await pageMobile.waitForTimeout(500);
    const compMobilePath = path.join(OUTPUT_DIR, "03-live-comparison-mobile-375.png");
    await compMobileEl.screenshot({ path: compMobilePath });
    console.log("Saved:", compMobilePath);
  }

  await pageMobile.close();
  await browser.close();
  console.log("All live screenshots captured successfully!");
}

main().catch((err) => {
  console.error("Live screenshot failed:", err);
  process.exit(1);
});
