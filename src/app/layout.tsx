import type { Metadata } from "next";
import localFont from "next/font/local";
import Navbar from "@/components/layout/Navbar";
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

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rajesh Sarkar | Full Stack Developer in Mohali",
  description:
    "Rajesh Sarkar, Full Stack Developer in Mohali, Punjab, India, building applications with MERN, Next.js, and TypeScript.",
  verification: googleVerification ? { google: googleVerification } : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body className={`${syne.variable} ${dmSans.variable} ${jetBrainsMono.variable} ${roboto.variable}`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
