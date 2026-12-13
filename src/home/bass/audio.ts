/**
 * Bass sound: a plucked-string synth (Karplus-Strong) tuned E1 A1 D2 G2, plus a short burst of
 * static on a pluck that picks a page. Built on the first touch, and only when sound is on.
 */
const NOTES = [41.2034, 55, 73.4162, 97.9989]
let ac: AudioContext | null = null
let master: GainNode | null = null
let bufs: AudioBuffer[] = []
let noise: AudioBuffer | null = null

function ensure(): AudioContext | null {
  if (ac) return ac
  const AC = window.AudioContext || (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext
  if (!AC) return null
  try { ac = new AC() } catch { return null }
  master = ac.createGain(); master.gain.value = .85
  const comp = ac.createDynamicsCompressor(); master.connect(comp); comp.connect(ac.destination)
  const sr = ac.sampleRate
  bufs = NOTES.map(f => {
    const len = Math.floor(sr * 2.8), b = ac!.createBuffer(1, len, sr), d = b.getChannelData(0)
    const N = Math.max(2, Math.round(sr / f)), ring = new Float32Array(N), r = Math.pow(.004, 1 / (2.6 * f))
    let lp = 0
    for (let i = 0; i < N; i++) { lp = lp * .6 + (Math.random() * 2 - 1) * .4; ring[i] = lp }
    let k = 0, m = 0
    for (let i = 0; i < len; i++) { const n = (k + 1) % N, v = ring[k]; d[i] = v; ring[k] = r * .5 * (v + ring[n]); k = n; m = Math.max(m, Math.abs(v)) }
    const fade = Math.floor(sr * .25)
    for (let i = 0; i < len; i++) { d[i] /= m || 1; if (i > len - fade) d[i] *= (len - i) / fade }
    return b
  })
  const nl = Math.floor(sr * .3); noise = ac.createBuffer(1, nl, sr)
  const nd = noise.getChannelData(0); let hold = 0
  for (let i = 0; i < nl; i++) { if (i % 6 === 0) hold = Math.random() * 2 - 1; nd[i] = hold * (Math.random() < .92 ? 1 : 0) }
  return ac
}

export function playString(i: number, force: number, withStatic: boolean) {
  const a = ensure(); if (!a || !master) return
  if (a.state === 'suspended') void a.resume()
  const t = a.currentTime, v = Math.min(1, .25 + force * 3.2)
  const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700 + force * 5200
  const g = a.createGain(); g.gain.value = v * .9; lp.connect(g).connect(master)
  const s = a.createBufferSource(); s.buffer = bufs[i]; s.connect(lp); s.start(t)
  const o = a.createBufferSource(); o.buffer = bufs[i]; o.playbackRate.value = 2
  const og = a.createGain(); og.gain.value = .28; o.connect(og).connect(lp); o.start(t)
  if (withStatic && noise) {
    const n = a.createBufferSource(); n.buffer = noise
    const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2600; bp.Q.value = .7
    const ng = a.createGain(); ng.gain.setValueAtTime(.16, t); ng.gain.exponentialRampToValueAtTime(.001, t + .28)
    n.connect(bp).connect(ng).connect(master); n.start(t)
  }
}
