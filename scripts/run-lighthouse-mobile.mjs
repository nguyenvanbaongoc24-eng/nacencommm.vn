import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const pages = [
  { name: 'home', path: '/' },
  { name: 'product', path: '/product/chu-ky-so-tu-xa' },
  { name: 'quote', path: '/quote' },
];

const baseUrl = 'http://localhost:3000';
const outputDir = path.resolve('research/qa-reports');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const summary = {};

for (const p of pages) {
  const url = `${baseUrl}${p.path}`;
  const reportPath = path.join(outputDir, `lh-mobile-${p.name}.json`);
  console.log(`Running Lighthouse Mobile for ${p.name} (${url})...`);

  try {
    execSync(
      `npx lighthouse ${url} --output=json --output-path="${reportPath}" --chrome-flags="--headless --no-sandbox --disable-extensions" --form-factor=mobile --quiet`,
      { stdio: 'inherit' }
    );

    const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
    const cats = report.categories;

    summary[p.name] = {
      path: p.path,
      performance: Math.round((cats.performance?.score || 0) * 100),
      accessibility: Math.round((cats.accessibility?.score || 0) * 100),
      bestPractices: Math.round((cats['best-practices']?.score || 0) * 100),
      seo: Math.round((cats.seo?.score || 0) * 100),
    };
    console.log(`  -> ${p.name}: Perf=${summary[p.name].performance}, A11y=${summary[p.name].accessibility}`);
  } catch (err) {
    console.error(`Failed on ${p.name}:`, err.message);
  }
}

fs.writeFileSync(
  path.resolve('research/lighthouse-mobile-report.json'),
  JSON.stringify(summary, null, 2),
  'utf8'
);
console.log('Lighthouse Mobile Run Complete!');
