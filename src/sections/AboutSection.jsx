import { motion } from 'motion/react'
import { Cloud, Code2, Database, MapPin } from 'lucide-react'
import { LEARNING_MILESTONES, PROFILE } from '../data/portfolioData'
import { SectionHeader } from '../components/SectionHeader'
import { SectionTransition } from '../components/SectionTransition'

const PILLARS = [
  {
    icon: Code2,
    title: 'Software & Backend',
    text: 'Building structured Python applications, FastAPI services, and clean RESTful endpoints.',
  },
  {
    icon: Database,
    title: 'Relational & Vector Data',
    text: 'Designing SQLite, MySQL, and PostgreSQL schemas including pgvector embedding storage.',
  },
  {
    icon: Cloud,
    title: 'Cloud & Serverless',
    text: 'Applying AWS fundamentals across S3, Lambda, API Gateway, EC2, and IAM.',
  },
]

/**
 * Section 02 - Editorial split-screen About Me section with animated milestone timeline.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      className="fullpage-section relative flex items-center border-y border-[#00E599]/10 bg-[#0B110E] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-[380px] w-[380px] rounded-full blur-[150px]"
        style={{ background: 'rgba(0, 168, 107, 0.09)' }}
      />

      <SectionTransition
        sectionKey="about"
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8"
      >
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-16">
          {/* Left Editorial Narrative */}
          <div>
            <SectionHeader
              index="02"
              eyebrow="About Me"
              title="Practical engineering grounded in fundamentals."
            />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-7 text-base leading-relaxed text-[#A7BDB1] sm:text-lg"
            >
              {PROFILE.aboutIntro}
            </motion.p>

            {/* Focus Pillars */}
            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="luxury-card rounded-2xl p-5"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#00E599]/25 bg-[#050807] text-[#00E599]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="mt-3.5 font-display text-sm font-semibold text-[#F5F7F5]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#89978F]">
                      {pillar.text}
                    </p>
                  </motion.div>
                )
              })}
            </div>

            {/* Verified quick profile strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#89978F]"
            >
              <span className="inline-flex items-center gap-2 text-[#A7BDB1]">
                <MapPin className="h-4 w-4 text-[#00E599]" />
                {PROFILE.location}
              </span>
              <span>B.E. CSE (2023 – 2027)</span>
              <span className="font-mono text-[#00E599]">CGPA 8.44</span>
            </motion.div>
          </div>

          {/* Right Animated Academic & Growth Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="luxury-card rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#00E599]/12 pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#00E599]">
                  Journey Log
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F5F7F5]">
                  2023 to Present
                </h3>
              </div>
              <span className="rounded-full border border-[#00E599]/25 bg-[#050807] px-3 py-1 font-mono text-[11px] text-[#A7BDB1]">
                CSE &rsquo;27
              </span>
            </div>

            <ol className="mt-6 space-y-6">
              {LEARNING_MILESTONES.map((step, idx) => (
                <motion.li
                  key={step.year}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="relative flex gap-4 pl-2"
                >
                  <div className="flex flex-col items-center">
                    <span className="mt-1 flex h-3 w-3 items-center justify-center rounded-full bg-[#00E599] shadow-[0_0_12px_rgba(0,229,153,0.75)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#050807]" />
                    </span>
                    {idx < LEARNING_MILESTONES.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-full w-px bg-gradient-to-b from-[#00E599]/50 to-[#00E599]/10"
                      />
                    )}
                  </div>
                  <div className="pb-1">
                    <span className="font-mono text-xs font-semibold text-[#00E599]">
                      {step.year}
                    </span>
                    <p className="mt-1 text-sm leading-relaxed text-[#F5F7F5]">
                      {step.label}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </motion.div>
        </div>
      </SectionTransition>
    </section>
  )
}
