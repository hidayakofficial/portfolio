import { motion } from 'motion/react'
import { ArrowUpRight, Linkedin, Phone } from 'lucide-react'
import { booking, contact } from '../data'
import { Container, EASE, Reveal } from './Reveal'

export function Booking() {
  return (
    <section id="contact" data-cursor="ink" className="bg-primary py-24 text-primary-foreground md:py-32">
      <Container>
        <Reveal>
          <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.24em]">Work with me</p>
          <h2 className="font-display text-[clamp(44px,8vw,128px)] font-extrabold leading-[0.9] tracking-[-0.04em]">
            {booking.heading}
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-20">
          <Reveal delay={0.1}>
            <p className="body-lg font-normal">{booking.body}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="body-lg font-normal">{booking.note}</p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              <a href={contact.phoneHref} className="inline-flex items-center gap-2 hover:underline">
                <Phone size={15} /> {contact.phone}
              </a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:underline">
                <Linkedin size={15} /> LinkedIn
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.25}>
          <motion.a
            href={`mailto:${contact.email}?subject=${encodeURIComponent('Project enquiry')}`}
            data-cursor="coral"
            className="mt-14 inline-flex max-w-full items-center gap-3 rounded-full bg-primary-foreground px-7 py-5 text-[clamp(14px,1.6vw,20px)] font-medium text-foreground"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <span className="truncate">{contact.email}</span>
            <ArrowUpRight size={20} className="shrink-0 text-primary" />
          </motion.a>
        </Reveal>
      </Container>
    </section>
  )
}
