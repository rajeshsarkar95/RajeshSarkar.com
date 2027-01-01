"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { signOut } from "next-auth/react";
import type {
  BlogArticleStatus,
  ManagedBlogArticle,
} from "@/lib/blog-store";
import ArticleBody from "@/components/blog/ArticleBody";
import { BLOG_COVER_IMAGES } from "@/data/blog-covers";

interface EditorForm {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  tags: string;
  bodyMarkdown: string;
  featuredImage: string;
  featured: boolean;
  scheduledAt: string;
  serviceSlug: string;
  serviceLabel: string;
}

const EMPTY_FORM: EditorForm = {
  slug: "",
  title: "",
  seoTitle: "",
  description: "",
  category: "",
  tags: "",
  bodyMarkdown: "",
  featuredImage: "",
  featured: false,
  scheduledAt: "",
  serviceSlug: "",
  serviceLabel: "",
};

const controlClass =
  "mt-1 min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] placeholder:text-[var(--text3)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25";

function formatLocalDate(value?: string): string {
  if (!value) return "";
  const date = new Date(value);
  const offsetDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return offsetDate.toISOString().slice(0, 16);
}

function articleForm(article: ManagedBlogArticle): EditorForm {
  return {
    slug: article.slug,
    title: article.title,
    seoTitle: article.seoTitle,
    description: article.description,
    category: article.category,
    tags: article.tags.join(", "),
    bodyMarkdown: article.bodyMarkdown ?? "",
    featuredImage: article.featuredImage ?? "",
    featured: Boolean(article.featured),
    scheduledAt: formatLocalDate(article.scheduledAt),
    serviceSlug: article.serviceSlug ?? "",
    serviceLabel: article.serviceLabel ?? "",
  };
}

function statusLabel(article: ManagedBlogArticle): string {
  if (article.status === "scheduled" && article.scheduledAt) {
    return `Scheduled for ${new Date(article.scheduledAt).toLocaleString()}`;
  }
  return article.status;
}

