import type { Core } from '@strapi/strapi';
import { writeFile } from 'node:fs/promises';

const PRODUCT_UID = 'api::product.product';
const PLAN_UID = 'api::pricing-plan.pricing-plan';
const CERTIFICATE_UID = 'api::certificate.certificate';
const POST_UID = 'api::post.post';
const DEMO_PRODUCT_SLUG = 'demo-ky-so-noi-bo';

type DocumentEntry = { documentId: string };

type ContentApiTokenService = {
  getByName: (name: string) => Promise<unknown>;
  create: (attributes: {
    kind: 'content-api';
    name: string;
    description: string;
    type: 'custom';
    lifespan: null;
    permissions: string[];
  }) => Promise<{ accessKey: string }>;
};

async function ensureDemoReadToken(strapi: Core.Strapi) {
  const outputPath = process.env.SEED_DEMO_TOKEN_OUTPUT;
  if (!outputPath) return;

  const admin = strapi as Core.Strapi & {
    admin: { services: { 'api-token-content-api': ContentApiTokenService } };
  };
  const tokenService = admin.admin.services['api-token-content-api'];
  const name = '[MẪU] Integration read-only token';
  const existing = await tokenService.getByName(name);
  if (existing) return;

  const allowedModels = [
    'api::product.product',
    'api::pricing-plan.pricing-plan',
    'api::post.post',
    'api::certificate.certificate',
  ];
  const validActions = admin.contentAPI.permissions.providers.action.keys();
  const permissions = allowedModels.flatMap((model) => [`${model}.find`, `${model}.findOne`])
    .filter((action) => validActions.includes(action));
  const token = await tokenService.create({
    kind: 'content-api',
    name,
    description: '[MẪU] Local integration test token; read-only four content types.',
    type: 'custom',
    lifespan: null,
    permissions,
  });

  // Runtime-only ignored file for the local test process; never log or commit its value.
  await writeFile(outputPath, token.accessKey, { encoding: 'utf8', mode: 0o600 });
}

/**
 * Seeds one clearly fictional, published catalogue set for local development.
 * It is opt-in and idempotent: it never edits user-created content or production data.
 */
