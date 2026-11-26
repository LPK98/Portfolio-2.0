import type { SkillGroup } from '../../../data/skills'
import { Reveal } from '../../ui/Reveal'

interface TechLogoProps {
  src: string
  className?: string
}

/** Logos are decorative: every one is paired with its visible name. */
export function TechLogo({ src, className = 'size-6' }: TechLogoProps) {
  return <img src={src} alt="" className={`${className} object-contain`} loading="lazy" decoding="async" draggable={false} />
}

interface EnvironmentHeaderProps {
  index: number
  group: SkillGroup
  className?: string
}

/** Number, title and one-line description that opens each technology area. */
export function EnvironmentHeader({ index, group, className = '' }: EnvironmentHeaderProps) {
  return (
    <Reveal className={className}>
      <div className="grid grid-cols-[2.25rem_1fr] items-baseline">
        <span aria-hidden="true" className="font-display text-sm font-semibold tabular-nums text-lilac">
          {String(index).padStart(2, '0')}
        </span>
        <h3
          id={`skills-${group.id}`}
          className="text-[1.65rem] font-bold leading-tight tracking-tight [font-stretch:88%] sm:text-[1.9rem]"
        >
          {group.title}
        </h3>
        <p className="col-start-2 mt-1.5 text-[0.95rem] text-mist">{group.description}</p>
      </div>
    </Reveal>
  )
}
