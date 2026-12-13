import {useEffect, useRef, useState} from 'react'
import {prefersReducedMotion} from '../system/motion'
import './contact.css'

/**
 * Contact: a backstage pass hangs on a red lanyard. Grab it and it swings; let go and it settles.
 * Click it to turn it over: the front says who she is, the back is how to reach her.
 * Every way to reach her is also listed plainly beside it.
 */
const SCHOOL = 'blee38@uw.edu'
const PERSONAL = 'bomykor@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/bomyung-lee-60a48b256'
const INSTAGRAM = 'https://www.instagram.com/cherrybombom_23/'

const ways = [
  {label: 'School email', value: SCHOOL, href: `mailto:${SCHOOL}`, copy: SCHOOL},
  {label: 'Personal email', value: PERSONAL, href: `mailto:${PERSONAL}`, copy: PERSONAL},
  {label: 'Instagram', value: '@cherrybombom_23', href: INSTAGRAM},
  {label: 'LinkedIn', value: 'bomyung-lee', href: LINKEDIN},
]

/** Bars for the pass's barcode, drawn from her email so it is the same every time */
const bars = Array.from(SCHOOL + PERSONAL).map(ch => 1 + (ch.charCodeAt(0) % 4))

export default function Contact() {
  const [copied, setCopied] = useState<string | null>(null)
  const [flipped, setFlipped] = useState(false)
  const rigRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  const copy = async (text: string) => {
    try { await navigator.clipboard.writeText(text); setCopied(text); window.setTimeout(() => setCopied(null), 2000) } catch { /* the link still works */ }
  }

  /* The pass swings like a pendulum from a point above the page */
  useEffect(() => {
    const rig = rigRef.current, card = cardRef.current
    if (!rig || !card) return
    const reduced = prefersReducedMotion()
    let a = reduced ? 0 : window.innerWidth < 900 ? .12 : .32, w = 0, raf = 0, last = performance.now()
    let drag: {id: number; x: number; y: number; moved: boolean} | null = null
    let px = 0, pvx = 0
    const pivot = () => { const r = rig.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top} }
    const down = (e: PointerEvent) => { drag = {id: e.pointerId, x: e.clientX, y: e.clientY, moved: false}; card.setPointerCapture(e.pointerId); rig.classList.add('is-held') }
    const move = (e: PointerEvent) => {
      if (drag && e.pointerId === drag.id) {
        if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 5) drag.moved = true
        const p = pivot(); const target = Math.atan2(e.clientX - p.x, Math.max(80, e.clientY - p.y))
        w = (target - a) * .5; a = target
        return
      }
      // a passing pointer nudges the pass, as air would
      if (e.pointerType === 'mouse' && !reduced) { pvx = e.clientX - px; px = e.clientX; const r = card.getBoundingClientRect()
        if (e.clientY > r.top - 60 && e.clientY < r.bottom + 60 && Math.abs(e.clientX - (r.left + r.width / 2)) < r.width) w += pvx * .00035 }
    }
    const up = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return
      const wasClick = !drag.moved; drag = null; rig.classList.remove('is-held')
      if (wasClick) { setFlipped(f => !f); if (!reduced) w += .05 }
    }
    const tick = (t: number) => {
      const dt = Math.min(.033, (t - last) / 1000); last = t
      if (!drag && !reduced) { w += -9.5 * Math.sin(a) * dt; w *= Math.pow(.35, dt); a += w * dt * 6 }
      else if (reduced && !drag) a = 0
      rig.style.transform = `rotate(${a}rad)`
      card.style.setProperty('--tilt', String(a))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    card.addEventListener('pointerdown', down); window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up)
    return () => { cancelAnimationFrame(raf); card.removeEventListener('pointerdown', down); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up) }
  }, [])

  return <div className="ct site surface-black">
    <div className="ct-paper" aria-hidden="true"/>
    <section className="ct-inner" aria-labelledby="ct-h">
      <div className="ct-copy">
        <p className="ct-kicker">let’s talk</p>
        <h1 id="ct-h" className="ct-title"><span className="ct-echo" aria-hidden="true">Contact</span><span>Contact</span></h1>
        <p className="ct-lead">Looking for product, UX/UI and visual design roles. Here is your pass.</p>
        <ul className="ct-ways">
          {ways.map(w => <li key={w.label}>
            <span className="ct-way-label">{w.label}</span>
            <a className="ct-way-value" href={w.href} target={w.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{w.value}</a>
            {w.copy && <button type="button" className="ct-copy-btn" onClick={() => copy(w.copy!)} aria-label={`Copy ${w.label.toLowerCase()}`}>{copied === w.copy ? 'Copied' : 'Copy'}</button>}
          </li>)}
        </ul>
        <a className="ct-btn ct-btn-red" href="Bomyung-Lee-Resume.pdf" target="_blank" rel="noreferrer">Resume (PDF)</a>
        <p className="ct-live" role="status" aria-live="polite">{copied ? `${copied} copied.` : ''}</p>
      </div>

      <div className="ct-stage">
        <div ref={rigRef} className="ct-rig">
          <div className="ct-strap" aria-hidden="true"><span>Bomyung Lee ✶ Product designer ✶ Bomyung Lee ✶ Product designer ✶ Bomyung Lee ✶ Product designer ✶</span></div>
          <div className="ct-clip" aria-hidden="true"/>
          <div ref={cardRef} className={`ct-pass ${flipped ? 'is-flipped' : ''}`} role="button" tabIndex={0}
            aria-label={flipped ? 'Backstage pass, back: contact details. Press to turn over.' : 'Backstage pass, front. Press to turn over.'}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped(f => !f) } }}>
            <div className="ct-face ct-front">
              <div className="ct-band"><span>All access</span><span className="ct-band-n">No. 2027</span></div>
              <div className="ct-photo"><img src="about/halftone.webp" alt="" draggable={false}/></div>
              <p className="ct-name">Bomyung Lee</p>
              <p className="ct-role">product designer</p>
              <p className="ct-meta">Research &nbsp;/&nbsp; Interfaces &nbsp;/&nbsp; Identity &nbsp;/&nbsp; Hardware</p>
              <div className="ct-barcode" aria-hidden="true">{bars.map((b, i) => <i key={i} style={{width: `${b}px`}}/>)}</div>
              <span className="ct-sheen" aria-hidden="true"/>
            </div>
            <div className="ct-face ct-back">
              <div className="ct-band ct-band-back"><span>Backstage</span><span className="ct-band-n">Say hi</span></div>
              <dl className="ct-back-list">
                <div><dt>School</dt><dd>{SCHOOL}</dd></div>
                <div><dt>Personal</dt><dd>{PERSONAL}</dd></div>
                <div><dt>Instagram</dt><dd>@cherrybombom_23</dd></div>
                <div><dt>LinkedIn</dt><dd>bomyung-lee</dd></div>
              </dl>
              <p className="ct-back-note">Talks to people first. Leads the team. Builds the thing.</p>
              <span className="ct-sheen" aria-hidden="true"/>
            </div>
          </div>
        </div>
        <p className="ct-hint">Grab the pass to swing it &nbsp;/&nbsp; click to turn it over</p>
      </div>
    </section>
  </div>
}
