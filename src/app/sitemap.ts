import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1 },
    { url: `${siteUrl}/about`, priority: 0.7 },
    { url: `${siteUrl}/contact`, priority: 0.7 },
    { url: `${siteUrl}/privacy`, priority: 0.3 },
  ];
}
