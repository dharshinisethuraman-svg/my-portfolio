import { useEffect, useState } from 'react'

/**
 * Detects reduced-motion preference and coarse/touch pointer devices.
 */
export function useMotionPreferences() {
  const [prefs, setPrefs] = useState(() => {
    if (typeof window === 'undefined') {
      return { reducedMotion: false, isTouchDevice: false }
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isTouchDevice =
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(hover: none)').matches ||
      navigator.maxTouchPoints > 0
    return { reducedMotion, isTouchDevice }
  })

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointerQuery = window.matchMedia('(pointer: coarse)')
    const hoverQuery = window.matchMedia('(hover: none)')

    const update = () => {
      setPrefs({
        reducedMotion: motionQuery.matches,
        isTouchDevice:
          pointerQuery.matches || hoverQuery.matches || navigator.maxTouchPoints > 0,
      })
    }

    motionQuery.addEventListener('change', update)
    pointerQuery.addEventListener('change', update)
    hoverQuery.addEventListener('change', update)
    return () => {
      motionQuery.removeEventListener('change', update)
      pointerQuery.removeEventListener('change', update)
      hoverQuery.removeEventListener('change', update)
    }
  }, [])

  return prefs
}
