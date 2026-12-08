import { ArrowUpRight } from 'lucide-react'
import { ProjectCard } from '@/components/portfolio/project-card'
import { githubProfileUrl, projects } from '@/lib/portfolio-data'

export function FeaturedProjects() {
  return (
    <section aria-labelledby="projects-title" className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <h2 id="projects-title" className="font-display text-3xl uppercase whitespace-nowrap sm:text-4xl">
          Featured projects
        </h2>
        <span aria-hidden="true" className="hidden h-px flex-1 bg-border sm:block" />
        <a
          href={githubProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-wide text-muted-foreground hover:text-primary focus-visible:text-primary"
        >
          View all projects
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}
