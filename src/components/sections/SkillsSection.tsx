import type { ElementType } from "react";
import { Sparkles } from "lucide-react";
import {
  SiCss,
  SiExpress,
  SiHtml5,
} from "react-icons/si"
import {chips,skills} from "@/data/portfolio";

const normalizeName = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");
const fallbackIcons: Record<string, ElementType> = {
  html5: SiHtml5,
  css3: SiCss,
  restapis: SiExpress,
  seooptimization: Sparkles,
  performancetuning: Sparkles,
};

const skillInventory = [...skills, ...chips];

const categories = [
  {
    title: "Frontend",
    note: "Interfaces and experiences",
    names: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "TailwindCSS",
      "Redux",
    ],
  },
  {
    title: "Backend",
    note: "Services and application logic",
    names: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "AWS (EC2, S3, Lambda)",
      "CI/CD Pipelines",
      "GraphQL",
      "Claude AI",
      "ChatGPT (GPT-5.5)",
      "OpenAI APIs",
      "Gemini APIs",
      "Socket.IO",
    ],
  },
  {
    title: "Data",
    note: "Persistent application data",
    names: [
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "Redis",
      "S3",
      "Cloudinary",
    ],
  },
  {
    title: "Tools & AI",
    note: "Delivery and intelligent features",
    names: [
      "Git",
      "GitHub",
      "Postman",
      "Vercel",
      "Docker",
      "Jest / Testing",
      "Linux / Bash",
      "Figma",
      "SEO Optimization",
      "Performance Tuning",
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="c-section bg-[var(--bg)]">
      <div className="c-container">
        <div className="mb-12 grid gap-5 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">Capabilities</p>
            <h2 id="skills-heading" className="text-3xl font-bold tracking-tight sm:text-5xl">Technical expertise</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text2)] md:col-span-5 md:text-right">
            A practical stack for designing, building, and shipping full-stack web applications.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {categories.map((category) => (
            <article key={category.title} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
              <div className="mb-5 flex items-end justify-between border-b border-[var(--border)] pb-4">
                <div>
                  <h3 className="text-xl font-bold">{category.title}</h3>
                  <p className="mt-1 text-xs text-[var(--text3)]">{category.note}</p>
                </div>
                <span className="font-mono text-xs text-[var(--text3)]">{category.names.length.toString().padStart(2, "0")}</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {category.names.map((name) => {
                  const entry = skillInventory.find((skill) => normalizeName(skill.name) === normalizeName(name));
                  const normalizedName = normalizeName(name);
                  const SkillIcon = entry?.icon ?? fallbackIcons[normalizedName] ?? Sparkles;
                  const IconComponent = SkillIcon as ElementType;

                  return (
                    <div key={name} className="group flex items-center gap-3 rounded-xl border border-transparent px-2 py-2.5 transition hover:border-[var(--border)] hover:bg-[var(--surface)]">
                      <IconComponent style={{ color: entry?.color ?? "#a1a1aa" }} className="h-4 w-4 shrink-0" />
                      <span className="text-xs font-medium text-[var(--text2)] transition group-hover:text-[var(--text)]">{name}</span>
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
