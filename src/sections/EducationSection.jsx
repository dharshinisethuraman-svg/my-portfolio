import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { GraduationCap } from 'lucide-react'
import { EDUCATION, PROFILE } from '../data/portfolioData'
import { SectionHeader } from '../components/SectionHeader'
import { useMotionPreferences } from '../hooks/useMotionPreferences'
import { SectionTransition } from '../components/SectionTransition'

/**
 * Section 05 - Centered animated vertical timeline for Academic Education.
 */
export function EducationSection() {
  const { reducedMotion } = useMotionPreferences()
  const timelineRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  })

  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0.1, 1])

  return (
    <section
      id="education"
      className="fullpage-section relative flex items-center bg-[#050807] py-24 sm:py-28"
    >
      <SectionTransition
        sectionKey="education"
        className="relative z-10 mx-auto w-full max-w-5xl px-5 sm:px-8"
      >
        <SectionHeader
          index="05"
          eyebrow="Education"
          title="Academic foundation."
          subtitle="Computer Science & Engineering coursework paired with steady hands-on system building."
          align="center"
        />

        {/* Animated Vertical Timeline */}
        <div ref={timelineRef} className="relative mt-16">
          {/* Static track */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-0 w-px bg-[#00E599]/15 md:left-1/2 md:-translate-x-1/2"
          />
          {/* Scroll-driven animated spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reducedMotion ? 1 : spineScaleY }}
            className="absolute bottom-0 left-5 top-0 w-px origin-top bg-gradient-to-b from-[#00E599] via-[#00A86B] to-[#00E599]/20 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12">
            {EDUCATION.map((edu, idx) => {
              const isLeft = idx % 2 === 0
              return (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="relative pl-14 md:grid md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 top-6 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-[#00E599]/60 bg-[#050807] text-[#00E599] shadow-[0_0_20px_rgba(0,229,153,0.35)] md:left-1/2"
                  >
                    <GraduationCap className="h-4 w-4" />
                  </div>

                  {/* Card positioned left or right on desktop */}
                  <div
                    className={
                      isLeft
                        ? 'md:col-start-1 md:pr-6'
                        : 'md:col-start-2 md:pl-6'
                    }
                  >
                    <article className="luxury-card rounded-3xl p-6 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-[#00E599]/30 bg-[#00E599]/10 px-3 py-1 font-mono text-xs font-medium text-[#00E599]">
                          {edu.period}
                        </span>
                        <span className="font-mono text-sm font-semibold text-[#F5F7F5]">
                          {edu.metricLabel}:{' '}
                          <span className="text-[#00E599]">{edu.metricValue}</span>
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold text-[#F5F7F5]">
                        {edu.degree}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-[#A7BDB1]">
                        {edu.institution}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-[#00E599]/10 pt-4 text-xs leading-relaxed text-[#89978F]">
                        {edu.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </article>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Editorial Reflection Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="luxury-card mx-auto mt-16 max-w-3xl rounded-2xl p-6 text-center sm:p-8"
        >
          <p className="font-display text-lg font-medium leading-relaxed text-[#F5F7F5] sm:text-xl">
            &ldquo;<span className="text-emerald-gradient">{PROFILE.quote}</span>&rdquo;
          </p>
        </motion.blockquote>
      </SectionTransition>
    </section>
  )
}
