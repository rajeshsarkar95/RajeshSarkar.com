import type { ManagedBlogArticleInput } from "@/lib/blog-store";
import { SERVICE_PAGES } from "@/data/services";

const ARTICLE_STATUSES = ["draft", "scheduled", "published"] as const;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isArticleStatus(value: unknown): value is ManagedBlogArticleInput["status"] {
  return (
    typeof value === "string" &&
    ARTICLE_STATUSES.includes(value as (typeof ARTICLE_STATUSES)[number])
  );
}

function readString(
  value: unknown,
  label: string,
  minimum: number,
  maximum: number,
): string {
  if (typeof value !== "string") {
    throw new Error(`${label} must be text.`);
  }
  const normalized = value.trim();
  if (normalized.length < minimum || normalized.length > maximum) {
    throw new Error(`${label} must be between ${minimum} and ${maximum} characters.`);
  }
  return normalized;
}

export function validateManagedBlogArticle(
  value: unknown,
): ManagedBlogArticleInput {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("Article data must be an object.");
  }
  const input = value as Record<string, unknown>;
  const slug = readString(input.slug, "Slug", 1, 100);
  if (!SLUG_PATTERN.test(slug)) {
    throw new Error("Slug must use lowercase letters, numbers, and hyphens.");
  }
  const status = input.status;
  if (!isArticleStatus(status)) {
    throw new Error("Choose draft, scheduled, or published.");
  }
  if (!Array.isArray(input.tags) || input.tags.length > 20) {
    throw new Error("Provide no more than 20 article tags.");
  }
  const tags = Array.from(
    new Set(
      input.tags.map((tag) => readString(tag, "Tag", 1, 50)),
    ),
  );
  const featuredImage =
    input.featuredImage === undefined || input.featuredImage === ""
      ? undefined
      : readString(input.featuredImage, "Featured image", 1, 500);
  if (featuredImage) {
    const isMediaRoute = /^\/api\/blog\/media\/[a-f\d]{24}$/i.test(featuredImage);
    const isBundledCover =
      /^\/blog\/covers\/(?:0[1-9]|1[0-5])-blog-cover\.png$/.test(featuredImage) ||
      featuredImage === "/blog/covers/edunexus-school-management-pricing.png";
    if (!isMediaRoute && !isBundledCover) {
      throw new Error("Choose a provided cover or upload an article image.");
    }
  }
  const scheduledAt =
    input.scheduledAt === undefined || input.scheduledAt === ""
      ? undefined
      : readString(input.scheduledAt, "Scheduled date", 1, 40);
  if (status === "scheduled" && (!scheduledAt || !Number.isFinite(Date.parse(scheduledAt)))) {
    throw new Error("Choose a valid publication date and time.");
  }
  let serviceSlug: string | undefined;
  if (input.serviceSlug !== undefined && input.serviceSlug !== "") {
    if (
      typeof input.serviceSlug !== "string" ||
      !SLUG_PATTERN.test(input.serviceSlug) ||
      !SERVICE_PAGES.some((service) => service.slug === input.serviceSlug)
    ) {
      throw new Error("Choose a valid existing service page.");
    }
    serviceSlug = input.serviceSlug;
  }
  let serviceLabel: string | undefined;
  if (input.serviceLabel !== undefined && input.serviceLabel !== "") {
    serviceLabel = readString(input.serviceLabel, "Related service label", 1, 100);
  }

  return {
    slug,
    title: readString(input.title, "Title", 5, 180),
    seoTitle: readString(input.seoTitle, "SEO title", 5, 180),
    description: readString(input.description, "Meta description", 40, 320),
    category: readString(input.category, "Category", 2, 80),
    tags,
    bodyMarkdown: readString(input.bodyMarkdown, "Article content", 50, 200000),
    ...(featuredImage ? { featuredImage } : {}),
    featured: input.featured === true,
    status,
    ...(scheduledAt ? { scheduledAt: new Date(scheduledAt).toISOString() } : {}),
    ...(serviceSlug ? { serviceSlug } : {}),
    ...(serviceLabel ? { serviceLabel } : {}),
  };
}
