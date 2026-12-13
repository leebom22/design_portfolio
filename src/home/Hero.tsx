import {useEffect, useRef, useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import {nav} from '../shell/routes'
import {useSound} from '../shell/sound'
import {BEAT, prefersReducedMotion} from '../system/motion'
import type {BassScene} from './bass/scene'
import {playString} from './bass/audio'
import './hero.css'

/**
 * Hero, built like a gig poster on creased black paper.
 * Her red Jazz Bass lies across the sheet; its four strings are the four pages (low E to G:
 * Work, Archive, About, Contact). The name carries an echo that rings when a string is plucked.
 * A red reticle follows the pointer and locks onto a string. Film grain, dust and scratches
 * sit over everything. The links work without the 3D.
 */
const NOTES = ['E', 'A', 'D', 'G']

/** A four-point sparkle, as on the reference posters */
function Sparkle({className}: {className: string}) {
  return <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
    <path d="M50 0 C53 34 66 47 100 50 C66 53 53 66 50 100 C47 66 34 53 0 50 C34 47 47 34 50 0 Z"/>
  </svg>
}

function Word({text, className}: {text: string; className: string}) {
  return <span className={`hero-word ${className}`} aria-hidden="true">
    <span className="hero-echo hero-echo-2">{text}</span>
    <span className="hero-echo hero-echo-1">{text}</span>
    <span className="hero-crisp">{text}</span>
  </span>
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const leadersRef = useRef<SVGSVGElement>(null)
  const nameRef = useRef<HTMLHeadingElement>(null)
  const reticleRef = useRef<HTMLDivElement>(null)
  const readoutRef = useRef<HTMLSpanElement>(null)
  const rowRefs = useRef<HTMLAnchorElement[]>([])
  const bassRef = useRef<BassScene | null>(null)
  const hotRef = useRef(-1)
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')
  const [hot, setHot] = useState(-1)
  const navigate = useNavigate()
  const {on: soundOn} = useSound()
  const soundRef = useRef(soundOn); soundRef.current = soundOn
  const leaving = useRef(false)

  const go = (i: number) => {
    if (leaving.current) return
    leaving.current = true
    window.setTimeout(() => { leaving.current = false; navigate(nav[i].to) }, prefersReducedMotion() ? 0 : BEAT * 1000)
  }
  /** The echo behind the name rings out with the string */
  const ring = () => {
    const el = nameRef.current; if (!el || prefersReducedMotion()) return
    el.classList.remove('is-ringing'); void el.offsetWidth; el.classList.add('is-ringing')
  }
  const hover = (i: number) => { hotRef.current = i; setHot(i) }

  useEffect(() => {
    let cancelled = false
    const stage = stageRef.current, leaders = leadersRef.current
    if (!stage || !leaders) return
    import('./bass/scene').then(({createBassScene}) => createBassScene(stage, {
      leaders,
      getRows: () => rowRefs.current,
      reduced: prefersReducedMotion(),
      onHover: hover,
      onPick: go,
      onPluck: (i, force, chosen) => { if (soundRef.current) playString(i, force, chosen); if (chosen || force > .04) ring() },
    })).then(scene => {
      if (cancelled) { scene.dispose(); return }
      bassRef.current = scene; setState('ready')
    }).catch(() => { if (!cancelled) setState('failed') })
    return () => { cancelled = true; bassRef.current?.dispose(); bassRef.current = null }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* Reticle: trails the pointer, rests over the bass when the pointer is away */
  useEffect(() => {
    const hero = heroRef.current, ret = reticleRef.current, out = readoutRef.current
    if (!hero || !ret || !out) return
    const reduced = prefersReducedMotion()
    let raf = 0, inside = false, tx = 0, ty = 0, x = 0, y = 0, lastLabel = ''
    const rest = () => { const r = hero.getBoundingClientRect(); return [r.width * .5, r.height * .64] }
    ;[x, y] = rest(); [tx, ty] = [x, y]
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = hero.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; inside = true
      hero.classList.add('has-reticle')
    }
    const leave = () => { inside = false; hero.classList.remove('has-reticle') }
    const tick = (now: number) => {
      if (!inside) { const [rx, ry] = rest(); tx = rx + Math.sin(now / 2400) * 18; ty = ry + Math.cos(now / 3100) * 10 }
      const k = reduced ? 1 : inside ? .35 : .05
      x += (tx - x) * k; y += (ty - y) * k
      ret.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
      const h = hotRef.current
      const label = h >= 0 ? `${NOTES[h]} / ${nav[h].label}` : `x.${String(Math.round(x)).padStart(4, '0')}  y.${String(Math.round(y)).padStart(4, '0')}`
      if (label !== lastLabel) { out.textContent = label; lastLabel = label }
      ret.classList.toggle('is-locked', h >= 0)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    hero.addEventListener('pointermove', move); hero.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(raf); hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', leave) }
  }, [])

  const choose = (i: number) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    if (bassRef.current) bassRef.current.pluck(i)
    else { if (soundRef.current) playString(i, .12, true); ring() }
    go(i)
  }

  return <section ref={heroRef} className={`hero is-${state}`} aria-label="Introduction">
    <svg className="hero-defs" aria-hidden="true" focusable="false">
      <filter id="hero-smear" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="18 3"/></filter>
    </svg>
    <div className="hero-paper" aria-hidden="true"/>
    <div className="hero-dots" aria-hidden="true"/>

    <h1 ref={nameRef} className="hero-name" aria-label="Bomyung Lee">
      <Word text="Bomyung" className="hero-w1"/>
      <Word text="Lee" className="hero-w2"/>
    </h1>

    <div ref={stageRef} className="hero-stage" aria-hidden="true"/>
    <svg ref={leadersRef} className="hero-leaders" aria-hidden="true"/>

    <div className="hero-print">
      <p className="hero-role">product designer</p>
      <p className="hero-line">Multidisciplinary, human-centered designer who combines <b>analytical thinking</b>, <b>visual storytelling</b> and <b>technical execution</b> to transform complex problems into meaningful solutions.</p>
      <p className="hero-note-tr">Talks to people first.<br/>Leads the team.<br/>Builds the thing.</p>
      <p className="hero-side hero-side-l" aria-hidden="true">Research &nbsp;/&nbsp; Interfaces &nbsp;/&nbsp; Identity &nbsp;/&nbsp; Hardware</p>
      <p className="hero-side hero-side-r" aria-hidden="true">Draws. Codes. Solders.</p>
      <Sparkle className="hero-spark hero-spark-1"/>
      <Sparkle className="hero-spark hero-spark-2"/>
      <Sparkle className="hero-spark hero-spark-3"/>

      <nav className="hero-index" aria-label="Pages">
        <p className="hero-index-cap">{state === 'failed' ? 'Choose a page' : 'Pluck a string'}</p>
        <ol>
          {nav.map((n, i) => <li key={n.to}>
            <Link ref={el => { if (el) rowRefs.current[i] = el }} to={n.to} onClick={choose(i)}
              className={`hero-row ${hot === i ? 'is-hot' : ''}`}>
              <span className="hero-row-name">{n.label}</span>
              <span className="hero-row-note" aria-hidden="true">{NOTES[i]}</span>
            </Link>
          </li>)}
        </ol>
      </nav>
    </div>

    <div ref={reticleRef} className="hero-reticle" aria-hidden="true">
      <svg viewBox="-80 -80 160 160">
        <circle r="46"/><circle r="30" className="thin"/>
        <path d="M-78 0H-12M12 0H78M0 -78V-12M0 12V78"/>
        <circle r="2.5" className="dot"/>
      </svg>
      <span ref={readoutRef} className="hero-readout"/>
    </div>

    <div className="hero-film" aria-hidden="true"><i className="hero-scratch"/><i className="hero-scratch hero-scratch-2"/></div>
  </section>
}
