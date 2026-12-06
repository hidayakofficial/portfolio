import { numbers } from '../data'
import { Container, Reveal } from './Reveal'

export function Numbers() {
  return (
    <section id="results" className="border-y border-line py-24 md:py-32">
      <Container>
        <Reveal>
          <p className="label mb-12">Key metrics</p>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-3 md:gap-y-20">
          {numbers.map((n, i) => (
            <Reveal key={n.label} delay={(i % 3) * 0.1}>
              <div className="font-display text-[clamp(40px,6.4vw,104px)] font-extrabold leading-[0.9] tracking-[-0.04em] text-primary">
                {n.value}
              </div>
              <p className="mt-3 max-w-[260px] text-[15px] leading-snug text-muted">{n.label}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
