import { motion } from 'motion/react'
import { Download } from 'lucide-react'
import { bio, contact } from '../data'
import { Container, EASE, Reveal } from './Reveal'

export function Bio() {
  return (
    <section id="about" className="py-24 md:py-32">
      <Container>
        <div className="grid gap-14 md:grid-cols-[5fr_7fr] md:gap-20">
          <motion.div
            className="relative self-start overflow-hidden rounded-[28px] border border-line bg-card md:sticky md:top-28"
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: EASE }}
          >
            <img
              src="./portrait.jpg"
              alt={`Portrait of ${contact.name}`}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-foreground/80">{contact.location}</p>
            </div>
          </motion.div>

          <div>
            <Reveal>
              <p className="label mb-5">About</p>
              <h2 className="h2 mb-10">About Me.</h2>
            </Reveal>
            <div className="space-y-6">
              {bio.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className="body-lg text-foreground/85">{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2}>
              <p className="mt-8 text-sm text-muted">{bio.languages}</p>
              <a
                href={contact.portfolioPdf}
                download
                className="group mt-8 inline-flex items-center gap-2 border-b border-primary pb-1 text-[11px] font-medium uppercase tracking-[0.24em] text-primary"
              >
                <Download size={14} className="transition-transform group-hover:translate-y-0.5" />
                Download full portfolio (PDF)
              </a>
            </Reveal>

            <div className="mt-16 grid gap-10 border-t border-line pt-10 sm:grid-cols-3 sm:gap-6">
              {bio.industries.map((ind, i) => (
                <Reveal key={ind.name} delay={i * 0.08}>
                  <p className="label mb-4">{ind.name}</p>
                  <ul className="space-y-2">
                    {ind.points.map((pt) => (
                      <li key={pt} className="text-[15px] leading-snug text-foreground/80">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
