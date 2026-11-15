import type { Core } from '@strapi/strapi';

const health: Core.MiddlewareFactory = (_config, { strapi }) => async (ctx, next) => {
  if (ctx.method !== 'GET' || ctx.path !== '/_health') return next();

  try {
    await strapi.db.connection.raw('SELECT 1');
    ctx.status = 200;
    ctx.body = { status: 'ok', service: 'strapi' };
  } catch {
    ctx.status = 503;
    ctx.body = { status: 'unavailable', service: 'strapi' };
  }
};

export default health;
