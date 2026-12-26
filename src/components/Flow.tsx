import { splitSteps } from '@/lib/projects'

/** A row of steps, stacked on phones. In MDX: <Flow steps="One | Two | Three" caption="..." /> */
export function Flow({ steps, caption }: { steps: string; caption?: string }) {
  const items = splitSteps(steps)
  return (
    <figure className="rounded border border-line bg-surface p-5">
      <ol className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
        {items.map((step, index) => (
          <li key={step} className="flex flex-col gap-2 sm:flex-1 sm:flex-row sm:items-center">
            <span className="flex w-full items-center rounded-sm border border-line bg-bg px-3 py-2.5 text-sm leading-snug text-text sm:h-full">
              {step}
            </span>
            {index < items.length - 1 && (
              <span aria-hidden className="text-center font-mono text-sm text-accent">
                <span className="sm:hidden">↓</span>
                <span className="hidden sm:inline">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
      {caption && <figcaption className="mt-4 text-sm leading-relaxed text-muted">{caption}</figcaption>}
    </figure>
  )
}
