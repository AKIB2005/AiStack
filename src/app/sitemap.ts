import type { MetadataRoute } from "next";
import { ALL } from "@/content";
import { SITE } from "@/lib/utils";

/** The landing page and every item's public teaser URL. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-20");
  return [
    { url: SITE.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...ALL.map((r) => ({
      url: `${SITE.url}/${r.kind}/${r.slug}`,
      lastModified: new Date(`${r.added}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: r.featured ? 0.8 : 0.5,
    })),
  ];
}
