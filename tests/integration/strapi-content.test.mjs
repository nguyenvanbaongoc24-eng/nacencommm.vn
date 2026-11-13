import assert from "node:assert/strict";
import test from "node:test";

const { mapPricingPlan, mapProduct } = await import("../../lib/content/strapi/mappers.ts");
const now = new Date("2026-11-13T12:00:00.000Z");

const publicPlan = {
  documentId: "plan-public",
  name: "[MẪU] Gói công khai",
  durationMonths: 12,
  priceVnd: 100000,
  priceDisplay: "100.000 VNĐ",
  approvalStatus: "Approved",
  effectiveFrom: "2026-01-01",
  effectiveTo: "2026-12-31",
  publicVisible: true,
  vatIncluded: true,
  publishedAt: "2026-01-01T00:00:00.000Z",
  features: [],
};

test("approved, published, public and effective plan is mapped without changing its price", () => {
  const plan = mapPricingPlan(publicPlan, "san-pham-mau", now);
  assert.equal(plan?.priceDisplay, "100.000 VNĐ");
  assert.equal(plan?.vatIncluded, true);
  assert.equal(plan?.effectiveFrom, "2026-01-01");
});

test("draft, hidden and expired plans are excluded", () => {
  assert.equal(mapPricingPlan({ ...publicPlan, publishedAt: null }, "san-pham-mau", now), null);
  assert.equal(mapPricingPlan({ ...publicPlan, publicVisible: false }, "san-pham-mau", now), null);
  assert.equal(mapPricingPlan({ ...publicPlan, effectiveTo: "2026-11-12" }, "san-pham-mau", now), null);
  assert.equal(mapPricingPlan({ ...publicPlan, approvalStatus: "Draft" }, "san-pham-mau", now), null);
});

test("a public plan missing canonical price remains a quote request", () => {
  const plan = mapPricingPlan({ ...publicPlan, priceVnd: null, priceDisplay: "" }, "san-pham-mau", now);
  assert.equal(plan?.priceDisplay, "Liên hệ");
});

test("product mapping filters nested non-public pricing plans", () => {
  const product = mapProduct(
    {
      documentId: "product-public",
      name: "[MẪU] Sản phẩm",
      shortName: "Mẫu",
      slug: "san-pham-mau",
      tagline: "[MẪU]",
      description: "[MẪU]",
      category: "digital-signature",
      targetAudience: [],
      highlights: [],
      pricingPlans: { data: [publicPlan, { ...publicPlan, documentId: "plan-expired", effectiveTo: "2026-11-12" }] },
      seo: { metaTitle: "[MẪU] SEO", metaDescription: "[MẪU] SEO" },
    },
    "http://127.0.0.1:1337",
    now,
  );
  assert.equal(product.pricingPlans.length, 1);
  assert.equal(product.pricingPlans[0]?.id, "plan-public");
});
