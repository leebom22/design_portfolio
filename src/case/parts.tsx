import {useState} from 'react'
import type {ReactNode} from 'react'
import {Link} from 'react-router-dom'
import {CountUp, Playhead, useInView} from './motion'
import {Icon} from './icons'
import Star from '../shell/Star'
import './case.css'

/**
 * The parts every case study is built from. Pages compose these and nothing else,
 * so every case study shares one grid, one type scale, one set of symbols and one rhythm.
 *
 * Shape of a case study:
 *   header (poster title) → story band (four beats, black) → numbered sections (white)
 *   → ending band (result and what I gained, black) → next track.
 * The black bands use the same creased paper as the home page, so the case studies
 * belong to the same poster series as the rest of the site.
 */

/** Reveal helper: adds is-in once, then the part's own CSS plays its motion. */
function useReveal<T extends HTMLElement>(threshold = 0.3) { return useInView<T>(threshold) }

export function CasePage({children}: {children: ReactNode}) {
  return <article className="case site surface-white">
    <Playhead/>
    {children}
  </article>
}

/* ---------------------------------------------------------------- Header */

type Fact = {label: string; value: ReactNode}
type HeadLink = {href: string; label: string}
type Badges = {images: {src: string; alt: string}[]; caption: ReactNode}
export function CaseHeader({kicker, title, summary, facts, links = [], badges}: {kicker: string; title: string; summary: string; facts: Fact[]; links?: HeadLink[]; badges?: Badges}) {
  return <header className="case-head">
    <Link to="/work" className="case-back">All work</Link>
    <p className="case-kicker">{kicker}</p>
    <h1 className="case-title" style={{['--len' as string]: Math.max(...title.split(' ').map(w => w.length))}}><span className="case-title-echo" aria-hidden="true">{title}</span><span className="case-title-text stamp">{title}</span></h1>
    <p className="case-summary">{summary}</p>
    <dl className="case-facts">
      {facts.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
    </dl>
    {links.length > 0 && <div className="case-head-links">
      {links.map((l, i) => <a key={l.href} className={`case-btn ${i === 0 ? 'case-btn-red' : ''}`} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>)}
    </div>}
    {badges && <figure className="case-badges">
      <div>{badges.images.map(b => <img key={b.src} src={b.src} alt={b.alt} width={96} height={96} loading="lazy"/>)}</div>
      <figcaption>{badges.caption}</figcaption>
    </figure>}
  </header>
}

/** Marks what I did myself, in red. */
export const Mine = ({children}: {children: ReactNode}) => <span className="case-mine">{children}</span>

/* ---------------------------------------------------------------- Story band */

type Beat = {icon: string; label: string; text: ReactNode; href: string}
/** The whole story in four beats, on a black poster band. Each beat jumps to its section. */
export function Story({beats}: {beats: Beat[]}) {
  const [ref, inView] = useReveal<HTMLElement>(0.25)
  return <section ref={ref} className={`case-band case-story ${inView ? 'is-in' : ''}`} aria-label="The story in short">
    <div className="case-band-inner">
      <p className="case-band-kicker">the story in short</p>
      <ol className="case-beats">
        {beats.map((b, i) => <li key={b.label} style={{['--i' as string]: i}}>
          <button type="button" onClick={() => document.querySelector(b.href)?.scrollIntoView({behavior: 'smooth', block: 'start'})}>
            <span className="case-beat-n">0{i + 1}</span>
            <Icon name={b.icon} size={40} className="case-beat-icon"/>
            <span className="case-beat-label">{b.label}</span>
            <span className="case-beat-text">{b.text}</span>
          </button>
        </li>)}
      </ol>
    </div>
  </section>
}

/* ---------------------------------------------------------------- Sections */

/** A numbered section: red number, one slanted word that stamps in, a red stroke under it, then a carrying sentence. */
export function Section({n, id, word, lead, children}: {n: string; id: string; word: string; lead: string; children?: ReactNode}) {
  const [ref, inView] = useReveal<HTMLDivElement>(0.6)
  return <section className="case-section" id={id} aria-labelledby={`${id}-h`}>
    <div ref={ref} className={`case-sec-head ${inView ? 'is-in' : ''}`}>
      <span className="case-sec-n" aria-hidden="true">{n}</span>
      <h2 id={`${id}-h`} className="case-word" style={{['--len' as string]: word.length}}>{word}</h2>
      <svg className="case-sec-stroke" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength={1} d="M2 8 C50 3 120 11 198 5"/></svg>
    </div>
    <p className="case-lead">{lead}</p>
    {children}
  </section>
}

/** Body text sits in the reading column. It never animates. */
export const Text = ({children}: {children: ReactNode}) => <div className="case-text">{children}</div>
export const P = ({children}: {children: ReactNode}) => <p className="t-body">{children}</p>
export const Sub = ({children}: {children: ReactNode}) => <h3 className="case-sub">{children}</h3>

/* ---------------------------------------------------------------- Media */

type Width = 'full' | 'wide' | 'text'
/** Images scan in once, like a page through a copier. */
export function Figure({src, alt, caption, width = 'wide', ratio, focus = 'center', eager}: {src: string; alt: string; caption: string; width?: Width; ratio?: string; focus?: string; eager?: boolean}) {
  const [ref, inView] = useReveal<HTMLElement>(0.2)
  return <figure ref={ref} className={`case-fig case-fig-${width} reveal-scan ${inView ? 'is-in' : ''}`}>
    <a href={src} target="_blank" rel="noreferrer" className="case-fig-link jitter-on-hover" aria-label={`Open full size: ${alt}`}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" style={ratio ? {aspectRatio: ratio, objectFit: 'cover', objectPosition: focus} : undefined}/>
    </a>
    <figcaption>{caption}</figcaption>
  </figure>
}

/** Two images side by side, one caption. */
export function Pair({a, b, caption, ratio = '4 / 3', logos}: {a: {src: string; alt: string}; b: {src: string; alt: string}; caption: string; ratio?: string; logos?: boolean}) {
  const [ref, inView] = useReveal<HTMLElement>(0.2)
  return <figure ref={ref} className={`case-fig case-fig-wide reveal-scan ${inView ? 'is-in' : ''}`}>
    <div className={`case-pair ${logos ? 'case-pair-logos' : ''}`} style={{['--pair-ratio' as string]: ratio}}>
      {[a, b].map(img => <a key={img.src} href={img.src} target="_blank" rel="noreferrer" className="case-fig-link jitter-on-hover" aria-label={`Open full size: ${img.alt}`}>
        <img src={img.src} alt={img.alt} loading="lazy" decoding="async"/>
      </a>)}
    </div>
    <figcaption>{caption}</figcaption>
  </figure>
}

/** A row of images cropped to one shape, one caption. */
export function Gallery({images, caption, ratio = '3 / 4'}: {images: {src: string; alt: string}[]; caption: string; ratio?: string}) {
  const [ref, inView] = useReveal<HTMLElement>(0.2)
  return <figure ref={ref} className={`case-fig case-fig-wide reveal-scan ${inView ? 'is-in' : ''}`}>
    <div className="case-gallery" style={{['--cols' as string]: images.length, ['--ratio' as string]: ratio}}>
      {images.map(img => <a key={img.src} href={img.src} target="_blank" rel="noreferrer" className="case-fig-link jitter-on-hover" aria-label={`Open full size: ${img.alt}`}>
        <img src={img.src} alt={img.alt} loading="lazy" decoding="async"/>
      </a>)}
    </div>
    <figcaption>{caption}</figcaption>
  </figure>
}

/** App screens of different sizes, set side by side at one height, uncropped. ratio = width / height. */
export function Screens({images, caption}: {images: {src: string; alt: string; ratio: number}[]; caption: string}) {
  const [ref, inView] = useReveal<HTMLElement>(0.2)
  return <figure ref={ref} className={`case-fig case-fig-wide reveal-scan ${inView ? 'is-in' : ''}`}>
    <div className="case-screens">
      {images.map(img => <a key={img.src} href={img.src} target="_blank" rel="noreferrer" className="case-fig-link jitter-on-hover" style={{flexGrow: img.ratio}} aria-label={`Open full size: ${img.alt}`}>
        <img src={img.src} alt={img.alt} loading="lazy" decoding="async" style={{aspectRatio: String(img.ratio)}}/>
      </a>)}
    </div>
    <figcaption>{caption}</figcaption>
  </figure>
}

export function Video({src, poster, caption}: {src: string; poster: string; caption: string}) {
  return <figure className="case-fig case-fig-wide">
    <video className="case-video" controls playsInline preload="none" poster={poster} src={src}/>
    <figcaption>{caption}</figcaption>
  </figure>
}

/** A Figma prototype. It loads only when asked, and the plain link always sits beside it. */
export function FigmaPrototype({url, title, poster, posterNode, caption, extra}: {url: string; title: string; poster?: string; posterNode?: ReactNode; caption: string; extra?: {href: string; label: string}}) {
  const [load, setLoad] = useState(false)
  const embed = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`
  return <figure className="case-fig case-fig-wide case-figma">
    <div className="case-figma-frame">
      {load
        ? <iframe src={embed} title={title} allowFullScreen loading="lazy"/>
        : <button type="button" className="case-figma-start" onClick={() => setLoad(true)}>
            {poster ? <img src={poster} alt="" aria-hidden="true"/> : <span className="case-figma-poster" aria-hidden="true">{posterNode}</span>}
            <span className="case-figma-cta">Try the prototype here</span>
          </button>}
    </div>
    <figcaption>{caption} <a className="link" href={url} target="_blank" rel="noreferrer">Open it in Figma ↗</a>{extra && <> &nbsp;<a className="link" href={extra.href} target="_blank" rel="noreferrer">{extra.label} ↗</a></>}</figcaption>
  </figure>
}

/** A project's own colours: they appear inside this frame only, never as page backgrounds. */
export function Palette({colors, caption}: {colors: {name: string; hex: string}[]; caption: string}) {
  return <figure className="case-fig case-fig-wide case-palette">
    <ul>{colors.map(c => <li key={c.hex}>
      <span className="case-swatch" style={{background: c.hex}}/>
      <span className="case-swatch-name"><strong>{c.name}</strong> <span>{c.hex.toUpperCase()}</span></span>
    </li>)}</ul>
    <figcaption>{caption}</figcaption>
  </figure>
}

/** A project's identity set as a poster, for projects whose visuals live in Figma rather than in images. */
export function BrandPoster({lines, bg, ink, accent, star}: {lines: string[]; bg: string; ink: string; accent: string; star?: boolean}) {
  return <div className="case-poster" style={{background: bg, color: ink}}>
    {lines.map((l, i) => <span key={l} className="case-poster-line" style={i === lines.length - 1 ? {color: accent} : undefined}>{l}</span>)}
    {star && <span className="case-poster-mark" style={{color: accent}}><Star size={160}/></span>}
  </div>
}

/** A frame for an illustrated example: diagrams I drew to explain the idea, marked as such. */
export function Example({title, caption, children, tag = 'Illustrated'}: {title: string; caption: string; children: ReactNode; tag?: string}) {
  const [ref, inView] = useReveal<HTMLElement>(0.3)
  return <figure ref={ref} className={`case-example ${inView ? 'is-in' : ''}`}>
    <div className="case-example-tag"><span>{tag}</span>{title}</div>
    <div className="case-example-body">{children}</div>
    <figcaption>{caption}</figcaption>
  </figure>
}

/* ---------------------------------------------------------------- Evidence */

/** Numbers that carry the research, set big. They count up once when reached. */
export function Numbers({items}: {items: {value: string; label: string; icon?: string}[]}) {
  const [ref, inView] = useReveal<HTMLDListElement>(0.4)
  return <dl ref={ref} className={`case-numbers ${inView ? 'is-in' : ''}`} style={{['--cols' as string]: items.length}}>
    {items.map((n, i) => <div key={n.label} style={{['--i' as string]: i}}>
      {n.icon && <Icon name={n.icon} size={28}/>}
      <dt><CountUp value={n.value}/></dt><dd>{n.label}</dd>
    </div>)}
  </dl>
}

/** What we heard, and what it asked of the design. */
export function Insights({items}: {items: {icon?: string; title: string; quote?: string; who?: string; body: string; implies: string}[]}) {
  const [ref, inView] = useReveal<HTMLUListElement>(0.2)
  return <ul ref={ref} className={`case-insights ${inView ? 'is-in' : ''}`}>
    {items.map((it, i) => <li key={it.title} style={{['--i' as string]: i}}>
      <div className="case-insight-head">{it.icon && <Icon name={it.icon} size={32}/>}<h3>{it.title}</h3></div>
      <p className="t-body">{it.body}</p>
      {it.quote && <blockquote className="case-quote-sm">“{it.quote}”{it.who && <cite> {it.who}</cite>}</blockquote>}
      <p className="case-implies"><span>So the design should</span> {it.implies}</p>
    </li>)}
  </ul>
}

/** The question the project answers. Its red bar draws down when reached. */
export function Quote({children, who}: {children: ReactNode; who?: string}) {
  const [ref, inView] = useReveal<HTMLQuoteElement>(0.5)
  return <blockquote ref={ref} className={`case-quote reveal-bar ${inView ? 'is-in' : ''}`}>{children}{who && <cite className="case-quote-who">{who}</cite>}</blockquote>
}

/** A short, balanced table, for numbers that are best read in rows. */
export function Table({head, rows, caption}: {head: string[]; rows: ReactNode[][]; caption?: string}) {
  return <figure className="case-table-wrap">
    <table className={`case-table cols-${head.length}`}>
      <thead><tr>{head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} data-label={head[j]}>{c}</td>)}</tr>)}</tbody>
    </table>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
}

/** A small bar chart: one row per answer, bars grow in once when reached. */
export function Bars({title, items, max, unit = '', caption, icon}: {title: string; items: {label: string; value: number}[]; max: number; unit?: string; caption?: string; icon?: string}) {
  const [ref, inView] = useReveal<HTMLElement>(0.3)
  return <figure ref={ref} className={`case-bars ${inView ? 'is-in' : ''}`}>
    <figcaption className="case-bars-title">{icon && <Icon name={icon} size={26}/>}{title}</figcaption>
    <ol>
      {items.map((d, i) => <li key={d.label} style={{['--w' as string]: `${(100 * d.value / max).toFixed(1)}%`, ['--i' as string]: i}}>
        <span>{d.label}</span>
        <span className="case-bar" aria-hidden="true"><i/></span>
        <b className="t-num">{d.value}{unit}</b>
      </li>)}
    </ol>
    {caption && <p className="case-note">{caption}</p>}
  </figure>
}

/** Ranked options, first place set large. */
export function Ranking({title, items, caption}: {title: string; items: {label: string; value: string; icon: string}[]; caption: string}) {
  const [ref, inView] = useReveal<HTMLElement>(0.3)
  return <figure ref={ref} className={`case-rank ${inView ? 'is-in' : ''}`}>
    <figcaption className="case-bars-title">{title}</figcaption>
    <ol>{items.map((r, i) => <li key={r.label} style={{['--i' as string]: i}} className={i === 0 ? 'is-first' : ''}>
      <span className="case-rank-n">#{i + 1}</span><Icon name={r.icon} size={i === 0 ? 40 : 30}/>
      <span className="case-rank-label">{r.label}</span><span className="case-rank-v t-num">{r.value}</span>
    </li>)}</ol>
    <p className="case-note">{caption}</p>
  </figure>
}

/* ---------------------------------------------------------------- Structures */

/** How the idea changed: each discarded idea is struck through on the beat, then the last one lights up. */
export function Steps({items}: {items: {name: string; body: string; icon?: string}[]}) {
  const [ref, inView] = useReveal<HTMLOListElement>(0.4)
  return <ol ref={ref} className={`case-steps ${inView ? 'is-in' : ''}`}>
    {items.map((s, i) => <li key={s.name} className={i === items.length - 1 ? 'is-final' : ''} style={{['--i' as string]: i}}>
      {s.icon && <Icon name={s.icon} size={36}/>}
      <h3><span className="case-strike">{s.name}</span></h3>
      <p>{s.body}</p>
    </li>)}
  </ol>
}

/** A chain of steps joined by arrows: a method, a flow, how something works. */
export function Flow({items}: {items: {icon: string; title: string; body: ReactNode}[]}) {
  const [ref, inView] = useReveal<HTMLOListElement>(0.3)
  return <ol ref={ref} className={`case-flow ${inView ? 'is-in' : ''}`} style={{['--cols' as string]: items.length}}>
    {items.map((s, i) => <li key={s.title} style={{['--i' as string]: i}}>
      <span className="case-flow-dot"><Icon name={s.icon} size={30}/></span>
      <h3>{s.title}</h3>
      <p>{s.body}</p>
    </li>)}
  </ol>
}

/** Cards with a symbol: problems, decisions, directions. */
export function Points({items}: {items: {icon?: string; title: string; body: ReactNode; tag?: string}[]}) {
  const [ref, inView] = useReveal<HTMLUListElement>(0.25)
  return <ul ref={ref} className={`case-points ${inView ? 'is-in' : ''}`} style={{['--cols' as string]: Math.min(items.length, 3)}}>
    {items.map((p, i) => <li key={p.title} style={{['--i' as string]: i}}>
      {p.icon && <Icon name={p.icon} size={34}/>}
      {p.tag && <span className="case-card-tag">{p.tag}</span>}
      <h3>{p.title}</h3><div className="case-card-body">{p.body}</div>
    </li>)}
  </ul>
}

/** What testing found, and what it changed: each pair reads left to right. */
export function Changes({items, caption}: {items: {found: string; changed: string; icon?: string}[]; caption?: string}) {
  const [ref, inView] = useReveal<HTMLElement>(0.2)
  return <figure ref={ref} className={`case-changes ${inView ? 'is-in' : ''}`}>
    <div className="case-changes-head" aria-hidden="true"><span>What we found</span><span/><span>What changed</span></div>
    <ol>{items.map((c, i) => <li key={c.found} style={{['--i' as string]: i}}>
      <div className="case-found"><span className="visually-hidden">Found: </span>{c.found}</div>
      <span className="case-change-arrow" aria-hidden="true"><svg viewBox="0 0 48 16"><path d="M2 8h40M34 2l8 6-8 6"/></svg></span>
      <div className="case-changed">{c.icon && <Icon name={c.icon} size={26}/>}<span><span className="visually-hidden">Changed: </span>{c.changed}</span></div>
    </li>)}</ol>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
}

/** Existing products compared: what works, where it falls short. */
export function Compare({items}: {items: {name: string; logo?: string; icon?: string; works: string; short: string}[]}) {
  const [ref, inView] = useReveal<HTMLUListElement>(0.25)
  return <ul ref={ref} className={`case-compare ${inView ? 'is-in' : ''}`}>
    {items.map((c, i) => <li key={c.name} style={{['--i' as string]: i}}>
      <div className="case-compare-head">
        {c.logo ? <img src={c.logo} alt="" loading="lazy"/> : c.icon ? <Icon name={c.icon} size={30}/> : null}
        <h3>{c.name}</h3>
      </div>
      <p className="case-compare-row"><Icon name="check" size={20}/><span><b>Works</b> {c.works}</span></p>
      <p className="case-compare-row is-short"><Icon name="cross" size={20}/><span><b>Falls short</b> {c.short}</span></p>
    </li>)}
  </ul>
}

/** Components of a built object, each with a symbol. */
export function Parts({items}: {items: {icon: string; name: string; does: string}[]}) {
  const [ref, inView] = useReveal<HTMLUListElement>(0.3)
  return <ul ref={ref} className={`case-parts ${inView ? 'is-in' : ''}`}>
    {items.map((p, i) => <li key={p.name} style={{['--i' as string]: i}}>
      <Icon name={p.icon} size={34}/><h3>{p.name}</h3><p>{p.does}</p>
    </li>)}
  </ul>
}

/** Personas, with their portrait when the project has one. */
export function Personas({items, avatars, caption}: {items: {name: string; line: string; needs: string; traits: string[]; photo?: string}[]; avatars?: boolean; caption?: string}) {
  const [ref, inView] = useReveal<HTMLDivElement>(0.2)
  return <figure className="case-personas-wrap"><div ref={ref} className={`case-personas ${avatars ? 'has-avatars' : ''} ${inView ? 'is-in' : ''}`} style={{['--cols' as string]: items.length}}>
    {items.map((p, i) => <div key={p.name} className="case-persona" style={{['--i' as string]: i}}>
      {p.photo && <img src={p.photo} alt="" loading="lazy"/>}
      <div className="case-persona-body">
        <h3>{p.name}</h3>
        <p className="case-persona-line">{p.line}</p>
        <ul>{p.traits.map(t => <li key={t}>{t}</li>)}</ul>
        <p className="case-persona-needs"><span>Needs</span> {p.needs}</p>
      </div>
    </div>)}
  </div>{caption && <figcaption>{caption}</figcaption>}</figure>
}

export function ExternalLink({href, children}: {href: string; children: ReactNode}) {
  return <p className="case-text case-ext"><a className="case-btn" href={href} target="_blank" rel="noreferrer">{children} ↗</a></p>
}

/* ---------------------------------------------------------------- Ending */

/** The ending band: the result in one statement and its numbers, then what I gained. */
export function Ending({result, numbers, gains, next, note}: {result: ReactNode; numbers?: {value: string; label: string}[]; gains: {icon: string; title: string; body: ReactNode}[]; next?: ReactNode; note?: ReactNode}) {
  const [ref, inView] = useReveal<HTMLElement>(0.2)
  return <section ref={ref} id="result" className={`case-band case-ending ${inView ? 'is-in' : ''}`} aria-labelledby="result-h">
    <div className="case-band-inner">
      <div className="case-ending-result">
        <p className="case-band-kicker">the result</p>
        <h2 id="result-h" className="case-ending-statement">{result}</h2>
        {numbers && <dl className="case-ending-numbers">{numbers.map(n => <div key={n.label}><dt><CountUp value={n.value}/></dt><dd>{n.label}</dd></div>)}</dl>}
        {note && <p className="case-ending-note">{note}</p>}
      </div>
      <div className="case-ending-gains">
        <p className="case-band-kicker">what I gained</p>
        <ol>{gains.map((g, i) => <li key={g.title} style={{['--i' as string]: i}}>
          <Icon name={g.icon} size={34}/><div><h3>{g.title}</h3><p>{g.body}</p></div>
        </li>)}</ol>
        {next && <p className="case-ending-next"><span>Next time</span>{next}</p>}
      </div>
    </div>
  </section>
}

export function NextTrack({to, name, line}: {to: string; name: string; line: string}) {
  return <nav className="case-next" aria-label="Next project">
    <Link to={to} className="case-next-link">
      <span className="case-band-kicker">next track</span>
      <span className="case-next-name">{name} <span aria-hidden="true">→</span></span>
      <span className="case-next-line">{line}</span>
    </Link>
  </nav>
}
