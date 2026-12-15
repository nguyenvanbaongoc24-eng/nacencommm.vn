/**
 * URL gốc chuẩn của website, lấy từ biến môi trường NEXT_PUBLIC_SITE_URL.
 * Dùng thống nhất cho canonical, sitemap, robots, OpenGraph và JSON-LD.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://nacencomm.vn"
).replace(/\/+$/, "");
