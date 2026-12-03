import { motion } from 'motion/react'
import { ArrowUp, ArrowUpRight, Check, Copy, ExternalLink, Mail } from 'lucide-react'
import { useState } from 'react'
import { nav, site, socials } from '@/data/site'
import { LogoMark } from './Logo'
import { Magnetic } from './Magnetic'
import { RevealText } from './Reveal'
import { ScribbleArrow } from './Scribbles'

function DiscordIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.5 19.5 0 0 0-4.9 1.5C.6 9.1-.3 13.6.1 18.1a19.8 19.8 0 0 0 6 3l1.3-2a12.8 12.8 0 0 1-2-1l.5-.4a14 14 0 0 0 12.2 0l.5.4c-.6.4-1.3.7-2 1l1.3 2a19.7 19.7 0 0 0 6-3c.5-5.2-.8-9.7-3.6-13.7ZM8 15.4c-1.2 0-2.2-1.1-2.2-2.4S6.8 10.6 8 10.6s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z" />
    </svg>
  )
}

function InstagramIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

// YT Jobs mark: a play button inside a briefcase
function YTJobsIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 6V4.5h6V6" />
      <rect x="2.5" y="6" width="19" height="14" rx="1.5" />
      <path d="M10.2 10.2v5.6l4.6-2.8z" fill="currentColor" />
    </svg>
  )
}

