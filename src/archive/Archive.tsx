import {useCallback, useEffect, useLayoutEffect, useRef, useState} from 'react'
import {records, thumb} from '../content/archive'
import {prefersReducedMotion} from '../system/motion'
import './archive.css'

/**
 * Graphic Archive, kept like a record shop.
 * The crate: every collection is a record sleeve. Scratch (drag, scroll, or arrow keys) to flip
 * through; the record in front is the one you see. Choose it and it comes forward, its vinyl
 * slides out, and its pieces play on the sleeve; scratch the vinyl to move through them.
 * Click anywhere else and it goes back into the crate. Every piece is also on one contact sheet.
 */
const total = records.reduce((n, r) => n + r.images.length, 0)
const pad = (n: number) => String(n).padStart(2, '0')

type Open = {record: number; image: number; from: DOMRect | null}

export default function Archive() {
  const [index, setIndex] = useState(0)          // the record in front
  const [open, setOpen] = useState<Open | null>(null)
  const crateRef = useRef<HTMLDivElement>(null)
  const sleeveRefs = useRef<HTMLDivElement[]>([])
  const pos = useRef(0), target = useRef(0)
  const drag = useRef<{x: number; y: number; start: number; moved: boolean; id: number; hit: number} | null>(null)
  const reduced = useRef(false)

  /* The crate eases toward the chosen record; while dragging it follows the hand */
  useEffect(() => {
    reduced.current = prefersReducedMotion()
    let raf = 0
    const tick = () => {
      if (!drag.current) pos.current += (target.current - pos.current) * (reduced.current ? 1 : .16)
      sleeveRefs.current.forEach((el, i) => { if (el) place(el, i - pos.current) })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const go = useCallback((i: number) => {
    const n = Math.max(0, Math.min(records.length - 1, i)); target.current = n; setIndex(n)
  }, [])

  const openRecord = (r: number, image = 0, fromSheet = false) => {
    const el = sleeveRefs.current[r]
    setOpen({record: r, image, from: !fromSheet && el ? el.querySelector('.sleeve-face')!.getBoundingClientRect() : null})
  }

  /* Scratch: drag down or left to pull the next record forward */
  const onDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return
    const hit = (e.target as HTMLElement).closest('[data-i]') as HTMLElement | null
    drag.current = {x: e.clientX, y: e.clientY, start: pos.current, moved: false, id: e.pointerId, hit: hit ? +hit.dataset.i! : -1}
    crateRef.current?.setPointerCapture(e.pointerId)
  }
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current; if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.x, dy = e.clientY - d.y
    if (Math.hypot(dx, dy) > 6) d.moved = true
    pos.current = Math.max(-.35, Math.min(records.length - .65, d.start + (dy - dx) / 150))
  }
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current; if (!d || d.id !== e.pointerId) return
    drag.current = null
    if (!d.moved) {
      // a click: on the front record opens it, on one behind brings it forward
      if (d.hit < 0) return
      if (d.hit === index) openRecord(d.hit); else go(d.hit)
      return
    }
    go(Math.round(pos.current))
  }
  const wheelAcc = useRef(0)
  const onWheel = (e: React.WheelEvent) => {
    const dir = Math.sign(e.deltaY || e.deltaX)
    if ((dir > 0 && index === records.length - 1) || (dir < 0 && index === 0)) return
    wheelAcc.current += e.deltaY + e.deltaX
    if (Math.abs(wheelAcc.current) > 70) { go(index + Math.sign(wheelAcc.current)); wheelAcc.current = 0 }
  }
  const onKey = (e: React.KeyboardEvent) => {
    if (['ArrowRight', 'ArrowDown'].includes(e.key)) { e.preventDefault(); go(index + 1) }
    if (['ArrowLeft', 'ArrowUp'].includes(e.key)) { e.preventDefault(); go(index - 1) }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openRecord(index) }
  }

  const r = records[index]
  return <div className="archive site surface-black">
    <section className="arch-stage" aria-labelledby="arch-title">
      <div className="arch-paper" aria-hidden="true"/>
      <div className="arch-intro">
        <p className="arch-kicker">record shop</p>
        <h1 id="arch-title" className="arch-title">Archive</h1>
        <p className="t-lead arch-lead">Posters, band identities, lettering and characters, kept like a record shop.</p>
        <p className="arch-count">{pad(records.length)} records &nbsp;/&nbsp; {total} pieces</p>
      </div>

      <div className="arch-now" aria-live="polite">
        <p className="arch-now-n">{pad(index + 1)} <span>/ {pad(records.length)}</span></p>
        <h2 className="arch-now-title">{r.title}</h2>
        <p className="arch-now-cat">{r.category} &nbsp;/&nbsp; {r.images.length} {r.images.length === 1 ? 'piece' : 'pieces'}</p>
        <p className="arch-now-desc">{r.description}</p>
        <div className="arch-now-actions">
          <button type="button" className="arch-btn arch-btn-red" onClick={() => openRecord(index)}>Play this record</button>
          <a className="arch-btn" href="#every-piece" onClick={e => { e.preventDefault(); document.getElementById('every-piece')?.scrollIntoView({behavior: reduced.current ? 'auto' : 'smooth'}) }}>View all</a>
        </div>
      </div>

      <div ref={crateRef} className="crate" role="group" tabIndex={0}
        aria-label={`Record crate. ${r.title} is in front. Arrow keys flip, Enter opens.`}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={() => { drag.current = null; go(Math.round(pos.current)) }}
        onWheel={onWheel} onKeyDown={onKey}>
        <div className="crate-box" aria-hidden="true"><span>Bomyung Lee &nbsp;/&nbsp; graphic records</span></div>
        {records.map((rec, i) => <div key={rec.id} ref={el => { if (el) sleeveRefs.current[i] = el }} data-i={i}
          className={`sleeve ${i === index ? 'is-front' : ''} ${open?.record === i ? 'is-out' : ''}`} aria-hidden="true">
          <div className="sleeve-disc"><Disc title={rec.title}/></div>
          <div className="sleeve-face">
            <img src={thumb(rec.cover)} alt="" draggable={false} loading={i < 3 ? 'eager' : 'lazy'} decoding="async"/>
            <span className="sleeve-tab">{rec.title}</span>
          </div>
        </div>)}
        <p className="crate-hint">Scratch to flip &nbsp;/&nbsp; click to play</p>
      </div>
    </section>

    <section id="every-piece" className="sheet" aria-labelledby="sheet-title">
      <div className="sheet-head">
        <h2 id="sheet-title" className="t-title">Every piece</h2>
        <p className="t-lead sheet-lead">The whole crate on one contact sheet.</p>
      </div>
      {records.map((rec, ri) => <div key={rec.id} className="sheet-group">
        <div className="sheet-group-head">
          <h3 className="sheet-group-title">{rec.title}</h3>
          <p className="t-small t-quiet">{rec.category} &nbsp;/&nbsp; {rec.images.length}</p>
        </div>
        <ul className="sheet-grid">
          {rec.images.map((src, ii) => <li key={src}>
            <button type="button" className="sheet-item" onClick={() => openRecord(ri, ii, true)}
              aria-label={`Open ${rec.title}, piece ${ii + 1} of ${rec.images.length}`}>
              <img src={thumb(src)} alt="" loading="lazy" decoding="async"/>
            </button>
          </li>)}
        </ul>
      </div>)}
    </section>

    {open && <Player key={open.record} open={open} onClose={() => setOpen(null)}/>}
  </div>
}

