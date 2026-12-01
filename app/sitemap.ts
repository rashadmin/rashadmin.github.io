import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://rashadmin.github.io/",
      lastModified: new Date("2026-12-01"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
