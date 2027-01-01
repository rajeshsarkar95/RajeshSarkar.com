import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import BlogLibrary from "@/components/blog/BlogLibrary";
import { blogAuthor } from "@/lib/blog";
import { getPublishedBlogArticles } from "@/lib/blog-store";
import {
  createBreadcrumbList,
  createPageMetadata,
  createWebPageSchema,
  personSchema,
  serializeJsonLd,
  siteUrl,
  socialProfiles,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = createPageMetadata({
  title: "Rajesh Sarkar — Full Stack Software Engineer & Author",
  description:
    "Meet Rajesh Sarkar, Full Stack Software Engineer writing practical guides on React, Next.js, Node.js, SaaS, AI engineering, and software development.",
  path: blogAuthor.url,
});

export default async function AuthorPage() {
  const articles = await getPublishedBlogArticles();
  const categories = Array.from(
    new Set(articles.map((article) => article.category)),
  ).sort();
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createWebPageSchema({
        name: "About Rajesh Sarkar",
        description: blogAuthor.description,
        path: blogAuthor.url,
        type: "ProfilePage",
      }),
      createBreadcrumbList("Author", blogAuthor.url),
      {
        ...personSchema,
        mainEntityOfPage: `${siteUrl}${blogAuthor.url}`,
        image: `${siteUrl}${blogAuthor.image}`,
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
          <Link href="/blog" className="hover:text-[var(--text)]">
            Blog
          </Link>
          <span className="px-2" aria-hidden="true">
            /
          </span>
          <span aria-current="page" className="text-[var(--text2)]">
            Author
          </span>
        </nav>

        <header className="grid gap-7 rounded-3xl border border-[var(--border)] bg-[var(--bg2)] p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:p-10">
          <Image
            src={blogAuthor.image}
            alt="Rajesh Sarkar, Full Stack Software Engineer"
            width={144}
            height={144}
            priority
            className="h-28 w-28 rounded-2xl border border-[var(--border)] object-cover sm:h-36 sm:w-36"
          />
          <div>
            <p className="section-kicker">Author profile</p>
            <h1 className="section-title mt-2">{blogAuthor.name}</h1>
            <p className="mt-3 text-base font-semibold text-[var(--accent2)]">
              {blogAuthor.title}
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--text2)]">
              {blogAuthor.description}
            </p>
            <nav aria-label="Professional profiles" className="mt-5 flex flex-wrap gap-3">
              {socialProfiles.map((profile) => {
                const label = new URL(profile).hostname.replace(/^www\./, "");
                return (
                  <a
                    key={profile}
                    href={profile}
                    target="_blank"
                    rel="me noreferrer"
                    className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text2)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                  >
                    {label}
                  </a>
                );
              })}
              <Link
                href="/contact#contact"
                className="rounded-full bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white"
              >
                Contact
              </Link>
            </nav>
          </div>
        </header>

        <section className="mt-12 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border)] p-5">
            <h2 className="font-syne text-lg font-bold text-[var(--text)]">
              Technical focus
            </h2>
            <p className="mt-2 text-sm leading-6 text-[var(--text2)]">
              JavaScript, TypeScript, React.js, Next.js, Node.js, Express.js,
              MongoDB, PostgreSQL, SaaS architecture, AI engineering, and web
              performance.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] p-5">
            <h2 className="font-syne text-lg font-bold text-[var(--text)]">
              Editorial approach
            </h2>
            <p className="mt-2 text-sm leading-6 text-[var(--text2)]">
              Articles focus on practical trade-offs, clear explanations, and
              implementation details. Examples are educational and should be
              checked against the versions and requirements of your own
              project.
            </p>
          </div>
        </section>

        <BlogLibrary articles={articles} categories={categories} />
        <p className="mt-10 text-sm text-[var(--text2)]">
          Explore the{" "}
          <Link
            href="/projects"
            className="text-[var(--accent2)] underline underline-offset-4"
          >
            project portfolio
          </Link>{" "}
          or{" "}
          <Link
            href="/services"
            className="text-[var(--accent2)] underline underline-offset-4"
          >
            software development services
          </Link>
          .
        </p>
      </main>
      <Footer />
    </>
  );
}
