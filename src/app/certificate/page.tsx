import type { Metadata } from "next";
import Certificates from "@/components/Certificates/Certificates";
import {
  createBreadcrumbList,
  createPageMetadata,
  createWebPageSchema,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Certificates | Rajesh Sarkar",
  description:
    "View Rajesh Sarkar's certificates and professional credentials in software development.",
  path: "/certificate",
});

export default function CertificatePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createWebPageSchema({
        name: "Certificates | Rajesh Sarkar",
        description:
          "Software development certificates and professional credentials listed by Rajesh Sarkar.",
        path: "/certificate",
      }),
      createBreadcrumbList("Certificates", "/certificate"),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <Certificates />
    </>
  );
}
