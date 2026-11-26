import { motion } from 'framer-motion'
import type { Skill } from '../../../data/skills'
import { TechLogo } from './shared'
import { EASE_OUT_EXPO, HOVER_GLOW } from './styles'

// Ring radii as a percentage of the orbit's width.
const INNER_RADIUS = 26
const OUTER_RADIUS = 42
const INNER_COUNT = 2

interface Placement {
  skill: Skill
  x: number
  y: number
}

/**
 * The first skill is the centrepiece. The next two sit on the inner ring, low
 * on either side; the rest are spread evenly around the outer ring starting at
 * the top, so inner and outer logos never line up and crowd each other.
 */
function placeAroundCentre(skills: Skill[]): Placement[] {
  const inner = skills.slice(0, INNER_COUNT)
  const outer = skills.slice(INNER_COUNT)
  const step = 360 / Math.max(outer.length, 1)
  const at = (skill: Skill, radius: number, deg: number): Placement => {
    const rad = (deg * Math.PI) / 180
    return { skill, x: 50 + radius * Math.cos(rad), y: 50 + radius * Math.sin(rad) }
  }
  return [
    ...inner.map((skill, i) => at(skill, INNER_RADIUS, 90 + (i === 0 ? step : -step))),
    ...outer.map((skill, i) => at(skill, OUTER_RADIUS, -90 + i * step)),
  ]
}

export function FrontendOrbit({ skills }: { skills: Skill[] }) {
  const [core, ...rest] = skills
  const placements = placeAroundCentre(rest)

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem] xl:max-w-[54rem]">
      {/* Ambient light behind the core. */}
      <div aria-hidden="true" className="animate-pulse-glow absolute inset-[24%] rounded-full bg-violet/25 blur-3xl" />

      {/* Rings, each carrying one small light that travels around it. */}
      <div aria-hidden="true" className="absolute inset-[8%] rounded-full border border-dashed border-lilac/15" />
      <div aria-hidden="true" className="absolute inset-[24%] rounded-full border border-lilac/10" />
      <div aria-hidden="true" className="animate-orbit absolute inset-[8%]">
        <span className="absolute left-1/2 top-0 size-1.5 -translate-1/2 rounded-full bg-lilac shadow-[0_0_10px_2px_rgb(192_132_252/0.7)]" />
      </div>
      <div aria-hidden="true" className="animate-orbit-reverse absolute inset-[24%]">
        <span className="absolute bottom-0 left-1/2 size-1 -translate-x-1/2 translate-y-1/2 rounded-full bg-neon shadow-[0_0_8px_2px_rgb(217_70_239/0.6)]" />
      </div>

      {/* Faint links from the core out to every technology. */}
      <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full">
        {placements.map(({ skill, x, y }) => (
          <line
            key={skill.name}
            x1="50"
            y1="50"
            x2={x}
            y2={y}
            stroke="rgb(192 132 252 / 0.28)"
            strokeWidth="0.22"
            strokeDasharray="1 3"
            strokeLinecap="round"
            className="animate-dash"
          />
        ))}
      </svg>

      <ul className="absolute inset-0">
        <motion.li
          className="absolute left-1/2 top-1/2 -translate-1/2"
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
        >
          <div
            className={`glass glow-border group flex size-[5.5rem] flex-col items-center justify-center gap-1.5 rounded-[1.75rem] hover:scale-105 sm:size-32 sm:gap-2 sm:rounded-[2.25rem] ${HOVER_GLOW}`}
          >
            <TechLogo src={core.logo} className="size-9 transition-transform duration-500 ease-out-expo group-hover:rotate-[30deg] sm:size-14" />
            <span className="font-display text-sm font-semibold sm:text-base">{core.name}</span>
          </div>
        </motion.li>

        {placements.map(({ skill, x, y }, i) => (
          <motion.li
            key={skill.name}
            className="absolute -translate-1/2"
            style={{ left: `${x}%`, top: `${y}%` }}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.7, delay: 0.2 + i * 0.07, ease: EASE_OUT_EXPO }}
          >
            {/* Staggered negative delays keep the logos bobbing out of step. */}
            <div className="animate-float" style={{ animationDelay: `${i * -0.9}s` }}>
              <div
                className={`glass grid size-12 place-items-center rounded-2xl hover:-translate-y-1 hover:scale-110 active:scale-105 sm:size-16 sm:rounded-[1.25rem] ${HOVER_GLOW}`}
              >
                <TechLogo src={skill.logo} className="size-6 sm:size-8" />
              </div>
              <span className="absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap text-[0.7rem] font-semibold text-white/85 sm:mt-2 sm:text-sm">
                {skill.name}
              </span>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
