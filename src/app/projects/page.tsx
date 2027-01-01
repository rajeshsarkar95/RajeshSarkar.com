import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import ProjectsSection from "@/components/sections/ProjectsSection";
import {
  createBreadcrumbList,
  createPageMetadata,
  createWebPageSchema,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Projects | Rajesh Sarkar Software Engineer",
  description:
    "Explore software development projects by Rajesh Sarkar, including web applications built with React, Next.js, Node.js, and MongoDB.",
  path: "/projects",
});

export default function ProjectsPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createWebPageSchema({
        name: "Software Projects by Rajesh Sarkar",
        description:
          "Selected software development projects by Rajesh Sarkar.",
        path: "/projects",
      }),
      createBreadcrumbList("Projects", "/projects"),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <main id="main-content">
        <header className="c-container pb-8 pt-28 sm:pt-32">
          <p className="section-kicker">Selected work</p>
          <h1 className="section-title">Software Projects</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text2)]">
            A closer look at web applications Rajesh Sarkar has built across
            education, commerce, and business operations.
          </p>
        </header>
        <ProjectsSection />
      </main>
      <Footer />
    </>
  );
}
