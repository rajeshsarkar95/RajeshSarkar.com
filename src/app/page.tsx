import type { Metadata } from "next";
import HomePageContent from "@/components/pages/HomePageContent";
import { projects } from "@/data/portfolio";
import {
  createPageMetadata,
  createWebPageSchema,
  personSchema,
  serializeJsonLd,
  siteUrl,
  websiteSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Rajesh Sarkar | Full Stack Software Engineer",
  description:
    "Explore the official portfolio of Rajesh Sarkar, Full Stack Software Engineer in India, building web applications with MERN, React, Next.js, TypeScript, and AI.",
  path: "/",
});

export default function HomePage() {
  const identity = {
    "@context": "https://schema.org",
    "@graph": [
      personSchema,
      websiteSchema,
      createWebPageSchema({
        name: "Rajesh Sarkar | Full Stack Software Engineer",
        description:
          "Official portfolio of Rajesh Sarkar, Full Stack Software Engineer in India.",
        path: "/",
        type: "ProfilePage",
      }),
      ...projects.map((project) => ({
        "@type": "CreativeWork",
        "@id": `${siteUrl}/#${project.id}`,
        name: project.title,
        description: project.desc,
        image: `${siteUrl}${project.image}`,
        creator: { "@id": `${siteUrl}/#person` },
      })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(identity) }}
      />
      <HomePageContent />
    </>
  );
}
