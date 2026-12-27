"use client"

import Image from "next/image"
import { ArrowUpRight } from "@untitledui/icons/ArrowUpRight"
import { GitBranch01 } from "@untitledui/icons/GitBranch01"
import { projects } from "@/data/portfolio"
import type { Project } from "@/types"

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const featured = index === 0 || index === 3;

  return (
    <article
      role="listitem"
      className={`${featured ? "lg:col-span-2" : ""} group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg3)] reveal`}
    >
      <div className={`relative overflow-hidden bg-[var(--bg)] ${featured ? "aspect-[16/8.2]" : "aspect-[16/10]"}`}>
        <Image
          src={project.image}
          alt={`${project.title} project preview`}
          fill
          sizes={featured ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        {project.featured && (
          <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-white backdrop-blur">
            Featured
          </span>
        )}
      </div>

      <div className="p-5 sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-4">
          <h3 className="font-syne text-xl font-bold leading-tight text-[var(--text)] sm:text-2xl">{project.title}</h3>
          <span className="font-mono text-[10px] text-[var(--text3)]">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <p className="max-w-2xl text-sm leading-6 text-[var(--text2)]">{project.desc}</p>
        <div className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
          {project.tags.slice(0, 5).map((tag) => (
            <span key={tag} className="rounded-md border border-[var(--border)] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--text2)]">
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-5 flex items-center gap-5 border-t border-[var(--border)] pt-4">
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text)] transition hover:text-[var(--accent2)]">
            View project <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`Repository for ${project.title}`} className="inline-flex items-center gap-1.5 text-xs text-[var(--text2)] transition hover:text-[var(--text)]">
            <GitBranch01 className="h-3.5 w-3.5" /> Repository
          </a>
        </div>
      </div>
    </article>
  )
}

export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="c-section bg-[var(--bg2)]">
      <div className="c-container">
        <div className="mb-10 grid gap-4 border-b border-[var(--border)] pb-7 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="section-kicker">Selected work</p>
            <h2 id="projects-heading" className="section-title">Featured projects</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[var(--text2)] md:col-span-4 md:text-right">
            A selection of web applications spanning school systems, commerce, pathology, and community tools.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3" role="list" aria-label="Portfolio projects">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
