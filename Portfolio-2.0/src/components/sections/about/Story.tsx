import { motion } from 'framer-motion'
import { about } from '../../../data/profile'
import { projects } from '../../../data/projects'
import { totalSkillCount } from '../../../data/skills'
import { Reveal } from '../../ui/Reveal'
import { Highlighted } from './Highlighted'

const EASE = [0.16, 1, 0.3, 1] as const

// Counts come from the site's own data so they never drift out of date.
const stats = [
  { value: String(projects.length), label: 'Featured projects' },
  { value: String(totalSkillCount), label: 'Technologies in my toolkit' },
  about.experienceHighlight,
]

/**
 * The introduction as a lead statement followed by short lines, each drawn in
 * with a purple rule, then the numbers as one slim strip.
 */
export function Story() {
  return (
    <div>
      <Reveal>
        <p className="font-display text-[clamp(1.65rem,2.9vw,2.6rem)] font-semibold leading-[1.15] tracking-tight [font-stretch:90%]">
          <Highlighted line={about.lead} className="text-gradient" />
        </p>
      </Reveal>

      <ul className="mt-8 space-y-5 sm:mt-10 sm:space-y-6">
        {about.story.map((line, i) => (
          <motion.li
            key={line.text}
            className="grid grid-cols-[2rem_1fr] gap-4 sm:grid-cols-[2.75rem_1fr]"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.7, delay: 0.1 + i * 0.09, ease: EASE }}
          >
            <motion.span
              aria-hidden="true"
              className="mt-[0.85em] h-px origin-left bg-gradient-to-r from-neon to-lilac/0"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.25 + i * 0.09, ease: EASE }}
            />
            <p className="max-w-[56ch] text-[1.05rem] leading-relaxed text-white/75 sm:text-lg">
              <Highlighted line={line} className="font-semibold text-lilac" />
            </p>
          </motion.li>
        ))}
      </ul>

      <Reveal delay={0.3}>
        <dl className="mt-10 grid grid-cols-3 border-y border-lilac/15">
          {stats.map((stat, i) => (
            <div key={stat.label} className={`flex flex-col-reverse py-4 sm:py-5 ${i > 0 ? 'border-l border-lilac/15 pl-3 sm:pl-6' : 'pr-3'}`}>
              <dt className="mt-1 text-xs leading-snug text-mist sm:text-sm">{stat.label}</dt>
              <dd className="text-gradient font-display text-[1.75rem] font-extrabold leading-none [font-stretch:85%] sm:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  )
}
