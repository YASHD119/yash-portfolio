import Image from 'next/image'

/** A screenshot. In MDX: <Shot src="/images/x.png" alt="What it shows" caption="..." /> */
export function Shot({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure>
      <Image
        src={src}
        alt={alt}
        width={1440}
        height={900}
        className="h-auto w-full rounded border border-line"
      />
      {caption && <figcaption className="mt-3 text-sm leading-relaxed text-muted">{caption}</figcaption>}
    </figure>
  )
}
