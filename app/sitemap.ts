import { MetadataRoute } from "next";
import { getPublicPages } from "./lib/pages";

// Articles made with a reel appear by themselves at their release time.
export const revalidate = 300;

// No priority or changefreq: Google ignores both.
export default function sitemap(): MetadataRoute.Sitemap {
  return getPublicPages().map(({ url, changed }) => ({ url, lastModified: changed }));
}
