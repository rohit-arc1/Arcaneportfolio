import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { RevealText } from './Reveal'
import { SectionLabel } from './SectionLabel'

function Tile({ n, title, hint, className = '', children }: { n: string; title: string; hint: string; className?: string; children: React.ReactNode }) {
  return (
    <motion.figure
      className={`relative flex flex-col border-[3px] border-ink ${className}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.7, ease: [0.2, 0.9, 0.1, 1] }}
    >
      <div className="relative flex-1 overflow-hidden">{children}</div>
      <figcaption className="flex items-center justify-between gap-3 border-t-[3px] border-ink bg-paper px-3 py-2 font-mono text-[11px] uppercase text-ink">
        <span>
          <b>EXP.{n}</b> — {title}
        </span>
        <span className="text-ink/60">{hint}</span>
      </figcaption>
    </motion.figure>
  )
}

/* 01 — letters gain weight as the cursor gets near them */
function WeightField() {
  const word = 'RETENTION'
  const refs = useRef<(HTMLSpanElement | null)[]>([])
  const [w, setW] = useState<number[]>(() => word.split('').map(() => 300))
  const onMove = (e: React.PointerEvent) => {
    setW(
      refs.current.map((el) => {
        if (!el) return 300
        const r = el.getBoundingClientRect()
        const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2))
        return Math.round(300 + 400 * Math.max(0, 1 - d / 220))
      }),
    )
  }
  return (
    <div
      className="grid h-full min-h-[220px] place-items-center bg-white px-2"
      onPointerMove={onMove}
      onPointerLeave={() => setW(word.split('').map(() => 300))}
      data-cursor="move"
    >
      <p className="flex font-grotesk text-[clamp(2.4rem,7.5vw,6.5rem)] leading-none tracking-[-0.04em]" aria-label={word}>
        {word.split('').map((c, i) => (
          <span
            key={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            aria-hidden="true"
            className="inline-block transition-[font-variation-settings,color,transform] duration-200"
            style={{
              fontVariationSettings: `'wght' ${w[i]}`,
              color: w[i] > 600 ? '#244BFF' : '#171717',
              transform: `translateY(${-(w[i] - 300) / 22}px)`,
            }}
          >
            {c}
          </span>
        ))}
      </p>
    </div>
  )
}

/* 02 — RGB-split jump cut on hover */
function JumpCut() {
  return (
    <div className="group grid h-full min-h-[220px] place-items-center bg-ink" data-cursor="cut">
      <div className="relative font-display text-[clamp(3rem,8vw,5.5rem)] uppercase leading-[0.85] text-paper">
        <span className="relative z-10 block">Jump</span>
        <span className="relative z-10 block">Cut</span>
        <span aria-hidden="true" className="absolute inset-0 text-flame opacity-0 mix-blend-screen group-hover:animate-[glitch-a_0.4s_steps(2)_infinite] group-hover:opacity-100">
          <span className="block">Jump</span>
          <span className="block">Cut</span>
        </span>
        <span aria-hidden="true" className="absolute inset-0 text-cobalt opacity-0 mix-blend-screen group-hover:animate-[glitch-b_0.35s_steps(2)_infinite] group-hover:opacity-100">
          <span className="block">Jump</span>
          <span className="block">Cut</span>
        </span>
      </div>
      <style>{`
        @keyframes glitch-a { 0%{transform:translate(-6px,2px);clip-path:inset(10% 0 55% 0)} 50%{transform:translate(5px,-3px);clip-path:inset(60% 0 5% 0)} 100%{transform:translate(-3px,0);clip-path:inset(30% 0 40% 0)} }
        @keyframes glitch-b { 0%{transform:translate(6px,-2px);clip-path:inset(50% 0 20% 0)} 50%{transform:translate(-5px,3px);clip-path:inset(5% 0 70% 0)} 100%{transform:translate(4px,1px);clip-path:inset(75% 0 2% 0)} }
      `}</style>
    </div>
  )
}

/* 03 — word-by-word viral captions */
const caption = 'Wait for it this edit took the clip from boring to unskippable'.split(' ')
function Captions() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [run, setRun] = useState(0)
  useEffect(() => {
    if (reduce) return setI(caption.length - 1)
    setI(0)
    const t = setInterval(() => setI((v) => (v < caption.length - 1 ? v + 1 : v)), 420)
    return () => clearInterval(t)
  }, [run, reduce])
  const group = Math.floor(i / 3)
  const words = caption.slice(group * 3, group * 3 + 3)
  return (
    <div className="relative grid h-full min-h-[300px] place-items-center bg-cobalt px-4">
      <div className="absolute inset-x-6 top-5 flex items-end gap-1 opacity-60" aria-hidden="true">
        {Array.from({ length: 40 }).map((_, k) => (
          <span key={k} className="flex-1 bg-white" style={{ height: `${6 + Math.abs(Math.sin(k * 1.7 + i)) * 26}px`, transition: 'height .3s' }} />
        ))}
      </div>
      <p className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-center font-display text-[clamp(2rem,5vw,3.6rem)] uppercase leading-none" aria-live="off">
        <AnimatePresence mode="popLayout">
          {words.map((wd, k) => {
            const idx = group * 3 + k
            const on = idx === i
            return (
              <motion.span
                key={`${run}-${idx}`}
                initial={{ scale: 0.4, opacity: 0, y: 10 }}
                animate={{ scale: idx <= i ? (on ? 1.1 : 1) : 0.4, opacity: idx <= i ? 1 : 0, y: 0, rotate: on ? -3 : 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                className={`inline-block px-1 ${on ? 'bg-volt text-ink' : 'text-white'} [text-shadow:3px_3px_0_#171717]`}
                style={on ? { textShadow: 'none' } : undefined}
              >
                {wd}
              </motion.span>
            )
          })}
        </AnimatePresence>
      </p>
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="absolute bottom-3 right-3 flex items-center gap-1.5 border-2 border-ink bg-white px-2 py-1 font-mono text-[11px] uppercase transition-colors hover:bg-volt"
      >
        <RotateCcw size={12} strokeWidth={2.5} /> Replay
      </button>
    </div>
  )
}

