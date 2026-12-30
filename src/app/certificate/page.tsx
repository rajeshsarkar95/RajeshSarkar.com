import type { Metadata } from "next";
import Certificates from "@/components/Certificates/Certificates";
import { createBreadcrumbList, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Certificates | Rajesh Sarkar",
  description:
    "View Rajesh Sarkar's certificates and professional credentials in software development.",
  path: "/certificate",
});

export default function CertificatePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(createBreadcrumbList("Certificates", "/certificate")),
        }}
      />
      <Certificates />
    </>
  );
}
