import { Github, Linkedin } from "lucide-react";
import { ArrowUpRight } from "@untitledui/icons/ArrowUpRight";
import { Download01 } from "@untitledui/icons/Download01";
import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";
import { Sparkles } from "lucide-react";
import { chips, skills } from "@/data/portfolio";

const HERO_CAPABILITIES = [
  "MERN stack",
  "React.js & Next.js",
  "TypeScript & JavaScript",
  "Node.js & Express.js",
  "MongoDB · PostgreSQL · MySQL",
  "REST APIs · System architecture",
  "AI & generative AI integration",
];

interface OrbitBadge {
  label: string;
  icon: IconType | LucideIcon;
  color: string;
  angle: number;
}

interface OrbitRing {
  size: number;
  duration: number;
  reverse?: boolean;
  badges: OrbitBadge[];
}

const normalizeName = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");
const shortOrbitLabels: Record<string, string> = {
  "AWS (EC2, S3, Lambda)": "AWS",
  "ChatGPT (GPT-5.5)": "ChatGPT",
  "CI/CD Pipelines": "CI/CD",
  "Linux / Bash": "Linux",
  "Git / GitHub": "GitHub",
  "SEO Optimization": "SEO",
  "Performance Tuning": "Performance",
  "Jest / Testing": "Testing",
  "OpenAI APIs": "OpenAI",
  "Gemini APIs": "Gemini",
  "React.js": "React",
  "Next.js": "Next.js",
  "TypeScript": "TypeScript",
  "Node.js": "Node.js",
  "Express.js": "Express",
  "MongoDB": "MongoDB",
  "PostgreSQL": "Postgres",
  "MySQL": "MySQL",
  "REST APIs": "REST",
};

const uniqueSkills = [...skills, ...chips].filter((skill, index, inventory) =>
  inventory.findIndex((item) => normalizeName(item.name) === normalizeName(skill.name)) === index
);

const ringConfig = [
  { size: 100, duration: 100 },
  { size: 82, duration: 80 },
  { size: 64, duration: 65, reverse: true },
];

const badgesByRing = ringConfig.map((_, ringIndex) =>
  uniqueSkills.filter((__, skillIndex) => skillIndex % ringConfig.length === ringIndex)
);
const ORBIT_RINGS: OrbitRing[] = ringConfig.map((ring, ringIndex) => ({
  ...ring,
  badges: badgesByRing[ringIndex].map((skill, badgeIndex) => ({
    label: shortOrbitLabels[skill.name] ?? skill.name,
    icon: skill.icon ?? Sparkles,
    color: skill.color ?? "#a1a1aa",
    angle: -90 + (360 * badgeIndex) / badgesByRing[ringIndex].length,
  })),
}));

