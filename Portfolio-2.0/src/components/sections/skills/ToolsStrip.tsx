import type { Skill } from '../../../data/skills'
import { TechLogo } from './shared'
import { HOVER_GLOW } from './styles'

// Copies of the list in the track. The track scrolls by half its width, so it
// needs two identical halves, each wider than the visible strip.
const COPIES = 4

/**
 * Tools drift past in a continuous strip that pauses on hover. Only the first
 * copy is exposed to assistive tech; visitors who prefer reduced motion get
 * one static, wrapping row instead.
 */
export function ToolsStrip({ skills }: { skills: Skill[] }) {
  const track = Array.from({ length: COPIES }, () => skills).flat()

  return (
    <div className="group/strip relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)] motion-reduce:[mask-image:none]">
      <ul className="animate-marquee flex w-max group-hover/strip:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:gap-y-3">
        {track.map((skill, i) => {
          const isCopy = i >= skills.length
          return (
            // Spacing is padding, not `gap`, so both halves are exactly equal and the loop is seamless.
            <li
              key={`${skill.name}-${i}`}
              aria-hidden={isCopy || undefined}
              className={`shrink-0 pr-3 ${isCopy ? 'motion-reduce:hidden' : ''}`}
            >
              <div
                className={`glass group flex items-center gap-3 rounded-2xl py-2.5 pl-2.5 pr-5 hover:-translate-y-1 ${HOVER_GLOW}`}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-ink">
                  <TechLogo src={skill.logo} className="size-6 transition-transform duration-300 ease-out-expo group-hover:scale-110" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="font-display text-[1.05rem] font-semibold">{skill.name}</span>
                  <span className="text-xs text-mist">{skill.note}</span>
                </span>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
