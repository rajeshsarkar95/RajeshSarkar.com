import { unstable_cache, revalidateTag } from "next/cache";
import { GridFSBucket, ObjectId, type Collection } from "mongodb";
import { getMongoClient } from "@/lib/mongodb";
import { BLOG_ARTICLES, type BlogArticle } from "@/data/blog";
import { articleBody, readingTime } from "@/lib/blog";

export type BlogArticleStatus = "draft" | "scheduled" | "published";

export interface ManagedBlogArticleInput {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  tags: string[];
  bodyMarkdown: string;
  featuredImage?: string;
  featured: boolean;
  status: BlogArticleStatus;
  scheduledAt?: string;
  serviceSlug?: string;
  serviceLabel?: string;
}

interface StoredBlogArticle
  extends Omit<ManagedBlogArticleInput, "scheduledAt"> {
  _id?: ObjectId;
  createdAt: Date;
  updatedAt: Date;
  publishedAt?: Date;
  scheduledAt?: Date;
}

export interface ManagedBlogArticle extends BlogArticle {
  id: string;
  seoTitle: string;
  status: BlogArticleStatus;
  scheduledAt?: string;
  builtIn: boolean;
}

const DATABASE_NAME = process.env.MONGODB_DB || "portfolio";
const COLLECTION_NAME = "blogArticles";
const BLOG_CACHE_TAG = "published-blog-articles";

function getDatabase() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured for the blog CMS.");
  }
  return getMongoClient().then((client) => client.db(DATABASE_NAME));
}

const globalForBlogStore = globalThis as typeof globalThis & {
  blogIndexPromise?: Promise<void>;
};

async function getCollection(): Promise<Collection<StoredBlogArticle>> {
  const database = await getDatabase();
  const collection = database.collection<StoredBlogArticle>(COLLECTION_NAME);
  if (!globalForBlogStore.blogIndexPromise) {
    const indexPromise = Promise.all([
      collection.createIndex({ slug: 1 }, { unique: true }),
      collection.createIndex({ status: 1, scheduledAt: 1 }),
    ]).then(() => undefined);
    globalForBlogStore.blogIndexPromise = indexPromise;
    try {
      await indexPromise;
    } catch (error) {
      if (globalForBlogStore.blogIndexPromise === indexPromise) {
        globalForBlogStore.blogIndexPromise = undefined;
      }
      throw error;
    }
  } else {
    await globalForBlogStore.blogIndexPromise;
  }
  return collection;
}

function toPublicArticle(document: StoredBlogArticle): BlogArticle {
  const publishedAt = document.publishedAt ?? document.scheduledAt;
  return {
    slug: document.slug,
    title: document.title,
    seoTitle: document.seoTitle,
    description: document.description,
    category: document.category,
    tags: document.tags,
    publishedAt: (publishedAt ?? document.createdAt).toISOString(),
    updatedAt: document.updatedAt.toISOString(),
    readingTimeMinutes: 1,
    featured: document.featured,
    featuredImage: document.featuredImage,
    serviceSlug: document.serviceSlug,
    serviceLabel: document.serviceLabel,
    bodyMarkdown: document.bodyMarkdown,
    sections: [],
  };
}

function toManagedArticle(document: StoredBlogArticle): ManagedBlogArticle {
  const article = toPublicArticle(document);
  return {
    ...article,
    id: document._id?.toString() ?? "",
    seoTitle: document.seoTitle,
    status: document.status,
    builtIn: BLOG_ARTICLES.some((article) => article.slug === document.slug),
    scheduledAt: document.scheduledAt?.toISOString(),
    readingTimeMinutes: readingTime(article),
  };
}

const readManagedPublicationState = unstable_cache(
  async (): Promise<ManagedBlogArticle[]> => {
    if (!process.env.MONGODB_URI) return [];
    const now = new Date();
    const collection = await getCollection();
    const documents = await collection
      .find({
        $or: [
          { status: "published" },
          { status: "scheduled", scheduledAt: { $lte: now } },
          { slug: { $in: BLOG_ARTICLES.map((article) => article.slug) } },
        ],
      })
      .sort({ publishedAt: -1, createdAt: -1 })
      .toArray();
    return documents.map(toManagedArticle);
  },
  ["blog-publication-state-v1"],
  { revalidate: 300, tags: [BLOG_CACHE_TAG] },
);

export async function getPublishedBlogArticles(): Promise<BlogArticle[]> {
  const managed = await readManagedPublicationState();
  const managedBySlug = new Map(managed.map((article) => [article.slug, article]));
  const articles = new Map<string, BlogArticle>();
  const now = Date.now();
  for (const article of BLOG_ARTICLES) {
    const override = managedBySlug.get(article.slug);
    const waitingForScheduledUpdate =
      override?.status === "scheduled" &&
      Boolean(override.scheduledAt && Date.parse(override.scheduledAt) > now);
    if (!override || waitingForScheduledUpdate) {
      articles.set(article.slug, article);
    }
  }
  for (const article of managed) {
    if (
      article.status === "published" ||
      (article.status === "scheduled" &&
        article.scheduledAt &&
        Date.parse(article.scheduledAt) <= Date.now())
    ) {
      articles.set(article.slug, article);
    }
  }
  return Array.from(articles.values()).sort(
    (left, right) =>
      Date.parse(right.publishedAt) - Date.parse(left.publishedAt),
  );
}

