const domainPattern = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;
const todoPrefix = '[TODO xác nhận]';

const optionalString = (value) => (typeof value === 'string' ? value.trim() : '');
export const isUnconfirmedValue = (value) => optionalString(value).startsWith(todoPrefix);

function validateHttpsUrl(value, field, allowedDomains) {
  const candidate = optionalString(value);
  if (!candidate) return undefined;
  if (isUnconfirmedValue(candidate)) throw new Error(`${field} must be empty until confirmed.`);

  let parsed;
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
  return parsed.toString();
}

export function validateTelHref(value) {
  const candidate = optionalString(value);
  if (!/^tel:\+?[0-9]{6,15}$/.test(candidate)) throw new Error('A tel: link must contain 6–15 digits.');
  return candidate;
}

export function phoneToTelHref(value) {
  const candidate = optionalString(value);
  if (!candidate || isUnconfirmedValue(candidate)) return undefined;
  const normalized = candidate.replace(/[\s().-]/g, '');
  if (!/^\+?[0-9]{6,15}$/.test(normalized)) return undefined;
  return `tel:${normalized}`;
}

export function validateSiteSettingsLinks(settings) {
  const zaloUrl = validateHttpsUrl(settings.zaloUrl, 'zaloUrl', ['zalo.me']);
  const messengerUrl = validateHttpsUrl(settings.messengerUrl, 'messengerUrl', ['m.me', 'facebook.com']);
  const socialLinks = (Array.isArray(settings.socialLinks) ? settings.socialLinks : []).map((link, index) => {
    const label = optionalString(link?.label);
    const url = optionalString(link?.url);
    if (!label || !url || isUnconfirmedValue(label) || isUnconfirmedValue(url)) {
      throw new Error(`socialLinks[${index}] requires confirmed label and URL.`);
    }
    return { label, url: url.startsWith('tel:') ? validateTelHref(url) : validateHttpsUrl(url, `socialLinks[${index}].url`) };
  });

  return { zaloUrl, messengerUrl, socialLinks };
}
