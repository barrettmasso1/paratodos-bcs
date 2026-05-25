import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://paratodosbcs.mx",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          es: "https://paratodosbcs.mx",
          en: "https://paratodosbcs.mx/en",
        },
      },
    },
    {
      url: "https://paratodosbcs.mx/en",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}
