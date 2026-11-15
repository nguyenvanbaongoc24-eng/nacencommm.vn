import { chromium } from "@playwright/test";
import { spawn } from "child_process";

const VIEWPORTS = [
  { name: "mobile-390x844", width: 390, height: 844, isMobile: true },
  { name: "mobile-375x667", width: 375, height: 667, isMobile: true },
  { name: "mobile-360x800", width: 360, height: 800, isMobile: true },
  { name: "tablet-1024x768", width: 1024, height: 768, isMobile: false },
  { name: "desktop-1366x768", width: 1366, height: 768, isMobile: false },
  { name: "desktop-1440x900", width: 1440, height: 900, isMobile: false },
];

(async () => {
  // Start local server if not running
  const srv = spawn("npx", ["next", "start", "-p", "3088"], { stdio: "ignore", shell: true });
  console.log("Waiting for next start on port 3088...");
  await new Promise((r) => setTimeout(r, 3500));

  const browser = await chromium.launch();

  try {
    for (const vp of VIEWPORTS) {
      const page = await browser.newPage({
        viewport: { width: vp.width, height: vp.height },
        isMobile: vp.isMobile,
      });

      await page.goto("http://localhost:3088", { waitUntil: "networkidle" });
      await page.waitForTimeout(400);

      const data = await page.evaluate((isMobile) => {
        const demo = document.getElementById("signing-moment-demo");
        const trust = document.querySelector('section[aria-label*="tin cậy"]');
        const header = document.querySelector("header");

        const demoR = demo ? demo.getBoundingClientRect() : null;
        const trustR = trust ? trust.getBoundingClientRect() : null;
        const headerR = header ? header.getBoundingClientRect() : null;

        // Check if any element inside demo overflows below demo's bottom
        const demoChildren = demo ? Array.from(demo.querySelectorAll("*")) : [];
        let maxChildBottom = demoR ? demoR.bottom : 0;
        let overflowingElements = [];

        for (const el of demoChildren) {
          const r = el.getBoundingClientRect();
          const s = window.getComputedStyle(el);
          if (s.display !== "none" && s.visibility !== "hidden" && r.height > 0) {
            if (r.bottom > demoR.bottom + 2) {
              overflowingElements.push({
                tag: el.tagName,
                text: el.textContent?.trim().slice(0, 25),
                bottom: r.bottom,
                demoBottom: demoR.bottom,
                overflow: r.bottom - demoR.bottom,
              });
            }
          }
        }

        // Distance between bottom of demo and top of trust banner
        const distanceToTrust = trustR && demoR ? trustR.top - demoR.bottom : 0;

        // Check desktop 1366x768 / 1440x900 height constraint
        const maxAllowedOnDesktop = window.innerHeight - (headerR ? headerR.height : 72);

        return {
          demoHeight: demoR ? Math.round(demoR.height) : 0,
          demoScrollHeight: demo ? demo.scrollHeight : 0,
          trustTop: trustR ? Math.round(trustR.top) : 0,
          demoBottom: demoR ? Math.round(demoR.bottom) : 0,
          distanceToTrust: Math.round(distanceToTrust),
          hasChildOverflow: overflowingElements.length > 0,
          overflowCount: overflowingElements.length,
          overflowingElements: overflowingElements.slice(0, 3),
          docWidth: document.documentElement.scrollWidth,
          winWidth: window.innerWidth,
          hasHorizontalScroll: document.documentElement.scrollWidth > window.innerWidth,
          fitsDesktopConstraint: !isMobile ? (demoR ? demoR.height <= maxAllowedOnDesktop + 20 : true) : "N/A (mobile has real height)",
        };
      }, vp.isMobile);

      console.log(`\n=== Viewport: ${vp.name} ===`);
      console.log(`Demo Height: ${data.demoHeight}px (ScrollHeight: ${data.demoScrollHeight}px)`);
      console.log(`Demo Bottom vs Trust Top: Demo ends at ${data.demoBottom}, Trust starts at ${data.trustTop} (Distance: ${data.distanceToTrust}px)`);
      console.log(`Has Child Overflow: ${data.hasChildOverflow}`);
      console.log(`Has Horizontal Scroll: ${data.hasHorizontalScroll}`);
      console.log(`Fits Desktop Constraint: ${data.fitsDesktopConstraint}`);

      // Capture screenshot
      const demo = page.locator("#signing-moment-demo");
      await demo.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.screenshot({ path: `research/screenshots/after-fix-${vp.name}.png` });

      if (data.hasChildOverflow || data.hasHorizontalScroll) {
        console.error(`FAIL: Viewport ${vp.name} has issues!`, data);
        process.exitCode = 1;
      }
    }
  } finally {
    await browser.close();
    srv.kill();
  }
})();
