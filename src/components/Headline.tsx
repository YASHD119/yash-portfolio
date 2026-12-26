/** Turns "building *trading tools*" into text with an italic accent phrase. */
export function Headline({ text }: { text: string }) {
  return (
    <h1 className="max-w-3xl text-4xl font-medium leading-[1.15] tracking-tight text-balance text-text sm:text-5xl sm:leading-[1.12]">
      {text.split('*').map((part, index) =>
        index % 2 === 1 ? (
          <em key={index} className="font-serif text-[1.08em] font-normal text-accent">
            {part}
          </em>
        ) : (
          part
        ),
      )}
    </h1>
  )
}
