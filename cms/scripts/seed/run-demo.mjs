import { pathToFileURL } from 'node:url';
import { assertDemoSeedAllowed } from './guard.mjs';
import { seedDemoContent } from './demo-content.mjs';

async function loadStrapi() {
  const { createStrapi, compileStrapi } = await import('@strapi/strapi');
  const appContext = await compileStrapi();
  return createStrapi(appContext).load();
}

export async function runDemoSeed({ env = process.env, loadApp = loadStrapi } = {}) {
  assertDemoSeedAllowed(env);
  const strapi = await loadApp();
  try {
    await seedDemoContent(strapi, env);
  } finally {
    await strapi.destroy();
  }
}

const invokedDirectly = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (invokedDirectly) {
  runDemoSeed().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
