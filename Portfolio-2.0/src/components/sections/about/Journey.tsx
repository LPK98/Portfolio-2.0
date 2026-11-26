import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { Layers, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { timeline } from '../../../data/experience'
import { about } from '../../../data/profile'
import { projects } from '../../../data/projects'

const EASE = [0.16, 1, 0.3, 1] as const

interface Chapter {
  id: string
  label: string
  icon: LucideIcon
  title: string
  organization: string
  period: string
  summary: string
}

// Education and the internship come from the Experience timeline (stored most
// recent first, so reversed here); the last two chapters are About-only.
const chapters: Chapter[] = [
  ...[...timeline].reverse().map((entry) => ({
    id: entry.id,
    label: entry.kind,
    icon: entry.icon,
    title: entry.role,
    organization: entry.organization,
    period: entry.period,
    summary: entry.summary,
  })),
  {
    id: 'building',
    label: 'Building',
    icon: Layers,
    title: about.buildingChapter.title,
    organization: `${projects.length} featured projects`,
    period: '',
    summary: about.buildingChapter.summary,
  },
  {
    id: 'growing',
    label: 'Growing',
    icon: Sparkles,
    title: about.growingChapter.title,
    organization: about.growingChapter.organization,
    period: '',
    summary: about.growingChapter.summary,
  },
]

// Node size and column gap, shared by the markup and the progress maths.
const NODE = '2.75rem'
const GAP = '1.5rem'

/**
 * Four chapters on one rail: horizontal from `lg`, vertical below. The rail
 * draws itself in when scrolled into view; hovering a chapter lights the rail
 * and every node up to it.
 */
export function Journey() {
  const [active, setActive] = useState<number | null>(null)
  const count = chapters.length

  return (
    <div>
      <h3 className="font-display text-2xl font-bold tracking-tight [font-stretch:90%] sm:text-[1.75rem]">My journey</h3>

      {/* lg:grid-cols-4 matches the four chapters; update it if chapters are added. */}
      <ol className="relative mt-8 grid gap-8 lg:mt-10 lg:grid-cols-4 lg:gap-6">
        {/* Base rail: vertical on phones and tablets, horizontal from lg. */}
        <span aria-hidden="true" className="absolute bottom-0 left-[1.375rem] top-0 w-px bg-lilac/15 lg:inset-x-0 lg:bottom-auto lg:top-[1.375rem] lg:h-px lg:w-auto" />
        <motion.span
          aria-hidden="true"
          className="absolute bottom-0 left-[1.375rem] top-0 w-px origin-top bg-gradient-to-b from-neon via-lilac to-lilac/0 lg:inset-x-0 lg:bottom-auto lg:top-[1.375rem] lg:h-px lg:w-auto lg:origin-left lg:bg-gradient-to-r"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        {/* Hover progress (desktop): runs from the first node to the hovered one. */}
        <span
          aria-hidden="true"
          className="absolute left-0 top-[1.3rem] hidden h-[3px] rounded-full bg-gradient-to-r from-lilac to-neon shadow-[0_0_14px_rgb(217_70_239/0.8)] transition-[width,opacity] duration-500 ease-out-expo lg:block"
          style={{
            width: active === null ? '0px' : `calc(${active} * (100% + ${GAP}) / ${count} + ${NODE} / 2)`,
            opacity: active === null ? 0 : 1,
          }}
        />

        {chapters.map((chapter, i) => {
          const Icon = chapter.icon
          const lit = active !== null && i <= active
          return (
            <motion.li
              key={chapter.id}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className="relative grid grid-cols-[2.75rem_1fr] gap-4 sm:gap-5 lg:block"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.12, ease: EASE }}
            >
              <span
                aria-hidden="true"
                className={`relative z-10 grid size-11 place-items-center rounded-full border bg-ink-2 shadow-[0_0_0_6px_var(--color-ink)] transition-[border-color,color,box-shadow] duration-500 ${
                  lit
                    ? 'border-lilac text-white shadow-[0_0_0_6px_var(--color-ink),0_0_26px_-2px_rgb(217_70_239/0.75)]'
                    : 'border-lilac/30 text-lilac'
                }`}
              >
                <Icon className="size-[1.1rem]" />
              </span>

              <div className="pt-1 lg:mt-6 lg:pt-0 lg:pr-4">
                <p className="text-xs font-semibold text-lilac">
                  {chapter.label}
                  {chapter.period && <span className="text-mist"> {chapter.period}</span>}
                </p>
                <h4 className="mt-1 font-display text-xl font-bold leading-snug [font-stretch:90%]">{chapter.title}</h4>
                <p className="text-sm font-semibold text-white/70">{chapter.organization}</p>
                <p className={`mt-2.5 max-w-[46ch] text-sm leading-relaxed transition-colors duration-500 ${lit ? 'text-white/85' : 'text-mist'}`}>
                  {chapter.summary}
                </p>
              </div>
            </motion.li>
          )
        })}
      </ol>
    </div>
  )
}
