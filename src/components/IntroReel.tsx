import { useInView, useReducedMotion } from 'motion/react'
import { Loader2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { site } from '@/data/site'
import { LogoMark } from './Logo'
import { renderSoundtrack } from './introSound'
import { useSyncedAudio } from './useSyncedAudio'

/*
 * A code-rendered intro "video". Every frame is a pure function of the playhead time `t`,
 * so play / pause / scrub behave exactly like a real clip. Edit the timings in SCENES.
 */
const DURATION = 12
const FPS = 24
const SCENES = { leader: [0, 2.4], flash: [2.4, 2.7], logo: [2.7, 8.2], kinetic: [8.2, 10.3], end: [10.3, 12] } as const
const PUNCH = [
  { w: 'CUT.', bg: '#EFFF00', fg: '#171717' },
  { w: 'HOOK.', bg: '#244BFF', fg: '#FFFFFF' },
  { w: 'RETAIN.', bg: '#FF5B35', fg: '#171717' },
]

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a))
const out = (x: number) => 1 - (1 - x) ** 3
const back = (x: number) => 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2
const rand = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453
  return s - Math.floor(s)
}
const inScene = (t: number, k: keyof typeof SCENES) => t >= SCENES[k][0] && t < SCENES[k][1]

function timecode(t: number) {
  const s = Math.floor(t)
  const f = Math.floor((t - s) * FPS)
  return `00:00:${String(s).padStart(2, '0')}:${String(f).padStart(2, '0')}`
}

function Leader({ t }: { t: number }) {
  const n = 3 - Math.floor(t / 0.8)
  const angle = ((t % 0.8) / 0.8) * 360
  const flicker = 0.85 + rand(Math.floor(t * FPS)) * 0.15
  return (
    <div className="absolute inset-0 grid place-items-center bg-[#2a2620]" style={{ opacity: flicker }}>
      <div className="absolute inset-0" style={{ background: `conic-gradient(from 0deg at 50% 50%, rgba(245,241,232,.22) ${angle}deg, transparent ${angle}deg)` }} />
      <div className="absolute inset-x-0 top-1/2 h-px bg-paper/50" />
      <div className="absolute inset-y-0 left-1/2 w-px bg-paper/50" />
      <div className="absolute aspect-square w-[78%] rounded-full border-2 border-paper/70" />
      <div className="absolute aspect-square w-[62%] rounded-full border-2 border-paper/70" />
      <span className="relative font-display text-[40cqw] leading-none text-paper">{n}</span>
    </div>
  )
}

function LogoScene({ t }: { t: number }) {
  const [a] = SCENES.logo
  const pop = back(seg(t, a, a + 0.8))
  const glitching = t < a + 0.35
  const g = Math.floor(t * 30)
  const sweep = -20 + 140 * out(seg(t, a + 0.9, a + 1.9))
  const lift = out(seg(t, a + 2.7, a + 3.3))
  const glow = out(seg(t, a, a + 1.4))
  const wipe = out(seg(t, 7.85, 8.2))

  const logoStyle: CSSProperties = {
    transform: `translateY(${-30 * lift}%) scale(${(0.35 + 0.65 * pop) * (1 - 0.5 * lift)}) rotate(${(1 - pop) * -25}deg)`,
  }
  const word = site.brand.split('')

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#140c06]">
      <div className="absolute inset-0" style={{ opacity: glow, background: 'radial-gradient(circle at 50% 42%, #5a3410 0%, transparent 62%)' }} />
      {/* streak lines */}
      {Array.from({ length: 6 }).map((_, i) => (
        <span
          key={i}
          className="absolute h-px bg-[#F2B533]/40"
          style={{ top: `${15 + i * 14}%`, left: 0, width: `${100 * out(seg(t, a + 0.1 * i, a + 0.6 + 0.1 * i))}%`, opacity: 1 - seg(t, a + 1.2, a + 2) }}
        />
      ))}

      <div className="absolute inset-0 grid place-items-center">
        <div className="relative w-[58%]" style={logoStyle}>
          {glitching && (
            <>
              <LogoMark className="absolute inset-0 w-full opacity-80" fill="#244BFF" />
              <LogoMark className="absolute inset-0 w-full opacity-80" fill="#FF5B35" />
            </>
          )}
          <div style={glitching ? { transform: `translate(${(rand(g) - 0.5) * 14}px, ${(rand(g + 9) - 0.5) * 8}px)` } : undefined}>
            <LogoMark className="relative w-full drop-shadow-[0_0_24px_rgba(242,181,51,.35)]" fill="#F2B533" />
          </div>
          {/* light sweep, masked to the moving band */}
          <LogoMark
            className="pointer-events-none absolute inset-0 w-full mix-blend-screen"
            fill="#FFF6D6"
            style={{
              maskImage: `linear-gradient(105deg, transparent ${sweep - 12}%, #000 ${sweep}%, transparent ${sweep + 12}%)`,
              WebkitMaskImage: `linear-gradient(105deg, transparent ${sweep - 12}%, #000 ${sweep}%, transparent ${sweep + 12}%)`,
            }}
          />
        </div>
      </div>

      {/* Title */}
      <div className="absolute inset-x-0 top-[52%] flex flex-col items-center">
        <div className="flex font-display text-[15cqw] leading-none tracking-tight text-paper">
          {word.map((c, i) => {
            const p = seg(t, 5.7 + i * 0.08, 5.95 + i * 0.08)
            return (
              <span key={i} className="inline-block" style={{ opacity: p, transform: `scale(${2.2 - 1.2 * out(p)})`, textShadow: '4px 4px 0 #000' }}>
                {c}
              </span>
            )
          })}
        </div>
        <span
          className="mt-3 h-[5px] bg-volt"
          style={{ width: `${62 * out(seg(t, 6.5, 6.95))}%` }}
        />
        <span
          className="mt-3 font-mono text-[11px] uppercase text-[#F2B533]"
          style={{ opacity: seg(t, 6.4, 6.8), letterSpacing: `${0.9 - 0.5 * out(seg(t, 6.4, 7.2))}em` }}
        >
          {site.role}
        </span>
      </div>

      {/* exit wipe */}
      <div className="absolute inset-x-0 bottom-0 bg-volt" style={{ height: `${wipe * 100}%` }} />
    </div>
  )
}

