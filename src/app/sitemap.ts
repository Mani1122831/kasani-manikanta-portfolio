import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://kasani-manikanta.vercel.app/",
      lastModified: new Date("2026-12-05"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://kasani-manikanta.vercel.app/resume",
      lastModified: new Date("2026-12-05"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
