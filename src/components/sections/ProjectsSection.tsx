import Image from "next/image";
import { ArrowUpRight } from "@untitledui/icons/ArrowUpRight";
import { GitBranch01 } from "@untitledui/icons/GitBranch01";
import { projects } from "@/data/portfolio";
import type { Project } from "@/types";
import { ProjectCardMotion, ProjectImageMotion } from "./ProjectCardMotion";

const FOCUS =
  "rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent2)]";
const validUrl = (url?: string) => (url && url !== "#" ? url : undefined);

function ProjectPreview({
  project,
  featured,
}: {
  project: Project;
  featured: boolean;
}) {
  return (
    <div
      className={`relative isolate ${
        featured
          ? "p-2.5 sm:p-3.5 lg:p-4"
          : "p-2.5 sm:p-3"
      }`}
    >
      {featured && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-[28px] bg-[var(--glow)] opacity-30 blur-3xl sm:inset-8"
        />
      )}
      <div
        className={`relative overflow-hidden border border-[var(--border2)] bg-[var(--bg)] shadow-[0_22px_54px_-38px_rgba(0,0,0,.72),0_4px_14px_-10px_var(--glow)] ${
          featured ? "rounded-xl sm:rounded-2xl" : "rounded-xl"
        }`}
      >
        <div
          aria-hidden="true"
          className="flex h-8 items-center gap-1.5 border-b border-[var(--border)] bg-[var(--bg3)] px-3"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 h-1 w-16 rounded-full bg-[var(--border2)]" />
        </div>
        <div
          className="relative aspect-[2/1] overflow-hidden"
        >
          {project.gradient && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1] opacity-[0.07]"
              style={{ background: project.gradient }}
            />
          )}
          <ProjectImageMotion>
            <Image
              src={project.image}
              alt={`${project.title} project preview`}
              fill
              sizes={
                featured
                  ? "(max-width: 639px) calc(100vw - 3.75rem), (max-width: 1023px) calc(100vw - 4.75rem), (max-width: 1215px) calc(60vw - 5.5rem), 640px"
                  : "(max-width: 639px) calc(100vw - 3.75rem), (max-width: 767px) calc(100vw - 4.75rem), (max-width: 1023px) calc(50vw - 3.625rem), 544px"
              }
              className="object-cover object-top"
            />
          </ProjectImageMotion>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-black/20 via-transparent to-transparent"
          />
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const demo = validUrl(project.demo);
  const github = validUrl(project.github);
  const featured = Boolean(project.featured);
  const titleId = `project-${project.id}-title`;
  const visibleTags = project.tags.slice(0, 5);
  const hiddenTagCount = Math.max(0, project.tags.length - visibleTags.length);

  return (
    <li
      id={`project-${project.id}`}
      className={`min-w-0 ${featured ? "md:col-span-12" : "md:col-span-6"}`}
    >
      <ProjectCardMotion>
        <article
          aria-labelledby={titleId}
          className={`group h-full overflow-hidden rounded-[18px] border border-[var(--border)] bg-[var(--bg3)] shadow-[0_10px_30px_-24px_rgba(0,0,0,.65)] transition-[border-color,box-shadow,transform] duration-300 hover:border-[var(--accent2)] hover:shadow-[0_24px_58px_-40px_var(--glow)] focus-within:-translate-y-1 focus-within:border-[var(--accent2)] focus-within:shadow-[0_24px_58px_-40px_var(--glow)] motion-reduce:transform-none ${
            featured
              ? "lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-center"
              : "flex flex-col"
          }`}
        >
          <ProjectPreview project={project} featured={featured} />

          <div
            className={`flex min-w-0 flex-col ${
              featured ? "justify-center p-4 sm:p-5 lg:p-6" : "flex-1 p-4 sm:p-5"
            }`}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text2)]">
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[var(--border2)] transition-[width,background-color] duration-300 group-hover:w-12 group-hover:bg-[var(--accent2)]"
                />
              </div>
              {featured && (
                <span className="rounded-full border border-[var(--border2)] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent2)]">
                  Featured
                </span>
              )}
            </div>

            <h3
              id={titleId}
              className={`max-w-xl font-syne font-bold leading-[1.08] tracking-[-0.025em] text-[var(--text)] [overflow-wrap:anywhere] ${
                featured ? "text-xl sm:text-2xl lg:text-[1.75rem]" : "text-lg sm:text-xl"
              }`}
            >
              {project.title}
            </h3>

            <p
              className={`mt-2.5 max-w-xl leading-[1.55] text-[var(--text2)] ${
                featured ? "text-[13px] sm:text-sm" : "text-[13px]"
              }`}
            >
              {project.desc}
            </p>

            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technology stack">
              {visibleTags.map((tag) => (
                <li
                  key={tag}
                  className="max-w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] leading-4 tracking-[0.02em] text-[var(--text2)] [overflow-wrap:anywhere]"
                >
                  {tag}
                </li>
              ))}
              {hiddenTagCount > 0 && (
                <li className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] leading-4 text-[var(--text2)]">
                  +{hiddenTagCount}
                </li>
              )}
            </ul>

            {(demo || github) && (
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4">
                {demo && (
                  <a
                    href={demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View live demo for ${project.title} (opens in a new tab)`}
                    className={`group/cta inline-flex min-h-11 items-center gap-3 rounded-lg bg-[var(--text)] px-4 text-xs font-semibold text-[var(--bg)] transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent2)] hover:text-white ${FOCUS}`}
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
        </article>
      </ProjectCardMotion>
    </li>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="c-section overflow-hidden bg-[var(--bg2)]"
    >
      <div className="c-container">
        <div className="mx-auto max-w-6xl">
          <header className="mb-8 border-b border-[var(--border)] pb-6 md:mb-10">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <p className="section-kicker mb-0">Selected work</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text3)]">
                {String(projects.length).padStart(2, "0")} projects
              </p>
            </div>

            <div className="grid items-end gap-5 md:grid-cols-12">
              <h2 id="projects-heading" className="section-title md:col-span-7">
                Built for real users.
              </h2>
              <p className="max-w-md text-sm leading-7 text-[var(--text2)] md:col-span-5 md:justify-self-end">
                A selection of web applications spanning school systems,
                commerce, pathology, and community tools.
              </p>
            </div>
          </header>

          <ul
            aria-label="Portfolio projects"
            className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-12 md:gap-5"
          >
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