function Kinetic({ t }: { t: number }) {
  const [a] = SCENES.kinetic
  const i = clamp(Math.floor((t - a) / 0.7), 0, PUNCH.length - 1)
  const local = (t - a - i * 0.7) / 0.7
  const hit = out(clamp(local * 4))
  const shake = local < 0.15 ? (rand(Math.floor(t * 60)) - 0.5) * 10 : 0
  const p = PUNCH[i]
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden" style={{ background: p.bg, color: p.fg }}>
      <div className="absolute inset-0 opacity-15" style={{ backgroundImage: `repeating-linear-gradient(-45deg, ${p.fg} 0 2px, transparent 2px 18px)` }} />
      <span
        className="relative whitespace-nowrap font-display leading-none tracking-[-0.04em]"
        style={{
          // Fit the longest word: ~0.74em per glyph in Archivo Black, leaving room for the punch-in scale.
          fontSize: `${Math.min(30, 70 / (p.w.length * 0.74))}cqw`,
          transform: `translate(${shake}px, ${shake / 2}px) scale(${1.18 - 0.18 * hit}) rotate(${i % 2 ? 3 : -3}deg)`,
        }}
      >
        {p.w}
      </span>
      <span className="absolute bottom-[14%] font-mono text-[11px] uppercase">0{i + 1} / 0{PUNCH.length}</span>
    </div>
  )
}

function EndCard({ t }: { t: number }) {
  const [a, b] = SCENES.end
  const l1 = out(seg(t, a, a + 0.45))
  const l2 = out(seg(t, a + 0.25, a + 0.7))
  const l3 = out(seg(t, a + 0.5, a + 0.95))
  const fade = seg(t, b - 0.35, b)
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2 bg-ink px-[9%] text-paper">
      <LogoMark className="absolute left-[9%] top-[12%] w-10" fill="#EFFF00" />
      <div className="overflow-hidden">
        <p className="text-stroke font-display text-[12cqw] uppercase leading-[0.9] [-webkit-text-stroke-color:#F5F1E8]" style={{ transform: `translateY(${(1 - l1) * 110}%)` }}>
          Raw footage
        </p>
      </div>
      <div className="overflow-hidden">
        <p className="font-mono text-sm text-volt" style={{ transform: `translateY(${(1 - l2) * 110}%)` }}>
          ↓ edited by {site.brand}
        </p>
      </div>
      <div className="overflow-hidden pb-2">
        <p className="inline-block border-[3px] border-paper bg-volt px-2 font-display text-[12cqw] uppercase leading-[0.95] text-ink" style={{ transform: `translateY(${(1 - l3) * 120}%) rotate(-2deg)` }}>
          Viral content
        </p>
      </div>
      <p className="absolute bottom-[12%] left-[9%] font-mono text-[11px] uppercase text-paper/70" style={{ opacity: l3 }}>
        discord — {site.discord}
      </p>
      <div className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: fade }} />
    </div>
  )
}

