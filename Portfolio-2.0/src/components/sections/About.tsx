import { SectionHeading } from '../ui/SectionHeading'
import { CreativeSide } from './about/CreativeSide'
import { Journey } from './about/Journey'
import { Portrait } from './about/Portrait'
import { Story } from './about/Story'

/**
 * "Beyond the Code": a framed portrait beside the story, then the journey
 * rail and the creative side. From `md` the portrait and story sit side by
 * side; on phones everything stacks in reading order.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative isolate py-20 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-10%] top-[8%] -z-10 h-[32rem] w-[40rem] max-w-full rounded-full bg-violet/10 blur-[120px]"
      />
      <div className="shell">
        <SectionHeading id="about-heading" kicker="About me" title="Beyond the Code" />

        <div className="grid items-center gap-14 md:grid-cols-12 md:gap-10 lg:gap-16">
          <div className="md:col-span-5">
            <Portrait />
          </div>
          <div className="md:col-span-7">
            <Story />
          </div>
        </div>

        <div className="mt-20 border-t border-lilac/10 pt-14 sm:mt-24 sm:pt-16">
          <Journey />
        </div>

        <div className="mt-16 sm:mt-20">
          <CreativeSide />
        </div>
      </div>
    </section>
  )
}
