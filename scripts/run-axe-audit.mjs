import { chromium } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const pages = [
  { name: 'home', url: 'http://localhost:3000/' },
  { name: 'product', url: 'http://localhost:3000/product/chu-ky-so-tu-xa' },
  { name: 'quote', url: 'http://localhost:3000/quote' },
  { name: 'support', url: 'http://localhost:3000/support' },
  { name: 'solution', url: 'http://localhost:3000/solution' },
  { name: 'chon-giai-phap', url: 'http://localhost:3000/chon-giai-phap' },
  { name: 'campaign-mau', url: 'http://localhost:3000/uu-dai/mau' }
];

const axePath = path.resolve('node_modules/axe-core/axe.min.js');
const axeSource = fs.readFileSync(axePath, 'utf8');

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 }
  });
  const page = await context.newPage();

  const allViolations = {};

  for (const p of pages) {
    console.log(`\nScanning ${p.name} (${p.url})...`);
    await page.goto(p.url, { waitUntil: 'networkidle' });
    
    // Inject axe
    await page.evaluate(axeSource);

    // Run axe
    const results = await page.evaluate(async () => {
      // @ts-ignore
      return await window.axe.run(document, {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']
        }
      });
    });

    console.log(`Violations found on ${p.name}: ${results.violations.length}`);
    allViolations[p.name] = results.violations.map(v => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
      help: v.help,
      nodesCount: v.nodes.length,
      targets: v.nodes.map(n => n.target).flat()
    }));

    for (const v of allViolations[p.name]) {
      console.log(` - [${v.impact?.toUpperCase()}] ${v.id}: ${v.help} (${v.nodesCount} occurrences)`);
      if (v.targets.length <= 3) {
        console.log(`   Targets: ${JSON.stringify(v.targets)}`);
      }
    }
  }

  await browser.close();

  fs.writeFileSync('research/axe-audit-results.json', JSON.stringify(allViolations, null, 2));
  console.log('\nResults saved to research/axe-audit-results.json');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
