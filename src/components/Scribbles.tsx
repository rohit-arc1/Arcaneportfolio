import { motion } from 'motion/react'

/* Hand-drawn marks. Each draws itself in when it enters the viewport. */
const draw = {
  initial: { pathLength: 0 },
  whileInView: { pathLength: 1 },
  viewport: { once: true },
  transition: { duration: 1.1, ease: 'easeInOut' as const },
}

export function ScribbleArrow({ className = '', color = '#171717' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 160 90" className={className} fill="none" aria-hidden="true">
      <motion.path {...draw} d="M6 14 C 40 2, 90 8, 112 38 S 128 74, 146 70" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      <motion.path {...draw} transition={{ ...draw.transition, delay: 0.9, duration: 0.4 }} d="M128 58 L147 71 L130 84" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ScribbleCircle({ className = '', color = '#FF5B35' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 300 120" className={className} fill="none" preserveAspectRatio="none" aria-hidden="true">
      <motion.path
        {...draw}
        d="M40 30 C 110 4, 250 6, 286 44 C 312 82, 210 116, 120 112 C 40 108, 4 82, 14 56 C 22 34, 70 20, 160 16"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export function ScribbleUnderline({ className = '', color = '#244BFF' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 300 24" className={className} fill="none" preserveAspectRatio="none" aria-hidden="true">
      <motion.path {...draw} d="M4 16 C 60 6, 120 20, 180 10 S 270 8, 296 14" stroke={color} strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function Burst({ className = '', fill = '#EFFF00', children }: { className?: string; fill?: string; children?: React.ReactNode }) {
  const pts = Array.from({ length: 24 }, (_, i) => {
    const r = i % 2 ? 40 : 50
    const a = (i / 24) * Math.PI * 2
    return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`
  }).join(' ')
  return (
    <div className={`relative grid place-items-center ${className}`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <polygon points={pts} fill={fill} stroke="#171717" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <div className="relative text-center">{children}</div>
    </div>
  )
}
