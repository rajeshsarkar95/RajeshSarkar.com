import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import ContactPageContent from "@/components/pages/ContactPageContent";
import { createBreadcrumbList, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Rajesh Sarkar | Full Stack Developer",
  description:
    "Contact Rajesh Sarkar in Mohali, Punjab, India, about full stack development, MERN applications, Next.js, or AI integrations.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumb = createBreadcrumbList("Contact", "/contact");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c"),
        }}
      />
      <main id="main-content">
        <ContactPageContent />
      </main>
      <Footer />
    </>
  );
}
