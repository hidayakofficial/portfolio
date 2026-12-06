import { motion } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { contact, hero } from '../data'
import { Container, EASE } from './Reveal'

const PORTRAIT = './portrait-cutout.webp'

/** One line of the name, rising from y:120 inside an overflow-hidden mask. */
function NameLine({ text, delay, hidden = false }: { text: string; delay: number; hidden?: boolean }) {
  return (
    <span className={`block overflow-hidden pt-[0.08em] -mt-[0.08em] ${hidden ? 'invisible' : ''}`} aria-hidden={hidden}>
      <motion.span
        className="block whitespace-nowrap"
        initial={{ y: 120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay }}
      >
        {text}
      </motion.span>
    </span>
  )
}

export function Hero() {
  return (
    <section className="relative flex overflow-x-clip min-h-[100svh] flex-col pt-[72px] md:h-[100svh] md:min-h-[680px]">
      {/* subtle coral glow behind the portrait */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[40%] h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.10] blur-[120px]"
        style={{ background: 'var(--primary)' }}
      />

      <Container className="relative pt-4 text-center md:pt-6">
        <motion.p
          className="label"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {hero.label}
        </motion.p>
      </Container>

      {/* Tablet & desktop. Effect 1: the name and portrait overlap.
          Copy 1 (z-0) shows the first line behind the portrait (z-10);
          copy 2 (z-20) shows the second line in front of it. Both copies
          share identical layout, so the lines stay perfectly aligned. */}
      <div className="relative hidden flex-1 md:block">
        <h1 className="name-xl absolute inset-x-0 top-[40%] z-0 lg:top-[26%] text-center">
          <span className="sr-only">{contact.name}</span>
          <NameLine text={hero.first} delay={0.15} />
          <NameLine text={hero.last} delay={0} hidden />
        </h1>

        <motion.img
          src={PORTRAIT}
          alt={contact.name}
          className="absolute bottom-0 left-1/2 z-10 h-[76%] w-auto lg:h-[97%] max-w-none -translate-x-1/2 object-contain [mask-image:linear-gradient(to_bottom,black_78%,transparent)]"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
          style={{ transformOrigin: '50% 100%' }}
        />

        <div aria-hidden className="name-xl pointer-events-none absolute inset-x-0 top-[40%] z-20 lg:top-[26%] text-center">
          <NameLine text={hero.first} delay={0} hidden />
          <NameLine text={hero.last} delay={0.27} />
        </div>
      </div>

      {/* Mobile: name stacked, portrait below rather than overlapping */}
      <div className="relative flex flex-1 flex-col items-center md:hidden">
        <h1 className="name-xl mt-8 text-center">
          <span className="sr-only">{contact.name}</span>
          <NameLine text={hero.first} delay={0.15} />
          <NameLine text={hero.last} delay={0.27} />
        </h1>
        <motion.img
          src={PORTRAIT}
          alt=""
          className="mt-6 h-[46svh] w-auto object-contain [mask-image:linear-gradient(to_bottom,black_75%,transparent)]"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
        />
      </div>

      <Container className="relative z-30 pb-8 pt-4 md:pb-10">
        <motion.div
          className="flex flex-col items-center gap-5 text-center md:flex-row md:items-end md:justify-between md:text-left"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
        >
          <p className="body-lg max-w-[560px] text-foreground/85">{hero.statement}</p>
          <a
            href="#work"
            className="hidden items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-muted transition-colors hover:text-primary md:flex"
          >
            Scroll <ArrowDown size={14} />
          </a>
        </motion.div>
      </Container>
    </section>
  )
}
