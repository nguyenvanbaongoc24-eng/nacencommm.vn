import type { NextConfig } from "next";

const strapiUrl = new URL(process.env.STRAPI_URL || "http://127.0.0.1:1337");
// UAT must set REDIRECT_STATUS=302. The reviewed/cutover default remains 301.
const legacyRedirectStatus = process.env.REDIRECT_STATUS === "302" ? 302 : 301;

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: strapiUrl.protocol.replace(":", "") as "http" | "https",
        hostname: strapiUrl.hostname,
        port: strapiUrl.port,
        pathname: "/uploads/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // 1. Navigation Aliases & Missing Index Pages
      {
        source: "/news",
        destination: "/news-list",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/product",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: legacyRedirectStatus,
      },
      // 2. Legacy Vietnamese Aliases (SEO preservation from old backlinks / campaigns)
      {
        source: "/tin-tuc",
        destination: "/news-list",
        statusCode: legacyRedirectStatus,
      },
      // Resolve known legacy product URLs directly so they do not form a chain
      // through the generic /san-pham/:slug* alias.
      {
        source: "/san-pham/chu-ky-so-hsm-1",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/san-pham/ca2-co-van",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/san-pham/phan-mem-ke-toan",
        destination: "/product/hoa-don-dien-tu",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/san-pham/dich-vu-dau-thoi-gian",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/san-pham/chu-ky-so-cho-website",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/san-pham/:slug*",
        destination: "/product/:slug*",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/giai-phap/:slug*",
        destination: "/solution/:slug*",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/gioi-thieu",
        destination: "/introduce",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/ho-tro",
        destination: "/support",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/bao-gia",
        destination: "/quote",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/lien-he",
        destination: "/quote",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/dai-ly",
        destination: "/partner",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/chinh-sach",
        destination: "/policy",
        statusCode: legacyRedirectStatus,
      },
      // 3. Specific Legacy Nacencomm URLs from Audit
      {
        source: "/product/chu-ky-so-hsm-1",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/risk-of-information",
        destination: "/",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/product/ca2-co-van",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/product/phan-mem-ke-toan",
        destination: "/product/hoa-don-dien-tu",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/product/dich-vu-dau-thoi-gian",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/product/chu-ky-so-cho-website",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: legacyRedirectStatus,
      },
      {
        source: "/product/chu-ky-so-ca2",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: legacyRedirectStatus,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
