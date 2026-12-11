import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowRight,
  CheckCircle2,
  Database,
  FileText,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Server,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import { useMotionPreferences } from '../hooks/useMotionPreferences'

/**
 * Animated Serverless Architecture Diagram: Browser -> API Gateway -> Lambda -> S3
 */
function ServerlessDiagram({ reducedMotion }) {
  const [activeStep, setActiveStep] = useState(0)
  const [pausedUntil, setPausedUntil] = useState(0)

  const nodes = [
    { id: 'browser', label: 'Browser', sub: 'PDF check & PUT', icon: Globe },
    { id: 'apigw', label: 'API Gateway', sub: 'CORS & routing', icon: ShieldCheck },
    { id: 'lambda', label: 'Lambda', sub: 'Pre-signed URL', icon: Zap },
    { id: 's3', label: 'AWS S3', sub: 'Direct upload', icon: HardDrive },
  ]

  useEffect(() => {
    if (reducedMotion) return
    const timer = window.setInterval(() => {
      if (Date.now() < pausedUntil) return
      setActiveStep((prev) => (prev + 1) % nodes.length)
    }, 1500)
    return () => window.clearInterval(timer)
  }, [reducedMotion, nodes.length, pausedUntil])

  const handleSelectNode = (idx) => {
    setActiveStep(idx)
    setPausedUntil(Date.now() + 6000)
  }

  const stepDescriptions = [
    '1. Browser validates PDF file type and requests upload URL',
    '2. API Gateway enforces CORS policies and routes request',
    '3. AWS Lambda generates a time-limited S3 pre-signed URL',
    '4. Browser uploads directly to S3 with zero IAM credential exposure',
  ]

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[#00E599]/18 bg-[#050807]/90 p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#00E599]">
          Architecture Flow
        </span>
        <span className="rounded-full border border-[#00E599]/20 bg-[#101A14] px-2.5 py-0.5 font-mono text-[10px] text-[#A7BDB1]">
          2-Step Serverless
        </span>
      </div>

      {/* Node Pipeline */}
      <div className="my-6 grid grid-cols-1 gap-3 sm:grid-cols-4 sm:gap-2">
        {nodes.map((node, idx) => {
          const Icon = node.icon
          const isCurrent = activeStep === idx
          return (
            <div key={node.id} className="relative flex items-center gap-2 sm:flex-col sm:text-center">
              <motion.button
                type="button"
                onClick={() => handleSelectNode(idx)}
                animate={
                  isCurrent && !reducedMotion
                    ? { scale: 1.04, borderColor: 'rgba(0, 229, 153, 0.75)' }
                    : { scale: 1, borderColor: 'rgba(0, 229, 153, 0.18)' }
                }
                transition={{ duration: 0.25 }}
                className={`relative z-10 flex w-full items-center gap-3 rounded-xl border bg-[#101A14] p-3 text-left transition-colors sm:flex-col sm:p-3.5 sm:text-center ${
                  isCurrent
                    ? 'shadow-[0_0_24px_rgba(0,229,153,0.22)]'
                    : 'hover:border-[#00E599]/40'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                    isCurrent
                      ? 'border-[#00E599]/60 bg-[#00E599]/15 text-[#00E599]'
                      : 'border-[#00E599]/15 bg-[#050807] text-[#A7BDB1]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-xs font-semibold text-[#F5F7F5]">
                    {node.label}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-[#89978F]">
                    {node.sub}
                  </p>
                </div>
              </motion.button>

              {idx < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden items-center justify-center text-[#00E599]/60 sm:absolute sm:-right-3 sm:top-1/2 sm:z-20 sm:flex sm:-translate-y-1/2"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Live step readout */}
      <div className="rounded-xl border border-[#00E599]/14 bg-[#0B110E] px-3.5 py-2.5 font-mono text-xs text-[#A7BDB1]">
        <span className="text-[#00E599]">$ </span>
        {stepDescriptions[activeStep]}
      </div>
    </div>
  )
}

/**
 * VoteReady RAG + FastAPI Pipeline Visualization
 */
function RagPipelineDiagram({ reducedMotion }) {
  const stages = [
    { icon: FileText, title: '4 Sample PDFs', detail: 'Text extraction' },
    { icon: Layers, title: 'Chunking', detail: 'Split & embed' },
    { icon: Database, title: 'PostgreSQL', detail: 'pgvector store' },
    { icon: Server, title: 'FastAPI', detail: '/health & /usage' },
  ]

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[#00E599]/18 bg-[#050807]/90 p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#00E599]">
          RAG Backend Pipeline
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00E599]/25 bg-[#101A14] px-2.5 py-0.5 font-mono text-[10px] text-[#00E599]">
          <GitBranch className="h-3 w-3" />
          GitHub Actions CI
        </span>
      </div>

      <div className="my-6 grid grid-cols-2 gap-3">
        {stages.map((stage, idx) => {
          const Icon = stage.icon
          return (
            <motion.div
              key={stage.title}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="flex items-center gap-3 rounded-xl border border-[#00E599]/15 bg-[#101A14] p-3"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#00E599]/25 bg-[#050807] text-[#00E599]">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-xs font-semibold text-[#F5F7F5]">
                  {stage.title}
                </p>
                <p className="text-[11px] text-[#89978F]">{stage.detail}</p>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="flex items-center justify-between rounded-xl border border-[#00E599]/14 bg-[#0B110E] px-3.5 py-2.5 font-mono text-[11px] text-[#A7BDB1]">
        <span>Dockerized FastAPI + pgvector</span>
        <span className="text-[#00E599]">In Development</span>
      </div>
    </div>
  )
}

/**
 * Hostel Ticket Lifecycle State Diagram
 */
function TicketLifecycleDiagram({ reducedMotion }) {
  const states = ['Create Request', 'View & Track', 'Update Status', 'Resolve']

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[#00E599]/18 bg-[#050807]/90 p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#00E599]">
          Ticket Lifecycle
        </span>
        <span className="rounded-full border border-[#00E599]/20 bg-[#101A14] px-2.5 py-0.5 font-mono text-[10px] text-[#A7BDB1]">
          SQLite Persistence
        </span>
      </div>

      <div className="my-6 space-y-2.5">
        {states.map((label, idx) => (
          <motion.div
            key={label}
            initial={reducedMotion ? false : { opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.35, delay: idx * 0.08 }}
            className="flex items-center justify-between rounded-xl border border-[#00E599]/15 bg-[#101A14] px-4 py-2.5"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[#00E599]">
                0{idx + 1}
              </span>
              <span className="text-xs font-medium text-[#F5F7F5]">{label}</span>
            </div>
            <CheckCircle2 className="h-4 w-4 text-[#00A86B]" />
          </motion.div>
        ))}
      </div>

      <div className="rounded-xl border border-[#00E599]/14 bg-[#0B110E] px-3.5 py-2.5 font-mono text-[11px] text-[#A7BDB1]">
        Structured SQLite tables replacing manual tracking
      </div>
    </div>
  )
}

export function ProjectDiagram({ type }) {
  const { reducedMotion } = useMotionPreferences()

  if (type === 'serverless') return <ServerlessDiagram reducedMotion={reducedMotion} />
  if (type === 'rag') return <RagPipelineDiagram reducedMotion={reducedMotion} />
  return <TicketLifecycleDiagram reducedMotion={reducedMotion} />
}
