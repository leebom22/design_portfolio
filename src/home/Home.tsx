import {useLayoutEffect} from 'react'
import Setlist from './Setlist'
import Hero from './Hero'
import Marquee from './Marquee'
import './home.css'

/**
 * Home: the hero, the ticker of what I do, then the setlist. /work opens the same page at the setlist.
 */
export default function Home({toSetlist = false}: {toSetlist?: boolean}) {
  useLayoutEffect(() => {
    if (toSetlist) document.getElementById('setlist')?.scrollIntoView({behavior: 'instant' as ScrollBehavior, block: 'start'})
  }, [toSetlist])

  return <div className="home site surface-black">
    <Hero/>
    <Marquee/>
    <Setlist/>
  </div>
}
