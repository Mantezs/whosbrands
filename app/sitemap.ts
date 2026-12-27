import { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";
import { WORKS } from "./lib/work";
import { getArticles } from "./lib/articles";

// Articles made with a reel appear by themselves at their release time.
export const revalidate = 300;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/brand-naming-bangkok`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/articles`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    ...getArticles().map((a) => ({
      url: `${SITE_URL}/articles/${a.slug}`,
      lastModified: new Date(a.updated ?? a.releaseAt ?? a.published),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...WORKS.map((w) => ({
      url: `${SITE_URL}/work/${w.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
