"use client";

import { useState, useEffect, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { Menu01 } from "@untitledui/icons/Menu01";
import { Moon02 } from "@untitledui/icons/Moon02";
import { Sun } from "@untitledui/icons/Sun";
import { XClose } from "@untitledui/icons/XClose";
import { useTheme } from "@/hooks/useTheme";

type NavLink = {
  label: string;
  href: string;
};

const NAV_LINKS: NavLink[] = [
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
];

const PAGE_LINKS: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Music", href: "/music" },
  { label: "Gallery", href: "/gallery" },
  { label: "Certificates", href: "/certificate" },
];

function scrollToSection(href: string): void {
  const element = document.querySelector(href);
  element?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Navbar(): JSX.Element {
  const { isDark, toggleTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState("#about");

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);

    window.addEventListener("scroll", handler, { passive: true });
    handler();

    const sections = NAV_LINKS
      .map((link) => (link.href.startsWith("#") ? document.querySelector(link.href) : null))
      .filter((section): section is Element => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(`#${visible.target.id}`);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.05, 0.2, 0.5] }
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", handler);
      observer.disconnect();
    };
  }, []);

  const handleNav = useCallback((href: string): void => {
    setMenuOpen(false);
    if (href.startsWith("#")) {
      if (pathname === "/") {
        scrollToSection(href);
      } else {
        void router.push(`/${href}`);
      }
    } else {
      void router.push(href);
    }
  }, [pathname, router]);
  return (
    <>
      <nav
        role="navigation"
        aria-label="Main navigation"
        className={[
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-[var(--border)] bg-[var(--bg)]/88 shadow-[0_8px_32px_rgba(0,0,0,.08)] backdrop-blur-xl"
            : "bg-transparent",
        ].join(" ")}
      >
        <div className="c-container">
          <div className="flex h-16 items-center justify-between">
            <button
              onClick={() => (pathname === "/" ? scrollToSection("#hero") : void router.push("/"))}
              aria-label="Go to top"
              className="font-syne text-lg font-bold tracking-tight text-[var(--text)]"
            >
              Rajesh<span className="text-[var(--accent)]">.</span>
            </button>
            <ul className="hidden items-center gap-0.5 list-none lg:flex">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className={`relative rounded-full px-2 py-2 text-[12px] font-medium transition ${
                      activeSection === link.href ? "text-[var(--text)]" : "text-[var(--text2)] hover:text-[var(--text)]"
                    }`}
                  >
                    {link.label}
                    {activeSection === link.href && (
                      <span className="absolute inset-x-3 -bottom-0.5 h-px bg-[var(--accent)]" />
                    )}
                  </button>
                </li>
              ))}
              {PAGE_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className={`relative rounded-full px-2 py-2 text-[12px] font-medium transition ${
                      pathname === link.href ? "text-[var(--accent)]" : "text-[var(--text2)] hover:text-[var(--text)]"
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              <a
                href="/cv/Rajesh_Sarkar_CV.pdf"
                download
                className="hidden rounded-full border border-[var(--border2)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)] lg:inline-flex"
              >
                Resume
              </a>
              <button
                onClick={toggleTheme}
                aria-label={
                  isDark
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                }
                className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] text-[var(--text2)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                {isDark ? <Moon02 size={16} /> : <Sun size={16} />}
              </button>

              <button
                onClick={() => handleNav("#contact")}
                className="hidden rounded-full bg-[var(--text)] px-4 py-2 text-xs font-semibold text-[var(--bg)] transition hover:opacity-90 lg:block"
              >
                Let&apos;s talk
              </button>

              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] lg:hidden"
              >
                {menuOpen ? <XClose size={18} /> : <Menu01 size={18} />}
              </button>
            </div>
          </div>
        </div>
      </nav>
      {menuOpen && (
        <div
          role="navigation"
          aria-label="Mobile navigation"
          className="fixed top-16 left-0 right-0 z-40 bg-[var(--bg2)] border-b border-[var(--border)] backdrop-blur-xl lg:hidden"
        >
          <ul className="flex flex-col gap-1 p-3 list-none">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNav(link.href)}
                  className={`w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
                    activeSection === link.href ? "bg-[var(--surface)] text-[var(--text)]" : "text-[var(--text2)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
            {PAGE_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block rounded-lg border border-[var(--border)] px-4 py-3 text-sm font-medium ${
                    pathname === link.href ? "bg-[var(--surface)] text-[var(--accent)]" : "text-[var(--text2)]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}