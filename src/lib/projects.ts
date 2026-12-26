import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const PROJECTS_DIR = path.join(process.cwd(), 'content/projects')
const SHOW_DRAFTS = process.env.NODE_ENV === 'development'

export type Project = {
  slug: string
  title: string
  kind: string
  summary: string
  year: string
  role: string
  stack: string
  repo: string
  live: string
  /** Image in public/, e.g. /images/billflow.png. When empty, the card shows `flow`. */
  cover: string
  coverAlt: string
  flow: string[]
  order: number
  draft: boolean
  body: string
}

export function splitSteps(steps: string): string[] {
  return steps
    .split('|')
    .map((step) => step.trim())
    .filter(Boolean)
}

function readProject(fileName: string): Project {
  const { data, content } = matter(fs.readFileSync(path.join(PROJECTS_DIR, fileName), 'utf8'))
  for (const field of ['title', 'summary', 'kind']) {
    if (!data[field]) throw new Error(`content/projects/${fileName} is missing "${field}"`)
  }
  if (data.cover && !data.coverAlt) {
    throw new Error(`content/projects/${fileName} has a cover but no "coverAlt" text`)
  }
  return {
    slug: fileName.replace(/\.mdx$/, ''),
    title: data.title,
    kind: data.kind,
    summary: data.summary,
    year: String(data.year ?? ''),
    role: data.role ?? '',
    stack: data.stack ?? '',
    repo: data.repo ?? '',
    live: data.live ?? '',
    cover: data.cover ?? '',
    coverAlt: data.coverAlt ?? '',
    flow: splitSteps(data.flow ?? ''),
    order: data.order ?? 99,
    draft: data.draft === true,
    body: content,
  }
}

/** Drafts are included only while running `npm run dev`. */
export function getProjects(): Project[] {
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((fileName) => fileName.endsWith('.mdx') && !fileName.startsWith('_'))
    .map(readProject)
    .filter((project) => SHOW_DRAFTS || !project.draft)
    .sort((a, b) => a.order - b.order)
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((project) => project.slug === slug)
}
