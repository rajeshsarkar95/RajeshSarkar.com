import { motion } from 'framer-motion'
import { experiences } from '@/data/portfolio'

const experienceMeta = [
  { short: 'MT', technologies: ['React.js', 'Next.js', 'Node.js', 'MongoDB', 'REST APIs', 'Socket.IO'] },
  { short: 'CC', technologies: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'] },
  { short: 'ST', technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive UI'] },
]

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="exp-heading" className="c-section overflow-hidden border-y border-[var(--border)] bg-[var(--bg2)]/40">
      <div className="c-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55 }}
          className="mb-14 grid gap-5 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-7">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">Professional journey</p>
            <h2 id="exp-heading" className="text-3xl font-bold tracking-tight sm:text-5xl">Experience</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text2)] md:col-span-5 md:text-right">
            A record of building products, APIs, interfaces, and reliable engineering solutions.
          </p>
        </motion.div>

        <div className="relative" role="list" aria-label="Work experience">
          <div className="absolute bottom-8 left-[5px] top-8 hidden w-px bg-gradient-to-b from-[var(--accent)] via-[var(--border2)] to-transparent md:block" aria-hidden="true" />
          {experiences.map((experience, index) => (
            <motion.article
              key={experience.id}
              role="listitem"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="group relative grid gap-5 border-t border-[var(--border)] py-8 md:grid-cols-[240px_1fr] md:gap-12 md:pl-12"
            >
              <span className="absolute left-0 top-[49px] hidden h-[11px] w-[11px] rounded-full border-[3px] border-[var(--bg)] bg-[var(--accent)] shadow-[0_0_0_1px_var(--accent),0_0_18px_var(--glow)] md:block" aria-hidden="true" />

              <div className="flex gap-4 md:block">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[var(--border2)] bg-[var(--surface)] font-syne text-sm font-bold text-[var(--text)] transition duration-300 group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                  {experienceMeta[index]?.short ?? String(index + 1).padStart(2, '0')}
                </div>
                <div className="pt-0 md:pt-4">
                  <p className="font-mono text-[11px] uppercase leading-5 tracking-[0.12em] text-[var(--accent2)]">{experience.period}</p>
                  <p className="mt-2 text-xs text-[var(--text3)]">Experience {String(index + 1).padStart(2, '0')}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition duration-300 group-hover:-translate-y-1 group-hover:border-[var(--border2)] group-hover:bg-[var(--surface2)] sm:p-7">
                <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] pb-5">
                  <div>
                    <p className="mb-2 text-xs font-medium text-[var(--text3)]">Professional role</p>
                    <h3 className="text-xl font-bold text-[var(--text)] sm:text-2xl">{experience.role}</h3>
                    <p className="mt-1.5 text-sm font-medium text-[var(--accent2)]">{experience.company}</p>
                  </div>
                  <span className="rounded-full border border-[var(--border)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text2)]">
                    {index === 0 ? 'Current' : 'Completed'}
                  </span>
                </div>

                <ul className="grid gap-3 sm:grid-cols-2" aria-label="Responsibilities">
                  {experience.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-[var(--text2)]">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                  {experienceMeta[index]?.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg)]/40 px-3 py-1.5 font-mono text-[10px] text-[var(--text2)] transition group-hover:border-[var(--border2)] group-hover:text-[var(--text)]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
          <div className="border-t border-[var(--border)]" />
        </div>
      </div>
    </section>
  )
}
