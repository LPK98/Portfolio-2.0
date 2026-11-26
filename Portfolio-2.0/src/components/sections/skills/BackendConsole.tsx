import { motion } from 'framer-motion'
import type { Skill } from '../../../data/skills'
import { TechLogo } from './shared'
import { EASE_OUT_EXPO } from './styles'

/**
 * Backend tools inside a terminal-style window. A thin line runs down through
 * every logo with a pulse of light travelling along it, like a request moving
 * through a service. Skills come in language → framework pairs, so a small gap
 * opens before each new pair.
 */
export function BackendConsole({ skills }: { skills: Skill[] }) {
  return (
    <div className="glass overflow-hidden rounded-3xl">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-5 py-3.5">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-neon/70" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-violet/60" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-lilac/30" />
        <span className="ml-3 font-mono text-xs text-mist">~/backend/services</span>
      </div>

      <ul className="relative p-3 sm:p-4">
        <span
          aria-hidden="true"
          className="absolute bottom-8 left-[2.75rem] top-8 w-px overflow-hidden bg-lilac/15 sm:left-12"
        >
          <span className="animate-pipeline absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-transparent via-lilac to-transparent" />
        </span>

        {skills.map((skill, i) => (
          <motion.li
            key={skill.name}
            className={i > 0 && i % 2 === 0 ? 'mt-2' : ''}
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '0px 0px -8% 0px' }}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.06, ease: EASE_OUT_EXPO }}
          >
            <div className="group flex items-center gap-4 rounded-2xl px-3 py-2 transition-[background-color,translate] duration-300 ease-out-expo hover:translate-x-1 hover:bg-violet/10 active:bg-violet/10">
              {/* Solid fill so the pipeline line passes behind the logo, not through it. */}
              <span className="relative grid size-10 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-ink-2 transition-[border-color,box-shadow] duration-300 group-hover:border-lilac/50 group-hover:shadow-[0_0_22px_-6px_rgb(168_85_247/0.8)] group-active:border-lilac/50">
                <TechLogo src={skill.logo} />
              </span>
              <span className="font-display text-[1.05rem] font-semibold">{skill.name}</span>
              <span className="ml-auto text-right text-xs text-mist sm:text-sm">{skill.note}</span>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
