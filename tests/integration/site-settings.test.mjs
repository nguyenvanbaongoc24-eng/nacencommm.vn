import assert from 'node:assert/strict';
import test from 'node:test';

import {
  phoneToTelHref,
  validateSiteSettingsLinks,
} from '../../lib/content/site-settings-validation.mjs';
const { mapSiteSettings } = await import('../../lib/content/strapi/mappers.ts');

test('accepts only the intended HTTPS domains and valid tel links', () => {
  const links = validateSiteSettingsLinks({
    zaloUrl: 'https://zalo.me/nacencomm-demo',
    messengerUrl: 'https://m.me/nacencomm-demo',
    socialLinks: [
      { label: 'Facebook', url: 'https://www.facebook.com/nacencomm-demo' },
      { label: 'Hotline', url: 'tel:+8419000000' },
    ],
  });

  assert.equal(links.zaloUrl, 'https://zalo.me/nacencomm-demo');
  assert.equal(links.messengerUrl, 'https://m.me/nacencomm-demo');
  assert.equal(links.socialLinks[1].url, 'tel:+8419000000');
});

test('rejects unapproved protocols, domains, placeholder links and malformed tel links', () => {
  assert.throws(() => validateSiteSettingsLinks({ zaloUrl: 'http://zalo.me/example' }), /HTTPS/);
  assert.throws(() => validateSiteSettingsLinks({ zaloUrl: 'https://example.test/zalo' }), /approved domain/);
  assert.throws(() => validateSiteSettingsLinks({ messengerUrl: 'https://zalo.me/example' }), /approved domain/);
  assert.throws(() => validateSiteSettingsLinks({ socialLinks: [{ label: 'X', url: 'tel:123' }] }), /tel:/);
  assert.throws(() => validateSiteSettingsLinks({ socialLinks: [{ label: '[TODO xác nhận]', url: 'https://example.com' }] }), /confirmed/);
});

test('creates a telephone link only from a confirmed, valid phone number', () => {
  assert.equal(phoneToTelHref('+84 1900 0000'), 'tel:+8419000000');
  assert.equal(phoneToTelHref('[TODO xác nhận]'), undefined);
  assert.equal(phoneToTelHref('not-a-phone'), undefined);
});

test('never exposes unconfirmed placeholders through the public adapter', () => {
  const settings = mapSiteSettings({
    phone: '[TODO xác nhận]',
    hotlineLabel: '[TODO xác nhận]',
    zaloUrl: '[TODO xác nhận]',
    messengerUrl: '[TODO xác nhận]',
    supportEmail: '[TODO xác nhận]',
    address: '[TODO xác nhận]',
    workingHours: '[TODO xác nhận]',
    socialLinks: [
      { label: '[TODO xác nhận]', url: 'https://facebook.com/example' },
      { label: 'Kênh chưa xác nhận', url: '[TODO xác nhận]' },
    ],
  });

  assert.equal(settings.phone, undefined);
  assert.equal(settings.hotlineLabel, undefined);
  assert.equal(settings.supportEmail, undefined);
  assert.equal(settings.address, undefined);
  assert.equal(settings.workingHours, undefined);
  assert.deepEqual(settings.socialLinks, []);
  assert.equal(JSON.stringify(settings).includes('[TODO xác nhận]'), false);
});
