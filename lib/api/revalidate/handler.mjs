import { createHash, timingSafeEqual } from 'node:crypto';

export const publicContentTypes = new Set([
  'product',
  'pricing-plan',
  'solution',
  'document',
  'audience',
  'certificate',
  'banner',
  'promo-banner',
  'homepage-section',
  'post',
  'partner',
  'award',
  'site-settings',
  'media',
]);

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const targetByContentType = {
  product: { tags: ['strapi:products'], paths: ['/', '/product/[slug]', '/solution', '/solution/[slug]', '/sitemap.xml'] },
  'pricing-plan': { tags: ['strapi:products'], paths: ['/', '/product/[slug]', '/sitemap.xml'] },
  solution: { tags: ['strapi:solutions'], paths: ['/', '/solution', '/solution/[slug]', '/product/[slug]', '/sitemap.xml'] },
  document: { tags: ['strapi:documents'], paths: ['/policy', '/support', '/sitemap.xml'] },
  audience: { tags: ['strapi:audiences'], paths: ['/', '/product/[slug]', '/solution/[slug]', '/sitemap.xml'] },
  certificate: { tags: ['strapi:certificates'], paths: ['/', '/introduce', '/product/[slug]', '/sitemap.xml'] },
  banner: { tags: ['strapi:homepage'], paths: ['/', '/sitemap.xml'] },
  'promo-banner': { tags: ['strapi:homepage'], paths: ['/', '/sitemap.xml'] },
  'homepage-section': { tags: ['strapi:homepage'], paths: ['/', '/sitemap.xml'] },
  post: { tags: ['strapi:posts'], paths: ['/', '/news-list', '/news/[slug]', '/sitemap.xml'] },
  partner: { tags: ['strapi:partners'], paths: ['/', '/introduce', '/sitemap.xml'] },
  award: { tags: ['strapi:awards'], paths: ['/', '/introduce', '/sitemap.xml'] },
  'site-settings': { tags: ['strapi:site-settings'], paths: ['/', '/introduce', '/news-list', '/news/[slug]', '/partner', '/policy', '/product/[slug]', '/quote', '/solution', '/solution/[slug]', '/support', '/sitemap.xml'] },
  media: { tags: ['strapi:products', 'strapi:posts', 'strapi:certificates', 'strapi:partners', 'strapi:awards', 'strapi:homepage'], paths: ['/', '/introduce', '/news-list', '/news/[slug]', '/product/[slug]', '/policy', '/sitemap.xml'] },
};

function digest(value) {
  return createHash('sha256').update(value).digest();
}

export function hasValidSecret(provided, expected) {
  if (!provided || !expected) return false;
  return timingSafeEqual(digest(provided), digest(expected));
}

export function createFixedWindowRateLimiter({ limit = 30, windowMs = 60_000, now = Date.now } = {}) {
  let windowStartedAt = now();
  let count = 0;

  return {
    take() {
      const current = now();
      if (current - windowStartedAt >= windowMs) {
        windowStartedAt = current;
        count = 0;
      }
      if (count >= limit) return false;
      count += 1;
      return true;
    },
  };
}

export function createTarget(contentType, slug) {
  if (!publicContentTypes.has(contentType)) return null;
  if (slug !== undefined && (!slug || !slugPattern.test(slug))) return null;

  const target = targetByContentType[contentType];
  if (!target) return null;
  const paths = [...target.paths];
  if (slug && contentType === 'product') paths.push(`/product/${slug}`);
  if (slug && contentType === 'solution') paths.push(`/solution/${slug}`);
  if (slug && contentType === 'post') paths.push(`/news/${slug}`);
  return { contentType, tags: target.tags, paths };
}

export function createRevalidateHandler({ environment = process.env, rateLimiter = createFixedWindowRateLimiter(), invalidate }) {
  return async ({ authorization, body }) => {
    const expectedSecret = environment.REVALIDATE_SECRET;
    if (!expectedSecret) return { status: 503, body: { error: 'Unavailable.' } };

    const token = authorization?.match(/^Bearer\s+(.+)$/i)?.[1] ?? null;
    if (!hasValidSecret(token, expectedSecret)) return { status: 401, body: { error: 'Unauthorized.' } };
    if (!rateLimiter.take()) return { status: 429, body: { error: 'Too many requests.' } };

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return { status: 400, body: { error: 'Invalid request.' } };
    }

    const { contentType, slug } = body;
    if (typeof contentType !== 'string' || (slug !== undefined && typeof slug !== 'string')) {
      return { status: 400, body: { error: 'Invalid request.' } };
    }

    const target = createTarget(contentType, slug);
    if (!target) return { status: 400, body: { error: 'Invalid request.' } };

    try {
      await invalidate(target);
      return { status: 200, body: { revalidated: true } };
    } catch {
      return { status: 503, body: { error: 'Unavailable.' } };
    }
  };
}
