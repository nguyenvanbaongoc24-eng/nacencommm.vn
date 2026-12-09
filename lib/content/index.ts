import productsData from "@/data/mock/products.json";
import postsData from "@/data/mock/posts.json";
import certificatesData from "@/data/mock/certificates.json";
import partnersData from "@/data/mock/partners.json";
import awardsData from "@/data/mock/awards.json";
import type { ContentAward, ContentCertificate, ContentPartner, ContentPost, ContentProduct, ContentSource } from "./types";
import { ContentConfigurationError, ContentUnavailableError } from "./types";
import { awardQuery, certificateQuery, fetchStrapiCollection, partnerQuery, postQuery, productQuery } from "./strapi/client";
import { mapAward, mapCertificate, mapPartner, mapPost, mapProduct } from "./strapi/mappers";

function source(): ContentSource {
  const configured = (process.env.CONTENT_SOURCE ?? "mock").trim().toLowerCase();
  if (configured === "strapi") {
    if (!process.env.STRAPI_URL || !process.env.STRAPI_API_TOKEN) {
      console.warn("[content] CONTENT_SOURCE=strapi thiếu STRAPI_URL/STRAPI_API_TOKEN — tự động dùng snapshot mock.");
      return "mock";
    }
    return "strapi";
  }
  if (configured !== "mock") {
    console.warn(`[content] CONTENT_SOURCE không hợp lệ ("${configured}") — tự động dùng snapshot mock.`);
  }
  return "mock";
}

export function isStrapiContentSource(): boolean {
  return source() === "strapi";
}

export function getProductStaticParams(): Array<{ slug: string }> {
  return (productsData as ContentProduct[]).map(({ slug }) => ({ slug }));
}

function strapiUrl(): string {
  return (process.env.STRAPI_URL ?? "").replace(/\/$/, "");
}

function mockPartners(): ContentPartner[] {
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

function mockAwards(): ContentAward[] {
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

/**
 * Gọi Strapi kèm fallback về dữ liệu snapshot cục bộ nếu CMS timeout/lỗi,
 * đảm bảo không bao giờ ném lỗi làm sập trang (chống QA-001 / React #441).
 */
async function withFallback<T>(label: string, strapiCall: () => Promise<T>, fallback: () => T): Promise<T> {
  if (source() === "mock") return fallback();
  try {
    return await strapiCall();
  } catch (err) {
    const msg = err instanceof Error ? err.message : "unknown error";
    console.warn(`[content] Strapi fallback (${label}): ${msg}`);
    return fallback();
  }
}

type ContentQueryOptions = { status?: "published" | "draft" };

export async function getProducts(options: ContentQueryOptions = {}): Promise<ContentProduct[]> {
  return withFallback(
    "products",
    async () => {
      const response = await fetchStrapiCollection<unknown>("products", productQuery(options.status), ["strapi:products"]);
      return (response.data ?? []).map((entry) => mapProduct(entry, strapiUrl()));
    },
    () => productsData as ContentProduct[],
  );
}

export async function getProductBySlug(slug: string, options: ContentQueryOptions = {}): Promise<ContentProduct | null> {
  return withFallback(
    `product:${slug}`,
    async () => {
      const query = productQuery(options.status);
      query.set("filters[slug][$eq]", slug);
      query.set("pagination[pageSize]", "1");
      const response = await fetchStrapiCollection<unknown>("products", query, [`strapi:product:${slug}`, "strapi:products"]);
      return response.data?.[0] ? mapProduct(response.data[0], strapiUrl()) : null;
    },
    () => (productsData as ContentProduct[]).find((product) => product.slug === slug) ?? null,
  );
}

export async function getPostList(options: ContentQueryOptions = {}): Promise<ContentPost[]> {
  return withFallback(
    "posts",
    async () => {
      const response = await fetchStrapiCollection<unknown>("posts", postQuery(options.status), ["strapi:posts"]);
      return (response.data ?? []).map((entry) => mapPost(entry, strapiUrl()));
    },
    () => postsData as ContentPost[],
  );
}

export async function getPostBySlug(slug: string, options: ContentQueryOptions = {}): Promise<ContentPost | null> {
  return withFallback(
    `post:${slug}`,
    async () => {
      const query = postQuery(options.status);
      query.set("filters[slug][$eq]", slug);
      query.set("pagination[pageSize]", "1");
      const response = await fetchStrapiCollection<unknown>("posts", query, [`strapi:post:${slug}`, "strapi:posts"]);
      return response.data?.[0] ? mapPost(response.data[0], strapiUrl()) : null;
    },
    () => (postsData as ContentPost[]).find((post) => post.slug === slug) ?? null,
  );
}

export async function getCertificates(): Promise<ContentCertificate[]> {
  return withFallback(
    "certificates",
    async () => {
      const response = await fetchStrapiCollection<unknown>("certificates", certificateQuery(), ["strapi:certificates"]);
      return (response.data ?? []).map((entry) => mapCertificate(entry, strapiUrl()));
    },
    () => certificatesData as ContentCertificate[],
  );
}

export async function getPartners(): Promise<ContentPartner[]> {
  return withFallback(
    "partners",
    async () => {
      const response = await fetchStrapiCollection<unknown>("partners", partnerQuery(), ["strapi:partners"]);
      const mapped = (response.data ?? [])
        .map((entry) => mapPartner(entry, strapiUrl()))
        .filter((entry): entry is ContentPartner => entry !== null);
      return mapped.length > 0 ? mapped : mockPartners();
    },
    mockPartners,
  );
}

export async function getAwards(): Promise<ContentAward[]> {
  return withFallback(
    "awards",
    async () => {
      const response = await fetchStrapiCollection<unknown>("awards", awardQuery(), ["strapi:awards"]);
      const mapped = (response.data ?? [])
        .map((entry) => mapAward(entry, strapiUrl()))
        .filter((entry): entry is ContentAward => entry !== null);
      return mapped.length > 0 ? mapped : mockAwards();
    },
    mockAwards,
  );
}

export type { ContentAward, ContentCertificate, ContentPartner, ContentPost, ContentPricingPlan, ContentProduct } from "./types";
export { ContentConfigurationError, ContentUnavailableError };
