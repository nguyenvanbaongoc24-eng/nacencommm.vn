const PHONE_PATTERN = /^(?:0(?:3|5|7|8|9)\d{8}|\+84(?:3|5|7|8|9)\d{8})$/;
const TAX_ID_PATTERN = /^\d{10}(?:-\d{3})?$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CONTACT_CHANNELS = new Set(["phone", "zalo", "email"]);
const UTM_KEYS = ["source", "medium", "campaign", "term", "content"];

function asTrimmedString(value, maximumLength) {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length <= maximumLength ? trimmed : undefined;
}

function listOfSlugs(value, maximumItems) {
  if (!Array.isArray(value) || value.length === 0 || value.length > maximumItems) return undefined;
  const slugs = value.map((item) => asTrimmedString(item, 80));
  return slugs.every((slug) => slug && SLUG_PATTERN.test(slug)) ? [...new Set(slugs)] : undefined;
}

function extractUtm(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const utm = {};
  for (const key of UTM_KEYS) {
    const item = asTrimmedString(value[key], 120);
    if (item) utm[key] = item;
  }
  return Object.keys(utm).length > 0 ? utm : undefined;
}

function normalizePhone(phone) {
  return phone.startsWith("+84") ? `0${phone.slice(3)}` : phone;
}

/**
 * Validates and normalizes untrusted browser input. The legacy field aliases
 * are deliberately limited to the existing QuoteWizard contract so its owner
 * can migrate UI independently.
 */
export function validateLeadPayload(payload, now = new Date(), expectedConsentVersion = "") {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { ok: false, fields: ["form"] };
  }

  const fields = [];
  const fullName = asTrimmedString(payload.fullName ?? payload.representativeName, 100);
  const phoneInput = asTrimmedString(payload.phone ?? payload.phoneNumber, 12);
  const email = asTrimmedString(payload.email, 254)?.toLowerCase();
  const companyName = asTrimmedString(payload.companyName, 255);
  const taxId = asTrimmedString(payload.taxId, 14);
  const primaryProduct = asTrimmedString(payload.productSlug, 80);
  const productInterests = Array.isArray(payload.productInterests)
    ? listOfSlugs(payload.productInterests, 10)
    : primaryProduct && SLUG_PATTERN.test(primaryProduct) ? [primaryProduct] : undefined;
  const solutionInterests = payload.solutionInterests === undefined ? undefined : listOfSlugs(payload.solutionInterests, 10);
  const sourcePage = asTrimmedString(payload.sourcePage, 200);
  const message = asTrimmedString(payload.message ?? payload.notes, 2000);
  const preferredContactChannel = asTrimmedString(payload.preferredContactChannel, 16);
  const consentVersion = asTrimmedString(payload.consentVersion, 64);

  if (!fullName || fullName.length < 2) fields.push("fullName");
  if (!phoneInput || !PHONE_PATTERN.test(phoneInput)) fields.push("phone");
  if (!email || !EMAIL_PATTERN.test(email)) fields.push("email");
  if (!companyName || companyName.length < 3) fields.push("companyName");
  if (!taxId || !TAX_ID_PATTERN.test(taxId)) fields.push("taxId");
  if (!productInterests) fields.push("productInterests");
  if (payload.solutionInterests !== undefined && !solutionInterests) fields.push("solutionInterests");
  if (sourcePage && !sourcePage.startsWith("/")) fields.push("sourcePage");
  if (!preferredContactChannel || !CONTACT_CHANNELS.has(preferredContactChannel)) fields.push("preferredContactChannel");
  if (payload.consent !== true || !consentVersion || (expectedConsentVersion && consentVersion !== expectedConsentVersion)) fields.push("consent");
  if (message === undefined && (payload.message !== undefined || payload.notes !== undefined)) fields.push("message");

  if (fields.length > 0) return { ok: false, fields };

  return {
    ok: true,
    value: {
      fullName,
      phone: normalizePhone(phoneInput),
      email,
      companyName,
      taxId,
      productInterests,
      solutionInterests,
      sourcePage,
      utm: extractUtm(payload.utm),
      message,
      preferredContactChannel,
      consentVersion,
      consentAt: now.toISOString(),
      city: asTrimmedString(payload.city, 100),
      pricingPlanId: asTrimmedString(payload.pricingPlanId, 100),
      subscriptionYears: Number.isInteger(payload.subscriptionYears) ? payload.subscriptionYears : undefined,
      quantity: Number.isInteger(payload.quantity) ? payload.quantity : undefined,
      jobTitle: asTrimmedString(payload.jobTitle, 100),
    },
  };
}

export function isHoneypotFilled(payload) {
  return Boolean(
    payload && typeof payload === "object" &&
    (asTrimmedString(payload.website, 200) || asTrimmedString(payload.companyWebsite, 200)),
  );
}
