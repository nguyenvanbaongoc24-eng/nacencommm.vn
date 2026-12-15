import { chromium } from "@playwright/test";
import fs from "fs";

const VIEWPORTS = [
  { name: "mobile-390x844", width: 390, height: 844 },
  { name: "mobile-375x667", width: 375, height: 667 },
  { name: "mobile-360x800", width: 360, height: 800 },
];

(async () => {
  const browser = await chromium.launch();
  
  for (const vp of VIEWPORTS) {
    const page = await browser.newPage({
      viewport: { width: vp.width, height: vp.height },
      isMobile: true,
      hasTouch: true,
    });
    
    await page.goto("https://nacencommmvn.vercel.app", { waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    
    // Inspect bounding boxes of signing demo vs trust banner
    const metrics = await page.evaluate(() => {
      const demo = document.getElementById("signing-moment-demo");
      const trust = document.querySelector('section[aria-label*="tin cậy"]');
      const sol = document.getElementById("solutions");
      
      const demoR = demo ? demo.getBoundingClientRect() : null;
      const trustR = trust ? trust.getBoundingClientRect() : null;
      const solR = sol ? sol.getBoundingClientRect() : null;
      
      const cards = demo ? Array.from(demo.querySelectorAll('.lg\\:col-span-7 > div > div')).map((c, i) => {
        const r = c.getBoundingClientRect();
        return { index: i + 1, top: r.top, bottom: r.bottom, height: r.height };
      }) : [];

      return {
        demoHeight: demoR ? demoR.height : 0,
        demoScrollHeight: demo ? demo.scrollHeight : 0,
        demoMaxHeightStyle: demo ? window.getComputedStyle(demo).maxHeight : null,
        demoOverflow: demo ? window.getComputedStyle(demo).overflow : null,
        trustTop: trustR ? trustR.top : 0,
        cards,
        horizontalScroll: document.documentElement.scrollWidth > window.innerWidth,
      };
    });
    
    console.log(`\n=== Viewport ${vp.name} ===`);
    console.log("Demo metrics:", metrics);

    // Scroll to signing moment demo
    const demo = page.locator("#signing-moment-demo");
    await demo.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    
    await page.screenshot({ path: `research/screenshots/before-fix-${vp.name}.png`, fullPage: false });
  }

  await browser.close();
})();
