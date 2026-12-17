import type { MetadataRoute } from "next";
import { poems } from "./poems/poems-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://harshdobariya.com";

  return [
    {
      url: baseUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...["experience", "work", "education", "about", "contact"].map((room) => ({
      url: `${baseUrl}/${room}`,
      changeFrequency: "monthly" as const,
      priority: room === "work" ? 0.9 : 0.7,
    })),
    {
      url: `${baseUrl}/poems`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/work/concurrent-cpp-key-value-store`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/work/real-time-collaborative-workspace`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...poems.map((poem) => ({
      url: `${baseUrl}/poems/${poem.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.4,
    })),
  ];
}
