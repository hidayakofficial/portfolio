import { ArrowUpRight } from 'lucide-react'
import { services } from '../data'
import { Container, Reveal } from './Reveal'

export function Services() {
  return (
    <section id="expertise" className="py-24 md:py-32">
      <Container>
        <Reveal>
          <p className="label mb-6">What I do</p>
        </Reveal>
        <div className="grid gap-14 md:grid-cols-3 md:gap-10">
          {services.map((s, i) => (
            <Reveal key={s.index} delay={i * 0.1}>
              <div className="flex h-full flex-col border-t border-line pt-8">
                <span className="font-display text-sm font-semibold text-primary">{s.index}</span>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight md:text-[28px]">{s.title}</h3>
                <p className="body-lg mt-4 flex-1 text-muted">{s.body}</p>
                <a
                  href={s.link.href}
                  className="group mt-6 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.24em] text-foreground transition-colors hover:text-primary"
                >
                  {s.link.label}
                  <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
