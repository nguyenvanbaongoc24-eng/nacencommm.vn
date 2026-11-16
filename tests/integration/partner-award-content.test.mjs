import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

const { mapAward, mapPartner } = await import('../../lib/content/strapi/mappers.ts');
const { createPartnerAwardDryRunPlan } = await import('../../cms/scripts/migrate/import-partners-awards.mjs');

const strapiUrl = 'http://127.0.0.1:1337';

test('only confirmed, published and reviewed Partners are exposed', () => {
  const publicPartner = mapPartner({
    documentId: 'partner-public', name: '[MẪU] Partner', order: 1, publicVisible: true,
    consentStatus: 'confirmed', needsReview: false, publishedAt: '2026-01-01T00:00:00.000Z',
    websiteUrl: 'https://example.test', logo: { url: '/uploads/partner.png' },
  }, strapiUrl);
  assert.equal(publicPartner?.logoUrl, 'http://127.0.0.1:1337/uploads/partner.png');
  assert.equal(publicPartner?.websiteUrl, 'https://example.test/');
  assert.equal(mapPartner({ ...publicPartner, publicVisible: false, publishedAt: '2026-01-01T00:00:00.000Z', consentStatus: 'confirmed', needsReview: false }, strapiUrl), null);
  assert.equal(mapPartner({ ...publicPartner, publicVisible: true, publishedAt: null, consentStatus: 'confirmed', needsReview: false }, strapiUrl), null);
  assert.equal(mapPartner({ ...publicPartner, publicVisible: true, publishedAt: '2026-01-01T00:00:00.000Z', consentStatus: 'pending', needsReview: false }, strapiUrl), null);
});

test('only confirmed, published and reviewed Awards are exposed', () => {
  const publicAward = mapAward({
    documentId: 'award-public', title: '[MẪU] Award', order: 1, verifiedStatus: 'confirmed', needsReview: false,
    publishedAt: '2026-01-01T00:00:00.000Z', image: { url: '/uploads/award.png' },
  }, strapiUrl);
  assert.equal(publicAward?.imageUrl, 'http://127.0.0.1:1337/uploads/award.png');
  assert.equal(mapAward({ ...publicAward, verifiedStatus: 'pending', needsReview: false, publishedAt: '2026-01-01T00:00:00.000Z' }, strapiUrl), null);
  assert.equal(mapAward({ ...publicAward, verifiedStatus: 'confirmed', needsReview: true, publishedAt: '2026-01-01T00:00:00.000Z' }, strapiUrl), null);
  assert.equal(mapAward({ ...publicAward, verifiedStatus: 'confirmed', needsReview: false, validUntil: '2025-12-31' }, strapiUrl, new Date('2026-01-01T00:00:00.000Z')), null);
  assert.equal(mapAward({ ...publicAward, verifiedStatus: 'confirmed', needsReview: false, validFrom: '2027-01-01' }, strapiUrl, new Date('2026-01-01T00:00:00.000Z')), null);
});

test('dry-run creates only draft plans and withholds shared Award media', () => {
  const root = mkdtempSync(join(tmpdir(), 'partner-award-dry-run-'));
  mkdirSync(join(root, 'partners'));
  mkdirSync(join(root, 'awards'));
  writeFileSync(join(root, 'partners', 'partner.png'), '[MẪU]');
  writeFileSync(join(root, 'awards', 'award.png'), '[MẪU]');
  const report = createPartnerAwardDryRunPlan([
    { name: '[MẪU] Partner', file: 'partners/partner.png', width: 100, height: 100, sourceId: 1, sourceType: 'Partner', rank: 1, needsReview: true },
    { name: '[MẪU] Award vi', file: 'awards/award.png', width: 100, height: 100, sourceId: 2, sourceType: 'Award', rank: 1, needsReview: true },
    { name: '[MẪU] Award en', file: 'awards/award.png', width: 100, height: 100, sourceId: 3, sourceType: 'Award', rank: 1, needsReview: true },
  ], root);
  assert.deepEqual(report.summary, { partners: 1, awards: 1, withheldAwardDuplicates: 1, writes: 0 });
  assert.equal(report.partners[0].data.publicVisible, false);
  assert.equal(report.partners[0].data.consentStatus, 'pending');
  assert.equal(report.awards[0].data.verifiedStatus, 'pending');
  assert.equal(report.awards[0].data.needsReview, true);
});
