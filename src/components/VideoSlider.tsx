import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { videos } from '@/data/site'
import { YouTube } from './YouTube'

export function VideoSlider() {
  const track = useRef<HTMLUListElement>(null)
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [stopped, setStopped] = useState(false)
  const [progress, setProgress] = useState(0)

  const step = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const item = el.querySelector('li')
    const amount = item ? item.getBoundingClientRect().width + 16 : el.clientWidth
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    const atStart = el.scrollLeft <= 4
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: 'smooth' })
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' })
    else el.scrollBy({ left: amount * dir, behavior: 'smooth' })
  }

  // Gentle auto-advance; stops for good once the visitor takes control.
  useEffect(() => {
    if (reduce || paused || stopped) return
    const t = setInterval(() => step(1), 3800)
    return () => clearInterval(t)
  }, [reduce, paused, stopped])

  const manual = (dir: 1 | -1) => {
    setStopped(true)
    step(dir)
  }

  return (
    <div onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase">04 / The reel</p>
          <h3 className="font-display text-[clamp(2.2rem,5vw,4.5rem)] uppercase leading-[0.9] tracking-tight">
            More cuts<span className="text-cobalt">.</span>
          </h3>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => manual(-1)} aria-label="Previous videos" className="grid h-12 w-12 place-items-center border-[3px] border-ink bg-white shadow-hard-sm transition-all hover:-translate-y-0.5 hover:bg-volt active:translate-x-[3px] active:translate-y-[3px] active:shadow-none">
            <ArrowLeft strokeWidth={2.5} />
          </button>
          <button type="button" onClick={() => manual(1)} aria-label="Next videos" className="grid h-12 w-12 place-items-center border-[3px] border-ink bg-ink text-volt shadow-hard-sm transition-all hover:-translate-y-0.5 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none">
            <ArrowRight strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <ul
        ref={track}
        onScroll={(e) => {
          const el = e.currentTarget
          setProgress(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth))
        }}
        onClickCapture={() => setStopped(true)}
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-6 pt-2 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
        aria-label="More edited videos"
      >
        {videos.map((v, i) => (
          <li
            key={v.id}
            className="group w-[82%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]"
          >
            <article className="h-full border-[3px] border-ink bg-white transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-hard">
              <YouTube id={v.id} title={v.title} className="border-b-[3px] border-ink" />
              <div className="flex items-start gap-3 p-3">
                <span className="font-display text-2xl leading-none text-ink/25 transition-colors group-hover:text-flame">{String(i + 1).padStart(2, '0')}</span>
                <div className="min-w-0">
                  <span className="mb-1 inline-block bg-ink px-1.5 py-0.5 font-mono text-[10px] uppercase text-paper">{v.tag}</span>
                  <h4 className="line-clamp-2 font-grotesk text-sm font-bold leading-snug">{v.title}</h4>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <div className="h-2 border-2 border-ink bg-white" aria-hidden="true">
        <div className="h-full bg-flame transition-[width] duration-200" style={{ width: `${Math.max(8, progress * 100)}%` }} />
      </div>
    </div>
  )
}
