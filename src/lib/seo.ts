import type { Metadata } from "next";

export const siteUrl = "https://prorajeshsarkar.vercel.app";
export const siteName = "Rajesh Sarkar";
export const socialProfiles = [
  "https://github.com/rajeshsarkar95",
  "https://linkedin.com/in/rajesh-sarkar-9777b030",
  "https://x.com/Rajesh956875",
];

export const personSchema = {
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: "Rajesh Sarkar",
  url: siteUrl,
  jobTitle: "Full Stack Software Engineer",
  description:
    "Rajesh Sarkar is a Full Stack Software Engineer specializing in MERN stack, React.js, Next.js, Node.js, TypeScript, and AI engineering.",
  image: `${siteUrl}/profile/profile.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mohali",
    addressRegion: "Punjab",
    addressCountry: "IN",
  },
  knowsAbout: [
    "MERN stack",
    "React.js",
    "Next.js",
    "Node.js",
    "TypeScript",
    "AI engineering",
  ],
  sameAs: socialProfiles,
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: siteName,
  url: siteUrl,
  publisher: { "@id": `${siteUrl}/#person` },
  inLanguage: "en-IN",
};

export function createPageMetadata({
  title,
  description,
  path,
  robots,
}: {
  title: string;
  description: string;
  path: string;
  robots?: Metadata["robots"];
}): Metadata {
  const image = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: "Rajesh Sarkar — Full Stack Developer in Mohali, Punjab, India",
  };

  return {
    title,
    description,
    authors: [{ name: "Rajesh Sarkar", url: siteUrl }],
    creator: "Rajesh Sarkar",
    alternates: { canonical: path },
    ...(robots ? { robots } : {}),
    openGraph: {
      title,
      description,
      url: path,
      siteName,
      locale: "en_IN",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@Rajesh956875",
      images: [image.url],
    },
  };
}

export function createWebPageSchema({
  name,
  description,
  path,
  type = "WebPage",
}: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "ProfilePage";
}) {
  const url = `${siteUrl}${path}`;

  return {
    "@type": type,
    "@id": `${url}#webpage`,
    name,
    description,
    url,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#person` },
    ...(type === "ProfilePage"
      ? { mainEntity: { "@id": `${siteUrl}/#person` } }
      : {}),
  };
}

export function createBreadcrumbList(name: string, path: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: `${siteUrl}${path}`,
      },
    ],
  };
}

export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
