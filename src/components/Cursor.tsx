import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

type CursorCtx = { setLabel: (label: string | null) => void; enabled: boolean }
const Ctx = createContext<CursorCtx>({ setLabel: () => {}, enabled: false })

export const useCursor = () => useContext(Ctx)

/** True on devices with a precise pointer that can hover (i.e. not touch). */
export function useFinePointer() {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setFine(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return fine
}

/** Effect 2: coral cursor dot that follows the pointer on a spring. */
export function CursorProvider({ children }: { children: ReactNode }) {
  const enabled = useFinePointer()
  const [label, setLabel] = useState<string | null>(null)
  const [visible, setVisible] = useState(false)
  // 'ink' = black dot, used over coral areas (marked with data-cursor="ink")
  const [ink, setInk] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 })

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-cursor-dot')
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      const t = e.target as Element | null
      // nearest marked area wins, so a dark button inside a coral section gets the coral dot back
      setInk(t?.closest?.('[data-cursor]')?.getAttribute('data-cursor') === 'ink')
    }
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    return () => {
      document.documentElement.classList.remove('has-cursor-dot')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y])

  const big = label !== null

  return (
    <Ctx.Provider value={{ setLabel, enabled }}>
      {children}
      {enabled && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full"
          style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
          animate={{
            width: big ? 64 : 10,
            height: big ? 64 : 10,
            opacity: visible ? 1 : 0,
            backgroundColor: ink ? 'hsl(0, 0%, 6%)' : 'hsl(8, 92%, 62%)',
            color: ink ? 'hsl(8, 92%, 62%)' : 'hsl(0, 0%, 6%)',
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        >
          <motion.span
            className="text-[11px] font-medium uppercase tracking-[0.12em]"
            animate={{ opacity: big ? 1 : 0, scale: big ? 1 : 0.6 }}
            transition={{ duration: 0.2 }}
          >
            {label}
          </motion.span>
        </motion.div>
      )}
    </Ctx.Provider>
  )
}
