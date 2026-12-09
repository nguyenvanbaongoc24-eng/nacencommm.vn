#!/usr/bin/env node
/**
 * Chụp 4 trang (/, /quote, /partner, /product/chu-ky-so-tu-xa) ở 1440x900 và 375x812
 * trên cả main (port 3001) và fix/batch-1-p0 (port 3000), ghép ảnh so sánh cạnh nhau bằng sharp.
 */
import { chromium } from "playwright";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("research/screenshots/main-vs-branch");
fs.mkdirSync(OUT_DIR, { recursive: true });

const PAGES = [
  { key: "home", route: "/" },
  { key: "quote", route: "/quote" },
  { key: "partner", route: "/partner" },
  { key: "product", route: "/product/chu-ky-so-tu-xa" },
];

const VIEWPORTS = [
  { key: "1440x900", width: 1440, height: 900 },
  { key: "375x812", width: 375, height: 812 },
];

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

async function makeSideBySide(leftPath, rightPath, outPath, title, w, h) {
  const headerH = 44;
  const gap = 16;
  const totalW = w * 2 + gap * 3;
  const totalH = headerH + h + gap * 2;

  const headerSvg = Buffer.from(
    `<svg width="${totalW}" height="${headerH}">
      <rect width="100%" height="100%" fill="#0f172a"/>
      <text x="${gap}" y="29" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#fbbf24">LEFT: main (8069382)</text>
      <text x="${w + gap * 2}" y="29" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#34d399">RIGHT: fix/batch-1-p0 (current) — ${esc(title)}</text>
    </svg>`
  );

  const leftBuf = await sharp(leftPath).resize(w, h, { fit: "cover", position: "top" }).png().toBuffer();
  const rightBuf = await sharp(rightPath).resize(w, h, { fit: "cover", position: "top" }).png().toBuffer();

  await sharp({
    create: { width: totalW, height: totalH, channels: 4, background: { r: 226, g: 232, b: 240, alpha: 1 } },
  })
    .composite([
      { input: headerSvg, top: 0, left: 0 },
      { input: leftBuf, top: headerH + gap, left: gap },
      { input: rightBuf, top: headerH + gap, left: w + gap * 2 },
    ])
    .png({ compressionLevel: 8 })
    .toFile(outPath);
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
  const page = await ctx.newPage();

  for (const item of PAGES) {
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });

      const mainShot = path.join(OUT_DIR, `main_${item.key}_${vp.key}.png`);
      await page.goto(`http://localhost:3001${item.route}`, { waitUntil: "networkidle", timeout: 25000 });
      await page.waitForTimeout(400);
      await page.screenshot({ path: mainShot, fullPage: false });

      const curShot = path.join(OUT_DIR, `branch_${item.key}_${vp.key}.png`);
      await page.goto(`http://localhost:3000${item.route}`, { waitUntil: "networkidle", timeout: 25000 });
      await page.waitForTimeout(400);
      await page.screenshot({ path: curShot, fullPage: false });

      const sbsPath = path.join(OUT_DIR, `compare_${item.key}_${vp.key}.png`);
      const tileW = vp.width >= 1000 ? 720 : 375;
      const tileH = vp.width >= 1000 ? 450 : 812;
      await makeSideBySide(mainShot, curShot, sbsPath, `${item.route} (${vp.key})`, tileW, tileH);
      console.log(`Created compare_${item.key}_${vp.key}.png`);
    }
  }

  await browser.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
