import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Terminal as TerminalIcon, X } from 'lucide-react'
import {
  CERTIFICATIONS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData'

const QUICK_COMMANDS = ['help', 'about', 'skills', 'projects', 'contact', 'clear']

function runCommand(raw) {
  const cmd = raw.trim().toLowerCase()

  switch (cmd) {
    case 'help':
      return [
        { type: 'accent', text: 'Available commands:' },
        { type: 'muted', text: '  about     — Background, degree & career focus' },
        { type: 'muted', text: '  skills    — Programming, backend, databases & AWS stack' },
        { type: 'muted', text: '  projects  — Featured software & cloud builds' },
        { type: 'muted', text: '  contact   — Email, GitHub & LinkedIn links' },
        { type: 'muted', text: '  clear     — Clear terminal output' },
      ]
    case 'about':
      return [
        { type: 'accent', text: `${PROFILE.name} // B.E. CSE (2023–2027)` },
        { type: 'text', text: PROFILE.aboutIntro },
        { type: 'muted', text: `Location: ${PROFILE.location} | CGPA: 8.44` },
      ]
    case 'skills':
      return SKILL_CATEGORIES.map((cat) => ({
        type: 'text',
        text: `${cat.title}: ${cat.items.map((i) => `${i.name} (${i.level})`).join(', ')}`,
      }))
    case 'projects':
      return [
        ...PROJECTS.map((p) => ({
          type: 'text',
          text: `[${p.number}] ${p.title}${p.status ? ` [${p.status}]` : ''} — ${p.technologies.join(', ')}`,
        })),
        {
          type: 'muted',
          text: `Certifications: ${CERTIFICATIONS.map((c) => c.title).join(' · ')}`,
        },
      ]
    case 'contact':
      return [
        { type: 'accent', text: 'Direct Channels:' },
        { type: 'text', text: `Email:    ${PROFILE.email}` },
        { type: 'text', text: `LinkedIn: ${PROFILE.linkedin}` },
        { type: 'text', text: `GitHub:   ${PROFILE.github}` },
      ]
    case '':
      return []
    default:
      return [
        {
          type: 'error',
          text: `Command not found: "${cmd}". Type "help" for available commands.`,
        },
      ]
  }
}

/**
 * Interactive Developer Terminal modal supporting help, about, skills, projects, contact, clear.
 */
export function DeveloperTerminal({ isOpen, onClose }) {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([
    {
      id: 'welcome-1',
      command: null,
      lines: [
        { type: 'accent', text: 'dharshini@portfolio:~$ interactive shell ready' },
        { type: 'muted', text: 'Type "help" or click a quick command below.' },
      ],
    },
  ])
  const inputRef = useRef(null)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80)
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [history])

  const execute = (rawCmd) => {
    const clean = rawCmd.trim()
    if (clean.toLowerCase() === 'clear') {
      setHistory([])
      setInput('')
      return
    }
    const output = runCommand(clean)
    setHistory((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random()}`,
        command: clean,
        lines: output,
      },
    ])
    setInput('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    execute(input)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Interactive developer terminal"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#00E599]/30 bg-[#070C0A] shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
          >
            {/* Title bar */}
            <div className="flex items-center justify-between border-b border-[#00E599]/15 bg-[#0B110E] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#00E599]/80" />
                <TerminalIcon className="ml-2 h-3.5 w-3.5 text-[#00E599]" />
                <span className="font-mono text-xs text-[#A7BDB1]">
                  dharshini@dev-shell
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="rounded-lg p-1 text-[#89978F] transition-colors hover:bg-[#101A14] hover:text-[#F5F7F5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Output area */}
            <div
              ref={scrollRef}
              className="h-72 overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:text-[13px]"
            >
              {history.map((entry) => (
                <div key={entry.id} className="mb-3">
                  {entry.command !== null && (
                    <div className="flex items-center gap-2 text-[#F5F7F5]">
                      <span className="text-[#00E599]">$</span>
                      <span>{entry.command}</span>
                    </div>
                  )}
                  <div className="mt-1 space-y-1">
                    {entry.lines.map((line, i) => (
                      <p
                        key={i}
                        className={
                          line.type === 'accent'
                            ? 'text-[#00E599]'
                            : line.type === 'error'
                              ? 'text-rose-400'
                              : line.type === 'muted'
                                ? 'text-[#89978F]'
                                : 'text-[#A7BDB1]'
                        }
                      >
                        {line.text}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick command pills */}
            <div className="flex flex-wrap gap-1.5 border-t border-[#00E599]/10 bg-[#0B110E]/70 px-4 py-2.5">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => execute(cmd)}
                  className="rounded-md border border-[#00E599]/20 bg-[#101A14] px-2.5 py-1 font-mono text-[11px] text-[#A7BDB1] transition-colors hover:border-[#00E599] hover:text-[#00E599]"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Prompt input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#00E599]/15 bg-[#050807] px-4 py-3 font-mono text-xs sm:text-[13px]"
            >
              <span className="text-[#00E599]" aria-hidden="true">
                dharshini:~$
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="type a command (e.g. help)"
                aria-label="Terminal command input"
                className="flex-1 bg-transparent text-[#F5F7F5] placeholder-[#89978F]/60 focus:outline-none"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
