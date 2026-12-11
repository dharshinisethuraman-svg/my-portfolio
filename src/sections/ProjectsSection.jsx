import { motion } from 'motion/react'
import { ArrowUpRight, Check } from 'lucide-react'
import { GitHubIcon } from '../components/SocialIcons'
import { PROJECTS } from '../data/portfolioData'
import { SectionHeader } from '../components/SectionHeader'
import { ProjectDiagram } from '../components/ProjectDiagram'
import { SectionTransition } from '../components/SectionTransition'

/**
 * Section 04 - Alternating Project Showcases with animated architecture diagrams & verified GitHub links.
 */
export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="fullpage-section relative flex items-center border-t border-[#00E599]/10 bg-[#0B110E] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/3 h-[420px] w-[420px] rounded-full blur-[150px]"
        style={{ background: 'rgba(0, 229, 153, 0.06)' }}
      />

      <SectionTransition
        sectionKey="projects"
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8"
      >
        <SectionHeader
          index="04"
          eyebrow="Featured Projects"
          title="Systems designed and built from the ground up."
          subtitle="Real academic and personal builds across Python backends, vector search, SQLite persistence, and AWS serverless infrastructure."
        />

        <div className="mt-14 space-y-10">
          {PROJECTS.map((project, idx) => {
            const isReversed = idx % 2 === 1
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="luxury-card group overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10"
              >
                <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Details Column */}
                  <div
                    className={`flex flex-col justify-between lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-[#00E599]">
                          PROJECT {project.number}
                        </span>
                        {project.status && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00E599]/40 bg-[#00E599]/12 px-3 py-0.5 font-mono text-[11px] font-medium text-[#00E599]">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00E599]" />
                            {project.status}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F5F7F5] sm:text-[1.75rem]">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#A7BDB1] sm:text-base">
                        {project.summary}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {project.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm text-[#89978F]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00E599]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 border-t border-[#00E599]/12 pt-5">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#00E599]/18 bg-[#050807] px-3 py-1 font-mono text-[11px] text-[#A7BDB1]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#00E599]/30 bg-[#050807] px-4 py-2 text-xs font-semibold text-[#00E599] transition-all hover:border-[#00E599] hover:bg-[#00E599] hover:text-[#050807]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>View Repository on GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Architecture Diagram Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <ProjectDiagram type={project.diagramType} />
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </SectionTransition>
    </section>
  )
}
