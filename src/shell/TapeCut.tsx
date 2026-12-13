import {useLayoutEffect, useRef, useState} from 'react'
import {useLocation} from 'react-router-dom'
import {prefersReducedMotion} from '../system/motion'

/**
 * Page change as a tape cut: the new page is already in place, a burst of static
 * covers the first frames and clears on the 1/8 beat. No fade, no slide.
 * Runs in a layout effect so the static is in the very first frame the new page paints.
 */
export default function TapeCut() {
  const {pathname} = useLocation()
  const first = useRef(true)
  const [cut, setCut] = useState(0)

  useLayoutEffect(() => {
    if (pathname !== '/work') window.scrollTo({top: 0, left: 0, behavior: 'instant' as ScrollBehavior})
    if (first.current) { first.current = false; return }
    if (prefersReducedMotion()) return
    setCut(c => c + 1)
    document.documentElement.classList.add('is-cutting')
    const t = window.setTimeout(() => document.documentElement.classList.remove('is-cutting'), 250)
    return () => { window.clearTimeout(t); document.documentElement.classList.remove('is-cutting') }
  }, [pathname])

  return cut > 0 ? <div key={cut} className="tape-cut" aria-hidden="true"/> : null
}
