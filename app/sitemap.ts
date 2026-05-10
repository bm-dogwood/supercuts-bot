// src/app/sitemap.ts
// Auto-generated sitemap submitted to Google Search Console

import { MetadataRoute } from "next";
import { SEO_PAGES, SITE_CONFIG } from "./lib/seo-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;
  const now = new Date();

  // Core pages
  const corePages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/locations`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  // Hidden SEO content pages (high priority, in sitemap but not nav)
  const seoContentPages: MetadataRoute.Sitemap = SEO_PAGES.map((page) => ({
    url: `${baseUrl}/${page.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Location pages (one per store — expand as locations are added)
  const locationPages: MetadataRoute.Sitemap = Array.from(
    { length: 53 },
    (_, i) => ({
      url: `${baseUrl}/locations/store-${i + 1}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })
  );

  return [...corePages, ...seoContentPages, ...locationPages];
}
