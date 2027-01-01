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
  title: "Contact Rajesh Sarkar | Software Engineer",
  description:
    "Contact Rajesh Sarkar, Full Stack Software Engineer in India, about web development, MERN applications, Next.js, TypeScript, or AI engineering.",
  path: "/contact",
});

export default function ContactPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createWebPageSchema({
        name: "Contact Rajesh Sarkar",
        description:
          "Contact Rajesh Sarkar about software engineering and web development.",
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
