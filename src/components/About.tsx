import { motion } from 'motion/react'
import { process, site } from '@/data/site'
import { IntroReel } from './IntroReel'
import { RevealText, Rise } from './Reveal'
import { ScribbleUnderline } from './Scribbles'
import { SectionLabel } from './SectionLabel'

const facts = [
  ['Handle', site.discord],
  ['Speciality', 'High-retention edits'],
  ['Formats', 'Long-form / Shorts / Reels'],
  ['Genres', 'Gaming, Docs, IRL, Anime'],
  ['Works with', 'Creators & brands'],
]

export function About() {
  return (
    <section id="about" className="relative border-t-2 border-ink" aria-labelledby="about-title">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:py-32">
        <div className="lg:col-span-12">
          <SectionLabel n="02">About the editor</SectionLabel>
        </div>

        {/* Portrait placeholder: a film frame holding the mark */}
        <Rise className="relative lg:col-span-4">
          <motion.figure
            className="relative mx-auto max-w-sm -rotate-2 border-[3px] border-ink bg-ink p-3 shadow-hard-lg"
            whileHover={{ rotate: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          >
            <div className="flex justify-between px-1 pb-2">
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i} className="h-2.5 w-3.5 bg-paper" />
              ))}
            </div>
            <IntroReel />
            <div className="flex justify-between px-1 pt-2">
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i} className="h-2.5 w-3.5 bg-paper" />
              ))}
            </div>
            <figcaption className="absolute -bottom-5 -right-4 rotate-3 border-2 border-ink bg-volt px-3 py-1 font-mono text-[11px] uppercase">
              fig. 01 — the intro, 00:12
            </figcaption>
          </motion.figure>
        </Rise>

        <div className="lg:col-span-7 lg:col-start-6">
          <h2 id="about-title" className="font-grotesk text-[clamp(2rem,4.6vw,4.2rem)] font-bold leading-[1.02] tracking-[-0.03em]">
            <RevealText text="I edit like every viewer has one thumb" />{' '}
            <span className="relative inline-block">
              <RevealText text="hovering over skip." delay={0.3} className="text-cobalt" />
              <ScribbleUnderline className="absolute -bottom-2 left-0 h-4 w-full" color="#FF5B35" />
            </span>
          </h2>
          <Rise delay={0.1}>
            <div className="mt-10 grid gap-6 font-sans text-base leading-relaxed text-ink/80 sm:grid-cols-2 sm:text-lg">
              <p>
                I'm {site.brand} — a video editor who turns hours of raw recording into videos people actually finish. Hook in the first seconds, no dead air,
                and a rhythm that rewards attention.
              </p>
              <p>
                Gaming chaos, slow-burn documentaries, IRL vlogs, fast shorts: the format changes, the job doesn't. Find the story, cut everything that isn't it,
                then make what's left feel effortless.
              </p>
            </div>
          </Rise>

          <dl className="mt-12 border-t-2 border-ink">
            {facts.map(([k, v], i) => (
              <Rise key={k} delay={i * 0.05} y={16}>
                <div className="group flex items-baseline justify-between gap-4 border-b-2 border-ink py-3 transition-colors hover:bg-volt sm:py-4">
                  <dt className="font-mono text-xs uppercase text-ink/60 group-hover:text-ink">{k}</dt>
                  <dd className="text-right font-grotesk text-xl font-bold tracking-tight sm:text-3xl">{v}</dd>
                </div>
              </Rise>
            ))}
          </dl>
        </div>
      </div>

      {/* The pipeline as a film strip */}
      <div className="border-y-2 border-ink bg-ink py-8 text-paper">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="mb-5 flex items-end justify-between">
            <p className="font-display text-2xl uppercase sm:text-3xl">How a video gets made</p>
            <p className="hidden font-mono text-xs uppercase text-paper/60 sm:block">raw → ship</p>
          </div>
          <ol className="grid grid-cols-2 gap-[2px] bg-paper/20 sm:grid-cols-3 lg:grid-cols-6">
            {process.map((p, i) => (
              <motion.li
                key={p.step}
                className="group relative bg-ink p-4 transition-colors duration-300 hover:bg-volt hover:text-ink"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <span className="font-mono text-[11px] text-paper/50 group-hover:text-ink">0{i + 1}</span>
                <p className="mt-6 font-display text-3xl uppercase sm:text-4xl">{p.step}</p>
                <p className="mt-1 font-mono text-[11px] uppercase text-paper/70 group-hover:text-ink">{p.note}</p>
                {i < process.length - 1 && <span className="absolute right-3 top-4 font-mono text-xs text-flame">→</span>}
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
