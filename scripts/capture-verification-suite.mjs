import { chromium } from "@playwright/test";
import fs from "fs";
import path from "path";

const LIVE_BASE = "https://nacencommmvn.vercel.app";
const OUT_DIR = path.resolve("research/screenshots/live-check");
if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function run() {
  console.log("Starting visual verification on live domain:", LIVE_BASE);
  const browser = await chromium.launch({ headless: true });

  // 1. Desktop 1440
  console.log("Capturing Desktop 1440...");
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(LIVE_BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);

  // Header / Logo
  const header = page.locator("header");
  await header.screenshot({ path: path.join(OUT_DIR, "01-live-header-logo-desktop-1440.png") });

  // Hero section
  const hero = page.locator("main > section").first();
  await hero.screenshot({ path: path.join(OUT_DIR, "02-live-hero-desktop-1440.png") });

  // Slide 4: Switch to slide 4 to capture Bitdefender promo
  const dots = page.locator("button[aria-label*='slide 4']");
  if (await dots.count()) {
    await dots.first().click();
    await page.waitForTimeout(600);
    await hero.screenshot({ path: path.join(OUT_DIR, "02b-live-hero-slide4-promo-desktop-1440.png") });
  }

  // Trust Banner
  const trust = page.locator("section[aria-label*='Dải tin cậy']");
  if (await trust.count()) {
    await trust.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await trust.screenshot({ path: path.join(OUT_DIR, "03-live-trust-banner-desktop-1440.png") });
  }

  // Product Carousel
  const products = page.locator("#products");
  if (await products.count()) {
    await products.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await products.screenshot({ path: path.join(OUT_DIR, "04-live-products-carousel-desktop-1440.png") });
  }

  // News Carousel
  const news = page.locator("#knowledge-news");
  if (await news.count()) {
    await news.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await news.screenshot({ path: path.join(OUT_DIR, "05-live-news-carousel-desktop-1440.png") });
  }

  // Full page desktop
  await page.screenshot({ path: path.join(OUT_DIR, "00-live-full-page-desktop-1440.png"), fullPage: true });

  // Detail Page with Banner
  console.log("Capturing Article Detail Page...");
  await page.goto(`${LIVE_BASE}/news/hoa-don-dien-tu-nacencomm-giai-phap-ca2-einvoice`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(OUT_DIR, "06-live-article-detail-desktop-1440.png") });

  // Fallback Banner Detail Page
  await page.goto(`${LIVE_BASE}/news/bitdefender-bao-mat-uu-dai-nacencomm`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(OUT_DIR, "07-live-article-fallback-banner-desktop-1440.png") });

  await page.close();

  // 2. Mobile 375
  console.log("Capturing Mobile 375...");
  const pageMob = await browser.newPage({ viewport: { width: 375, height: 812 } });
  await pageMob.goto(LIVE_BASE, { waitUntil: "networkidle" });
  await pageMob.waitForTimeout(1500);

  // Header / Logo Mobile
  const headerMob = pageMob.locator("header");
  await headerMob.screenshot({ path: path.join(OUT_DIR, "01-live-header-logo-mobile-375.png") });

  // Products Carousel Mobile
  const prodMob = pageMob.locator("#products");
  if (await prodMob.count()) {
    await prodMob.scrollIntoViewIfNeeded();
    await pageMob.waitForTimeout(400);
    await prodMob.screenshot({ path: path.join(OUT_DIR, "04-live-products-carousel-mobile-375.png") });
  }

  // News Carousel Mobile
  const newsMob = pageMob.locator("#knowledge-news");
  if (await newsMob.count()) {
    await newsMob.scrollIntoViewIfNeeded();
    await pageMob.waitForTimeout(400);
    await newsMob.screenshot({ path: path.join(OUT_DIR, "05-live-news-carousel-mobile-375.png") });
  }

  // Full page mobile
  await pageMob.screenshot({ path: path.join(OUT_DIR, "00-live-full-page-mobile-375.png"), fullPage: true });

  await pageMob.close();
  await browser.close();
  console.log("All visual verification screenshots captured successfully!");
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
