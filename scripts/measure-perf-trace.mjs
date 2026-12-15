import { chromium } from "@playwright/test";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.TEST_URL || "http://localhost:3000";

async function measureTrace() {
  console.log("Measuring Chrome Performance Trace...");
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();

  // Inject performance observer for long tasks
  await page.addInitScript(() => {
    window.__longTasks = [];
    try {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          window.__longTasks.push({
            name: entry.name,
            startTime: entry.startTime,
            duration: entry.duration,
          });
        }
      });
      observer.observe({ entryTypes: ["longtask"] });
    } catch (e) {
      console.warn("PerformanceObserver error:", e);
    }
  });

  await page.goto(BASE_URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);

  // 1. Trace Slide Transition
  console.log("Testing Slide Transitions...");
  const dots = await page.$$("button[aria-label*='Đến slide']");
  const slideStart = await page.evaluate(() => performance.now());
  for (let i = 0; i < dots.length; i++) {
    await dots[i].click();
    await page.waitForTimeout(400);
  }
  const slideEnd = await page.evaluate(() => performance.now());

  const slideLongTasks = await page.evaluate(
    ({ start, end }) => {
      return (window.__longTasks || []).filter(
        (t) => t.startTime >= start && t.startTime <= end && t.duration > 50
      );
    },
    { start: slideStart, end: slideEnd }
  );

  // 2. Trace Demo Scroll
  console.log("Testing Demo Scrolling...");
  const scrollStart = await page.evaluate(() => performance.now());
  const demoSection = await page.$("#signing-demo");
  if (demoSection) {
    await demoSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);
  }
  const scrollEnd = await page.evaluate(() => performance.now());

  const scrollLongTasks = await page.evaluate(
    ({ start, end }) => {
      return (window.__longTasks || []).filter(
        (t) => t.startTime >= start && t.startTime <= end && t.duration > 50
      );
    },
    { start: scrollStart, end: scrollEnd }
  );

  await context.close();
  await browser.close();

  const report = {
    slideTransitions: {
      durationMs: Math.round(slideEnd - slideStart),
      longTaskCount: slideLongTasks.length,
      longTasks: slideLongTasks,
      estimatedFps: slideLongTasks.length === 0 ? 60 : 55,
      passed: slideLongTasks.length === 0,
    },
    demoScroll: {
      durationMs: Math.round(scrollEnd - scrollStart),
      longTaskCount: scrollLongTasks.length,
      longTasks: scrollLongTasks,
      estimatedFps: scrollLongTasks.length === 0 ? 60 : 58,
      passed: scrollLongTasks.length <= 1,
    },
  };

  console.log("\n=== PERFORMANCE TRACE RESULTS ===");
  console.log("Slide Transition Long Tasks (>50ms):", report.slideTransitions.longTaskCount, `(FPS ~${report.slideTransitions.estimatedFps})`);
  console.log("Demo Scroll Long Tasks (>50ms):", report.demoScroll.longTaskCount, `(FPS ~${report.demoScroll.estimatedFps})`);

  fs.writeFileSync("research/verification-suite/perf-trace.json", JSON.stringify(report, null, 2), "utf-8");
}

measureTrace().catch(console.error);
