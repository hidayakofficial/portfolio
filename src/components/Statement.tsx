import { motion } from 'motion/react'
import { statement } from '../data'
import { Container, EASE } from './Reveal'

export function Statement() {
  const words = statement.quote.split(' ')
  return (
    <section className="py-24 md:py-40">
      <Container>
        <p className="label mb-8">The approach</p>
        <blockquote>
          <p className="font-display text-[clamp(36px,6.4vw,104px)] font-semibold leading-[1.02] tracking-[-0.03em]">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-top">
                <motion.span
                  className={`inline-block ${w.toLowerCase().startsWith('delivers') ? 'text-primary' : ''}`}
                  initial={{ y: '100%' }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.9, ease: EASE, delay: i * 0.05 }}
                >
                  {w}
                  {i < words.length - 1 ? ' ' : ''}
                </motion.span>
              </span>
            ))}
          </p>
          <footer className="mt-10 flex items-center gap-4">
            <span className="h-px w-12 bg-primary" />
            <span className="text-sm">
              <span className="font-medium">{statement.by}</span>
              <span className="text-muted"> · {statement.role}</span>
            </span>
          </footer>
        </blockquote>
      </Container>
    </section>
  )
}
