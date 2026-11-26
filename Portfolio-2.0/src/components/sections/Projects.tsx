import { ExternalLink } from 'lucide-react'
import type { MouseEvent } from 'react'
import { projects, type Project } from '../../data/projects'
import { GithubIcon } from '../ui/BrandIcons'
import { LinkButton } from '../ui/LinkButton'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { ProjectCover } from './ProjectCover'

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative isolate py-20 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[40rem] w-[60rem] max-w-full -translate-x-1/2 rounded-full bg-violet/10 blur-[120px]"
      />
      <div className="shell">
        <SectionHeading
          id="projects-heading"
          kicker="Featured projects"
          title="Things I've designed and built"
          description="Web and mobile products covering collaboration, commerce, investigation tooling, healthcare billing, education and real-time chat."
        />

        {/* 1 column on phones, 2 from 768px, 3 from 1200px. The min-[75rem] tweaks
            below only tighten cards in the 3-column layout; phone sizes are untouched. */}
        <ul className="grid gap-6 md:grid-cols-2 lg:gap-8 min-[75rem]:grid-cols-3 min-[75rem]:gap-6">
          {projects.map((project, i) => (
            // Stagger across a row; with 2 columns the third card simply waits a beat longer.
            <Reveal as="li" key={project.id} delay={(i % 3) * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Track the cursor so a soft spotlight follows it across the card. */
function handleSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

function ProjectCard({ project }: { project: Project }) {
  const hasLinks = Boolean(project.githubUrl || project.liveUrl)

  return (
    // The card itself is not a link, so it doesn't lift on hover; only the spotlight follows the cursor.
    <article
      aria-labelledby={`project-${project.id}`}
      onMouseMove={handleSpotlight}
      className="glass glow-border group relative flex h-full flex-col overflow-hidden rounded-3xl p-3 sm:p-4 min-[75rem]:p-3"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), rgb(168 85 247 / 0.16), transparent 60%)' }}
      />

      <ProjectCover motif={project.motif} name={project.name} image={project.image} screenshot={project.screenshot} />

      <div className="relative flex flex-1 flex-col px-2 pb-2 pt-6 sm:px-3 min-[75rem]:px-2 min-[75rem]:pb-1.5 min-[75rem]:pt-5">
        <p className="text-sm font-semibold text-lilac min-[75rem]:text-[0.8rem]">{project.tagline}</p>
        <h3
          id={`project-${project.id}`}
          className="mt-1.5 text-[1.75rem] font-bold tracking-tight [font-stretch:88%] min-[75rem]:mt-1 min-[75rem]:text-[1.5rem]"
        >
          {project.name}
        </h3>
        <p className="mt-3 text-[0.98rem] text-mist min-[75rem]:mt-2.5 min-[75rem]:text-[0.92rem] min-[75rem]:leading-relaxed">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2 min-[75rem]:mt-4 min-[75rem]:gap-1.5" aria-label={`${project.name} technology stack`}>
          {project.tech.map((tech) => (
            <li key={tech} className="rounded-lg border border-lilac/20 bg-violet/[0.08] px-2.5 py-1 text-xs font-semibold text-white/85">
              {tech}
            </li>
          ))}
        </ul>

        {hasLinks && (
          <div className="mt-auto flex flex-wrap gap-3 pt-7">
            <LinkButton
              href={project.githubUrl}
              variant="ghost"
              className="min-h-11 flex-1 px-5 text-sm sm:flex-none"
              ariaLabel={`${project.name} source code on GitHub`}
            >
              <GithubIcon className="size-4" />
              View code
            </LinkButton>
            <LinkButton
              href={project.liveUrl}
              className="min-h-11 flex-1 px-5 text-sm sm:flex-none"
              ariaLabel={`${project.name} live demo`}
            >
              <ExternalLink aria-hidden="true" className="size-4" />
              Open live demo
            </LinkButton>
          </div>
        )}
      </div>
    </article>
  )
}
