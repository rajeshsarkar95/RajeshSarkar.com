import type { Metadata } from "next";
import localFont from "next/font/local";
import Navbar from "@/components/layout/Navbar";
import AnalyticsConsent from "@/components/analytics/AnalyticsConsent";
import { siteUrl } from "@/lib/seo";
import "@/styles/globals.css";

const syne = localFont({
  src: "./fonts/syne-latin.woff2",
  variable: "--font-syne",
  display: "swap",
});

const dmSans = localFont({
  src: [
    { path: "./fonts/dm-sans-latin.woff2", weight: "300 500", style: "normal" },
    { path: "./fonts/dm-sans-italic-latin.woff2", weight: "300 500", style: "italic" },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetBrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const roboto = localFont({
  src: [
    { path: "./fonts/roboto-latin.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/roboto-italic-latin.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rajesh Sarkar | Full Stack Software Engineer",
  description:
    "Official portfolio of Rajesh Sarkar, Full Stack Software Engineer in India, specializing in MERN, React.js, Next.js, Node.js, TypeScript, and AI engineering.",
  applicationName: "Rajesh Sarkar Portfolio",
  openGraph: {
    siteName: "Rajesh Sarkar",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  verification: {
    google: "AUrdh1nVWJuSZDHqR73M8aCM2LUisX5hlLrutms3qGY",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Rajesh Sarkar — Software Engineering Articles"
          href={`${siteUrl}/feed.xml`}
        />
      </head>
      <body className={`${syne.variable} ${dmSans.variable} ${jetBrainsMono.variable} ${roboto.variable}`}>
        <Navbar />
        {children}
        <AnalyticsConsent />
      </body>
    </html>
  );
}
