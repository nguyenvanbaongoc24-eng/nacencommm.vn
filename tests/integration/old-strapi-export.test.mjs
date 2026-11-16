import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

import {
  assertGet,
  assertOutsideGitTree,
  fetchReadOnly,
  runExport,
  safeDiagnostic,
  validateContentTypes,
} from '../../scripts/migration/export-old-strapi.mjs';

const repositoryRoot = process.cwd();
const fakeToken = 'sample-old-strapi-read-only-token';
const migrationConfig = JSON.parse(await readFile(join(repositoryRoot, 'scripts', 'migration', 'old-strapi-content-types.json'), 'utf8'));

async function startMockServer(handler) {
  const server = createServer(handler);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  return {
    baseUrl: `http://127.0.0.1:${port}`,
    async close() {
      await new Promise((resolve, reject) => server.close((error) => (error ? reject(error) : resolve())));
    },
  };
}

test('hard-blocks non-GET requests before fetch is called', async () => {
  let called = false;
  await assert.rejects(
    () => fetchReadOnly(async () => { called = true; return new Response('{}'); }, 'https://example.test/api/news', fakeToken, { method: 'POST' }),
    /only permits GET/,
  );
  assert.equal(called, false);
  assert.throws(() => assertGet({ method: 'DELETE' }), /only permits GET/);
});

test('redacts a token from a command diagnostic', () => {
  const diagnostic = safeDiagnostic(new Error(`request failed: Bearer ${fakeToken} (${fakeToken})`), fakeToken);
  assert.equal(diagnostic.includes(fakeToken), false);
  assert.match(diagnostic, /\[redacted\]/);
});

test('rejects types outside the fixed allowlist and output directories under Git', () => {
  assert.throws(
    () => validateContentTypes({ contentTypes: [{ displayName: 'User', apiId: 'users', kind: 'collection' }] }),
    /not allowlisted/,
  );
  assert.throws(
    () => validateContentTypes({ contentTypes: [{ displayName: 'Unapproved type', apiId: 'unapproved-types', kind: 'collection' }] }),
    /not allowlisted/,
  );
  assert.throws(() => assertOutsideGitTree(join(repositoryRoot, 'tmp', 'old-export'), repositoryRoot), /outside the Git/);
  if (process.platform === 'win32') {
    assert.equal(assertOutsideGitTree('D:\\old-strapi-export', repositoryRoot), 'D:\\old-strapi-export');
  }
});

test('retries a 429 read request without exposing its token', async () => {
  let calls = 0;
  const response = await fetchReadOnly(async (_url, options) => {
    calls += 1;
    assert.equal(options.method, 'GET');
    assert.equal(options.headers.Authorization, `Bearer ${fakeToken}`);
    return calls === 1
      ? new Response('{}', { status: 429, headers: { 'retry-after': '0' } })
      : new Response('{"data":[]}', { status: 200, headers: { 'content-type': 'application/json' } });
  }, 'https://example.test/api/news', fakeToken, { delayMs: 0, retryLimit: 1 });

  assert.equal(calls, 2);
  assert.deepEqual(await response.json(), { data: [] });
});

test('resumes an interrupted public export without re-requesting completed pages', async () => {
  const requests = { page1: 0, page2: 0 };
  const mock = await startMockServer((request, response) => {
    assert.equal(request.method, 'GET');
    assert.equal(request.headers.authorization, `Bearer ${fakeToken}`);
    const url = new URL(request.url, 'http://127.0.0.1');
    const page = Number(url.searchParams.get('pagination[page]'));
    if (page === 1) {
      requests.page1 += 1;
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ data: [{ id: 1, attributes: { title: '[MẪU] Tin công khai' } }], meta: { pagination: { page: 1, pageCount: 2 } } }));
      return;
    }
    requests.page2 += 1;
    if (requests.page2 === 1) {
      response.writeHead(500, { 'content-type': 'application/json' });
      response.end('{"error":"temporary"}');
      return;
    }
    response.writeHead(200, { 'content-type': 'application/json' });
    response.end(JSON.stringify({ data: [{ id: 2, attributes: { title: '[MẪU] Tin công khai tiếp' } }], meta: { pagination: { page: 2, pageCount: 2 } } }));
  });
  const outputDirectory = await mkdtemp(join(tmpdir(), 'nacencomm-old-strapi-export-'));
  const config = { contentTypes: [{ displayName: 'News', apiId: 'news', kind: 'collection' }] };
  const credentials = { baseUrl: mock.baseUrl, token: fakeToken };

  try {
    const first = await runExport({
      outputDirectory,
      config,
      credentials,
      gitRoot: repositoryRoot,
      pageSize: 100,
      options: { delayMs: 0, retryLimit: 0 },
    });
    assert.equal(first.types.news.status, 'failed');
    assert.equal(requests.page1, 1);
    assert.equal(requests.page2, 1);
    assert.equal(JSON.stringify(first).includes(fakeToken), false);

    const second = await runExport({
      outputDirectory,
      config,
      credentials,
      gitRoot: repositoryRoot,
      pageSize: 100,
      options: { delayMs: 0, retryLimit: 0 },
    });
    assert.equal(second.types.news.status, 'complete');
    assert.equal(requests.page1, 1);
    assert.equal(requests.page2, 2);
    const raw = JSON.parse(await readFile(join(outputDirectory, 'raw', 'news.json'), 'utf8'));
    assert.deepEqual(raw.records.map((record) => record.id), [1, 2]);
  } finally {
    await mock.close();
    await rm(outputDirectory, { recursive: true, force: true });
  }
});

