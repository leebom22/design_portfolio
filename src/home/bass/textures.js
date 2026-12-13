/*
 * Painted surfaces for the bass, drawn once into canvases: maple and rosewood grain, pearloid
 * for the pickguard, and lacquer with fine scratches and buffing swirls. All tile seamlessly.
 * References: her red Jazz Bass photos (pearl guard, rosewood board, maple neck and headstock).
 */

/** Seeded random numbers, so the same bass is drawn every time */
export function seeded(seed) {
  let s = seed >>> 0 || 1
  return () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 >>> 0) >>> 8) / 16777216
}

/** Value noise that wraps every px by py cells, plus a few octaves of it */
function noise2(seed) {
  const hash = (i, j) => {
    let h = Math.imul(i, 374761393) ^ Math.imul(j, 668265263) ^ Math.imul(seed, 2246822519)
    h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16
    return (h >>> 0) / 4294967295
  }
  const v = (x, y, px, py) => {
    const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j
    const u = fx * fx * (3 - 2 * fx), w = fy * fy * (3 - 2 * fy)
    const m = (a, p) => ((a % p) + p) % p
    const a = hash(m(i, px), m(j, py)), b = hash(m(i + 1, px), m(j, py)), c = hash(m(i, px), m(j + 1, py)), d = hash(m(i + 1, px), m(j + 1, py))
    return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w
  }
  return (x, y, px, py, oct = 4) => {
    let s = 0, amp = .5, f = 1, n = 0
    for (let k = 0; k < oct; k++) { s += amp * v(x * f, y * f, px * f, py * f); n += amp; f *= 2; amp *= .5 }
    return s / n
  }
}

const mix = (a, b, t) => a + (b - a) * t
const clamp01 = t => Math.max(0, Math.min(1, t))
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]

/**
 * Wood with the grain running along the canvas width (the neck's length).
 * kind 'maple': pale cream, soft streaks. kind 'rose': red-brown, dark streaks and open pores.
 */
export function woodCanvas(kind) {
  const W = 1024, H = 256, c = document.createElement('canvas'); c.width = W; c.height = H
  const x = c.getContext('2d'), img = x.createImageData(W, H), d = img.data
  const n = noise2(kind === 'rose' ? 11 : 5)
  const P = kind === 'rose'
    ? {light: hex('#8c4128'), mid: hex('#6a2e1b'), dark: hex('#2e120a'), lines: 46, warp: 5, contrast: 1.5, pores: .55}
    : {light: hex('#f0dfbf'), mid: hex('#e7d0a8'), dark: hex('#d0b082'), lines: 26, warp: 3, contrast: .5, pores: .06}
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const u = i / W, v = j / H
    const warp = n(u * 2, v * 3, 2, 3, 3)
    const streak = n(u * 3, v * P.lines + warp * P.warp, 3, P.lines, 4)        // long fibres
    const band = .5 + .5 * Math.sin((v * P.lines * .5 + warp * 6) * Math.PI)   // growth bands
    let t = clamp01((streak - .5) * P.contrast * 2 + .5) * .7 + band * .3
    const pore = n(u * 160, v * 90, 160, 90, 1)                                // short dark ticks
    const p = pore > .78 ? (pore - .78) / .22 * P.pores : 0
    const r = t < .5 ? P.light.map((l, k) => mix(l, P.mid[k], t * 2)) : P.mid.map((m, k) => mix(m, P.dark[k], (t - .5) * 2))
    const o = (j * W + i) * 4
    d[o] = r[0] * (1 - p); d[o + 1] = r[1] * (1 - p); d[o + 2] = r[2] * (1 - p); d[o + 3] = 255
  }
  x.putImageData(img, 0, 0)
  return c
}

/** White pearloid: overlapping shards of white, ivory and cool grey, softened slightly */
export function pearlCanvas() {
  const S = 1024, c = document.createElement('canvas'); c.width = S; c.height = S
  const x = c.getContext('2d'), r = seeded(41)
  x.fillStyle = '#f2f1ed'; x.fillRect(0, 0, S, S)
  const tones = ['#ffffff', '#fbfaf7', '#f4f3ef', '#eef0f2', '#e6e5e0', '#f8f3f0', '#ffffff', '#eceae5']
  const shard = (cx, cy, size) => {
    const k = 5 + Math.floor(r() * 4), a0 = r() * Math.PI * 2, pts = []
    for (let i = 0; i < k; i++) { const a = a0 + i / k * Math.PI * 2 + (r() - .5) * .6, rr = size * (.45 + r() * .8); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * (.5 + r() * .7)]) }
    for (const [ox, oy] of [[0, 0], [S, 0], [-S, 0], [0, S], [0, -S]]) {
      x.beginPath(); pts.forEach(([px, py], i) => i ? x.lineTo(px + ox, py + oy) : x.moveTo(px + ox, py + oy)); x.closePath(); x.fill(); x.stroke()
    }
  }
  x.filter = 'blur(1.2px)'
  for (let pass = 0; pass < 3; pass++) {
    const count = [140, 420, 900][pass], size = [70, 34, 14][pass]
    for (let i = 0; i < count; i++) {
      x.fillStyle = tones[Math.floor(r() * tones.length)]; x.globalAlpha = .45 + r() * .5
      x.strokeStyle = 'rgba(175,175,170,.28)'; x.lineWidth = .7
      shard(r() * S, r() * S, size * (.6 + r() * .8))
    }
  }
  x.filter = 'none'; x.globalAlpha = 1
  return c
}

