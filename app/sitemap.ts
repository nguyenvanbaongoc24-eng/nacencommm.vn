import type { MetadataRoute } from "next";
import { ALL_PRODUCTS } from "@/data/products";
import solutionsData from "@/data/mock/solutions.json";
import postsData from "@/data/mock/posts.json";
import { UTILITIES } from "@/data/utilities";
import { SHOW_TOOLS } from "@/lib/company";
import { SITE_URL } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const now = new Date();

  // Static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/introduce`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/news-list`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/support`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/partner`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/policy`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/quote`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/bang-gia`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
  ];

  // Dynamic Product routes (all 12 core + auxiliary products)
  const productRoutes: MetadataRoute.Sitemap = ALL_PRODUCTS.map((prod) => ({
    url: `${baseUrl}/product/${prod.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  // Dynamic Solution routes
  const solutionRoutes: MetadataRoute.Sitemap = solutionsData.map((sol) => ({
    url: `${baseUrl}/solution/${sol.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  // Dynamic Post/News routes
  const postRoutes: MetadataRoute.Sitemap = postsData.map((post) => ({
    url: `${baseUrl}/news/${post.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  // Optional Utility routes (only when NEXT_PUBLIC_SHOW_TOOLS === "true")
  const utilityRoutes: MetadataRoute.Sitemap = SHOW_TOOLS
    ? [
        {
          url: `${baseUrl}/tien-ich`,
          lastModified: now,
          changeFrequency: "weekly",
          priority: 0.85,
        },
        ...UTILITIES.map((tool) => ({
          url: `${baseUrl}/tien-ich/${tool.slug}`,
          lastModified: now,
          changeFrequency: "weekly" as const,
          priority: 0.8,
        })),
      ]
    : [];

  return [
    ...staticRoutes,
    ...productRoutes,
    ...solutionRoutes,
    ...postRoutes,
    ...utilityRoutes,
  ];
}
