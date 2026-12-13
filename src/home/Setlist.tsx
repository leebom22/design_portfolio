import {useEffect, useRef, useState} from 'react'
import {Link} from 'react-router-dom'
import {work} from '../content/work'
import type {Cover} from '../content/work'
import {BrandPoster} from '../case/parts'
import {useInView} from '../case/motion'
import './setlist.css'

/**
 * The setlist: every project as one row, like the dates on a tour poster.
 * Side A are the case studies, side B the shorter pages. On a mouse, the hovered row turns red
 * and its cover follows the pointer; on touch screens each row carries a small cover instead.
 * Rows print in on the 1/16 beat the first time the list is reached.
 */
function CoverArt({cover}: {cover: Cover}) {
  if (cover.kind === 'image') return <img src={cover.src} alt="" loading="lazy" decoding="async"
    className={cover.fit === 'contain' ? `is-logo on-${cover.bg ?? 'white'}` : undefined}/>
  return <BrandPoster lines={cover.lines} bg={cover.bg} ink={cover.ink} accent={cover.accent}/>
}

export default function Setlist() {
  const [active, setActive] = useState<number | null>(null)
  const [listRef, inView] = useInView<HTMLDivElement>(0.15)
  const floatRef = useRef<HTMLDivElement>(null)
  const target = useRef({x: 0, y: 0})
  const pos = useRef({x: 0, y: 0})

  // The floating cover eases toward the pointer, so it trails a little behind like a held note
  useEffect(() => {
    if (active === null) return
    let raf = 0
    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.18
      pos.current.y += (target.current.y - pos.current.y) * 0.18
      if (floatRef.current) floatRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active])

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    target.current = {x: e.clientX + 24, y: e.clientY - 120}
  }
  const enter = (i: number, e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    if (active === null) pos.current = {x: e.clientX + 24, y: e.clientY - 120}
    target.current = {x: e.clientX + 24, y: e.clientY - 120}
    setActive(i)
  }

  const rows = (side: 'A' | 'B') => work.map((w, i) => ({w, i})).filter(({w}) => w.side === side)

  return <section id="setlist" className="setlist surface-black has-grain" aria-labelledby="setlist-h">
    <div className="setlist-inner">
      <div className="setlist-head">
        <h2 id="setlist-h" className="t-title">Work</h2>
        <p className="t-lead setlist-intro">Six projects across research, interface design and making.</p>
      </div>

      <div ref={listRef} className={`setlist-sides ${inView ? 'is-in' : ''}`} onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
        {(['A', 'B'] as const).map(side => <div key={side} className={`setlist-side side-${side}`}>
          <h3 className="t-small t-quiet setlist-side-name">{side === 'A' ? 'Side A, case studies' : 'Side B, more work'}</h3>
          <ol className="setlist-rows">
            {rows(side).map(({w, i}, n) => <li key={w.to} style={{['--n' as string]: n + (side === 'B' ? 3 : 0)}}>
              <Link to={w.to} className={`setlist-row ${active === i ? 'is-hot' : ''}`}
                onPointerEnter={e => enter(i, e)} onFocus={() => setActive(null)}>
                <span className="setlist-print">
                  <span className={side === 'A' ? 't-mark setlist-name' : 't-lead setlist-name'}>{w.name}</span>
                  <span className="t-body setlist-line">{w.line}</span>
                  <span className="t-small setlist-meta">{w.discipline}{w.role && <><br/><span className="setlist-role">{w.role}</span></>}</span>
                  <span className="setlist-thumb" aria-hidden="true"><CoverArt cover={w.cover}/></span>
                </span>
              </Link>
            </li>)}
          </ol>
        </div>)}
      </div>
    </div>

    <div ref={floatRef} className={`setlist-float ${active !== null ? 'is-on' : ''}`} aria-hidden="true">
      {active !== null && <div key={active} className="setlist-float-art"
        style={work[active].cover.kind === 'image' ? {aspectRatio: work[active].cover.ratio || '4 / 3', width: `${(work[active].cover.scale ?? 1) * 100}%`} : {aspectRatio: '4 / 3'}}><CoverArt cover={work[active].cover}/></div>}
    </div>
  </section>
}
