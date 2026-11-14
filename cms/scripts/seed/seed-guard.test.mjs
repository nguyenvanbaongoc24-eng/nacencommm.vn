import assert from 'node:assert/strict';
import test from 'node:test';
import { isDemoSeedEnabled } from './guard.mjs';
import { runDemoSeed } from './run-demo.mjs';

test('demo seed is disabled unless explicitly enabled outside production', () => {
  assert.equal(isDemoSeedEnabled({ NODE_ENV: 'development', SEED_DEMO: '1' }), true);
  assert.equal(isDemoSeedEnabled({ NODE_ENV: 'development' }), false);
  assert.equal(isDemoSeedEnabled({ NODE_ENV: 'production', SEED_DEMO: '1' }), false);
});

test('production guard prevents the seed runner from loading Strapi', async () => {
  let loadAppCalled = false;

  await assert.rejects(
    runDemoSeed({
      env: { NODE_ENV: 'production', SEED_DEMO: '1' },
      loadApp: async () => {
        loadAppCalled = true;
        throw new Error('The production guard should run first.');
      },
    }),
    /disabled when NODE_ENV=production/,
  );

  assert.equal(loadAppCalled, false);
});
