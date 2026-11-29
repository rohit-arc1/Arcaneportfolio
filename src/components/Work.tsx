import { motion, useScroll, useTransform } from 'motion/react'
import { ExternalLink, TrendingUp } from 'lucide-react'
import { useRef } from 'react'
import { feature, reel, voiceCase } from '@/data/site'
import { GrowthChart } from './GrowthChart'
import { RevealText, Rise } from './Reveal'
import { Burst, ScribbleArrow } from './Scribbles'
import { SectionLabel } from './SectionLabel'
import { VideoSlider } from './VideoSlider'
import { YouTube } from './YouTube'

function BigNumber({ n, className = '' }: { n: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])
  return (
    <motion.span ref={ref} style={{ y }} aria-hidden="true" className={`pointer-events-none block select-none font-display leading-[0.75] tracking-[-0.06em] ${className}`}>
      {n}
    </motion.span>
  )
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      {/* Section header */}
      <div className="mx-auto max-w-[1400px] px-4 pb-12 pt-24 sm:px-6 lg:pt-32">
        <SectionLabel n="03">Featured work</SectionLabel>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <h2 id="work-title" className="font-display text-[clamp(3.4rem,12vw,11rem)] uppercase leading-[0.82] tracking-[-0.05em]">
            <RevealText text="Selected" className="block" />
            <span className="block pl-[8vw]">
              <RevealText text="cuts" delay={0.15} className="text-stroke" />
              <span className="text-flame">*</span>
            </span>
          </h2>
          <p className="max-w-xs font-mono text-xs uppercase leading-relaxed">
            * Real channels, real uploads. Click any thumbnail to watch it right here.
          </p>
        </div>
      </div>

      {/* 01 — Feature video */}
      <article className="relative overflow-hidden border-y-[3px] border-ink bg-volt">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
          <Rise className="relative lg:col-span-7">
            <div className="-rotate-1 border-[3px] border-ink bg-ink p-2 shadow-hard-lg transition-transform duration-500 hover:rotate-0">
              <YouTube id={feature.youtubeId} title={feature.title} big />
            </div>
            <span className="absolute -left-2 -top-4 rotate-[-6deg] border-2 border-ink bg-white px-2 py-1 font-mono text-[11px] uppercase">Documentary / Long-form</span>
          </Rise>
          <div className="relative lg:col-span-5">
            <BigNumber n="01" className="absolute -right-4 -top-24 text-[clamp(8rem,18vw,16rem)] text-ink/10 lg:-top-36" />
            <p className="relative font-mono text-xs uppercase">{feature.title}</p>
            <h3 className="relative mt-4 font-grotesk text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1] tracking-[-0.03em]">
              Helped a client go from <span className="font-display">100</span> to{' '}
              <span className="relative inline-block whitespace-nowrap border-[3px] border-ink bg-ink px-2 font-display text-volt">200K+</span> views
            </h3>
            <div className="relative mt-8 flex items-center gap-4 border-t-2 border-ink pt-4 font-mono text-xs uppercase">
              <span className="flex items-center gap-1.5">
                <TrendingUp size={16} strokeWidth={2.5} /> 100 views
              </span>
              <span className="h-[2px] flex-1 bg-ink" />
              <span className="font-bold">200K+ views</span>
            </div>
          </div>
        </div>
      </article>

      {/* 02 — Channel growth */}
      <article className="relative overflow-hidden bg-ink text-paper">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
          <div className="relative lg:col-span-5">
            <BigNumber n="02" className="absolute -left-2 -top-20 text-[clamp(8rem,18vw,16rem)] text-paper/10 lg:-top-32" />
            <Rise className="relative flex items-center gap-6">
              <motion.div
                className="relative w-40 shrink-0 sm:w-56"
                whileHover={{ rotate: -4, scale: 1.04 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
              >
                <img src={voiceCase.logo} alt={`${voiceCase.name} channel logo`} className="aspect-square w-full rounded-full border-4 border-paper object-cover shadow-[8px_8px_0_0_#244BFF]" loading="lazy" />
                <span className="absolute -bottom-2 -right-3 rotate-6 border-2 border-ink bg-volt px-2 py-0.5 font-mono text-[11px] font-bold uppercase text-ink">Channel</span>
              </motion.div>
              <div>
                <p className="font-mono text-xs uppercase text-paper/60">YouTube channel</p>
                <h3 className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-none tracking-tight">{voiceCase.name}</h3>
              </div>
            </Rise>
            <Rise delay={0.1}>
              <p className="mt-10 max-w-sm font-grotesk text-xl leading-snug">
                Consistent, retention-first edits on every upload — and the subscriber count followed.
              </p>
            </Rise>
          </div>
          <Rise className="border-2 border-paper/30 p-4 sm:p-6 lg:col-span-7" delay={0.15}>
            <GrowthChart from={voiceCase.from} to={voiceCase.to} />
          </Rise>
        </div>
      </article>

      {/* 03 — Reel before/after */}
      <article className="grain relative overflow-hidden border-b-[3px] border-ink bg-flame">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
          <div className="relative lg:col-span-7">
            <BigNumber n="03" className="absolute -top-20 right-0 text-[clamp(8rem,18vw,16rem)] text-ink/15 lg:-top-32" />
            <p className="relative font-mono text-xs uppercase">Short-form / Reel</p>
            <h3 className="relative mt-4 font-display text-[clamp(2.8rem,7vw,6.5rem)] uppercase leading-[0.86] tracking-[-0.04em]">
              <RevealText text="I turned a boring clip" className="block" />
              <span className="block">
                into{' '}
                <span className="inline-block rotate-[-3deg] border-[3px] border-ink bg-paper px-3 shadow-hard">this</span>
              </span>
            </h3>
            <div className="relative mt-10 hidden items-center gap-3 lg:flex">
              <span className="font-mono text-sm italic">hit play, I'll wait</span>
              <ScribbleArrow className="h-16 w-40" />
            </div>
            <a
              href={`https://drive.google.com/file/d/${reel.driveId}/view`}
              target="_blank"
              rel="noreferrer"
              className="relative mt-8 inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-2 font-mono text-xs uppercase transition-colors hover:bg-ink hover:text-paper lg:mt-6"
            >
              Open on Google Drive <ExternalLink size={14} />
            </a>
          </div>
          <Rise className="relative mx-auto w-full max-w-[320px] lg:col-span-4 lg:col-start-9">
            <div className="rotate-2 border-[3px] border-ink bg-ink p-2 pb-6 shadow-hard-lg transition-transform duration-500 hover:rotate-0">
              <div className="relative aspect-[9/16] overflow-hidden bg-ink">
                <iframe
                  src={`https://drive.google.com/file/d/${reel.driveId}/preview`}
                  title={reel.title}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  loading="lazy"
                  className="absolute inset-0 h-full w-full"
                />
              </div>
              <div className="mx-auto mt-3 h-1.5 w-16 bg-paper/40" />
            </div>
            <Burst className="absolute -left-10 -top-10 aspect-square w-24 rotate-12 sm:w-28" fill="#EFFF00">
              <span className="block font-display text-xs leading-tight">AFTER<br />EDIT</span>
            </Burst>
          </Rise>
        </div>
      </article>

      {/* 04 — Slider */}
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:py-28">
        <VideoSlider />
      </div>
    </section>
  )
}
