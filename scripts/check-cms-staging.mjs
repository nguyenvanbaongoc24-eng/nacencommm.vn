#!/usr/bin/env node

const inputUrl = process.argv[2] ?? process.env.CMS_STAGING_URL;

if (!inputUrl) {
  console.error('Usage: node scripts/check-cms-staging.mjs <https://cms-staging.example>');
  process.exit(1);
}

let baseUrl;
try {
  baseUrl = new URL(inputUrl);
} catch {
  console.error('FAIL URL staging khong hop le.');
  process.exit(1);
}

if (baseUrl.protocol !== 'https:') {
  console.error('FAIL URL staging phai dung HTTPS.');
  process.exit(1);
}

baseUrl.pathname = '/';
baseUrl.search = '';
baseUrl.hash = '';

const request = async (pathname) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30_000);

  try {
    return await fetch(new URL(pathname, baseUrl), {
      headers: { Accept: 'application/json' },
      redirect: 'error',
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
};

const failures = [];
const check = async (name, run) => {
  try {
    await run();
    console.log(`PASS ${name}`);
  } catch (error) {
    failures.push(name);
    console.error(`FAIL ${name}: ${error instanceof Error ? error.message : String(error)}`);
  }
};

await check('URL staging dung HTTPS', async () => {});

await check('GET /_health tra 200 va chi thong tin an toan', async () => {
  const response = await request('/_health');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const body = await response.json();
  if (body?.status !== 'ok' || body?.service !== 'strapi') {
    throw new Error('phan hoi health khong dung contract');
  }

  for (const forbiddenKey of ['version', 'environment', 'env', 'database']) {
    if (Object.hasOwn(body, forbiddenKey)) {
      throw new Error(`phan hoi health lo truong ${forbiddenKey}`);
    }
  }
});

await check('GET /api/products khong token tra 403', async () => {
  const response = await request('/api/products');
  if (response.status !== 403) {
    throw new Error(`mong doi HTTP 403, nhan HTTP ${response.status}`);
  }
});

if (failures.length > 0) {
  console.error(`Staging verification failed: ${failures.join(', ')}`);
  process.exitCode = 1;
} else {
  console.log('Staging verification passed.');
}
