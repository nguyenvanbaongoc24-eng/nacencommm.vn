import type { Core } from '@strapi/strapi';

const previewPath = (uid: string, document: { slug?: string } | null): string | null => {
  if (!document?.slug) return null;
  if (uid === 'api::product.product') return `/product/${document.slug}`;
  if (uid === 'api::post.post') return `/news/${document.slug}`;
  return null;
};

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Admin => ({
  auth: {
    secret: env('ADMIN_JWT_SECRET')!,
  },
  apiToken: {
    salt: env('API_TOKEN_SALT')!,
  },
  transfer: {
    token: {
      salt: env('TRANSFER_TOKEN_SALT')!,
    },
  },
  secrets: {
    encryptionKey: env('ENCRYPTION_KEY')!,
  },
  flags: {
    nps: env.bool('FLAG_NPS', true),
    promoteEE: env.bool('FLAG_PROMOTE_EE', true),
    docLinks: env.bool('FLAG_DOC_LINKS', true),
  },
  preview: {
    enabled: env.bool('PREVIEW_ENABLED', false),
    config: {
      allowedOrigins: [env('CLIENT_URL', 'http://localhost:3000')],
      async handler(uid, { documentId, status }) {
        const document = await strapi.documents(uid as never).findOne({ documentId }) as { slug?: string } | null;
        const path = previewPath(uid, document);
        if (!path) return null;
        const params = new URLSearchParams({
          secret: env('PREVIEW_SECRET', ''),
          url: path,
          status: status ?? 'draft',
        });
        return `${env('CLIENT_URL', 'http://localhost:3000')}/api/preview?${params.toString()}`;
      },
    },
  },
} as Core.Config.Admin);

export default config;
