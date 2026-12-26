import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { Flow } from '@/components/Flow'
import { Shot } from '@/components/Shot'
import { getProject, getProjects } from '@/lib/projects'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug)
  return project ? { title: project.title, description: project.summary } : {}
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug)
  if (!project) notFound()

  const facts = [
    ['Year', project.year],
    ['Role', project.role],
    ['Built with', project.stack],
  ].filter(([, value]) => value)

  return (
    <article className="pt-10 sm:pt-16">
      <Link href="/#work" className="text-sm text-muted transition-colors hover:text-accent">
        ← All work
      </Link>
      <h1 className="mt-8 text-4xl font-medium tracking-tight text-text sm:text-5xl">{project.title}</h1>
      <p className="mt-5 max-w-2xl text-xl leading-relaxed text-pretty">{project.summary}</p>

      <dl className="mt-10 grid gap-5 border-y border-line py-6 sm:grid-cols-[1fr_2fr_3fr]">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-1 text-text">{value}</dd>
          </div>
        ))}
      </dl>

      {(project.live || project.repo) && (
        <p className="mt-6 flex gap-6 text-accent">
          {project.live && <a href={project.live} className="hover:underline">Open the app ↗</a>}
          {project.repo && <a href={project.repo} className="hover:underline">See the code ↗</a>}
        </p>
      )}

      <div className="story mt-12 max-w-2xl">
        <MDXRemote source={project.body} components={{ Flow, Shot }} />
      </div>
    </article>
  )
}
