import type { ElementType } from "react";
import { MagicWand01 } from "@untitledui/icons/MagicWand01";
import { chips, skills } from "@/data/portfolio";

const normalizeName = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

const skillInventory = [...skills, ...chips];
const categories = [
  {
    title: "Frontend",
    index: "01",
    names: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS", "Tailwind CSS", "Redux"],
  },
  {
    title: "Backend",
    index: "02",
    names: ["Node.js", "Express.js", "REST APIs", "Authentication", "Socket.IO"],
  },
  {
    title: "Database",
    index: "03",
    names: ["MongoDB", "MySQL"],
  },
  {
    title: "Tools",
    index: "04",
    names: ["Git", "GitHub", "Postman", "VS Code"],
  },
  {
    title: "AI & Emerging",
    index: "05",
    names: ["AI API Integration", "Generative AI", "RAG", "AI Agents"],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="c-section bg-[var(--bg)]">
      <div className="c-container">
        <div className="mb-10 grid gap-4 border-b border-[var(--border)] pb-7 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="section-kicker">Capabilities</p>
            <h2 id="skills-heading" className="section-title">Technical expertise</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[var(--text2)] md:col-span-4 md:text-right">
            A focused stack for designing, building, integrating, and shipping reliable digital products.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)] md:grid-cols-2">
          {categories.map((category) => (
            <article key={category.title} className="bg-[var(--bg)] p-5 sm:p-7">
              <div className="mb-5 flex items-baseline justify-between">
                <h3 className="font-syne text-xl font-bold text-[var(--text)]">{category.title}</h3>
                <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--text3)]">{category.index}</span>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3">
                {category.names.map((name) => {
                  const entry = skillInventory.find((skill) => normalizeName(skill.name) === normalizeName(name));
                  const IconComponent = (entry?.icon ?? MagicWand01) as ElementType;
                  return (
                    <div key={name} className="group flex min-h-10 items-center gap-2.5 border-b border-[var(--border)] py-2">
                      <IconComponent aria-hidden="true" style={{ color: entry?.color ?? "#8b84ff" }} className="h-3.5 w-3.5 shrink-0" />
                      <span className="text-xs font-medium leading-4 text-[var(--text2)] transition group-hover:text-[var(--text)]">{name}</span>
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
