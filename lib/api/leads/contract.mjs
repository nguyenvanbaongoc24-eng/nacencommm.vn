/**
 * Public, versioned build-time constant used by every lead form and verified by
 * the server. Its value is not secret; legal approval is required before set.
 */
export function consentVersion(environment = process.env) {
  return environment.NEXT_PUBLIC_LEAD_CONSENT_VERSION?.trim() ?? "";
}

export function hasConsentConfiguration(environment = process.env) {
  return environment.NODE_ENV !== "production" || consentVersion(environment).length > 0;
}
