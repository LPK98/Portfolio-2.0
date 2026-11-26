import { motion } from 'framer-motion'
import type { CSSProperties } from 'react'
import type { Skill } from '../../../data/skills'
import { TechLogo } from './shared'
import { EASE_OUT_EXPO, HOVER_GLOW } from './styles'

/**
 * Data stores as stacked layers. From `sm` up each layer steps a little to
 * the right, so the list reads as a staircase of storage rather than a grid.
 */
export function DatabaseStack({ skills }: { skills: Skill[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {skills.map((skill, i) => (
        <motion.li
          key={skill.name}
          className="sm:ml-[calc(var(--step)*0.75rem)] xl:ml-[calc(var(--step)*1.1rem)]"
          style={{ '--step': i } as CSSProperties}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -8% 0px' }}
          transition={{ duration: 0.6, delay: 0.1 + i * 0.07, ease: EASE_OUT_EXPO }}
        >
          <div
            className={`glass group flex items-center gap-3.5 rounded-full py-1.5 pl-1.5 pr-5 hover:translate-x-1.5 ${HOVER_GLOW}`}
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/[0.08] bg-ink">
              <TechLogo src={skill.logo} className="size-6 transition-transform duration-300 ease-out-expo group-hover:scale-110" />
            </span>
            <span className="font-display text-[1.05rem] font-semibold">{skill.name}</span>
            <span className="ml-auto whitespace-nowrap pl-2 text-right text-xs text-mist sm:text-sm">{skill.note}</span>
          </div>
        </motion.li>
      ))}
    </ul>
  )
}
