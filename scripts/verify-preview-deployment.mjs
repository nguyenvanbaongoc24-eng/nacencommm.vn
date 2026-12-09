import { chromium } from "@playwright/test";
import fs from "fs";
import path from "path";

const PREVIEW_URL = "https://nacencommm-k1wlvhalp-ngoc-nguyens-projects-c2fd1451.vercel.app";
const SCREENSHOT_DIR = "docs/screenshots/preview-verification";
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

async function verifyPreview() {
  console.log("=== VERIFYING PREVIEW DEPLOYMENT: " + PREVIEW_URL + " ===");

  const browser = await chromium.launch({ headless: true });

  // ──────────────────────────────────────────────────────────
  // 1. DESKTOP (1440x900)
  // ──────────────────────────────────────────────────────────
  const context1440 = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page1440 = await context1440.newPage();

  // 1.1 Homepage Hero Slides
  console.log("Loading homepage at 1440x900...");
  await page1440.goto(PREVIEW_URL, { waitUntil: "networkidle" });
  await page1440.waitForTimeout(1000);

  const heroSection = page1440.locator("section").first();

  // Slide 1
  await heroSection.screenshot({
    path: path.join(SCREENSHOT_DIR, "hero-slide-1-1440x900.png"),
  });
  console.log("Captured: hero-slide-1-1440x900.png");

  // Click slide indicator 2
  const dot2 = page1440.locator('button[aria-label="Chuyển đến slide 2"]');
  if (await dot2.isVisible()) {
    await dot2.click();
    await page1440.waitForTimeout(600);
    await heroSection.screenshot({
      path: path.join(SCREENSHOT_DIR, "hero-slide-2-1440x900.png"),
    });
    console.log("Captured: hero-slide-2-1440x900.png");
  }

  // Click slide indicator 3
  const dot3 = page1440.locator('button[aria-label="Chuyển đến slide 3"]');
  if (await dot3.isVisible()) {
    await dot3.click();
    await page1440.waitForTimeout(600);
    await heroSection.screenshot({
      path: path.join(SCREENSHOT_DIR, "hero-slide-3-1440x900.png"),
    });
    console.log("Captured: hero-slide-3-1440x900.png");
  }

  // Click slide indicator 4
  const dot4 = page1440.locator('button[aria-label="Chuyển đến slide 4"]');
  if (await dot4.isVisible()) {
    await dot4.click();
    await page1440.waitForTimeout(600);
    await heroSection.screenshot({
      path: path.join(SCREENSHOT_DIR, "hero-slide-4-1440x900.png"),
    });
    console.log("Captured: hero-slide-4-1440x900.png");
  }

  // 1.2 Signing Moment Section (Real iPhone Mockup)
  const signingSection = page1440.locator("#signing-moment-demo");
  if (await signingSection.isVisible()) {
    await signingSection.scrollIntoViewIfNeeded();
    await page1440.waitForTimeout(600);
    await signingSection.screenshot({
      path: path.join(SCREENSHOT_DIR, "signing-demo-real-iphone-1440x900.png"),
    });
    console.log("Captured: signing-demo-real-iphone-1440x900.png");
  }

  // 1.3 Comparison Section (Horizontal USB)
  const compareSection = page1440.locator("#compare-section");
  if (await compareSection.isVisible()) {
    await compareSection.scrollIntoViewIfNeeded();
    await page1440.waitForTimeout(600);
    await compareSection.screenshot({
      path: path.join(SCREENSHOT_DIR, "usb-horizontal-comparison-1440x900.png"),
    });
    console.log("Captured: usb-horizontal-comparison-1440x900.png");
  }

  // 1.4 Utility Hub Page (/tien-ich)
  console.log("Loading /tien-ich at 1440x900...");
  await page1440.goto(`${PREVIEW_URL}/tien-ich`, { waitUntil: "networkidle" });
  await page1440.waitForTimeout(600);
  await page1440.screenshot({
    path: path.join(SCREENSHOT_DIR, "tien-ich-hub-1440x900.png"),
    fullPage: false,
  });
  console.log("Captured: tien-ich-hub-1440x900.png");

  // 1.5 Tool: Gross-Net Calculator
  console.log("Loading /tien-ich/tinh-luong-gross-net at 1440x900...");
  await page1440.goto(`${PREVIEW_URL}/tien-ich/tinh-luong-gross-net`, { waitUntil: "networkidle" });
  await page1440.waitForTimeout(600);
  await page1440.screenshot({
    path: path.join(SCREENSHOT_DIR, "tool-gross-net-1440x900.png"),
    fullPage: false,
  });
  console.log("Captured: tool-gross-net-1440x900.png");

  // 1.6 Tool: Tax Calendar
  console.log("Loading /tien-ich/lich-ke-khai-thue-bhxh at 1440x900...");
  await page1440.goto(`${PREVIEW_URL}/tien-ich/lich-ke-khai-thue-bhxh`, { waitUntil: "networkidle" });
  await page1440.waitForTimeout(600);
  await page1440.screenshot({
    path: path.join(SCREENSHOT_DIR, "tool-tax-calendar-1440x900.png"),
    fullPage: false,
  });
  console.log("Captured: tool-tax-calendar-1440x900.png");

  // 1.7 Tool: Cert Renewal Reminder
  console.log("Loading /tien-ich/nhac-gia-han-chu-ky-so at 1440x900...");
  await page1440.goto(`${PREVIEW_URL}/tien-ich/nhac-gia-han-chu-ky-so`, { waitUntil: "networkidle" });
  await page1440.waitForTimeout(600);
  await page1440.screenshot({
    path: path.join(SCREENSHOT_DIR, "tool-cert-reminder-1440x900.png"),
    fullPage: false,
  });
  console.log("Captured: tool-cert-reminder-1440x900.png");

  // ──────────────────────────────────────────────────────────
  // 2. MOBILE (375x812)
  // ──────────────────────────────────────────────────────────
  const context375 = await browser.newContext({
    viewport: { width: 375, height: 812 },
    isMobile: true,
  });
  const page375 = await context375.newPage();

  // 2.1 Homepage Hero Mobile
  await page375.goto(PREVIEW_URL, { waitUntil: "networkidle" });
  await page375.waitForTimeout(600);
  await page375.locator("section").first().screenshot({
    path: path.join(SCREENSHOT_DIR, "hero-slide-1-375x812.png"),
  });
  console.log("Captured: hero-slide-1-375x812.png");

  // 2.2 Signing Demo Mobile
  const mobileSigning = page375.locator("#signing-moment-demo");
  if (await mobileSigning.isVisible()) {
    await mobileSigning.scrollIntoViewIfNeeded();
    await page375.waitForTimeout(600);
    await mobileSigning.screenshot({
      path: path.join(SCREENSHOT_DIR, "signing-demo-real-iphone-375x812.png"),
    });
    console.log("Captured: signing-demo-real-iphone-375x812.png");
  }

  // 2.3 Utility Hub Mobile
  await page375.goto(`${PREVIEW_URL}/tien-ich`, { waitUntil: "networkidle" });
  await page375.waitForTimeout(600);
  await page375.screenshot({
    path: path.join(SCREENSHOT_DIR, "tien-ich-hub-375x812.png"),
  });
  console.log("Captured: tien-ich-hub-375x812.png");

  // 2.4 Tool Gross-Net Mobile
  await page375.goto(`${PREVIEW_URL}/tien-ich/tinh-luong-gross-net`, { waitUntil: "networkidle" });
  await page375.waitForTimeout(600);
  await page375.screenshot({
    path: path.join(SCREENSHOT_DIR, "tool-gross-net-375x812.png"),
  });
  console.log("Captured: tool-gross-net-375x812.png");

  await browser.close();
  console.log("=== ALL PREVIEW SCREENSHOTS CAPTURED SUCCESSFULLY ===");
}

verifyPreview().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