export function IntroReel() {
  const ref = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { amount: 0.35 })
  // Reduced motion: start paused on a readable frame.
  const [t, setT] = useState(() => (reduce ? 6.9 : 0))
  const [userPaused, setUserPaused] = useState(!!reduce)
  const playing = inView && !userPaused

  // Sound starts muted; the audio clock drives the picture while it plays so they never drift.
  const { sound, toggle, time: audioTime } = useSyncedAudio(renderSoundtrack, t, playing, inView)
  const toggleSound = async () => {
    if (await toggle()) setUserPaused(false)
  }

  useEffect(() => {
    if (!playing) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      const at = audioTime()
      setT((v) => (at !== null ? at : v + dt) % DURATION)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  const scrub = (clientX: number) => {
    const r = barRef.current?.getBoundingClientRect()
    if (r) setT(clamp((clientX - r.left) / r.width) * (DURATION - 0.01))
  }

  const frame = String(Math.floor(t * FPS) + 1).padStart(4, '0')

  return (
    <div ref={ref} className="relative aspect-[4/5] overflow-hidden bg-black [container-type:inline-size]" role="region" aria-label={`${site.brand} intro animation`}>
      <div className="absolute inset-0" aria-hidden="true">
        {inScene(t, 'leader') && <Leader t={t} />}
        {inScene(t, 'flash') && <div className="absolute inset-0 bg-paper" style={{ opacity: 1 - seg(t, 2.4, 2.7) }} />}
        {inScene(t, 'logo') && <LogoScene t={t} />}
        {inScene(t, 'kinetic') && <Kinetic t={t} />}
        {inScene(t, 'end') && <EndCard t={t} />}

        {/* film overlays */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background:repeating-linear-gradient(0deg,#000_0_1px,transparent_1px_3px)]" />
        <div className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,.55)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-3 pt-2.5 font-mono text-[10px] uppercase text-paper/80 mix-blend-difference">
          <span>Frame {frame}</span>
          <span className="flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full bg-flame ${playing ? 'animate-blink' : ''}`} />
            {timecode(t)}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/80 to-transparent px-2.5 pb-2.5 pt-8">
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-label={playing ? 'Pause intro' : 'Play intro'}
          data-cursor={playing ? 'pause' : 'play'}
          className="grid h-8 w-8 shrink-0 place-items-center border-2 border-ink bg-volt text-ink transition-transform hover:-rotate-6"
        >
          {playing ? <Pause size={14} fill="currentColor" strokeWidth={0} /> : <Play size={14} fill="currentColor" strokeWidth={0} />}
        </button>
        <div
          ref={barRef}
          role="slider"
          tabIndex={0}
          aria-label="Intro timeline"
          aria-valuemin={0}
          aria-valuemax={DURATION}
          aria-valuenow={Math.round(t)}
          aria-valuetext={timecode(t)}
          data-cursor="scrub"
          className="relative h-3 flex-1 touch-none border-2 border-paper/80 bg-black/40"
          onPointerDown={(e) => {
            ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
            scrub(e.clientX)
          }}
          onPointerMove={(e) => e.buttons === 1 && scrub(e.clientX)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') setT((v) => Math.min(DURATION - 0.01, v + 0.5))
            if (e.key === 'ArrowLeft') setT((v) => Math.max(0, v - 0.5))
          }}
        >
          <div className="h-full bg-volt" style={{ width: `${(t / DURATION) * 100}%` }} />
          {Object.values(SCENES).slice(1).map(([s]) => (
            <span key={s} className="absolute inset-y-0 w-px bg-paper/60" style={{ left: `${(s / DURATION) * 100}%` }} />
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setT(0)
            setUserPaused(false)
          }}
          aria-label="Replay intro"
          className="grid h-8 w-8 shrink-0 place-items-center border-2 border-paper/80 text-paper transition-colors hover:bg-paper hover:text-ink"
        >
          <RotateCcw size={14} strokeWidth={2.5} />
        </button>
        <button
          type="button"
          onClick={toggleSound}
          aria-label={sound === 'off' ? 'Turn intro sound on' : 'Mute intro'}
          aria-pressed={sound !== 'off'}
          data-cursor={sound === 'off' ? 'sound' : 'mute'}
          className={`relative grid h-8 w-8 shrink-0 place-items-center border-2 transition-colors ${sound === 'off' ? 'border-paper/80 text-paper hover:bg-paper hover:text-ink' : 'border-ink bg-flame text-ink'}`}
        >
          {sound === 'loading' ? <Loader2 size={14} className="animate-spin" /> : sound === 'off' ? <VolumeX size={15} strokeWidth={2.5} /> : <Volume2 size={15} strokeWidth={2.5} />}
          {sound === 'off' && (
            <span className="pointer-events-none absolute -top-8 right-0 whitespace-nowrap border-2 border-ink bg-volt px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-ink shadow-hard-sm">
              Sound on ↓
            </span>
          )}
        </button>
      </div>
    </div>
  )
}
