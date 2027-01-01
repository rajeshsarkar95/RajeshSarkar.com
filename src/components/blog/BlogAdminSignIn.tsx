"use client";

import { signIn } from "next-auth/react";

export default function BlogAdminSignIn() {
  return (
    <main className="blog-static c-container flex min-h-screen items-center justify-center px-5 py-24">
      <section className="w-full max-w-lg rounded-3xl border border-[var(--border)] bg-[var(--bg2)] p-8 text-center sm:p-10">
        <p className="section-kicker">Protected publishing workspace</p>
        <h1 className="section-title mt-3">Blog editor sign in</h1>
        <p className="mt-4 text-sm leading-6 text-[var(--text2)]">
          Access is restricted to the GitHub account configured for the blog
          editor.
        </p>
        <button
          type="button"
          onClick={() => signIn("github", { callbackUrl: "/admin/blog" })}
          className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-white hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          Continue with GitHub
        </button>
      </section>
    </main>
  );
}
