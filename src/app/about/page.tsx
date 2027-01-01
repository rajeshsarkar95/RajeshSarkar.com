import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import AboutSection from "@/components/sections/AboutSection";
import SocialProfilesSection from "@/components/contact/SocialProfilesSection";
import {
  createBreadcrumbList,
  createPageMetadata,
  createWebPageSchema,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Rajesh Sarkar | Software Engineer",
  description:
    "Learn about Rajesh Sarkar, a Full Stack Software Engineer in India working with MERN, React, Next.js, TypeScript, APIs, and AI engineering.",
  path: "/about",
});

export default function AboutPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createWebPageSchema({
        name: "About Rajesh Sarkar",
        description:
          "Background, engineering approach, and technical focus of Rajesh Sarkar, Full Stack Software Engineer.",
        path: "/about",
      }),
      createBreadcrumbList("About", "/about"),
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
          <p className="section-kicker">About</p>
          <h1 className="section-title">About Rajesh Sarkar</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text2)]">
            Rajesh Sarkar is a Full Stack Software Engineer in Mohali, India,
            building web applications with the MERN stack, Next.js, TypeScript,
            and practical AI integrations.
          </p>
        </header>
        <AboutSection />
        <SocialProfilesSection />
      </main>
      <Footer />
    </>
  );
}
