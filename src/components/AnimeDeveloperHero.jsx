import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { PROFILE } from '../data/portfolioData'
import { useMotionPreferences } from '../hooks/useMotionPreferences'

/**
 * Calibrated pupil-tracking overlay aligned 1:1 to dharshini-developer.png (1024x576).
 * Only the irises/pupils move inside strict sclera clip paths; eyelids, glasses, and face stay untouched.
 */
export function AnimeDeveloperHero() {
  const { reducedMotion, isTouchDevice } = useMotionPreferences()
  const containerRef = useRef(null)
  const [gaze, setGaze] = useState({ x: 0, y: 0, active: false })

  const canTrack = !reducedMotion && !isTouchDevice

  useEffect(() => {
    if (!canTrack) {
      setGaze({ x: 0, y: 0, active: false })
      return
    }

    let rafId = null
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let pointerActive = false

    const animate = () => {
      currentX += (targetX - currentX) * 0.14
      currentY += (targetY - currentY) * 0.14

      const settledAtRest =
        !pointerActive && Math.abs(currentX) < 0.015 && Math.abs(currentY) < 0.015

      if (settledAtRest) {
        currentX = 0
        currentY = 0
        setGaze({ x: 0, y: 0, active: false })
      } else {
        setGaze({ x: currentX, y: currentY, active: true })
      }

      rafId = window.requestAnimationFrame(animate)
    }

    const handlePointerMove = (e) => {
      const container = containerRef.current
      if (!container) return

      const rect = container.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return

      // Eye bridge midpoint in normalized image coordinates (736 / 1024, 174 / 576)
      const eyeCenterX = rect.left + rect.width * 0.71875
      const eyeCenterY = rect.top + rect.height * 0.30208

      const dx = e.clientX - eyeCenterX
      const dy = e.clientY - eyeCenterY
      const distance = Math.hypot(dx, dy)

      if (distance < 4) {
        targetX = 0
        targetY = 0
      } else {
        const reach = Math.min(1, distance / 280)
        targetX = (dx / distance) * reach
        targetY = (dy / distance) * reach
      }
      pointerActive = true
    }

    const handlePointerLeave = () => {
      pointerActive = false
      targetX = 0
      targetY = 0
    }

    const handlePointerOut = (e) => {
      if (!e.relatedTarget) {
        handlePointerLeave()
      }
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerout', handlePointerOut)
    document.addEventListener('mouseleave', handlePointerLeave)
    window.addEventListener('blur', handlePointerLeave)
    rafId = window.requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerout', handlePointerOut)
      document.removeEventListener('mouseleave', handlePointerLeave)
      window.removeEventListener('blur', handlePointerLeave)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [canTrack])

  // Subtle bounded offsets in 1024x576 pixel space
  const leftDx = gaze.x * (gaze.x >= 0 ? 1.55 : 2.15)
  const leftDy = gaze.y * 0.95
  const rightDx = gaze.x * (gaze.x >= 0 ? 3.1 : 2.8)
  const rightDy = gaze.y * 1.15

  const overlayOpacity = canTrack && gaze.active ? 1 : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[740px] lg:max-w-none"
    >
      {/* Ambient emerald aura behind workspace */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[2rem] opacity-80 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 62% 38%, rgba(0, 229, 153, 0.2), rgba(0, 168, 107, 0.08) 48%, transparent 74%)',
        }}
      />

      {/* Full-composition container (preserves full 16:9 workspace, face, and laptop) */}
      <div
        ref={containerRef}
        className="relative aspect-video w-full overflow-hidden rounded-3xl border border-[#00E599]/20 bg-[#050807] shadow-[0_30px_90px_-28px_rgba(0,168,107,0.38)]"
      >
        <img
          src={PROFILE.heroImage}
          alt="Dharshini working on her laptop at an emerald-lit developer desk"
          width={1024}
          height={576}
          loading="eager"
          decoding="async"
          className="block h-full w-full select-none object-contain"
          draggable={false}
        />

        {/* Calibrated eye-tracking SVG layer (viewBox matches 1024x576 pixel grid 1:1) */}
        {canTrack && (
          <svg
            viewBox="0 0 1024 576"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-200"
            style={{ opacity: overlayOpacity }}
          >
            <defs>
              {/* Viewer's left eye sclera opening (inside upper lashes & lower eyelid) */}
              <clipPath id="dharshini-left-eye-clip">
                <path d="M 703.2 174.6 C 705.2 172.0, 711.2 171.3, 717.8 173.2 C 718.0 176.2, 716.6 178.5, 713.5 179.0 C 708.5 179.4, 704.2 178.4, 703.2 174.6 Z" />
              </clipPath>

              {/* Viewer's right eye sclera opening (inside upper lashes & lower eyelid) */}
              <clipPath id="dharshini-right-eye-clip">
                <path d="M 746.5 175.3 C 749.2 170.8, 757.5 169.2, 767.5 169.5 C 772.8 169.7, 775.8 170.8, 776.6 171.7 C 773.8 175.4, 767.6 177.8, 759.2 178.1 C 752.2 178.3, 747.8 177.2, 746.5 175.3 Z" />
              </clipPath>

              {/* Soft eyelid-shadowed sclera shading matching the illustration */}
              <linearGradient id="sclera-left-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9A8982" />
                <stop offset="32%" stopColor="#D3C2B9" />
                <stop offset="100%" stopColor="#DFD0C6" />
              </linearGradient>

              <linearGradient id="sclera-right-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9F8B84" />
                <stop offset="30%" stopColor="#D4BEB2" />
                <stop offset="100%" stopColor="#E1CBBF" />
              </linearGradient>

              <radialGradient id="iris-grad" cx="46%" cy="42%" r="58%">
                <stop offset="0%" stopColor="#140A06" />
                <stop offset="56%" stopColor="#26150E" />
                <stop offset="86%" stopColor="#3F2418" />
                <stop offset="100%" stopColor="#1B0E09" />
              </radialGradient>
            </defs>

            {/* Left Eye */}
            <g clipPath="url(#dharshini-left-eye-clip)">
              <rect x="701" y="170" width="20" height="12" fill="url(#sclera-left-grad)" />
              <g transform={`translate(${leftDx.toFixed(2)}, ${leftDy.toFixed(2)})`}>
                <ellipse cx="712.8" cy="175.3" rx="4.85" ry="5.1" fill="url(#iris-grad)" />
                <circle cx="712.8" cy="175.2" r="2.2" fill="#0C0604" />
                <ellipse
                  cx="713.8"
                  cy="178.2"
                  rx="2.3"
                  ry="0.9"
                  fill="#6E4431"
                  opacity="0.55"
                />
                <circle cx="710.6" cy="173.8" r="1.15" fill="#F8F5F2" opacity="0.92" />
              </g>
            </g>

            {/* Right Eye */}
            <g clipPath="url(#dharshini-right-eye-clip)">
              <rect x="745" y="168" width="34" height="13" fill="url(#sclera-right-grad)" />
              <g transform={`translate(${rightDx.toFixed(2)}, ${rightDy.toFixed(2)})`}>
                <ellipse cx="759.6" cy="173.8" rx="6.35" ry="5.95" fill="url(#iris-grad)" />
                <circle cx="759.6" cy="173.7" r="2.75" fill="#0C0604" />
                <ellipse
                  cx="761.0"
                  cy="177.1"
                  rx="3.0"
                  ry="1.15"
                  fill="#6E4431"
                  opacity="0.55"
                />
                <circle cx="756.5" cy="171.6" r="1.4" fill="#FAF7F4" opacity="0.94" />
                <circle cx="763.0" cy="175.8" r="0.7" fill="#EBD8CB" opacity="0.7" />
              </g>
            </g>
          </svg>
        )}

        {/* Seamless dark emerald perimeter blend into #050807 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(5,8,7,0.45) 0%, transparent 14%, transparent 88%, rgba(5,8,7,0.38) 100%), linear-gradient(180deg, rgba(5,8,7,0.28) 0%, transparent 16%, transparent 82%, rgba(5,8,7,0.58) 100%)',
          }}
        />
      </div>

      {/* Subtle caption/status pill underneath workspace without overlapping laptop or face */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="inline-flex items-center gap-2 text-xs text-[#89978F]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00E599] shadow-[0_0_8px_#00E599]" />
          <span className="font-mono">workspace // python · fastapi · aws</span>
        </div>
        {canTrack && (
          <span className="font-mono text-[11px] text-[#89978F]/80">
            interactive gaze active
          </span>
        )}
      </div>
    </motion.div>
  )
}
