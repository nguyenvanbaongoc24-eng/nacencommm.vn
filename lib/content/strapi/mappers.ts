import type { Certificate, Post, Product } from "@/types/content";
import { isUnconfirmedValue, phoneToTelHref, validateSiteSettingsLinks } from "../site-settings-validation.mjs";
import type { ContentAward, ContentCertificate, ContentPartner, ContentPost, ContentPricingPlan, ContentProduct, ContentSiteSettings } from "../types";

type StrapiRecord = Record<string, unknown> & {
  id?: number | string;
  documentId?: string;
  attributes?: Record<string, unknown>;
};

type MediaRecord = { url?: unknown } | null | undefined;

const asRecord = (value: unknown): Record<string, unknown> =>
  value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : {};

const asString = (value: unknown, fallback = ""): string =>
  typeof value === "string" ? value : fallback;

const asStringArray = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];

const asBoolean = (value: unknown, fallback = false): boolean =>
  typeof value === "boolean" ? value : fallback;

const asNumber = (value: unknown): number | null =>
  typeof value === "number" && Number.isFinite(value) ? value : null;

const asHttpsUrl = (value: unknown): string | undefined => {
  const candidate = asString(value).trim();
  if (!candidate) return undefined;
  try {
    const parsed = new URL(candidate);
    return parsed.protocol === "https:" ? parsed.toString() : undefined;
  } catch {
    return undefined;
  }
};

const unwrap = (value: unknown): StrapiRecord => {
  const record = asRecord(value) as StrapiRecord;
  if (record.attributes && typeof record.attributes === "object") {
    return { ...record.attributes, id: record.documentId ?? record.id };
  }
  return record;
};

const unwrapList = (value: unknown): StrapiRecord[] => {
  const relationship = asRecord(value);
  const source = Array.isArray(relationship.data) ? relationship.data : Array.isArray(value) ? value : [];
  return source.map(unwrap);
};

