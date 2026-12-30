import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | Rajesh Sarkar",
  description: "The page you requested could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="main-content" className="c-container min-h-screen pt-32 pb-16">
      <h1 className="font-syne text-4xl font-bold text-[var(--text)]">Page not found</h1>
      <p className="mt-4 text-[var(--text2)]">The page you requested does not exist.</p>
      <Link href="/" className="mt-6 inline-block text-[var(--accent2)] underline">
        Return to Rajesh Sarkar&apos;s portfolio
      </Link>
    </main>
  );
}
