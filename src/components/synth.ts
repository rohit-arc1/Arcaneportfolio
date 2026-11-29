/*
 * Tiny Web Audio synth kit shared by the site's soundtracks. Everything is synthesised
 * (no audio files) into an OfflineAudioContext, then rendered to an AudioBuffer.
 */
export const SR = 44100

export function createSynth(duration: number) {
  const ctx = new OfflineAudioContext(2, Math.ceil(SR * duration), SR)

  const comp = ctx.createDynamicsCompressor()
  comp.threshold.value = -14
  comp.ratio.value = 4
  const master = ctx.createGain()
  master.gain.value = 0.8
  // Brick-wall-ish limiter so stacked impacts don't clip
  const limiter = ctx.createDynamicsCompressor()
  limiter.threshold.value = -4
  limiter.knee.value = 0
  limiter.ratio.value = 20
  limiter.attack.value = 0.001
  limiter.release.value = 0.12
  comp.connect(master).connect(limiter).connect(ctx.destination)

  /** Render and normalise so the loudest sample sits just under full scale. */
  const render = async () => {
    const buf = await ctx.startRendering()
    let peak = 0
    for (let c = 0; c < buf.numberOfChannels; c++) {
      const d = buf.getChannelData(c)
      for (let i = 0; i < d.length; i++) peak = Math.max(peak, Math.abs(d[i]))
    }
    const k = peak > 0 ? 0.92 / peak : 1
    for (let c = 0; c < buf.numberOfChannels; c++) {
      const d = buf.getChannelData(c)
      for (let i = 0; i < d.length; i++) d[i] *= k
    }
    return buf
  }

  // Short room reverb for depth
  const verb = ctx.createConvolver()
  const ir = ctx.createBuffer(2, SR * 1.6, SR)
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c)
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3
  }
  verb.buffer = ir
  const verbIn = ctx.createGain()
  verbIn.gain.value = 0.25
  verbIn.connect(verb).connect(comp)

  const noise = ctx.createBuffer(1, SR * 2, SR)
  const nd = noise.getChannelData(0)
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1

  const out = (node: AudioNode, wet = false) => {
    node.connect(comp)
    if (wet) node.connect(verbIn)
  }

  const env = (t: number, peak: number, attack: number, decay: number) => {
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(peak, t + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay)
    return g
  }

  const noiseSrc = (t: number, dur: number) => {
    const s = ctx.createBufferSource()
    s.buffer = noise
    s.loop = true
    s.start(t, Math.random())
    s.stop(t + dur)
    return s
  }

  const tone = (t: number, f: number, dur: number, type: OscillatorType, peak: number, fEnd?: number, wet = false) => {
    const o = ctx.createOscillator()
    o.type = type
    o.frequency.setValueAtTime(f, t)
    if (fEnd) o.frequency.exponentialRampToValueAtTime(fEnd, t + dur)
    const g = env(t, peak, 0.005, dur)
    o.connect(g)
    out(g, wet)
    o.start(t)
    o.stop(t + dur + 0.05)
  }

  const filtered = (t: number, dur: number, type: BiquadFilterType, f: number, peak: number, attack = 0.002, fEnd?: number, wet = false) => {
    const s = noiseSrc(t, attack + dur + 0.05)
    const fl = ctx.createBiquadFilter()
    fl.type = type
    fl.frequency.setValueAtTime(f, t)
    if (fEnd) fl.frequency.exponentialRampToValueAtTime(fEnd, t + attack + dur)
    fl.Q.value = type === 'bandpass' ? 1.2 : 0.7
    const g = env(t, peak, attack, dur)
    s.connect(fl).connect(g)
    out(g, wet)
  }

  // --- instruments ---
  const kick = (t: number, v = 1) => tone(t, 160, 0.38, 'sine', 0.9 * v, 42)
  const snare = (t: number) => {
    filtered(t, 0.18, 'highpass', 1400, 0.45, 0.002, undefined, true)
    tone(t, 190, 0.1, 'triangle', 0.3, 120)
  }
  const hat = (t: number, v = 1) => filtered(t, 0.04, 'highpass', 7500, 0.12 * v)
  const boom = (t: number) => {
    tone(t, 110, 1.6, 'sine', 1, 28)
    filtered(t, 1.2, 'lowpass', 900, 0.5, 0.003, 120, true)
    filtered(t, 0.9, 'highpass', 3000, 0.18, 0.002, undefined, true)
  }
  const whoosh = (t: number, dur: number, from: number, to: number, v = 0.35) => filtered(t, dur * 0.4, 'bandpass', from, v, dur * 0.6, to, true)
  const beep = (t: number) => tone(t, 1000, 0.13, 'sine', 0.22)
  const chime = (t: number, f: number, v = 0.12) => {
    tone(t, f, 1.4, 'sine', v, undefined, true)
    tone(t, f * 2.01, 0.8, 'triangle', v * 0.35, undefined, true)
  }
  const pad = (t0: number, t1: number, freqs: number[], v = 0.05, cutoff = 900) => {
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = cutoff
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t0)
    g.gain.exponentialRampToValueAtTime(v, t0 + 0.6)
    g.gain.setValueAtTime(v, Math.max(t0 + 0.6, t1 - 0.5))
    g.gain.exponentialRampToValueAtTime(0.0001, t1)
    lp.connect(g)
    out(g, true)
    freqs.forEach((f) =>
      [-6, 6].forEach((det) => {
        const o = ctx.createOscillator()
        o.type = 'sawtooth'
        o.frequency.value = f
        o.detune.value = det
        o.connect(lp)
        o.start(t0)
        o.stop(t1 + 0.05)
      }),
    )
  }
  const bass = (t: number, f: number, dur: number) => {
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.setValueAtTime(1800, t)
    lp.frequency.exponentialRampToValueAtTime(200, t + dur)
    const g = env(t, 0.35, 0.005, dur)
    const o = ctx.createOscillator()
    o.type = 'sawtooth'
    o.frequency.value = f
    o.connect(lp).connect(g)
    out(g)
    o.start(t)
    o.stop(t + dur + 0.05)
  }

  return { ctx, render, out, env, noiseSrc, tone, filtered, kick, snare, hat, boom, whoosh, beep, chime, pad, bass }
}

export type Synth = ReturnType<typeof createSynth>
