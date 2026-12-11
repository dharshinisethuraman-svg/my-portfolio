import { NAV_ITEMS } from '../data/portfolioData'

/**
 * Fixed right-side full-page section indicator rail for quick desktop navigation.
 */
export function PageRail({ activeSection }) {
  return (
    <nav
      aria-label="Section page indicator"
      className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.id
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-label={`Jump to ${item.label} section`}
            aria-current={isActive ? 'location' : undefined}
            className="group relative flex items-center justify-end rounded-full p-1"
          >
            <span
              className="pointer-events-none absolute right-6 whitespace-nowrap rounded-full border border-[#00E599]/25 bg-[#050807]/95 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#00E599] opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 translate-x-1"
            >
              {item.index} · {item.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'h-6 w-1.5 bg-[#00E599] shadow-[0_0_12px_rgba(0,229,153,0.75)]'
                  : 'h-2 w-1.5 bg-[#A7BDB1]/30 group-hover:h-3.5 group-hover:bg-[#00E599]/70'
              }`}
            />
          </a>
        )
      })}
    </nav>
  )
}
