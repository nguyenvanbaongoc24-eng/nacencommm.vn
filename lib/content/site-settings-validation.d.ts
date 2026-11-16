export function isUnconfirmedValue(value: unknown): boolean;
export function validateTelHref(value: unknown): string;
export function phoneToTelHref(value: unknown): string | undefined;
export function validateSiteSettingsLinks(settings: {
  zaloUrl?: unknown;
  messengerUrl?: unknown;
  socialLinks?: Array<{ label?: unknown; url?: unknown }>;
}): {
  zaloUrl?: string;
  messengerUrl?: string;
  socialLinks: Array<{ label: string; url: string }>;
};
