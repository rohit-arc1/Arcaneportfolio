import { motion } from 'motion/react'
import { toolkit } from '@/data/site'
import { SectionLabel } from './SectionLabel'

// Editors live on keyboard shortcuts, so the skills are shown as keycaps.
const keys = ['C', 'V', 'Q', 'W']
const accents = ['bg-volt', 'bg-flame', 'bg-cobalt text-white', 'bg-white']

export function Toolkit() {
  return (
    <section id="toolkit" className="border-t-[3px] border-ink bg-white" aria-labelledby="toolkit-title">
      <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:py-28">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel n="05">Skills & tools</SectionLabel>
            <h2 id="toolkit-title" className="mt-6 font-display text-[clamp(2.6rem,7vw,6rem)] uppercase leading-[0.85] tracking-[-0.04em]">
              The toolkit<span className="text-flame">_</span>
            </h2>
          </div>
          <p className="max-w-xs font-mono text-xs uppercase leading-relaxed">Press a key. Muscle memory included.</p>
        </div>

        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {toolkit.map((g, gi) => (
            <div key={g.group}>
              <div className="mb-5 flex items-center gap-3 border-b-[3px] border-ink pb-3">
                <kbd className={`grid h-10 w-10 place-items-center border-[3px] border-ink font-display text-lg shadow-[0_4px_0_0_#171717] ${accents[gi]}`}>
                  {keys[gi]}
                </kbd>
                <h3 className="font-grotesk text-xl font-bold uppercase tracking-tight">{g.group}</h3>
              </div>
              <ul className="flex flex-wrap gap-2.5">
                {g.items.map((it, i) => (
                  <motion.li
                    key={it}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.08 + i * 0.05 }}
                  >
                    <span className="inline-block border-[2.5px] border-ink bg-paper px-3 py-2 font-grotesk text-sm font-semibold shadow-[0_4px_0_0_#171717] transition-all duration-100 hover:translate-y-[4px] hover:bg-volt hover:shadow-[0_0_0_0_#171717]">
                      {it}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
