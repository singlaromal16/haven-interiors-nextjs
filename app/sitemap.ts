import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://haveninteriors.vercel.app/",
      lastModified: new Date(),
    }
  ];
}