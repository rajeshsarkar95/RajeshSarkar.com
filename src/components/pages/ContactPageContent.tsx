import { PERSONAL_PROFILE } from "@/data/profile";
import ContactSection from "@/components/sections/ContactSection";

const OPPORTUNITY_AREAS = [
  "Full-time software engineering roles",
  "Freelance development projects",
  "SaaS product collaborations",
  "AI-powered application development",
  "Technical partnerships",
];

const CONTACT_FAQS = [
  {
    question: "What kind of projects do you work on?",
    answer:
      "I work on full-stack websites, custom web applications, SaaS products, APIs, and AI-integrated applications. We can use the project inquiry form to discuss scope and fit.",
  },
  {
    question: "Are you available for freelance projects?",
    answer:
      "I’m open to discussing freelance development work. Share the goals, expected timeline, and any constraints so I can assess whether the project is a good fit.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "I’m open to remote conversations with clients in other countries. Project scope, schedules, and communication expectations can be agreed during an initial discussion.",
  },
  {
    question: "What technologies do you specialize in?",
    answer:
      "My focus includes React, Next.js, TypeScript, Node.js, Express.js, MongoDB, PostgreSQL, and practical AI integrations.",
  },
  {
    question: "How can someone start a project with you?",
    answer:
      "Use the form above with a short description of what you want to build, the intended users, and your preferred timeline. I’ll follow up by email.",
  },
];

export default function ContactPageContent() {
  return (
    <>
      <header className="c-container pb-12 pt-28 sm:pb-16 sm:pt-36">
        <div className="grid items-end gap-10 border-b border-[var(--border)] pb-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.6fr)] lg:gap-14">
          <div className="min-w-0">
            <p className="section-kicker">Contact</p>
            <p className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg2)] px-3 text-xs font-medium text-[var(--text2)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--green)]"
              />
              Currently open to opportunities
            </p>
            <h1 className="mt-5 max-w-4xl break-words font-syne text-[clamp(2.5rem,7.5vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.04em] text-[var(--text)]">
              Let&apos;s Build Something Great Together.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--text2)] sm:text-lg sm:leading-8">
              Have an idea, a project, or an opportunity in mind? I&apos;m always
              open to meaningful conversations, exciting collaborations, and
              building impactful digital experiences.
            </p>
            <p className="mt-3 text-sm leading-6 text-[var(--text3)]">
              I&apos;m {PERSONAL_PROFILE.name}, a {PERSONAL_PROFILE.title} focused
              on thoughtful web products and practical AI integrations.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-white hover:bg-[var(--accent2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Start a conversation
              </a>
              <a
                href={`mailto:${PERSONAL_PROFILE.email}`}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--border2)] px-5 text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Email me directly
              </a>
            </div>
          </div>

          <aside className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--bg2)] p-5 sm:p-6">
            <p className="section-kicker">A useful first message</p>
            <p className="text-base font-semibold leading-6 text-[var(--text)]">
              A few details help me understand what would move your project
              forward.
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-[var(--text2)]">
              <li className="flex gap-3">
                <span className="font-mono text-xs text-[var(--accent2)]">01</span>
                What you&apos;re building and who it&apos;s for
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs text-[var(--accent2)]">02</span>
                The main challenge or outcome you have in mind
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs text-[var(--accent2)]">03</span>
                Your preferred timing or budget, if known
              </li>
            </ul>
          </aside>
        </div>
      </header>

      <ContactSection />

      <section
        aria-labelledby="availability-heading"
        className="c-container py-14 lg:py-20"
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div>
            <p className="section-kicker">Availability</p>
            <h2
              id="availability-heading"
              className="font-syne text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl"
            >
              Currently Open to Opportunities
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--text2)]">
              I&apos;m open to conversations about engineering roles, product
              development, and technical collaborations. Scope and availability
              are discussed case by case.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {OPPORTUNITY_AREAS.map((area) => (
              <li
                key={area}
                className="flex min-h-14 items-center rounded-xl border border-[var(--border)] bg-[var(--bg2)] px-4 py-3 text-sm font-medium text-[var(--text)]"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="contact-faq-heading"
        className="c-container pb-16 pt-4 lg:pb-24"
      >
        <div className="grid gap-8 border-t border-[var(--border)] pt-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div>
            <p className="section-kicker">Common questions</p>
            <h2
              id="contact-faq-heading"
              className="font-syne text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl"
            >
              Before we talk
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-[var(--text2)]">
              A few quick answers about projects, collaboration, and getting
              started.
            </p>
          </div>
          <div>
            {CONTACT_FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group border-b border-[var(--border)] py-4"
              >
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-semibold text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-normal text-[var(--accent2)] group-open:hidden"
                  >
                    +
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden shrink-0 font-normal text-[var(--accent2)] group-open:inline"
                  >
                    -
                  </span>
                </summary>
                <p className="max-w-2xl pb-2 pr-8 pt-2 text-sm leading-7 text-[var(--text2)]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
