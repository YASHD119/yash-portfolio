import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/lib/projects'

function CardVisual({ project }: { project: Project }) {
  if (project.cover) {
    return (
      <div className="relative min-h-52 border-b border-line md:border-r md:border-b-0">
        <Image
          src={project.cover}
          alt={project.coverAlt}
          fill
          sizes="(min-width: 768px) 400px, 100vw"
          className="object-cover object-top"
        />
      </div>
    )
  }
  return (
    <ol className="flex flex-col justify-center border-b border-line p-6 md:border-r md:border-b-0">
      {project.flow.map((step, index) => (
        <li key={step} className="flex flex-col">
          {index > 0 && <span aria-hidden className="ml-4 h-4 w-px bg-accent" />}
          <span className="rounded-sm border border-line bg-bg px-3 py-2 text-sm text-body">{step}</span>
        </li>
      ))}
    </ol>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative grid overflow-hidden rounded border border-line bg-surface transition-colors focus-within:border-accent hover:border-accent md:grid-cols-[2fr_3fr]">
      <CardVisual project={project} />
      <div className="flex flex-col p-6 md:p-8">
        <p className="text-sm text-muted">
          {project.kind}
          {project.draft && <span className="ml-2 text-accent">Draft, hidden when published</span>}
        </p>
        <h3 className="mt-2 text-2xl font-medium tracking-tight text-text">
          <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 leading-relaxed">{project.summary}</p>
        <p className="mt-auto pt-6 font-mono text-sm text-accent" aria-hidden>
          How it works →
        </p>
      </div>
    </article>
  )
}
