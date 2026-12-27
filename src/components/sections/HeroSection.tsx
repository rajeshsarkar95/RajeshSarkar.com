import { Github, Linkedin } from "lucide-react";
import { ArrowUpRight } from "@untitledui/icons/ArrowUpRight";
import { Download01 } from "@untitledui/icons/Download01";
import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";
import { Sparkles } from "lucide-react";
import { chips, skills } from "@/data/portfolio";

const STATS = [
  { value: "2+", label: "Years experience" },
  { value: "6+", label: "Projects delivered" },
  { value: "15+", label: "Technologies" },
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
};

const uniqueSkills = [...skills, ...chips].filter((skill, index, inventory) =>
  inventory.findIndex((item) => normalizeName(item.name) === normalizeName(skill.name)) === index
);

const ringConfig = [
  { size: 100, duration: 90 },
  { size: 82, duration: 70 },
  { size: 64, duration: 55, reverse: true },
];

const badgesByRing = ringConfig.map((_, ringIndex)=>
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
  <div className="cw-root relative aspect-square w-full" style={{ containerType: "inline-size" }}>
    <style>{`
      @keyframes cw-spin { to { transform: rotate(360deg); } }
      @keyframes cw-spin-rev { to { transform: rotate(-360deg); } }
      .cw-ring { animation-play-state: running; }
      .cw-root:hover .cw-ring, .cw-root:hover .cw-counter { animation-play-state: paused; }
      @media (prefers-reduced-motion: reduce) {
        .cw-ring, .cw-counter { animation: none !important; }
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
                      <span className="flex items-center whitespace-nowrap rounded-[0.9em] border border-[var(--border2)] bg-[var(--bg2)]/90 px-2 py-1 font-mono text-[var(--text2)] backdrop-blur" style={{ fontSize: "1.7cqw", gap: "0.45em" }}>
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

    <div className="absolute left-1/2 top-1/2 z-10 w-[43%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[18px] border border-[var(--border2)] bg-[var(--bg2)] shadow-[0_24px_80px_rgba(0,0,0,.45)]">
      <div className="flex h-8 items-center gap-1.5 border-b border-[var(--border)] px-3">
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
      </div>
      <div className="p-3 font-mono text-[var(--text2)]" style={{ fontSize: "2.1cqw", lineHeight: 1.55 }}>
        <p><span className="text-[var(--accent2)]">const</span> dev = {"{"}</p>
        <p className="pl-3">name: <span className="text-[var(--green)]">&quot;Rajesh&quot;</span>,</p>
        <p className="pl-3">stack: <span className="text-[var(--accent3)]">&quot;MERN&quot;</span>,</p>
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
    <section id="hero" className="relative flex min-h-[720px] items-center overflow-hidden bg-[var(--bg)] pt-24 pb-14 lg:min-h-[calc(100vh-64px)] lg:pt-28">
      <div aria-hidden="true" className="absolute inset-0 opacity-40 hero-grid" />
      <div aria-hidden="true" className="absolute right-[-18%] top-[-30%] h-[620px] w-[620px] rounded-full bg-[var(--accent)]/[0.10] blur-[150px]" />

      <div className="c-container relative z-10 w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(380px,.72fr)] lg:gap-16">
          <div>
            <div className="reveal-item mb-6 flex items-center gap-3" style={{ "--delay": "0.05s" } as CSSProperties}>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--green)] opacity-70 motion-reduce:animate-none" />
                <span className="relative h-2 w-2 rounded-full bg-[var(--green)]" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text2)]">Available for opportunities · India / Remote</span>
            </div>

            <p className="reveal-item mb-4 text-sm font-medium text-[var(--accent2)]" style={{ "--delay": "0.12s" } as CSSProperties}>
              Hi, I&apos;m Rajesh Sarkar
            </p>
            <h1
              className="reveal-item max-w-5xl font-syne text-[clamp(3.2rem,7vw,6.8rem)] font-bold leading-[0.88] tracking-[-0.055em] text-[var(--text)]"
              style={{ "--delay": "0.18s" } as CSSProperties}
            >
              Building scalable digital experiences.
            </h1>

            <p className="reveal-item mt-7 max-w-2xl text-base leading-7 text-[var(--text2)] sm:text-lg" style={{ "--delay": "0.26s" } as CSSProperties}>
              Full Stack Developer · MERN · Next.js · AI Engineering
              <span className="mt-2 block text-sm leading-6 sm:text-base">
                I design and build reliable web applications and AI-powered products with thoughtful interfaces and production-minded architecture.
              </span>
            </p>

            <div className="reveal-item mt-8 flex flex-wrap items-center gap-3" style={{ "--delay": "0.34s" } as CSSProperties}>
              <button type="button" onClick={() => scrollTo("#projects")} className="c-btn-primary group">
                Explore my work
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
              <a href="/cv/Rajesh_Sarkar_CV.pdf" download className="c-btn-secondary">
                <Download01 className="h-4 w-4" />
                Download resume
              </a>
              <a href="https://github.com/rajeshsarkar95" target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border2)] text-[var(--text2)] transition hover:border-[var(--accent)] hover:text-[var(--text)]">
                <Github className="h-4 w-4" />
              </a>
              <a href="https://www.linkedin.com/in/rajesh-sarkar-9777b0302/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border2)] text-[var(--text2)] transition hover:border-[var(--accent)] hover:text-[var(--text)]">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>

            <dl className="reveal-item mt-10 grid max-w-xl grid-cols-3 border-t border-[var(--border)] pt-5" style={{ "--delay": "0.42s" } as CSSProperties}>
              {STATS.map((stat) => (
                <div key={stat.label} className="border-r border-[var(--border)] pr-4 last:border-0 last:pl-4 [&:not(:first-child):not(:last-child)]:px-4">
                  <dt className="mt-1 text-[10px] uppercase leading-4 tracking-[0.12em] text-[var(--text3)]">{stat.label}</dt>
                  <dd className="font-syne text-2xl font-bold text-[var(--text)]">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="reveal-item mx-auto w-full max-w-[520px]" style={{ "--delay": "0.25s" } as CSSProperties}>
            <OrbitVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
