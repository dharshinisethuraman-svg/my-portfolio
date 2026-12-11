import { useEffect, useMemo, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { NAV_ITEMS } from './data/portfolioData'
import { useActiveSection } from './hooks/useActiveSection'
import { useMotionPreferences } from './hooks/useMotionPreferences'
import { LoadingScreen } from './components/LoadingScreen'
import { ScrollProgress } from './components/ScrollProgress'
import { CursorGlow } from './components/CursorGlow'
import { Navbar } from './components/Navbar'
import { PageRail } from './components/PageRail'
import { DeveloperTerminal } from './components/DeveloperTerminal'
import { Footer } from './components/Footer'
import { HeroSection } from './sections/HeroSection'
import { AboutSection } from './sections/AboutSection'
import { SkillsSection } from './sections/SkillsSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { EducationSection } from './sections/EducationSection'
import { CertificationsSection } from './sections/CertificationsSection'
import { ContactSection } from './sections/ContactSection'

export default function App() {
  const { reducedMotion } = useMotionPreferences()
  const [loading, setLoading] = useState(!reducedMotion)
  const [terminalOpen, setTerminalOpen] = useState(false)

  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), [])
  const activeSection = useActiveSection(sectionIds)

  // Allow Ctrl+K / Cmd+K for terminal, and PageDown/PageUp for full-page section navigation
  useEffect(() => {
    const handleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setTerminalOpen((prev) => !prev)
        return
      }

      if (terminalOpen) return
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return

      if (e.key === 'PageDown' || e.key === 'PageUp') {
        const currentIdx = sectionIds.indexOf(activeSection)
        if (currentIdx === -1) return
        const nextIdx =
          e.key === 'PageDown'
            ? Math.min(sectionIds.length - 1, currentIdx + 1)
            : Math.max(0, currentIdx - 1)
        if (nextIdx !== currentIdx) {
          e.preventDefault()
          document.getElementById(sectionIds[nextIdx])?.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
          })
        }
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [activeSection, sectionIds, terminalOpen, reducedMotion])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050807] text-[#F5F7F5]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-lg focus:bg-[#00E599] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#050807]"
        >
          Skip to main content
        </a>

        <LoadingScreen
          isVisible={loading}
          onComplete={() => setLoading(false)}
          reducedMotion={reducedMotion}
        />

        <ScrollProgress />
        <CursorGlow />

        <Navbar
          activeSection={activeSection}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
        <PageRail activeSection={activeSection} />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <CertificationsSection />
          <ContactSection />
        </main>

        <Footer />

        <DeveloperTerminal
          isOpen={terminalOpen}
          onClose={() => setTerminalOpen(false)}
        />
      </div>
    </MotionConfig>
  )
}
