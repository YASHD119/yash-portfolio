import { Headline } from '@/components/Headline'
import { ProjectCard } from '@/components/ProjectCard'
import { Section } from '@/components/Section'
import { getProjects } from '@/lib/projects'
import { site } from '@content/site'

const rowClass = 'grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6'

export default function HomePage() {
  return (
    <>
      <div className="pt-16 sm:pt-24">
        <Headline text={site.headline} />
        <p className="mt-7 max-w-xl text-lg leading-relaxed">{site.intro}</p>
      </div>

      <Section id="now" title="Now">
        <dl className="space-y-5">
          {site.now.map((item) => (
            <div key={item.label} className={rowClass}>
              <dt className="text-muted">{item.label}</dt>
              <dd className="max-w-xl leading-relaxed">{item.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="work" title="Selected work">
        <div className="space-y-5">
          {getProjects().map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      <Section id="experience" title="Experience and education">
        <ul className="space-y-5">
          {site.experience.map((item) => (
            <li key={item.title} className={rowClass}>
              <span className="text-muted">{item.when}</span>
              <span>
                <span className="block text-text">{item.title}</span>
                {item.place}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="tools" title="Tools I use">
        <dl className="space-y-3">
          {site.tools.map((group) => (
            <div key={group.label} className={rowClass}>
              <dt className="text-muted">{group.label}</dt>
              <dd>{group.items}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="about" title="About">
        <div className="max-w-xl space-y-4 text-lg leading-relaxed">
          {site.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>
    </>
  )
}
