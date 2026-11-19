import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://saltandlightevent.com";
  const lastModified = new Date();

  return [
    {
      url: `${baseUrl}/dekorasi`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
