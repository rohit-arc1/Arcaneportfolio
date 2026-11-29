import { useEffect, useRef, useState } from 'react'

/** off: muted (default) · loading: mixing the track · on: playing */
export type SoundState = 'off' | 'loading' | 'on'

/**
 * Plays a pre-rendered soundtrack locked to a visual playhead `t` (seconds).
 * Sound is OFF by default and the visitor turns it on. It switches itself back off
 * whenever the element scrolls out of view. While audio plays, `time()` returns the
 * audio clock so the visuals can follow it.
 */
export function useSyncedAudio(render: () => Promise<AudioBuffer>, t: number, playing: boolean, inView: boolean) {
  const [sound, setSound] = useState<SoundState>('off')
  const a = useRef<{ ctx?: AudioContext; buffer?: AudioBuffer; src?: AudioBufferSourceNode; at: number; offset: number }>({ at: 0, offset: 0 })
  const visible = useRef(inView)
  visible.current = inView

  const stop = () => {
    const r = a.current
    if (!r.src) return
    try {
      r.src.stop()
    } catch {
      /* already stopped */
    }
    r.src.disconnect()
    r.src = undefined
  }

  const time = () => {
    const r = a.current
    return r.src && r.ctx?.state === 'running' ? r.offset + (r.ctx.currentTime - r.at) : null
  }

  /** Returns true when sound ends up on. */
  const toggle = async () => {
    const r = a.current
    if (sound !== 'off') {
      stop()
      setSound('off')
      return false
    }
    // Created inside the click so the browser allows playback.
    r.ctx ??= new AudioContext()
    await r.ctx.resume()
    if (!r.buffer) {
      setSound('loading')
      r.buffer = await render()
      // Scrolled away while mixing: stay off.
      if (!visible.current) {
        setSound('off')
        return false
      }
    }
    setSound('on')
    return true
  }

  // Scrolled away: turn the sound off rather than just pausing it.
  useEffect(() => {
    if (!inView && sound !== 'off') {
      stop()
      setSound('off')
    }
  }, [inView, sound])

  useEffect(() => {
    const r = a.current
    if (sound !== 'on' || !playing || !inView || !r.ctx || !r.buffer) return stop()
    const expected = time()
    if (expected !== null && Math.abs(expected - t) < 0.25) return
    // Started, scrubbed, replayed or looped: restart the track at the playhead.
    stop()
    const src = r.ctx.createBufferSource()
    src.buffer = r.buffer
    src.connect(r.ctx.destination)
    src.start(0, Math.min(t, r.buffer.duration - 0.01))
    r.src = src
    r.at = r.ctx.currentTime
    r.offset = t
  }, [t, playing, inView, sound])

  useEffect(
    () => () => {
      stop()
      a.current.ctx?.close()
    },
    [],
  )

  return { sound, toggle, time }
}
