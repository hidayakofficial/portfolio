import { toolkit } from '../data'
import { Container, Reveal } from './Reveal'

export function Toolkit() {
  return (
    <section id="toolkit" className="py-24 md:py-32">
      <Container>
        <Reveal>
          <p className="label mb-10">Tools &amp; platforms</p>
        </Reveal>
        <ul className="border-b border-line">
          {toolkit.map((t, i) => (
            <li key={t.category}>
              <Reveal delay={i * 0.04} y={14}>
                <div className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-line py-6 md:grid-cols-[260px_1fr_auto] md:items-baseline">
                  <span className="font-display text-xl font-semibold tracking-tight md:text-2xl">{t.category}</span>
                  <span className="order-3 col-span-2 text-[15px] text-muted md:order-none md:col-span-1">{t.tools}</span>
                  <span className="text-sm tabular-nums text-foreground/50">
                    {String(t.tools.split(',').length).padStart(2, '0')}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
