import { motion } from 'motion/react'
import { ArrowUpRight, Camera, Film, Gamepad2, Smartphone, Sparkles, MonitorPlay } from 'lucide-react'
import { services } from '@/data/site'
import { RevealText } from './Reveal'
import { SectionLabel } from './SectionLabel'

const icons = { youtube: MonitorPlay, smartphone: Smartphone, gamepad: Gamepad2, camera: Camera, film: Film, sparkles: Sparkles }
const fills = { volt: 'bg-volt', flame: 'bg-flame', cobalt: 'bg-cobalt' }

export function Services() {
  return (
    <section id="services" className="relative border-t-[3px] border-ink" aria-labelledby="services-title">
      <div className="mx-auto grid max-w-[1400px] gap-8 px-4 pb-10 pt-24 sm:px-6 lg:grid-cols-12 lg:pt-32">
        <div className="lg:col-span-5">
          <SectionLabel n="04">What I offer</SectionLabel>
          <h2 id="services-title" className="mt-6 font-display text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.85] tracking-[-0.04em]">
            <RevealText text="Six ways" className="block" />
            <RevealText text="to keep" className="block" delay={0.1} />
            <span className="block">
              <RevealText text="them" delay={0.2} />
              <span className="inline-block -rotate-3 bg-cobalt px-2 text-white">hooked</span>
            </span>
          </h2>
        </div>
        <p className="self-end font-grotesk text-lg leading-snug lg:col-span-4 lg:col-start-9">
          Whatever you film, the brief is the same: make people stay. Pick a format — or mix them for a full channel workflow.
        </p>
      </div>

      <ul className="border-t-[3px] border-ink">
        {services.map((s, i) => {
          const Icon = icons[s.icon]
          return (
            <motion.li
              key={s.title}
              className="group relative overflow-hidden border-b-[3px] border-ink"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ delay: i * 0.05 }}
            >
              <span
                className={`absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-x-100 ${fills[s.color]}`}
                aria-hidden="true"
              />
              <div
                className={`relative mx-auto grid max-w-[1400px] grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:py-8 ${s.color === 'cobalt' ? 'group-hover:text-white' : ''}`}
              >
                <span className="font-mono text-sm lg:col-span-1">0{i + 1}</span>
                <h3 className="font-grotesk text-[clamp(1.6rem,4vw,3.4rem)] font-bold leading-none tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-3 lg:col-span-5">
                  {s.title}
                </h3>
                <span className="grid h-12 w-12 place-items-center border-[3px] border-current transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-110 lg:order-last lg:col-span-1 lg:justify-self-end">
                  <Icon size={22} strokeWidth={2.25} />
                </span>
                <p className="col-span-3 font-mono text-[11px] uppercase lg:col-span-2">{s.short}</p>
                <p className="col-span-3 max-w-md text-sm leading-relaxed sm:text-base lg:col-span-3">{s.body}</p>
              </div>
            </motion.li>
          )
        })}
      </ul>
      <div className="mx-auto flex max-w-[1400px] justify-end px-4 py-6 sm:px-6">
        <a href="#contact" className="group inline-flex items-center gap-2 font-grotesk text-lg font-bold uppercase underline decoration-[3px] underline-offset-4 hover:text-cobalt">
          Not sure which? Ask me <ArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={2.5} />
        </a>
      </div>
    </section>
  )
}