test('exports a Strapi v4 single type and withholds a type whose fields suggest PII', async () => {
  const mock = await startMockServer((request, response) => {
    const url = new URL(request.url, 'http://127.0.0.1');
    response.writeHead(200, { 'content-type': 'application/json' });
    if (url.pathname === '/api/about-us') {
      response.end(JSON.stringify({ data: { id: 1, attributes: { title: '[MẪU] Giới thiệu' } }, meta: {} }));
      return;
    }
    response.end(JSON.stringify({ data: [{ id: 2, attributes: { email: 'sample@example.test' } }], meta: { pagination: { page: 1, pageCount: 1 } } }));
  });
  const outputDirectory = await mkdtemp(join(tmpdir(), 'nacencomm-old-strapi-export-'));
  const config = {
    contentTypes: [
      { displayName: 'About Us', apiId: 'about-us', kind: 'single' },
      { displayName: 'Customer and Partner', apiId: 'customer-and-partners', kind: 'collection' },
    ],
  };

  try {
    const manifest = await runExport({
      outputDirectory,
      config,
      credentials: { baseUrl: mock.baseUrl, token: fakeToken },
      gitRoot: repositoryRoot,
      options: { delayMs: 0, retryLimit: 0 },
    });
    assert.equal(manifest.types['about-us'].records, 1);
    assert.equal(manifest.types['customer-and-partners'].status, 'excluded-pii');
    const raw = JSON.parse(await readFile(join(outputDirectory, 'raw', 'about-us.json'), 'utf8'));
    assert.equal(raw.records[0].id, 1);
    await assert.rejects(() => readFile(join(outputDirectory, 'raw', 'customer-and-partners.json'), 'utf8'), /ENOENT/);
  } finally {
    await mock.close();
    await rm(outputDirectory, { recursive: true, force: true });
  }
});

test('uses verified API IDs, single endpoints without pagination, and only approved business contact exceptions', async () => {
  const requests = [];
  const mock = await startMockServer((request, response) => {
    assert.equal(request.method, 'GET');
    assert.equal(request.headers.authorization, `Bearer ${fakeToken}`);
    const url = new URL(request.url, 'http://127.0.0.1');
    requests.push(url);
    response.writeHead(200, { 'content-type': 'application/json' });

    if (url.pathname === '/api/home-footer') {
      assert.equal(url.searchParams.has('pagination[page]'), false);
      response.end(JSON.stringify({ data: { id: 1, attributes: { supportEmail: 'support@example.test', phone: '19000000', address: '[MẪU] Address' } }, meta: {} }));
      return;
    }
    if (url.pathname === '/api/solution') {
      assert.equal(url.searchParams.has('pagination[page]'), false);
      response.end(JSON.stringify({ data: { id: 2, attributes: { title: '[MẪU] Solution' } }, meta: {} }));
      return;
    }
    assert.equal(url.searchParams.get('pagination[page]'), '1');
    assert.equal(url.searchParams.get('pagination[pageSize]'), '100');
    if (url.pathname === '/api/stores') {
      response.end(JSON.stringify({
        data: [{
          id: 3,
          attributes: {
            title: '[MẪU] Store',
            address: '[MẪU] Address',
            phone: '19000000',
            rank: 1,
            localizations: {
              data: [{
                id: 30,
                attributes: { title: '[MẪU] Store EN', address: '[MẪU] Address', phone: '19000000', rank: 1 },
              }],
            },
          },
        }],
        meta: { pagination: { page: 1, pageCount: 1 } },
      }));
      return;
    }
    assert.equal(url.pathname, '/api/news-list');
    response.end(JSON.stringify({ data: [{ id: 4, attributes: { title: '[MẪU] News' } }], meta: { pagination: { page: 1, pageCount: 1 } } }));
  });
  const outputDirectory = await mkdtemp(join(tmpdir(), 'nacencomm-old-strapi-export-'));

  try {
    const manifest = await runExport({
      outputDirectory,
      config: migrationConfig,
      credentials: { baseUrl: mock.baseUrl, token: fakeToken },
      gitRoot: repositoryRoot,
      pageSize: 100,
      onlyDisplayNames: ['News', 'Home Footer', 'Solution', 'Support Store'],
      options: { delayMs: 0, retryLimit: 0 },
    });
    for (const apiId of ['news-list', 'home-footer', 'solution', 'stores']) assert.equal(manifest.types[apiId].status, 'complete');
    assert.deepEqual(requests.map((url) => url.pathname).sort(), ['/api/home-footer', '/api/news-list', '/api/solution', '/api/stores']);
    assert.equal(JSON.stringify(manifest).includes(fakeToken), false);
    assert.throws(() => validateContentTypes({ contentTypes: [{ displayName: 'News', apiId: 'news-list', kind: 'collection', piiFieldExceptions: ['attributes.phone'] }] }), /Unapproved PII exception/);
  } finally {
    await mock.close();
    await rm(outputDirectory, { recursive: true, force: true });
  }
});
