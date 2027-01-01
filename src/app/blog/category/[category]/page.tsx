import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogDirectory from "@/components/blog/BlogDirectory";
import { getPublishedBlogArticles } from "@/lib/blog-store";
import { createPageMetadata } from "@/lib/seo";
import { taxonomySlug } from "@/lib/blog";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

async function getCategory(categorySlug: string) {
  const articles = await getPublishedBlogArticles();
  const category = articles.find(
    (article) => taxonomySlug(article.category) === categorySlug,
  )?.category;
  return category
    ? {
        category,
        articles: articles.filter((article) => article.category === category),
        allArticles: articles,
      }
    : undefined;
}

export async function generateMetadata({
  params,
}: {
  params: { category: string };
}): Promise<Metadata> {
  const result = await getCategory(params.category);
  if (!result) {
    return {
      title: "Topic not found | Rajesh Sarkar",
      robots: { index: false, follow: false },
    };
  }
  return createPageMetadata({
    title: `${result.category} Articles | Rajesh Sarkar`,
    description: `Practical ${result.category} articles and guides by Rajesh Sarkar. Explore ${result.articles.length} published engineering resource${result.articles.length === 1 ? "" : "s"}.`,
    path: `/blog/category/${params.category}`,
  });
}

export default async function BlogCategoryPage({
  params,
}: {
  params: { category: string };
}) {
  const result = await getCategory(params.category);
  if (!result) notFound();
  return (
    <BlogDirectory
      title={result.category}
      description={`Explore practical guides and engineering notes about ${result.category}, written by Rajesh Sarkar.`}
      path={`/blog/category/${params.category}`}
      articles={result.articles}
      allArticles={result.allArticles}
    />
  );
}