export async function getPublishedBlogArticle(
  slug: string,
): Promise<BlogArticle | undefined> {
  const seeded = BLOG_ARTICLES.find((article) => article.slug === slug);
  if (!process.env.MONGODB_URI) return seeded;
  const readArticle = unstable_cache(
    async () => {
      const collection = await getCollection();
      const document = await collection.findOne({ slug });
      if (!document) return null;
      return toManagedArticle(document);
    },
    ["published-blog-article-v1", slug],
    { revalidate: 300, tags: [BLOG_CACHE_TAG] },
  );
  const managed = await readArticle();
  if (managed) {
    const isPublished =
      managed.status === "published" ||
      (managed.status === "scheduled" &&
        Boolean(
          managed.scheduledAt &&
            Date.parse(managed.scheduledAt) <= Date.now(),
        ));
    if (isPublished) return managed;
    if (managed.status === "scheduled" && seeded) return seeded;
    return undefined;
  }
  return seeded;
}

export async function listManagedBlogArticles(): Promise<ManagedBlogArticle[]> {
  const collection = await getCollection();
  const documents = await collection
    .find({})
    .sort({ updatedAt: -1 })
    .toArray();
  const managed = documents.map(toManagedArticle);
  const managedSlugs = new Set(managed.map((article) => article.slug));
  const seeds = BLOG_ARTICLES.filter((article) => !managedSlugs.has(article.slug)).map(
    (article) => ({
      ...article,
      id: `seed:${article.slug}`,
      seoTitle: article.seoTitle ?? `${article.title} | Rajesh Sarkar`,
      status: "published" as const,
      builtIn: true,
      bodyMarkdown: article.bodyMarkdown ?? articleBody(article),
    }),
  );
  return [...managed, ...seeds].sort(
    (left, right) => Date.parse(right.updatedAt ?? right.publishedAt) -
      Date.parse(left.updatedAt ?? left.publishedAt),
  );
}

export async function saveManagedBlogArticle(
  input: ManagedBlogArticleInput,
  id?: string,
): Promise<ManagedBlogArticle> {
  const collection = await getCollection();
  const now = new Date();
  const { scheduledAt: inputScheduledAt, ...articleInput } = input;
  const scheduledAt = inputScheduledAt
    ? new Date(inputScheduledAt)
    : undefined;
  const current = id
    ? await collection.findOne({ _id: new ObjectId(id) })
    : undefined;
  const publishedAt =
    input.status === "published"
      ? current?.status === "published"
        ? current.publishedAt ?? now
        : now
      : undefined;
  const document: StoredBlogArticle = {
    ...articleInput,
    createdAt: current?.createdAt ?? now,
    updatedAt: now,
    ...(publishedAt ? { publishedAt } : {}),
    ...(scheduledAt ? { scheduledAt } : {}),
  };

  if (id) {
    const result = await collection.replaceOne(
      { _id: new ObjectId(id) },
      document,
    );
    if (!result.matchedCount) throw new Error("The article no longer exists.");
    const saved = await collection.findOne({ _id: new ObjectId(id) });
    if (!saved) throw new Error("The saved article could not be loaded.");
    revalidateTag(BLOG_CACHE_TAG);
    return toManagedArticle(saved);
  }

  const result = await collection.insertOne(document);
  const saved = await collection.findOne({ _id: result.insertedId });
  if (!saved) throw new Error("The new article could not be loaded.");
  revalidateTag(BLOG_CACHE_TAG);
  return toManagedArticle(saved);
}

export async function deleteManagedBlogArticle(id: string): Promise<boolean> {
  const collection = await getCollection();
  const objectId = new ObjectId(id);
  const article = await collection.findOne({ _id: objectId });
  if (!article) return false;
  if (BLOG_ARTICLES.some((seed) => seed.slug === article.slug)) {
    throw new Error("Built-in articles cannot be deleted from the editor; save as draft to withdraw one.");
  }
  const result = await collection.deleteOne({ _id: objectId });
  if (result.deletedCount) revalidateTag(BLOG_CACHE_TAG);
  return result.deletedCount === 1;
}

export async function getBlogMediaBucket(): Promise<GridFSBucket> {
  const database = await getDatabase();
  return new GridFSBucket(database, { bucketName: "blogMedia" });
}

export async function isBlogMediaPublic(url: string): Promise<boolean> {
  const collection = await getCollection();
  const now = new Date();
  const escapedUrl = url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const article = await collection.findOne({
    $and: [
      {
        $or: [
          { status: "published" },
          { status: "scheduled", scheduledAt: { $lte: now } },
        ],
      },
      {
        $or: [
          { featuredImage: url },
          { bodyMarkdown: { $regex: escapedUrl } },
        ],
      },
    ],
  });
  return Boolean(article);
}
