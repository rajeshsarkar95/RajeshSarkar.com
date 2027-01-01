import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogDirectory from "@/components/blog/BlogDirectory";
import { getPublishedBlogArticles } from "@/lib/blog-store";
import { createPageMetadata } from "@/lib/seo";
import { taxonomySlug } from "@/lib/blog";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

async function getTag(tagSlug: string) {
  const articles = await getPublishedBlogArticles();
  const tag = articles
    .flatMap((article) => article.tags)
    .find((item) => taxonomySlug(item) === tagSlug);
  return tag
    ? {
        tag,
        articles: articles.filter((article) =>
          article.tags.some((item) => taxonomySlug(item) === tagSlug),
        ),
        allArticles: articles,
      }
    : undefined;
}

export async function generateMetadata({
  params,
}: {
  params: { tag: string };
}): Promise<Metadata> {
  const result = await getTag(params.tag);
  if (!result) {
    return {
      title: "Tag not found | Rajesh Sarkar",
      robots: { index: false, follow: false },
    };
  }
  return createPageMetadata({
    title: `${result.tag} Articles | Rajesh Sarkar`,
    description: `Technical articles tagged ${result.tag}, with practical guides by Rajesh Sarkar.`,
    path: `/blog/tag/${params.tag}`,
  });
}

export default async function BlogTagPage({
  params,
}: {
  params: { tag: string };
}) {
  const result = await getTag(params.tag);
  if (!result) notFound();
  return (
    <BlogDirectory
      title={`#${result.tag}`}
      description={`Articles and practical engineering resources tagged ${result.tag}.`}
      path={`/blog/tag/${params.tag}`}
      articles={result.articles}
      allArticles={result.allArticles}
    />
  );
}