/** A sleeve's place in the crate. d = 0 is the front record, d > 0 behind, d < 0 already flipped. */
function place(el: HTMLElement, d: number) {
  let t: string, o = 1, b = 1
  if (d < 0) {
    const k = Math.min(1, -d)
    t = `translate3d(0, ${k * 34}%, ${k * 120}px) rotateX(${-4 - k * 86}deg)`; o = 1 - k
  } else {
    const k = Math.min(d, 6)
    t = `translate3d(0, ${-k * 7.5}%, ${-k * 70}px) rotateX(${-4 + Math.min(k, 1) * 10}deg)`
    b = 1 - Math.min(k, 5) * .13; o = d > 5.5 ? 0 : 1
  }
  el.style.transform = t; el.style.opacity = String(o); el.style.filter = b < 1 ? `brightness(${b.toFixed(3)})` : ''
  el.style.zIndex = String(d < 0 ? 300 : 100 - Math.round(d * 10))
}

function Disc({title}: {title: string}) {
  return <div className="disc">
    <div className="disc-grooves"/>
    <div className="disc-label"><span>{title}</span></div>
    <div className="disc-shine"/>
  </div>
}

/**
 * The record, played: its sleeve comes forward and shows one piece at a time; the vinyl slides
 * out beside it. Scratch the vinyl (or use the arrows) to move through the pieces.
 */
