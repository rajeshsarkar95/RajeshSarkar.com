import Link from "next/link";
import Footer from "@/components/layout/Footer";
import type { BlogArticle } from "@/data/blog";
import { createBreadcrumbList, serializeJsonLd } from "@/lib/seo";
import { siteUrl } from "@/lib/seo";
import { taxonomySlug } from "@/lib/blog";
import BlogLibrary from "@/components/blog/BlogLibrary";

export default function BlogDirectory({
  title,
  description,
  path,
  articles,
  allArticles,
}: {
  title: string;
  description: string;
  path: string;
  articles: BlogArticle[];
  allArticles: BlogArticle[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteUrl}${path}#webpage`,
        name: title,
        description,
        url: `${siteUrl}${path}`,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#person` },
      },
      createBreadcrumbList(title, path),
      {
        "@type": "ItemList",
        itemListElement: articles.map((article, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${siteUrl}/blog/${article.slug}`,
          name: article.title,
        })),
      },
    ],
  };
  const categories = Array.from(
    new Set(allArticles.map((article) => article.category)),
  ).sort();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
      />
      <main
        id="main-content"
        className="blog-static c-container min-h-screen pb-16 pt-28 sm:pt-32"
      >
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[var(--text3)]">
          <Link href="/" className="hover:text-[var(--text)]">
            Home
          </Link>
          <span className="px-2" aria-hidden="true">
            /
          </span>
          <Link
            href="/blog"
            className="hover:text-[var(--text)]"
          >
            Blog
          </Link>
          <span className="px-2" aria-hidden="true">
            /
          </span>
          <span aria-current="page" className="text-[var(--text2)]">
            {title}
          </span>
        </nav>
        <header className="mb-10 max-w-3xl border-b border-[var(--border)] pb-8">
          <p className="section-kicker">Explore a topic</p>
          <h1 className="section-title">{title}</h1>
          <p className="mt-4 text-base leading-7 text-[var(--text2)]">
            {description}
          </p>
        </header>
        {articles.length ? (
          <BlogLibrary articles={articles} categories={categories} />
        ) : (
          <p className="rounded-xl border border-[var(--border)] p-6 text-sm text-[var(--text2)]">
            No published articles are available in this topic yet.
          </p>
        )}
        <nav aria-label="Blog topics" className="mt-12 border-t border-[var(--border)] pt-6">
          <h2 className="font-syne text-lg font-bold text-[var(--text)]">
            Browse topics
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {categories.map((category) => (
              <li key={category}>
                <Link
                  href={`/blog/category/${taxonomySlug(category)}`}
                  className="inline-flex rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text2)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <Footer />
    </>
  );
}
