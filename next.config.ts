import type { NextConfig } from "next";

const strapiUrl = new URL(process.env.STRAPI_URL || "http://127.0.0.1:1337");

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
        statusCode: 301,
      },
      {
        source: "/product",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: 301,
      },
      // 2. Legacy Vietnamese Aliases (SEO preservation from old backlinks / campaigns)
      {
        source: "/tin-tuc",
        destination: "/news-list",
        statusCode: 301,
      },
      // Resolve known legacy product URLs directly so they do not form a chain
      // through the generic /san-pham/:slug* alias.
      {
        source: "/san-pham/chu-ky-so-hsm-1",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: 301,
      },
      {
        source: "/san-pham/ca2-co-van",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: 301,
      },
      {
        source: "/san-pham/phan-mem-ke-toan",
        destination: "/product/hoa-don-dien-tu",
        statusCode: 301,
      },
      {
        source: "/san-pham/dich-vu-dau-thoi-gian",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: 301,
      },
      {
        source: "/san-pham/chu-ky-so-cho-website",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: 301,
      },
      {
        source: "/san-pham/:slug*",
        destination: "/product/:slug*",
        statusCode: 301,
      },
      {
        source: "/giai-phap/:slug*",
        destination: "/solution/:slug*",
        statusCode: 301,
      },
      {
        source: "/gioi-thieu",
        destination: "/introduce",
        statusCode: 301,
      },
      {
        source: "/ho-tro",
        destination: "/support",
        statusCode: 301,
      },
      {
        source: "/bao-gia",
        destination: "/quote",
        statusCode: 301,
      },
      {
        source: "/lien-he",
        destination: "/quote",
        statusCode: 301,
      },
      {
        source: "/dai-ly",
        destination: "/partner",
        statusCode: 301,
      },
      {
        source: "/chinh-sach",
        destination: "/policy",
        statusCode: 301,
      },
      // 3. Specific Legacy Nacencomm URLs from Audit
      {
        source: "/product/chu-ky-so-hsm-1",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: 301,
      },
      {
        source: "/risk-of-information",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/product/ca2-co-van",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: 301,
      },
      {
        source: "/product/phan-mem-ke-toan",
        destination: "/product/hoa-don-dien-tu",
        statusCode: 301,
      },
      {
        source: "/product/dich-vu-dau-thoi-gian",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: 301,
      },
      {
        source: "/product/chu-ky-so-cho-website",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: 301,
      },
      {
        source: "/product/chu-ky-so-ca2",
        destination: "/product/chu-ky-so-tu-xa",
        statusCode: 301,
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
