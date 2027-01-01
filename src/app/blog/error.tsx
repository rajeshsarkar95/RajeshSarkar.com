"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function BlogError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Blog publication failed to load.", error);
  }, [error]);

  return (
    <main
      id="main-content"
      className="blog-static c-container min-h-[70vh] py-28 sm:py-32"
    >
      <section
        role="alert"
        className="mx-auto max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--bg2)] p-6 text-center sm:p-10"
      >
        <p className="section-kicker">Publication unavailable</p>
        <h1 className="mt-3 font-syne text-2xl font-bold text-[var(--text)]">
          The articles could not be loaded.
        </h1>
        <p className="mt-3 text-sm leading-6 text-[var(--text2)]">
          Please try again. If the problem continues, the publication may be
          temporarily unavailable.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--accent)] px-4 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[var(--border2)] px-4 text-sm font-semibold text-[var(--text2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            Return home
          </Link>
        </div>
      </section>
    </main>
  );
}
