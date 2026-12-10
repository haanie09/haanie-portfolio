import type { MetadataRoute } from "next";
import { art } from "@/content/art";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const artPages = art.pages.map((p) => ({
    url: `${art.url}${p.href === "/" ? "" : p.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: p.href === "/" ? 0.6 : 0.5,
  }));
  return [{ url: site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }, ...artPages];
}
