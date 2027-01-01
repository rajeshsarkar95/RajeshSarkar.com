import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import { experiences } from "@/data/portfolio";
import {
  createBreadcrumbList,
  createPageMetadata,
  createWebPageSchema,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Experience | Rajesh Sarkar Software Engineer",
  description:
    "Review the professional experience of Rajesh Sarkar, a Full Stack Software Engineer working across product development, APIs, and web applications.",
  path: "/experience",
});

export default function ExperiencePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createWebPageSchema({
        name: "Professional Experience | Rajesh Sarkar",
        description:
          "Professional roles and engineering experience of Rajesh Sarkar.",
        path: "/experience",
      }),
      createBreadcrumbList("Experience", "/experience"),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <main id="main-content">
        <header className="c-container pb-8 pt-28 sm:pt-32">
          <p className="section-kicker">Professional journey</p>
          <h1 className="section-title">Experience</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text2)]">
            Rajesh Sarkar&apos;s software engineering experience spans full
            stack product work, frontend development, APIs, and responsive
            applications.
          </p>
        </header>
        <section className="c-section overflow-hidden border-y border-[var(--border)] bg-[var(--bg)]" aria-labelledby="experience-heading">
          <div className="c-container">
            <h2 id="experience-heading" className="sr-only">Professional experience</h2>
            <ol className="relative">
              {experiences.map((experience) => (
                <li key={experience.id} className="grid gap-4 border-b border-[var(--border)] py-8 last:border-b-0 md:grid-cols-[190px_minmax(0,1fr)] md:gap-8">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent2)]">{experience.period}</p>
                    {experience.duration && <p className="mt-1 text-xs text-[var(--text3)]">{experience.duration}</p>}
                    {experience.location && <p className="mt-2 text-xs leading-5 text-[var(--text3)]">{experience.location}</p>}
                  </div>
                  <article>
                    <h3 className="font-syne text-xl font-bold text-[var(--text)]">{experience.role}</h3>
                    <p className="mt-1 text-sm font-medium text-[var(--text2)]">
                      {experience.company}{experience.employmentType ? ` · ${experience.employmentType}` : ""}
                    </p>
                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {experience.points.map((point) => (
                        <li key={point} className="flex gap-2 text-sm leading-6 text-[var(--text2)]">
                          <span aria-hidden="true" className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
