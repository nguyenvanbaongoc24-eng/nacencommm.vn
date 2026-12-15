import type { NextConfig } from "next";

if (
  process.env.VERCEL_ENV === "production" &&
  !process.env.NEXT_PUBLIC_SITE_URL?.trim()
) {
  console.warn(
    "[BUILD WARNING] Thiếu biến NEXT_PUBLIC_SITE_URL ở môi trường Production. Đang fallback về https://nacencomm.vn — hãy cấu hình NEXT_PUBLIC_SITE_URL trong Vercel Project Settings."
  );
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "strapi.nacencomm.vn",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "nacencomm.vn",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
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
        permanent: true,
      },
      {
        source: "/product",
        destination: "/product/chu-ky-so-tu-xa",
        permanent: true,
      },
      // 2. Legacy Vietnamese Aliases (SEO preservation from old backlinks / campaigns)
      {
        source: "/tin-tuc",
        destination: "/news-list",
        permanent: true,
      },
      {
        source: "/san-pham/:slug*",
        destination: "/product/:slug*",
        permanent: true,
      },
      {
        source: "/giai-phap/:slug*",
        destination: "/solution/:slug*",
        permanent: true,
      },
      {
        source: "/gioi-thieu",
        destination: "/introduce",
        permanent: true,
      },
      {
        source: "/ho-tro",
        destination: "/support",
        permanent: true,
      },
      {
        source: "/bao-gia",
        destination: "/quote",
        permanent: true,
      },
      {
        source: "/lien-he",
        destination: "/quote",
        permanent: true,
      },
      {
        source: "/dai-ly",
        destination: "/partner",
        permanent: true,
      },
      {
        source: "/chinh-sach",
        destination: "/policy",
        permanent: true,
      },
      // 3. Specific Legacy Nacencomm URLs from Audit
      {
        source: "/product/chu-ky-so-hsm-1",
        destination: "/product/chu-ky-so-tu-xa",
        permanent: true,
      },
      {
        source: "/risk-of-information",
        destination: "/",
        permanent: true,
      },
      {
        source: "/product/ca2-co-van",
        destination: "/product/chu-ky-so-tu-xa",
        permanent: true,
      },
      {
        source: "/product/phan-mem-ke-toan",
        destination: "/product/hoa-don-dien-tu",
        permanent: true,
      },
      {
        source: "/product/dich-vu-dau-thoi-gian",
        destination: "/product/chu-ky-so-tu-xa",
        permanent: true,
      },
      {
        source: "/product/chu-ky-so-cho-website",
        destination: "/product/chu-ky-so-tu-xa",
        permanent: true,
      },
      {
        source: "/product/chu-ky-so-ca2",
        destination: "/product/chu-ky-so-tu-xa",
        permanent: true,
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
