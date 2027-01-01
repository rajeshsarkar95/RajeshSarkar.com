import type { BlogArticle } from "@/data/blog";

export interface ArticleHeading {
  level: 2 | 3;
  text: string;
  id: string;
}

export const blogAuthor = {
  name: "Rajesh Sarkar",
  title: "Full Stack Software Engineer",
  description:
    "Writing about software engineering, React, Next.js, Node.js, SaaS architecture, AI engineering, and modern web development.",
  image: "/profile/profile.png",
  url: "/author/rajesh-sarkar",
};

export function taxonomySlug(value: string): string {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-");
}

export function articleBody(article: BlogArticle): string {
  if (article.bodyMarkdown) return article.bodyMarkdown;
  return article.sections
    .map(
      (section) =>
        `## ${section.heading}\n\n${section.paragraphs.join("\n\n")}`,
    )
    .join("\n\n");
}

export function readingTime(article: BlogArticle): number {
  const words = articleBody(article).trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function excerptFromMarkdown(markdown: string, maximumLength = 240): string {
  const plainText = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (plainText.length <= maximumLength) return plainText;
  return `${plainText.slice(0, maximumLength - 1).trimEnd()}…`;
}

export function articleHeadings(article: BlogArticle): ArticleHeading[] {
  const seenIds = new Map<string, number>();
  return Array.from(articleBody(article).matchAll(/^(#{2,3})\s+(.+)$/gm)).map(
    (match) => {
      const text = match[2].trim();
      const baseId = taxonomySlug(text) || "section";
      const count = seenIds.get(baseId) ?? 0;
      seenIds.set(baseId, count + 1);
      return {
        level: match[1].length as 2 | 3,
        text,
        id: count ? `${baseId}-${count + 1}` : baseId,
      };
    },
  );
}