export default function BlogAdminEditor() {
  const [articles, setArticles] = useState<ManagedBlogArticle[]>([]);
  const [form, setForm] = useState<EditorForm>(EMPTY_FORM);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [builtIn, setBuiltIn] = useState(false);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);

  const loadArticles = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/blog", { cache: "no-store" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Could not load articles.");
      setArticles(result.articles);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Could not load articles.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadArticles();
  }, [loadArticles]);

  const filteredArticles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return articles.filter(
      (article) =>
        (!statusFilter || article.status === statusFilter) &&
        (!normalized ||
          `${article.title} ${article.slug} ${article.category}`
            .toLowerCase()
            .includes(normalized)),
    );
  }, [articles, query, statusFilter]);

  function update<K extends keyof EditorForm>(key: K, value: EditorForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function beginNewArticle() {
    setSelectedId(null);
    setBuiltIn(false);
    setForm(EMPTY_FORM);
    setPreview(false);
    setError("");
    setNotice("");
  }

  function selectArticle(article: ManagedBlogArticle) {
    setSelectedId(article.id);
    setBuiltIn(article.builtIn);
    setForm(articleForm(article));
    setPreview(false);
    setError("");
    setNotice("");
  }

  async function saveArticle(nextStatus: BlogArticleStatus) {
    setBusy(true);
    setError("");
    setNotice("");
    const payload = {
      ...form,
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      status: nextStatus,
      scheduledAt: form.scheduledAt
        ? new Date(form.scheduledAt).toISOString()
        : "",
    };
    try {
      const isBuiltInArticle = selectedId?.startsWith("seed:");
      const response = await fetch(
        selectedId && !isBuiltInArticle
          ? `/api/admin/blog/${selectedId}`
          : "/api/admin/blog",
        {
          method: selectedId && !isBuiltInArticle ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Could not save the article.");
      const savedArticle = result.article as ManagedBlogArticle;
      setNotice(
        savedArticle.status === "published"
          ? "Article published."
          : savedArticle.status === "scheduled"
            ? "Article scheduled."
            : "Draft saved.",
      );
      await loadArticles();
      setSelectedId(savedArticle.id);
      setBuiltIn(savedArticle.builtIn);
      setForm(articleForm(savedArticle));
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save the article.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteArticle() {
    if (
      !selectedId ||
      builtIn ||
      !window.confirm("Permanently delete this article?")
    ) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/admin/blog/${selectedId}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error ?? "Could not delete the article.");
      }
      beginNewArticle();
      setNotice("Article deleted.");
      await loadArticles();
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete the article.");
    } finally {
      setBusy(false);
    }
  }

  async function uploadImage(file?: File) {
    if (!file) return;
    setBusy(true);
    setError("");
    setNotice("");
    const formData = new FormData();
    formData.set("file", file);
    try {
      const response = await fetch("/api/admin/blog/media", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Image upload failed.");
      update("featuredImage", result.url);
      setNotice("Image uploaded. Save the article to attach it.");
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Image upload failed.");
    } finally {
      setBusy(false);
    }
  }

  const field = (
    label: string,
    key: Exclude<keyof EditorForm, "featured">,
    required = true,
  ) => (
    <label className="block text-sm font-medium text-[var(--text2)]">
      {label}
      <input
        className={controlClass}
        value={String(form[key])}
        onChange={(event) => update(key, event.target.value)}
        required={required}
      />
    </label>
  );

  return (
    <main id="main-content" className="blog-static c-container min-h-screen pb-16 pt-28 sm:pt-32">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
        <div>
          <p className="section-kicker">Private publishing workspace</p>
          <h1 className="section-title mt-2">Blog editor</h1>
        </div>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/blog" })}
          className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm text-[var(--text2)] hover:text-[var(--text)]"
        >
          Sign out
        </button>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(15rem,0.8fr)_minmax(0,1.8fr)]">
        <aside className="rounded-2xl border border-[var(--border)] bg-[var(--bg2)] p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-syne text-lg font-bold text-[var(--text)]">
              Managed articles
            </h2>
            <button
              type="button"
              onClick={beginNewArticle}
              className="rounded-lg bg-[var(--accent)] px-3 py-2 text-xs font-semibold text-white"
            >
              New article
            </button>
          </div>
          <label className="mt-4 block">
            <span className="sr-only">Search managed articles</span>
            <input
              className={controlClass}
              placeholder="Search articles"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <label className="mt-3 block text-xs text-[var(--text3)]">
            Filter status
            <select
              className={controlClass}
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="">All statuses</option>
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
              <option value="published">Published</option>
            </select>
          </label>
          {loading ? (
            <p className="py-5 text-sm text-[var(--text3)]">Loading articles…</p>
          ) : filteredArticles.length ? (
            <ul className="mt-4 space-y-2">
              {filteredArticles.map((article) => (
                <li key={article.id}>
                  <button
                    type="button"
                    onClick={() => selectArticle(article)}
                    className={`w-full rounded-xl border p-3 text-left ${
                      selectedId === article.id
                        ? "border-[var(--accent)] bg-[var(--accent)]/10"
                        : "border-[var(--border)] hover:border-[var(--border2)]"
                    }`}
                  >
                    <span className="block font-medium text-[var(--text)]">
                      {article.title}
                    </span>
                    <span className="mt-1 block text-xs capitalize text-[var(--text3)]">
                      {statusLabel(article)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-5 text-sm text-[var(--text3)]">
              {loading ? "Loading articles…" : "No managed articles found."}
            </p>
          )}
        </aside>

        <section className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--bg2)] p-5 sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-syne text-xl font-bold text-[var(--text)]">
              {selectedId ? "Edit article" : "Create article"}
            </h2>
            <button
              type="button"
              onClick={() => setPreview((value) => !value)}
              className="rounded-lg border border-[var(--border)] px-3 py-2 text-xs text-[var(--text2)]"
            >
              {preview ? "Edit content" : "Preview"}
            </button>
          </div>
          {builtIn && (
            <p className="mb-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-xs leading-5 text-[var(--text2)]">
              This is a built-in article. Save it as a draft to withdraw it from
              public pages; built-in entries cannot be permanently deleted here.
            </p>
          )}

          {error && (
            <p role="alert" className="mb-4 rounded-xl border border-red-400/40 bg-red-400/10 p-3 text-sm text-red-300">
              {error}
            </p>
          )}
          {notice && (
            <p role="status" className="mb-4 rounded-xl border border-emerald-400/40 bg-emerald-400/10 p-3 text-sm text-emerald-300">
              {notice}
            </p>
          )}

          {preview ? (
            <article className="mx-auto max-w-3xl">
              <p className="section-kicker">{form.category || "Article preview"}</p>
              <h2 className="section-title mt-3">{form.title || "Untitled article"}</h2>
              <p className="mt-4 leading-7 text-[var(--text2)]">{form.description}</p>
              {form.featuredImage && (
                <div className="relative mt-6 aspect-[3/1] overflow-hidden rounded-2xl">
                  <Image
                  src={form.featuredImage}
                  alt={form.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                  />
                </div>
              )}
              <div className="mt-8">
                <ArticleBody markdown={form.bodyMarkdown} />
              </div>
            </article>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {field("Article title", "title")}
              {field("URL slug", "slug")}
              {field("SEO title", "seoTitle")}
              {field("Category", "category")}
              <label className="block text-sm font-medium text-[var(--text2)] sm:col-span-2">
                Meta description
                <textarea
                  className={controlClass}
                  rows={3}
                  value={form.description}
                  onChange={(event) => update("description", event.target.value)}
                  required
                />
              </label>
              <label className="block text-sm font-medium text-[var(--text2)] sm:col-span-2">
                Tags (comma separated)
                <input
                  className={controlClass}
                  value={form.tags}
                  onChange={(event) => update("tags", event.target.value)}
                  placeholder="Next.js, SEO, performance"
                />
              </label>
              <label className="block text-sm font-medium text-[var(--text2)] sm:col-span-2">
                Article content (Markdown)
                <textarea
                  className={`${controlClass} font-mono text-xs leading-6`}
                  rows={18}
                  value={form.bodyMarkdown}
                  onChange={(event) => update("bodyMarkdown", event.target.value)}
                  placeholder={"## What you will learn\n\nWrite useful, original article content…"}
                  required
                />
              </label>
              <label className="block text-sm font-medium text-[var(--text2)] sm:col-span-2">
                Featured image URL
                <input
                  className={controlClass}
                  value={form.featuredImage}
                  onChange={(event) => update("featuredImage", event.target.value)}
                  placeholder="Choose a provided cover or upload an image"
                />
                <select
                  className={controlClass}
                  value={BLOG_COVER_IMAGES.some((cover) => cover.src === form.featuredImage) ? form.featuredImage : ""}
                  onChange={(event) => update("featuredImage", event.target.value)}
                >
                  <option value="">Choose a provided blog cover</option>
                  {BLOG_COVER_IMAGES.map((cover) => (
                    <option key={cover.src} value={cover.src}>
                      {cover.title}
                    </option>
                  ))}
                </select>
                <span className="mt-2 block text-xs text-[var(--text3)]">
                  JPEG, PNG, WebP, or AVIF up to 4 MB.
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  className="mt-3 block max-w-full text-xs text-[var(--text2)] file:mr-3 file:rounded-lg file:border-0 file:bg-[var(--surface)] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[var(--text)]"
                  onChange={(event) => {
                    void uploadImage(event.target.files?.[0]);
                    event.currentTarget.value = "";
                  }}
                  disabled={busy}
                />
              </label>
              <label className="block text-sm font-medium text-[var(--text2)]">
                Related service slug
                <input
                  className={controlClass}
                  value={form.serviceSlug}
                  onChange={(event) => update("serviceSlug", event.target.value)}
                  placeholder="nextjs-development"
                />
              </label>
              <label className="block text-sm font-medium text-[var(--text2)]">
                Related service label
                <input
                  className={controlClass}
                  value={form.serviceLabel}
                  onChange={(event) => update("serviceLabel", event.target.value)}
                  placeholder="Next.js development"
                />
              </label>
              <label className="block text-sm font-medium text-[var(--text2)]">
                Schedule date and time
                <input
                  type="datetime-local"
                  className={controlClass}
                  value={form.scheduledAt}
                  onChange={(event) => update("scheduledAt", event.target.value)}
                />
              </label>
              <label className="flex items-center gap-3 self-end py-3 text-sm text-[var(--text2)]">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(event) => update("featured", event.target.checked)}
                  className="h-4 w-4 accent-[var(--accent)]"
                />
                Feature on the blog homepage
              </label>
            </div>
          )}

          {!preview && (
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
              <button
                type="button"
                onClick={() => void saveArticle("draft")}
                disabled={busy}
                className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--text2)] disabled:opacity-50"
              >
                {busy ? "Saving…" : "Save draft"}
              </button>
              <button
                type="button"
                onClick={() => void saveArticle("published")}
                disabled={busy}
                className="rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
              >
                Publish now
              </button>
              <button
                type="button"
                onClick={() => void saveArticle("scheduled")}
                disabled={busy}
                className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--text2)] disabled:opacity-50"
              >
                Schedule
              </button>
              {selectedId && !builtIn && (
                <button
                  type="button"
                  onClick={() => void deleteArticle()}
                  disabled={busy}
                  className="ml-auto rounded-xl border border-red-400/40 px-4 py-2.5 text-sm font-semibold text-red-300 disabled:opacity-50"
                >
                  Delete
                </button>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
