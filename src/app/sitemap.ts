import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about", "/contact", "/certificate", "/music", "/gallery"].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
