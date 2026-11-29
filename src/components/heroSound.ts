/*
 * Soundtrack for the hero's SEQ_01 timeline (12s loop). Every cue lands on a beat in
 * EditTimeline.tsx: RAW 0s, HOOK 2.04s, ZOOM 4.08s, SFX 6.0s, CAPTIONS 8.04s, VIRAL 10.08s.
 * The A1 clips on the timeline (0.48–5.52s, 6.0–11.76s) are where the music plays; the gap is the drop.
 */
import { createSynth } from './synth'

export const HERO_SOUND_DURATION = 12

export async function renderHeroSoundtrack(): Promise<AudioBuffer> {
  const { tone, filtered, kick, snare, hat, boom, whoosh, chime, pad, bass, render } = createSynth(HERO_SOUND_DURATION)

  const BEAT = 0.5
  const grid = (from: number, to: number, step: number) => {
    const out: number[] = []
    for (let t = from; t < to - 0.001; t += step) out.push(+t.toFixed(3))
    return out
  }
  const crash = (t: number, v = 0.22) => filtered(t, 1.4, 'highpass', 5000, v, 0.003, 3000, true)
  const pop = (t: number, f = 900) => {
    tone(t, f, 0.06, 'sine', 0.22, f * 1.6)
    filtered(t, 0.015, 'highpass', 3000, 0.12)
  }
  const lead = (t: number, f: number, v = 0.045) => tone(t, f, 0.2, 'square', v, undefined, true)

  const A1 = 55, C2 = 65.41, D2 = 73.42, E2 = 82.41
  const A2 = 110, C3 = 130.81, E3 = 164.81, G3 = 196, A3 = 220, C4 = 261.63, D4 = 293.66, E4 = 329.63
  const A4 = 440, C5 = 523.25, D5 = 587.33, E5 = 659.25, G5 = 783.99, A5 = 880
  const riff = [A4, C5, E5, A5, G5, E5, D5, C5, A4, C5, E5, G5, A5, G5, E5, D5]
  const bassLine = [A1, A1, C2, D2]

  // Tape hiss under the whole sequence
  filtered(0, HERO_SOUND_DURATION - 0.3, 'highpass', 6000, 0.012, 0.2)

  // RAW (0–2.04): unedited — muffled music, mic bumps, then a tape rewind into the hook
  pad(0.48, 2.1, [A2, E3, A3], 0.03, 320)
  grid(0.54, 1.6, BEAT).forEach((t) => kick(t, 0.35))
  ;[0.2, 1.15].forEach((t) => tone(t, 70, 0.18, 'sine', 0.25, 45))
  tone(1.55, 900, 0.45, 'sawtooth', 0.05, 90)
  whoosh(1.6, 0.44, 400, 7000, 0.3)

  // HOOK (2.04): impact, then the full groove drops in
  boom(2.04)
  crash(2.04)
  const groove = (from: number, to: number, hatStep: number) => {
    grid(from, to, BEAT).forEach((t, i) => {
      kick(t, 0.85)
      if (i % 2 === 1) snare(t)
      bass(t, bassLine[i % 4], 0.38)
    })
    grid(from, to, hatStep).forEach((t, i) => hat(t + hatStep / 2, i % 2 ? 0.7 : 1))
    grid(from, to, BEAT / 2).forEach((t, i) => lead(t, riff[i % riff.length]))
  }
  groove(2.04, 5.52, BEAT / 2)
  pad(2.04, 5.6, [A2, C3, E3, A3], 0.03, 1400)

  // ZOOM (4.08): zoom-in whoosh that resolves into a sub punch
  whoosh(3.72, 0.36, 300, 8000, 0.32)
  tone(4.08, 130, 0.5, 'sine', 0.7, 38)
  filtered(4.08, 0.12, 'bandpass', 1800, 0.25)

  // Drop (5.52–6.0): music cuts out, reverse swell pulls into the SFX hit
  whoosh(5.5, 0.5, 200, 9000, 0.35)
  tone(5.55, 220, 0.42, 'sawtooth', 0.04, 880)

  // SFX! (6.0): meme-style boom, cartoon pop and a laser zap
  boom(6.0)
  crash(6.0, 0.25)
  tone(6.0, 75, 1.3, 'triangle', 0.4, 52)
  tone(6.12, 420, 0.08, 'sine', 0.3, 1300)
  tone(6.3, 1600, 0.22, 'square', 0.06, 180)
  groove(6.04, 11.76, BEAT / 4)
  pad(6.0, 10.1, [A2, C3, E3, G3], 0.03, 1800)

  // CAPTIONS (8.04): a pop per word as captions land, with keyboard ticks
  grid(8.04, 9.6, 0.25).forEach((t, i) => pop(t, [900, 1100, 1300, 1000, 1200, 1500, 1100][i % 7]))
  grid(8.1, 9.8, 0.083).forEach((t) => filtered(t, 0.008, 'highpass', 4500, 0.05))

  // VIRAL (10.08): big hit, notification dings, rising major lift that rings out with the loop
  whoosh(9.6, 0.48, 400, 9000, 0.3)
  boom(10.08)
  crash(10.08, 0.3)
  chime(10.12, 1318.5, 0.12)
  chime(10.3, 1760, 0.12)
  ;[C4, E4, G3 * 2, C5, E5].forEach((f, i) => chime(10.5 + i * 0.09, f, 0.06))
  pad(10.08, 11.95, [C3, E3, G3, C4, D4], 0.035, 2200)
  bass(11.76, E2, 0.25)

  return render()
}
