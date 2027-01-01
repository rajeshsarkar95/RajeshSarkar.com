import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { taxonomySlug } from "@/lib/blog";
import { getPublishedBlogArticles } from "@/lib/blog-store";
import { SERVICE_PAGES } from "@/data/services";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getPublishedBlogArticles();
  const categories = Array.from(
    new Set(articles.map((article) => article.category)),
  );
  const tags = Array.from(new Set(articles.flatMap((article) => article.tags)));
  const pages = [
    "/",
    "/about",
    "/projects",
    "/experience",
    "/skills",
    "/blog",
    "/contact",
    "/certificate",
    "/services",
    "/author/rajesh-sarkar",
    ...SERVICE_PAGES.map((service) => `/services/${service.slug}`),
    ...articles.map((article) => `/blog/${article.slug}`),
    ...categories.map((category) => `/blog/category/${taxonomySlug(category)}`),
    ...tags.map((tag) => `/blog/tag/${taxonomySlug(tag)}`),
  ];
  const uniquePages = Array.from(new Set(pages));
  return uniquePages.map((path) => ({
    url: `${siteUrl}${path}`,
    ...(path === "/"
      ? { changeFrequency: "weekly" as const, priority: 1 }
      : path.startsWith("/blog/")
        ? { changeFrequency: "monthly" as const, priority: 0.7 }
        : {}),
  }));
}
