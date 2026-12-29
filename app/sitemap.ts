import { MetadataRoute } from "next";
import { brand, categories } from "../data/brand";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!brand.websiteUrl) return [];
  const paths = ["/", ...Object.keys(categories).map((slug) => `/${slug}`)];
  return paths.map((url, index) => ({
    url: new URL(url, brand.websiteUrl).toString(),
    lastModified: new Date(),
    changeFrequency: index === 0 ? "weekly" : "monthly",
    priority: index === 0 ? 1 : 0.8,
  }));
}
