import type { Metadata } from "next";
import MusicPlayer from "@/components/sections/music";
import {
  createBreadcrumbList,
  createPageMetadata,
  createWebPageSchema,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Music | Rajesh Sarkar",
  description: "Listen to music selected by Rajesh Sarkar on his portfolio website.",
  path: "/music",
  robots: { index: false, follow: true },
});

export default function MusicPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createWebPageSchema({
        name: "Music | Rajesh Sarkar",
        description: "Music selected by Rajesh Sarkar.",
        path: "/music",
      }),
      createBreadcrumbList("Music", "/music"),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <MusicPlayer />
    </>
  );
}
