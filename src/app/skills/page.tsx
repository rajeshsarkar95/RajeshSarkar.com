import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import SkillsSection from "@/components/sections/SkillsSection";
import {
  createBreadcrumbList,
  createPageMetadata,
  createWebPageSchema,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Technical Skills | Rajesh Sarkar",
  description:
    "Explore Rajesh Sarkar's technical skills in MERN, React.js, Next.js, Node.js, TypeScript, databases, APIs, and AI engineering.",
  path: "/skills",
});

export default function SkillsPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createWebPageSchema({
        name: "Technical Skills | Rajesh Sarkar",
        description:
          "Technical skills and areas of focus of Full Stack Software Engineer Rajesh Sarkar.",
        path: "/skills",
      }),
      createBreadcrumbList("Skills", "/skills"),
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
          <p className="section-kicker">Capabilities</p>
          <h1 className="section-title">Technical Skills</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text2)]">
            Rajesh Sarkar works across the MERN stack, React and Next.js
            interfaces, Node.js services, TypeScript, and practical AI
            integrations.
          </p>
        </header>
        <SkillsSection />
      </main>
      <Footer />
    </>
  );
}
