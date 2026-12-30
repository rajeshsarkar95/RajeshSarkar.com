import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import AboutSection from "@/components/sections/AboutSection";
import { createBreadcrumbList, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Rajesh Sarkar | Full Stack Developer",
  description:
    "Learn about Rajesh Sarkar, a full stack developer in Mohali, Punjab, focused on MERN, Next.js, reliable APIs, and thoughtful software.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumb = createBreadcrumbList("About", "/about");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c"),
        }}
      />
      <main id="main-content">
        <header className="c-container pb-8 pt-28 sm:pt-32">
          <p className="section-kicker">About</p>
          <h1 className="section-title">About Rajesh Sarkar</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text2)]">
            Full stack developer based in Mohali, Punjab, India, building web
            applications with the MERN stack, Next.js, and TypeScript.
          </p>
        </header>
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}
