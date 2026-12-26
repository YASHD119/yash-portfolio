import { site } from '@content/site'

export function SiteFooter() {
  const { email } = site.links
  return (
    <footer id="contact" className="mt-24 flex flex-wrap items-baseline justify-between gap-4 border-t border-line py-10">
      {email && (
        <a href={`mailto:${email}`} className="break-all text-lg text-text transition-colors hover:text-accent">
          {email}
        </a>
      )}
      <p className="text-sm text-muted">{site.location}</p>
    </footer>
  )
}
