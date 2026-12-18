import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiSocketdotio,
  SiMongodb,
  SiMysql,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiGooglegemini,
} from "react-icons/si";
import { SiHtml5, SiCss } from "react-icons/si";
import { RiOpenaiFill } from "react-icons/ri";

const categories = [
  {
    title: "Frontend",
    note: "Interfaces and experiences",
    skills: [
      ["HTML5", SiHtml5, "#e34f26"],
      ["CSS3", SiCss, "#1572b6"],
      ["JavaScript", SiJavascript, "#f7df1e"],
      ["TypeScript", SiTypescript, "#3178c6"],
      ["React.js", SiReact, "#61dafb"],
      ["Next.js", SiNextdotjs, "#a1a1aa"],
      ["Tailwind CSS", SiTailwindcss, "#06b6d4"],
      ["Redux", SiRedux, "#764abc"],
    ],
  },
  {
    title: "Backend",
    note: "Services and application logic",
    skills: [
      ["Node.js", SiNodedotjs, "#339933"],
      ["Express.js", SiExpress, "#a1a1aa"],
      ["REST APIs", SiExpress, "#a1a1aa"],
      ["Authentication", SiSocketdotio, "#a1a1aa"],
      ["Socket.IO", SiSocketdotio, "#a1a1aa"],
    ],
  },
  {
    title: "Data",
    note: "Persistent application data",
    skills: [
      ["MongoDB", SiMongodb, "#47a248"],
      ["MySQL", SiMysql, "#4479a1"],
    ],
  },
  {
    title: "Tools & AI",
    note: "Delivery and intelligent features",
    skills: [
      ["Git", SiGit, "#f05032"],
      ["GitHub", SiGithub, "#a1a1aa"],
      ["Postman", SiPostman, "#ff6c37"],
      ["Vercel", SiVercel, "#a1a1aa"],
      ["Gemini API", SiGooglegemini, "#4285f4"],
      ["OpenAI API", RiOpenaiFill, "#10a37f"],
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
                <span className="font-mono text-xs text-[var(--text3)]">{category.skills.length.toString().padStart(2, "0")}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {category.skills.map(([name, Icon, color]) => {
                  const SkillIcon = Icon as typeof SiReact;
                  return (
                    <div key={name as string} className="group flex items-center gap-3 rounded-xl border border-transparent px-2 py-2.5 transition hover:border-[var(--border)] hover:bg-[var(--surface)]">
                      <SkillIcon style={{ color: color as string }} className="h-4 w-4 shrink-0" />
                      <span className="text-xs font-medium text-[var(--text2)] transition group-hover:text-[var(--text)]">{name as string}</span>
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