function Player({open, onClose}: {open: Open; onClose: () => void}) {
  const rec = records[open.record]
  const [i, setI] = useState(open.image)
  const [flash, setFlash] = useState(0)
  const frameRef = useRef<HTMLDivElement>(null)
  const discRef = useRef<HTMLDivElement>(null)
  const spinRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const closing = useRef(false)
  const n = rec.images.length
  const step = useCallback((dir: number) => { setI(v => (v + dir + n) % n); setFlash(f => f + 1) }, [n])
  const reduced = prefersReducedMotion()

  /* Coming forward: the sleeve flies from its place in the crate, then the vinyl slides out */
  useLayoutEffect(() => {
    const frame = frameRef.current, disc = discRef.current
    closeRef.current?.focus({preventScroll: true})
    document.body.style.overflow = 'hidden'
    if (!frame || !disc || reduced) return
    const to = frame.getBoundingClientRect(), from = open.from
    if (from) {
      const s = from.width / to.width
      frame.animate([{transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${s})`}, {transform: 'none'}],
        {duration: 500, easing: 'cubic-bezier(.2,0,0,1)'})
    } else frame.animate([{opacity: 0, transform: 'scale(.92)'}, {opacity: 1, transform: 'none'}], {duration: 375, easing: 'cubic-bezier(.2,0,0,1)'})
    disc.animate([{transform: 'translateX(-52%) rotate(0deg)'}, {transform: 'none'}], {duration: 625, delay: 250, easing: 'cubic-bezier(.2,0,0,1)', fill: 'backwards'})
    return () => { document.body.style.overflow = '' }
  }, [open, reduced])

  const close = useCallback(() => {
    if (closing.current) return
    closing.current = true
    const frame = frameRef.current, disc = discRef.current, from = open.from
    if (!frame || !disc || reduced) { document.body.style.overflow = ''; onClose(); return }
    disc.animate([{transform: 'none'}, {transform: 'translateX(-52%)'}], {duration: 250, easing: 'cubic-bezier(.2,0,0,1)', fill: 'forwards'})
    const to = frame.getBoundingClientRect()
    const anim = from
      ? frame.animate([{transform: 'none'}, {transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`}], {duration: 375, delay: 125, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards'})
      : frame.animate([{opacity: 1}, {opacity: 0, transform: 'scale(.94)'}], {duration: 250, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards'})
    anim.onfinish = () => { document.body.style.overflow = ''; onClose() }
  }, [open, onClose, reduced])

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [close, step])

  /* The vinyl turns slowly by itself; scratching it turns it by hand, and every sixth of a turn
     moves one piece forward or back */
  useEffect(() => {
    const disc = discRef.current, spin = spinRef.current
    if (!disc || !spin) return
    let a = 0, raf = 0, last = performance.now(), held: {id: number; prev: number; acc: number} | null = null
    const angle = (e: PointerEvent) => { const r = disc.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) }
    const down = (e: PointerEvent) => { held = {id: e.pointerId, prev: angle(e), acc: 0}; disc.setPointerCapture(e.pointerId); disc.classList.add('is-held') }
    const move = (e: PointerEvent) => {
      if (!held || held.id !== e.pointerId) return
      const now = angle(e); let d = now - held.prev
      if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2
      held.prev = now; a += d; held.acc += d
      const stepA = Math.PI / 3
      while (held.acc > stepA) { step(1); held.acc -= stepA }
      while (held.acc < -stepA) { step(-1); held.acc += stepA }
    }
    const up = (e: PointerEvent) => { if (held && held.id === e.pointerId) { held = null; disc.classList.remove('is-held') } }
    const tick = (t: number) => {
      const dt = Math.min(.05, (t - last) / 1000); last = t
      if (!held && !reduced) a += dt * 1.1
      spin.style.transform = `rotate(${a}rad)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    disc.addEventListener('pointerdown', down); disc.addEventListener('pointermove', move)
    disc.addEventListener('pointerup', up); disc.addEventListener('pointercancel', up)
    return () => { cancelAnimationFrame(raf); disc.removeEventListener('pointerdown', down); disc.removeEventListener('pointermove', move); disc.removeEventListener('pointerup', up); disc.removeEventListener('pointercancel', up) }
  }, [step, reduced])

  /* Swipe on the sleeve itself, for touch */
  const swipe = useRef<{x: number; id: number} | null>(null)

  return <div className="player" role="dialog" aria-modal="true" aria-label={`${rec.title}, piece ${i + 1} of ${n}`}
    onClick={e => { if (e.target === e.currentTarget) close() }}>
    <div className="player-paper" aria-hidden="true" onClick={close}/>
    <button ref={closeRef} type="button" className="player-close" onClick={close}>Back to the crate</button>

    <div className="player-deck">
      <div ref={discRef} className="player-disc" aria-label="Scratch to move through the pieces" role="img">
        <div ref={spinRef} className="player-spin"><Disc title={rec.title}/></div>
      </div>
      <div ref={frameRef} className="player-frame"
        onPointerDown={e => { swipe.current = {x: e.clientX, id: e.pointerId} }}
        onPointerUp={e => { const s = swipe.current; swipe.current = null; if (s && Math.abs(e.clientX - s.x) > 50) step(e.clientX < s.x ? 1 : -1) }}>
        <img key={i} src={rec.images[i]} alt={`${rec.title}, piece ${i + 1} of ${n}`} className={flash ? 'is-new' : ''} decoding="async"/>
        <span key={`f${flash}`} className={flash ? 'player-static' : ''} aria-hidden="true"/>
      </div>
    </div>

    <div className="player-info">
      <p className="player-n">{pad(i + 1)} <span>/ {pad(n)}</span></p>
      <h2 className="player-title">{rec.title}</h2>
      <p className="player-cat">{rec.category}</p>
      <p className="player-desc">{rec.description}</p>
      <div className="player-nav">
        <button type="button" className="arch-btn" onClick={() => step(-1)} aria-label="Previous piece">Prev</button>
        <button type="button" className="arch-btn" onClick={() => step(1)} aria-label="Next piece">Next</button>
      </div>
      <p className="player-hint">Scratch the record to flip &nbsp;/&nbsp; click outside to put it back</p>
    </div>
  </div>
}