const socialStyle = {
  ytjobs: { Icon: YTJobsIcon, chip: 'bg-[#FF0033] text-white', hover: 'hover:bg-volt' },
  instagram: { Icon: InstagramIcon, chip: 'bg-cobalt text-white', hover: 'hover:bg-volt' },
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.discord)
    } catch {
      /* clipboard unavailable — the ID is visible on screen anyway */
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <section id="contact" className="grain relative overflow-hidden border-t-[3px] border-ink bg-volt" aria-labelledby="contact-title">
        <div className="mx-auto max-w-[1400px] px-4 pb-20 pt-24 sm:px-6 lg:pt-32">
          <div className="flex items-center gap-3 font-mono text-xs uppercase">
            <span className="border-2 border-ink px-1.5 py-0.5 font-bold">07</span>
            <span className="h-[2px] w-10 bg-ink" />
            <span>Got footage? Let's talk</span>
          </div>

          <h2 id="contact-title" className="mt-8 font-display text-[clamp(3.6rem,15vw,15rem)] uppercase leading-[0.8] tracking-[-0.06em]">
            <RevealText text="Let's make" className="block" />
            <span className="block">
              <RevealText text="it" delay={0.1} />
              <span className="relative inline-block">
                <motion.span
                  className="inline-block border-[4px] border-ink bg-ink px-3 text-volt"
                  initial={{ rotate: 0 }}
                  whileInView={{ rotate: -3 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: 'spring' }}
                >
                  viral
                </motion.span>
              </span>
            </span>
          </h2>

          <div className="mt-16 grid items-end gap-10 lg:grid-cols-12">
            <p className="font-grotesk text-xl font-medium leading-snug lg:col-span-4">
              Send me your raw files, a reference video, or just an idea. I usually reply on Discord — that's the fastest way to reach me.
            </p>

            <div className="relative lg:col-span-7 lg:col-start-6">
              <ScribbleArrow className="absolute -left-28 -top-16 hidden h-20 w-36 rotate-12 lg:block" />
              <div className="border-[3px] border-ink bg-paper p-5 shadow-hard-lg sm:p-7">
                <div className="flex items-center gap-3 font-mono text-xs uppercase">
                  <span className="grid h-10 w-10 place-items-center border-[3px] border-ink bg-[#5865F2] text-white">
                    <DiscordIcon />
                  </span>
                  Discord ID
                </div>
                <p className="mt-4 break-all font-display text-[clamp(2.4rem,7vw,5rem)] leading-none tracking-tight">{site.discord}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Magnetic>
                    <button
                      type="button"
                      onClick={copy}
                      data-cursor={copied ? 'done' : 'copy'}
                      className="flex items-center gap-3 border-[3px] border-ink bg-flame px-5 py-3 font-display text-lg uppercase shadow-hard transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-hard-sm"
                    >
                      {copied ? <Check strokeWidth={3} /> : <Copy strokeWidth={2.5} />}
                      {copied ? 'Copied — say hi!' : 'Copy Discord ID'}
                    </button>
                  </Magnetic>
                  <a
                    href="https://discord.com/app"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 border-[3px] border-ink bg-white px-4 py-3 font-grotesk font-bold uppercase transition-colors hover:bg-cobalt hover:text-white"
                  >
                    Open Discord <ExternalLink size={16} strokeWidth={2.5} />
                  </a>
                </div>
                {(site.email || site.altEmail) && (
                  <div className="mt-7 border-t-2 border-dashed border-ink pt-5">
                    <p className="flex items-center gap-2 font-mono text-xs uppercase">
                      <Mail size={14} strokeWidth={2.5} /> Or send an email
                    </p>
                    <ul className="mt-3 space-y-2">
                      {site.email && (
                        <li>
                          <a
                            href={`mailto:${site.email}`}
                            className="group inline-flex flex-wrap items-baseline gap-x-3 break-all font-grotesk text-[clamp(1.25rem,3vw,1.9rem)] font-bold tracking-tight underline decoration-[3px] underline-offset-4 hover:bg-ink hover:text-volt"
                          >
                            {site.email}
                            <span className="font-mono text-[10px] font-normal uppercase no-underline opacity-60 group-hover:opacity-100">primary</span>
                          </a>
                        </li>
                      )}
                      {site.altEmail && (
                        <li>
                          <a
                            href={`mailto:${site.altEmail}`}
                            className="group inline-flex flex-wrap items-baseline gap-x-3 break-all font-grotesk text-base font-semibold underline decoration-2 underline-offset-4 hover:bg-ink hover:text-volt sm:text-lg"
                          >
                            {site.altEmail}
                            <span className="font-mono text-[10px] font-normal uppercase opacity-60 group-hover:opacity-100">alternative</span>
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>
                )}
                <p className="sr-only" aria-live="polite">
                  {copied ? 'Discord ID copied to clipboard' : ''}
                </p>
              </div>

              {/* Profiles */}
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {socials.map((s, i) => {
                  const { Icon, chip, hover } = socialStyle[s.icon]
                  return (
                    <li key={s.label}>
                      <Magnetic strength={0.15} className="w-full">
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="visit"
                          className={`group flex items-center gap-4 border-[3px] border-ink bg-paper p-4 shadow-hard transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-hard-sm ${hover} ${i % 2 ? 'sm:rotate-1' : 'sm:-rotate-1'}`}
                        >
                          <span className={`grid h-12 w-12 shrink-0 place-items-center border-[3px] border-ink ${chip}`}>
                            <Icon size={24} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-display text-xl uppercase leading-none sm:text-2xl">{s.label}</span>
                            <span className="mt-1 block truncate font-mono text-xs">{s.handle}</span>
                          </span>
                          <ArrowUpRight className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={2.5} />
                        </a>
                      </Magnetic>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-ink text-paper">
        <div className="mx-auto grid max-w-[1400px] items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
          <div className="flex items-center gap-3">
            <LogoMark className="h-10 w-10" fill="#EFFF00" />
            <div>
              <p className="font-display text-xl">{site.brand}</p>
              <p className="font-mono text-[11px] uppercase text-paper/60">
                © {new Date().getFullYear()} — cut with care, no dead air
              </p>
            </div>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs uppercase md:justify-center">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="underline-offset-4 hover:text-volt hover:underline">
                  {n.label}
                </a>
              </li>
            ))}
            {socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noreferrer" className="text-volt underline-offset-4 hover:underline">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
          <div className="md:justify-self-end">
            <a href="#top" className="group relative grid h-24 w-24 place-items-center" aria-label="Back to top" data-cursor="up">
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden="true">
                <defs>
                  <path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <text className="fill-paper font-mono text-[10.5px] uppercase tracking-[0.2em]">
                  <textPath href="#circ">Back to top • Back to top •</textPath>
                </text>
              </svg>
              <span className="grid h-11 w-11 place-items-center border-2 border-paper bg-volt text-ink transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:rotate-[-8deg]">
                <ArrowUp strokeWidth={3} />
              </span>
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
