import type { Core } from '@strapi/strapi';

const entries = [
  ['api::banner.banner', 'title', '[MẪU] Banner Content Studio', { title: '[MẪU] Banner Content Studio', content: '[MẪU] Nội dung banner development.', linkLabel: '[MẪU] Xem thêm', linkUrl: '/product/demo-ky-so-noi-bo', publicVisible: false }],
  ['api::promo-banner.promo-banner', 'title', '[MẪU] Promo Content Studio', { title: '[MẪU] Promo Content Studio', content: '[MẪU] Khuyến nghị thử nghiệm.', linkLabel: '[MẪU] Chi tiết', linkUrl: '/quote', promotionCode: '[MẪU]-ONLY', publicVisible: false }],
  ['api::solution.solution', 'slug', 'giai-phap-mau-content-studio', { name: '[MẪU] Giải pháp Content Studio', slug: 'giai-phap-mau-content-studio', summary: '[MẪU] Dữ liệu development.' }],
  ['api::audience.audience', 'slug', 'doi-tuong-mau-content-studio', { name: '[MẪU] Đối tượng Content Studio', slug: 'doi-tuong-mau-content-studio', description: '[MẪU] Taxonomy development.' }],
  ['api::quote-template.quote-template', 'name', '[MẪU] Mẫu báo giá Content Studio', { name: '[MẪU] Mẫu báo giá Content Studio', subject: '[MẪU] Subject', body: [{ type: 'paragraph', children: [{ type: 'text', text: '[MẪU] Nội dung mẫu báo giá.' }] }], owner: '[MẪU] Content Studio' }],
] as const;

export async function seedContentStudioDemo(strapi: Core.Strapi) {
  if (process.env.SEED_DEMO_CONTENT !== 'true') return;
  for (const [uid, key, value, data] of entries) {
    const exists = await strapi.db.query(uid).findOne({ where: { [key]: value }, select: ['id'] });
    if (!exists) await strapi.documents(uid as never).create({ data: data as never, status: 'draft' });
  }
  const homepage = await strapi.documents('api::homepage-section.homepage-section').findFirst({ status: 'draft' });
  if (!homepage) {
    await strapi.documents('api::homepage-section.homepage-section').create({
      data: { sections: [{ __component: 'content.hero', eyebrow: '[MẪU]', title: '[MẪU] Homepage Content Studio', description: '[MẪU] Nội dung draft.' }] },
      status: 'draft',
    });
  }
  strapi.log.info('[demo-seed] Created fictional [MẪU] Content Studio drafts.');
}
