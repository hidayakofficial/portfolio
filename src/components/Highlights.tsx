import { motion } from 'motion/react'
import { Hotel, ShoppingBag, Store, Users } from 'lucide-react'
import { contact, highlights, type Highlight } from '../data'
import { Container, EASE, Reveal } from './Reveal'
import { useCursor } from './Cursor'

const icons = { hotel: Hotel, bag: ShoppingBag, store: Store, users: Users }

// Each card gets its own abstract "cover" so the grid reads like a project wall
const covers = [
  'radial-gradient(120% 90% at 85% 10%, hsl(8 92% 62% / 0.55), transparent 55%), radial-gradient(80% 80% at 0% 100%, hsl(30 40% 30% / 0.5), transparent 60%), hsl(0 0% 9%)',
  'radial-gradient(100% 100% at 0% 0%, hsl(8 92% 62% / 0.45), transparent 50%), radial-gradient(90% 90% at 100% 100%, hsl(220 20% 25% / 0.6), transparent 60%), hsl(0 0% 9%)',
  'radial-gradient(110% 80% at 50% 110%, hsl(8 92% 62% / 0.5), transparent 55%), radial-gradient(70% 70% at 100% 0%, hsl(150 15% 22% / 0.6), transparent 60%), hsl(0 0% 9%)',
  'radial-gradient(90% 90% at 100% 50%, hsl(8 92% 62% / 0.5), transparent 55%), radial-gradient(80% 80% at 0% 0%, hsl(280 15% 25% / 0.5), transparent 60%), hsl(0 0% 9%)',
]

function Card({ h, i }: { h: Highlight; i: number }) {
  const { setLabel } = useCursor()
  const Icon = icons[h.icon]
  return (
    <motion.a
      href={`${contact.portfolioPdf}#page=11`}
      target="_blank"
      rel="noreferrer"
      className="group block"
      onPointerEnter={() => setLabel('View')}
      onPointerLeave={() => setLabel(null)}
      initial="rest"
      whileHover="hover"
      animate="rest"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
        <motion.div
          className="absolute inset-0"
          style={{ background: covers[i % covers.length] }}
          variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {/* fine grid texture */}
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)',
              backgroundSize: '44px 44px',
            }}
          />
          <Icon className="absolute right-7 top-7 text-foreground/70" size={30} strokeWidth={1.25} />
          <div className="absolute bottom-7 left-7 right-7">
            <div className="font-display text-[clamp(56px,8vw,112px)] font-extrabold leading-[0.9] tracking-[-0.04em]">
              {h.figure}
            </div>
            <div className="mt-2 text-sm text-foreground/80">{h.figureLabel}</div>
          </div>
        </motion.div>
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-xl font-semibold tracking-tight md:text-2xl">{h.client}</h3>
        <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">{h.when}</span>
      </div>
      <p className="mt-2 max-w-[560px] text-[15px] leading-relaxed text-muted">{h.result}</p>
    </motion.a>
  )
}

export function Highlights() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <Reveal>
          <p className="label mb-5">Campaign highlights</p>
          <h2 className="h2 mb-12 md:mb-16">
            Recent <em className="font-display italic text-primary">campaigns</em>.
          </h2>
        </Reveal>
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {highlights.map((h, i) => (
            <Reveal key={h.client} delay={(i % 2) * 0.12}>
              <Card h={h} i={i} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
