import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowDownRight, FileDown } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons'
import { PROFILE } from '../data/portfolioData'
import { useMotionPreferences } from '../hooks/useMotionPreferences'
import { AnimeDeveloperHero } from '../components/AnimeDeveloperHero'
import { SectionTransition } from '../components/SectionTransition'

const FLOATING_BADGES = [
  { label: 'Python', delay: 0.2 },
  { label: 'FastAPI', delay: 0.35 },
  { label: 'PostgreSQL + pgvector', delay: 0.5 },
  { label: 'AWS Serverless', delay: 0.65 },
]

/**
 * Section 01 - Signature Hero with left editorial intro & right interactive anime workspace.
 */
export function HeroSection() {
  const { reducedMotion } = useMotionPreferences()
  const [roleIndex, setRoleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reducedMotion) return

    const currentRole = PROFILE.roles[roleIndex]
    let timeoutId

    if (!deleting && charIndex < currentRole.length) {
      timeoutId = window.setTimeout(() => setCharIndex((c) => c + 1), 58)
    } else if (!deleting && charIndex === currentRole.length) {
      timeoutId = window.setTimeout(() => setDeleting(true), 1750)
    } else if (deleting && charIndex > 0) {
      timeoutId = window.setTimeout(() => setCharIndex((c) => c - 1), 28)
    } else {
      timeoutId = window.setTimeout(() => {
        setDeleting(false)
        setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length)
      }, 260)
    }

    return () => window.clearTimeout(timeoutId)
  }, [charIndex, deleting, roleIndex, reducedMotion])

  const displayedRole = reducedMotion
    ? PROFILE.roles.join(' · ')
    : PROFILE.roles[roleIndex].slice(0, charIndex)

  return (
    <section
      id="home"
      className="fullpage-section relative flex items-center overflow-hidden bg-[#050807] pt-24 pb-16 lg:pt-20"
    >
      {/* Subtle luxury emerald lighting & grid */}
      <div
        aria-hidden="true"
        className="bg-grid-emerald pointer-events-none absolute inset-0 opacity-45"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 40%, black 35%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[460px] w-[460px] rounded-full blur-[140px]"
        style={{ background: 'rgba(0, 168, 107, 0.14)' }}
      />

      <SectionTransition
        sectionKey="home"
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_1.18fr] lg:gap-12">
          {/* Left: Introduction & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#00E599]/25 bg-[#101A14]/90 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#00E599] shadow-[0_0_10px_#00E599]" />
              <span className="font-mono text-xs font-medium tracking-wide text-[#A7BDB1]">
                01 // B.E. CSE &rsquo;27 · Dharshini SR
              </span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#F5F7F5] sm:text-5xl xl:text-[3.55rem]">
              Building Ideas Into{' '}
              <span className="text-emerald-gradient">Digital Experiences.</span>
            </h1>

            {/* Animated Role Line */}
            <div
              className="mt-5 flex min-h-[2rem] items-center gap-2 font-mono text-base font-medium text-[#00E599] sm:text-lg"
              aria-live="polite"
            >
              <span className="text-[#89978F]" aria-hidden="true">
                &gt;
              </span>
              <span>{displayedRole}</span>
              {!reducedMotion && (
                <span
                  aria-hidden="true"
                  className="inline-block h-5 w-[2px] animate-pulse bg-[#00E599]"
                />
              )}
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A7BDB1] sm:text-[1.0625rem]">
              {PROFILE.heroIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-[#00E599] px-6 py-3.5 text-sm font-semibold text-[#050807] shadow-[0_0_32px_rgba(0,229,153,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#19f0a8] hover:shadow-[0_0_40px_rgba(0,229,153,0.45)]"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full border border-[#00E599]/30 bg-[#101A14]/90 px-6 py-3.5 text-sm font-semibold text-[#F5F7F5] transition-all hover:-translate-y-0.5 hover:border-[#00E599] hover:text-[#00E599]"
              >
                <FileDown className="h-4 w-4 text-[#00E599]" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links & Tech Pills */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#00E599]/12 pt-6">
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dharshini's GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#00E599]/20 bg-[#101A14] text-[#A7BDB1] transition-all hover:-translate-y-0.5 hover:border-[#00E599] hover:text-[#00E599]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dharshini's LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#00E599]/20 bg-[#101A14] text-[#A7BDB1] transition-all hover:-translate-y-0.5 hover:border-[#00E599] hover:text-[#00E599]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>

              <span className="hidden h-5 w-px bg-[#00E599]/20 sm:inline-block" aria-hidden="true" />

              <div className="flex flex-wrap gap-2">
                {FLOATING_BADGES.map((badge, idx) => (
                  <motion.span
                    key={badge.label}
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={
                      reducedMotion
                        ? undefined
                        : {
                            opacity: 1,
                            y: [0, -3, 0],
                          }
                    }
                    transition={
                      reducedMotion
                        ? undefined
                        : {
                            opacity: { delay: badge.delay, duration: 0.4 },
                            y: {
                              delay: badge.delay + idx * 0.25,
                              duration: 4.5,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            },
                          }
                    }
                    className="rounded-full border border-[#00E599]/15 bg-[#0B110E] px-3 py-1 font-mono text-[11px] text-[#A7BDB1]"
                  >
                    {badge.label}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Personalized Anime Developer Illustration with Eye Tracking */}
          <AnimeDeveloperHero />
        </div>
      </SectionTransition>
    </section>
  )
}
