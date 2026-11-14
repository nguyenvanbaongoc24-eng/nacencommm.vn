import { execSync } from 'child_process';
import fs from 'fs';

const pages = [
  { name: 'home', url: 'http://localhost:3000/', file: './research/lighthouse-g-home.json' },
  { name: 'campaign-mau', url: 'http://localhost:3000/uu-dai/mau', file: './research/lighthouse-g-campaign-mau.json' },
  { name: 'solution', url: 'http://localhost:3000/solution', file: './research/lighthouse-g-solution.json' },
  { name: 'product', url: 'http://localhost:3000/product/chu-ky-so-tu-xa', file: './research/lighthouse-g-product.json' },
  { name: 'quote', url: 'http://localhost:3000/quote', file: './research/lighthouse-g-quote.json' },
  { name: 'support', url: 'http://localhost:3000/support', file: './research/lighthouse-g-support.json' },
  { name: 'chon-giai-phap', url: 'http://localhost:3000/chon-giai-phap', file: './research/lighthouse-g-solution-advisor.json' },
];

const results = [];

for (const p of pages) {
  console.log(`\n⏳ Measuring Lighthouse for ${p.url}...`);
  try {
    execSync(`npx lighthouse ${p.url} --output=json --output-path=${p.file} --chrome-flags="--headless --no-sandbox" --only-categories=accessibility,performance,best-practices --form-factor=mobile --screenEmulation.mobile --throttling-method=simulate`, { stdio: 'inherit' });
    const r = JSON.parse(fs.readFileSync(p.file));
    results.push({
      page: p.name,
      route: p.url.replace('http://localhost:3000', '') || '/',
      perf: Math.round((r.categories.performance?.score || 0) * 100),
      a11y: Math.round((r.categories.accessibility?.score || 0) * 100),
      bp: Math.round((r.categories['best-practices']?.score || 0) * 100),
      cls: Number((r.audits['cumulative-layout-shift']?.numericValue ?? 0).toFixed(4)),
    });
  } catch (err) {
    console.error(`Error measuring ${p.name}:`, err.message);
  }
}

console.log('\n================ FINAL LIGHTHOUSE MOBILE RESULTS ================');
console.table(results);
fs.writeFileSync('./research/lighthouse-final-summary.json', JSON.stringify({ timestamp: new Date().toISOString(), results }, null, 2));
