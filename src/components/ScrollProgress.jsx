import { motion, useScroll, useSpring } from 'motion/react'
import { useMotionPreferences } from '../hooks/useMotionPreferences'

/**
 * Fixed top scroll progress indicator bar.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const { reducedMotion } = useMotionPreferences()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent"
    >
      <motion.div
        style={{ scaleX: reducedMotion ? scrollYProgress : scaleX }}
        className="h-full origin-left bg-gradient-to-r from-[#00A86B] via-[#00E599] to-[#A7BDB1]"
      />
    </div>
  )
}
