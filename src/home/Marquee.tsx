import {Fragment, useEffect, useRef} from 'react'
import './marquee.css'

/**
 * The ticker between the hero and the setlist: what I do, on an endless loop.
 * It runs to the left, speeds up with the scroll and turns round when you scroll back up,
 * and stops while the pointer rests on it. With reduced motion it stands still.
 */
const ITEMS = ['Visual/Graphic Design', 'UX/UI Design', 'Computer Programming', 'User-Centered Design', 'User Research', 'Physical Computing']
const BASE = 300       // px a second at rest
const KICK = 0.35      // how much scroll speed adds
const KICK_MAX = 1400  // px a second, at most

export default function Marquee() {
  const track = useRef<HTMLDivElement>(null)
  const group = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = track.current, first = group.current
    if (!el || !first || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let width = first.offsetWidth
    const ro = new ResizeObserver(() => { width = first.offsetWidth })
    ro.observe(first)

    let x = 0, dir = -1, kick = 0, mul = 1, hover = false, raf = 0, last = 0, lastY = window.scrollY
    const frame = (t: number) => {
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0
      last = t
      const dy = window.scrollY - lastY
      lastY = window.scrollY
      if (dy > 0) dir = -1
      else if (dy < 0) dir = 1
      const v = dt ? Math.abs(dy) / dt : 0
      kick += (Math.min(v * KICK, KICK_MAX) - kick) * 0.12
      mul += ((hover ? 0 : 1) - mul) * 0.08
      x += dir * (BASE + kick) * mul * dt
      if (width) { while (x <= -width) x += width; while (x > 0) x -= width }
      el.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`
      raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !raf) { last = 0; lastY = window.scrollY; raf = requestAnimationFrame(frame) }
      else if (!e.isIntersecting && raf) { cancelAnimationFrame(raf); raf = 0 }
    })
    io.observe(el)
    const enter = () => { hover = true }, leave = () => { hover = false }
    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); el.removeEventListener('pointerenter', enter); el.removeEventListener('pointerleave', leave) }
  }, [])

  return <section className="marquee" aria-label="What I do">
    <p className="visually-hidden">{ITEMS.join(', ')}</p>
    <div className="marquee-track" ref={track} aria-hidden="true">
      {[0, 1].map(k => <span key={k} ref={k === 0 ? group : undefined} className="marquee-group">
        {ITEMS.map(item => <Fragment key={item}><span className="marquee-item">{item}</span><span className="marquee-sep">/</span></Fragment>)}
      </span>)}
    </div>
  </section>
}
