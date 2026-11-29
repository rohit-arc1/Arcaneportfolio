/*
 * Original soundtrack for the intro reel, synthesised with the Web Audio API (no audio files).
 * Cue times below mirror the scene timings in IntroReel.tsx.
 */
import { createSynth } from './synth'

export const SOUND_DURATION = 12

export async function renderSoundtrack(): Promise<AudioBuffer> {
  const { render, tone, filtered, kick, snare, hat, boom, whoosh, beep, chime, pad, bass } = createSynth(SOUND_DURATION)

  // --- score (120 BPM, A minor) ---
  const A2 = 110, C3 = 130.81, E3 = 164.81, A3 = 220, C4 = 261.63, E4 = 329.63, F3 = 174.61, G3 = 196

  // 0–2.4 film leader: projector flutter, countdown beeps, riser into the flash
  for (let t = 0; t < 2.4; t += 1 / 18) filtered(t, 0.01, 'highpass', 2500, 0.05)
  ;[0, 0.8, 1.6].forEach(beep)
  whoosh(1.2, 1.2, 300, 6000, 0.3)
  tone(1.4, 80, 1.0, 'sawtooth', 0.06, 320)

  // 2.4 flash impact
  boom(2.4)

  // 2.7 logo: digital glitch blips, then a shimmer for the light sweep
  for (let i = 0; i < 9; i++) tone(2.7 + i * 0.038, 300 + ((i * 7919) % 1700), 0.03, 'square', 0.07)
  pad(2.7, 8.2, [A2, E3, A3, C4], 0.045, 800)
  whoosh(3.5, 1.1, 2000, 9000, 0.12)
  ;[E4 * 2, A3 * 4, C4 * 4].forEach((f, i) => chime(3.7 + i * 0.18, f, 0.08))

  // groove builds: hats from 3.7, kick from 4.7
  for (let t = 3.7; t < 8.2; t += 0.25) hat(t, t % 0.5 < 0.01 ? 1 : 0.6)
  for (let t = 4.7; t < 7.85; t += 0.5) kick(t, 0.8)
  ;[4.7, 5.7, 6.7].forEach((t) => bass(t, A2 / 2, 0.45))

  // 5.7 letters slam in (one hit per letter), 6.5 underline swipe
  for (let i = 0; i < 6; i++) {
    tone(5.7 + i * 0.08, 220 - i * 12, 0.12, 'triangle', 0.28, 70)
    filtered(5.7 + i * 0.08, 0.05, 'bandpass', 2500, 0.18)
  }
  whoosh(6.45, 0.5, 800, 5000, 0.2)
  chime(6.95, A3 * 2, 0.1)

  // 7.85 wipe: riser + snare roll into the kinetic section
  whoosh(7.5, 0.7, 400, 8000, 0.35)
  for (let t = 7.6; t < 8.2; t += 0.075) filtered(t, 0.05, 'highpass', 1800, 0.1 + (t - 7.6) * 0.4)

  // 8.2 / 8.9 / 9.6 kinetic punches: kick + snare + bass stab each
  ;[
    [8.2, A2 / 2],
    [8.9, C3 / 2],
    [9.6, E3 / 2],
  ].forEach(([t, f]) => {
    kick(t, 1)
    snare(t)
    bass(t, f, 0.6)
    filtered(t, 0.4, 'highpass', 4000, 0.12, 0.002, undefined, true)
  })
  for (let t = 8.2; t < 10.3; t += 0.175) hat(t + 0.0875, 0.7)
  pad(8.2, 10.4, [A2, C3, E3, A3], 0.035, 1600)

  // 10.3 end card: final impact and a resolving chord that fades with the picture
  boom(10.3)
  pad(10.3, 12, [F3 / 2, A2, C4, F3 * 2], 0.05, 1200)
  pad(10.9, 12, [G3 / 2, G3, C4 * 2], 0.03, 1400)
  chime(10.4, A3 * 2, 0.1)
  chime(10.75, E4, 0.08)

  return render()
}
