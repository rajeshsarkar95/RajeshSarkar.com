import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import ContactSection from "@/components/sections/ContactSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ServicesGrid from "@/components/service/servicesgrid";
import { createWhatsAppInquiryUrl } from "@/lib/contact";
import { SERVICE_PAGES } from "@/data/services";
import {
  createBreadcrumbList,
  createPageMetadata,
  createWebPageSchema,
  serializeJsonLd,
  siteUrl,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Software Development Services | Rajesh Sarkar",
  description:
    "Explore web, full-stack, custom software, SaaS, AI, education, e-commerce, and API development services from Rajesh Sarkar in India.",
  path: "/services",
});

const process = [
  {
    title: "Discovery",
    description:
      "Clarify the audience, business goal, current systems, constraints, and what success should look like.",
  },
  {
    title: "Scope",
    description:
      "Agree on priorities, deliverables, integrations, milestones, and open questions before implementation.",
  },
  {
    title: "Build",
    description:
      "Develop in reviewable increments, test key journeys, and keep decisions visible as the product takes shape.",
  },
  {
    title: "Launch",
    description:
      "Coordinate release checks and identify the next improvements from real product use.",
  },
];

const faqs = [
  {
    question: "What software development services do you offer?",
    answer:
      "The main focus is web development, full-stack applications, custom software, SaaS, AI integrations, school-focused software, e-commerce, and APIs. Project requirements determine the exact scope.",
  },
  {
    question: "Do you work with clients outside Mohali?",
    answer:
      "Remote enquiries are welcome from clients in India and internationally. Rajesh Sarkar is based in Mohali; no additional office locations are claimed.",
  },
  {
    question: "How do I request an estimate?",
    answer:
      "Share the goal, required features, current systems, timeline, and any budget range you are comfortable providing. An estimate follows an initial scope discussion.",
  },
  {
    question: "Do you guarantee search rankings or delivery dates?",
    answer:
      "No search ranking or traffic result is guaranteed. A delivery estimate depends on the agreed scope, integrations, and project constraints.",
  },
];

export default function ServicesPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createWebPageSchema({
        name: "Software Development Services | Rajesh Sarkar",
        description:
          "Web and software development services offered by Rajesh Sarkar.",
        path: "/services",
      }),
      createBreadcrumbList("Services", "/services"),
      ...SERVICE_PAGES.map((service) => ({
        "@type": "Service",
        "@id": `${siteUrl}/services/${service.slug}#service`,
        name: service.title,
        description: service.description,
        url: `${siteUrl}/services/${service.slug}`,
        provider: { "@id": `${siteUrl}/#person` },
        areaServed: ["India", "Remote international clients"],
      })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <main id="main-content">
        <section className="relative overflow-hidden bg-[var(--bg)] pb-16 pt-32 sm:pb-20 sm:pt-40">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 top-10 h-96 w-96 rounded-full bg-[var(--accent)]/10 blur-[130px]"
          />
          <div className="c-container relative">
            <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[var(--text3)]">
              <Link href="/" className="transition hover:text-[var(--text)]">Home</Link>
              <span className="px-2" aria-hidden="true">/</span>
              <span aria-current="page" className="text-[var(--text2)]">Services</span>
            </nav>
            <p className="section-kicker">Build the right thing, well</p>
            <h1 className="max-w-4xl font-syne text-[clamp(2.7rem,7vw,5.5rem)] font-bold leading-[1.02] tracking-[-0.055em] text-[var(--text)]">
              Software development services for real product needs.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--text2)] sm:text-lg sm:leading-8">
              Rajesh Sarkar is a Full Stack Software Engineer based in India,
              working on websites, web applications, APIs, and AI-enabled
              product features. Start with the problem and scope; choose the
              technology to fit.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact#contact" className="c-btn-primary">
                Discuss your project
              </Link>
              <a
                href={createWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="c-btn-secondary"
              >
                Contact on WhatsApp
              </a>
            </div>
            <p className="mt-4 text-xs text-[var(--text3)]">
              Remote project discussions welcome across India and
              internationally. Scope, estimates, and delivery plans are agreed
              before work begins.
            </p>
          </div>
        </section>

        <ServicesGrid
          title="Explore development services"
          subtitle="Choose a service to see its approach, capabilities, relevant work, and common project questions."
        />

        <section className="c-section bg-[var(--bg)]" aria-labelledby="stack-heading">
          <div className="c-container">
            <div className="mb-8 max-w-2xl">
              <p className="section-kicker">Technology</p>
              <h2 id="stack-heading" className="section-title">A practical modern stack</h2>
              <p className="mt-4 text-sm leading-7 text-[var(--text2)]">
                Technology choices follow the product requirements and the
                team&apos;s ability to operate what is built.
              </p>
            </div>
            <ul className="flex flex-wrap gap-2" aria-label="Technology stack">
              {["React.js", "Next.js", "Node.js", "Express.js", "TypeScript", "MongoDB", "MySQL", "REST APIs", "GraphQL", "Gemini API", "OpenAI API"].map((technology) => (
                <li key={technology} className="rounded-full border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-sm text-[var(--text2)]">
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ProjectsSection />

        <section className="c-section bg-[var(--bg)]" aria-labelledby="process-heading">
          <div className="c-container">
            <div className="mb-8 max-w-2xl">
              <p className="section-kicker">A clear path from idea to release</p>
              <h2 id="process-heading" className="section-title">How projects move forward</h2>
            </div>
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((step, index) => (
                <li key={step.title} className="rounded-2xl border border-[var(--border)] bg-[var(--bg2)] p-5">
                  <p className="font-mono text-xs text-[var(--accent2)]">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-4 font-syne text-lg font-bold text-[var(--text)]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--text2)]">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="c-section border-y border-[var(--border)] bg-[var(--bg2)]" aria-labelledby="why-heading">
          <div className="c-container grid gap-8 md:grid-cols-2 md:items-start">
            <div>
              <p className="section-kicker">A direct engineering partnership</p>
              <h2 id="why-heading" className="section-title">Work with Rajesh Sarkar</h2>
            </div>
            <div className="space-y-4 text-sm leading-7 text-[var(--text2)]">
              <p>
                Work directly with a Full Stack Software Engineer whose
                portfolio spans web interfaces, application APIs, data-backed
                tools, and AI integrations.
              </p>
              <p>
                Project scope, trade-offs, and open questions are discussed
                plainly. No fabricated client testimonials, rankings, or
                delivery guarantees are used to sell the work.
              </p>
              <Link href="/about" className="inline-flex text-[var(--accent2)] underline underline-offset-4">
                Learn more about Rajesh
              </Link>
            </div>
          </div>
        </section>

        <section className="c-section bg-[var(--bg)]" aria-labelledby="faq-heading">
          <div className="c-container max-w-4xl">
            <p className="section-kicker">Common questions</p>
            <h2 id="faq-heading" className="section-title">Before starting a project</h2>
            <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {faqs.map((faq) => (
                <details key={faq.question} className="py-5">
                  <summary className="cursor-pointer font-syne text-base font-semibold text-[var(--text)]">
                    {faq.question}
                  </summary>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--text2)]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
