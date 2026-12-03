import { motion } from 'motion/react'
import { Quote } from 'lucide-react'
import { testimonials } from '@/data/site'
import { Marquee } from './Marquee'
import { RevealText } from './Reveal'
import { SectionLabel } from './SectionLabel'

const styles = [
  { bg: 'bg-volt', rot: -2.5, tape: 'bg-flame/80' },
  { bg: 'bg-white', rot: 1.5, tape: 'bg-volt/90' },
  { bg: 'bg-cobalt text-white', rot: -1, tape: 'bg-paper/80' },
  { bg: 'bg-flame', rot: 2, tape: 'bg-white/80' },
  { bg: 'bg-white', rot: -1.5, tape: 'bg-cobalt/70' },
  { bg: 'bg-ink text-paper', rot: 2.5, tape: 'bg-volt/90' },
]

export function Testimonials() {
  return (
    <section id="reviews" className="relative overflow-hidden border-t-[3px] border-ink bg-paper" aria-labelledby="reviews-title">
      <div className="mx-auto max-w-[1400px] px-4 pb-16 pt-24 sm:px-6 lg:pt-32">
        <SectionLabel n="06">Kind words</SectionLabel>
        <h2 id="reviews-title" className="mt-6 max-w-5xl font-display text-[clamp(2.8rem,8vw,7rem)] uppercase leading-[0.85] tracking-[-0.04em]">
          <RevealText text="Creators say" className="block" />
          <span className="block text-right">
            <RevealText text="it better" delay={0.1} className="text-stroke" />
          </span>
        </h2>

        <ul className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {testimonials.map((t, i) => {
            const s = styles[i % styles.length]
            return (
              <motion.li
                key={t.name}
                className={`${i % 3 === 1 ? 'lg:translate-y-12' : ''} ${i % 3 === 2 ? 'lg:-translate-y-4' : ''}`}
                initial={{ opacity: 0, y: 50, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: s.rot }}
                viewport={{ once: true, margin: '-5% 0px' }}
                transition={{ delay: (i % 3) * 0.1, type: 'spring', stiffness: 120, damping: 16 }}
              >
                <motion.figure
                  className={`relative flex h-full flex-col border-[3px] border-ink p-6 shadow-hard ${s.bg}`}
                  whileHover={{ rotate: -s.rot, y: -8, boxShadow: '12px 12px 0 0 #171717' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                >
                  <span className={`absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-[-4deg] border border-ink/20 ${s.tape}`} aria-hidden="true" />
                  <Quote size={36} strokeWidth={2.5} className="opacity-90" aria-hidden="true" />
                  <blockquote className="mt-4 flex-1 font-grotesk text-2xl font-bold leading-[1.1] tracking-tight sm:text-[1.7rem]">“{t.quote}”</blockquote>
                  <figcaption className="mt-8 flex items-center gap-3 border-t-2 border-current pt-4">
                    <img src={t.avatar} alt="" loading="lazy" className="h-12 w-12 border-[2.5px] border-ink object-cover" width={48} height={48} />
                    <span>
                      <span className="block font-grotesk font-bold">{t.name}</span>
                      <span className="block font-mono text-[10px] uppercase opacity-70">Client — creator</span>
                    </span>
                  </figcaption>
                </motion.figure>
              </motion.li>
            )
          })}
        </ul>
      </div>
      <Marquee words={testimonials.map((t) => t.name)} className="mt-12 -rotate-1 bg-ink text-volt" reverse />
    </section>
  )
}
