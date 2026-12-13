/*
 * The hero bass: Bomyung's red Jazz Bass in 3D, with four live strings.
 * Plain JavaScript on purpose: three.js stays out of the type-checked code, and scene.d.ts
 * describes the small surface the React hero uses.
 *
 * Look: realistic lacquer under one warm light. When a string is plucked the picture breaks
 * into static for half a beat (row shifts, split colour, noise) and settles again.
 */
import * as THREE from 'three'
import {RoundedBoxGeometry as RoundedBox} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {woodCanvas, pearlCanvas, lacquerCanvases, glintCanvas} from './textures.js'

const NICKEL = 0xd8d0c4, RED = 0xd9252e

/** Static pass: draws the rendered bass with row shifts, split colour, noise and scanlines. */
function glitchMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {tScene: {value: null}, uGlitch: {value: 0}, uTime: {value: 0}, uRes: {value: new THREE.Vector2(1, 1)}},
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `
      uniform sampler2D tScene; uniform float uGlitch; uniform float uTime; uniform vec2 uRes;
      varying vec2 vUv;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){
        float g = uGlitch;
        float t = floor(uTime * 30.0);
        vec2 uv = vUv;
        float band = floor(uv.y * 34.0);
        if (hash(vec2(band, t)) > 0.7) uv.x += (hash(vec2(t, band + 7.0)) - 0.5) * 0.14 * g;
        uv.x += (hash(vec2(floor(uv.y * uRes.y * 0.5), t)) - 0.5) * 0.005 * g;
        float split = 0.014 * g;
        vec4 c = texture2D(tScene, uv);
        c.r = texture2D(tScene, uv + vec2(split, 0.0)).r;
        c.b = texture2D(tScene, uv - vec2(split, 0.0)).b;
        float n = hash(floor(vUv * uRes / 2.0) + fract(uTime * 7.31) * 113.0);
        float k = 0.42 * g * g;
        c.rgb = c.rgb * (1.0 - k) + vec3(n) * 1.1 * k;
        c.a = c.a * (1.0 - k) + k;
        c.rgb *= 1.0 - 0.22 * g * step(0.5, fract(vUv.y * uRes.y * 0.25));
        gl_FragColor = c;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    depthTest: false, depthWrite: false, blending: THREE.NoBlending,
  })
}

/** A dark photo studio: three softboxes, so lacquer and chrome get long clean highlights. */
function studio(renderer) {
  const env = new THREE.Scene(), geos = []
  const box = (w, h, x, y, z, power, color = 0xffffff) => {
    const g = new THREE.PlaneGeometry(w, h); geos.push(g)
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide}))
    m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m)
  }
  box(16, 1.1, -1, 9, 4, 9)               // long thin strip overhead: the sharp line along the top edge
  box(.7, 15, -10, 1, 4, 7)                // tall strip, left: bright edge highlights
  box(.5, 13, 10, -1, 3, 4.5, 0xffd9cc)    // warm strip, right
  box(7, 1.6, -4, 5, 15, 3.2)              // softbox behind the camera: the gloss band across the front
  box(3, 3, 6, 6, 13, 1.6)                 // small fill, front right
  box(14, 5, -2, 7.5, 10, .8)              // broad dim panel above the front: an even sheen on the face
  box(20, 6, 0, -9, 6, .18)                // faint bounce from below
  const pm = new THREE.PMREMGenerator(renderer), tex = pm.fromScene(env, .015).texture
  geos.forEach(g => g.dispose()); env.traverse(o => o.material?.dispose()); pm.dispose()
  return tex
}

/** A normal map painted from a height function h(x, y) in 0..1 space. */
function normalTex(w, h, height, strength) {
  const c = document.createElement('canvas'); c.width = w; c.height = h
  const x = c.getContext('2d'), img = x.createImageData(w, h), H = new Float32Array(w * h)
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) H[j * w + i] = height(i / w, j / h)
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const l = H[j * w + (i - 1 + w) % w], r = H[j * w + (i + 1) % w], u = H[((j - 1 + h) % h) * w + i], d = H[((j + 1) % h) * w + i]
    let nx = (l - r) * strength, ny = (u - d) * strength, nz = 1; const len = Math.hypot(nx, ny, nz); nx /= len; ny /= len; nz /= len
    const k = (j * w + i) * 4; img.data[k] = (nx * .5 + .5) * 255; img.data[k + 1] = (ny * .5 + .5) * 255; img.data[k + 2] = (nz * .5 + .5) * 255; img.data[k + 3] = 255
  }
  x.putImageData(img, 0, 0)
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; return t
}

/**
 * Draw calls: the parts that never move on their own (frets, screws, tuners, saddles...) are
 * merged into one mesh per material, so the bass costs about 20 draws a pass instead of about 160.
 * Strings and anything transparent stay separate, since they change or need sorting.
 */
function mergeStatic(root, keep) {
  root.updateMatrixWorld(true)
  const toRoot = new THREE.Matrix4().copy(root.matrixWorld).invert(), m4 = new THREE.Matrix4()
  const byMat = new Map()
  root.traverse(o => {
    if (!o.isMesh || keep.has(o) || Array.isArray(o.material) || o.material.transparent) return
    if (!byMat.has(o.material)) byMat.set(o.material, [])
    byMat.get(o.material).push(o)
  })
  for (const [mat, meshes] of byMat) {
    if (meshes.length < 2) continue
    const parts = meshes.map(o => {
      const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()
      g.applyMatrix4(m4.multiplyMatrices(toRoot, o.matrixWorld))
      return g
    })
    if (!parts.every(g => g.attributes.position && g.attributes.normal && g.attributes.uv)) continue
    const count = parts.reduce((n, g) => n + g.attributes.position.count, 0)
    const pos = new Float32Array(count * 3), nor = new Float32Array(count * 3), uv = new Float32Array(count * 2)
    let k = 0
    for (const g of parts) {
      pos.set(g.attributes.position.array, k * 3); nor.set(g.attributes.normal.array, k * 3); uv.set(g.attributes.uv.array, k * 2)
      k += g.attributes.position.count; g.dispose()
    }
    const merged = new THREE.BufferGeometry()
    merged.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    merged.setAttribute('normal', new THREE.BufferAttribute(nor, 3))
    merged.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
    merged.computeBoundingSphere()
    meshes.forEach(o => o.parent.remove(o))
    const mesh = new THREE.Mesh(merged, mat); mesh.castShadow = mesh.receiveShadow = true; root.add(mesh)
  }
}

export async function createBassScene(container, opts) {
  const {leaders, getRows, onHover = () => {}, onPick = () => {}, onPluck = () => {}, reduced = false} = opts

  /* Frame budget. On a high-density screen the canvas renders at 1.5x without multisampling:
     the extra pixels already smooth the edges, and 2x plus 4x MSAA cost about twice as much for
     no visible gain. Standard screens keep multisampling at 1x. If frames still run slow,
     the resolution steps down (see governor below). */
  const dense = window.devicePixelRatio >= 1.5
  const tiers = dense ? [1.5, 1.25, 1] : [1, .85]
  /* Pixel budget: start at the sharpest step that keeps the canvas under about 2.2 million pixels
     (a 1440 x 900 window on a 2x screen starts at 1.25x) */
  const cssArea = window.innerWidth * window.innerHeight
  let tier = 0
  while (tier < tiers.length - 1 && cssArea * Math.min(window.devicePixelRatio, tiers[tier]) ** 2 > 2.2e6) tier++
  const renderer = new THREE.WebGLRenderer({antialias: !dense, alpha: true, powerPreference: 'high-performance'})
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, tiers[tier]))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.1
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.setClearColor(0x000000, 0)
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false   // the shadow pass runs every other frame; the bass moves too slowly to notice
  container.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  scene.environment = studio(renderer)
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
  /* One key light that casts real shadows (strings onto the pickguard, hardware onto the body) */
  const key = new THREE.DirectionalLight(0xfff3e6, 1.45); key.position.set(-5, 7, 11); scene.add(key); scene.add(key.target)
  key.castShadow = true
  const big = renderer.capabilities.maxTextureSize >= 4096 && window.innerWidth > 760
  key.shadow.mapSize.set(big ? 2048 : 1536, big ? 2048 : 1536)
  Object.assign(key.shadow.camera, {left: -9, right: 9, top: 9, bottom: -9, near: .5, far: 40})
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.bias = -.0004; key.shadow.normalBias = .012; key.shadow.radius = 3
  const rim = new THREE.DirectionalLight(0xff5058, 1.1); rim.position.set(8, -3, -4); scene.add(rim)

  /* Painted textures: wood grain, pearloid, and lacquer with fine scratches (see textures.js) */
  const textures = []
  function canvasTex(w, h, paint, rx, ry) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h)
    return wrapTex(c, rx, ry)
  }
  function wrapTex(canvas, rx, ry, linear = false) {
    const t = new THREE.CanvasTexture(canvas); t.colorSpace = linear ? THREE.NoColorSpace : THREE.SRGBColorSpace
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = renderer.capabilities.getMaxAnisotropy(); textures.push(t); return t
  }
  const pearlTex = wrapTex(pearlCanvas(), .42, .42)
  const roseTex = wrapTex(woodCanvas('rose'), 1 / 6, 1 / .9)
  const mapleTex = wrapTex(woodCanvas('maple'), 1 / 7, 1 / 1.4)
  const wear = lacquerCanvases()
  const paintTex = wrapTex(wear.color, 1 / 6, 1 / 6), coatRough = wrapTex(wear.rough, 1 / 6, 1 / 6, true)
  paintTex.offset.set(.6, .3); coatRough.offset.set(.6, .3)

  let pn = 3; const prnd = () => (pn = (pn * 48271) % 2147483647) / 2147483647
  const blobs = Array.from({length: 90}, () => [prnd(), prnd(), .02 + prnd() * .05])
  const peel = normalTex(256, 256, (u, v) => { let h = 0; for (const [bx, by, r] of blobs) { const dx = Math.min(Math.abs(u - bx), 1 - Math.abs(u - bx)), dy = Math.min(Math.abs(v - by), 1 - Math.abs(v - by)); h += Math.exp(-(dx * dx + dy * dy) / (r * r)) } return h * .5 }, 1.2)
  peel.repeat.set(3, 3); textures.push(peel)
  const wound = normalTex(8, 64, (u, v) => .5 + .5 * Math.sin(v * Math.PI * 2 * 4), 6)
  textures.push(wound)
  const M = {
    lacquer: new THREE.MeshPhysicalMaterial({map: paintTex, roughness: .6, specularIntensity: .25, metalness: 0, clearcoat: 1, clearcoatRoughness: 1, clearcoatRoughnessMap: coatRough, clearcoatNormalMap: peel, clearcoatNormalScale: new THREE.Vector2(.04, .04), envMapIntensity: 1}),
    pearl: new THREE.MeshPhysicalMaterial({map: pearlTex, roughness: .3, clearcoat: 1, clearcoatRoughness: .05, iridescence: .5, iridescenceIOR: 1.35, iridescenceThicknessRange: [200, 500], envMapIntensity: .8}),
    edge: new THREE.MeshStandardMaterial({color: 0x0a0a0a, roughness: 0.5}),
    plate: new THREE.MeshPhysicalMaterial({color: 0x050505, roughness: .2, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1}),
    knob: new THREE.MeshPhysicalMaterial({color: 0x0a0a0a, roughness: .3, clearcoat: .9, clearcoatRoughness: .08, envMapIntensity: 1}),
    chrome: new THREE.MeshStandardMaterial({color: 0xf4f4f4, metalness: 1, roughness: .05, envMapIntensity: 1.4}),
    nickel: new THREE.MeshStandardMaterial({color: NICKEL, metalness: 1, roughness: .14, envMapIntensity: 1.6}),
    maple: new THREE.MeshPhysicalMaterial({map: mapleTex, roughness: .5, clearcoat: .9, clearcoatRoughness: .06, envMapIntensity: .9}),
    rose: new THREE.MeshPhysicalMaterial({map: roseTex, roughness: .62, sheen: .3, sheenRoughness: .6, sheenColor: new THREE.Color(0x8c4128), envMapIntensity: .6}),
    black: new THREE.MeshStandardMaterial({color: 0x0b0b0b, roughness: 0.55}),
    dot: new THREE.MeshPhysicalMaterial({color: 0xf1eee8, roughness: 0.25, iridescence: 0.6, iridescenceIOR: 1.4}),
    bone: new THREE.MeshStandardMaterial({color: 0xe9dfc8, roughness: 0.5}),
    white: new THREE.MeshBasicMaterial({color: 0xf5f5f5}),
    cable: new THREE.MeshPhysicalMaterial({color: 0xc4101b, roughness: .38, clearcoat: .9, clearcoatRoughness: .12, envMapIntensity: .9}),
    boot: new THREE.MeshPhysicalMaterial({color: 0x0c0c0c, roughness: .55, clearcoat: .4, clearcoatRoughness: .3}),
  }
  const bass = new THREE.Group(); scene.add(bass)
  const add = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); bass.add(m); return m }
  const curve = (pts, n = 180) => new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal').getSpacedPoints(n).map(p => new THREE.Vector2(p.x, p.y))
  const shapeFrom = (pts, n) => new THREE.Shape(curve(pts, n))
  const poly = pts => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)))
  const ext = (shape, depth, bevel = 0, seg = 3) => new THREE.ExtrudeGeometry(shape, {depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: seg, curveSegments: 24})

  /* Body: Jazz Bass outline with the offset waist. x runs toward the neck, +y is the low-string side */
  const bodyPts = [[1, .33], [1.42, .5], [1.92, .8], [2.18, 1.06], [2.12, 1.3], [1.82, 1.4], [1.35, 1.33], [.8, 1.15], [.1, 1.02], [-.7, 1.22], [-1.5, 1.6], [-2.3, 1.72], [-3, 1.45], [-3.4, .7], [-3.45, -.2], [-3.25, -1.05], [-2.65, -1.65], [-1.85, -1.75], [-1.15, -1.45], [-.65, -1.18], [-.1, -1.25], [.55, -1.38], [1.15, -1.3], [1.5, -1.08], [1.42, -.78], [1.15, -.5], [1, -.33]]
  add(new THREE.ExtrudeGeometry(shapeFrom(bodyPts, 220), {depth: .4, bevelEnabled: true, bevelThickness: .07, bevelSize: .1, bevelSegments: 14, curveSegments: 32}), M.lacquer)
  /* Pickguard: pearl over a black layer that shows as a thin edge */
  const guardPts = [[.98, .32], [1.4, .6], [1.8, .92], [1.92, 1.13], [1.6, 1.22], [.85, 1.03], [.15, .9], [-.55, 1.05], [-1, 1.12], [-1.12, .85], [-.92, .2], [-.78, -.5], [-.62, -.98], [-.15, -1.1], [.55, -1.22], [1.1, -1.15], [1.35, -.95], [1.3, -.72], [1.1, -.5], [.98, -.32]]
  const guardShape = shapeFrom(guardPts, 200)
  add(ext(guardShape, .008, .016, 2), M.edge, 0, 0, .47)
  add(ext(guardShape, .014), M.pearl, 0, 0, .486)
  const dome = new THREE.SphereGeometry(.032, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2)
  const gcx = guardPts.reduce((a, p) => a + p[0], 0) / guardPts.length, gcy = guardPts.reduce((a, p) => a + p[1], 0) / guardPts.length
  ;[0, 2, 4, 6, 8, 9, 11, 13, 15, 17, 19].forEach(k => { const [x, y] = guardPts[k], d = Math.hypot(x - gcx, y - gcy), f = (d - .07) / d; add(dome, M.chrome, gcx + (x - gcx) * f, gcy + (y - gcy) * f, .5) })
  /* Control plate with three knobs and the jack */
  add(ext(shapeFrom([[-.6, -1], [-1, -.97], [-1.6, -1.16], [-2.2, -1.42], [-2.45, -1.52], [-2.3, -1.64], [-1.85, -1.6], [-1.2, -1.36], [-.72, -1.17]], 120), .02, .008, 2), M.plate, 0, 0, .47)
  ;[[-1, -1.11], [-1.45, -1.27], [-1.9, -1.43]].forEach(([x, y], k) => {
    add(new THREE.CylinderGeometry(.1, .112, .11, 14).rotateX(Math.PI / 2), M.knob, x, y, .555)
    add(new THREE.CylinderGeometry(.075, .1, .035, 28).rotateX(Math.PI / 2), M.knob, x, y, .625)
    const mk = add(new THREE.BoxGeometry(.075, .014, .004), M.white, x + .03, y, .645); mk.rotation.z = [.6, -.4, 1.2][k]
  })
  add(new THREE.TorusGeometry(.06, .018, 12, 32), M.chrome, -2.28, -1.54, .5)
  add(new THREE.CylinderGeometry(.045, .045, .02, 20).rotateX(Math.PI / 2), M.black, -2.28, -1.54, .5)
  /* Two single-coil J pickups */
  const pickShape = new THREE.Shape()
  { const w = .085, h = .49, r = .05
    pickShape.moveTo(-w + r, -h); pickShape.lineTo(w - r, -h); pickShape.quadraticCurveTo(w, -h, w, -h + r); pickShape.lineTo(w, h - r); pickShape.quadraticCurveTo(w, h, w - r, h)
    pickShape.lineTo(-w + r, h); pickShape.quadraticCurveTo(-w, h, -w, h - r); pickShape.lineTo(-w, -h + r); pickShape.quadraticCurveTo(-w, -h, -w + r, -h) }
  const pole = new THREE.CylinderGeometry(.021, .021, .02, 16).rotateX(Math.PI / 2)
  const L = 8.6, BR = -1.65, NUT = BR + L, SY = [.285, .095, -.095, -.285], NY = [.165, .055, -.055, -.165]
  const yAt = (s, x) => SY[s] + (NY[s] - SY[s]) * ((x - BR) / L)
  for (const px of [-.3, -1.25]) {
    add(ext(pickShape, .09, .02, 3), M.black, px, 0, .5)
    for (const e of [-.22, .22]) for (const sx of [-1, 1]) add(new THREE.CylinderGeometry(.045, .045, .06, 16).rotateX(Math.PI / 2), M.black, px + sx * .085, e, .53)
    for (let s = 0; s < 4; s++) for (const d of [-.03, .03]) add(pole, M.chrome, px, yAt(s, px) + d, .62)
    for (const e of [-.56, .56]) add(new THREE.CylinderGeometry(.02, .02, .02, 12).rotateX(Math.PI / 2), M.chrome, px, e, .51)
  }
  /* Bridge: base plate, back wall, four saddles with height screws */
  add(new RoundedBox(.52, .9, .05, 2, .018), M.chrome, -1.86, 0, .5)
  add(new RoundedBox(.08, .9, .16, 2, .02), M.chrome, -2.08, 0, .56)
  SY.forEach(y => {
    add(new RoundedBox(.2, .13, .12, 2, .025), M.chrome, -1.7, y, .6)
    add(new THREE.CylinderGeometry(.014, .014, .3, 10).rotateZ(Math.PI / 2), M.chrome, -1.93, y, .56)
    for (let k = 0; k < 6; k++) add(new THREE.TorusGeometry(.024, .006, 6, 12).rotateY(Math.PI / 2), M.chrome, -1.83 - k * .022, y, .56)
    for (const d of [-.04, .04]) add(new THREE.CylinderGeometry(.012, .012, .05, 8).rotateX(Math.PI / 2), M.black, -1.7, y + d, .665)
  })
  add(new THREE.SphereGeometry(.05, 16, 12), M.chrome, 2.3, 1.16, .2); add(new THREE.SphereGeometry(.05, 16, 12), M.chrome, -3.5, -.2, .2)

  /* Neck: maple, rosewood board, frets, pearl dots, bone nut */
  add(new THREE.ExtrudeGeometry(poly([[.75, .33], [NUT + .1, .225], [NUT + .1, -.225], [.75, -.33]]), {depth: .16, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 4}), M.maple, 0, 0, .36)
  const fbW = x => .31 + (x - 1.2) / (NUT - 1.2) * (.215 - .31)
  const fb = new THREE.Shape(); { const w1 = fbW(1.2), wN = fbW(NUT), r0 = .16
    fb.moveTo(NUT, wN); fb.lineTo(1.2 + r0, w1); fb.absellipse(1.2 + r0, 0, r0, w1, Math.PI / 2, Math.PI * 1.5, false); fb.lineTo(NUT, -wN); fb.closePath() }
  add(ext(fb, .05), M.rose, 0, 0, .58)
  const fretX = n => NUT - (L - L / Math.pow(2, n / 12))
  for (let n = 1; n <= 20; n++) { const x = fretX(n); add(new THREE.CylinderGeometry(.019, .019, fbW(x) * 2, 10, 1, false, 0, Math.PI).rotateY(-Math.PI / 2), M.nickel, x, 0, .63) }
  const dotG = new THREE.CylinderGeometry(.034, .034, .01, 24).rotateX(Math.PI / 2)
  for (const n of [3, 5, 7, 9, 12, 15, 17, 19]) {
    const x = (fretX(n) + fretX(n - 1)) / 2
    if (n === 12) { add(dotG, M.dot, x, .1, .632); add(dotG, M.dot, x, -.1, .632) } else add(dotG, M.dot, x, 0, .632)
  }
  add(new RoundedBox(.06, .46, .1, 2, .015), M.bone, NUT + .02, 0, .64)

  /* Headstock traced from her photos, with two kinds of tuner keys as on her bass */
  const H = NUT
  add(new THREE.ExtrudeGeometry(shapeFrom([[H + .08, .225], [H + 1.04, .26], [H + 2.21, .33], [H + 2.55, .155], [H + 2.42, -.29], [H + 2.29, -.81], [H + 2.08, -.92], [H + 1.56, -.71], [H + 1.04, -.4], [H + .52, -.26], [H + .08, -.225]], 160), {depth: .12, bevelEnabled: true, bevelThickness: .025, bevelSize: .025, bevelSegments: 3}), M.maple, 0, 0, .4)
  const edgeY = x => .225 + (x - H) * .047
  const posts = [[H + 2.16, -.26], [H + 1.74, -.19], [H + 1.3, -.12], [H + .86, -.05]]
  const clover = new THREE.Shape(Array.from({length: 72}, (_, k) => { const a = k / 72 * Math.PI * 2, r = .085 + .035 * Math.cos(3 * a); return new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r) }))
  posts.forEach(([x, y], k) => {
    add(new THREE.CylinderGeometry(.06, .06, .03, 24).rotateX(Math.PI / 2), M.chrome, x, y, .555)
    add(new THREE.CylinderGeometry(.03, .03, .17, 16).rotateX(Math.PI / 2), M.chrome, x, y, .64)
    const ey = edgeY(x)
    add(new THREE.CylinderGeometry(.022, .022, .26, 12), M.chrome, x, ey + .1, .43)
    if (k % 2 === 0) add(ext(clover, .03, .012, 2), M.knob, x, ey + .33, .415)
    else add(new RoundedBox(.03, .22, .17, 2, .012), M.chrome, x, ey + .33, .43)
    const from = new THREE.Vector3(H + .03, NY[k], .7), to = new THREE.Vector3(x, y, .66), len = from.distanceTo(to)
    const w = add(new THREE.CylinderGeometry(.008 + .003 * (3 - k), .008 + .003 * (3 - k), len, 8), M.nickel, (from.x + to.x) / 2, (from.y + to.y) / 2, (from.z + to.z) / 2)
    w.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize())
  })
  add(new RoundedBox(.1, .24, .05, 2, .015), M.chrome, H + .62, -.09, .6)

  /* Her initials on the headstock, where a maker's logo would sit */
  try { await document.fonts.load('400 160px Boldonse') } catch { /* falls back to a system face */ }
  const initials = canvasTex(512, 256, (x, w, h) => {
    x.clearRect(0, 0, w, h); x.fillStyle = '#111'; x.textAlign = 'center'; x.textBaseline = 'middle'
    x.font = '400 150px Boldonse, Archivo, sans-serif'; x.fillText('BL', w / 2, h / 2 + 10)
  }, 1, 1)
  initials.wrapS = initials.wrapT = THREE.ClampToEdgeWrapping
  add(new THREE.PlaneGeometry(.62, .31), new THREE.MeshPhysicalMaterial({map: initials, transparent: true, depthWrite: false, roughness: .3, clearcoat: .6}), H + 1.62, -.5, .548)

  /* Strings: real geometry along local x, displaced per vertex when they ring. Each has its own
     material so the string that matches a hovered link can glow red. */
  const SZ = .705, R = [.024, .019, .016, .013], nickelC = new THREE.Color(NICKEL), redC = new THREE.Color(RED)
  const strings = SY.map((yb, i) => {
    const dy = NY[i] - yb, len = Math.hypot(L, dy)
    const g = new THREE.CylinderGeometry(R[i], R[i], len, 10, 140, true).rotateZ(-Math.PI / 2).translate(len / 2, 0, 0)
    const mat = M.nickel.clone(); mat.normalMap = wound; mat.normalScale = new THREE.Vector2(1.2, 1.2); mat.emissive = new THREE.Color(0xffffff); mat.emissiveIntensity = 1.1
    const gl = wrapTex(glintCanvas(), 1, 1); gl.wrapS = gl.wrapT = THREE.ClampToEdgeWrapping; mat.emissiveMap = gl
    const tw = wound.clone(); tw.needsUpdate = true; tw.repeat.set(1, len / (.012 + R[i] * .9)); textures.push(tw); mat.normalMap = tw
    const m = add(g, mat, BR, yb, SZ); m.rotation.z = Math.atan2(dy, L)
    return {m, g, mat, gl, base: Float32Array.from(g.attributes.position.array), len, mode: 'rest', a: .5, A: 0, t0: 0, f: [6.2, 7.2, 8.4, 9.8][i], b: [], heat: 0}
  })
  function setRing(s, a, A) {
    s.a = Math.min(.94, Math.max(.06, a)); s.A = A; s.t0 = performance.now(); s.b = []
    if (reduced) { s.mode = 'rest'; return }
    s.mode = 'ring'
    for (let n = 1; n <= 9; n++) s.b.push(2 * A * Math.sin(n * Math.PI * s.a) / (n * n * Math.PI * Math.PI * s.a * (1 - s.a)))
  }
  function shape(s, now) {
    if (s.mode === 'rest') return
    const p = s.g.attributes.position.array, B = s.base; let disp
    if (s.mode === 'drag') { const a = s.a, A = s.A; disp = u => u < a ? A * u / a : A * (1 - u) / (1 - a) }
    else {
      const t = (now - s.t0) / 1000
      if (t > 2.4) { s.mode = 'rest'; p.set(B); s.g.attributes.position.needsUpdate = true; return }
      const w = []; for (let n = 1; n <= 9; n++) w.push(s.b[n - 1] * Math.cos(2 * Math.PI * s.f * n * t) * Math.exp(-(1.5 + .55 * n) * t))
      disp = u => { let v = 0; for (let n = 1; n <= 9; n++) v += w[n - 1] * Math.sin(n * Math.PI * u); return v }
    }
    for (let k = 0; k < p.length; k += 3) p[k + 1] = B[k + 1] + disp(Math.min(1, Math.max(0, B[k] / s.len)))
    s.g.attributes.position.needsUpdate = true
  }

  /* Her lead: a red coiled cable plugged into the jack, falling out of the frame */
  {
    const jx = -2.28, jy = -1.54
    add(new THREE.CylinderGeometry(.048, .048, .2, 20).rotateX(Math.PI / 2), M.chrome, jx, jy, .62)
    add(new THREE.CylinderGeometry(.078, .066, .34, 24).rotateX(Math.PI / 2), M.boot, jx, jy, .89)
    const path = new THREE.CatmullRomCurve3([[jx, jy, 1.06], [jx - .04, jy - .12, 1.34], [jx - .34, jy - .72, 1.46], [jx - .3, jy - 1.55, 1.12], [jx + .35, jy - 2.35, .62], [jx + 1.5, jy - 3.25, .12], [jx + 3.3, jy - 4.6, -.4]].map(v => new THREE.Vector3(...v)), false, 'centripetal')
    const N = 900, frames = path.computeFrenetFrames(N, false), pts = []
    const ss = (a, b, u) => { const t = Math.min(1, Math.max(0, (u - a) / (b - a))); return t * t * (3 - 2 * t) }
    for (let k = 0; k <= N; k++) {
      const u = k / N, p = path.getPointAt(u), coil = ss(.1, .2, u) * (1 - ss(.85, .97, u)), a = u * Math.PI * 2 * 44, r = .075 * coil
      p.addScaledVector(frames.normals[k], Math.cos(a) * r).addScaledVector(frames.binormals[k], Math.sin(a) * r); pts.push(p)
    }
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 2600, .021, 8, false), M.cable)
  }

  bass.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true } })
  mergeStatic(bass, new Set(strings.map(s => s.m)))

  /* Static pass, drawn only while a pluck is breaking up the picture */
  const rt = new THREE.WebGLRenderTarget(1, 1, {type: THREE.HalfFloatType, samples: dense ? 0 : 4})
  const quadMat = glitchMaterial()
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), quadMat); quad.frustumCulled = false
  const quadScene = new THREE.Scene(); quadScene.add(quad)
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  let glitchT0 = -1e9, glitchAmp = 0

  /* Framing: body bottom left, headstock top right; phones stand the bass up behind the text */
  let W = 1, Hh = 1; const look = {x: 0, y: 0, tx: 0, ty: 0}; let base = {x: 0, y: 0, rx: 0, ry: 0, rz: 0}, scrollP = 0
  function layout() {
    W = Math.max(1, container.clientWidth); Hh = Math.max(1, container.clientHeight)
    renderer.setSize(W, Hh, false); camera.aspect = W / Hh
    const port = W / Hh < .85; camera.fov = port ? 46 : 30; camera.updateProjectionMatrix()
    camera.position.set(0, 0, port ? 17 : 17.2); camera.lookAt(0, 0, 0)
    const span = Math.tan(camera.fov * Math.PI / 360) * camera.position.z * camera.aspect
    base = port ? {x: -1.0, y: -4.4, rx: -.18, ry: -.12, rz: 1.02} : {x: -span * .38, y: -2.45, rx: -.32, ry: -.2, rz: .4}
    place(0)
    const db = renderer.getDrawingBufferSize(new THREE.Vector2()); rt.setSize(db.x, db.y); quadMat.uniforms.uRes.value.copy(db)
  }
  /** Float: a slow bob, and the bass rises and turns a little as the page scrolls away */
  function place(t) {
    const still = reduced ? 0 : 1
    bass.position.set(base.x, base.y + still * (Math.sin(t * 1.15) * .13 + scrollP * 2.6), 0)
    bass.rotation.set(base.rx + still * (scrollP * .5 + Math.sin(t * .8) * .025), base.ry + still * (-scrollP * .32 + Math.sin(t * .55 + 1) * .03), base.rz + still * (scrollP * .16 + Math.sin(t * .35) * .015))
    const c = Math.cos(bass.rotation.z) * 3.5, d = Math.sin(bass.rotation.z) * 3.5
    key.target.position.set(bass.position.x + c, bass.position.y + d, 0)
    key.position.set(key.target.position.x - 5, key.target.position.y + 7, 11)
  }
  const ro = new ResizeObserver(layout); ro.observe(container); layout()

  const v3 = new THREE.Vector3()
  const toScreen = (m, x) => { v3.set(x, 0, 0); m.localToWorld(v3); v3.project(camera); return [(v3.x + 1) / 2 * W, (1 - v3.y) / 2 * Hh] }
  let seg = []
  const updateSegs = () => { seg = strings.map(s => { const [x1, y1] = toScreen(s.m, 0), [x2, y2] = toScreen(s.m, s.len); return {x1, y1, x2, y2} }) }
  function near(px, py) {
    let best = -1, bd = 1e9, bt = 0
    seg.forEach((g, i) => {
      const dx = g.x2 - g.x1, dy = g.y2 - g.y1, l2 = dx * dx + dy * dy, t = ((px - g.x1) * dx + (py - g.y1) * dy) / l2
      if (t < .02 || t > .99) return
      const d = Math.hypot(px - (g.x1 + t * dx), py - (g.y1 + t * dy)); if (d < bd) { bd = d; best = i; bt = t }
    })
    return {i: best, d: bd, t: bt}
  }
  const side = (g, px, py) => Math.sign((g.x2 - g.x1) * (py - g.y1) - (g.y2 - g.y1) * (px - g.x1))
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(), pt = new THREE.Vector3(), zAxis = new THREE.Vector3()
  function onString(s, px, py) {
    ndc.set(px / W * 2 - 1, -(py / Hh) * 2 + 1); ray.setFromCamera(ndc, camera)
    plane.setFromNormalAndCoplanarPoint(zAxis.set(0, 0, 1).transformDirection(bass.matrixWorld), s.m.getWorldPosition(new THREE.Vector3()))
    if (!ray.ray.intersectPlane(plane, pt)) return null
    s.m.worldToLocal(pt); return {u: pt.x / s.len, d: pt.y}
  }

  /* Leader lines: elbows from each string down to its link, nested so they never cross */
  leaders.innerHTML = strings.map(() => '<g><path/><circle r="3"/></g>').join('')
  const lg = [...leaders.children]
  const isHot = (r, i) => hover === i || r.matches(':hover, :focus-visible')
  function placeLeaders(rows) {
    if (W < 760 || rows.length < 4) { leaders.style.display = 'none'; return }
    leaders.style.display = ''
    const sr = container.getBoundingClientRect(), stacked = rows[1].getBoundingClientRect().top > rows[0].getBoundingClientRect().bottom - 2
    rows.forEach((r, i) => {
      const rb = r.getBoundingClientRect(), g = seg[i], p = lg[i].firstChild, c = lg[i].lastChild
      const ry = rb.top - sr.top + rb.height / 2, rx = rb.left - sr.left
      let ax = stacked ? Math.min(rx - 36 - i * 16, g.x1 + .9 * (g.x2 - g.x1)) : rx + 1
      const t = (ax - g.x1) / (g.x2 - g.x1), ay = g.y1 + t * (g.y2 - g.y1)
      if (!(t > .03 && t < .97)) { p.setAttribute('d', ''); c.setAttribute('r', 0); return }
      const d = stacked ? `M${ax.toFixed(1)} ${ay.toFixed(1)}V${ry.toFixed(1)}H${(rx - 4).toFixed(1)}` : `M${ax.toFixed(1)} ${ay.toFixed(1)}V${(rb.top - sr.top - 6).toFixed(1)}`
      p.setAttribute('d', d); c.setAttribute('cx', ax); c.setAttribute('cy', ay); c.setAttribute('r', 3)
      lg[i].classList.toggle('is-hot', isHot(r, i))
    })
  }

  /* Pointer: pull a string and let go to pluck it and choose its page; sweep across to strum */
  let drag = null, prev = null, hover = -1; const lastStrum = [0, 0, 0, 0]
  const tol = e => e.pointerType === 'touch' ? 30 : 16
  const rel = e => { const r = container.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
  const setHover = i => { if (i !== hover) { hover = i; onHover(i) } }
  const down = e => {
    if (e.button !== 0) return
    const [x, y] = rel(e), h = near(x, y)
    if (h.i < 0 || h.d > tol(e)) { prev = {x, y}; return }
    const s = strings[h.i], q = onString(s, x, y)
    drag = {i: h.i, id: e.pointerId, a: q ? q.u : h.t, A: 0, moved: false}
    s.mode = 'drag'; s.a = drag.a; s.A = 0
    container.classList.add('is-dragging'); try { container.setPointerCapture(e.pointerId) } catch { /* ignore */ }
  }
  const move = e => {
    const [x, y] = rel(e)
    if (drag && e.pointerId === drag.id) {
      const s = strings[drag.i], q = onString(s, x, y)
      if (q) { drag.a = Math.min(.94, Math.max(.06, q.u)); drag.A = Math.max(-.24, Math.min(.24, q.d)); if (Math.abs(drag.A) > .02) drag.moved = true; s.a = drag.a; s.A = drag.A }
      return
    }
    const h = near(x, y), on = h.i >= 0 && h.d < tol(e)
    container.classList.toggle('is-on-string', on); setHover(on ? h.i : -1)
    if (prev && Math.hypot(x - prev.x, y - prev.y) < 160) {
      const now = performance.now()
      seg.forEach((g, i) => {
        const a = side(g, prev.x, prev.y), b = side(g, x, y)
        if (a && b && a !== b && now - lastStrum[i] > 90) {
          const t = ((x - g.x1) * (g.x2 - g.x1) + (y - g.y1) * (g.y2 - g.y1)) / ((g.x2 - g.x1) ** 2 + (g.y2 - g.y1) ** 2)
          if (t > .02 && t < .99) { lastStrum[i] = now; setRing(strings[i], t, .055 * b); onPluck(i, .045, false) }
        }
      })
    }
    prev = {x, y}
  }
  const up = e => {
    if (!drag || e.pointerId !== drag.id) return
    const s = strings[drag.i], A = drag.moved ? drag.A : .12, i = drag.i
    drag = null; container.classList.remove('is-dragging')
    pluck(i, s.a, A); onPick(i)
  }
  const cancel = e => {
    if (drag && e.pointerId === drag.id) {
      const s = strings[drag.i]; s.mode = 'rest'; s.g.attributes.position.array.set(s.base); s.g.attributes.position.needsUpdate = true
      drag = null; container.classList.remove('is-dragging')
    }
  }
  const leave = () => { prev = null; setHover(-1); container.classList.remove('is-on-string') }
  const look2 = e => { const r = container.getBoundingClientRect(); look.tx = (e.clientX - r.left) / r.width - .5; look.ty = (e.clientY - r.top) / r.height - .5 }
  container.addEventListener('pointerdown', down); container.addEventListener('pointermove', move)
  container.addEventListener('pointerup', up); container.addEventListener('pointercancel', cancel); container.addEventListener('pointerleave', leave)
  window.addEventListener('pointermove', look2, {passive: true})

  /** Pluck string i at a point along it (0 to 1) with an amplitude; the picture breaks into static. */
  function pluck(i, anchor = .62, amp = .12) {
    setRing(strings[i], anchor, amp); onPluck(i, Math.abs(amp), true)
    if (!reduced) { glitchT0 = performance.now(); glitchAmp = Math.min(1, .55 + Math.abs(amp) * 2.5) }
  }

  /* Loop: runs only while the hero is on screen and the tab is visible */
  const started = performance.now(); let raf = 0, running = false, frame = 0, lastDraw = 0
  /* Governor: if frames average longer than 19 ms (under about 52 a second), drop one resolution step. */
  const times = []; let settleUntil = performance.now() + 1500
  function govern(now, dt) {
    if (now < settleUntil || dt > 250) return
    times.push(dt); if (times.length < 45) return
    const avg = times.reduce((a, b) => a + b, 0) / times.length; times.length = 0
    if (avg > 19 && tier < tiers.length - 1) {
      tier++; renderer.setPixelRatio(Math.min(window.devicePixelRatio, tiers[tier])); layout()
      settleUntil = now + 1000
    }
  }
  function draw(now) {
    const t = (now - started) / 1000
    if (frame++ % 2 === 0) renderer.shadowMap.needsUpdate = true
    if (!reduced) {
      look.x += (look.tx - look.x) * .04; look.y += (look.ty - look.y) * .04
      scrollP += (Math.min(1.2, Math.max(0, window.scrollY / Math.max(1, Hh))) - scrollP) * .12
      camera.position.x = look.x * .7; camera.position.y = -look.y * .45; camera.lookAt(0, 0, 0)
    }
    place(t)
    strings.forEach((s, i) => {
      shape(s, now)
      const rows = getRows(), r = rows[i], target = (hover === i || (r && r.matches(':hover, :focus-visible'))) ? .9 : 0
      s.heat += (target - s.heat) * .2; s.mat.color.lerpColors(nickelC, redC, s.heat)
      // a glint of light runs along each string now and then, staggered string to string
      s.gl.offset.y = reduced ? -1 : ((t * .45 + i * .37) % 3) - .6
    })
    const ge = (now - glitchT0) / 1000, g = glitchAmp * Math.exp(-ge / .17) * (ge < .5 ? .7 + .3 * Math.random() : 1)
    if (g > .015) {
      renderer.setRenderTarget(rt); renderer.render(scene, camera); renderer.setRenderTarget(null)
      quadMat.uniforms.tScene.value = rt.texture; quadMat.uniforms.uGlitch.value = g; quadMat.uniforms.uTime.value = t
      renderer.render(quadScene, quadCam)
    } else renderer.render(scene, camera)
    bass.updateMatrixWorld(); updateSegs(); placeLeaders(getRows())
  }
  /* Never more than about 60 frames a second, even on 120 Hz screens. While nothing is happening
     (no pointer, scroll or ringing string for two seconds) the slow float draws at 30. */
  let lastActive = performance.now()
  const wake = () => { lastActive = performance.now() }
  window.addEventListener('pointermove', wake, {passive: true}); window.addEventListener('scroll', wake, {passive: true})
  const loop = now => {
    raf = requestAnimationFrame(loop)
    const busy = now - lastActive < 2000 || now - glitchT0 < 800 || strings.some(s => s.mode !== 'rest')
    if (now - lastDraw < (busy ? 15 : 31)) return
    const dt = now - lastDraw; lastDraw = now
    draw(now); if (busy) govern(now, dt)
  }
  const start = () => { if (!running) { running = true; lastDraw = performance.now(); times.length = 0; settleUntil = lastDraw + 1000; raf = requestAnimationFrame(loop) } }
  const stop = () => { running = false; cancelAnimationFrame(raf) }
  let visible = true
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible && !document.hidden ? start() : stop() })
  io.observe(container)
  const vis = () => { visible && !document.hidden ? start() : stop() }
  document.addEventListener('visibilitychange', vis)

  /* First frames: compile the static pass now so the first pluck does not stutter */
  quadMat.uniforms.tScene.value = rt.texture
  renderer.setRenderTarget(rt); renderer.render(scene, camera); renderer.setRenderTarget(null); renderer.render(quadScene, quadCam)
  draw(performance.now())

  return {
    pluck,
    dispose() {
      stop(); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', vis)
      container.removeEventListener('pointerdown', down); container.removeEventListener('pointermove', move)
      container.removeEventListener('pointerup', up); container.removeEventListener('pointercancel', cancel); container.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointermove', look2)
      window.removeEventListener('pointermove', wake); window.removeEventListener('scroll', wake)
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose() })
      Object.values(M).forEach(m => m.dispose()); textures.forEach(t => t.dispose())
      quad.geometry.dispose(); quadMat.dispose(); rt.dispose(); scene.environment?.dispose()
      renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove(); leaders.innerHTML = ''
    },
  }
}
