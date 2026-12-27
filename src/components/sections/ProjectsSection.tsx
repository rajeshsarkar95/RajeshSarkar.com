"use client"

import Image from "next/image"
import { MotionConfig, motion } from "framer-motion"
import { ArrowUpRight } from "@untitledui/icons/ArrowUpRight"
import { GitBranch01 } from "@untitledui/icons/GitBranch01"
import { projects } from "@/data/portfolio"
import type { Project } from "@/types"

const FOCUS =
  "rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent2)]"

const validUrl = (url?: string) => (url && url !== "#" ? url : undefined)

function ProjectPreview({
  project,
  featured,
}: {
  project: Project
  featured: boolean
}) {
  const demo = validUrl(project.demo)

  const frame = (
    <div
      className={`relative isolate overflow-hidden border border-[var(--border)] bg-[var(--bg)] shadow-[0_24px_60px_-38px_rgba(0,0,0,.85)] ${
        featured ? "rounded-[18px]" : "rounded-[14px]"
      }`}
    >
      <div
        aria-hidden="true"
        className="flex h-8 items-center gap-1.5 border-b border-[var(--border)] px-3"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 h-1 w-16 rounded-full bg-[var(--border2)]" />
      </div>

      <div
        className={`relative overflow-hidden ${
          featured ? "aspect-[16/9] lg:aspect-[16/8.8]" : "aspect-[16/10]"
        }`}
      >
        {project.gradient && (
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[1]"
            style={{ background: project.gradient, opacity: 0.08 }}
          />
        )}
        <motion.div
          className="absolute inset-0"
          whileHover={{ scale: 1.025 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            sizes={
              featured
                ? "(max-width: 1023px) 100vw, 760px"
                : "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 640px"
            }
            className="object-cover object-top"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[2] bg-gradient-to-t from-black/15 via-transparent to-transparent"
        />
      </div>
    </div>
  )

  if (!demo) return frame

  return (
    <a
      href={demo}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.title} live demo (opens in a new tab)`}
      className={`group/preview block ${FOCUS}`}
    >
      {frame}
    </a>
  )
}

function ProjectCard({
  project,
  index,
}: {
  project: Project
  index: number
}) {
  const demo = validUrl(project.demo)
  const github = validUrl(project.github)
  const featured = Boolean(project.featured)
  const titleId = `project-${project.id}-title`

  return (
    <motion.li
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.62,
        delay: Math.min(index * 0.055, 0.28),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={featured ? "md:col-span-12" : "md:col-span-6"}
    >
      <motion.article
        aria-labelledby={titleId}
        whileHover={{ y: -4, transition: { duration: 0.28, ease: "easeOut" } }}
        className={`group h-full overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--bg3)] transition-[border-color,box-shadow] duration-500 hover:border-[color-mix(in_srgb,var(--accent2)_38%,var(--border))] hover:shadow-[0_28px_80px_-48px_var(--glow)] ${
          featured
            ? "lg:grid lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,.55fr)]"
            : "flex flex-col"
        }`}
      >
        <div
          className={`min-w-0 ${
            featured
              ? "flex items-center bg-[radial-gradient(100%_100%_at_100%_0%,color-mix(in_srgb,var(--accent2)_12%,transparent),transparent_72%)] p-3 sm:p-4"
              : "p-3 sm:p-4"
          }`}
        >
          <ProjectPreview project={project} featured={featured} />
        </div>

        <div
          className={`flex min-w-0 flex-1 flex-col ${
            featured ? "justify-center p-5 sm:p-7 lg:p-8" : "p-5 sm:p-6"
          }`}
        >
          <div className="mb-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text2)]">
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[var(--border2)] transition-all duration-500 group-hover:w-12 group-hover:bg-[var(--accent2)]"
              />
            </div>
            {featured && (
              <span className="rounded-full border border-[var(--border2)] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--accent2)]">
                Featured
              </span>
            )}
          </div>

          <h3
            id={titleId}
            className={`max-w-xl font-syne font-bold leading-[1.08] tracking-[-0.025em] text-[var(--text)] [overflow-wrap:anywhere] ${
              featured ? "text-2xl sm:text-3xl lg:text-[2.15rem]" : "text-xl sm:text-2xl"
            }`}
          >
            {project.title}
          </h3>

          <p
            className={`mt-3 max-w-xl leading-6 text-[var(--text2)] ${
              featured ? "text-sm sm:text-[15px]" : "text-sm"
            }`}
          >
            {project.desc}
          </p>

          <ul
            className="mt-5 flex flex-wrap gap-2"
            aria-label="Technology stack"
          >
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[9px] leading-4 tracking-[0.03em] text-[var(--text2)]"
              >
                {tag}
              </li>
            ))}
          </ul>

          {(demo || github) && (
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
              {demo && (
                <a
                  href={demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View live demo for ${project.title} (opens in a new tab)`}
                  className={`group/cta inline-flex min-h-11 items-center gap-3 rounded-lg bg-[var(--text)] px-4 text-xs font-semibold text-[var(--bg)] transition-[background-color,color,transform] duration-300 hover:bg-[var(--accent2)] hover:text-white ${FOCUS}`}
                >
                  Live demo
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
                  />
                </a>
              )}
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View GitHub repository for ${project.title} (opens in a new tab)`}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-xs font-medium text-[var(--text2)] transition-colors duration-300 hover:text-[var(--text)] ${FOCUS}`}
                >
                  <GitBranch01 aria-hidden="true" className="h-4 w-4" />
                  Repository
                </a>
              )}
            </div>
          )}
        </div>
      </motion.article>
    </motion.li>
  )
}

export default function ProjectsSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="c-section overflow-hidden bg-[var(--bg2)]"
      >
        <div className="c-container">
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 border-b border-[var(--border)] pb-6 md:mb-10"
          >
          <div className="mb-5 flex items-center justify-between gap-4">
            <p className="section-kicker mb-0">Selected work</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text3)]">
              {String(projects.length).padStart(2, "0")} projects
            </p>
          </div>

          <div className="grid items-end gap-5 md:grid-cols-12">
            <h2
              id="projects-heading"
              className="section-title md:col-span-7"
            >
              Built for real users.
            </h2>
            <p className="max-w-md text-sm leading-7 text-[var(--text2)] md:col-span-5 md:justify-self-end">
              A selection of web applications spanning school systems, commerce,
              pathology, and community tools.
            </p>
          </div>
        </motion.header>

          <motion.ul
            aria-label="Portfolio projects"
            className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6"
          >
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  )
}