export async function seedDemoContent(strapi: Core.Strapi) {
  if (process.env.SEED_DEMO_CONTENT !== 'true') {
    return;
  }

  await ensureDemoReadToken(strapi);

  const existing = await strapi.db.query(PRODUCT_UID).findOne({
    where: { slug: DEMO_PRODUCT_SLUG },
    select: ['id'],
  });

  if (existing) {
    const demoCertificate = (await strapi.db.query(CERTIFICATE_UID).findOne({
      where: { standardCode: 'DEMO-ONLY-2026' },
      select: ['documentId'],
    })) as DocumentEntry | null;

    if (demoCertificate) {
      await strapi.documents(CERTIFICATE_UID).update({
        documentId: demoCertificate.documentId,
        data: { verificationStatus: 'active' },
        status: 'published',
      });
    }

    strapi.log.info(`[demo-seed] Skipped existing ${DEMO_PRODUCT_SLUG}; verified demo certificate field mapping.`);
    return;
  }

  const certificate = (await strapi.documents(CERTIFICATE_UID).create({
    data: {
      name: '[MẪU] Chứng nhận minh họa môi trường phát triển',
      issuer: '[MẪU] Phòng kiểm thử nội bộ',
      issueDate: '2026-11-12',
      standardCode: 'DEMO-ONLY-2026',
      description: '[MẪU] Nội dung hư cấu dùng để kiểm thử schema Strapi development; không phải chứng nhận thương mại.',
      badgeIcon: 'shield-check',
      verificationStatus: 'active',
      seo: {
        metaTitle: '[MẪU] Chứng nhận | Development',
        metaDescription: '[MẪU] Dữ liệu minh họa chỉ dùng trong môi trường phát triển.',
        canonicalPath: '/development/certificates/demo',
      },
    },
    status: 'published',
  })) as DocumentEntry;

  const productDraft = (await strapi.documents(PRODUCT_UID).create({
    data: {
      name: '[MẪU] Giải pháp ký số nội bộ — Bản minh họa',
      shortName: 'Ký số Demo',
      slug: DEMO_PRODUCT_SLUG,
      tagline: '[MẪU] Dữ liệu khởi tạo để kiểm thử Draft & Publish.',
      description: '[MẪU] Sản phẩm hư cấu chỉ phục vụ kiểm thử CMS development. Không dùng để chào bán hoặc cung cấp cho khách hàng.',
      category: 'digital-signature',
      badge: '[MẪU] DEVELOPMENT ONLY',
      targetAudience: ['[MẪU] Nhóm kiểm thử nội bộ'],
      highlights: ['[MẪU] Có cấu trúc Product', '[MẪU] Có pricing plan', '[MẪU] Có SEO, FAQ, media và quan hệ'],
      technicalSpecs: {
        encryption: '[MẪU] Demo only',
        supportedDevices: ['[MẪU] Development browser'],
        compliance: ['[MẪU] Internal test data'],
        hardwareSecurity: '[MẪU] Không áp dụng',
      },
      faq: [
        {
          question: '[MẪU] Đây có phải sản phẩm thương mại không?',
          answer: '[MẪU] Không. Đây là nội dung giả lập để kiểm thử môi trường Strapi development.',
        },
      ],
      certificates: { connect: [certificate.documentId] },
      seo: {
        metaTitle: '[MẪU] Sản phẩm | Development',
        metaDescription: '[MẪU] Dữ liệu minh họa chỉ dùng trong môi trường phát triển.',
        canonicalPath: '/product/demo-ky-so-noi-bo',
      },
    },
    status: 'draft',
  })) as DocumentEntry;

  const product = (await strapi.documents(PRODUCT_UID).update({
    documentId: productDraft.documentId,
    data: { tagline: '[MẪU] Đã tạo, chỉnh sửa và xuất bản trong Strapi development.' },
    status: 'published',
  })) as DocumentEntry;

  await strapi.documents(PLAN_UID).create({
    data: {
      name: '[MẪU] Gói thử nghiệm 12 tháng',
      durationMonths: 12,
      priceDisplay: 'Liên hệ',
      approvalStatus: 'Approved',
      effectiveFrom: '2026-01-01',
      publicVisible: true,
      vatIncluded: false,
      isPopular: true,
      features: ['[MẪU] Dữ liệu hoàn toàn hư cấu', '[MẪU] Kiểm thử quan hệ Product – PricingPlan'],
      includedTokens: '[MẪU] Không áp dụng',
      product: product.documentId,
    },
    status: 'published',
  });

  const postDraft = (await strapi.documents(POST_UID).create({
    data: {
      title: '[MẪU] Bài viết minh họa cho Strapi development',
      slug: 'bai-viet-minh-hoa-strapi-development',
      category: 'Hướng dẫn kỹ thuật',
      summary: '[MẪU] Bài viết hư cấu để kiểm thử Draft & Publish, Block editor, SEO và liên kết Product.',
      content: [
        {
          type: 'paragraph',
          children: [{ type: 'text', text: '[MẪU] Nội dung này chỉ dùng cho môi trường development.' }],
        },
      ],
      publishedDate: '2026-11-12',
      readTime: '1 phút đọc',
      author: '[MẪU] Nhóm kiểm thử nội bộ',
      tags: ['[MẪU] Nội dung mẫu', 'Development'],
      relatedProduct: product.documentId,
      seo: {
        metaTitle: '[MẪU] Bài viết | Development',
        metaDescription: '[MẪU] Bài viết giả lập cho Strapi development.',
        canonicalPath: '/news/bai-viet-minh-hoa-strapi-development',
      },
    },
    status: 'draft',
  })) as DocumentEntry;

  await strapi.documents(POST_UID).publish({ documentId: postDraft.documentId });
  strapi.log.info('[demo-seed] Created, edited and published fictional Product, PricingPlan, Certificate and Post.');
}
