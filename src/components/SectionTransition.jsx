import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { useMotionPreferences } from '../hooks/useMotionPreferences'

const SECTION_VARIANTS = {
  home: {
    hidden: { opacity: 0, y: 20, scale: 0.985 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  about: {
    hidden: { opacity: 0, y: 30, scale: 0.975 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  skills: {
    hidden: { opacity: 0, y: 24, scale: 0.96 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  projects: {
    hidden: { opacity: 0, y: 34, scale: 0.975 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  education: {
    hidden: { opacity: 0, y: 28, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  certifications: {
    hidden: { opacity: 0, y: 26, scale: 0.965 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  contact: {
    hidden: { opacity: 0, y: 28, scale: 0.975 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
}

/**
 * Full-page section entrance wrapper providing unique per-section fade,
 * vertical motion, and subtle scale transitions while respecting reduced motion.
 */
export function SectionTransition({ sectionKey, children, className = '' }) {
  const { reducedMotion } = useMotionPreferences()
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: false,
    margin: '-8% 0px -8% 0px',
  })

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  const variants = SECTION_VARIANTS[sectionKey] ?? SECTION_VARIANTS.home

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
      transition={{
        duration: 0.62,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
