import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const pages = [
  { name: 'home', path: '/' },
  { name: 'product', path: '/product/chu-ky-so-tu-xa' },
  { name: 'quote', path: '/quote' },
  { name: 'support', path: '/support' },
  { name: 'studio', path: '/studio' },
];

const baseUrl = 'http://localhost:3000';
const outputDir = path.resolve('research/qa-reports');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const summary = {};

for (const p of pages) {
  const url = `${baseUrl}${p.path}`;
  const reportPath = path.join(outputDir, `${p.name}.json`);
  console.log(`Running Lighthouse for ${p.name} (${url})...`);

  try {
    execSync(
      `npx lighthouse ${url} --output=json --output-path="${reportPath}" --chrome-flags="--headless --no-sandbox" --form-factor=mobile --quiet`,
      { stdio: 'inherit' }
    );

    const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
    const cats = report.categories;
    const a11yRefIds = new Set((cats.accessibility?.auditRefs || []).map((r) => r.id));

    const violations = Object.values(report.audits)
      .filter((a) => a.score !== null && a.score < 1 && a11yRefIds.has(a.id))
      .map((a) => ({
        id: a.id,
        title: a.title,
        score: a.score,
        itemsCount: a.details?.items?.length || 0,
        items: (a.details?.items || []).slice(0, 5).map((item) => ({
          selector: item.node?.selector,
          snippet: item.node?.snippet,
          explanation: item.node?.explanation,
        })),
      }));

    summary[p.name] = {
      path: p.path,
      scores: {
        performance: Math.round((cats.performance?.score || 0) * 100),
        accessibility: Math.round((cats.accessibility?.score || 0) * 100),
        bestPractices: Math.round((cats['best-practices']?.score || 0) * 100),
        seo: Math.round((cats.seo?.score || 0) * 100),
      },
      violations,
    };
  } catch (err) {
    console.error(`Failed on ${p.name}:`, err.message);
  }
}

fs.writeFileSync(
  path.resolve('research/qa-after-raw.json'),
  JSON.stringify(summary, null, 2),
  'utf8'
);
console.log('Done! Results written to research/qa-after-raw.json');
