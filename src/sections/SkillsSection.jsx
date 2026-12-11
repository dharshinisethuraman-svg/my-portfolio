import { useState } from 'react'
import { motion } from 'motion/react'
import { Cloud, Code2, Database, Layout, Server, Wrench } from 'lucide-react'
import { CORE_CONCEPTS, SKILL_CATEGORIES } from '../data/portfolioData'
import { SectionHeader } from '../components/SectionHeader'
import { SectionTransition } from '../components/SectionTransition'

const CATEGORY_ICONS = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  cloud: Cloud,
  tools: Wrench,
}

const LEVEL_STYLES = {
  'Hands-on':
    'border-[#00E599]/40 bg-[#00E599]/12 text-[#00E599]',
  Familiar:
    'border-[#00A86B]/30 bg-[#00A86B]/10 text-[#A7BDB1]',
  Basic:
    'border-[#89978F]/25 bg-[#050807]/70 text-[#89978F]',
}

/**
 * Section 03 - Interactive Technical Skills Grid with honest level labels (Hands-on, Familiar, Basic).
 */
export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory)

  return (
    <section
      id="skills"
      className="fullpage-section relative flex items-center bg-[#050807] py-24 sm:py-28"
    >
      <SectionTransition
        sectionKey="skills"
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            index="03"
            eyebrow="Technical Skills"
            title="Tools & technologies I build with."
            subtitle="Organized honestly by experience level: Hands-on, Familiar, and Basic."
          />

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-[#00E599] text-[#050807] shadow-[0_0_20px_rgba(0,229,153,0.3)]'
                  : 'border border-[#00E599]/20 bg-[#101A14] text-[#A7BDB1] hover:border-[#00E599]/50 hover:text-[#F5F7F5]'
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#00E599] text-[#050807] shadow-[0_0_20px_rgba(0,229,153,0.3)]'
                    : 'border border-[#00E599]/20 bg-[#101A14] text-[#A7BDB1] hover:border-[#00E599]/50 hover:text-[#F5F7F5]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Cards Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2
            return (
              <motion.article
                key={category.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="luxury-card group flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00E599]/25 bg-[#050807] text-[#00E599] transition-colors group-hover:border-[#00E599]/60">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#F5F7F5]">
                          {category.title}
                        </h3>
                        <p className="text-xs text-[#89978F]">{category.subtitle}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#89978F]">
                      {String(category.items.length).padStart(2, '0')}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-2.5">
                    {category.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between rounded-xl border border-[#00E599]/10 bg-[#050807]/70 px-3.5 py-2.5 transition-colors group-hover:border-[#00E599]/20"
                      >
                        <span className="text-sm font-medium text-[#F5F7F5]">
                          {item.name}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                            LEVEL_STYLES[item.level]
                          }`}
                        >
                          {item.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Core Engineering Concepts */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-8 rounded-2xl border border-[#00E599]/14 bg-[#0B110E] p-5 sm:p-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-[#00E599]">
              Engineering Concepts
            </span>
            <div className="flex flex-wrap gap-2">
              {CORE_CONCEPTS.map((concept) => (
                <span
                  key={concept}
                  className="rounded-full border border-[#00E599]/15 bg-[#101A14] px-3 py-1 text-xs text-[#A7BDB1] transition-colors hover:border-[#00E599]/45 hover:text-[#F5F7F5]"
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </SectionTransition>
    </section>
  )
}
