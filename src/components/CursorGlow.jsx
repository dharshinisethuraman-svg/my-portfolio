import { useEffect, useState } from 'react'
import { useMotionPreferences } from '../hooks/useMotionPreferences'

/**
 * Subtle ambient emerald glow tracking the desktop cursor.
 * Automatically disabled on touch devices and reduced-motion setups.
 */
export function CursorGlow() {
  const { reducedMotion, isTouchDevice } = useMotionPreferences()
  const [pos, setPos] = useState({ x: -500, y: -500, visible: false })

  useEffect(() => {
    if (reducedMotion || isTouchDevice) return

    let rafId = null
    let targetX = -500
    let targetY = -500
    let currentX = -500
    let currentY = -500
    let isVisible = false

    const tick = () => {
      currentX += (targetX - currentX) * 0.16
      currentY += (targetY - currentY) * 0.16
      setPos({ x: currentX, y: currentY, visible: isVisible })
      rafId = window.requestAnimationFrame(tick)
    }

    const handleMove = (e) => {
      targetX = e.clientX
      targetY = e.clientY
      if (!isVisible) {
        currentX = targetX
        currentY = targetY
        isVisible = true
      }
    }

    const handleLeave = () => {
      isVisible = false
      setPos((prev) => ({ ...prev, visible: false }))
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [reducedMotion, isTouchDevice])

  if (reducedMotion || isTouchDevice) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden transition-opacity duration-300"
      style={{ opacity: pos.visible ? 1 : 0 }}
    >
      <div
        className="absolute h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          background:
            'radial-gradient(circle, rgba(0, 229, 153, 0.085) 0%, rgba(0, 168, 107, 0.03) 40%, transparent 72%)',
        }}
      />
    </div>
  )
}
