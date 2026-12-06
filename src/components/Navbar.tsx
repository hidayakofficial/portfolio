import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { contact, nav } from '../data'
import { EASE } from './Reveal'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
        className={`fixed inset-x-0 top-0 z-50 h-[72px] transition-colors duration-500 ${
          scrolled ? 'bg-background/80 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="flex h-full items-center justify-end gap-8 px-6 md:px-10">
          <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
            {nav.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[11px] font-medium uppercase tracking-[0.24em] text-foreground/70 transition-colors hover:text-primary"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href={`mailto:${contact.email}`}
            data-cursor="ink"
            className="rounded-full bg-primary px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-primary-foreground transition-transform hover:scale-[1.04]"
          >
            Hire me
          </a>
          <button
            onClick={() => setOpen(true)}
            className="text-foreground md:hidden"
            aria-label="Open menu"
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-black px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex h-[72px] items-center justify-end">
              <button onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={26} strokeWidth={1.5} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-4" aria-label="Mobile">
              {nav.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-5xl font-semibold tracking-tight"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.08 * i + 0.1 }}
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <p className="pb-10 text-sm text-muted">{contact.email}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
