import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const readJson = (relativePath) => JSON.parse(readFileSync(resolve(relativePath), 'utf8'));
const schemas = {
  product: readJson('src/api/product/content-types/product/schema.json'),
  pricingPlan: readJson('src/api/pricing-plan/content-types/pricing-plan/schema.json'),
  certificate: readJson('src/api/certificate/content-types/certificate/schema.json'),
  post: readJson('src/api/post/content-types/post/schema.json'),
  banner: readJson('src/api/banner/content-types/banner/schema.json'),
  promoBanner: readJson('src/api/promo-banner/content-types/promo-banner/schema.json'),
  homepageSection: readJson('src/api/homepage-section/content-types/homepage-section/schema.json'),
  siteSettings: readJson('src/api/site-setting/content-types/site-setting/schema.json'),
  quoteTemplate: readJson('src/api/quote-template/content-types/quote-template/schema.json'),
  document: readJson('src/api/document/content-types/document/schema.json'),
  audience: readJson('src/api/audience/content-types/audience/schema.json'),
  solution: readJson('src/api/solution/content-types/solution/schema.json'),
  partner: readJson('src/api/partner/content-types/partner/schema.json'),
  award: readJson('src/api/award/content-types/award/schema.json'),
  lead: readJson('src/api/lead/content-types/lead/schema.json'),
};

for (const [name, schema] of Object.entries(schemas).filter(([name]) => !['homepageSection', 'siteSettings', 'lead'].includes(name))) {
  assert.equal(schema.kind, 'collectionType', `${name} must be a collection type`);
  assert.equal(schema.options.draftAndPublish, true, `${name} must use Draft & Publish`);
}

assert.equal(schemas.product.attributes.pricingPlans.relation, 'oneToMany');
assert.equal(schemas.product.attributes.pricingPlans.mappedBy, 'product');
assert.equal(schemas.pricingPlan.attributes.product.relation, 'manyToOne');
assert.equal(schemas.pricingPlan.attributes.product.inversedBy, 'pricingPlans');
assert.equal(schemas.product.attributes.certificates.relation, 'manyToMany');
assert.equal(schemas.certificate.attributes.products.mappedBy, 'certificates');
assert.equal(schemas.post.attributes.relatedProduct.relation, 'manyToOne');
assert.equal(schemas.product.attributes.faq.component, 'product.faq-item');
assert.equal(schemas.product.attributes.seo.component, 'shared.seo');
assert.equal(schemas.post.attributes.thumbnail.type, 'media');
assert.equal(schemas.certificate.attributes.document.type, 'media');
assert.equal(schemas.certificate.attributes.verificationStatus.default, 'pending_verification');
assert.deepEqual(schemas.pricingPlan.attributes.approvalStatus.enum, ['Draft', 'Approved']);
assert.equal(schemas.pricingPlan.attributes.approvalStatus.default, 'Draft');
assert.equal(schemas.pricingPlan.attributes.effectiveFrom.required, true);
assert.equal(schemas.pricingPlan.attributes.publicVisible.default, false);
assert.equal(schemas.pricingPlan.attributes.vatIncluded.default, false);
assert.equal(schemas.homepageSection.kind, 'singleType');
assert.equal(schemas.homepageSection.attributes.sections.type, 'dynamiczone');
assert.equal(schemas.siteSettings.kind, 'singleType');
assert.equal(schemas.siteSettings.options.draftAndPublish, false, 'Site Settings must be immediately effective');
assert.equal(schemas.siteSettings.info.displayName, 'Thiết lập website');
assert.equal(schemas.siteSettings.attributes.phone.required, true);
assert.equal(schemas.siteSettings.attributes.supportEmail.required, true);
assert.equal(schemas.siteSettings.attributes.socialLinks.component, 'site.social-link');
assert.deepEqual(schemas.document.attributes.checksumSha256.required, true);
assert.equal(schemas.document.attributes.file.type, 'media');
assert.equal(schemas.document.attributes.approver.required, true);
assert.equal(schemas.audience.attributes.products.relation, 'manyToMany');
assert.equal(schemas.audience.attributes.solutions.relation, 'manyToMany');
assert.equal(schemas.solution.attributes.audiences.relation, 'manyToMany');
for (const key of ['banner', 'promoBanner', 'quoteTemplate', 'document', 'audience', 'solution', 'partner', 'award']) assert.equal(schemas[key].options.draftAndPublish, true);
assert.equal(schemas.partner.attributes.publicVisible.default, false);
assert.equal(schemas.partner.attributes.consentStatus.default, 'pending');
assert.equal(schemas.partner.attributes.needsReview.default, true);
assert.equal(schemas.partner.attributes.sourceId.private, true);
assert.equal(schemas.award.attributes.verifiedStatus.default, 'pending');
assert.equal(schemas.award.attributes.subtitle.type, 'string');
assert.equal(schemas.award.attributes.validFrom.type, 'date');
assert.equal(schemas.award.attributes.validUntil.type, 'date');
assert.equal(schemas.award.attributes.certificateNumber.type, 'string');
assert.equal(schemas.award.attributes.needsReview.default, true);
assert.equal(schemas.award.attributes.sourceId.private, true);

assert.equal(schemas.lead.kind, 'collectionType');
assert.equal(schemas.lead.options.draftAndPublish, false, 'Lead must never be a public draft/published entry');
assert.deepEqual(schemas.lead.attributes.status.enum, ['new', 'contacted', 'consulting', 'won', 'not_suitable', 'spam']);
assert.equal(schemas.lead.attributes.consentVersion.required, true);
assert.equal(schemas.lead.attributes.consentAt.required, true);
assert.equal(schemas.lead.attributes.retentionUntil.required, true);
assert.equal(schemas.lead.attributes.idempotencyKey.unique, true);
assert.equal(schemas.lead.attributes.idempotencyKey.private, true);
assert.equal(schemas.lead.attributes.accessLog.private, true);

const roles = readJson('config/content-studio-roles.json');
assert.deepEqual(roles.Admin, ['create', 'read', 'update', 'publish', 'delete', 'configure']);
assert.deepEqual(roles.Editor, ['create', 'read', 'update', 'publish']);
assert.deepEqual(roles.Creator, ['create', 'read', 'update-own-draft']);

console.log('Schema contract PASS: Product, PricingPlan, Certificate, Post, Partner, Award, Site Settings and private Lead.');
