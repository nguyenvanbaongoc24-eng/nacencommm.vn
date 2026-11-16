import productsData from "@/data/mock/products.json";
import postsData from "@/data/mock/posts.json";
import certificatesData from "@/data/mock/certificates.json";
import partnersData from "@/data/mock/partners.json";
import awardsData from "@/data/mock/awards.json";
import siteSettingsData from "@/data/config/site-settings.json";
import { getContentSource, getStrapiServerConfig } from "@/lib/env";
import type { ContentAward, ContentCertificate, ContentPartner, ContentPost, ContentProduct, ContentSiteSettings, ContentSource } from "./types";
import { ContentConfigurationError, ContentUnavailableError } from "./types";
import { awardQuery, certificateQuery, fetchStrapiCollection, fetchStrapiSingle, partnerQuery, postQuery, productQuery, siteSettingsQuery } from "./strapi/client";
import { mapAward, mapCertificate, mapPartner, mapPost, mapProduct, mapSiteSettings } from "./strapi/mappers";

function source(): ContentSource {
  try {
    return getContentSource();
  } catch (error) {
    throw new ContentConfigurationError(error instanceof Error ? error.message : "Invalid content environment.");
  }
}

export function isStrapiContentSource(): boolean {
  return source() === "strapi";
}

/**
 * Cache Components requires at least one build-time param. These are route
 * candidates only: rendered data still follows CONTENT_SOURCE at request time.
 */
export function getProductStaticParams(): Array<{ slug: string }> {
  return (productsData as ContentProduct[]).map(({ slug }) => ({ slug }));
}

function strapiUrl(): string {
  try {
    return getStrapiServerConfig().url;
  } catch (error) {
    throw new ContentConfigurationError(error instanceof Error ? error.message : "Invalid Strapi environment.");
  }
}

type ContentQueryOptions = { status?: "published" | "draft" };

export async function getProducts(options: ContentQueryOptions = {}): Promise<ContentProduct[]> {
  if (source() === "mock") return productsData as ContentProduct[];
  const response = await fetchStrapiCollection<unknown>("products", productQuery(options.status), ["strapi:products"]);
  return response.data.map((entry) => mapProduct(entry, strapiUrl()));
}

export async function getProductBySlug(slug: string, options: ContentQueryOptions = {}): Promise<ContentProduct | null> {
  if (source() === "mock") return (productsData as ContentProduct[]).find((product) => product.slug === slug) ?? null;
  const query = productQuery(options.status);
  query.set("filters[slug][$eq]", slug);
  query.set("pagination[pageSize]", "1");
  const response = await fetchStrapiCollection<unknown>("products", query, [`strapi:product:${slug}`, "strapi:products"]);
  return response.data[0] ? mapProduct(response.data[0], strapiUrl()) : null;
}

export async function getPostList(options: ContentQueryOptions = {}): Promise<ContentPost[]> {
  if (source() === "mock") return postsData as ContentPost[];
  const response = await fetchStrapiCollection<unknown>("posts", postQuery(options.status), ["strapi:posts"]);
  return response.data.map((entry) => mapPost(entry, strapiUrl()));
}

export async function getPostBySlug(slug: string, options: ContentQueryOptions = {}): Promise<ContentPost | null> {
  if (source() === "mock") return (postsData as ContentPost[]).find((post) => post.slug === slug) ?? null;
  const query = postQuery(options.status);
  query.set("filters[slug][$eq]", slug);
  query.set("pagination[pageSize]", "1");
  const response = await fetchStrapiCollection<unknown>("posts", query, [`strapi:post:${slug}`, "strapi:posts"]);
  return response.data[0] ? mapPost(response.data[0], strapiUrl()) : null;
}

export async function getCertificates(): Promise<ContentCertificate[]> {
  if (source() === "mock") return certificatesData as ContentCertificate[];
  const response = await fetchStrapiCollection<unknown>("certificates", certificateQuery(), ["strapi:certificates"]);
  return response.data.map((entry) => mapCertificate(entry, strapiUrl()));
}

export async function getPartners(): Promise<ContentPartner[]> {
  if (source() === "mock") {
    return partnersData
      .filter((partner) => partner.publicVisible && partner.consentStatus === "confirmed" && partner.needsReview === false)
      .map((partner) => ({
        id: partner.id,
        name: partner.name,
        logoUrl: partner.logoUrl || undefined,
        websiteUrl: partner.websiteUrl || undefined,
        order: partner.order,
      }));
  }
  const response = await fetchStrapiCollection<unknown>("partners", partnerQuery(), ["strapi:partners"]);
  return response.data
    .map((entry) => mapPartner(entry, strapiUrl()))
    .filter((entry): entry is ContentPartner => entry !== null);
}

export async function getAwards(): Promise<ContentAward[]> {
  if (source() === "mock") {
    return awardsData
      .filter((award) => award.verifiedStatus === "confirmed" && award.needsReview === false)
      .map((award) => ({
        id: award.id,
        title: award.title,
        issuer: award.issuer || undefined,
        year: award.year ?? undefined,
        imageUrl: award.imageUrl || undefined,
        order: award.order,
      }));
  }
  const response = await fetchStrapiCollection<unknown>("awards", awardQuery(), ["strapi:awards"]);
  return response.data
    .map((entry) => mapAward(entry, strapiUrl()))
    .filter((entry): entry is ContentAward => entry !== null);
}

export async function getSiteSettings(): Promise<ContentSiteSettings> {
  if (source() === "mock") return mapSiteSettings(siteSettingsData);
  const response = await fetchStrapiSingle<unknown>("site-setting", siteSettingsQuery(), ["strapi:site-settings"]);
  if (!response.data) throw new ContentUnavailableError("Strapi Site Settings has not been configured.");
  return mapSiteSettings(response.data);
}

export type { ContentAward, ContentCertificate, ContentPartner, ContentPost, ContentPricingPlan, ContentProduct, ContentSiteSettings, ContentSocialLink } from "./types";
export { ContentConfigurationError, ContentUnavailableError } from "./types";
