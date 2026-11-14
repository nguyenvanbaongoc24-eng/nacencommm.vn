export function isDemoSeedEnabled(env = process.env) {
  return env.SEED_DEMO === '1' && env.NODE_ENV !== 'production';
}

export function assertDemoSeedAllowed(env = process.env) {
  if (env.NODE_ENV === 'production') {
    throw new Error('Demo seed is disabled when NODE_ENV=production.');
  }

  if (env.SEED_DEMO !== '1') {
    throw new Error('Set SEED_DEMO=1 to run fictional demo seed data.');
  }
}
