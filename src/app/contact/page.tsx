import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import ContactPageContent from "@/components/pages/ContactPageContent";
import {
  createBreadcrumbList,
  createPageMetadata,
  createWebPageSchema,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Rajesh Sarkar | Full Stack Software Engineer",
  description:
    "Start a project conversation with Rajesh Sarkar, Full Stack Software Engineer. Get in touch about web applications, SaaS products, and AI-powered development.",
  path: "/contact",
});

export default function ContactPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createWebPageSchema({
        name: "Contact Rajesh Sarkar",
        description:
          "Contact Rajesh Sarkar about software engineering, web applications, SaaS products, and AI-powered development.",
        path: "/contact",
      }),
      createBreadcrumbList("Contact", "/contact"),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <main id="main-content">
        <ContactPageContent />
      </main>
      <Footer />
    </>
  );
}
