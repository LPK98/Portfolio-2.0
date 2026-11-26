import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  kicker: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  id?: string
}

export function SectionHeading({ kicker, title, description, align = 'left', id }: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <Reveal className={`mb-12 max-w-2xl md:mb-16 ${centered ? 'mx-auto text-center' : ''}`}>
      <p className={`mb-4 flex items-center gap-3 text-sm font-semibold text-lilac ${centered ? 'justify-center' : ''}`}>
        <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-lilac" />
        {kicker}
        {centered && <span aria-hidden="true" className="h-px w-8 bg-gradient-to-l from-transparent to-lilac" />}
      </p>
      <h2 id={id} className="text-[clamp(2rem,4.4vw,3.25rem)] font-bold tracking-tight [font-stretch:88%]">
        {title}
      </h2>
      {description && <p className="mt-5 text-lg text-mist">{description}</p>}
    </Reveal>
  )
}
