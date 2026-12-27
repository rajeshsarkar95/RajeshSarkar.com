"use client"

import Image from "next/image"
import { ArrowUpRight } from "@untitledui/icons/ArrowUpRight"
import { GitBranch01 } from "@untitledui/icons/GitBranch01"
import { projects } from "@/data/portfolio"
import type { Project } from "@/types"

const MAX_TAGS = 5
type Layout = "feature" | "half" | "strip"

type Placement = { project: Project; layout: Layout; flip: boolean }

function getPlacements(items: readonly Project[]): Placement[] {
  let featureCount = 0
  let openPair = false

  return items.map((project, index) => {
    if (project.featured) {
      openPair = false
      return { project, layout: "feature", flip: featureCount++ % 2 === 1 }
    }

    const next = items[index + 1]
    const paired = openPair || (next !== undefined && !next.featured)
    openPair = !openPair && paired
    return { project, layout: paired ? "half" : "strip", flip: false }
  })
}

const SPAN: Record<Layout, string> = {
  feature: "md:col-span-2",
  half: "",
  strip: "md:col-span-2",
}

const SIZES: Record<Layout, string> = {
  feature: "(max-width: 767px) 100vw, 480px",
  half: "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 480px",
  strip: "(max-width: 767px) 100vw, 480px",
}

const FOCUS =
  "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent2)]"

/** Treats an empty string or "#" placeholder as "no link". */
const validUrl = (url?: string) => (url && url !== "#" ? url : undefined)

function ProjectPreview({ project, layout }: { project: Project; layout: Layout }) {
  const demo = validUrl(project.demo)

  const frame = (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)] shadow-[0_24px_50px_-28px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-out motion-safe:group-hover:-translate-y-1 motion-reduce:transition-none">
      <div aria-hidden="true" className="flex h-7 items-center gap-1.5 border-b border-[var(--border)] px-3">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--text3)] opacity-50" />
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--text3)] opacity-50" />
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--text3)] opacity-50" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.title} project preview`}
          fill
          sizes={SIZES[layout]}
          className="object-cover object-top transition-transform duration-1000 ease-out motion-safe:group-hover:scale-[1.035] motion-reduce:transition-none"
        />
      </div>
    </div>
  )

  if (!demo) return frame

  // Mouse shortcut only: keyboard and screen reader users get the labelled link below.
  return (
    <a href={demo} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="block">
      {frame}
    </a>
  )
}

function ProjectCard({ project, layout, flip, index }: Placement & { index: number }) {
  const demo = validUrl(project.demo)
  const github = validUrl(project.github)
  const feature = layout === "feature"
  const strip = layout === "strip"
  const titleId = `project-${project.id}-title`
  const hiddenTags = project.tags.length - MAX_TAGS

  const shape = feature
    ? "md:grid md:grid-cols-2 md:items-center"
    : strip
      ? "md:grid md:grid-cols-2 md:items-center"
      : "flex flex-col"

  const stageSpan = feature
    ? `md:flex md:flex-col md:justify-center md:self-stretch ${flip ? "md:order-2" : ""}`
    : strip
      ? "md:flex md:flex-col md:justify-center md:self-stretch"
      : ""

  const bodySpan = feature || strip ? "" : "flex-1"

  return (
    // The reveal transform lives on the <li>, so it never fights the hover transforms inside.
    <li className={`reveal min-w-0 motion-reduce:!transform-none motion-reduce:!opacity-100 motion-reduce:!transition-none ${SPAN[layout]}`}>
      <article
        aria-labelledby={titleId}
        className={`group h-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg3)] transition-colors duration-500 hover:border-[color-mix(in_srgb,var(--accent2)_45%,var(--border))] focus-within:border-[var(--accent2)] ${shape}`}
      >
        <div
          className={`bg-[radial-gradient(120%_100%_at_50%_0%,color-mix(in_srgb,var(--accent2)_14%,transparent),transparent_70%)] p-4 sm:p-5 ${stageSpan}`}
        >
          <ProjectPreview project={project} layout={layout} />
        </div>

        <div className={`flex min-w-0 flex-col p-5 sm:p-6 ${bodySpan}`}>
          <div className="mb-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text2)]">
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span aria-hidden="true" className="h-px w-8 bg-[var(--border)] transition-all duration-500 group-hover:w-12 group-hover:bg-[var(--accent2)] motion-reduce:transition-none" />
            {project.featured && <span>Featured</span>}
          </div>

          <h3
            id={titleId}
            className={`font-syne font-bold leading-[1.1] tracking-tight text-[var(--text)] [overflow-wrap:anywhere] ${feature ? "text-2xl lg:text-3xl" : "text-xl sm:text-2xl"}`}
          >
            {project.title}
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--text2)]">{project.desc}</p>

          <div className="mt-auto">
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technology stack">
            {project.tags.slice(0, MAX_TAGS).map((tag) => (
              <li key={tag} className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-[10px] tracking-[0.04em] text-[var(--text2)]">
                {tag}
              </li>
            ))}
            {hiddenTags > 0 && (
              <li className="px-2 py-1 font-mono text-[10px] text-[var(--text2)]">+{hiddenTags} more</li>
            )}
          </ul>

          {(demo || github) && (
            <div className="pt-5">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--border)] pt-3">
                {demo && (
                  <a
                    href={demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View project: ${project.title} (opens in a new tab)`}
                    className={`group/cta inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-[var(--text)] ${FOCUS}`}
                  >
                    View project
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] transition-colors duration-300 group-hover/cta:border-[var(--text)] group-hover/cta:bg-[var(--text)] group-hover/cta:text-[var(--bg)]">
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover/cta:rotate-45" />
                    </span>
                  </a>
                )}
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Repository for ${project.title} (opens in a new tab)`}
                    className={`inline-flex min-h-11 items-center gap-2 text-xs text-[var(--text2)] underline-offset-4 transition-colors hover:text-[var(--text)] hover:underline ${FOCUS}`}
                  >
                    <GitBranch01 aria-hidden="true" className="h-4 w-4" /> Repository
                  </a>
                )}
              </div>
            </div>
          )}
          </div>
        </div>
      </article>
    </li>
  )
}

export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="c-section bg-[var(--bg2)]">
      <div className="c-container">
        <div className="mx-auto max-w-5xl">
        <header className="mb-8 border-b border-[var(--border)] pb-6 md:mb-10">
          <p className="section-kicker">Selected work</p>
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 id="projects-heading" className="section-title md:col-span-7">Featured projects</h2>
            <div className="md:col-span-5 md:col-start-8">
              <p className="max-w-md text-sm leading-7 text-[var(--text2)]">
                A selection of web applications spanning school systems, commerce, pathology, and community tools.
              </p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text2)]">
                {String(projects.length).padStart(2, "0")} {projects.length === 1 ? "project" : "projects"}
              </p>
            </div>
          </div>
        </header>

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2" aria-label="Portfolio projects">
          {getPlacements(projects).map((placement, index) => (
            <ProjectCard key={placement.project.id} {...placement} index={index} />
          ))}
        </ul>
        </div>
      </div>
    </section>
  )
}