import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

/** Desktop-only cursor: a small square that grows into a labelled "playhead" over interactive elements. */
export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const [hovering, setHovering] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 600, damping: 40, mass: 0.3 })
  const sy = useSpring(y, { stiffness: 600, damping: 40, mass: 0.3 })

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setEnabled(fine.matches && !reduce.matches)
    update()
    fine.addEventListener('change', update)
    return () => fine.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('has-custom-cursor', enabled)
    if (!enabled) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = (e.target as HTMLElement).closest<HTMLElement>('a, button, [data-cursor]')
      setHovering(!!t)
      setLabel(t?.dataset.cursor ?? null)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-normal"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2 grid place-items-center border-2 border-ink bg-volt font-mono text-[10px] font-bold uppercase tracking-wider text-ink"
        animate={{
          width: label ? 84 : hovering ? 36 : 14,
          height: label ? 84 : hovering ? 36 : 14,
          rotate: label ? 0 : hovering ? 45 : 0,
          borderRadius: label ? 999 : 0,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      >
        {label && <span>{label}</span>}
      </motion.div>
    </motion.div>
  )
}
