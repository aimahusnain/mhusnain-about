import Image from 'next/image'
import type { Project } from '@/lib/portfolio-data'

type ProjectCardProps = {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, '0')

  return (
    <article className="flex flex-col border border-border bg-card">
      <div className="relative border-b border-border">
        <Image
          src={project.image}
          alt={project.alt}
          width={640}
          height={400}
          sizes="(min-width: 1280px) 210px, (min-width: 640px) 50vw, 100vw"
          className="aspect-[16/10] h-auto w-full object-cover object-top"
        />
        <span className="absolute left-0 top-0 border-b border-r border-border bg-background px-2 py-1 font-display text-lg leading-none text-primary">
          {number}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="font-display text-xl uppercase leading-tight">{project.title}</h3>
        <p className="font-mono text-xs leading-relaxed text-muted-foreground">{project.description}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.tags.map((tag) => (
            <li key={tag} className="border border-border px-2 py-1 font-mono text-[11px] leading-none">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
