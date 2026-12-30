import type { Metadata } from "next";
import MusicPlayer from "@/components/sections/music";
import { createBreadcrumbList, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Music | Rajesh Sarkar",
  description: "Listen to music selected by Rajesh Sarkar on his portfolio website.",
  path: "/music",
});

export default function MusicPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(createBreadcrumbList("Music", "/music")),
        }}
      />
      <MusicPlayer />
    </>
  );
}
