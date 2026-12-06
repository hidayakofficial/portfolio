import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { ArrowRight, Plus } from 'lucide-react'
import { caseStudies } from '../data'
import { Container, EASE, Reveal } from './Reveal'
import { useFinePointer } from './Cursor'

export function CaseStudies() {
  const fine = useFinePointer()
  const [hovered, setHovered] = useState<number | null>(null)
  const [open, setOpen] = useState<number | null>(null)

  // Thumbnail position (follows the cursor on a spring)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const tx = useSpring(mx, { stiffness: 220, damping: 26 })
  const ty = useSpring(my, { stiffness: 220, damping: 26 })

  const active = hovered !== null && open !== hovered ? caseStudies[hovered] : null

  return (
    <section id="work" className="py-24 md:py-32" onPointerMove={(e) => { mx.set(e.clientX); my.set(e.clientY) }}>
      <Container>
        <Reveal>
          <p className="label mb-5">Selected case studies</p>
          <h2 className="h2 mb-12 md:mb-16">How the numbers moved.</h2>
        </Reveal>

        <ul className="border-b border-line">
          {caseStudies.map((c, i) => {
            const isOpen = open === i
            return (
              <li key={c.title} className="border-t border-line">
                <Reveal delay={i * 0.06} y={20}>
                  <motion.button
                    type="button"
                    className="grid w-full grid-cols-[1fr_auto] items-center gap-6 py-8 text-left md:py-10"
                    onClick={() => setOpen(isOpen ? null : i)}
                    onPointerEnter={() => setHovered(i)}
                    onPointerLeave={() => setHovered(null)}
                    aria-expanded={isOpen}
                    initial="rest"
                    animate={hovered === i ? 'hover' : 'rest'}
                  >
                    <motion.div
                      variants={{ rest: { x: 0 }, hover: { x: 6 } }}
                      transition={{ duration: 0.4, ease: EASE }}
                    >
                      <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:gap-8">
                        <h3 className="font-display text-[28px] font-semibold leading-[1.05] tracking-tight md:text-5xl">
                          {c.title}
                        </h3>
                      </div>
                      <p className="body-lg mt-3 max-w-[720px] text-muted">{c.line}</p>
                      <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.24em] text-foreground/60">
                        {c.venue}
                      </p>
                    </motion.div>
                    <div className="flex items-center gap-4 text-primary">
                      <motion.span
                        variants={{ rest: { x: 0 }, hover: { x: 10 } }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="hidden md:block"
                      >
                        <ArrowRight size={36} strokeWidth={1.5} />
                      </motion.span>
                      <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }} className="md:hidden">
                        <Plus size={28} strokeWidth={1.5} />
                      </motion.span>
                    </div>
                  </motion.button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="detail"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-8 pb-10 md:grid-cols-[220px_1fr_1fr_1fr] md:gap-10">
                          <div>
                            <div className="font-display text-6xl font-extrabold tracking-tight text-primary">{c.metric}</div>
                            <div className="mt-1 text-sm text-muted">{c.metricLabel}</div>
                          </div>
                          <Detail title="Problem" items={[c.problem]} />
                          <Detail title="Strategy" items={c.strategy} />
                          <div>
                            <Detail title="Results" items={c.results} />
                            <p className="label mb-2 mt-6">Tools</p>
                            <div className="flex flex-wrap gap-2">
                              {c.tools.map((t) => (
                                <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-foreground/80">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              </li>
            )
          })}
        </ul>
        <p className="mt-6 text-sm text-muted">Select a case study to see the problem, strategy, results and tools.</p>
      </Container>

      {/* Hover thumbnail near the cursor (desktop only) */}
      {fine && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-40"
          style={{ x: tx, y: ty }}
        >
          <AnimatePresence>
            {active && (
              <motion.div
                key={active.title}
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: -2 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="ml-8 mt-[-90px] w-[290px] overflow-hidden rounded-2xl bg-primary p-6 text-primary-foreground shadow-2xl"
              >
                <div className="font-display text-[56px] font-extrabold leading-none tracking-tight">{active.metric}</div>
                <div className="mt-2 text-sm font-medium">{active.metricLabel}</div>
                <div className="mt-6 text-[10px] font-medium uppercase tracking-[0.24em] opacity-70">{active.venue}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  )
}

function Detail({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="label mb-3">{title}</p>
      <ul className="space-y-2">
        {items.map((it) => (
          <li key={it} className="text-[15px] leading-relaxed text-foreground/85">
            {it}
          </li>
        ))}
      </ul>
    </div>
  )
}
