import { motion, useReducedMotion } from 'framer-motion'
import { experiences } from '@/data/portfolio'

const experienceMeta = [
  { short: 'MT', technologies: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Socket.IO'] },
  { short: 'CC', technologies: ['React.js', 'Next.js', 'JavaScript', 'Tailwind CSS', 'Firebase', 'Git'] },
  { short: 'ST', technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive UI', 'SEO'] },
]

export default function ExperienceSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="experience" aria-labelledby="exp-heading" className="c-section overflow-hidden border-y border-[var(--border)] bg-[var(--bg)]">
      <div className="c-container">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55 }}
          className="mb-10 grid gap-4 border-b border-[var(--border)] pb-7 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-8">
            <p className="section-kicker">Professional journey</p>
            <h2 id="exp-heading" className="section-title">Experience</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[var(--text2)] md:col-span-4 md:text-right">
            Building products, APIs, interfaces, and reliable engineering solutions.
          </p>
        </motion.header>

        <div role="list" aria-label="Work experience" className="relative">
          <div className="absolute bottom-8 left-[9px] top-8 hidden w-px bg-[var(--border)] md:block" aria-hidden="true">
            <motion.div
              initial={reduceMotion ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              className="h-full origin-top bg-gradient-to-b from-[var(--accent)] via-[var(--accent2)] to-transparent"
            />
          </div>

          {experiences.map((experience, index) => (
            <motion.article
              key={experience.id}
              role="listitem"
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.55, delay: reduceMotion ? 0 : index * 0.08 }}
              className="group relative grid gap-5 border-b border-[var(--border)] py-8 last:border-b-0 md:grid-cols-[190px_20px_minmax(0,1fr)] md:gap-6"
            >
              <div className="md:pt-1">
                <p className="font-mono text-[10px] uppercase leading-5 tracking-[0.14em] text-[var(--accent2)]">
                  {experience.period}
                </p>
                {experience.duration && (
                  <p className="mt-1 text-xs text-[var(--text3)]">{experience.duration}</p>
                )}
                {experience.location && (
                  <p className="mt-3 max-w-[190px] text-xs leading-5 text-[var(--text3)]">{experience.location}</p>
                )}
              </div>

              <div className="relative hidden md:block" aria-hidden="true">
                <span className="absolute left-[4px] top-2 h-[11px] w-[11px] rounded-full border-[3px] border-[var(--bg)] bg-[var(--accent)] shadow-[0_0_0_1px_var(--accent),0_0_18px_var(--glow)]" />
              </div>

              <div className="min-w-0">
                <div className="flex items-start gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] font-syne text-sm font-bold text-[var(--accent2)] transition duration-300 group-hover:border-[var(--accent)]">
                    {experienceMeta[index]?.short ?? String(index + 1).padStart(2, '0')}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-syne text-xl font-bold leading-tight text-[var(--text)] sm:text-2xl">
                          {experience.role}
                        </h3>
                        <p className="mt-1.5 text-sm font-medium text-[var(--text)]">
                          {experience.company}
                          {experience.employmentType ? ` · ${experience.employmentType}` : ''}
                        </p>
                      </div>
                      {index === 0 && (
                        <span className="rounded-full border border-[var(--green)]/30 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--green)]">
                          Current
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-l border-[var(--border)] pl-5 transition-colors duration-300 group-hover:border-[var(--accent)]">
                  <ul className="grid gap-2.5 sm:grid-cols-2" aria-label="Responsibilities and contributions">
                    {experience.points.map((point) => (
                      <li key={point} className="flex gap-2 text-sm leading-6 text-[var(--text2)]">
                        <span className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                    {experienceMeta[index]?.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--text2)] transition duration-300 group-hover:border-[var(--border2)] group-hover:text-[var(--text)]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
