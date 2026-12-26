import Link from 'next/link'
import { site } from '@content/site'

const linkClass = 'transition-colors hover:text-accent'

export function SiteHeader() {
  const { github, linkedin, resume } = site.links
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-7 text-sm">
      <Link href="/" className={`font-medium text-text ${linkClass}`}>
        {site.name}
      </Link>
      <nav aria-label="Main" className="flex flex-wrap gap-x-5 gap-y-2 text-muted">
        <Link href="/#work" className={linkClass}>Work</Link>
        <Link href="/#about" className={linkClass}>About</Link>
        {github && <a href={github} className={linkClass}>GitHub ↗</a>}
        {linkedin && <a href={linkedin} className={linkClass}>LinkedIn ↗</a>}
        {resume && <a href={resume} download className={linkClass}>Resume ↓</a>}
      </nav>
    </header>
  )
}
