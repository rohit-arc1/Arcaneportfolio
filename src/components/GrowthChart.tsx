import { animate, motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

const W = 600
const H = 320
const PAD = { l: 52, r: 16, t: 20, b: 34 }
const MAX = 110_000

// Shape of the climb (0 = start, 1 = end). Only the endpoints carry meaning.
const shape = [0, 0.04, 0.03, 0.1, 0.16, 0.14, 0.27, 0.36, 0.33, 0.5, 0.62, 0.7, 0.82, 0.9, 1]

const fmt = (n: number) => (n >= 1000 ? `${Math.round(n / 1000)}K` : `${n}`)

export function GrowthChart({ from, to }: { from: number; to: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const reduce = useReducedMotion()
  const [count, setCount] = useState(from)

  useEffect(() => {
    if (!inView) return
    if (reduce) return setCount(to)
    const c = animate(from, to, { duration: 2.2, ease: [0.3, 0, 0.2, 1], onUpdate: (v) => setCount(Math.round(v)) })
    return () => c.stop()
  }, [inView, reduce, from, to])

  const x = (i: number) => PAD.l + (i / (shape.length - 1)) * (W - PAD.l - PAD.r)
  const y = (v: number) => PAD.t + (1 - v / MAX) * (H - PAD.t - PAD.b)
  const pts = shape.map((s, i) => [x(i), y(from + s * (to - from))] as const)
  const line = pts.map(([px, py], i) => `${i ? 'L' : 'M'}${px.toFixed(1)},${py.toFixed(1)}`).join(' ')
  const area = `${line} L${x(shape.length - 1)},${H - PAD.b} L${PAD.l},${H - PAD.b} Z`
  const ticks = [0, 25_000, 50_000, 75_000, 100_000]
  const last = pts[pts.length - 1]

  return (
    <div ref={ref}>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase text-paper/60">Subscribers</p>
          <p className="font-display text-[clamp(3rem,7vw,6rem)] leading-none tabular-nums text-volt" aria-live="polite">
            {count.toLocaleString('en-US')}
          </p>
        </div>
        <p className="border-2 border-paper px-2 py-1 font-mono text-xs uppercase">
          {fmt(from)} → {fmt(to)}
        </p>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Subscriber growth from ${fmt(from)} to ${fmt(to)}`}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} stroke="#F5F1E8" strokeOpacity={0.15} strokeDasharray="4 6" />
            <text x={PAD.l - 10} y={y(t) + 4} textAnchor="end" className="fill-paper/60 font-mono text-[11px]">
              {fmt(t)}
            </text>
          </g>
        ))}
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke="#F5F1E8" strokeWidth={2} />
        <text x={PAD.l} y={H - 10} className="fill-paper/60 font-mono text-[11px] uppercase">
          Before
        </text>
        <text x={W - PAD.r} y={H - 10} textAnchor="end" className="fill-paper/60 font-mono text-[11px] uppercase">
          After
        </text>

        <motion.path
          d={area}
          fill="#EFFF00"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 0.16 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
        />
        <motion.path
          d={line}
          fill="none"
          stroke="#EFFF00"
          strokeWidth={4}
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ duration: 2.2, ease: [0.3, 0, 0.2, 1] }}
        />
        <motion.g initial={{ scale: 0, opacity: 0 }} animate={inView ? { scale: 1, opacity: 1 } : {}} transition={{ delay: 2.1, type: 'spring' }} style={{ originX: `${last[0]}px`, originY: `${last[1]}px` }}>
          <rect x={last[0] - 9} y={last[1] - 9} width={18} height={18} fill="#FF5B35" stroke="#171717" strokeWidth={3} />
        </motion.g>
        <circle cx={pts[0][0]} cy={pts[0][1]} r={6} fill="#171717" stroke="#EFFF00" strokeWidth={3} />
      </svg>
    </div>
  )
}