const mediaUrl = (value: unknown, strapiUrl: string): string | undefined => {
  const media = unwrap((asRecord(value).data ?? value) as MediaRecord);
  const url = asString(media.url);
  if (!url) return undefined;
  if (/^https?:\/\//i.test(url)) return url;
  return `${strapiUrl.replace(/\/$/, "")}${url}`;
};

const asFaq = (value: unknown): NonNullable<Product["faq"]> =>
  unwrapList(value)
    .map((item) => ({ question: asString(item.question), answer: asString(item.answer) }))
    .filter((item) => item.question && item.answer);

const isEffectiveOn = (plan: Pick<ContentPricingPlan, "effectiveFrom" | "effectiveTo">, now: Date): boolean => {
  if (!plan.effectiveFrom) return false;
  const from = new Date(`${plan.effectiveFrom}T00:00:00.000Z`);
  if (Number.isNaN(from.valueOf()) || from > now) return false;
  if (!plan.effectiveTo) return true;
  const until = new Date(`${plan.effectiveTo}T23:59:59.999Z`);
  return !Number.isNaN(until.valueOf()) && until >= now;
};

export function isPublicPricingPlan(
  plan: ContentPricingPlan & { publishedAt?: string | null },
  now = new Date(),
): boolean {
  return (
    plan.publishedAt !== null &&
    plan.approvalStatus === "Approved" &&
    plan.publicVisible === true &&
    isEffectiveOn(plan, now)
  );
}

export function mapPricingPlan(
  rawInput: unknown,
  productSlug: string,
  now = new Date(),
): ContentPricingPlan | null {
  const raw = unwrap(rawInput);
  const priceVnd = asNumber(raw.priceVnd);
  const sourcePriceDisplay = asString(raw.priceDisplay).trim();
  const plan: ContentPricingPlan & { publishedAt?: string | null } = {
    id: asString(raw.documentId ?? raw.id),
    name: asString(raw.name),
    durationMonths: asNumber(raw.durationMonths) ?? 0,
    priceVnd,
    // Never calculate or round a price: absent canonical price data remains a quote request.
    priceDisplay: priceVnd === null || !sourcePriceDisplay ? "Liên hệ" : sourcePriceDisplay,
    discountPercent: asNumber(raw.discountPercent) ?? undefined,
    isPopular: asBoolean(raw.isPopular),
    features: asStringArray(raw.features),
    includedTokens: asString(raw.includedTokens) || undefined,
    productSlug,
    approvalStatus: raw.approvalStatus === "Approved" ? "Approved" : "Draft",
    effectiveFrom: asString(raw.effectiveFrom) || undefined,
    effectiveTo: asString(raw.effectiveTo) || null,
    publicVisible: asBoolean(raw.publicVisible),
    vatIncluded: asBoolean(raw.vatIncluded),
    publishedAt: raw.publishedAt === undefined ? undefined : asString(raw.publishedAt) || null,
  };

  return isPublicPricingPlan(plan, now) ? plan : null;
}

export function mapProduct(rawInput: unknown, strapiUrl: string, now = new Date()): ContentProduct {
  const raw = unwrap(rawInput);
  const seo = unwrap(raw.seo);
  const slug = asString(raw.slug);
  const pricingPlans = unwrapList(raw.pricingPlans)
    .map((plan) => mapPricingPlan(plan, slug, now))
    .filter((plan): plan is ContentPricingPlan => plan !== null);

  return {
    id: asString(raw.documentId ?? raw.id),
    slug,
    name: asString(raw.name),
    shortName: asString(raw.shortName),
    tagline: asString(raw.tagline),
    description: asString(raw.description),
    category: asString(raw.category) as Product["category"],
    badge: asString(raw.badge) || undefined,
    targetAudience: asStringArray(raw.targetAudience),
    highlights: asStringArray(raw.highlights),
    technicalSpecs: raw.technicalSpecs ? (unwrap(raw.technicalSpecs) as Product["technicalSpecs"]) : undefined,
    pricingPlans,
    faq: asFaq(raw.faq),
    relatedSolutionSlugs: asStringArray(raw.relatedSolutionSlugs),
    metaTitle: asString(seo.metaTitle, asString(raw.name)),
    metaDescription: asString(seo.metaDescription, asString(raw.description)),
    coverImageUrl: mediaUrl(raw.coverImage, strapiUrl),
    seoCanonicalPath: asString(seo.canonicalPath) || undefined,
    seoShareImageUrl: mediaUrl(seo.shareImage, strapiUrl),
  };
}

export function mapPost(rawInput: unknown, strapiUrl: string): ContentPost {
  const raw = unwrap(rawInput);
  const seo = unwrap(raw.seo);
  return {
    id: asString(raw.documentId ?? raw.id),
    slug: asString(raw.slug),
    title: asString(raw.title),
    category: asString(raw.category) as Post["category"],
    summary: asString(raw.summary),
    content: undefined,
    thumbnailUrl: mediaUrl(raw.thumbnail, strapiUrl),
    publishedDate: asString(raw.publishedDate),
    readTime: asString(raw.readTime),
    author: asString(raw.author),
    tags: asStringArray(raw.tags),
    relatedProductSlug: asString(unwrap(raw.relatedProduct).slug) || undefined,
    seoCanonicalPath: asString(seo.canonicalPath) || undefined,
    seoShareImageUrl: mediaUrl(seo.shareImage, strapiUrl),
  };
}

export function mapCertificate(rawInput: unknown, strapiUrl: string): ContentCertificate {
  const raw = unwrap(rawInput);
  return {
    id: asString(raw.documentId ?? raw.id),
    name: asString(raw.name),
    issuer: asString(raw.issuer),
    issueDate: asString(raw.issueDate),
    expiryDate: asString(raw.expiryDate) || undefined,
    standardCode: asString(raw.standardCode) || undefined,
    description: asString(raw.description),
    documentUrl: mediaUrl(raw.document, strapiUrl),
    badgeIcon: asString(raw.badgeIcon) || undefined,
    status: (asString(raw.verificationStatus, "pending_verification") as Certificate["status"]),
  };
}

export function mapPartner(rawInput: unknown, strapiUrl: string): ContentPartner | null {
  const raw = unwrap(rawInput);
  const publishedAt = asString(raw.publishedAt);
  if (!publishedAt || !asBoolean(raw.publicVisible) || raw.consentStatus !== "confirmed" || asBoolean(raw.needsReview, true)) {
    return null;
  }
  const name = asString(raw.name).trim();
  if (!name) return null;
  return {
    id: asString(raw.documentId ?? raw.id),
    name,
    logoUrl: mediaUrl(raw.logo, strapiUrl),
    websiteUrl: asHttpsUrl(raw.websiteUrl),
    order: asNumber(raw.order) ?? 0,
  };
}

const isCurrentAward = (validFrom: string, validUntil: string, now: Date): boolean => {
  const current = now.valueOf();
  if (validFrom) {
    const from = new Date(`${validFrom}T00:00:00.000Z`).valueOf();
    if (Number.isNaN(from) || from > current) return false;
  }
  if (validUntil) {
    const until = new Date(`${validUntil}T23:59:59.999Z`).valueOf();
    if (Number.isNaN(until) || until < current) return false;
  }
  return true;
};

export function mapAward(rawInput: unknown, strapiUrl: string, now = new Date()): ContentAward | null {
  const raw = unwrap(rawInput);
  const publishedAt = asString(raw.publishedAt);
  if (!publishedAt || raw.verifiedStatus !== "confirmed" || asBoolean(raw.needsReview, true)) return null;
  const title = asString(raw.title).trim();
  if (!title) return null;
  const validFrom = asString(raw.validFrom).trim();
  const validUntil = asString(raw.validUntil).trim();
  if (!isCurrentAward(validFrom, validUntil, now)) return null;
  return {
    id: asString(raw.documentId ?? raw.id),
    title,
    subtitle: asString(raw.subtitle).trim() || undefined,
    issuer: asString(raw.issuer).trim() || undefined,
    year: asNumber(raw.year) ?? undefined,
    validFrom: validFrom || undefined,
    validUntil: validUntil || undefined,
    certificateNumber: asString(raw.certificateNumber).trim() || undefined,
    imageUrl: mediaUrl(raw.image, strapiUrl),
    order: asNumber(raw.order) ?? 0,
  };
}

export function mapSiteSettings(rawInput: unknown): ContentSiteSettings {
  const raw = unwrap(rawInput);
  const confirmedText = (value: unknown): string | undefined => {
    const candidate = asString(value).trim();
    return candidate && !isUnconfirmedValue(candidate) ? candidate : undefined;
  };
  const socialLinks = unwrapList(raw.socialLinks)
    .map((item) => ({ label: asString(item.label), url: asString(item.url) }))
    .filter((link) => link.label && link.url && !isUnconfirmedValue(link.label) && !isUnconfirmedValue(link.url));
  const links = validateSiteSettingsLinks({
    zaloUrl: confirmedText(raw.zaloUrl),
    messengerUrl: confirmedText(raw.messengerUrl),
    socialLinks,
  });
  const phone = confirmedText(raw.phone);
  return {
    phone,
    phoneHref: phoneToTelHref(phone),
    hotlineLabel: confirmedText(raw.hotlineLabel),
    zaloUrl: links.zaloUrl,
    messengerUrl: links.messengerUrl,
    supportEmail: confirmedText(raw.supportEmail),
    address: confirmedText(raw.address),
    socialLinks: links.socialLinks,
    workingHours: confirmedText(raw.workingHours),
  };
}
