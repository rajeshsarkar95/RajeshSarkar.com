"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "@untitledui/icons/ArrowRight";
import { BookOpen01 } from "@untitledui/icons/BookOpen01";
import { Calendar } from "@untitledui/icons/Calendar";
import { Clock } from "@untitledui/icons/Clock";
import { SearchLg } from "@untitledui/icons/SearchLg";
import { BLOG_COVER_IMAGES } from "@/data/blog-covers";
import type { BlogArticle } from "@/data/blog";
import { articleBody, blogAuthor, readingTime, taxonomySlug } from "@/lib/blog";

type SortOrder = "newest" | "oldest" | "title" | "reading-time";
const SORT_ORDERS: SortOrder[] = [
  "newest",
  "oldest",
  "title",
  "reading-time",
];

function isSortOrder(value: string): value is SortOrder {
  return SORT_ORDERS.some((sortOrder) => sortOrder === value);
}

function formattedDate(value: string): string {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function imageAlt(article: BlogArticle): string {
  return (
    BLOG_COVER_IMAGES.find((cover) => cover.src === article.featuredImage)?.alt ??
    article.title
  );
}

export default function BlogLibrary({
  articles,
  categories,
  featuredArticle,
}: {
  articles: BlogArticle[];
  categories: string[];
  featuredArticle?: BlogArticle;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const matches = articles.filter((article) => {
      const matchesCategory = !category || article.category === category;
      const searchableText = [
        article.title,
        article.description,
        article.category,
        ...article.tags,
        articleBody(article),
      ]
        .join(" ")
        .toLowerCase();
      return (
        matchesCategory &&
        (!normalizedQuery || searchableText.includes(normalizedQuery))
      );
    });

    return matches.sort((left, right) => {
      switch (sortOrder) {
        case "oldest":
          return Date.parse(left.publishedAt) - Date.parse(right.publishedAt);
        case "title":
          return left.title.localeCompare(right.title);
        case "reading-time":
          return readingTime(left) - readingTime(right);
        default:
          return Date.parse(right.publishedAt) - Date.parse(left.publishedAt);
      }
    });
  }, [articles, category, query, sortOrder]);

  const showFeatured = Boolean(
    featuredArticle && !query.trim() && !category,
  );
  const visibleArticles = showFeatured
    ? filteredArticles.filter(
        (article) => article.slug !== featuredArticle?.slug,
      )
    : filteredArticles;
  const visibleCount = visibleArticles.length + (showFeatured ? 1 : 0);
  const featuredCover = featuredArticle?.featuredImage
    ? BLOG_COVER_IMAGES.find(
        (cover) => cover.src === featuredArticle.featuredImage,
      )
    : undefined;

  return (
    <section
      id="latest-articles"
      aria-labelledby="latest-articles-heading"
      className="mt-14"
    >
      {showFeatured && featuredArticle && (
        <article className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg2)]">
          <div className="grid md:grid-cols-[0.92fr_1.08fr]">
            <div className="flex flex-col items-start justify-center p-6 sm:p-9 lg:p-11">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex min-h-7 items-center rounded-full border border-[var(--border2)] px-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text2)]">
                  Featured article
                </span>
                <Link
                  href={`/blog/category/${taxonomySlug(featuredArticle.category)}`}
                  className="inline-flex min-h-7 items-center rounded-full bg-[var(--bg3)] px-2.5 text-xs font-medium text-[var(--text2)] hover:text-[var(--text)]"
                >
                  {featuredArticle.category}
                </Link>
              </div>
              <h2 className="mt-5 font-syne text-2xl font-bold leading-tight tracking-tight text-[var(--text)] sm:text-3xl">
                <Link
                  href={`/blog/${featuredArticle.slug}`}
                  className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  {featuredArticle.title}
                </Link>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--text2)] sm:text-base">
                {featuredArticle.description}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--text3)]">
                <span className="font-medium text-[var(--text2)]">
                  {blogAuthor.name}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} aria-hidden="true" />
                  <time dateTime={featuredArticle.publishedAt}>
                    {formattedDate(featuredArticle.publishedAt)}
                  </time>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} aria-hidden="true" />
                  {readingTime(featuredArticle)} min read
                </span>
              </div>
              <Link
                href={`/blog/${featuredArticle.slug}`}
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-4 text-sm font-semibold text-white hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                Read featured article
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <Link
              href={`/blog/${featuredArticle.slug}`}
              aria-label={`Read ${featuredArticle.title}`}
              className="relative block min-h-56 border-t border-[var(--border)] bg-[var(--bg3)] md:min-h-[24rem] md:border-l md:border-t-0"
            >
              {featuredArticle.featuredImage ? (
                <Image
                  src={featuredArticle.featuredImage}
                  alt={featuredCover?.alt ?? featuredArticle.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-cover"
                />
              ) : (
                <div className="grid h-full min-h-56 place-items-center text-[var(--text3)] md:min-h-[24rem]">
                  <BookOpen01 size={48} aria-hidden="true" />
                </div>
              )}
            </Link>
          </div>
        </article>
      )}

      <div className="mt-14 flex flex-col gap-6 border-b border-[var(--border)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="section-kicker">The article library</p>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2
              id="latest-articles-heading"
              className="font-syne text-3xl font-bold tracking-tight text-[var(--text)]"
            >
              {featuredArticle ? "Explore all articles" : "Latest articles"}
            </h2>
            <span className="text-sm text-[var(--text3)]">
              {articles.length} {articles.length === 1 ? "article" : "articles"}
            </span>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-[minmax(15rem,1fr)_minmax(10rem,auto)]">
          <label className="relative block">
            <span className="sr-only">Search articles</span>
            <SearchLg
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text3)]"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles and topics"
              className="min-h-11 w-full rounded-lg border border-[var(--border2)] bg-[var(--bg2)] pl-10 pr-4 text-sm text-[var(--text)] placeholder:text-[var(--text3)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25"
            />
          </label>
          <label className="block">
            <span className="sr-only">Sort articles</span>
            <select
              value={sortOrder}
              onChange={(event) => {
                const nextSortOrder = event.target.value;
                if (isSortOrder(nextSortOrder)) {
                  setSortOrder(nextSortOrder);
                }
              }}
              className="min-h-11 w-full rounded-lg border border-[var(--border2)] bg-[var(--bg2)] px-3 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="title">Title A–Z</option>
              <option value="reading-time">Shortest read</option>
            </select>
          </label>
        </div>
      </div>

      {categories.length > 0 && (
        <nav aria-label="Filter articles by category" className="mt-5">
          <ul className="flex flex-wrap gap-2">
            <li>
              <button
                type="button"
                aria-pressed={!category}
                onClick={() => setCategory("")}
                className={`inline-flex min-h-9 items-center rounded-full border px-3.5 text-xs font-semibold ${
                  !category
                    ? "border-[var(--text)] bg-[var(--text)] text-[var(--bg)]"
                    : "border-[var(--border2)] text-[var(--text2)] hover:text-[var(--text)]"
                }`}
              >
                All topics
              </button>
            </li>
            {categories.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  aria-pressed={category === item}
                  onClick={() =>
                    setCategory((current) => (current === item ? "" : item))
                  }
                  className={`inline-flex min-h-9 items-center rounded-full border px-3.5 text-xs font-semibold ${
                    category === item
                      ? "border-[var(--text)] bg-[var(--text)] text-[var(--bg)]"
                      : "border-[var(--border2)] text-[var(--text2)] hover:text-[var(--text)]"
                  }`}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <p className="mt-5 text-xs text-[var(--text3)]" aria-live="polite">
        Showing {visibleCount} of {articles.length} articles
        {category ? ` in ${category}` : ""}
        {query.trim() ? ` matching “${query.trim()}”` : ""}
      </p>

      {visibleArticles.length ? (
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article) => (
            <li key={article.slug}>
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg2)]">
                <Link
                  href={`/blog/${article.slug}`}
                  aria-label={`Read ${article.title}`}
                  className="relative block aspect-[16/9] overflow-hidden border-b border-[var(--border)] bg-[var(--bg3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                >
                  {article.featuredImage ? (
                    <Image
                      src={article.featuredImage}
                      alt={imageAlt(article)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <span className="grid h-full place-items-center text-[var(--text3)]">
                      <BookOpen01 size={32} aria-hidden="true" />
                    </span>
                  )}
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[var(--text3)]">
                    <Link
                      href={`/blog/category/${taxonomySlug(article.category)}`}
                      className="font-semibold text-[var(--accent2)] hover:underline"
                    >
                      {article.category}
                    </Link>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={13} aria-hidden="true" />
                      <time dateTime={article.publishedAt}>
                        {formattedDate(article.publishedAt)}
                      </time>
                    </span>
                  </div>
                  <h3 className="mt-3 font-syne text-lg font-bold leading-snug tracking-tight text-[var(--text)]">
                    <Link
                      href={`/blog/${article.slug}`}
                      className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-[var(--text2)]">
                    {article.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                    <div className="flex min-w-0 flex-col gap-1 text-xs">
                      <Link
                        href={blogAuthor.url}
                        className="truncate font-semibold text-[var(--text2)] hover:text-[var(--text)]"
                      >
                        {blogAuthor.name}
                      </Link>
                      <span className="inline-flex items-center gap-1.5 text-[var(--text3)]">
                        <Clock size={13} aria-hidden="true" />
                        {readingTime(article)} min read
                      </span>
                    </div>
                    <Link
                      href={`/blog/${article.slug}`}
                      aria-label={`Read ${article.title}`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border2)] text-[var(--text2)] hover:border-[var(--text)] hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    >
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                  {article.tags.length > 0 && (
                    <ul
                      aria-label={`Tags for ${article.title}`}
                      className="mt-4 flex flex-wrap gap-1.5"
                    >
                      {article.tags.slice(0, 3).map((tag) => (
                        <li key={tag}>
                          <Link
                            href={`/blog/tag/${taxonomySlug(tag)}`}
                            className="inline-flex min-h-7 items-center rounded-full border border-[var(--border)] px-2.5 text-[11px] text-[var(--text3)] hover:text-[var(--text2)]"
                          >
                            {tag}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
      ) : !showFeatured ? (
        <div className="mt-4 rounded-xl border border-dashed border-[var(--border2)] px-6 py-12 text-center">
          <BookOpen01
            size={28}
            aria-hidden="true"
            className="mx-auto text-[var(--text3)]"
          />
          <h3 className="mt-4 font-syne text-lg font-bold text-[var(--text)]">
            No articles found
          </h3>
          <p className="mt-2 text-sm text-[var(--text2)]">
            Try another search term or clear the current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("");
              setSortOrder("newest");
            }}
            className="mt-5 inline-flex min-h-10 items-center justify-center rounded-lg border border-[var(--border2)] px-4 text-sm font-semibold text-[var(--text2)] hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Clear search and filters
          </button>
        </div>
      ) : null}
    </section>
  );
}
