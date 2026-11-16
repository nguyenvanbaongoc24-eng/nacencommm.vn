import assert from "node:assert/strict";
import test from "node:test";
import { EnvironmentConfigurationError, getContentSource, getPublicSiteUrl, getStrapiPublicOrigin } from "@/lib/env";

const previewEnvironment = {
  NODE_ENV: "production",
  VERCEL_ENV: "preview",
  CONTENT_SOURCE: "strapi",
};

test("Preview with incomplete Strapi configuration warns and uses the snapshot", () => {
  const warnings: string[] = [];
  const source = getContentSource(previewEnvironment, (message) => warnings.push(message));

  assert.equal(source, "mock");
  assert.match(warnings[0] ?? "", /STRAPI_URL, STRAPI_API_TOKEN/);
});

test("Production rejects incomplete Strapi configuration by variable name", () => {
  assert.throws(
    () => getContentSource({ ...previewEnvironment, VERCEL_ENV: "production" }),
    (error: unknown) => error instanceof EnvironmentConfigurationError && /STRAPI_URL, STRAPI_API_TOKEN/.test(error.message),
  );
});

test("deploy builds always use the committed snapshot", () => {
  assert.equal(
    getContentSource({ ...previewEnvironment, VERCEL_ENV: "production", NACENCOMM_BUILD: "1" }),
    "mock",
  );
});

test("an invalid Preview Strapi URL does not make image configuration throw", () => {
  const warnings: string[] = [];
  const origin = getStrapiPublicOrigin({ ...previewEnvironment, STRAPI_URL: "not a URL" }, (message) => warnings.push(message));

  assert.equal(origin.origin, "http://127.0.0.1:1337");
  assert.equal(warnings.length, 1);
});

test("an invalid Preview site URL uses the canonical fallback", () => {
  const warnings: string[] = [];
  assert.equal(getPublicSiteUrl({ ...previewEnvironment, NEXT_PUBLIC_SITE_URL: "not a URL" }, (message) => warnings.push(message)), "https://nacencomm.vn");
  assert.equal(warnings.length, 1);
});
