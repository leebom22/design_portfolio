import {useEffect, useRef, useState} from 'react'
import {Link, useLocation} from 'react-router-dom'
import {nav, sectionFor, surfaceFor} from './routes'
import {useSound} from './sound'
import Star from './Star'

/**
 * One header for every page. It takes the colours of the page it sits on,
 * marks the current section with the star, and on phones opens a full-screen menu.
 */
export default function Header() {
  const {pathname} = useLocation()
  const surface = surfaceFor(pathname)
  const current = sectionFor(pathname)
  const {on, toggle} = useSound()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const firstLink = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8)
    update()
    window.addEventListener('scroll', update, {passive: true})
    return () => window.removeEventListener('scroll', update)
  }, [])

  // Close the phone menu on navigation
  useEffect(() => { setOpen(false) }, [pathname])

  // Phone menu: lock the page behind it, Escape closes, focus moves in and back out
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    firstLink.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      menuButton.current?.focus()
    }
  }, [open])

  const soundButton = (pathname === '/' || pathname === '/work') &&
    <button type="button" className="hd-sound t-small" aria-pressed={on} onClick={toggle}>
      <span className="hd-sound-bars" aria-hidden="true"><i/><i/><i/></span>
      {on ? 'Sound on' : 'Sound off'}
    </button>

  return <header className={`hd surface-${open ? "black" : surface} ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
    <Link to="/" className="hd-brand" aria-label="Bomyung Lee, home">Bomyung Lee</Link>

    <nav className="hd-nav" aria-label="Main">
      {nav.map(n => <Link key={n.to} to={n.to} className="hd-link t-small" aria-current={current === n.to ? 'page' : undefined}>
        {current === n.to && <Star size={10} className="hd-star"/>}{n.label}
      </Link>)}
      {soundButton}
    </nav>

    <div className="hd-phone">
      {soundButton}
      <button ref={menuButton} type="button" className="hd-menu-btn t-small" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen(v => !v)}>
        {open ? 'Close' : 'Menu'}
      </button>
    </div>

    {open && <div id="phone-menu" className="hd-sheet surface-black has-grain" role="dialog" aria-modal="true" aria-label="Menu">
      <nav aria-label="Main">
        <Link ref={firstLink} to="/" className="hd-sheet-link t-lead">Home</Link>
        {nav.map(n => <Link key={n.to} to={n.to} className="hd-sheet-link t-lead" aria-current={current === n.to ? 'page' : undefined}>
          {n.label}{current === n.to && <Star size={14} className="hd-star"/>}
        </Link>)}
      </nav>
      <p className="t-small t-quiet hd-sheet-foot">blee38@uw.edu</p>
    </div>}
  </header>
}
