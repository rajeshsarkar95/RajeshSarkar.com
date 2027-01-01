import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowLeft } from "@untitledui/icons/ArrowLeft";
import { ArrowRight } from "@untitledui/icons/ArrowRight";
import { Calendar } from "@untitledui/icons/Calendar";
import { Clock } from "@untitledui/icons/Clock";
import Footer from "@/components/layout/Footer";
import ArticleBody from "@/components/blog/ArticleBody";
import ReadingProgress from "@/components/blog/ReadingProgress";
import { BLOG_COVER_IMAGES } from "@/data/blog-covers";
import {
  articleBody,
  articleHeadings,
  blogAuthor,
  readingTime,
  taxonomySlug,
} from "@/lib/blog";
import {
  createBreadcrumbList,
  createPageMetadata,
  createWebPageSchema,
  serializeJsonLd,
  siteUrl,
} from "@/lib/seo";
import {
  getPublishedBlogArticle,
  getPublishedBlogArticles,
} from "@/lib/blog-store";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = await getPublishedBlogArticle(params.slug);
  if (!article) {
    return {
      title: "Article not found | Rajesh Sarkar",
      robots: { index: false, follow: false },
    };
  }

  const metadata = createPageMetadata({
    title: article.seoTitle ?? `${article.title} | Rajesh Sarkar`,
    description: article.description,
    path: `/blog/${article.slug}`,
  });
  const image = article.featuredImage ?? "/opengraph-image";
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: article.publishedAt,
      ...(article.updatedAt ? { modifiedTime: article.updatedAt } : {}),
      authors: [siteUrl + blogAuthor.url],
      images: [{ url: image, alt: article.title }],
    },
    twitter: {
      ...metadata.twitter,
      images: [image],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const article = await getPublishedBlogArticle(params.slug);
  if (!article) notFound();

  const content = articleBody(article);
  const headings = articleHeadings(article);
  const allArticles = await getPublishedBlogArticles();
  const currentIndex = allArticles.findIndex((item) => item.slug === article.slug);
  const previousArticle =
    currentIndex > 0 ? allArticles[currentIndex - 1] : undefined;
  const nextArticle =
    currentIndex >= 0 ? allArticles[currentIndex + 1] : undefined;
  const relatedArticles = allArticles
    .filter(
      (item) =>
        item.slug !== article.slug &&
        (item.category === article.category ||
          item.tags.some((tag) => article.tags.includes(tag))),
    )
    .slice(0, 3);
  const coverAlt =
    BLOG_COVER_IMAGES.find((cover) => cover.src === article.featuredImage)?.alt ??
    article.title;
  const imageUrl = article.featuredImage
    ? article.featuredImage.startsWith("https://")
      ? article.featuredImage
      : `${siteUrl}${article.featuredImage}`
    : undefined;
  const references = article.references ?? [];
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createWebPageSchema({
        name: article.title,
        description: article.description,
        path: `/blog/${article.slug}`,
      }),
      createBreadcrumbList(article.title, `/blog/${article.slug}`),
      {
        "@type": "BlogPosting",
        "@id": `${siteUrl}/blog/${article.slug}#article`,
        headline: article.title,
        description: article.description,
        articleBody: content,
        wordCount: content.trim().split(/\s+/).filter(Boolean).length,
        url: `${siteUrl}/blog/${article.slug}`,
        mainEntityOfPage: `${siteUrl}/blog/${article.slug}`,
        datePublished: article.publishedAt,
        ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
        ...(imageUrl ? { image: [imageUrl] } : {}),
        author: { "@id": `${siteUrl}/#person` },
        publisher: { "@id": `${siteUrl}/#person` },
        isPartOf: { "@id": `${siteUrl}/blog#blog` },
        inLanguage: "en-IN",
        ...(article.category ? { articleSection: article.category } : {}),
        ...(article.tags.length ? { keywords: article.tags.join(", ") } : {}),
        ...(references.length
          ? {
              citation: references.map((reference) => ({
                "@type": "CreativeWork",
                name: reference.label,
                url: reference.url,
              })),
            }
          : {}),
      },
    ],
  };
  const relatedServiceSlug = article.serviceSlug;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <ReadingProgress />
      <main id="main-content" className="blog-static c-container min-h-screen pb-16 pt-28 sm:pt-32">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[var(--text3)]">
          <Link href="/" className="hover:text-[var(--text)]">Home</Link>
          <span className="px-2" aria-hidden="true">/</span>
          <Link href="/blog" className="hover:text-[var(--text)]">Blog</Link>
          <span className="px-2" aria-hidden="true">/</span>
          <span aria-current="page" className="text-[var(--text2)]">{article.title}</span>
        </nav>
        <article className="mx-auto max-w-3xl">
          <header className="mb-10 border-b border-[var(--border)] pb-8">
            <Link
              href={`/blog/category/${taxonomySlug(article.category)}`}
              className="section-kicker hover:text-[var(--text)]"
            >
              {article.category}
            </Link>
            <h1 className="section-title">{article.title}</h1>
            <p className="mt-4 text-base leading-7 text-[var(--text2)]">{article.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[var(--text3)]">
              <Link
                href={blogAuthor.url}
                className="font-semibold text-[var(--text2)] hover:text-[var(--text)]"
              >
                {blogAuthor.name}
              </Link>
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} aria-hidden="true" />
                <time dateTime={article.publishedAt}>
                  {new Date(article.publishedAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                })}
                </time>
              </span>
              {article.updatedAt && article.updatedAt !== article.publishedAt && (
                <>
                  <time dateTime={article.updatedAt}>
                    Updated{" "}
                    {new Date(article.updatedAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      timeZone: "UTC",
                    })}
                  </time>
                </>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} aria-hidden="true" />
                {readingTime(article)} min read
              </span>
            </div>
            {article.featuredImage && (
              <div className="relative mt-7 aspect-[16/9] overflow-hidden rounded-xl border border-[var(--border)]">
                <Image
                  src={article.featuredImage}
                  alt={coverAlt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              </div>
            )}
          </header>
          {headings.length > 1 && (
            <nav
              aria-label="Table of contents"
              className="mb-10 rounded-2xl border border-[var(--border)] bg-[var(--bg2)] p-5 sm:p-6"
            >
              <h2 className="font-syne text-lg font-bold text-[var(--text)]">
                In this article
              </h2>
              <ol className="mt-3 space-y-2">
                {headings.map((heading) => (
                  <li
                    key={heading.id}
                    className={heading.level === 3 ? "pl-4" : ""}
                  >
                    <a
                      href={`#${heading.id}`}
                      className="text-sm text-[var(--text2)] underline decoration-[var(--border2)] underline-offset-4 hover:text-[var(--accent2)]"
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <ArticleBody markdown={content} />
          {references.length > 0 && (
            <section className="mt-10 border-t border-[var(--border)] pt-6">
              <h2 className="font-syne text-xl font-bold text-[var(--text)]">
                References and further reading
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--text2)]">
                {references.map((reference) => (
                  <li key={reference.url}>
                    <a
                      href={reference.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--accent2)] underline underline-offset-4"
                    >
                      {reference.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <div className="mt-8 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <Link
                key={tag}
                href={`/blog/tag/${taxonomySlug(tag)}`}
                className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text2)] hover:border-[var(--accent)]"
              >
                {tag}
              </Link>
            ))}
          </div>
          {relatedArticles.length > 0 && (
            <section className="mt-14 border-t border-[var(--border)] pt-8">
              <h2 className="font-syne text-2xl font-bold text-[var(--text)]">
                Related articles
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {relatedArticles.map((related) => (
                  <li key={related.slug}>
                    <Link
                      href={`/blog/${related.slug}`}
                      className="block h-full rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-4 hover:border-[var(--border2)]"
                    >
                      <span className="font-semibold text-[var(--text)]">
                        {related.title}
                      </span>
                      <span className="mt-2 block text-sm leading-6 text-[var(--text2)]">
                        {related.description}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {(previousArticle || nextArticle) && (
            <nav
              aria-label="Article navigation"
              className="mt-10 grid gap-3 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
            >
              {previousArticle ? (
                <Link
                  href={`/blog/${previousArticle.slug}`}
                  className="flex min-h-24 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-4 hover:border-[var(--border2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <ArrowLeft
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--accent2)]"
                  />
                  <span className="min-w-0">
                    <span className="block text-xs text-[var(--text3)]">
                      Previous article
                    </span>
                    <span className="mt-1 block font-semibold text-[var(--text)]">
                      {previousArticle.title}
                    </span>
                  </span>
                </Link>
              ) : (
                <span aria-hidden="true" />
              )}
              {nextArticle && (
                <Link
                  href={`/blog/${nextArticle.slug}`}
                  className="flex min-h-24 items-center justify-end gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-4 text-right hover:border-[var(--border2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span className="min-w-0">
                    <span className="block text-xs text-[var(--text3)]">
                      Next article
                    </span>
                    <span className="mt-1 block font-semibold text-[var(--text)]">
                      {nextArticle.title}
                    </span>
                  </span>
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--accent2)]"
                  />
                </Link>
              )}
            </nav>
          )}
          <section className="mt-12 flex flex-col gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-5 sm:flex-row sm:items-center sm:p-6">
            <Image
              src={blogAuthor.image}
              alt={`Portrait of ${blogAuthor.name}`}
              width={56}
              height={56}
              className="h-14 w-14 shrink-0 rounded-full border border-[var(--border)] object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text3)]">
                About the author
              </p>
              <h2 className="mt-1 font-syne text-lg font-bold text-[var(--text)]">
                {blogAuthor.name}
              </h2>
              <p className="mt-1 text-sm leading-6 text-[var(--text2)]">
                {blogAuthor.title} writing about practical software engineering
                and product development.
              </p>
            </div>
            <Link
              href={blogAuthor.url}
              className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border2)] px-4 text-sm font-semibold text-[var(--text2)] hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              View profile
            </Link>
          </section>
          <aside className="mt-12 rounded-2xl border border-[var(--border)] bg-[var(--bg2)] p-6">
            <h2 className="font-syne text-xl font-bold text-[var(--text)]">Discuss this kind of project</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--text2)]">
              Share your goals and constraints to discuss{" "}
              {article.serviceLabel ?? "a related software project"}.
            </p>
            {relatedServiceSlug && (
              <Link
                href={`/services/${relatedServiceSlug}`}
                className="mt-4 inline-flex text-sm text-[var(--accent2)] underline underline-offset-4"
              >
                Explore {article.serviceLabel ?? "related services"}
              </Link>
            )}
            {relatedServiceSlug && (
              <span className="px-2 text-[var(--text3)]" aria-hidden="true">
                ·
              </span>
            )}
            <Link href="/contact#contact" className="inline-flex text-sm text-[var(--accent2)] underline underline-offset-4">
              Contact Rajesh Sarkar
            </Link>
          </aside>
        </article>
      </main>
      <Footer />
    </>
  );
}
