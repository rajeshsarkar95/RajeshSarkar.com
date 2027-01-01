import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@untitledui/icons/ArrowRight";
import { BookOpen01 } from "@untitledui/icons/BookOpen01";
import { Rss01 } from "@untitledui/icons/Rss01";
import Footer from "@/components/layout/Footer";
import BlogLibrary from "@/components/blog/BlogLibrary";
import { blogAuthor } from "@/lib/blog";
import {
  createBreadcrumbList,
  createPageMetadata,
  createWebPageSchema,
  serializeJsonLd,
  siteUrl,
} from "@/lib/seo";
import { getPublishedBlogArticles } from "@/lib/blog-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = createPageMetadata({
  title: "Software Engineering Articles | Rajesh Sarkar",
  description:
    "Practical engineering guides by Rajesh Sarkar on JavaScript, React, Next.js, SaaS, school software, AI, and modern web development.",
  path: "/blog",
});

export default async function BlogPage() {
  const articles = await getPublishedBlogArticles();
  const featuredArticle =
    articles.find((article) => article.featured) ?? articles[0];
  const categories = Array.from(
    new Set(articles.map((article) => article.category)),
  ).sort();
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createWebPageSchema({
        name: "Software Engineering Articles | Rajesh Sarkar",
        description:
          "Practical technical articles and software engineering guides by Rajesh Sarkar.",
        path: "/blog",
      }),
      createBreadcrumbList("Blog", "/blog"),
      {
        "@type": "Blog",
        "@id": `${siteUrl}/blog#blog`,
        name: "Software Engineering Articles | Rajesh Sarkar",
        url: `${siteUrl}/blog`,
        author: { "@id": `${siteUrl}/#person` },
        blogPost: articles.map((article) => ({
          "@type": "BlogPosting",
          "@id": `${siteUrl}/blog/${article.slug}#article`,
          headline: article.title,
          description: article.description,
          datePublished: article.publishedAt,
          ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
          url: `${siteUrl}/blog/${article.slug}`,
          author: { "@id": `${siteUrl}/#person` },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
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
          <span aria-current="page" className="text-[var(--text2)]">
            Blog
          </span>
        </nav>

        <header className="rounded-2xl border border-[var(--border)] bg-[var(--bg2)] px-6 py-8 sm:px-10 sm:py-12">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div className="max-w-3xl">
              <p className="section-kicker">
                Notes for people building products
              </p>
              <h1 className="section-title mt-3">
                Software engineering, explained with care.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--text2)] sm:text-lg">
                Practical, original guides from Rajesh Sarkar on JavaScript,
                React, Next.js, backend systems, SaaS architecture, AI
                engineering, and the decisions behind useful software.
              </p>
            </div>
            <div className="flex items-center gap-4 border-t border-[var(--border)] pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
              <BookOpen01
                size={24}
                aria-hidden="true"
                className="shrink-0 text-[var(--accent2)]"
              />
              <div>
                <p className="font-syne text-2xl font-bold text-[var(--text)]">
                  {articles.length}
                </p>
                <p className="text-xs text-[var(--text3)]">
                  {articles.length === 1
                    ? "Published article"
                    : "Published articles"}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#latest-articles"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-4 text-sm font-semibold text-white hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              Browse articles
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <Link
              href="/author/rajesh-sarkar"
              className="inline-flex min-h-11 items-center rounded-lg border border-[var(--border2)] px-4 text-sm font-semibold text-[var(--text2)] hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              About the author
            </Link>
            <a
              href="/feed.xml"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border2)] px-4 text-sm font-semibold text-[var(--text2)] hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <Rss01 size={16} aria-hidden="true" />
              RSS feed
            </a>
          </div>
        </header>

        <BlogLibrary
          articles={articles}
          categories={categories}
          featuredArticle={featuredArticle}
        />

        <section className="mt-14 grid gap-6 rounded-3xl border border-[var(--border)] bg-[var(--bg2)] p-6 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-8">
          <Image
            src={blogAuthor.image}
            alt="Rajesh Sarkar, Full Stack Software Engineer"
            width={72}
            height={72}
            className="h-[72px] w-[72px] rounded-full border border-[var(--border)] object-cover"
          />
          <div>
            <h2 className="font-syne text-xl font-bold text-[var(--text)]">
              {blogAuthor.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-[var(--accent2)]">
              {blogAuthor.title}
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--text2)]">
              {blogAuthor.description}
            </p>
          </div>
          <Link
            href={blogAuthor.url}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[var(--border2)] px-4 text-sm font-semibold text-[var(--text2)] hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            Author profile
          </Link>
        </section>

        <aside className="mt-8 rounded-2xl border border-[var(--border)] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <h2 className="font-syne text-lg font-bold text-[var(--text)]">
              Building something that needs thoughtful engineering?
            </h2>
            <p className="mt-2 text-sm leading-6 text-[var(--text2)]">
              The articles are educational first. If you have a related product
              or software challenge, share the context and discuss a practical
              next step.
            </p>
          </div>
          <Link
            href="/contact#contact"
            className="mt-4 inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] px-4 text-sm font-semibold text-white hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:mt-0"
          >
            Discuss your project
          </Link>
        </aside>
      </main>
      <Footer />
    </>
  );
}
