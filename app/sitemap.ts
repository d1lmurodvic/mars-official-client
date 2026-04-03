import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: "https://marsit.uz/uz",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://marsit.uz/ru",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://marsit.uz/en",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}
