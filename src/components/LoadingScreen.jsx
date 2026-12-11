import { useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'

/**
 * Brief animated DS monogram intro overlay.
 * Automatically skips immediately when reduced motion is enabled.
 */
export function LoadingScreen({ isVisible, onComplete, reducedMotion }) {
  useEffect(() => {
    if (!isVisible) return
    if (reducedMotion) {
      onComplete()
      return
    }
    const timer = window.setTimeout(onComplete, 950)
    return () => window.clearTimeout(timer)
  }, [isVisible, onComplete, reducedMotion])

  return (
    <AnimatePresence>
      {isVisible && !reducedMotion && (
        <motion.div
          key="ds-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050807]"
          aria-label="Loading portfolio"
          role="status"
        >
          <div className="relative flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.78, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-[#00E599]/35 bg-[#0B110E] shadow-[0_0_50px_rgba(0,229,153,0.18)]"
            >
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.35 }}
                className="font-display text-3xl font-bold tracking-tight text-[#F5F7F5]"
              >
                D<span className="text-[#00E599]">S</span>
              </motion.span>
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.2, duration: 0.55, ease: 'easeInOut' }}
                className="absolute -bottom-px left-3 right-3 h-[2px] origin-left bg-gradient-to-r from-[#00A86B] via-[#00E599] to-transparent"
              />
            </motion.div>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.3 }}
            className="mt-5 font-mono text-xs uppercase tracking-[0.28em] text-[#89978F]"
          >
            Dharshini SR
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
