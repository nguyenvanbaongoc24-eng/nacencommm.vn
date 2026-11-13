import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const readJson = (relativePath) => JSON.parse(readFileSync(resolve(relativePath), 'utf8'));
const schemas = {
  product: readJson('src/api/product/content-types/product/schema.json'),
  pricingPlan: readJson('src/api/pricing-plan/content-types/pricing-plan/schema.json'),
  certificate: readJson('src/api/certificate/content-types/certificate/schema.json'),
  post: readJson('src/api/post/content-types/post/schema.json'),
};

for (const [name, schema] of Object.entries(schemas)) {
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

console.log('Schema contract PASS: Product, PricingPlan, Certificate and Post.');
