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

function ArticleCover({
  src,
  title,
  category,
  alt,
  sizes,
  priority = false,
}: {
  src?: string;
  title: string;
  category: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex items-center justify-center bg-[var(--bg3)] px-5 py-6 text-center sm:px-10"
      >
        <div className="max-w-2xl">
          <p className="section-kicker">{category}</p>
          <p className="break-words font-syne text-xl font-bold leading-tight text-[var(--text)] sm:text-3xl">
            {title}
          </p>
          <p className="mt-3 text-xs text-[var(--text3)]">Rajesh Sarkar · Engineering notes</p>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className="object-cover"
    />
  );
}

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
  const otherArticles = allArticles.filter((item) => item.slug !== article.slug);
  const matchingArticles = otherArticles.filter(
    (item) =>
      item.category === article.category ||
      item.tags.some((tag) => article.tags.includes(tag)),
  );
  const matchingSlugs = new Set(matchingArticles.map((item) => item.slug));
  const relatedArticles = [
    ...matchingArticles,
    ...otherArticles.filter((item) => !matchingSlugs.has(item.slug)),
  ].slice(0, 3);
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
      <main id="main-content" className="blog-static c-container min-h-screen pb-16 pt-24 sm:pt-28 lg:pt-32">
        <div className="mx-auto max-w-6xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex min-w-0 items-center gap-1.5 overflow-hidden text-xs text-[var(--text3)] sm:mb-8 sm:gap-2"
          >
            <Link href="/" className="shrink-0 hover:text-[var(--text)]">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="shrink-0 hover:text-[var(--text)]">Blog</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="min-w-0 truncate text-[var(--text2)]">
              {article.title}
            </span>
          </nav>
          <article>
            <header className="mx-auto mb-8 max-w-5xl border-b border-[var(--border)] pb-7 sm:mb-10 sm:pb-9">
              <Link
                href={`/blog/category/${taxonomySlug(article.category)}`}
                className="inline-flex max-w-full items-center rounded-full border border-[var(--border)] bg-[var(--bg2)] px-3 py-1.5 text-xs font-semibold text-[var(--accent2)]"
              >
                <span className="truncate">{article.category}</span>
              </Link>
              <h1 className="mt-5 max-w-[22ch] break-words font-syne text-[clamp(2rem,5.2vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.035em] text-[var(--text)] [overflow-wrap:anywhere]">
                {article.title}
              </h1>
              <p className="mt-4 max-w-3xl text-[15px] leading-7 text-[var(--text2)] sm:mt-5 sm:text-lg sm:leading-8">
                {article.description}
              </p>
              <div className="mt-6 flex min-w-0 flex-wrap items-center gap-x-4 gap-y-3">
                <Link
                  href={blogAuthor.url}
                  className="inline-flex min-w-0 items-center gap-2.5 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  <Image
                    src={blogAuthor.image}
                    alt=""
                    width={36}
                    height={36}
                    className="h-9 w-9 shrink-0 rounded-full border border-[var(--border)] object-cover"
                  />
                  <span className="truncate text-sm font-semibold text-[var(--text)]">
                    {blogAuthor.name}
                  </span>
                </Link>
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text3)]">
                  <Calendar size={14} aria-hidden="true" />
                  <time dateTime={article.publishedAt}>
                    {new Date(article.publishedAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      timeZone: "UTC",
                    })}
                  </time>
                </span>
                {article.updatedAt && article.updatedAt !== article.publishedAt && (
                  <time
                    dateTime={article.updatedAt}
                    className="text-xs text-[var(--text3)]"
                  >
                    Updated{" "}
                    {new Date(article.updatedAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      timeZone: "UTC",
                    })}
                  </time>
                )}
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text3)]">
                  <Clock size={14} aria-hidden="true" />
                  {readingTime(article)} min read
                </span>
              </div>
              <div className="relative mt-7 aspect-[16/10] max-h-[34rem] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg2)] sm:aspect-[16/9]">
                <ArticleCover
                  src={article.featuredImage}
                  title={article.title}
                  category={article.category}
                  alt={article.featuredImage ? coverAlt : `${article.title} article cover`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1024px"
                  priority
                />
              </div>
            </header>
            <div className="mx-auto grid min-w-0 max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_15rem] lg:items-start lg:gap-12">
              {headings.length > 1 && (
                <aside className="min-w-0 lg:col-start-2 lg:row-start-1">
                  <details className="rounded-xl border border-[var(--border)] bg-[var(--bg2)] px-4 py-3 lg:hidden">
                    <summary className="min-h-8 cursor-pointer list-none text-sm font-semibold text-[var(--text)] marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
                      In this article
                    </summary>
                    <ol className="mt-3 space-y-2 border-t border-[var(--border)] pt-3">
                      {headings.map((heading) => (
                        <li
                          key={heading.id}
                          className={heading.level === 3 ? "pl-3" : ""}
                        >
                          <a
                            href={`#${heading.id}`}
                            className="block rounded py-1 text-sm leading-5 text-[var(--text2)] underline decoration-[var(--border2)] underline-offset-4"
                          >
                            {heading.text}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </details>
                  <nav
                    aria-label="Table of contents"
                    className="hidden rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-5 lg:block"
                  >
                    <h2 className="font-syne text-base font-bold text-[var(--text)]">
                      In this article
                    </h2>
                    <ol className="mt-3 space-y-2">
                      {headings.map((heading) => (
                        <li
                          key={heading.id}
                          className={heading.level === 3 ? "pl-3" : ""}
                        >
                          <a
                            href={`#${heading.id}`}
                            className="block rounded py-0.5 text-sm leading-5 text-[var(--text2)] underline decoration-[var(--border2)] underline-offset-4 hover:text-[var(--accent2)]"
                          >
                            {heading.text}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                </aside>
              )}
              <div className="article-reading-column min-w-0 lg:col-start-1 lg:row-start-1">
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
                      className="inline-flex min-h-9 items-center rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text2)] hover:border-[var(--accent)]"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
                {(previousArticle || nextArticle) && (
                  <nav
                    aria-label="Article navigation"
                    className="mt-10 grid min-w-0 gap-3 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
                  >
                    {previousArticle ? (
                      <Link
                        href={`/blog/${previousArticle.slug}`}
                        className="flex min-h-24 min-w-0 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-4 hover:border-[var(--border2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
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
                          <span className="mt-1 block break-words font-semibold text-[var(--text)]">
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
                        className="flex min-h-24 min-w-0 items-center justify-end gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-4 text-right hover:border-[var(--border2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                      >
                        <span className="min-w-0">
                          <span className="block text-xs text-[var(--text3)]">
                            Next article
                          </span>
                          <span className="mt-1 block break-words font-semibold text-[var(--text)]">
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
                <section className="mt-10 flex min-w-0 flex-col gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-4 sm:mt-12 sm:flex-row sm:items-center sm:p-5">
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
                    className="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-lg border border-[var(--border2)] px-4 text-sm font-semibold text-[var(--text2)] hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:w-auto"
                  >
                    View profile
                  </Link>
                </section>
                <aside className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-4 sm:p-5">
                  <h2 className="font-syne text-xl font-bold text-[var(--text)]">
                    Discuss this kind of project
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-[var(--text2)]">
                    Share your goals and constraints to discuss{" "}
                    {article.serviceLabel ?? "a related software project"}.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
                    {relatedServiceSlug && (
                      <Link
                        href={`/services/${relatedServiceSlug}`}
                        className="text-sm text-[var(--accent2)] underline underline-offset-4"
                      >
                        Explore {article.serviceLabel ?? "related services"}
                      </Link>
                    )}
                    <Link
                      href="/blog"
                      className="text-sm text-[var(--accent2)] underline underline-offset-4"
                    >
                      Back to all articles
                    </Link>
                    <Link
                      href="/contact#contact"
                      className="text-sm text-[var(--accent2)] underline underline-offset-4"
                    >
                      Contact Rajesh Sarkar
                    </Link>
                  </div>
                </aside>
              </div>
            </div>
            {relatedArticles.length > 0 && (
              <section className="mx-auto mt-14 max-w-6xl border-t border-[var(--border)] pt-8 sm:mt-16">
                <h2 className="font-syne text-2xl font-bold text-[var(--text)]">
                  Related articles
                </h2>
                <ul className="mt-5 grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {relatedArticles.map((related) => {
                    const relatedCoverAlt =
                      BLOG_COVER_IMAGES.find(
                        (cover) => cover.src === related.featuredImage,
                      )?.alt ?? `${related.title} article cover`;
                    return (
                      <li key={related.slug} className="min-w-0">
                        <Link
                          href={`/blog/${related.slug}`}
                          className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                        >
                          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--bg3)]">
                            <ArticleCover
                              src={related.featuredImage}
                              title={related.title}
                              category={related.category}
                              alt={relatedCoverAlt}
                              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                            />
                          </div>
                          <div className="flex flex-1 flex-col p-4">
                            <span className="text-xs font-semibold text-[var(--accent2)]">
                              {related.category}
                            </span>
                            <h3 className="mt-2 break-words font-syne text-lg font-bold leading-snug text-[var(--text)]">
                              {related.title}
                            </h3>
                            <p className="mt-2 line-clamp-3 text-sm leading-6 text-[var(--text2)]">
                              {related.description}
                            </p>
                            <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 text-xs text-[var(--text3)]">
                              <time dateTime={related.publishedAt}>
                                {new Date(related.publishedAt).toLocaleDateString(
                                  "en-IN",
                                  {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                    timeZone: "UTC",
                                  },
                                )}
                              </time>
                              <span>{readingTime(related)} min read</span>
                            </div>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
