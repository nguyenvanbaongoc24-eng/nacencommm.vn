import { chromium } from "@playwright/test";
import fs from "fs";
import path from "path";

const PROD_URL = "https://nacencommmvn.vercel.app";
const OUT_DIR = "research/screenshots/prod-a-to-g";
fs.mkdirSync(OUT_DIR, { recursive: true });

async function captureProd() {
  console.log("=== CAPTURING LIVE SCREENSHOTS FROM: " + PROD_URL + " ===");

  const browser = await chromium.launch({ headless: true });

  // 1. Desktop 1440x900
  const ctx1440 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page1440 = await ctx1440.newPage();

  const resp = await page1440.goto(PROD_URL, { waitUntil: "networkidle" });
  console.log(`Homepage HTTP status: ${resp?.status()}`);
  await page1440.waitForTimeout(800);

  // Check for Vercel toolbar
  const hasVercelToolbar = await page1440.evaluate(() => {
    return !!document.querySelector("vercel-live-feedback, #vercel-toolbar");
  });
  console.log(`Vercel toolbar present: ${hasVercelToolbar}`);

  // Pause carousel so screenshots are crisp and deterministic
  const pauseBtn = page1440.locator('button[aria-label="Tạm dừng tự động chuyển slide"]');
  if (await pauseBtn.isVisible()) {
    await pauseBtn.click();
  }

  const hero = page1440.locator(".hero-section");

  // Capture 4 Hero slides at 1440x900 (wait for lazy Next.js images to load)
  for (let i = 1; i <= 4; i++) {
    const dot = page1440.locator(`button[aria-label^="Chuyển đến slide ${i}"]`);
    await dot.click();
    await page1440.waitForTimeout(800);
    await page1440.evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll(".hero-section img"));
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((res) => {
                img.onload = res;
                img.onerror = res;
                setTimeout(res, 2000);
              })
        )
      );
    });
    await page1440.waitForTimeout(200);
    const p = path.join(OUT_DIR, `hero-slide-${i}-1440x900.png`);
    await hero.screenshot({ path: p });
    console.log(`Saved: ${p}`);
  }

  // Capture Mega Menu open at 1440x900
  await page1440.evaluate(() => window.scrollTo(0, 0));
  const megaTrigger = page1440.locator('button[aria-controls="products-mega-menu"]');
  await megaTrigger.click();
  await page1440.waitForTimeout(350);
  await page1440.screenshot({
    path: path.join(OUT_DIR, "mega-menu-open-1440x900.png"),
    fullPage: false,
  });
  console.log("Saved: mega-menu-open-1440x900.png");
  await page1440.keyboard.press("Escape");
  await page1440.waitForTimeout(250);

  // Capture Comparison Section (Horizontal USB) at 1440x900
  const compareSection = page1440.locator("#compare-section");
  if (await compareSection.isVisible()) {
    await compareSection.scrollIntoViewIfNeeded();
    await page1440.waitForTimeout(1000);
    await page1440.evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll("#compare-section img"));
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((res) => {
                img.onload = res;
                img.onerror = res;
                setTimeout(res, 2000);
              })
        )
      );
    });
    await page1440.waitForTimeout(200);
    await compareSection.screenshot({
      path: path.join(OUT_DIR, "usb-comparison-1440x900.png"),
    });
    console.log("Saved: usb-comparison-1440x900.png");
  }

  // Capture Floating Contact Hub open at 1440x900
  const hubBtn = page1440.locator('button[aria-controls="contact-hub-menu"]');
  await hubBtn.click();
  await page1440.waitForTimeout(800);
  await page1440.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll("#contact-hub-menu img"));
    await Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((res) => {
              img.onload = res;
              img.onerror = res;
              setTimeout(res, 2000);
            })
      )
    );
  });
  await page1440.waitForTimeout(200);
  await page1440.screenshot({
    path: path.join(OUT_DIR, "floating-contact-hub-1440x900.png"),
    fullPage: false,
  });
  console.log("Saved: floating-contact-hub-1440x900.png");
  await page1440.keyboard.press("Escape");
  await page1440.waitForTimeout(200);

  // Capture Footer at 1440x900
  const footer = page1440.locator("footer");
  await footer.scrollIntoViewIfNeeded();
  await page1440.waitForTimeout(400);
  await footer.screenshot({
    path: path.join(OUT_DIR, "footer-company-social-1440x900.png"),
  });
  console.log("Saved: footer-company-social-1440x900.png");

  // Verify /tien-ich returns 404 on Production
  const tienIchResp = await page1440.goto(`${PROD_URL}/tien-ich`, { waitUntil: "domcontentloaded" });
  console.log(`/tien-ich HTTP status on Production: ${tienIchResp?.status()}`);
  await ctx1440.close();

  // 2. Desktop 1366x768 (Mega Menu Open)
  const ctx1366 = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const page1366 = await ctx1366.newPage();
  await page1366.goto(PROD_URL, { waitUntil: "networkidle" });
  await page1366.waitForTimeout(500);
  await page1366.locator('button[aria-controls="products-mega-menu"]').click();
  await page1366.waitForTimeout(350);
  await page1366.screenshot({
    path: path.join(OUT_DIR, "mega-menu-open-1366x768.png"),
    fullPage: false,
  });
  console.log("Saved: mega-menu-open-1366x768.png");
  await ctx1366.close();

  // 3. Mobile 375x812 (Mobile Menu Drawer & Contact Hub)
  const ctx375 = await browser.newContext({
    viewport: { width: 375, height: 812 },
    isMobile: true,
  });
  const page375 = await ctx375.newPage();
  await page375.goto(PROD_URL, { waitUntil: "networkidle" });
  await page375.waitForTimeout(500);

  // Open Mobile Contact Hub first
  await page375.locator('button[aria-controls="contact-hub-menu"]').dispatchEvent("click");
  await page375.waitForTimeout(800);
  await page375.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll("#contact-hub-menu img"));
    await Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((res) => {
              img.onload = res;
              img.onerror = res;
              setTimeout(res, 2000);
            })
      )
    );
  });
  await page375.waitForTimeout(200);
  await page375.screenshot({
    path: path.join(OUT_DIR, "floating-contact-hub-375x812.png"),
    fullPage: false,
  });
  console.log("Saved: floating-contact-hub-375x812.png");
  await page375.locator('button[aria-controls="contact-hub-menu"]').dispatchEvent("click");
  await page375.waitForTimeout(250);

  // Open Full-Screen Mobile Drawer Menu
  await page375.evaluate(() => window.scrollTo(0, 0));
  await page375.locator('button[aria-controls="mobile-nav-drawer"]').click();
  await page375.locator("#mobile-nav-drawer").waitFor({ state: "visible", timeout: 5000 });
  await page375.waitForTimeout(400);
  await page375.screenshot({
    path: path.join(OUT_DIR, "mobile-menu-open-375x812.png"),
    fullPage: false,
  });
  console.log("Saved: mobile-menu-open-375x812.png");
  await ctx375.close();

  await browser.close();
  console.log("=== ALL PRODUCTION SCREENSHOTS CAPTURED ===");
}

captureProd().catch((err) => {
  console.error(err);
  process.exit(1);
});
