import { chromium } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';
const VIEWPORT_WIDTHS = [1440, 1024, 768, 390];
const VIEWPORT_HEIGHT = 800;

const ROUTES = [
  '/',
  '/introduce',
  '/news-list',
  '/news/chu-dong-bao-ve-thiet-bi-an-ninh-so',
  '/partner',
  '/policy',
  '/product/chu-ky-so-tu-xa',
  '/product/chu-ky-so-usb-token',
  '/product/hoa-don-dien-tu',
  '/product/chung-thu-so-hsm',
  '/quote',
  '/solution',
  '/solution/doanh-nghiep-sme',
  '/solution/tap-doan-tai-chinh',
  '/support',
  '/studio',
  '/404-test-page',
];

async function runAudit() {
  const browser = await chromium.launch({ headless: true });
  const results = [];
  const allBrokenLinks = [];

  for (const route of ROUTES) {
    const routeResult = {
      route,
      viewports: {},
      consoleErrors: [],
      hydrationWarnings: [],
      brokenImages: [],
      internalLinks: [],
    };

    console.log(`Auditing route: ${route}`);

    // Audit at each viewport
    for (const width of VIEWPORT_WIDTHS) {
      const page = await browser.newPage({
        viewport: { width, height: VIEWPORT_HEIGHT },
      });

      const pageErrors = [];
      const pageHydrationWarnings = [];

      page.on('console', (msg) => {
        const text = msg.text();
        if (msg.type() === 'error') {
          pageErrors.push(text);
        }
        if (text.toLowerCase().includes('hydration') || text.toLowerCase().includes('did not match')) {
          pageHydrationWarnings.push(text);
        }
      });

      page.on('pageerror', (err) => {
        pageErrors.push(err.message);
      });

      let res;
      try {
        res = await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle', timeout: 15000 });
      } catch (err) {
        console.error(`Failed to load ${route} at ${width}px:`, err.message);
        await page.close();
        continue;
      }

      const status = res ? res.status() : 0;

      // Check overflow
      const overflow = await page.evaluate(() => {
        const scrollW = document.documentElement.scrollWidth;
        const clientW = window.innerWidth;
        const isOverflow = scrollW > clientW;
        let offender = null;
        if (isOverflow) {
          const all = document.querySelectorAll('*');
          for (const el of all) {
            const rect = el.getBoundingClientRect();
            if (rect.right > clientW + 1) {
              offender = {
                tag: el.tagName,
                className: el.className || '',
                id: el.id || '',
                right: rect.right,
                clientW,
              };
              break;
            }
          }
        }
        return { isOverflow, scrollW, clientW, offender };
      });

      // Check missing images
      const images = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll('img'));
        return imgs.map((img) => ({
          src: img.src,
          alt: img.alt,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
          complete: img.complete,
        })).filter(img => !img.complete || img.naturalWidth === 0);
      });

      // Collect links on desktop 1440
      if (width === 1440) {
        const links = await page.evaluate(() => {
          return Array.from(document.querySelectorAll('a[href]'))
            .map(a => a.getAttribute('href'))
            .filter(href => href && href.startsWith('/'));
        });
        routeResult.internalLinks = [...new Set(links)];
      }

      routeResult.viewports[width] = {
        status,
        overflow,
        brokenImagesCount: images.length,
      };

      if (images.length > 0) {
        routeResult.brokenImages.push(...images);
      }

      routeResult.consoleErrors.push(...pageErrors);
      routeResult.hydrationWarnings.push(...pageHydrationWarnings);

      await page.close();
    }

    results.push(routeResult);
  }

  // Check unique internal links across all audited routes
  const allInternalLinks = [...new Set(results.flatMap(r => r.internalLinks))];
  console.log(`Checking ${allInternalLinks.length} unique internal links...`);
  const linkCheckPage = await browser.newPage();
  for (const link of allInternalLinks) {
    if (link.startsWith('#')) continue;
    try {
      const res = await linkCheckPage.goto(`${BASE_URL}${link}`, { timeout: 8000 });
      const status = res ? res.status() : 0;
      if (status >= 400) {
        allBrokenLinks.push({ link, status });
      }
    } catch (err) {
      allBrokenLinks.push({ link, error: err.message });
    }
  }
  await linkCheckPage.close();
  await browser.close();

  return { results, allBrokenLinks };
}

runAudit().then(output => {
  console.log('AUDIT_COMPLETE');
  console.log(JSON.stringify(output, null, 2));
}).catch(err => {
  console.error('Audit failed:', err);
  process.exit(1);
});
