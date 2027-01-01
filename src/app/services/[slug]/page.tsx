import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/layout/Footer";
import { createWhatsAppInquiryUrl } from "@/lib/contact";
import { SERVICE_PAGES } from "@/data/services";
import { projects } from "@/data/portfolio";
import {
  createBreadcrumbList,
  createPageMetadata,
  createWebPageSchema,
  serializeJsonLd,
  siteUrl,
} from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map(({ slug }) => ({ slug }));
}

function getService(slug: string) {
  return SERVICE_PAGES.find((service) => service.slug === slug);
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = getService(params.slug);
  if (!service) {
    return {
      title: "Service not found | Rajesh Sarkar",
      robots: { index: false, follow: false },
    };
  }

  return createPageMetadata({
    title:
      service.slug === "software-development"
        ? "Custom Software Development Services | Rajesh Sarkar"
        : `${service.title} | Rajesh Sarkar`,
    description: service.description,
    path: `/services/${service.slug}`,
  });
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getService(params.slug);
  if (!service) notFound();

  const serviceSchema = {
    "@type": "Service",
    "@id": `${siteUrl}/services/${service.slug}#service`,
    name: service.title,
    description: service.description,
    serviceType: service.title,
    url: `${siteUrl}/services/${service.slug}`,
    provider: { "@id": `${siteUrl}/#person` },
    areaServed: ["India", "Remote international clients"],
  };
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createWebPageSchema({
        name: `${service.title} | Rajesh Sarkar`,
        description: service.description,
        path: `/services/${service.slug}`,
      }),
      createBreadcrumbList(service.cardTitle, `/services/${service.slug}`),
      serviceSchema,
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/services/${service.slug}#faq`,
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
  const relatedProjects = service.projectIds
    .map((projectId) => projects.find((project) => project.id === projectId))
    .filter((project) => project !== undefined);
  const relatedServices = SERVICE_PAGES.filter(
    (item) => item.slug !== service.slug
  ).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <main id="main-content">
        <section className="relative overflow-hidden bg-[var(--bg)] pb-14 pt-28 sm:pb-20 sm:pt-36">
          <div className="c-container relative">
            <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[var(--text3)]">
              <Link href="/" className="transition hover:text-[var(--text)]">Home</Link>
              <span className="px-2" aria-hidden="true">/</span>
              <Link href="/services" className="transition hover:text-[var(--text)]">Services</Link>
              <span className="px-2" aria-hidden="true">/</span>
              <span aria-current="page" className="text-[var(--text2)]">{service.cardTitle}</span>
            </nav>
            <p className="section-kicker">Rajesh Sarkar · Full Stack Software Engineer</p>
            <h1 className="max-w-4xl font-syne text-[clamp(2.6rem,7vw,5rem)] font-bold leading-[1.03] tracking-[-0.05em] text-[var(--text)]">
              {service.title}
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-7 text-[var(--text2)] sm:text-lg sm:leading-8">
              {service.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/contact?service=${encodeURIComponent(service.formService)}#contact`}
                className="c-btn-primary"
              >
                Request a project estimate
              </Link>
              <a
                href={createWhatsAppInquiryUrl(service.formService)}
                target="_blank"
                rel="noopener noreferrer"
                className="c-btn-secondary"
              >
                Discuss on WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="c-section bg-[var(--bg2)]" aria-labelledby="approach-heading">
          <div className="c-container grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(260px,.7fr)]">
            <div className="space-y-8">
              <h2 id="approach-heading" className="section-title">A considered approach</h2>
              {service.sections.map((section) => (
                <article key={section.title}>
                  <h3 className="font-syne text-xl font-bold text-[var(--text)]">{section.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--text2)]">{section.body}</p>
                </article>
              ))}
            </div>
            <aside className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 sm:p-6">
              <h2 className="font-syne text-xl font-bold text-[var(--text)]">What the work can include</h2>
              <ul className="mt-5 space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3 text-sm leading-6 text-[var(--text2)]">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent2)]" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="c-section bg-[var(--bg)]" aria-labelledby="technology-heading">
          <div className="c-container">
            <p className="section-kicker">Implementation options</p>
            <h2 id="technology-heading" className="section-title">Relevant technologies</h2>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${service.cardTitle} technologies`}>
              {service.technologies.map((technology) => (
                <li key={technology} className="rounded-full border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-sm text-[var(--text2)]">
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {relatedProjects.length > 0 && (
          <section className="c-section border-y border-[var(--border)] bg-[var(--bg2)]" aria-labelledby="work-heading">
            <div className="c-container">
              <p className="section-kicker">Relevant portfolio work</p>
              <h2 id="work-heading" className="section-title">Examples related to this service</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {relatedProjects.map((project) => (
                  <li key={project.id} id={`project-${project.id}`} className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5">
                    <h3 className="font-syne text-lg font-bold text-[var(--text)]">{project.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--text2)]">{project.desc}</p>
                    <Link
                      href={`/projects#project-${project.id}`}
                      className="mt-4 inline-flex text-sm text-[var(--accent2)] underline underline-offset-4"
                    >
                      View project details
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="c-section bg-[var(--bg)]" aria-labelledby="service-process-heading">
          <div className="c-container">
            <p className="section-kicker">Project process</p>
            <h2 id="service-process-heading" className="section-title">From first conversation to release</h2>
            <ol className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {service.process.map((step, index) => (
                <li key={step.title} className="rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-5">
                  <p className="font-mono text-xs text-[var(--accent2)]">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-syne font-bold text-[var(--text)]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--text2)]">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="c-section bg-[var(--bg2)]" aria-labelledby="service-faq-heading">
          <div className="c-container max-w-4xl">
            <p className="section-kicker">Frequently asked questions</p>
            <h2 id="service-faq-heading" className="section-title">About {service.cardTitle.toLowerCase()}</h2>
            <div className="mt-7 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {service.faqs.map((faq) => (
                <details key={faq.question} className="py-5">
                  <summary className="cursor-pointer font-syne font-semibold text-[var(--text)]">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-[var(--text2)]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="c-section bg-[var(--bg)]" aria-labelledby="next-heading">
          <div className="c-container">
            <p className="section-kicker">Related capabilities</p>
            <h2 id="next-heading" className="section-title">Explore related services</h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {relatedServices.map((related) => (
                <li key={related.slug}>
                  <Link
                    href={`/services/${related.slug}`}
                    className="inline-flex rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--text2)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
                  >
                    {related.cardTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="inline-flex rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--text2)] transition hover:border-[var(--accent)] hover:text-[var(--text)]">
                  All services
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <section className="c-section border-t border-[var(--border)] bg-[var(--bg2)]" aria-label="Project inquiry">
          <div className="c-container flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-syne text-2xl font-bold text-[var(--text)]">Have a project in mind?</h2>
              <p className="mt-2 text-sm text-[var(--text2)]">Share the context and get a practical next step.</p>
            </div>
            <Link
              href={`/contact?service=${encodeURIComponent(service.formService)}#contact`}
              className="c-btn-primary shrink-0"
            >
              Get a free consultation
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