/* 04 — before/after colour grade */
function Grade() {
  const [pos, setPos] = useState(50)
  const ref = useRef<HTMLDivElement>(null)
  const set = (x: number) => {
    const r = ref.current?.getBoundingClientRect()
    if (r) setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)))
  }
  const scene = (
    <div className="absolute inset-0 bg-[#ffb36b]">
      <div className="absolute inset-x-0 bottom-0 h-[42%] bg-[#244BFF]" />
      <div className="absolute left-[58%] top-[18%] h-[34%] aspect-square rounded-full border-[3px] border-ink bg-volt" />
      <div className="absolute bottom-[30%] left-[8%] h-[46%] w-[22%] border-[3px] border-ink bg-flame" />
      <div className="absolute bottom-[30%] left-[26%] h-[30%] w-[16%] border-[3px] border-ink bg-ink" />
      <div className="absolute bottom-[12%] left-0 right-0 h-[3px] bg-ink" />
    </div>
  )
  return (
    <div
      ref={ref}
      className="relative h-full min-h-[260px] touch-none select-none overflow-hidden"
      data-cursor="grade"
      onPointerDown={(e) => {
        ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
        set(e.clientX)
      }}
      onPointerMove={(e) => (e.buttons === 1 || e.pointerType === 'mouse') && set(e.clientX)}
      role="slider"
      tabIndex={0}
      aria-label="Compare log footage with graded footage"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 5))
        if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 5))
      }}
    >
      {scene}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)`, filter: 'saturate(.15) contrast(.6) brightness(1.15)' }}>
        {scene}
      </div>
      <div className="absolute inset-y-0 w-[3px] bg-ink" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center border-[3px] border-ink bg-white font-mono text-xs font-bold">↔</span>
      </div>
      <span className="absolute left-3 top-3 border-2 border-ink bg-white px-1.5 font-mono text-[10px] uppercase">Log</span>
      <span className="absolute right-3 top-3 border-2 border-ink bg-volt px-1.5 font-mono text-[10px] uppercase">Graded</span>
    </div>
  )
}

/* 05 — shapes that dodge the pointer like a bad take */
function Dodge() {
  const shapes = [
    { c: 'bg-volt', s: 'rounded-full' },
    { c: 'bg-flame', s: '' },
    { c: 'bg-white', s: '[clip-path:polygon(50%_0,100%_100%,0_100%)]' },
    { c: 'bg-cobalt', s: 'rotate-45' },
    { c: 'bg-white', s: 'rounded-full' },
    { c: 'bg-volt', s: '' },
  ]
  return (
    <div className="grid h-full min-h-[220px] grid-cols-3 place-items-center gap-4 bg-ink p-6">
      {shapes.map((sh, i) => (
        <motion.span
          key={i}
          className={`block h-12 w-12 border-[3px] border-paper sm:h-14 sm:w-14 ${sh.c} ${sh.s}`}
          whileHover={{ x: (i % 2 ? 1 : -1) * 40, y: i < 3 ? -24 : 24, rotate: 90 }}
          whileTap={{ scale: 0.7 }}
          transition={{ type: 'spring', stiffness: 300, damping: 12 }}
        />
      ))}
    </div>
  )
}

export function Playground() {
  return (
    <section id="playground" className="grid-lines relative border-t-[3px] border-ink bg-paper" aria-labelledby="playground-title">
      <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:py-32">
        <div className="mb-12 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionLabel n="05">Playground / sketchbook</SectionLabel>
            <h2 id="playground-title" className="mt-6 font-display text-[clamp(3rem,9vw,8rem)] uppercase leading-[0.85] tracking-[-0.04em]">
              <RevealText text="Things I" className="block" />
              <span className="block">
                <RevealText text="play with" delay={0.1} />
                <span className="ml-2 inline-block rotate-6 border-[3px] border-ink bg-flame px-2 align-middle font-mono text-base tracking-normal sm:text-xl">
                  between renders
                </span>
              </span>
            </h2>
          </div>
          <p className="self-end font-mono text-xs uppercase leading-relaxed lg:col-span-3 lg:col-start-10">
            Small motion studies built from the tricks I use in edits. Poke at them — they're meant to be touched.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-6 lg:grid-cols-12">
          <Tile n="01" title="Variable weight" hint="move cursor" className="md:col-span-6 lg:col-span-8 shadow-hard">
            <WeightField />
          </Tile>
          <Tile n="02" title="Jump cut" hint="hover" className="md:col-span-3 lg:col-span-4 lg:rotate-1">
            <JumpCut />
          </Tile>
          <Tile n="03" title="Kinetic captions" hint="auto-plays" className="md:col-span-3 lg:col-span-5 lg:-rotate-1">
            <Captions />
          </Tile>
          <Tile n="04" title="Colour grade" hint="drag" className="md:col-span-4 lg:col-span-4 shadow-hard lg:mt-10">
            <Grade />
          </Tile>
          <Tile n="05" title="Bad take" hint="try to touch" className="md:col-span-2 lg:col-span-3">
            <Dodge />
          </Tile>
        </div>
      </div>
    </section>
  )
}
