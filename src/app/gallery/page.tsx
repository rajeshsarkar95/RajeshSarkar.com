import type { Metadata } from "next";
import { createBreadcrumbList, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Gallery | Rajesh Sarkar",
  description: "Explore the photo gallery on Rajesh Sarkar's portfolio website.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(createBreadcrumbList("Gallery", "/gallery")),
        }}
      />
      <main id="main-content" className="c-container min-h-screen pt-28 pb-16">
        <h1 className="font-syne text-4xl font-bold text-[var(--text)]">Gallery</h1>
      </main>
    </>
  );
}
