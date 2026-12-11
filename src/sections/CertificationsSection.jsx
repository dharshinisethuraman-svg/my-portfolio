import { motion } from 'motion/react'
import { Award, Cpu, ExternalLink, Globe } from 'lucide-react'
import { CERTIFICATIONS } from '../data/portfolioData'
import { SectionHeader } from '../components/SectionHeader'
import { SectionTransition } from '../components/SectionTransition'

const CERT_ICONS = {
  'aws-ccp': Award,
  'infosys-ai': Cpu,
  'simplilearn-web-ai': Globe,
}

/**
 * Section 06 - Luxury Certification Gallery with verified Credly credential link where available.
 */
export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="fullpage-section relative flex items-center border-y border-[#00E599]/10 bg-[#0B110E] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/3 h-[340px] w-[340px] rounded-full blur-[150px]"
        style={{ background: 'rgba(0, 168, 107, 0.1)' }}
      />

      <SectionTransition
        sectionKey="certifications"
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8"
      >
        <SectionHeader
          index="06"
          eyebrow="Certifications"
          title="Verified credentials & focused learning."
          subtitle="Cloud fundamentals and applied AI certifications supporting backend and web engineering."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon = CERT_ICONS[cert.id] ?? Award
            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="luxury-card group flex flex-col justify-between rounded-3xl p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00E599]/30 bg-[#050807] text-[#00E599] shadow-[0_0_24px_rgba(0,229,153,0.14)] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-[#00E599]/20 bg-[#050807] px-3 py-1 font-mono text-[11px] text-[#A7BDB1]">
                      {cert.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold leading-snug text-[#F5F7F5]">
                    {cert.title}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#00E599]">
                    <span>{cert.issuer}</span>
                    {cert.date && (
                      <>
                        <span aria-hidden="true" className="text-[#89978F]">
                          ·
                        </span>
                        <span className="font-mono text-[#A7BDB1]">{cert.date}</span>
                      </>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#89978F]">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#00E599]/12 pt-5">
                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#00E599] transition-colors hover:text-[#F5F7F5]"
                    >
                      <span>{cert.verifyLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-[#89978F]">
                      Certificate completed
                    </span>
                  )}
                </div>
              </motion.article>
            )
          })}
        </div>
      </SectionTransition>
    </section>
  )
}
