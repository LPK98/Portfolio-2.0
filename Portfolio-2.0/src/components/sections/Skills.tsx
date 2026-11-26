import { getSkillGroup } from '../../data/skills'
import { SectionHeading } from '../ui/SectionHeading'
import { BackendConsole } from './skills/BackendConsole'
import { DatabaseStack } from './skills/DatabaseStack'
import { FrontendOrbit } from './skills/FrontendOrbit'
import { EnvironmentHeader } from './skills/shared'
import { ToolsStrip } from './skills/ToolsStrip'

const frontend = getSkillGroup('frontend')
const backend = getSkillGroup('backend')
const database = getSkillGroup('database')
const tools = getSkillGroup('tools')

/**
 * Four technology areas, each with its own arrangement:
 *  - Frontend: an orbit around React, the biggest piece on wide screens
 *  - Backend: a terminal-style window with a pipeline through it
 *  - Database: stepped storage layers
 *  - Tools: a continuous strip across the full width
 *
 * From `xl` the layout is asymmetric: the orbit spans two rows on the left,
 * backend and database stack on the right. Tablets get the orbit across the
 * top with the two lists side by side; phones stack everything.
 */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative py-20 md:py-24">
      <div className="shell">
        <SectionHeading
          id="skills-heading"
          kicker="Technical skills"
          title="The stack I build with"
          description="From the screens people tap to the servers and data behind them, these are the tools I reach for every day."
        />

        <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 xl:grid-cols-12 xl:gap-x-14 xl:gap-y-12">
          <article
            aria-labelledby={`skills-${frontend.id}`}
            className="flex flex-col gap-8 md:col-span-2 xl:col-span-7 xl:row-span-2"
          >
            <EnvironmentHeader index={1} group={frontend} />
            <div className="grid flex-1 place-items-center">
              <FrontendOrbit skills={frontend.skills} />
            </div>
          </article>

          <article aria-labelledby={`skills-${backend.id}`} className="flex flex-col gap-6 xl:col-span-5">
            <EnvironmentHeader index={2} group={backend} />
            <BackendConsole skills={backend.skills} />
          </article>

          <article aria-labelledby={`skills-${database.id}`} className="flex flex-col gap-6 xl:col-span-5">
            <EnvironmentHeader index={3} group={database} />
            <DatabaseStack skills={database.skills} />
          </article>

          <article
            aria-labelledby={`skills-${tools.id}`}
            className="flex flex-col gap-6 border-t border-lilac/10 pt-10 md:col-span-2 xl:col-span-12 xl:flex-row xl:items-center xl:gap-12"
          >
            <EnvironmentHeader index={4} group={tools} className="xl:w-80 xl:shrink-0" />
            <div className="min-w-0 flex-1">
              <ToolsStrip skills={tools.skills} />
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
