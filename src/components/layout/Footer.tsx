"use client";

import Link from "next/link";
import { Github, Globe, Linkedin, Mail, Phone, Twitter } from "lucide-react";
import { PERSONAL_PROFILE, PROFILE_LINK_LIST } from "@/data/profile";

const PROFILE_ICONS = {
  linkedin: Linkedin,
  github: Github,
  x: Twitter,
  portfolio: Globe,
};

export default function Footer() {
  return (
    <footer role="contentinfo" className="relative z-10 border-t border-[var(--border)] bg-[var(--bg)] py-8">
      <div className="c-container">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="font-syne text-2xl font-bold">Rajesh Sarkar<span className="text-[var(--accent)]">.</span></p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--text2)]">
              Full Stack Software Engineer building reliable, maintainable web applications.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[var(--text2)]">
              <a
                href={`mailto:${PERSONAL_PROFILE.email}`}
                className="inline-flex min-h-9 items-center gap-2 hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <Mail size={15} aria-hidden="true" />
                {PERSONAL_PROFILE.email}
              </a>
              <a
                href={`tel:${PERSONAL_PROFILE.phone.e164}`}
                className="inline-flex min-h-9 items-center gap-2 hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <Phone size={15} aria-hidden="true" />
                {PERSONAL_PROFILE.phone.display}
              </a>
            </div>
            <p className="mt-5 text-xs text-[var(--text3)]">© 2027 Rajesh Sarkar</p>
          </div>
          <div className="flex flex-col gap-5">
            <nav aria-label="Portfolio pages" className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[var(--text2)]">
              {[
                ["About", "/about"],
                ["Projects", "/projects"],
                ["Experience", "/experience"],
                ["Skills", "/skills"],
                ["Blog", "/blog"],
                ["Contact", "/contact"],
                ["Services", "/services"],
              ].map(([label, href]) => (
                <Link key={href} href={href} className="transition hover:text-[var(--text)]">
                  {label}
                </Link>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("analytics-consent-open"))}
              className="self-start text-xs text-[var(--text3)] underline underline-offset-4 hover:text-[var(--text)]"
            >
              Privacy choices
            </button>
            <nav aria-label="Professional profiles" className="flex flex-wrap items-center gap-2">
              {PROFILE_LINK_LIST.map((profile) => {
                const Icon = PROFILE_ICONS[profile.id];
                return (
                  <a
                    key={profile.id}
                    href={profile.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label={`Open ${profile.label} in a new tab`}
                    className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] text-[var(--text2)] hover:border-[var(--accent)] hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <Icon size={17} aria-hidden="true" />
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="ml-2 h-10 rounded-full border border-[var(--border)] px-4 text-xs font-semibold text-[var(--text2)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                Back to top ↑
              </button>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
