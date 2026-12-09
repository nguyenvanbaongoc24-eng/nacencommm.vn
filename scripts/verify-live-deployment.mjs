import { chromium } from "@playwright/test";
import fs from "fs";
import path from "path";

const LIVE_URL = "https://nacencommmvn.vercel.app";
const SCREENSHOT_DIR = "research/screenshots/live-check";

fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

async function run() {
  console.log(`Starting live verification on ${LIVE_URL}...`);
  const browser = await chromium.launch({ headless: true });

  // 1. Viewport verification
  const viewports = [
    { name: "desktop-1366x768", width: 1366, height: 768 },
    { name: "desktop-1440x900", width: 1440, height: 900 },
    { name: "desktop-1536x864", width: 1536, height: 864 },
    { name: "desktop-1920x1080", width: 1920, height: 1080 },
    { name: "tablet-768x1024", width: 768, height: 1024 },
    { name: "mobile-375x812", width: 375, height: 812, isMobile: true },
  ];

  const viewportResults = [];

  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      isMobile: !!vp.isMobile,
    });
    const page = await context.newPage();
    await page.goto(LIVE_URL, { waitUntil: "networkidle", timeout: 30000 });
    await page.waitForTimeout(1000);

    // Capture full-page screenshot
    try {
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `fullpage-${vp.name}.png`),
        fullPage: true,
      });
    } catch (e) {
      console.warn(`Fullpage capture skipped for ${vp.name}: ${e.message}`);
    }

    // Capture above-the-fold viewport
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, `fold-${vp.name}.png`),
    });

    // Check section heights on desktop
    if (!vp.isMobile && vp.width >= 1024) {
      const sections = await page.$$eval(".snap-section, section", (els) => {
        return els.map((el) => {
          const rect = el.getBoundingClientRect();
          const title = el.querySelector("h1, h2, h3")?.textContent?.trim() || "untitled";
          const id = el.id || el.getAttribute("aria-label") || title.slice(0, 30);
          return {
            id,
            height: rect.height,
            title,
          };
        });
      });
      viewportResults.push({ viewport: vp.name, height: vp.height, sections });
    }

    await context.close();
  }

  // 2. Specific Section & Slide Screenshots on 1440x900
  const context1440 = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context1440.newPage();
  await page.goto(LIVE_URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);

  // Check hero slides
  const dots = await page.$$("button[aria-label*='Đến slide']");
  console.log(`Found ${dots.length} hero dots.`);
  for (let i = 0; i < dots.length; i++) {
    await dots[i].click();
    await page.waitForTimeout(600); // transition
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, `hero-slide-${i + 1}.png`),
      clip: { x: 0, y: 0, width: 1440, height: 820 },
    });
  }

  // Test Face Safe Zone on slides with people (slides 0, 1, 2)
  const safeZoneResults = [];
  for (let i = 0; i < Math.min(dots.length, 3); i++) {
    await dots[i].click();
    await page.waitForTimeout(600);

    const safeZoneCheck = await page.evaluate((slideIdx) => {
      // Find person image in active slide
      const personEl = document.querySelector(`[data-hero-person="${slideIdx}"]`) ||
        document.querySelector("img[alt*='Lãnh đạo'], img[alt*='Kế toán'], img[alt*='Kỹ sư'], img[alt*='lãnh đạo'], img[alt*='kế toán'], img[alt*='kỹ sư']");
      if (!personEl) return { foundPerson: false, slideIdx };

      const personRect = personEl.getBoundingClientRect();
      const faceZoneBottom = personRect.top + personRect.height * 0.35;

      const cards = Array.from(document.querySelectorAll("[data-floating-card]"));
      const violations = [];

      for (const card of cards) {
        const cardRect = card.getBoundingClientRect();
        // check horizontal overlap
        const hOverlap = !(cardRect.right < personRect.left || cardRect.left > personRect.right);
        // check vertical overlap with top 35% of person
        const vOverlap = !(cardRect.bottom < personRect.top || cardRect.top > faceZoneBottom);

        if (hOverlap && vOverlap) {
          violations.push({
            cardText: card.textContent?.trim().slice(0, 30),
            cardRect: { top: cardRect.top, bottom: cardRect.bottom },
            faceZone: { top: personRect.top, bottom: faceZoneBottom },
          });
        }
      }

      return {
        foundPerson: true,
        slideIdx,
        personHeight: personRect.height,
        faceZoneBottom,
        cardCount: cards.length,
        violations,
      };
    }, i);

    safeZoneResults.push({ slide: i + 1, ...safeZoneCheck });
  }

  // Capture SigningMomentSection
  const signingSection = await page.$("#signing-demo");
  if (signingSection) {
    await signingSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
    await signingSection.screenshot({
      path: path.join(SCREENSHOT_DIR, "section-signing-moment.png"),
    });
  }

  // Capture Comparison Section
  const comparisonSection = await page.$("#compare-section");
  if (comparisonSection) {
    await comparisonSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await comparisonSection.screenshot({
      path: path.join(SCREENSHOT_DIR, "section-comparison.png"),
    });
  }

  // Capture Product Carousel Section
  const productSection = await page.$("#products");
  if (productSection) {
    await productSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await productSection.screenshot({
      path: path.join(SCREENSHOT_DIR, "section-products.png"),
    });
  }

  // Capture Solution Groups
  const solutionSection = await page.$("#solutions");
  if (solutionSection) {
    await solutionSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await solutionSection.screenshot({
      path: path.join(SCREENSHOT_DIR, "section-solutions.png"),
    });
  }

  await context1440.close();
  await browser.close();

  // Save report
  fs.writeFileSync(
    path.join(SCREENSHOT_DIR, "verification-report.json"),
    JSON.stringify({ viewportResults, safeZoneResults }, null, 2),
    "utf-8"
  );

  console.log("Verification finished successfully!");
  console.log("Safe Zone Results:", JSON.stringify(safeZoneResults, null, 2));
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
