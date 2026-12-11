import { motion } from 'motion/react'

/**
 * Editorial section header with section index, subtle emerald hairline, and heading reveal.
 */
export function SectionHeader({ index, eyebrow, title, subtitle, align = 'left' }) {
  const isCentered = align === 'center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`flex items-center gap-3 ${
          isCentered ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="font-mono text-xs font-medium text-[#00E599]">{index}</span>
        <span className="h-px w-8 bg-[#00A86B]/60" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A7BDB1]">
          {eyebrow}
        </span>
      </div>

      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F7F5] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[#89978F] sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