/**
 * Lacquer wear for the body, as two canvases drawn from the same marks:
 * colour (red with faint lighter scratches) and clearcoat roughness (scratches scatter light).
 */
export function lacquerCanvases(base = '#a20914', scratch = '#d9454f') {
  const S = 1024, r = seeded(7)
  const marks = []
  for (let i = 0; i < 110; i++) {           // fine hairlines from playing
    const x0 = r() * S, y0 = r() * S, a = r() * Math.PI, l = 14 + r() * 90
    marks.push({kind: 'line', x0, y0, x1: x0 + Math.cos(a) * l, y1: y0 + Math.sin(a) * l, w: .5 + r() * .7, s: .35 + r() * .35})
  }
  for (let i = 0; i < 60; i++) {            // buffing swirls
    marks.push({kind: 'arc', cx: r() * S, cy: r() * S, rad: 30 + r() * 170, a0: r() * Math.PI * 2, span: .2 + r() * .7, w: .5, s: .2 + r() * .2})
  }
  for (let i = 0; i < 6; i++) {             // a few deeper scratches
    const x0 = r() * S, y0 = r() * S, a = r() * Math.PI, l = 120 + r() * 260
    marks.push({kind: 'curve', x0, y0, x1: x0 + Math.cos(a) * l, y1: y0 + Math.sin(a) * l, bx: (r() - .5) * 60, by: (r() - .5) * 60, w: 1 + r() * 1.2, s: .7 + r() * .3})
  }
  for (let i = 0; i < 14; i++) marks.push({kind: 'ding', cx: r() * S, cy: r() * S, rad: 1 + r() * 2.2, s: .6})

  const draw = (ctx, color, alpha) => {
    ctx.lineCap = 'round'
    for (const m of marks) {
      ctx.globalAlpha = m.s * alpha; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = m.w || 1
      for (const [ox, oy] of [[0, 0], [S, 0], [-S, 0], [0, S], [0, -S]]) {
        ctx.beginPath()
        if (m.kind === 'line') { ctx.moveTo(m.x0 + ox, m.y0 + oy); ctx.lineTo(m.x1 + ox, m.y1 + oy); ctx.stroke() }
        else if (m.kind === 'arc') { ctx.arc(m.cx + ox, m.cy + oy, m.rad, m.a0, m.a0 + m.span); ctx.stroke() }
        else if (m.kind === 'curve') { ctx.moveTo(m.x0 + ox, m.y0 + oy); ctx.quadraticCurveTo((m.x0 + m.x1) / 2 + m.bx + ox, (m.y0 + m.y1) / 2 + m.by + oy, m.x1 + ox, m.y1 + oy); ctx.stroke() }
        else { ctx.arc(m.cx + ox, m.cy + oy, m.rad, 0, Math.PI * 2); ctx.fill() }
      }
    }
    ctx.globalAlpha = 1
  }
  const color = document.createElement('canvas'); color.width = color.height = S
  const cx = color.getContext('2d'); cx.fillStyle = base; cx.fillRect(0, 0, S, S)
  // a very slight unevenness in the colour, painted small and scaled up so it costs little
  const n = noise2(3), small = document.createElement('canvas'); small.width = small.height = 128
  const sx = small.getContext('2d'), img = sx.createImageData(128, 128), d = img.data
  for (let j = 0; j < 128; j++) for (let i = 0; i < 128; i++) {
    const k = (j * 128 + i) * 4, t = n(i / 128 * 6, j / 128 * 6, 6, 6, 3)
    d[k] = t > .5 ? 255 : 0; d[k + 1] = d[k]; d[k + 2] = d[k]; d[k + 3] = Math.abs(t - .5) * 2 * 22
  }
  sx.putImageData(img, 0, 0)
  cx.imageSmoothingEnabled = true; cx.drawImage(small, 0, 0, S, S)
  draw(cx, scratch, .55)

  const rough = document.createElement('canvas'); rough.width = rough.height = S
  const rx = rough.getContext('2d'); rx.fillStyle = 'rgb(6,6,6)'; rx.fillRect(0, 0, S, S)
  draw(rx, 'rgb(150,150,150)', 1)
  return {color, rough}
}

/** A soft bright spot in the middle of a strip, used as the glint that runs along a string */
export function glintCanvas() {
  const c = document.createElement('canvas'); c.width = 4; c.height = 256
  const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256)
  g.addColorStop(0, '#000'); g.addColorStop(.44, '#000'); g.addColorStop(.5, '#fff'); g.addColorStop(.56, '#000'); g.addColorStop(1, '#000')
  x.fillStyle = g; x.fillRect(0, 0, 4, 256)
  return c
}
