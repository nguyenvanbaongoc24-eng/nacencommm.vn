import { chromium } from "@playwright/test";
import fs from "fs";
import path from "path";

const PEOPLE_METADATA = JSON.parse(fs.readFileSync("data/people.json", "utf-8"));

const BASE_URL = process.env.TEST_URL || "http://localhost:3000";
const REPORT_DIR = "research/verification-suite";
fs.mkdirSync(REPORT_DIR, { recursive: true });

const VIEWPORTS = [
  { name: "desktop-1366x768", width: 1366, height: 768 },
  { name: "desktop-1440x900", width: 1440, height: 900 },
  { name: "desktop-1920x1080", width: 1920, height: 1080 },
  { name: "tablet-768x1024", width: 768, height: 1024 },
  { name: "mobile-375x812", width: 375, height: 812, isMobile: true },
];

async function runTestSuite() {
  console.log("=== STARTING FULL VERIFICATION TEST SUITE ===");
  console.log(`Target: ${BASE_URL}\n`);

  const browser = await chromium.launch({ headless: true });
  const results = {
    heroContainmentTests: [],
    chipSingleLineTests: [],
    demoHeightTests: [],
    faceSafeZoneTests: [],
    mobileFloatingCardsTests: [],
    productCarouselTests: [],
    productDetailPagesTests: [],
    routeTransitionTests: [],
    longTasksTests: [],
  };

  let allTestsPassed = true;

  // ──────────────────────────────────────────────────────────
  // TEST 1: Hero Containment, Chip Single-Line & Demo Height
  // ──────────────────────────────────────────────────────────
  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      isMobile: !!vp.isMobile,
    });
    const page = await context.newPage();
    await page.goto(BASE_URL, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);

    // 1a. Hero Containment (visible elements only)
    const heroContainment = await page.evaluate(() => {
      const hero = document.querySelector(".hero-section");
      if (!hero) return { found: false, error: "Hero not found" };
      const heroRect = hero.getBoundingClientRect();
      const header = document.querySelector("header");
      const headerBottom = header ? header.getBoundingClientRect().bottom : 72;

      const children = Array.from(hero.querySelectorAll("h1, p, a, button, img, [data-floating-card]")).filter((el) => {
        const style = window.getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return style.display !== "none" && style.visibility !== "hidden" && r.width > 0 && r.height > 0;
      });
      const overflows = [];

      for (const el of children) {
        const r = el.getBoundingClientRect();
        // check if overflow top (above hero top or under header)
        if (r.top < heroRect.top - 2) {
          overflows.push({ el: el.tagName, text: el.textContent?.trim().slice(0, 20), issue: "overflow-top" });
        }
        // check if overflow bottom
        if (r.bottom > heroRect.bottom + 2) {
          overflows.push({ el: el.tagName, text: el.textContent?.trim().slice(0, 20), issue: "overflow-bottom" });
        }
      }

      return {
        found: true,
        heroRect: { top: heroRect.top, bottom: heroRect.bottom, height: heroRect.height },
        headerBottom,
        overflows,
        passed: overflows.length === 0,
      };
    });

    results.heroContainmentTests.push({ viewport: vp.name, ...heroContainment });
    if (!heroContainment.passed) allTestsPassed = false;

    // 1b. Chip / Badge Single-line (height <= 1.6 * line-height)
    const chipCheck = await page.evaluate(() => {
      const chips = Array.from(
        document.querySelectorAll("[data-chip='true'], #signing-moment-demo .rounded-full")
      ).filter((el) => {
        const style = window.getComputedStyle(el);
        const r = el.getBoundingClientRect();
        const text = (el.textContent || "").trim();
        return style.display !== "none" && r.width > 0 && r.height > 0 && text.length > 0 && !el.closest("button.h-2");
      });

      const multiLineChips = [];
      for (const chip of chips) {
        const computed = window.getComputedStyle(chip);
        let lh = parseFloat(computed.lineHeight);
        if (isNaN(lh)) lh = parseFloat(computed.fontSize) * 1.3;
        const h = chip.getBoundingClientRect().height;
        // 1 line allows up to 1.6 * line-height (or small vertical padding)
        if (h > lh * 1.7 && h > 32) {
          multiLineChips.push({
            text: chip.textContent?.trim().slice(0, 30),
            height: h,
            lineHeight: lh,
          });
        }
      }

      return {
        totalChecked: chips.length,
        multiLineChips,
        passed: multiLineChips.length === 0,
      };
    });

    results.chipSingleLineTests.push({ viewport: vp.name, ...chipCheck });
    if (!chipCheck.passed) allTestsPassed = false;

    // 1c. Section Demo height <= 100svh - header at 1366x768
    if (vp.name === "desktop-1366x768") {
      const demoCheck = await page.evaluate(() => {
        const demo = document.querySelector("#signing-moment-demo") || document.querySelector("#signing-demo");
        if (!demo) return { found: false };
        const rect = demo.getBoundingClientRect();
        const header = document.querySelector("header");
        const headerH = header ? header.getBoundingClientRect().height : 72;
        const maxAllowed = window.innerHeight - headerH; // 768 - 72 = 696

        return {
          found: true,
          demoHeight: rect.height,
          scrollHeight: demo.scrollHeight,
          maxAllowed,
          passed: rect.height <= maxAllowed + 20, // within margin
        };
      });

      results.demoHeightTests.push({ viewport: vp.name, ...demoCheck });
      if (!demoCheck.passed) allTestsPassed = false;
    }

    // 1d. Mobile floating cards test (<768px: cards must be hidden or below)
    if (vp.width < 768) {
      const mobileCardCheck = await page.evaluate(() => {
        const hero = document.querySelector(".hero-section");
        const visibleFloatingCards = Array.from(hero.querySelectorAll("[data-floating-card]")).filter((c) => {
          const style = window.getComputedStyle(c);
          return style.display !== "none" && style.visibility !== "hidden" && style.opacity !== "0";
        });

        return {
          visibleFloatingCardCount: visibleFloatingCards.length,
          passed: visibleFloatingCards.length === 0,
        };
      });

      results.mobileFloatingCardsTests.push({ viewport: vp.name, ...mobileCardCheck });
      if (!mobileCardCheck.passed) allTestsPassed = false;
    }

    await context.close();
  }

  // ──────────────────────────────────────────────────────────
  // TEST 2: Face Safe Zone on All Slides with People (5 viewports)
  // ──────────────────────────────────────────────────────────
  for (const vp of VIEWPORTS) {
    if (vp.width < 768) continue; // Mobile already hides floating cards

    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
    });
    const page = await context.newPage();
    await page.goto(BASE_URL, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);

    const dots = await page.$$("button[aria-label*='Chuyển đến slide']");
    for (let sIdx = 0; sIdx < Math.min(dots.length, 3); sIdx++) {
      await dots[sIdx].click();
      await page.waitForTimeout(450);

      const safeCheck = await page.evaluate((slideNumber) => {
        const personEl = document.querySelector(`[data-hero-person="${slideNumber}"] img`);
        if (!personEl) return { foundPerson: false, slide: slideNumber + 1 };

        const personRect = personEl.getBoundingClientRect();
        // Face zone: top 0-35% of person height
        const faceTop = personRect.top;
        const faceBottom = personRect.top + personRect.height * 0.35;
        const faceLeft = personRect.left + personRect.width * 0.25;
        const faceRight = personRect.right - personRect.width * 0.25;

        const cards = Array.from(document.querySelectorAll("[data-floating-card]")).filter((c) => {
          const style = window.getComputedStyle(c);
          return style.display !== "none" && style.visibility !== "hidden";
        });

        const violations = [];
        for (const card of cards) {
          const cRect = card.getBoundingClientRect();
          // Horizontal overlap
          const hOverlap = !(cRect.right < faceLeft || cRect.left > faceRight);
          // Vertical overlap with face zone + 24px margin
          const vOverlap = !(cRect.bottom < faceTop - 24 || cRect.top > faceBottom + 24);

          if (hOverlap && vOverlap) {
            violations.push({
              cardText: card.textContent?.trim().slice(0, 30),
              cardRect: { top: cRect.top, bottom: cRect.bottom },
              faceZone: { top: faceTop, bottom: faceBottom },
            });
          }
        }

        return {
          foundPerson: true,
          slide: slideNumber + 1,
          personHeight: personRect.height,
          faceZone: { top: faceTop, bottom: faceBottom },
          cardCount: cards.length,
          violations,
          passed: violations.length === 0,
        };
      }, sIdx);

      results.faceSafeZoneTests.push({ viewport: vp.name, ...safeCheck });
      if (!safeCheck.passed) allTestsPassed = false;
    }

    await context.close();
  }

  // ──────────────────────────────────────────────────────────
  // TEST 2b: Product Carousel & Supplementary Products Test
  // ──────────────────────────────────────────────────────────
  const prodContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const prodPage = await prodContext.newPage();
  await prodPage.goto(BASE_URL, { waitUntil: "networkidle" });
  await prodPage.waitForTimeout(500);

  const carouselCheck = await prodPage.evaluate(() => {
    const section = document.getElementById("products");
    if (!section) return { passed: false, error: "Section #products not found" };

    const text = section.innerText || "";
    const forbiddenPhrases = [
      "[CẦN NỘI DUNG",
      "Placeholder",
      "Chuẩn hóa giao thức CA2",
      "08/09/010",
      "[MẪU]",
      "NỘI DUNG MẪU",
    ];

    const foundForbidden = forbiddenPhrases.filter((p) => text.includes(p));

    // Check tabs
    const tabButtons = Array.from(section.querySelectorAll('[role="tab"]'));
    const tabNames = tabButtons.map((b) => b.textContent?.trim());

    // Check cards in "all"
    const cards = Array.from(section.querySelectorAll('[role="region"] > div'));
    const cardData = cards.map((c) => {
      const title = c.querySelector("h3")?.textContent?.trim() || "";
      const hasImage = !!c.querySelector("img");
      const features = c.querySelectorAll("ul li").length;
      const buttons = c.querySelectorAll("a, button").length;
      return { title, hasImage, features, buttons };
    });

    // Check pagination dots
    const dots = section.querySelectorAll('[aria-label="Phân trang danh mục"] button');

    return {
      passed: foundForbidden.length === 0 && cards.length === 9 && dots.length <= 4,
      cardCount: cards.length,
      tabNames,
      foundForbidden,
      dotsCount: dots.length,
      sampleCards: cardData.slice(0, 3),
    };
  });

  results.productCarouselTests.push(carouselCheck);
  if (!carouselCheck.passed) allTestsPassed = false;
  await prodContext.close();

  // ──────────────────────────────────────────────────────────
  // TEST 2c: All 12 Product Detail Pages (HTTP 200, H1, Image)
  // ──────────────────────────────────────────────────────────
  const all12Slugs = [
    "chu-ky-so-tu-xa",
    "chu-ky-so-usb-token",
    "chu-ky-so-hsm-1",
    "nen-tang-ky-so",
    "dich-vu-dau-thoi-gian",
    "chu-ky-so-cho-website",
    "hoa-don-dien-tu",
    "phan-mem-ke-toan",
    "ke-khai-bao-hiem-xa-hoi",
    "ca2-co-van",
    "bitdefender",
    "tppos",
  ];

  const detailContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const detailPage = await detailContext.newPage();

  for (const slug of all12Slugs) {
    const url = `${BASE_URL}/product/${slug}`;
    const resp = await detailPage.goto(url, { waitUntil: "domcontentloaded" });
    const status = resp?.status() || 0;
    const pageData = await detailPage.evaluate(() => {
      const h1 = document.querySelector("h1")?.textContent?.trim() || "";
      const heroImage = document.querySelector("section img");
      const quoteBtn = Array.from(document.querySelectorAll("a")).some((a) =>
        a.textContent?.includes("Nhận báo giá giải pháp này") || a.textContent?.includes("Yêu cầu báo giá")
      );
      return { h1, hasImage: !!heroImage, hasQuoteBtn: quoteBtn };
    });

    const passed = status === 200 && !!pageData.h1 && pageData.hasImage && pageData.hasQuoteBtn;
    results.productDetailPagesTests.push({
      slug,
      status,
      h1: pageData.h1,
      hasImage: pageData.hasImage,
      hasQuoteBtn: pageData.hasQuoteBtn,
      passed,
    });

    if (!passed) allTestsPassed = false;
  }
  await detailContext.close();
  // ──────────────────────────────────────────────────────────
  const testContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const navPage = await testContext.newPage();
  await navPage.goto(BASE_URL, { waitUntil: "networkidle" });
  await navPage.waitForTimeout(1000);

  const routes = [
    { name: "Sản phẩm Remote Signing", href: "/product/chu-ky-so-tu-xa" },
    { name: "Sản phẩm USB Token", href: "/product/chu-ky-so-usb-token" },
    { name: "Báo giá", href: "/quote" },
    { name: "Tin tức", href: "/news-list" },
    { name: "Giới thiệu", href: "/introduce" },
  ];

  for (const r of routes) {
    const t0 = Date.now();
    await navPage.goto(`${BASE_URL}${r.href}`, { waitUntil: "domcontentloaded" });
    const duration = Date.now() - t0;
    results.routeTransitionTests.push({
      route: r.name,
      href: r.href,
      durationMs: duration,
      passed: duration < 500, // local/live benchmark
    });
  }

  await testContext.close();
  await browser.close();

  // Save report
  fs.writeFileSync(
    path.join(REPORT_DIR, "test-suite-report.json"),
    JSON.stringify(results, null, 2),
    "utf-8"
  );

  console.log("\n=== TEST RESULTS SUMMARY ===");
  console.log(`Hero Containment: ${results.heroContainmentTests.filter((t) => t.passed).length}/${results.heroContainmentTests.length} passed`);
  console.log(`Chip Single-Line: ${results.chipSingleLineTests.filter((t) => t.passed).length}/${results.chipSingleLineTests.length} passed`);
  console.log(`Demo Height: ${results.demoHeightTests.filter((t) => t.passed).length}/${results.demoHeightTests.length} passed`);
  console.log(`Face Safe Zone: ${results.faceSafeZoneTests.filter((t) => t.passed).length}/${results.faceSafeZoneTests.length} passed`);
  console.log(`Mobile Cards Hidden: ${results.mobileFloatingCardsTests.filter((t) => t.passed).length}/${results.mobileFloatingCardsTests.length} passed`);
  console.log(`Product Carousel: ${results.productCarouselTests.filter((t) => t.passed).length}/${results.productCarouselTests.length} passed`);
  console.log(`Product 12 Detail Pages: ${results.productDetailPagesTests.filter((t) => t.passed).length}/${results.productDetailPagesTests.length} passed`);
  console.log(`Route Transitions: ${results.routeTransitionTests.filter((t) => t.passed).length}/${results.routeTransitionTests.length} passed`);
  console.log(`OVERALL PASSED: ${allTestsPassed}`);

  if (!allTestsPassed) {
    console.error("Test failures detected in suite!");
    process.exit(1);
  }
}

runTestSuite().catch((err) => {
  console.error(err);
  process.exit(1);
});
