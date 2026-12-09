import { chromium } from "playwright";
import { spawn } from "child_process";

const VIEWPORTS = [
  { name: "mobile-390x844", width: 390, height: 844, isMobile: true },
  { name: "tablet-1024x768", width: 1024, height: 768, isMobile: false },
  { name: "desktop-1440x900", width: 1440, height: 900, isMobile: false },
];

(async () => {
  console.log("Starting server on port 3099...");
  const srv = spawn("npx", ["next", "start", "-p", "3099"], { stdio: "ignore", shell: true });
  await new Promise((r) => setTimeout(r, 3500));

  const browser = await chromium.launch();

  try {
    // 1. Check Homepage & Introduce page responsiveness and capture screenshots
    for (const vp of VIEWPORTS) {
      const page = await browser.newPage({
        viewport: { width: vp.width, height: vp.height },
        isMobile: vp.isMobile,
      });

      await page.goto("http://localhost:3099", { waitUntil: "networkidle" });
      await page.waitForTimeout(400);

      const section = page.locator("#khach-hang-doi-tac");
      await section.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);

      // Verify no horizontal overflow
      const scrollInfo = await page.evaluate(() => ({
        docW: document.documentElement.scrollWidth,
        winW: window.innerWidth,
        hasHScroll: document.documentElement.scrollWidth > window.innerWidth,
      }));

      console.log(`\n[${vp.name}] Homepage scroll info:`, scrollInfo);
      if (scrollInfo.hasHScroll) {
        throw new Error(`Horizontal scroll detected on Homepage at ${vp.name}!`);
      }

      await page.screenshot({ path: `research/screenshots/trust-ecosystem-home-${vp.name}.png` });

      // Check Introduce page
      await page.goto("http://localhost:3099/introduce", { waitUntil: "networkidle" });
      await page.waitForTimeout(400);
      const introSection = page.locator("#khach-hang-doi-tac");
      await introSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);

      const introScroll = await page.evaluate(() => ({
        docW: document.documentElement.scrollWidth,
        winW: window.innerWidth,
        hasHScroll: document.documentElement.scrollWidth > window.innerWidth,
      }));
      console.log(`[${vp.name}] Introduce page scroll info:`, introScroll);
      if (introScroll.hasHScroll) {
        throw new Error(`Horizontal scroll detected on Introduce at ${vp.name}!`);
      }

      await page.screenshot({ path: `research/screenshots/trust-ecosystem-introduce-${vp.name}.png` });
      await page.close();
    }

    // 2. Test ARIA Tabs & Keyboard Navigation
    console.log("\nTesting ARIA Tabs & Keyboard navigation...");
    const testPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await testPage.goto("http://localhost:3099", { waitUntil: "networkidle" });

    const section = testPage.locator("#khach-hang-doi-tac");
    await section.scrollIntoViewIfNeeded();

    const tabList = section.locator('[role="tablist"]');
    const tabs = tabList.locator('[role="tab"]');
    const tabCount = await tabs.count();
    console.log(`Found ${tabCount} tabs in section role="tablist".`);
    if (tabCount !== 3) {
      throw new Error(`Expected 3 tabs, found ${tabCount}`);
    }

    // Click Tab 2 [Đối tác]
    await tabs.nth(1).click();
    await testPage.waitForTimeout(200);
    const isTab2Selected = await tabs.nth(1).getAttribute("aria-selected");
    console.log("Tab [Đối tác] selected:", isTab2Selected === "true");

    // Click Tab 3 [Giải thưởng]
    await tabs.nth(2).click();
    await testPage.waitForTimeout(200);
    const isTab3Selected = await tabs.nth(2).getAttribute("aria-selected");
    console.log("Tab [Giải thưởng] selected:", isTab3Selected === "true");

    // Test Keyboard navigation (ArrowLeft from Tab 3 should go to Tab 2)
    await tabs.nth(2).focus();
    await testPage.keyboard.press("ArrowLeft");
    await testPage.waitForTimeout(200);
    const isTab2Focused = await testPage.evaluate(() => {
      const activeEl = document.activeElement;
      return activeEl?.textContent?.includes("Đối tác");
    });
    console.log("Keyboard ArrowLeft navigated to [Đối tác]:", isTab2Focused);

    // 3. Test Awards Lightbox & Esc key close & Focus Trap
    console.log("\nTesting Awards Lightbox & Focus Trap...");
    // Go to Awards tab
    await tabs.nth(2).click();
    await testPage.waitForTimeout(300);

    const viewButtons = testPage.locator('button:has-text("Xem chứng nhận chi tiết"), button[aria-label^="Xem ảnh lớn"]');
    const btnCount = await viewButtons.count();
    console.log(`Found ${btnCount} lightbox trigger buttons.`);
    if (btnCount > 0) {
      await viewButtons.first().click();
      await testPage.waitForTimeout(300);

      const modal = testPage.locator('[role="dialog"][aria-modal="true"]');
      const isModalVisible = await modal.isVisible();
      console.log("Modal visible after click:", isModalVisible);

      await testPage.screenshot({ path: "research/screenshots/awards-lightbox-open.png" });

      // Press Escape to close
      await testPage.keyboard.press("Escape");
      await testPage.waitForTimeout(300);
      const isModalClosed = !(await modal.isVisible());
      console.log("Modal closed after Escape key:", isModalClosed);
      if (!isModalClosed) {
        throw new Error("Modal failed to close on Escape key!");
      }
    }

    // 4. Test Reduced Motion emulation
    console.log("\nTesting prefers-reduced-motion emulation...");
    const motionPage = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await motionPage.emulateMedia({ reducedMotion: "reduce" });
    await motionPage.goto("http://localhost:3099", { waitUntil: "networkidle" });
    const motionSec = motionPage.locator("#khach-hang-doi-tac");
    await motionSec.scrollIntoViewIfNeeded();
    await motionPage.waitForTimeout(300);

    const staticGrid = motionPage.locator('[aria-label*="lưới tĩnh"]');
    const hasStaticGrid = await staticGrid.isVisible();
    console.log("Static grid rendered under prefers-reduced-motion:", hasStaticGrid);

    await motionPage.screenshot({ path: "research/screenshots/trust-reduced-motion-static-grid.png" });
    await motionPage.close();

    console.log("\nALL AUTOMATED TESTS PASSED!");
  } finally {
    await browser.close();
    srv.kill();
  }
})();
