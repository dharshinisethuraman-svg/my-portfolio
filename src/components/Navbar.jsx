import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, Terminal, X, FileDown } from 'lucide-react'
import { NAV_ITEMS, PROFILE } from '../data/portfolioData'

/**
 * Fixed glassmorphism navigation bar with active-section indicator,
 * interactive terminal trigger, and accessible mobile menu.
 */
export function Navbar({ activeSection, onOpenTerminal }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav py-3' : 'bg-[#050807]/45 backdrop-blur-md py-4'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#home"
          className="group flex items-center gap-3 rounded-lg py-1 pr-2"
          aria-label="Dharshini SR Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00E599]/35 bg-[#101A14] font-display text-sm font-bold text-[#F5F7F5] shadow-[0_0_20px_rgba(0,229,153,0.14)] transition-colors group-hover:border-[#00E599]">
            D<span className="text-[#00E599]">S</span>
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-wide text-[#F5F7F5] sm:inline">
            dharshini<span className="text-[#00E599]">.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 rounded-full border border-[#00E599]/12 bg-[#0B110E]/80 p-1 isolate lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative block rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'font-semibold text-[#050807]'
                      : 'text-[#A7BDB1] hover:text-[#F5F7F5]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-full bg-[#00E599] shadow-[0_0_20px_rgba(0,229,153,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenTerminal}
            aria-label="Open interactive developer terminal"
            className="inline-flex items-center gap-2 rounded-full border border-[#00E599]/25 bg-[#101A14]/90 px-3.5 py-2 font-mono text-xs font-medium text-[#A7BDB1] transition-all hover:border-[#00E599]/60 hover:text-[#00E599]"
          >
            <Terminal className="h-3.5 w-3.5 text-[#00E599]" />
            <span className="hidden sm:inline">terminal</span>
          </button>

          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFileName}
            className="hidden items-center gap-1.5 rounded-full bg-[#00A86B] px-4 py-2 text-xs font-semibold text-[#050807] transition-all hover:bg-[#00E599] hover:shadow-[0_0_24px_rgba(0,229,153,0.35)] sm:inline-flex"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#00E599]/20 bg-[#101A14] text-[#F5F7F5] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#00E599]/15 bg-[#050807]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleLinkClick}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#00E599]/12 text-[#00E599]'
                        : 'text-[#A7BDB1] hover:bg-[#101A14] hover:text-[#F5F7F5]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#89978F]">{item.index}</span>
                  </a>
                )
              })}
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                onClick={handleLinkClick}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#00A86B] px-4 py-3 text-sm font-semibold text-[#050807]"
              >
                <FileDown className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
