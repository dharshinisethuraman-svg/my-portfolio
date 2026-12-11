import { ArrowUp, Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'
import { NAV_ITEMS, PROFILE } from '../data/portfolioData'

/**
 * Luxury signature footer featuring the DHARSHINI editorial wordmark.
 */
export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#00E599]/14 bg-[#0B110E] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#00E599]/12 pb-10 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00E599]/35 bg-[#050807] font-display text-sm font-bold text-[#F5F7F5]">
                D<span className="text-[#00E599]">S</span>
              </span>
              <span className="font-display text-base font-semibold text-[#F5F7F5]">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[#89978F]">
              Computer Science Engineering undergraduate building practical software
              with Python, FastAPI, SQL/pgvector, and AWS.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-medium text-[#A7BDB1] transition-colors hover:text-[#00E599]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Dharshini"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00E599]/20 bg-[#050807] text-[#A7BDB1] transition-colors hover:border-[#00E599] hover:text-[#00E599]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00E599]/20 bg-[#050807] text-[#A7BDB1] transition-colors hover:border-[#00E599] hover:text-[#00E599]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00E599]/20 bg-[#050807] text-[#A7BDB1] transition-colors hover:border-[#00E599] hover:text-[#00E599]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00E599]/30 bg-[#101A14] text-[#00E599] transition-colors hover:bg-[#00E599] hover:text-[#050807]"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Signature DHARSHINI Wordmark */}
        <div className="py-10 text-center">
          <p
            aria-label="Dharshini signature wordmark"
            className="select-none font-display text-[clamp(3rem,12vw,9rem)] font-bold leading-none tracking-[0.14em] text-transparent"
            style={{
              WebkitTextStroke: '1px rgba(0, 229, 153, 0.24)',
              backgroundImage:
                'linear-gradient(180deg, rgba(245,247,245,0.14) 0%, rgba(0,229,153,0.04) 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
            }}
          >
            DHARSHINI
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 text-xs text-[#89978F] sm:flex-row">
          <p>Designed &amp; Built by Dharshini SR</p>
          <p className="font-mono text-[11px] text-[#89978F]/80">
            Black &amp; Emerald Luxury Portfolio · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  )
}
