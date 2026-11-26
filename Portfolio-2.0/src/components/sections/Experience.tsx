import { CalendarDays, MapPin } from 'lucide-react'
import { timeline } from '../../data/experience'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative py-20 md:py-24">
      <div className="shell">
        {/* Left-aligned like every other section heading. */}
        <SectionHeading id="experience-heading" kicker="Experience & education" title="Where I've been learning and working" />

        {/* timeline stays narrower than the page so its lines remain readable */}
        <ol className="relative ml-[1.15rem] max-w-4xl">
          {/* glowing spine */}
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-0 top-2 w-px bg-gradient-to-b from-neon via-violet/60 to-transparent shadow-[0_0_12px_rgb(217_70_239/0.6)]"
          />

          {timeline.map((entry, i) => {
            const Icon = entry.icon
            return (
              <Reveal as="li" key={entry.id} delay={i * 0.1} className="relative pb-10 pl-9 last:pb-0 sm:pl-12">
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.125rem] top-5 grid size-9 place-items-center rounded-full border border-lilac/50 bg-ink-2 text-lilac shadow-[0_0_0_6px_rgb(8_6_13),0_0_22px_rgb(217_70_239/0.6)]"
                >
                  <Icon className="size-4" />
                </span>

                <article className="glass rounded-2xl p-5 sm:p-7">
                  <p className="mb-3 inline-block rounded-full bg-violet/15 px-3 py-1 text-xs font-bold text-lilac">{entry.kind}</p>
                  <h3 className="text-2xl font-bold [font-stretch:90%]">{entry.role}</h3>
                  <p className="mt-1 font-semibold text-white/80">{entry.organization}</p>

                  {(entry.period || entry.location) && (
                    <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-mist">
                      {entry.period && (
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays aria-hidden="true" className="size-4" />
                          {entry.period}
                        </span>
                      )}
                      {entry.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin aria-hidden="true" className="size-4" />
                          {entry.location}
                        </span>
                      )}
                    </p>
                  )}

                  <p className="mt-4 max-w-[65ch] text-mist">{entry.summary}</p>

                  {entry.highlights.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {entry.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-sm text-white/80">
                          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-neon" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
