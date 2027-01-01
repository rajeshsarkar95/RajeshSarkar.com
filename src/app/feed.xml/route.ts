import { articleBody, excerptFromMarkdown } from "@/lib/blog";
import { getPublishedBlogArticles } from "@/lib/blog-store";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const articles = await getPublishedBlogArticles();
  const items = articles
    .map((article) => {
      const url = `${siteUrl}/blog/${article.slug}`;
      const description = excerptFromMarkdown(
        articleBody(article),
        700,
      );
      const image = article.featuredImage
        ? `<media:content url="${escapeXml(
            article.featuredImage.startsWith("https://")
              ? article.featuredImage
              : `${siteUrl}${article.featuredImage}`,
          )}" medium="image"/>`
        : "";
      return `<item>
        <title>${escapeXml(article.title)}</title>
        <link>${url}</link>
        <guid isPermaLink="true">${url}</guid>
        <description>${escapeXml(description)}</description>
        <author>${escapeXml("Rajesh Sarkar")}</author>
        <pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate>
        <category>${escapeXml(article.category)}</category>
        ${image}
      </item>`;
    })
    .join("\n");
  const latestDate = articles.length
    ? new Date(articles[0].publishedAt).toUTCString()
    : new Date(0).toUTCString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>Rajesh Sarkar — Software Engineering Articles</title>
    <link>${siteUrl}/blog</link>
    <description>Practical software engineering articles by Rajesh Sarkar.</description>
    <language>en-IN</language>
    <lastBuildDate>${latestDate}</lastBuildDate>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300",
    },
  });
}
