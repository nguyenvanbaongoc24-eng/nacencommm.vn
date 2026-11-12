import { chromium } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const outDir = path.join(process.cwd(), 'research', 'screenshots', 'regression');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

async function capture() {
  const browser = await chromium.launch();

  // 1. Homepage at 1440 and 390
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(outDir, `homepage-${width}.png`), fullPage: false });
    await page.close();
  }

  // 2. Product Remote Signing at 1440 and 390
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto('http://localhost:3000/product/chu-ky-so-tu-xa', { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(outDir, `product-${width}.png`), fullPage: false });
    await page.close();
  }

  // 3. QuoteWizard Success Step (Mock mode disclaimer) at 1440 and 390
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto('http://localhost:3000/quote', { waitUntil: 'networkidle' });
    // Step 1: click Next
    await page.getByRole('button', { name: /Tiếp tục/i }).click();
    // Step 2: fill form
    await page.fill('#quote-company-name', 'CÔNG TY TNHH BẢO MẬT AN NINH SỐ MOCK');
    await page.fill('#quote-tax-id', '0109999999');
    await page.selectOption('#quote-city', 'Hà Nội');
    await page.fill('#quote-rep-name', 'Trần Bảo Mật');
    await page.getByRole('button', { name: /Tiếp tục/i }).click();
    // Step 3: fill phone & email
    await page.fill('#quote-phone', '0988776655');
    await page.fill('#quote-email', 'security-demo@nacencomm.vn');
    await page.getByRole('button', { name: /Gửi yêu cầu.*báo giá/i }).click();
    // Step 4: wait for success screen
    await page.waitForSelector('text=Tiếp nhận Yêu cầu Thành công!');
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, `quote-success-disclaimer-${width}.png`), fullPage: false });
    await page.close();
  }

  // 4. Studio Leads Tab (Synthetic Data Warning) at 1440 and 390
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto('http://localhost:3000/studio', { waitUntil: 'networkidle' });
    // Click leads nav
    const leadsNav = page.locator('button').filter({ hasText: 'Hộp thư Lead Báo giá' });
    if (await leadsNav.isVisible()) {
      await leadsNav.click();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(outDir, `studio-leads-synthetic-warning-${width}.png`), fullPage: false });
    }
    await page.close();
  }

  // 5. 404 page (Fixed product link) at 1440 and 390
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto('http://localhost:3000/non-existent-page', { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(outDir, `404-page-fixed-link-${width}.png`), fullPage: false });
    await page.close();
  }

  await browser.close();
  console.log('SCREENSHOTS_CAPTURED');
}

capture().catch(err => {
  console.error('Failed to capture:', err);
  process.exit(1);
});
