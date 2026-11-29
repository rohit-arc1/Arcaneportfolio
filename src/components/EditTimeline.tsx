import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { Loader2, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { renderHeroSoundtrack } from './heroSound'
import { useSyncedAudio } from './useSyncedAudio'

// Each segment is a "beat" of the edit; dragging the playhead scrubs through them.
const beats = [
  { at: 0, word: 'RAW', bg: '#171717', fg: '#F5F1E8', note: 'unedited.mp4' },
  { at: 0.17, word: 'HOOK', bg: '#EFFF00', fg: '#171717', note: '0–5s: grab them' },
  { at: 0.34, word: 'ZOOM', bg: '#244BFF', fg: '#FFFFFF', note: 'punch-in 120%' },
  { at: 0.5, word: 'SFX!', bg: '#FF5B35', fg: '#171717', note: 'whoosh + boom' },
  { at: 0.67, word: 'CAPTIONS', bg: '#F5F1E8', fg: '#171717', note: 'word-by-word' },
  { at: 0.84, word: 'VIRAL', bg: '#EFFF00', fg: '#171717', note: 'export 4K' },
]

const clips = {
  V2: [
    [0.17, 0.3, '#EFFF00'],
    [0.5, 0.62, '#FF5B35'],
    [0.84, 1, '#EFFF00'],
  ],
  V1: [
    [0, 0.34, '#F5F1E8'],
    [0.34, 0.5, '#244BFF'],
    [0.5, 0.84, '#F5F1E8'],
    [0.84, 1, '#244BFF'],
  ],
  A1: [
    [0.04, 0.46, '#FFFFFF'],
    [0.5, 0.98, '#FFFFFF'],
  ],
} as const

const DURATION = 12 // seconds

function timecode(p: number) {
  const total = p * DURATION
  const s = Math.floor(total)
  const f = Math.floor((total - s) * 30)
  return `00:00:${String(s).padStart(2, '0')}:${String(f).padStart(2, '0')}`
}

export function EditTimeline() {
  const reduce = useReducedMotion()
  const [p, setP] = useState(0.2)
  const [dragging, setDragging] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const inView = useInView(rootRef, { amount: 0.3 })
  // Turning sound on counts as opting in to playback, even with reduced motion.
  const [optIn, setOptIn] = useState(false)
  const playing = !dragging && (!reduce || optIn)
  const { sound, toggle, time: audioTime } = useSyncedAudio(renderHeroSoundtrack, p * DURATION, playing, inView)

  // Auto-play the sequence while the user isn't scrubbing. The audio clock leads when sound is on.
  useEffect(() => {
    if (!playing) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = (now - last) / 1000
      last = now
      const at = audioTime()
      setP((v) => (at !== null ? (at % DURATION) / DURATION : (v + dt / DURATION) % 1))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  const scrub = (clientX: number) => {
    const r = trackRef.current?.getBoundingClientRect()
    if (!r) return
    setP(Math.min(0.999, Math.max(0, (clientX - r.left) / r.width)))
  }

  const beat = [...beats].reverse().find((b) => p >= b.at)!

  return (
    <div ref={rootRef} className="relative border-2 border-ink bg-white shadow-hard-lg">
      <div className="flex items-center justify-between gap-2 border-b-2 border-ink bg-ink px-3 py-1.5 font-mono text-[10px] uppercase text-paper">
        <span className="flex min-w-0 items-center gap-2">
          <span className="h-2 w-2 shrink-0 animate-blink bg-flame" />
          <span className="truncate">
            SEQ_01<span className="hidden sm:inline"> / arcane.prproj</span>
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={async () => setOptIn(await toggle())}
            aria-pressed={sound !== 'off'}
            aria-label={sound === 'off' ? 'Turn sequence audio on' : 'Mute sequence audio'}
            data-cursor={sound === 'off' ? 'sound' : 'mute'}
            className={`flex items-center gap-1.5 border px-1.5 py-0.5 transition-colors ${
              sound === 'off' ? 'border-paper/60 hover:border-volt hover:text-volt' : 'border-volt bg-volt text-ink'
            }`}
          >
            {sound === 'loading' ? <Loader2 size={11} className="animate-spin" /> : sound === 'off' ? <VolumeX size={11} strokeWidth={2.5} /> : <Volume2 size={11} strokeWidth={2.5} />}
            {{ off: 'Audio off', loading: 'Mixing…', on: 'Audio on' }[sound]}
          </button>
          <span className="tabular-nums text-volt">{timecode(p)}</span>
        </span>
      </div>

      {/* Program monitor */}
      <div className="relative aspect-video overflow-hidden border-b-2 border-ink" style={{ background: beat.bg }}>
        <AnimatePresence mode="popLayout">
          <motion.div
            key={beat.word}
            className="absolute inset-0 grid place-items-center"
            initial={{ scale: 1.6, opacity: 0, rotate: -6 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
          >
            <span className="font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-none tracking-tight" style={{ color: beat.fg }}>
              {beat.word}
            </span>
          </motion.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-3 border border-dashed opacity-40" style={{ borderColor: beat.fg }} />
        <span className="absolute bottom-2 left-3 font-mono text-[10px] uppercase" style={{ color: beat.fg }}>
          {beat.note}
        </span>
        <span className="absolute right-3 top-2 font-mono text-[10px] uppercase" style={{ color: beat.fg }}>
          16:9 — 60fps
        </span>
      </div>

      {/* Tracks */}
      <div className="flex">
        <div className="flex w-9 shrink-0 flex-col border-r-2 border-ink font-mono text-[10px] font-bold">
          <span className="h-4 border-b border-ink/20" />
          {Object.keys(clips).map((k) => (
            <span key={k} className="grid h-7 place-items-center border-b border-ink/20 last:border-0">
              {k}
            </span>
          ))}
        </div>
        <div
          ref={trackRef}
          data-cursor="scrub"
          role="slider"
          tabIndex={0}
          aria-label="Scrub through the edit"
          aria-valuemin={0}
          aria-valuemax={DURATION}
          aria-valuenow={Math.round(p * DURATION)}
          aria-valuetext={`${beat.word} at ${timecode(p)}`}
          className="relative flex-1 touch-none select-none"
          onPointerDown={(e) => {
            ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
            setDragging(true)
            scrub(e.clientX)
          }}
          onPointerMove={(e) => dragging && scrub(e.clientX)}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') setP((v) => Math.min(0.999, v + 0.03))
            if (e.key === 'ArrowLeft') setP((v) => Math.max(0, v - 0.03))
          }}
          onFocus={() => setDragging(true)}
          onBlur={() => setDragging(false)}
        >
          <div
            className="h-4 border-b border-ink/20"
            style={{
              backgroundImage: 'repeating-linear-gradient(to right, #171717 0 1px, transparent 1px 8.333%)',
              backgroundSize: '100% 6px',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'bottom',
            }}
          />
          {Object.entries(clips).map(([k, list]) => (
            <div key={k} className="relative h-7 border-b border-ink/20 last:border-0">
              {list.map(([a, b, c], i) => (
                <span
                  key={i}
                  className="absolute inset-y-1 border-2 border-ink"
                  style={{
                    left: `${a * 100}%`,
                    width: `calc(${(b - a) * 100}% - 2px)`,
                    background: c,
                    backgroundImage:
                      k === 'A1'
                        ? 'repeating-linear-gradient(90deg, #171717 0 2px, transparent 2px 5px)'
                        : undefined,
                    backgroundSize: k === 'A1' ? '100% 40%' : undefined,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                />
              ))}
            </div>
          ))}
          {/* Playhead */}
          <div className="pointer-events-none absolute inset-y-0 w-0" style={{ left: `${p * 100}%` }}>
            <span className="absolute -left-[5px] top-0 h-3 w-[10px] bg-flame [clip-path:polygon(0_0,100%_0,100%_60%,50%_100%,0_60%)]" />
            <span className="absolute -left-px top-0 h-full w-[2px] bg-flame" />
          </div>
        </div>
      </div>
    </div>
  )
}