const OrbitVisual = () => (
  <div
    className="cw-root relative aspect-square w-full"
    style={{ containerType: "inline-size" }}
    role="img"
    aria-label="Orbit of technologies including React, Next.js, TypeScript, Node.js, databases, APIs, and AI integrations."
  >
    <style>{`
      @keyframes cw-spin { to { transform: rotate(360deg); } }
      @keyframes cw-spin-rev { to { transform: rotate(-360deg); } }
      .cw-root:hover .cw-ring, .cw-root:hover .cw-counter,
      .cw-root:focus-within .cw-ring, .cw-root:focus-within .cw-counter { animation-play-state: paused; }
      @media (prefers-reduced-motion: reduce) {
        .cw-ring, .cw-counter, .reveal-item { animation: none !important; opacity: 1; transform: none; }
      }
    `}</style>
    <div aria-hidden="true" className="absolute inset-0">
      {ORBIT_RINGS.map((ring, ringIndex) => (
        <div key={ringIndex} className="absolute inset-0 flex items-center justify-center">
          <div className="relative" style={{ width: `${ring.size}%`, height: `${ring.size}%` }}>
            <div className="absolute inset-0 rounded-full border border-dashed border-[var(--border2)]" />
            <div className="cw-ring absolute inset-0" style={{ animation: `${ring.reverse ? "cw-spin-rev" : "cw-spin"} ${ring.duration}s linear infinite` }}>
              {ring.badges.map((badge) => {
                const rad = (badge.angle * Math.PI) / 180;
                const BadgeIcon = badge.icon;
                const left = (50 + 50 * Math.cos(rad)).toFixed(4);
                const top = (50 + 50 * Math.sin(rad)).toFixed(4);
                return (
                  <div
                    key={badge.label}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${left}%`, top: `${top}%` }}
                  >
                    <div className="cw-counter" style={{ animation: `${ring.reverse ? "cw-spin" : "cw-spin-rev"} ${ring.duration}s linear infinite` }}>
                      <span className="flex items-center whitespace-nowrap rounded-full border border-[var(--border2)] bg-[var(--bg2)]/95 px-[0.8em] py-[0.45em] font-mono text-[var(--text2)] shadow-[0_8px_24px_rgba(0,0,0,.24)] backdrop-blur" style={{ fontSize: "clamp(8px, 2.25cqw, 12px)", gap: "0.45em" }}>
                        <span aria-hidden="true" className="flex items-center justify-center" style={{ width: "1.15em", height: "1.15em", color: badge.color }}>
                          <BadgeIcon className="h-full w-full" />
                        </span>
                        {badge.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ))}
    </div>

    <div className="absolute left-1/2 top-1/2 z-10 w-[54%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/10 bg-[#101019]/95 shadow-[0_24px_80px_rgba(0,0,0,.55)] backdrop-blur-xl">
      <div className="flex h-8 items-center justify-between border-b border-white/[0.07] px-3">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
        </div>
        <span className="font-mono text-[9px] tracking-wide text-white/35">ENGINEERING</span>
      </div>
      <div className="p-[clamp(0.75rem,3cqw,1.25rem)] font-mono text-[var(--text2)]" style={{ fontSize: "clamp(9px, 2.2cqw, 12px)", lineHeight: 1.8 }}>
        <p><span className="text-[#a78bfa]">const</span> engineer = {"{"}</p>
        <p className="pl-3">focus: <span className="text-[#7dd3fc]">&quot;Full stack&quot;</span>,</p>
        <p className="pl-3">builds: <span className="text-[#86efac]">[&quot;web&quot;, &quot;AI&quot;]</span>,</p>
        <p>{"};"}</p>
      </div>
    </div>
  </div>
);

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="hero" className="relative isolate flex min-h-[calc(100svh-64px)] items-center overflow-hidden bg-[var(--bg)] pt-28 pb-14 sm:pt-32 lg:pt-20">
      <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-25" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-44 top-0 h-[34rem] w-[34rem] rounded-full bg-[var(--accent)]/[0.12] blur-[150px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-72 left-[-12rem] h-[32rem] w-[32rem] rounded-full bg-[#38bdf8]/[0.06] blur-[140px]" />

      <div className="c-container relative z-10 w-full">
        <div className="grid items-center gap-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(320px,.92fr)] lg:gap-8 xl:gap-14">
          <div className="relative z-10 max-w-3xl">
            <div className="reveal-item mb-7 inline-flex items-center gap-2.5 rounded-full border border-[var(--border2)] bg-white/[0.025] px-3.5 py-2" style={{ "--delay": "0.04s" } as CSSProperties}>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--green)] opacity-50 motion-reduce:animate-none" />
                <span className="relative h-2 w-2 rounded-full bg-[var(--green)]" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--text2)] sm:text-[11px]">Mohali, Punjab, India <span className="px-1 text-[var(--text3)]">/</span> Available for opportunities</span>
            </div>

            <p className="reveal-item mb-3 font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[var(--accent2)] sm:text-xs" style={{ "--delay": "0.1s" } as CSSProperties}>
              Full stack engineering
            </p>
            <h1
              className="reveal-item max-w-4xl font-syne text-[clamp(2.85rem,8.2vw,6.4rem)] font-bold leading-[0.98] tracking-[-0.065em] text-[var(--text)]"
              style={{ "--delay": "0.16s" } as CSSProperties}
            >
              Rajesh Sarkar
            </h1>

            <h2 className="reveal-item mt-4 font-syne text-[clamp(1.35rem,3.2vw,2.25rem)] font-semibold leading-tight tracking-[-0.04em] text-[var(--text2)]" style={{ "--delay": "0.22s" } as CSSProperties}>
              Full Stack <span className="bg-gradient-to-r from-[#a78bfa] to-[#67e8f9] bg-clip-text text-transparent">Software Engineer</span>
            </h2>

            <p className="reveal-item mt-5 max-w-2xl text-base leading-7 text-[var(--text2)] sm:text-lg sm:leading-8" style={{ "--delay": "0.28s" } as CSSProperties}>
              Engineering intelligent, scalable, and high-performance digital products.
            </p>
            <p className="reveal-item mt-2 max-w-2xl text-sm leading-6 text-[var(--text3)] sm:text-[15px]" style={{ "--delay": "0.32s" } as CSSProperties}>
              From modern interfaces to resilient APIs and AI-powered solutions, I build thoughtful software for real-world needs.
            </p>

            <div className="reveal-item mt-6 flex max-w-2xl flex-wrap gap-2" style={{ "--delay": "0.36s" } as CSSProperties} aria-label="Core engineering expertise">
              {HERO_CAPABILITIES.map((capability) => (
                <span key={capability} className="rounded-full border border-[var(--border)] bg-white/[0.025] px-3 py-1.5 text-xs font-medium text-[var(--text2)] sm:text-[13px]">
                  {capability}
                </span>
              ))}
            </div>

            <div className="reveal-item mt-8 flex flex-wrap items-center gap-3" style={{ "--delay": "0.42s" } as CSSProperties}>
              <button type="button" onClick={() => scrollTo("#projects")} className="c-btn-primary group">
                Explore My Work
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
              <a href="/cv/Rajesh_Sarkar_CV.pdf" download className="c-btn-secondary">
                <Download01 className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
              <a href="https://github.com/rajeshsarkar95" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)" className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border2)] bg-white/[0.025] text-[var(--text2)] transition hover:border-[var(--accent)] hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="https://linkedin.com/in/rajesh-sarkar-9777b030" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)" className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border2)] bg-white/[0.025] text-[var(--text2)] transition hover:border-[var(--accent)] hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="reveal-item mx-auto w-full max-w-[390px] lg:max-w-[440px]" style={{ "--delay": "0.25s" } as CSSProperties}>
            <OrbitVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
