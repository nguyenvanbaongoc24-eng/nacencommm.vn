import { writeFile } from 'node:fs/promises';

const PRODUCT_UID = 'api::product.product';
const PLAN_UID = 'api::pricing-plan.pricing-plan';
const CERTIFICATE_UID = 'api::certificate.certificate';
const POST_UID = 'api::post.post';
const HOMEPAGE_UID = 'api::homepage-section.homepage-section';
const SITE_SETTINGS_UID = 'api::site-setting.site-setting';
const DEMO_PRODUCT_SLUG = 'demo-ky-so-noi-bo';

async function ensureDemoReadToken(strapi, env) {
  const outputPath = env.SEED_DEMO_TOKEN_OUTPUT;
  if (!outputPath) return;

  const tokenService = strapi.admin.services['api-token-content-api'];
  const name = '[MẪU] Integration read-only token';
  const existing = await tokenService.getByName(name);
  if (existing) return;

  const allowedModels = [PRODUCT_UID, PLAN_UID, POST_UID, CERTIFICATE_UID, SITE_SETTINGS_UID];
  const validActions = strapi.contentAPI.permissions.providers.action.keys();
  const permissions = allowedModels
    .flatMap((model) => [`${model}.find`, `${model}.findOne`])
    .filter((action) => validActions.includes(action));
  const token = await tokenService.create({
    kind: 'content-api',
    name,
    description: '[MẪU] Local integration test token; read-only public content plus Site Settings.',
    type: 'custom',
    lifespan: null,
    permissions,
  });

  await writeFile(outputPath, token.accessKey, { encoding: 'utf8', mode: 0o600 });
}

async function seedProductCatalogue(strapi) {
  const existing = await strapi.db.query(PRODUCT_UID).findOne({
    where: { slug: DEMO_PRODUCT_SLUG },
    select: ['id'],
  });
  if (existing) {
    strapi.log.info(`[demo-seed] Skipped existing ${DEMO_PRODUCT_SLUG}.`);
    return;
  }

  const certificate = await strapi.documents(CERTIFICATE_UID).create({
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
  });

  const productDraft = await strapi.documents(PRODUCT_UID).create({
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
      faq: [{ question: '[MẪU] Đây có phải sản phẩm thương mại không?', answer: '[MẪU] Không. Đây là nội dung giả lập để kiểm thử môi trường Strapi development.' }],
      certificates: { connect: [certificate.documentId] },
      seo: {
        metaTitle: '[MẪU] Sản phẩm | Development',
        metaDescription: '[MẪU] Dữ liệu minh họa chỉ dùng trong môi trường phát triển.',
        canonicalPath: '/product/demo-ky-so-noi-bo',
      },
    },
    status: 'draft',
  });

  const product = await strapi.documents(PRODUCT_UID).update({
    documentId: productDraft.documentId,
    data: { tagline: '[MẪU] Đã tạo, chỉnh sửa và xuất bản trong Strapi development.' },
    status: 'published',
  });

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

  const postDraft = await strapi.documents(POST_UID).create({
    data: {
      title: '[MẪU] Bài viết minh họa cho Strapi development',
      slug: 'bai-viet-minh-hoa-strapi-development',
      category: 'Hướng dẫn kỹ thuật',
      summary: '[MẪU] Bài viết hư cấu để kiểm thử Draft & Publish, Block editor, SEO và liên kết Product.',
      content: [{ type: 'paragraph', children: [{ type: 'text', text: '[MẪU] Nội dung này chỉ dùng cho môi trường development.' }] }],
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
  });

  await strapi.documents(POST_UID).publish({ documentId: postDraft.documentId });
}

async function seedContentStudio(strapi) {
  const entries = [
    ['api::banner.banner', 'title', '[MẪU] Banner Content Studio', { title: '[MẪU] Banner Content Studio', content: '[MẪU] Nội dung banner development.', linkLabel: '[MẪU] Xem thêm', linkUrl: '/product/demo-ky-so-noi-bo', publicVisible: false }],
    ['api::promo-banner.promo-banner', 'title', '[MẪU] Promo Content Studio', { title: '[MẪU] Promo Content Studio', content: '[MẪU] Khuyến nghị thử nghiệm.', linkLabel: '[MẪU] Chi tiết', linkUrl: '/quote', promotionCode: '[MẪU]-ONLY', publicVisible: false }],
    ['api::solution.solution', 'slug', 'giai-phap-mau-content-studio', { name: '[MẪU] Giải pháp Content Studio', slug: 'giai-phap-mau-content-studio', summary: '[MẪU] Dữ liệu development.' }],
    ['api::audience.audience', 'slug', 'doi-tuong-mau-content-studio', { name: '[MẪU] Đối tượng Content Studio', slug: 'doi-tuong-mau-content-studio', description: '[MẪU] Taxonomy development.' }],
    ['api::quote-template.quote-template', 'name', '[MẪU] Mẫu báo giá Content Studio', { name: '[MẪU] Mẫu báo giá Content Studio', subject: '[MẪU] Subject', body: [{ type: 'paragraph', children: [{ type: 'text', text: '[MẪU] Nội dung mẫu báo giá.' }] }], owner: '[MẪU] Content Studio' }],
  ];

  for (const [uid, key, value, data] of entries) {
    const exists = await strapi.db.query(uid).findOne({ where: { [key]: value }, select: ['id'] });
    if (!exists) await strapi.documents(uid).create({ data, status: 'draft' });
  }

  const homepage = await strapi.documents(HOMEPAGE_UID).findFirst({ status: 'draft' });
  if (!homepage) {
    await strapi.documents(HOMEPAGE_UID).create({
      data: { sections: [{ __component: 'content.hero', eyebrow: '[MẪU]', title: '[MẪU] Homepage Content Studio', description: '[MẪU] Nội dung draft.' }] },
      status: 'draft',
    });
  }
}

async function seedSiteSettings(strapi) {
  const existing = await strapi.documents(SITE_SETTINGS_UID).findFirst();
  if (existing) {
    strapi.log.info('[demo-seed] Skipped existing Site Settings.');
    return;
  }

  await strapi.documents(SITE_SETTINGS_UID).create({
    data: {
      phone: '[TODO xác nhận]',
      hotlineLabel: '[TODO xác nhận]',
      supportEmail: '[TODO xác nhận]',
      address: '[TODO xác nhận]',
      workingHours: '[TODO xác nhận]',
      socialLinks: [],
    },
  });
}

export async function seedDemoContent(strapi, env) {
  await ensureDemoReadToken(strapi, env);
  await seedProductCatalogue(strapi);
  await seedContentStudio(strapi);
  await seedSiteSettings(strapi);
  strapi.log.info('[demo-seed] Created fictional [MẪU] development content.');
}
