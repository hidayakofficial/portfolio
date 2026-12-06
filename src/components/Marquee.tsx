import { marquee } from '../data'

/** Effect 3: one row of platform wordmarks scrolling right to left. */
export function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <section aria-label="Platforms" className="overflow-hidden border-y border-line py-8">
      <div className="marquee-track flex w-max items-center">
        {items.map((name, i) => (
          <span
            key={i}
            aria-hidden={i >= marquee.length}
            className="mx-8 whitespace-nowrap font-display text-2xl font-semibold tracking-tight text-foreground opacity-55 grayscale transition-opacity duration-300 hover:opacity-100 md:mx-12 md:text-3xl"
          >
            {name}
          </span>
        ))}
      </div>
    </section>
  )
}
