export type ContentSource = "mock" | "strapi";

type Environment = Record<string, string | undefined>;
type Warning = (message: string) => void;

const DEFAULT_STRAPI_URL = "http://127.0.0.1:1337";
const DEFAULT_SITE_URL = "https://nacencomm.vn";

export class EnvironmentConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EnvironmentConfigurationError";
  }
}

function isProduction(environment: Environment): boolean {
  return environment.VERCEL_ENV === "production" || (
    environment.NODE_ENV === "production" &&
    environment.VERCEL_ENV !== "preview" &&
    environment.NACENCOMM_BUILD !== "1"
  );
}

function warn(warning: Warning, message: string): void {
  warning(`[env] ${message}`);
}

function parseHttpUrl(value: string | undefined): URL | null {
  if (!value) return null;

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}

export function getContentSource(
  environment: Environment = process.env,
  warning: Warning = console.warn,
): ContentSource {
  // The deploy build is deliberately offline. Runtime requests may still use
  // Strapi and ISR after a deployment has completed.
  if (environment.NACENCOMM_BUILD === "1") return "mock";

  const configured = environment.CONTENT_SOURCE ?? "mock";
  if (configured === "mock") return "mock";

  const missing = [
    !parseHttpUrl(environment.STRAPI_URL) ? "STRAPI_URL" : null,
    !environment.STRAPI_API_TOKEN ? "STRAPI_API_TOKEN" : null,
  ].filter((name): name is string => Boolean(name));

  if (configured === "strapi" && missing.length === 0) return "strapi";

  const message = configured === "strapi"
    ? `CONTENT_SOURCE=strapi requires ${missing.join(", ")}.`
    : `CONTENT_SOURCE must be either mock or strapi; received ${JSON.stringify(configured)}.`;

  if (isProduction(environment)) throw new EnvironmentConfigurationError(message);

  warn(warning, `${message} Using mock snapshot outside Production.`);
  return "mock";
}

export function getStrapiServerConfig(environment: Environment = process.env): { url: string; token: string } {
  const parsedUrl = parseHttpUrl(environment.STRAPI_URL);
  const token = environment.STRAPI_API_TOKEN;
  const missing = [
    !parsedUrl ? "STRAPI_URL" : null,
    !token ? "STRAPI_API_TOKEN" : null,
  ].filter((name): name is string => Boolean(name));

  if (missing.length > 0 || !parsedUrl || !token) {
    throw new EnvironmentConfigurationError(`CONTENT_SOURCE=strapi requires ${missing.join(", ")}.`);
  }

  return { url: parsedUrl.toString().replace(/\/$/, ""), token };
}

export function getStrapiPublicOrigin(
  environment: Environment = process.env,
  warning: Warning = console.warn,
): URL {
  const configured = parseHttpUrl(environment.STRAPI_URL);
  if (configured) return configured;

  if (environment.STRAPI_URL) {
    const message = "STRAPI_URL must be an absolute http(s) URL.";
    if (isProduction(environment) && environment.CONTENT_SOURCE === "strapi") {
      throw new EnvironmentConfigurationError(message);
    }
    warn(warning, `${message} Using the local image origin outside Production.`);
  }

  return new URL(DEFAULT_STRAPI_URL);
}

export function getPublicSiteUrl(
  environment: Environment = process.env,
  warning: Warning = console.warn,
): string {
  const configured = environment.NEXT_PUBLIC_SITE_URL;
  if (!configured) return DEFAULT_SITE_URL;

  const parsedUrl = parseHttpUrl(configured);
  if (parsedUrl) return parsedUrl.origin;

  const message = "NEXT_PUBLIC_SITE_URL must be an absolute http(s) URL.";
  if (isProduction(environment)) throw new EnvironmentConfigurationError(message);

  warn(warning, `${message} Using the canonical default outside Production.`);
  return DEFAULT_SITE_URL;
}
