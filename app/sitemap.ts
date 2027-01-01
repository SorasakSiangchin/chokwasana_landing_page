import type { MetadataRoute } from "next";
import { sitemapEntries, siteUrl } from "@/app/lib/seo";
import { categoryPages, stones } from "@/src/data/stones";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries(siteUrl, stones, categoryPages);
}
