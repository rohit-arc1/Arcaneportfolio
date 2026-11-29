import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowDownRight, MessageSquare, Scissors } from 'lucide-react'
import { useRef } from 'react'
import { site } from '@/data/site'
import { EditTimeline } from './EditTimeline'
import { Magnetic } from './Magnetic'
import { Burst, ScribbleArrow, ScribbleCircle } from './Scribbles'

const line = {
  hidden: { y: '105%' },
  show: (i: number) => ({ y: '0%', transition: { delay: 0.15 + i * 0.09, duration: 0.9, ease: [0.2, 0.9, 0.1, 1] as const } }),
}

function Line({ i, children, className = '' }: { i: number; children: React.ReactNode; className?: string }) {
  return (
    <span className={`block overflow-hidden pb-[0.04em] ${className}`}>
      <motion.span className="block" custom={i} variants={line} initial="hidden" animate="show">
        {children}
      </motion.span>
    </span>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const right = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const left = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])
  const lift = useTransform(scrollYProgress, [0, 1], [0, -120])

  return (
    <section ref={ref} id="top" className="grain relative overflow-hidden pt-24 sm:pt-28" aria-labelledby="hero-title">
      <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* Meta strip */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-2 font-mono text-[11px] uppercase">
          <span>(01) {site.brand} — {site.role}</span>
          <span className="hidden sm:block">Creators / Brands / Channels</span>
          <span>Edit №.∞</span>
        </div>

        <div className="grid gap-10 pt-6 lg:grid-cols-12 lg:gap-6 lg:pt-10">
          {/* Headline */}
          <div className="relative lg:col-span-7">
            <h1 id="hero-title" className="font-display text-[clamp(3.1rem,13vw,9.6rem)] uppercase leading-[0.84] tracking-[-0.04em] lg:text-[clamp(4rem,8.6vw,9.6rem)]">
              <Line i={0}>
                I turn
                <span className="ml-3 inline-flex -translate-y-[0.35em] items-center gap-1.5 border-2 border-ink bg-white px-2 py-1 align-middle font-mono text-[11px] tracking-normal sm:text-xs">
                  <span className="h-2 w-2 animate-blink rounded-full bg-flame" />
                  REC
                </span>
              </Line>
              <motion.span className="block" style={{ x: right }}>
                <Line i={1} className="text-stroke">
                  Raw footage
                </Line>
              </motion.span>
              <motion.span className="block" style={{ x: left }}>
                <Line i={2}>
                  into{' '}
                  <span className="relative inline-block">
                    <span className="relative z-10 inline-block -rotate-2 border-[3px] border-ink bg-volt px-2 shadow-hard">viral</span>
                    <ScribbleCircle className="absolute -inset-x-6 -inset-y-5 z-20 h-[calc(100%+2.5rem)] w-[calc(100%+3rem)]" />
                  </span>
                </Line>
              </motion.span>
              <Line i={3}>
                content<span className="text-flame">.</span>
              </Line>
            </h1>
          </div>

          {/* Interactive edit */}
          <motion.div className="relative lg:col-span-5 lg:pt-6" style={{ y: lift }}>
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: 1.5 }}
              transition={{ delay: 0.5, duration: 0.9, ease: [0.2, 0.9, 0.1, 1] }}
            >
              <EditTimeline />
            </motion.div>
            <div className="pointer-events-none absolute -bottom-14 left-2 flex items-end gap-1 sm:-left-16 lg:-left-28">
              <ScribbleArrow className="order-2 h-12 w-20 -rotate-[60deg]" />
              <span className="mb-1 -rotate-3 font-mono text-xs italic">drag the playhead,
                <br />
                turn the audio on</span>
            </div>

            {/* Draggable stickers */}
            <motion.div
              drag
              dragConstraints={ref}
              dragElastic={0.2}
              whileDrag={{ scale: 1.12 }}
              whileHover={{ rotate: -14 }}
              data-cursor="drag"
              className="absolute -bottom-20 -right-3 z-20 w-24 cursor-grab touch-none sm:-right-6 sm:w-28"
            >
              <div className="animate-spin-slow">
                <Burst className="aspect-square w-full" fill="#EFFF00">
                  <span className="block font-display text-sm leading-tight sm:text-base">
                    NO
                    <br />
                    DEAD
                    <br />
                    AIR
                  </span>
                </Burst>
              </div>
            </motion.div>
            <motion.div
              drag
              dragConstraints={ref}
              dragElastic={0.2}
              whileDrag={{ scale: 1.1, rotate: 0 }}
              data-cursor="drag"
              className="absolute -left-3 top-1/2 z-20 flex rotate-[-8deg] cursor-grab touch-none items-center gap-1.5 border-2 border-ink bg-flame px-3 py-1.5 font-mono text-xs font-bold uppercase shadow-hard-sm"
            >
              <Scissors size={14} strokeWidth={2.5} /> cut here
            </motion.div>
          </motion.div>
        </div>

        {/* Intro + CTAs */}
        <div className="mt-20 grid items-end gap-8 pb-14 sm:mt-24 lg:grid-cols-12 lg:pb-20">
          <motion.p
            className="max-w-md font-grotesk text-lg font-medium leading-snug sm:text-xl lg:col-span-4 lg:col-start-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            Helping creators & brands grow with{' '}
            <mark className="bg-volt px-1">high-retention video edits</mark> — every cut placed to keep people watching.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-4 lg:col-span-6 lg:col-start-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95 }}
          >
            <Magnetic>
              <a
                href="#work"
                data-cursor="watch"
                className="group flex items-center gap-4 border-[3px] border-ink bg-volt py-3 pl-6 pr-3 font-display text-xl uppercase shadow-hard transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-hard-sm sm:text-2xl"
              >
                View my work
                <span className="grid h-11 w-11 place-items-center border-2 border-ink bg-ink text-volt transition-transform duration-300 group-hover:rotate-[-45deg]">
                  <ArrowDownRight size={24} strokeWidth={2.5} />
                </span>
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <a
                href="#contact"
                className="flex items-center gap-2 border-[3px] border-ink bg-white px-5 py-4 font-grotesk text-base font-bold uppercase transition-colors hover:bg-cobalt hover:text-white"
              >
                <MessageSquare size={18} strokeWidth={2.5} /> Contact me
              </a>
            </Magnetic>
          </motion.div>

          <div className="hidden justify-end lg:col-span-2 lg:flex">
            <span className="rotate-90 font-mono text-[11px] uppercase tracking-widest">scroll ↓</span>
          </div>
        </div>
      </div>
    </section>
  )
}
