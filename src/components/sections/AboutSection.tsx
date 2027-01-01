import Image from "next/image";

const PRINCIPLES = ["Clean architecture", "Performance first", "User focused", "Continuous learning"];

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="c-section bg-[var(--bg2)]">
      <div className="c-container">
        <div className="mb-10 border-b border-[var(--border)] pb-7">
          <p className="section-kicker">About</p>
          <h2 id="about-heading" className="section-title">Engineering with purpose.</h2>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(260px,.72fr)_minmax(0,1.28fr)] lg:gap-16">
          <div className="reveal">
            <div className="relative aspect-[4/5] max-w-md overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              <Image src="/profile/profile.png" alt="Rajesh Sarkar, Full Stack Software Engineer" fill sizes="(max-width: 1024px) 80vw, 32vw" className="object-cover" priority />
              <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-black/50 px-5 py-4 backdrop-blur-md">
                <p className="font-syne text-sm font-bold text-white">Rajesh Sarkar</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/70">Full Stack Developer</p>
              </div>
            </div>
          </div>

          <div className="reveal reveal-d2">
            <p className="max-w-3xl font-syne text-2xl leading-[1.25] font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
              I build the systems behind useful digital products—from intuitive interfaces to dependable APIs and data models.
            </p>
            <div className="mt-7 max-w-3xl space-y-5 text-[15px] leading-7 text-[var(--text2)]">
              <p>
                My work spans React and Next.js applications, Node.js services, MongoDB-backed products, and real-time features. I care about maintainable architecture, performance, and turning complex requirements into clear, accessible experiences.
              </p>
              <p>
                I am also expanding my practice around AI engineering—API integration, generative AI workflows, retrieval-augmented generation, and agent-oriented applications—with the goal of making emerging technology practical and reliable.
              </p>
            </div>

            <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
              {PRINCIPLES.map((principle) => (
                <div key={principle} className="flex items-center gap-3 bg-[var(--bg2)] px-4 py-3.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  <span className="text-xs font-medium text-[var(--text2)]">{principle}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
