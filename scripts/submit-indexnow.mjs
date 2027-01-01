import { readFile } from "node:fs/promises";

const siteUrl = (process.env.SITE_URL || "https://prorajeshsarkar.vercel.app").replace(/\/$/, "");
const site = new URL(siteUrl);
const key = (await readFile(new URL("../public/17e57d1725c1000746994730a54197aa.txt", import.meta.url), "utf8")).trim();
const keyLocation = `${siteUrl}/${key}.txt`;

if (site.protocol !== "https:") {
  throw new Error("IndexNow requires the deployed HTTPS site URL.");
}

const sitemapResponse = await fetch(`${siteUrl}/sitemap.xml`, {
  signal: AbortSignal.timeout(15000),
});
if (!sitemapResponse.ok) {
  throw new Error(`Could not fetch the deployed sitemap (${sitemapResponse.status}).`);
}

const sitemapXml = await sitemapResponse.text();
const urls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (urls.length === 0) {
  throw new Error("The deployed sitemap did not contain any URLs.");
}
if (urls.some((url) => new URL(url).host !== site.host)) {
  throw new Error("The sitemap contains a URL outside the configured site host.");
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: site.host,
    key,
    keyLocation,
    urlList: urls,
  }),
  signal: AbortSignal.timeout(15000),
});

if (![200, 202].includes(response.status)) {
  const details = await response.text();
  throw new Error(`IndexNow rejected the submission (${response.status}): ${details}`);
}

console.log(`IndexNow accepted ${urls.length} URLs for ${site.host}.`);
