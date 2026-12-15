import { chromium } from "@playwright/test";
import fs from "fs";
import path from "path";

const PROD_URL = "https://nacencommmvn.vercel.app";
const SCREENSHOT_DIR = "docs/screenshots";
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

async function verifyLive() {
  console.log("=== VERIFYING LIVE PRODUCTION: " + PROD_URL + " ===");

  const browser = await chromium.launch({ headless: true });

  // 1. Desktop 1440x900 - Product Carousel & Tabs
  const context1440 = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page1440 = await context1440.newPage();
  await page1440.goto(PROD_URL, { waitUntil: "networkidle" });
  await page1440.waitForTimeout(1000);

  // Scroll to products carousel
  const carouselEl = page1440.locator("#products");
  await carouselEl.scrollIntoViewIfNeeded();
  await page1440.waitForTimeout(500);

  // Capture Tab "Tất cả"
  await carouselEl.screenshot({
    path: path.join(SCREENSHOT_DIR, "carousel-1440x900-tab-all.png"),
  });
  console.log("Captured: carousel-1440x900-tab-all.png");

  // Click Tab "Chữ ký số & Chứng thực"
  const tabPki = page1440.locator('button[role="tab"]:has-text("Chữ ký số & Chứng thực")');
  await tabPki.click();
  await page1440.waitForTimeout(400);
  await carouselEl.screenshot({
    path: path.join(SCREENSHOT_DIR, "carousel-tab-pki.png"),
  });
  console.log("Captured: carousel-tab-pki.png");

  // Click Tab "Hóa đơn, kế toán & Kê khai"
  const tabInv = page1440.locator('button[role="tab"]:has-text("Hóa đơn, kế toán & Kê khai")');
  await tabInv.click();
  await page1440.waitForTimeout(400);
  await carouselEl.screenshot({
    path: path.join(SCREENSHOT_DIR, "carousel-tab-invoice.png"),
  });
  console.log("Captured: carousel-tab-invoice.png");

  // Click Tab "Bảo mật & Giải pháp liên kết"
  const tabSec = page1440.locator('button[role="tab"]:has-text("Bảo mật & Giải pháp liên kết")');
  await tabSec.click();
  await page1440.waitForTimeout(400);
  await carouselEl.screenshot({
    path: path.join(SCREENSHOT_DIR, "carousel-tab-security.png"),
  });
  console.log("Captured: carousel-tab-security.png");

  // Hover Header "Sản phẩm" to show Mega Dropdown
  const prodNavBtn = page1440.locator('nav button:has-text("Sản phẩm")');
  await prodNavBtn.hover();
  await page1440.waitForTimeout(500);
  await page1440.screenshot({
    path: path.join(SCREENSHOT_DIR, "header-mega-dropdown.png"),
    clip: { x: 0, y: 0, width: 1440, height: 600 },
  });
  console.log("Captured: header-mega-dropdown.png");

  // Scroll to Consult form
  const consultFormEl = page1440.locator("#consult-form");
  await consultFormEl.scrollIntoViewIfNeeded();
  await page1440.waitForTimeout(400);
  await consultFormEl.screenshot({
    path: path.join(SCREENSHOT_DIR, "consult-form-12-products.png"),
  });
  console.log("Captured: consult-form-12-products.png");

  await context1440.close();

  // 2. Desktop 1366x768 - Product Carousel
  const context1366 = await browser.newContext({
    viewport: { width: 1366, height: 768 },
  });
  const page1366 = await context1366.newPage();
  await page1366.goto(PROD_URL, { waitUntil: "networkidle" });
  await page1366.waitForTimeout(800);
  const carousel1366 = page1366.locator("#products");
  await carousel1366.scrollIntoViewIfNeeded();
  await page1366.waitForTimeout(400);
  await carousel1366.screenshot({
    path: path.join(SCREENSHOT_DIR, "carousel-1366x768.png"),
  });
  console.log("Captured: carousel-1366x768.png");
  await context1366.close();

  // 3. Mobile 375x812 - Product Carousel
  const contextMobile = await browser.newContext({
    viewport: { width: 375, height: 812 },
    isMobile: true,
  });
  const pageMobile = await contextMobile.newPage();
  await pageMobile.goto(PROD_URL, { waitUntil: "networkidle" });
  await pageMobile.waitForTimeout(800);
  const carouselMobile = pageMobile.locator("#products");
  await carouselMobile.scrollIntoViewIfNeeded();
  await pageMobile.waitForTimeout(400);
  await carouselMobile.screenshot({
    path: path.join(SCREENSHOT_DIR, "carousel-mobile-375x812.png"),
  });
  console.log("Captured: carousel-mobile-375x812.png");
  await contextMobile.close();

  // 4. Detail Page Screenshot (e.g. TSA and Bitdefender)
  const detailContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const pageTsa = await detailContext.newPage();
  await pageTsa.goto(`${PROD_URL}/product/dich-vu-dau-thoi-gian`, { waitUntil: "networkidle" });
  await pageTsa.waitForTimeout(600);
  await pageTsa.screenshot({
    path: path.join(SCREENSHOT_DIR, "detail-page-tsa.png"),
    fullPage: false,
  });
  console.log("Captured: detail-page-tsa.png");

  const pageBit = await detailContext.newPage();
  await pageBit.goto(`${PROD_URL}/product/bitdefender`, { waitUntil: "networkidle" });
  await pageBit.waitForTimeout(600);
  await pageBit.screenshot({
    path: path.join(SCREENSHOT_DIR, "detail-page-bitdefender.png"),
    fullPage: false,
  });
  console.log("Captured: detail-page-bitdefender.png");

  await detailContext.close();
  await browser.close();

  console.log("=== ALL SCREENSHOTS SUCCESSFULLY CAPTURED ===");
}

verifyLive().catch((err) => {
  console.error("Live verification error:", err);
  process.exit(1);
});
