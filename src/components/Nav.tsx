import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { nav, site } from '@/data/site'
import { LogoMark } from './Logo'

export function Nav() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(v > prev && v > 400 && !open)
    setScrolled(v > 24)
  })

  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1))
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
        animate={{ y: hidden ? '-120%' : '0%' }}
        transition={{ duration: 0.35, ease: [0.2, 0.9, 0.1, 1] }}
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-[1400px] items-center justify-between border-2 border-ink bg-paper px-3 py-2 transition-shadow duration-300 sm:px-4 ${scrolled ? 'shadow-hard' : ''}`}
        >
          <a href="#top" className="group flex items-center gap-2" aria-label={`${site.brand} — back to top`}>
            <span className="grid h-9 w-9 place-items-center border-2 border-ink bg-ink transition-transform duration-300 group-hover:-rotate-12">
              <LogoMark className="h-6 w-6" fill="#EFFF00" />
            </span>
            <span className="font-display text-lg tracking-tight">{site.brand}</span>
            <span className="hidden font-mono text-[10px] uppercase leading-none text-ink/60 lg:block">
              /video
              <br />
              editor
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((n) => {
              const isActive = active === n.href.slice(1)
              return (
                <li key={n.href} className="relative">
                  <a href={n.href} className="relative z-10 block px-3 py-1.5 font-grotesk text-sm font-semibold uppercase tracking-wide">
                    {n.label}
                  </a>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 border-2 border-ink bg-volt"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden items-center gap-2 border-2 border-ink bg-white px-3 py-1.5 font-mono text-[11px] uppercase sm:flex"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping bg-[#1fd65f] opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 border border-ink bg-[#1fd65f]" />
              </span>
              Taking new edits
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="grid h-9 w-9 place-items-center border-2 border-ink bg-volt md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-end bg-volt px-5 pb-10 pt-24 md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
          >
            <ul className="space-y-1">
              {nav.map((n, i) => (
                <motion.li
                  key={n.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                  className="border-b-2 border-ink"
                >
                  <a href={n.href} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-2 font-display text-5xl uppercase">
                    {n.label}
                    <span className="font-mono text-sm">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="mt-8 font-mono text-xs uppercase">Discord — {site.discord}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
