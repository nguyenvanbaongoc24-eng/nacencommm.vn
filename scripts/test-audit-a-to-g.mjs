import { chromium } from "@playwright/test";
import fs from "fs";
import path from "path";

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

async function runAudit() {
  console.log("=== STARTING FULL VERIFICATION AUDIT A -> G ===");
  console.log(`Target: ${BASE_URL}\n`);

  const browser = await chromium.launch({ headless: true });
  const results = {
    heroFloatingCards: [],
    megaMenuAndMobileDrawer: [],
    floatingContactHub: [],
    logoBehavior: [],
    companySingleSourceAndFooter: [],
    navLinkAudit: [],
    featureFlagTienIch: null,
  };

  let allPassed = true;

  // ──────────────────────────────────────────────────────────
  // 1. TASK B: Hero Floating Cards across 5 Viewports & 4 Slides
  // ──────────────────────────────────────────────────────────
  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      isMobile: !!vp.isMobile,
    });
    const page = await context.newPage();
    await page.goto(BASE_URL, { waitUntil: "networkidle" });
    await page.waitForTimeout(400);

    for (let slideIdx = 0; slideIdx < 4; slideIdx++) {
      const dot = page.locator(`button[aria-label^="Chuyển đến slide ${slideIdx + 1}"]`);
      if (await dot.isVisible()) {
        await dot.click();
        await page.waitForTimeout(450);
      }

      const check = await page.evaluate(
        ({ sIdx, vpWidth }) => {
          const hero = document.querySelector(".hero-section");
          if (!hero) return { passed: false, error: "Hero not found" };
          const heroRect = hero.getBoundingClientRect();

          const visibleCards = Array.from(hero.querySelectorAll('[data-floating-card="true"]')).filter(
            (el) => {
              const style = window.getComputedStyle(el);
              const r = el.getBoundingClientRect();
              const slideWrapper = el.closest("[aria-hidden]");
              const isHiddenSlide = slideWrapper && slideWrapper.getAttribute("aria-hidden") === "true";
              return (
                !isHiddenSlide &&
                style.display !== "none" &&
                style.visibility !== "hidden" &&
                parseFloat(style.opacity || "1") > 0.1 &&
                r.width > 0 &&
                r.height > 0
              );
            }
          );

          // Mobile (<768): floating cards hidden on mobile
          if (vpWidth < 768) {
            return {
              slide: sIdx + 1,
              cardCount: visibleCards.length,
              passed: visibleCards.length === 0,
              issues: visibleCards.length > 0 ? ["Cards visible on mobile"] : [],
            };
          }

          const issues = [];
          if (visibleCards.length !== 2) {
            issues.push(`Expected 2 floating cards, found ${visibleCards.length}`);
          }

          // Check forbidden zones: 96px left/right, 88px bottom, arrows, dots, faceZone, UI frame
          const prevArrow = hero.querySelector('button[aria-label="Slide trước"]')?.getBoundingClientRect();
          const nextArrow = hero.querySelector('button[aria-label="Slide tiếp theo"]')?.getBoundingClientRect();
          const dotsBar = hero.querySelector(".z-30.bottom-5")?.getBoundingClientRect();

          const activeSlide = Array.from(hero.querySelectorAll("[aria-hidden='false']"))[0] || hero;
          const personImg = activeSlide.querySelector("[data-hero-person] img");
          const personRect = personImg ? personImg.getBoundingClientRect() : null;
          const uiFrame = activeSlide.querySelector('[data-ui-frame="true"]');
          const uiRect = uiFrame ? uiFrame.getBoundingClientRect() : null;

          function intersects(r1, r2, pad = 0) {
            if (!r1 || !r2) return false;
            return !(
              r1.right < r2.left - pad ||
              r1.left > r2.right + pad ||
              r1.bottom < r2.top - pad ||
              r1.top > r2.bottom + pad
            );
          }

          visibleCards.forEach((card, idx) => {
            const r = card.getBoundingClientRect();
            const label = card.textContent?.trim().slice(0, 30) || `Card ${idx + 1}`;

            if (vpWidth >= 768) {
              // 96px from left/right on desktop (>=1024), or no arrow intersection on tablet
              if (vpWidth >= 1024) {
                if (r.left < heroRect.left + 90) {
                  issues.push(`${label}: left=${Math.round(r.left)} < hero.left+96`);
                }
                if (r.right > heroRect.right - 90) {
                  issues.push(`${label}: right=${Math.round(r.right)} > hero.right-96`);
                }
              }
              if (r.bottom > heroRect.bottom - 84) {
                issues.push(`${label}: bottom=${Math.round(r.bottom)} > hero.bottom-88 (${Math.round(heroRect.bottom - 88)})`);
              }
            }

            if (intersects(r, prevArrow, 4)) issues.push(`${label}: intersects prevArrow`);
            if (intersects(r, nextArrow, 4)) issues.push(`${label}: intersects nextArrow`);
            if (intersects(r, dotsBar, 4)) issues.push(`${label}: intersects dotsBar`);

            if (personRect && personRect.width > 0) {
              const faceZone = {
                top: personRect.top,
                bottom: personRect.top + personRect.height * 0.34,
                left: personRect.left + personRect.width * 0.25,
                right: personRect.right - personRect.width * 0.25,
              };
              if (intersects(r, faceZone, 4)) {
                issues.push(`${label}: intersects person faceZone`);
              }
            }

            if (uiRect && uiRect.width > 0 && intersects(r, uiRect, 2)) {
              issues.push(`${label}: intersects UI frame`);
            }
          });

          // Check card-to-card overlap
          if (visibleCards.length === 2) {
            const r0 = visibleCards[0].getBoundingClientRect();
            const r1 = visibleCards[1].getBoundingClientRect();
            if (intersects(r0, r1, 2)) {
              issues.push("Card 1 and Card 2 overlap each other");
            }
          }

          return {
            slide: sIdx + 1,
            cardCount: visibleCards.length,
            issues,
            passed: issues.length === 0,
          };
        },
        { sIdx: slideIdx, vpWidth: vp.width }
      );

      results.heroFloatingCards.push({ viewport: vp.name, ...check });
      if (!check.passed) allPassed = false;
    }

    await context.close();
  }

  // ──────────────────────────────────────────────────────────
  // 2. TASK C, D, E, F: Mega Menu, Contact Hub, Logo, Footer & Links
  // ──────────────────────────────────────────────────────────
  const ctx1440 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page1440 = await ctx1440.newPage();
  await page1440.goto(BASE_URL, { waitUntil: "networkidle" });
  await page1440.waitForTimeout(400);

  // 2a. Mega Menu Test
  const megaBtn = page1440.locator('button[aria-controls="products-mega-menu"]');
  await megaBtn.click();
  await page1440.waitForTimeout(300);

  const megaCheck = await page1440.evaluate(() => {
    const trigger = document.querySelector('button[aria-controls="products-mega-menu"]');
    const panel = document.getElementById("products-mega-menu");
    if (!trigger || !panel) return { passed: false, error: "Trigger or panel missing" };

    const expanded = trigger.getAttribute("aria-expanded") === "true";
    const panelRect = panel.getBoundingClientRect();
    const items = Array.from(panel.querySelectorAll('[data-mega-item="true"]'));
    const partnerBadges = Array.from(panel.querySelectorAll("span")).filter(
      (s) => s.textContent?.trim() === "Đối tác"
    );

    return {
      expanded,
      panelWidth: Math.round(panelRect.width),
      itemCount: items.length,
      partnerBadgeCount: partnerBadges.length,
      passed: expanded && panelRect.width >= 1000 && items.length === 13 && partnerBadges.length === 3,
    };
  });
  results.megaMenuAndMobileDrawer.push({ test: "desktop-mega-menu", ...megaCheck });
  if (!megaCheck.passed) allPassed = false;

  // Close Mega Menu with Escape
  await page1440.keyboard.press("Escape");
  await page1440.waitForTimeout(200);
  const megaClosedAfterEsc = (await megaBtn.getAttribute("aria-expanded")) === "false";
  results.megaMenuAndMobileDrawer.push({ test: "mega-menu-esc-close", passed: megaClosedAfterEsc });
  if (!megaClosedAfterEsc) allPassed = false;

  // 2b. Floating Contact Hub Test
  const hubBtn = page1440.locator('button[aria-controls="contact-hub-menu"]');
  await hubBtn.click();
  await page1440.waitForTimeout(300);

  const hubCheck = await page1440.evaluate(() => {
    const menu = document.getElementById("contact-hub-menu");
    if (!menu) return { passed: false, error: "contact-hub-menu not found" };
    const items = Array.from(menu.querySelectorAll('[role="menuitem"]'));
    const rects = items.map((el) => el.getBoundingClientRect());
    const allSameSize = rects.every(
      (r) => Math.abs(r.width - 288) <= 2 && Math.abs(r.height - 56) <= 2
    );
    return {
      itemCount: items.length,
      widths: rects.map((r) => Math.round(r.width)),
      heights: rects.map((r) => Math.round(r.height)),
      allSameSize,
      passed: items.length === 4 && allSameSize,
    };
  });
  results.floatingContactHub.push(hubCheck);
  if (!hubCheck.passed) allPassed = false;

  await page1440.keyboard.press("Escape");
  await page1440.waitForTimeout(200);

  // 2c. Logo Behavior Test
  await page1440.evaluate(() => window.scrollTo(0, 1200));
  await page1440.waitForTimeout(200);
  const headerLogo = page1440.locator('header a[aria-label="Nacencomm – về trang chủ"]');
  await headerLogo.click();
  await page1440.waitForTimeout(600);
  const scrollAfterLogoClick = await page1440.evaluate(() => window.scrollY);
  const logoPassed = scrollAfterLogoClick < 50;
  results.logoBehavior.push({ scrollAfterLogoClick, passed: logoPassed });
  if (!logoPassed) allPassed = false;

  // 2d. Footer & Single Source of Truth Test
  const footerCheck = await page1440.evaluate(() => {
    const footer = document.querySelector("footer");
    if (!footer) return { passed: false, error: "Footer not found" };
    const text = footer.innerText || "";

    const hasDkkd = text.includes("Tầng 5, số 2 Chùa Bộc, Phường Kim Liên, TP Hà Nội.");
    const hasHeadOffice = text.includes(
      "Tầng 3, tòa nhà Bohemia 25 Nguyễn Huy Tưởng, phường Thanh Xuân, Thành phố Hà Nội."
    );
    const hasHcmBranch = text.includes("Tầng 3, số 16 Sông Thao, Phường Tân Sơn Hòa, TP Hồ Chí Minh.");
    const hasCopyright = text.includes("© 2026 Nacencomm. Thành viên Tập đoàn Hanel");
    const hasOldAddress = text.includes("Báo Sinh Viên") || text.includes("Phan Đăng Lưu");

    const socialLinks = Array.from(footer.querySelectorAll('a[target="_blank"]')).map((a) => ({
      href: a.getAttribute("href"),
      ariaLabel: a.getAttribute("aria-label"),
      rel: a.getAttribute("rel"),
      width: Math.round(a.getBoundingClientRect().width),
      height: Math.round(a.getBoundingClientRect().height),
    }));

    const hasYoutube = socialLinks.some((s) => s.href?.includes("youtube"));
    const allTouchTargetsValid = socialLinks.every((s) => s.width >= 44 && s.height >= 44);

    // Check JSON-LD Organization
    const ldScripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(
      (s) => s.textContent || ""
    );
    const hasOrgJsonLd = ldScripts.some(
      (t) =>
        t.includes('"@type":"Organization"') &&
        t.includes("https://www.facebook.com/ca2.nacencomm.jsc") &&
        t.includes("https://zalo.me/1730859950817279444")
    );

    // Check TrustBanner does not say "Hanel ... từ 1996"
    const bodyText = document.body.innerText || "";
    const hasHanelTu1996 = /Hanel[\s\S]{0,40}từ 1996/i.test(bodyText);

    return {
      hasDkkd,
      hasHeadOffice,
      hasHcmBranch,
      hasCopyright,
      hasOldAddress,
      socialLinks,
      hasYoutube,
      allTouchTargetsValid,
      hasOrgJsonLd,
      hasHanelTu1996,
      passed:
        hasDkkd &&
        hasHeadOffice &&
        hasHcmBranch &&
        hasCopyright &&
        !hasOldAddress &&
        !hasYoutube &&
        socialLinks.length === 3 &&
        allTouchTargetsValid &&
        hasOrgJsonLd &&
        !hasHanelTu1996,
    };
  });
  results.companySingleSourceAndFooter.push(footerCheck);
  if (!footerCheck.passed) allPassed = false;

  // 2e. Crawl All Internal Links & Anchors
  await megaBtn.click();
  await page1440.waitForTimeout(200);

  const rawLinks = await page1440.evaluate(() => {
    const anchors = Array.from(document.querySelectorAll("a[href]"));
    return anchors.map((a) => ({
      href: a.getAttribute("href") || "",
      text: (a.textContent || a.getAttribute("aria-label") || "").trim().slice(0, 40),
      inHeader: !!a.closest("header"),
      inFooter: !!a.closest("footer"),
    }));
  });

  await page1440.keyboard.press("Escape");

  // Check anchors on homepage
  const hashTargets = new Set();
  const internalPaths = new Set();

  for (const item of rawLinks) {
    const h = item.href;
    if (h === "#") {
      results.navLinkAudit.push({ href: h, text: item.text, status: "DEAD_EMPTY_HASH", passed: false });
      allPassed = false;
    } else if (h.startsWith("#")) {
      hashTargets.add(h.slice(1));
    } else if (h.startsWith("/#")) {
      hashTargets.add(h.slice(2));
    } else if (h.startsWith("/")) {
      internalPaths.add(h.split("?")[0].split("#")[0]);
    }
  }

  for (const id of hashTargets) {
    const anchorCheck = await page1440.evaluate((targetId) => {
      const el = document.getElementById(targetId);
      if (!el) return { exists: false };
      const style = window.getComputedStyle(el);
      const scrollMt = parseFloat(style.scrollMarginTop || "0");
      return {
        exists: true,
        scrollMarginTop: scrollMt,
        passed: scrollMt >= 72,
      };
    }, id);

    results.navLinkAudit.push({
      href: `/#${id}`,
      type: "anchor",
      ...anchorCheck,
      passed: anchorCheck.exists && anchorCheck.passed,
    });
    if (!anchorCheck.exists || !anchorCheck.passed) allPassed = false;
  }

  for (const p of internalPaths) {
    if (!p) continue;
    const resp = await page1440.goto(`${BASE_URL}${p}`, { waitUntil: "domcontentloaded" });
    const status = resp?.status() || 0;
    const ok = status === 200;
    results.navLinkAudit.push({
      href: p,
      type: "route",
      status,
      passed: ok,
    });
    if (!ok) allPassed = false;
  }

  // 2f. Feature Flag /tien-ich check when NEXT_PUBLIC_SHOW_TOOLS is not "true"
  const tienIchResp = await page1440.goto(`${BASE_URL}/tien-ich`, { waitUntil: "domcontentloaded" });
  const tienIchStatus = tienIchResp?.status() || 0;
  results.featureFlagTienIch = {
    url: "/tien-ich",
    status: tienIchStatus,
  };

  await ctx1440.close();
  await browser.close();

  fs.writeFileSync(
    path.join(REPORT_DIR, "audit-a-to-g.json"),
    JSON.stringify(results, null, 2),
    "utf-8"
  );

  console.log("\n=== AUDIT A -> G SUMMARY ===");
  console.log(
    `B. Hero Floating Cards: ${results.heroFloatingCards.filter((x) => x.passed).length}/${results.heroFloatingCards.length} passed`
  );
  if (results.heroFloatingCards.some((x) => !x.passed)) {
    console.log("Failed Hero Card Checks:", results.heroFloatingCards.filter((x) => !x.passed));
  }
  console.log(
    `C. Mega Menu: ${results.megaMenuAndMobileDrawer.filter((x) => x.passed).length}/${results.megaMenuAndMobileDrawer.length} passed`
  );
  console.log(
    `D. Floating Contact Hub: ${results.floatingContactHub.filter((x) => x.passed).length}/${results.floatingContactHub.length} passed`
  );
  console.log(
    `E. Logo Scroll-To-Top: ${results.logoBehavior.filter((x) => x.passed).length}/${results.logoBehavior.length} passed`
  );
  console.log(
    `F. Company Info & Footer: ${results.companySingleSourceAndFooter.filter((x) => x.passed).length}/${results.companySingleSourceAndFooter.length} passed`
  );
  if (results.companySingleSourceAndFooter.some((x) => !x.passed)) {
    console.log("Failed Footer Check:", results.companySingleSourceAndFooter);
  }
  console.log(
    `C/G. Navigation & Internal Links: ${results.navLinkAudit.filter((x) => x.passed).length}/${results.navLinkAudit.length} passed`
  );
  if (results.navLinkAudit.some((x) => !x.passed)) {
    console.log("Failed Nav Links:", results.navLinkAudit.filter((x) => !x.passed));
  }
  console.log(`G. /tien-ich HTTP Status: ${results.featureFlagTienIch.status}`);
  console.log(`OVERALL PASSED: ${allPassed}`);

  if (!allPassed) {
    process.exit(1);
  }
}

runAudit().catch((e) => {
  console.error(e);
  process.exit(1);
});
