import type { Metadata } from "next";
import HomePageContent from "@/components/pages/HomePageContent";
import { createPageMetadata, siteName, siteUrl, socialProfiles } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Rajesh Sarkar | Full Stack Developer in Mohali",
  description:
    "Rajesh Sarkar, Full Stack Developer in Mohali, Punjab, India, building applications with MERN, Next.js, and TypeScript.",
  path: "/",
});

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: "Rajesh Sarkar",
  url: siteUrl,
  jobTitle: "Full Stack Developer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mohali",
    addressRegion: "Punjab",
    addressCountry: "IN",
  },
  knowsAbout: ["MERN", "Next.js", "TypeScript"],
  sameAs: socialProfiles,
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: siteName,
  url: siteUrl,
  publisher: { "@id": `${siteUrl}/#person` },
};

const projects = {
  "@context": "https://schema.org",
  "@graph": ["EduManage", "Mentoxo", "UphaarBox"].map((name) => ({
    "@type": "CreativeWork",
    "@id": `${siteUrl}/#${name.toLowerCase()}`,
    name,
    creator: { "@id": `${siteUrl}/#person` },
  })),
};

function jsonLd(data: object) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      {jsonLd(person)}
      {jsonLd(website)}
      {jsonLd(projects)}
      <HomePageContent />
    </>
  );
}
