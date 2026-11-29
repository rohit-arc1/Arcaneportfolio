import { motion, type Variants } from 'motion/react'
import type { ElementType, ReactNode } from 'react'

// motion.create must not run per render, or the element remounts and replays.
const cache = new Map<ElementType, ReturnType<typeof motion.create>>()
const motionFor = (t: ElementType) => {
  if (!cache.has(t)) cache.set(t, motion.create(t as never))
  return cache.get(t)!
}

const word: Variants = {
  hidden: { y: '110%', rotate: 4 },
  show: { y: '0%', rotate: 0, transition: { duration: 0.75, ease: [0.2, 0.9, 0.1, 1] } },
}

/** Splits a line into words that slide up from a mask when scrolled into view. */
export function RevealText({
  text,
  as: Tag = 'span',
  className = '',
  delay = 0,
  immediate = false,
}: {
  text: string
  as?: ElementType
  className?: string
  delay?: number
  immediate?: boolean
}) {
  const MotionTag = motionFor(Tag) as ElementType
  const viewProps = immediate
    ? { animate: 'show' }
    : { whileInView: 'show', viewport: { once: true, margin: '-10% 0px' } }
  return (
    <MotionTag
      className={className}
      initial="hidden"
      {...viewProps}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
      aria-label={text}
    >
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden="true">
          <motion.span className="inline-block" variants={word}>
            {w}
            {'\u00A0'}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}

/** Generic scroll-triggered entrance for blocks. */
export function Rise({ children, className = '', delay = 0, y = 40 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.9, 0.1, 1] }}
    >
      {children}
    </motion.div>
  )
}
