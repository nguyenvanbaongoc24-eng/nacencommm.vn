import { chromium } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const outDir = path.join(process.cwd(), 'research', 'screenshots', 'visual-upgrade');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

async function capture() {
  const browser = await chromium.launch();

  for (const width of [1440, 1024, 768, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 950 } });
    await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });

    // 1. Hero Section screenshot
    const heroEl = page.locator('section').first();
    if (await heroEl.isVisible()) {
      await heroEl.screenshot({ path: path.join(outDir, `demo-01-hero-${width}.png`) });
    }

    // 2. Digital Ecosystem Section screenshot
    const ecoEl = page.locator('#solutions');
    if (await ecoEl.isVisible()) {
      await ecoEl.screenshot({ path: path.join(outDir, `demo-02-ecosystem-${width}.png`) });
    }

    // 3. Product Showcase / Comparison Section screenshot
    const compEl = page.locator('#compare-section');
    if (await compEl.isVisible()) {
      await compEl.screenshot({ path: path.join(outDir, `demo-03-product-showcase-${width}.png`) });
    }

    // 4. Final CTA Section screenshot
    const ctaEl = page.locator('#consult-form');
    if (await ctaEl.isVisible()) {
      await ctaEl.screenshot({ path: path.join(outDir, `demo-04-final-cta-${width}.png`) });
    }

    await page.close();
  }

  await browser.close();
  console.log('VISUAL_DEMO_SCREENSHOTS_CAPTURED');
}

capture().catch(err => {
  console.error('Failed to capture:', err);
  process.exit(1);
});
