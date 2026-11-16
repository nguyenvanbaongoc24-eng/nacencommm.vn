type SocialLink = { label?: unknown; url?: unknown };
type SiteSettingsInput = {
  zaloUrl?: unknown;
  messengerUrl?: unknown;
  supportEmail?: unknown;
  socialLinks?: unknown;
};

const domainPattern = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const todoPrefix = '[TODO xác nhận]';

const optionalString = (value: unknown) => (typeof value === 'string' ? value.trim() : '');
const isTodo = (value: string) => value.startsWith(todoPrefix);

function assertHttpsUrl(value: unknown, field: string, allowedDomains?: readonly string[]) {
  const candidate = optionalString(value);
  if (!candidate) return;
  if (isTodo(candidate)) throw new Error(`${field} must be empty until the value is confirmed.`);

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error(`${field} must be a valid HTTPS URL.`);
  }
  if (parsed.protocol !== 'https:' || parsed.username || parsed.password || !domainPattern.test(parsed.hostname)) {
    throw new Error(`${field} must be a valid HTTPS URL.`);
  }
  if (allowedDomains && !allowedDomains.some((domain) => parsed.hostname === domain || parsed.hostname.endsWith(`.${domain}`))) {
    throw new Error(`${field} must use an approved domain.`);
  }
}

function assertSocialLink(value: SocialLink, index: number) {
  const label = optionalString(value.label);
  const url = optionalString(value.url);
  if (!label || !url || isTodo(label) || isTodo(url)) throw new Error(`socialLinks[${index}] requires confirmed label and URL.`);
  if (url.startsWith('tel:')) {
    if (!/^tel:\+?[0-9]{6,15}$/.test(url)) throw new Error(`socialLinks[${index}].url must be a valid tel: link.`);
    return;
  }
  assertHttpsUrl(url, `socialLinks[${index}].url`);
}

export function validateSiteSettingsInput(data: SiteSettingsInput) {
  assertHttpsUrl(data.zaloUrl, 'zaloUrl', ['zalo.me']);
  assertHttpsUrl(data.messengerUrl, 'messengerUrl', ['m.me', 'facebook.com']);

  const email = optionalString(data.supportEmail);
  if (email && !isTodo(email) && !emailPattern.test(email)) throw new Error('supportEmail must be a valid email address.');

  if (data.socialLinks !== undefined) {
    if (!Array.isArray(data.socialLinks)) throw new Error('socialLinks must be a list.');
    data.socialLinks.forEach((link, index) => assertSocialLink((link ?? {}) as SocialLink, index));
  }
}
