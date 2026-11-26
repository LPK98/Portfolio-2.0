import { ArrowUpRight, ExternalLink, Images, Play } from 'lucide-react'
import { useState, type MouseEvent } from 'react'
import { projects, type GalleryItem, type Project } from '../../data/projects'
import { GithubIcon } from '../ui/BrandIcons'
import { LinkButton } from '../ui/LinkButton'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { ProjectCover } from './ProjectCover'
import { ProjectGallery } from './ProjectGallery'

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

/** Cover label that says what the gallery holds: a demo, demos, screens or both. */
function galleryLabel(items: GalleryItem[]) {
  const videos = items.filter((item) => item.kind === 'video').length
  if (videos === 0) return 'View screens'
  if (videos === items.length) return videos === 1 ? 'Watch demo' : 'Watch demos'
  return 'Watch demos & screens'
}

function ProjectCard({ project }: { project: Project }) {
  const hasLinks = Boolean(project.githubUrl || project.liveUrl)
  const hasGallery = Boolean(project.gallery?.length)
  const label = project.gallery ? galleryLabel(project.gallery) : ''
  const hasVideo = Boolean(project.gallery?.some((item) => item.kind === 'video'))
  const [galleryOpen, setGalleryOpen] = useState(false)
  const cover = <ProjectCover motif={project.motif} name={project.name} image={project.image} screenshot={project.screenshot} />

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

      {hasGallery ? (
        // The cover opens the gallery; the label sits on the image so the card keeps the same height as its neighbours.
        <button
          type="button"
          onClick={() => setGalleryOpen(true)}
          aria-label={`${label}: ${project.name}`}
          className="relative block w-full cursor-pointer rounded-2xl text-left"
        >
          {cover}
          <span className="glass glass-blur absolute bottom-3 left-3 flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3.5 text-xs font-semibold text-white transition-[border-color,box-shadow] duration-300 group-hover:border-lilac/50 group-hover:shadow-[0_0_22px_-4px_rgb(168_85_247/0.8)] sm:text-sm">
            <span className="grid size-6 place-items-center rounded-full bg-gradient-to-br from-violet to-neon">
              {hasVideo ? (
                <Play aria-hidden="true" className="ml-px size-3 fill-white text-white" />
              ) : (
                <Images aria-hidden="true" className="size-3.5 text-white" />
              )}
            </span>
            {label}
          </span>
        </button>
      ) : (
        cover
      )}
      {galleryOpen && project.gallery && (
        <ProjectGallery title={project.name} items={project.gallery} onClose={() => setGalleryOpen(false)} />
      )}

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

        {/* Projects split across several repositories get one labelled link each. */}
        {project.repos && project.repos.length > 0 && (
          <div className="mt-auto pt-5">
            <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-4">
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold text-mist">
                <GithubIcon aria-hidden="true" className="size-4" />
                Source code
              </span>
              <ul className="contents">
                {project.repos.map((repo) => (
                  <li key={repo.url}>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} ${repo.label} source code on GitHub (opens in a new tab)`}
                      className="inline-flex items-center gap-1 rounded-full border border-lilac/30 bg-white/[0.03] py-1.5 pl-3 pr-2.5 text-xs font-semibold text-white/90 transition-[border-color,background-color,box-shadow] duration-300 hover:border-lilac/70 hover:bg-violet/15 hover:shadow-[0_0_16px_-4px_rgb(168_85_247/0.7)] sm:text-sm min-[75rem]:text-xs"
                    >
                      {repo.label}
                      <ArrowUpRight aria-hidden="true" className="size-3.5 opacity-70" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {hasLinks && (
          <div className={`flex flex-wrap gap-3 ${project.repos?.length ? 'pt-4' : 'mt-auto pt-7'}`}>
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
