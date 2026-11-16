import assert from 'node:assert/strict';
import test from 'node:test';

import {
  createFixedWindowRateLimiter,
  createRevalidateHandler,
  createTarget,
  hasValidSecret,
} from '../../lib/api/revalidate/handler.mjs';

const secret = '[MẪU]-revalidate-secret';

function handler({ limit = 30, invalidate = async () => {} } = {}) {
  return createRevalidateHandler({
    environment: { REVALIDATE_SECRET: secret },
    rateLimiter: createFixedWindowRateLimiter({ limit }),
    invalidate,
  });
}

function request(body, authorization = `Bearer ${secret}`) {
  return { authorization, body };
}

test('rejects an incorrect secret without calling invalidation', async () => {
  let invalidated = false;
  const result = await handler({ invalidate: async () => { invalidated = true; } })(
    request({ contentType: 'product' }, 'Bearer incorrect'),
  );

  assert.equal(result.status, 401);
  assert.equal(invalidated, false);
  assert.equal(hasValidSecret('incorrect', secret), false);
});

test('rejects unknown content types and unsafe slugs', async () => {
  const route = handler();
  assert.equal((await route(request({ contentType: 'lead' }))).status, 400);
  assert.equal((await route(request({ contentType: 'post', slug: '../private' }))).status, 400);
});

test('accepts only mapped targets and derives paths without caller supplied paths', async () => {
  let target;
  const result = await handler({ invalidate: async (value) => { target = value; } })(
    request({ contentType: 'post', slug: 'thong-bao-mau' }),
  );

  assert.equal(result.status, 200);
  assert.deepEqual(target.tags, ['strapi:posts']);
  assert.ok(target.paths.includes('/news/[slug]'));
  assert.ok(target.paths.includes('/news/thong-bao-mau'));
  assert.ok(target.paths.includes('/sitemap.xml'));
  assert.equal(createTarget('product', 'demo-product').paths.includes('/product/demo-product'), true);
  assert.deepEqual(createTarget('partner').tags, ['strapi:partners']);
  assert.deepEqual(createTarget('award').tags, ['strapi:awards']);
  assert.equal(createTarget('site-settings').tags.includes('strapi:site-settings'), true);
  assert.ok(createTarget('site-settings').paths.includes('/support'));
});

test('rate limits authenticated webhook calls', async () => {
  const route = handler({ limit: 2 });
  assert.equal((await route(request({ contentType: 'homepage-section' }))).status, 200);
  assert.equal((await route(request({ contentType: 'homepage-section' }))).status, 200);
  assert.equal((await route(request({ contentType: 'homepage-section' }))).status, 429);
});

test('returns a generic failure when invalidation cannot be completed', async () => {
  const result = await handler({ invalidate: async () => { throw new Error('network detail must not escape'); } })(
    request({ contentType: 'certificate' }),
  );

  assert.deepEqual(result, { status: 503, body: { error: 'Unavailable.' } });
});
