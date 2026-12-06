import { contact } from '../data'

export function Footer() {
  const link = 'transition-colors hover:text-primary'
  return (
    <footer className="bg-black py-8">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 px-6 text-[11px] font-medium uppercase tracking-[0.2em] text-muted md:flex-row md:items-center md:justify-between md:px-10">
        <span className="font-display text-sm font-extrabold tracking-[0.04em] text-foreground">HIDAYAT ULLAH KHAN</span>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <a href={`mailto:${contact.email}`} className={`${link} normal-case tracking-normal`}>
            {contact.email}
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className={link}>
            LinkedIn
          </a>
          <a href={contact.phoneHref} className={link}>
            {contact.phone}
          </a>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  )
}
