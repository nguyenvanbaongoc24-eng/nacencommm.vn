import { execSync } from 'child_process';
import fs from 'fs';

const pages = [
  { name: 'home', url: 'http://localhost:3000/', file: './research/lighthouse-f-home.json' },
  { name: 'product', url: 'http://localhost:3000/product/chu-ky-so-tu-xa', file: './research/lighthouse-f-product.json' },
  { name: 'quote', url: 'http://localhost:3000/quote', file: './research/lighthouse-f-quote.json' },
  { name: 'support', url: 'http://localhost:3000/support', file: './research/lighthouse-f-support.json' },
  { name: 'solution', url: 'http://localhost:3000/solution', file: './research/lighthouse-f-solution.json' },
  { name: 'chon-giai-phap', url: 'http://localhost:3000/chon-giai-phap', file: './research/lighthouse-f-solution-advisor.json' },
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
