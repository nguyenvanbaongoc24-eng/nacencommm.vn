import type { Core } from '@strapi/strapi';

const PRODUCT_UID = 'api::product.product';
const PLAN_UID = 'api::pricing-plan.pricing-plan';
const CERTIFICATE_UID = 'api::certificate.certificate';
const POST_UID = 'api::post.post';
const DEMO_PRODUCT_SLUG = 'demo-ky-so-noi-bo';

type DocumentEntry = { documentId: string };

/**
 * Seeds one clearly fictional, published catalogue set for local development.
 * It is opt-in and idempotent: it never edits user-created content or production data.
 */
export async function seedDemoContent(strapi: Core.Strapi) {
  if (process.env.SEED_DEMO_CONTENT !== 'true') {
    return;
  }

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
      name: 'Chứng nhận minh họa môi trường phát triển',
      issuer: 'Phòng kiểm thử nội bộ (dữ liệu mẫu)',
      issueDate: '2026-11-12',
      standardCode: 'DEMO-ONLY-2026',
      description: 'Nội dung hư cấu dùng để kiểm thử schema Strapi development; không phải chứng nhận thương mại.',
      badgeIcon: 'shield-check',
      verificationStatus: 'active',
      seo: {
        metaTitle: 'Chứng nhận mẫu | Development',
        metaDescription: 'Dữ liệu minh họa chỉ dùng trong môi trường phát triển.',
        canonicalPath: '/development/certificates/demo',
      },
    },
    status: 'published',
  })) as DocumentEntry;

  const productDraft = (await strapi.documents(PRODUCT_UID).create({
    data: {
      name: 'Giải pháp ký số nội bộ — Bản minh họa',
      shortName: 'Ký số Demo',
      slug: DEMO_PRODUCT_SLUG,
      tagline: 'Dữ liệu khởi tạo để kiểm thử Draft & Publish.',
      description: 'Sản phẩm hư cấu chỉ phục vụ kiểm thử CMS development. Không dùng để chào bán hoặc cung cấp cho khách hàng.',
      category: 'digital-signature',
      badge: 'DEVELOPMENT ONLY',
      targetAudience: ['Nhóm kiểm thử nội bộ'],
      highlights: ['Có cấu trúc Product', 'Có pricing plan', 'Có SEO, FAQ, media và quan hệ'],
      technicalSpecs: {
        encryption: 'Demo only',
        supportedDevices: ['Development browser'],
        compliance: ['Internal test data'],
        hardwareSecurity: 'Không áp dụng',
      },
      faq: [
        {
          question: 'Đây có phải sản phẩm thương mại không?',
          answer: 'Không. Đây là nội dung giả lập để kiểm thử môi trường Strapi development.',
        },
      ],
      certificates: { connect: [certificate.documentId] },
      seo: {
        metaTitle: 'Sản phẩm minh họa | Development',
        metaDescription: 'Dữ liệu minh họa chỉ dùng trong môi trường phát triển.',
        canonicalPath: '/product/demo-ky-so-noi-bo',
      },
    },
    status: 'draft',
  })) as DocumentEntry;

  const product = (await strapi.documents(PRODUCT_UID).update({
    documentId: productDraft.documentId,
    data: { tagline: 'Đã tạo, chỉnh sửa và xuất bản trong Strapi development.' },
    status: 'published',
  })) as DocumentEntry;

  await strapi.documents(PLAN_UID).create({
    data: {
      name: 'Gói thử nghiệm 12 tháng',
      durationMonths: 12,
      priceDisplay: 'Liên hệ nhóm development',
      isPopular: true,
      features: ['Dữ liệu hoàn toàn hư cấu', 'Kiểm thử quan hệ Product – PricingPlan'],
      includedTokens: 'Không áp dụng',
      product: product.documentId,
    },
    status: 'published',
  });

  const postDraft = (await strapi.documents(POST_UID).create({
    data: {
      title: 'Bài viết minh họa cho Strapi development',
      slug: 'bai-viet-minh-hoa-strapi-development',
      category: 'Hướng dẫn kỹ thuật',
      summary: 'Bài viết hư cấu để kiểm thử Draft & Publish, Block editor, SEO và liên kết Product.',
      content: [
        {
          type: 'paragraph',
          children: [{ type: 'text', text: 'Nội dung này chỉ dùng cho môi trường development.' }],
        },
      ],
      publishedDate: '2026-11-12',
      readTime: '1 phút đọc',
      author: 'Nhóm kiểm thử nội bộ',
      tags: ['Nội dung mẫu', 'Development'],
      relatedProduct: product.documentId,
      seo: {
        metaTitle: 'Bài viết minh họa | Development',
        metaDescription: 'Bài viết giả lập cho Strapi development.',
        canonicalPath: '/news/bai-viet-minh-hoa-strapi-development',
      },
    },
    status: 'draft',
  })) as DocumentEntry;

  await strapi.documents(POST_UID).publish({ documentId: postDraft.documentId });
  strapi.log.info('[demo-seed] Created, edited and published fictional Product, PricingPlan, Certificate and Post.');
}
