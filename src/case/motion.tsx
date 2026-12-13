import {useEffect, useRef, useState} from 'react'
import type {RefObject} from 'react'
import {beats, prefersReducedMotion} from '../system/motion'

/**
 * Case study motion. Each effect plays once, when its element first comes into view,
 * and only on parts that carry the story: section words, numbers, the idea steps and images.
 * Body text never moves. Nothing hides unless scripting and motion are both available
 * (the `motion-ok` class on <html>), so content is always readable without them.
 */

let armed = false
export function armMotion() {
  if (armed || typeof window === 'undefined') return
  armed = true
  if (!prefersReducedMotion() && 'IntersectionObserver' in window) document.documentElement.classList.add('motion-ok')
}

/** Adds `is-in` to the element the first time a quarter of it is visible. */
export function useInView<T extends HTMLElement>(threshold = 0.25): [RefObject<T>, boolean] {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    armMotion()
    const el = ref.current
    if (!el) return
    if (!document.documentElement.classList.contains('motion-ok')) { setInView(true); return }
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { setInView(true); io.disconnect() }
    }, {threshold, rootMargin: '0px 0px -8% 0px'})
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref as RefObject<T>, inView]
}

/** Counts a number up over one beat when it comes into view. "15–40" counts both ends. */
export function CountUp({value}: {value: string}) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.6)
  const parts = value.split(/(\d+)/)
  const targets = parts.map(p => (/^\d+$/.test(p) ? Number(p) : null))
  const [t, setT] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (!document.documentElement.classList.contains('motion-ok')) { setT(1); return }
    let raf = 0
    const start = performance.now(), dur = beats.one * 1000 * 2
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / dur)
      setT(1 - Math.pow(1 - k, 3))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView])
  return <span ref={ref} aria-label={value}>
    <span aria-hidden="true">{parts.map((p, i) => targets[i] === null ? p : String(Math.round((targets[i] as number) * t)))}</span>
  </span>
}

/** A thin red line under the header: how far through the case study the reader is. */
export function Playhead() {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const k = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (bar.current) bar.current.style.transform = `scaleX(${k})`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, {passive: true})
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])
  return <div className="case-playhead" aria-hidden="true"><div ref={bar}/></div>
}
