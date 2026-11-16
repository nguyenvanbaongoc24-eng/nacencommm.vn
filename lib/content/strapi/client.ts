import { ContentConfigurationError, ContentUnavailableError } from "../types";

const REQUEST_TIMEOUT_MS = 60_000;
const MAX_ATTEMPTS = 3;
const RETRY_DELAYS_MS = [1_000, 2_000] as const;

type StrapiCollection<T> = { data: T[] };
type StrapiSingle<T> = { data: T | null };

function config() {
  const url = process.env.STRAPI_URL?.replace(/\/$/, "");
  const token = process.env.STRAPI_API_TOKEN;
  if (!url || !token) {
    throw new ContentConfigurationError(
      "CONTENT_SOURCE=strapi requires server-only STRAPI_URL and STRAPI_API_TOKEN.",
    );
  }
  return { url, token };
}

const wait = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds));

export async function fetchStrapiCollection<T>(
  path: string,
  query: URLSearchParams,
  tags: string[],
): Promise<StrapiCollection<T>> {
  const { url, token } = config();
  const requestUrl = `${url}/api/${path}?${query.toString()}`;
  let lastError: unknown;

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const response = await fetch(requestUrl, {
        headers: { Authorization: `Bearer ${token}` },
        signal: controller.signal,
        cache: "force-cache",
        next: { revalidate: 300, tags },
      });
      if (response.ok) return (await response.json()) as StrapiCollection<T>;

      const error = new ContentUnavailableError(`Strapi request failed with HTTP ${response.status}.`, response.status);
      if (response.status >= 400 && response.status < 500) throw error;
      lastError = error;
    } catch (error) {
      if (error instanceof ContentConfigurationError || (error instanceof ContentUnavailableError && error.status && error.status < 500)) {
        throw error;
      }
      lastError = error;
    } finally {
      clearTimeout(timeout);
    }

    if (attempt < MAX_ATTEMPTS - 1) await wait(RETRY_DELAYS_MS[attempt] ?? RETRY_DELAYS_MS.at(-1)!);
  }

  const detail = lastError instanceof Error ? lastError.message : "unknown error";
  throw new ContentUnavailableError(`Strapi is unavailable after ${MAX_ATTEMPTS} attempts: ${detail}`);
}

export async function fetchStrapiSingle<T>(
  path: string,
  query: URLSearchParams,
  tags: string[],
): Promise<StrapiSingle<T>> {
  const { url, token } = config();
  const requestUrl = `${url}/api/${path}?${query.toString()}`;
  let lastError: unknown;

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const response = await fetch(requestUrl, {
        headers: { Authorization: `Bearer ${token}` },
        signal: controller.signal,
        cache: "force-cache",
        next: { revalidate: 300, tags },
      });
      if (response.ok) return (await response.json()) as StrapiSingle<T>;

      const error = new ContentUnavailableError(`Strapi request failed with HTTP ${response.status}.`, response.status);
      if (response.status >= 400 && response.status < 500) throw error;
      lastError = error;
    } catch (error) {
      if (error instanceof ContentConfigurationError || (error instanceof ContentUnavailableError && error.status && error.status < 500)) {
        throw error;
      }
      lastError = error;
    } finally {
      clearTimeout(timeout);
    }

    if (attempt < MAX_ATTEMPTS - 1) await wait(RETRY_DELAYS_MS[attempt] ?? RETRY_DELAYS_MS.at(-1)!);
  }

  const detail = lastError instanceof Error ? lastError.message : "unknown error";
  throw new ContentUnavailableError(`Strapi is unavailable after ${MAX_ATTEMPTS} attempts: ${detail}`);
}

export const productQuery = (status: "published" | "draft" = "published") => {
  const query = new URLSearchParams({ status });
  ["name", "shortName", "slug", "tagline", "description", "category", "badge", "targetAudience", "highlights", "relatedSolutionSlugs", "publishedAt"].forEach((field, index) =>
    query.append(`fields[${index}]`, field),
  );
  query.append("populate[coverImage][fields][0]", "url");
  query.append("populate[technicalSpecs][fields][0]", "encryption");
  query.append("populate[technicalSpecs][fields][1]", "supportedDevices");
  query.append("populate[technicalSpecs][fields][2]", "compliance");
  query.append("populate[technicalSpecs][fields][3]", "hardwareSecurity");
  query.append("populate[seo][fields][0]", "metaTitle");
  query.append("populate[seo][fields][1]", "metaDescription");
  query.append("populate[seo][fields][2]", "canonicalPath");
  query.append("populate[seo][populate][shareImage][fields][0]", "url");
  query.append("populate[faq][fields][0]", "question");
  query.append("populate[faq][fields][1]", "answer");
  ["name", "durationMonths", "priceVnd", "priceDisplay", "discountPercent", "isPopular", "features", "includedTokens", "approvalStatus", "effectiveFrom", "effectiveTo", "publicVisible", "vatIncluded", "publishedAt"].forEach((field, index) =>
    query.append(`populate[pricingPlans][fields][${index}]`, field),
  );
  // In Strapi 5, root `status=published` also applies to populated relations.
  return query;
};

export const postQuery = (status: "published" | "draft" = "published") => {
  const query = new URLSearchParams({ status });
  ["title", "slug", "category", "summary", "publishedDate", "readTime", "author", "tags", "publishedAt"].forEach((field, index) =>
    query.append(`fields[${index}]`, field),
  );
  query.append("populate[thumbnail][fields][0]", "url");
  query.append("populate[seo][fields][0]", "metaTitle");
  query.append("populate[seo][fields][1]", "metaDescription");
  query.append("populate[seo][fields][2]", "canonicalPath");
  query.append("populate[seo][populate][shareImage][fields][0]", "url");
  query.append("populate[relatedProduct][fields][0]", "slug");
  return query;
};

export const certificateQuery = () => {
  const query = new URLSearchParams({ "status": "published" });
  ["name", "issuer", "issueDate", "expiryDate", "standardCode", "description", "badgeIcon", "verificationStatus", "publishedAt"].forEach((field, index) =>
    query.append(`fields[${index}]`, field),
  );
  query.append("populate[document][fields][0]", "url");
  return query;
};

export const partnerQuery = () => {
  const query = new URLSearchParams({ status: "published", "sort[0]": "order:asc" });
  ["name", "websiteUrl", "order", "publicVisible", "consentStatus", "needsReview", "publishedAt"].forEach((field, index) =>
    query.append(`fields[${index}]`, field),
  );
  query.append("populate[logo][fields][0]", "url");
  return query;
};

export const awardQuery = () => {
  const query = new URLSearchParams({ status: "published", "sort[0]": "order:asc" });
  ["title", "subtitle", "issuer", "year", "validFrom", "validUntil", "certificateNumber", "order", "verifiedStatus", "needsReview", "publishedAt"].forEach((field, index) =>
    query.append(`fields[${index}]`, field),
  );
  query.append("populate[image][fields][0]", "url");
  return query;
};

export const siteSettingsQuery = () => {
  const query = new URLSearchParams();
  ["phone", "hotlineLabel", "zaloUrl", "messengerUrl", "supportEmail", "address", "workingHours"].forEach((field, index) =>
    query.append(`fields[${index}]`, field),
  );
  query.append("populate[socialLinks][fields][0]", "label");
  query.append("populate[socialLinks][fields][1]", "url");
  return query;
};
