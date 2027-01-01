import type { Metadata } from "next";
import {
  createBreadcrumbList,
  createPageMetadata,
  createWebPageSchema,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Gallery | Rajesh Sarkar",
  description: "Explore the photo gallery on Rajesh Sarkar's portfolio website.",
  path: "/gallery",
  robots: { index: false, follow: true },
});

export default function GalleryPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createWebPageSchema({
        name: "Gallery | Rajesh Sarkar",
        description: "Photo gallery on Rajesh Sarkar's portfolio website.",
        path: "/gallery",
      }),
      createBreadcrumbList("Gallery", "/gallery"),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <main id="main-content" className="c-container min-h-screen pt-28 pb-16">
        <h1 className="font-syne text-4xl font-bold text-[var(--text)]">Gallery</h1>
      </main>
    </>
  );
}
