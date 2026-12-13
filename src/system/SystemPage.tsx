import {useState} from 'react'
import './system-page.css'

/**
 * A working sheet of the design system: every token rendered once, so the system can be
 * judged in the browser before pages are rebuilt on it. Route: /#/system
 */
const swatches = [
  {name: 'Black', token: '--black', hex: '#0D0C0C', note: 'Background of Home, Archive, Contact'},
  {name: 'White', token: '--white', hex: '#FAF9F7', note: 'Background of every reading page'},
  {name: 'Red', token: '--red', hex: '#D9252E', note: 'Sampled from the bass. 4.7:1 on white, 4.0:1 on black (large text and marks only)'},
]
const scale = [
  {role: 'Display', cls: 't-display sys-display-sample', spec: 'Boldonse · fluid 60–230px · 1.04 (shown smaller here)', sample: 'Bomyung Lee'},
  {role: 'Title', cls: 't-title', spec: 'Boldonse · fluid 40–96px · 1.12', sample: 'Making Waves'},
  {role: 'Mark', cls: 't-mark', spec: 'Boldonse · fluid 24–40px · 1.15', sample: '424 responses'},
  {role: 'Lead', cls: 't-lead', spec: 'Archivo 700 · 22px · 1.4', sample: 'Usability testing changed the core interaction twice.'},
  {role: 'Body', cls: 't-body', spec: 'Archivo 400 · 17px · 1.6 · max 66 characters', sample: 'We interviewed six international STEM students and grouped what we heard into three patterns: shared purpose, short-lived contact and language pressure.'},
  {role: 'Small', cls: 't-small', spec: 'Archivo 400 · 14px · 1.45', sample: 'Final physical prototype, photographed by the designer.'},
]
const space = [['s1', 8], ['s2', 16], ['s3', 24], ['s4', 32], ['s5', 48], ['s6', 64], ['s7', 96], ['s8', 144]] as const
const notes = [
  {name: '1/16', ms: 125, use: 'Hover: colour swap, underline'},
  {name: '1/8', ms: 250, use: 'Small UI: menu, image grow'},
  {name: '1 beat', ms: 500, use: 'Page change, record leaves its sleeve'},
]

export default function SystemPage() {
  const [run, setRun] = useState(0)
  const [stampKey, setStampKey] = useState(0)
  const [burst, setBurst] = useState(0)

  return <main className="site sys">
    {/* 1. The name, as the hero will set it */}
    <section className="surface-black has-grain sys-band sys-hero">
      <p className="t-small t-quiet">Design system, step 1 of the rebuild</p>
      <h1 key={stampKey} className="t-display stamp">Bomyung Lee</h1>
      <div className="sys-hero-foot">
        <p className="t-lead">Product designer. Research, interfaces, and the things in between.</p>
        <button className="sys-btn sys-btn-light" onClick={() => setStampKey(k => k + 1)}>Replay the stamp</button>
      </div>
    </section>

    {/* 2. Colour */}
    <section className="surface-white sys-band">
      <div className="sys-head"><h2 className="t-mark">Colour</h2><p className="t-lead">Three colours, two surfaces.</p></div>
      <div className="sys-swatches">
        {swatches.map(s => <figure key={s.name} className="sys-swatch">
          <span className="sys-chip" style={{background: `var(${s.token})`}}/>
          <figcaption><strong className="t-small">{s.name}</strong><span className="t-small t-num">{s.hex}</span><span className="t-small t-quiet">{s.note}</span></figcaption>
        </figure>)}
      </div>
      <div className="sys-surfaces">
        <div className="surface-black sys-surface">
          <span className="t-small t-quiet">Black surface</span>
          <p className="t-mark">Work</p>
          <p className="t-lead"><span className="t-red">Red</span> at Lead size or larger.</p>
          <p className="t-body">Small text stays white or grey on black. <a className="link" href="#/system">A link</a> gets a red underline instead of red letters.</p>
        </div>
        <div className="surface-white sys-surface sys-surface-ruled">
          <span className="t-small t-quiet">White surface</span>
          <p className="t-mark">Research</p>
          <p className="t-lead">From interviews to design criteria.</p>
          <p className="t-body">Red marks <span className="t-red">my role</span>, key numbers and <a className="link" href="#/system">links</a>, at any size.</p>
        </div>
      </div>
    </section>

    {/* 3. Type */}
    <section className="surface-white sys-band">
      <div className="sys-head"><h2 className="t-mark">Type</h2><p className="t-lead">Two fonts, six sizes. Boldonse shouts, Archivo explains.</p></div>
      <div className="sys-scale">
        {scale.map(s => <div key={s.role} className="sys-row">
          <div className="sys-row-meta"><strong className="t-small">{s.role}</strong><span className="t-small t-quiet">{s.spec}</span></div>
          <p className={s.cls}>{s.sample}</p>
        </div>)}
      </div>
    </section>

    {/* 4. Space */}
    <section className="surface-white sys-band">
      <div className="sys-head"><h2 className="t-mark">Space</h2><p className="t-lead">Eight steps of 8px.</p></div>
      <div className="sys-space">
        {space.map(([n, px]) => <div key={n} className="sys-space-row"><span className="t-small t-num">{n} · {px}px</span><span className="sys-space-bar" style={{width: px * 2}}/></div>)}
      </div>
    </section>

    {/* 5. Motion */}
    <section className="surface-black has-grain sys-band">
      <div className="sys-head"><h2 className="t-mark">Tempo</h2><p className="t-lead">120 BPM. Every move is a note of the same beat.</p></div>
      <div className="sys-tracks" data-run={run}>
        {notes.map(n => <div key={n.name + run} className="sys-track">
          <span className="t-small sys-track-name">{n.name} · {n.ms}ms</span>
          <span className="sys-lane"><span className="sys-puck sys-puck-out" style={{animationDuration: `${n.ms}ms`}}/></span>
          <span className="t-small t-quiet">{n.use}</span>
        </div>)}
        <div key={'pluck' + run} className="sys-track">
          <span className="t-small sys-track-name">Pluck · 500ms</span>
          <span className="sys-lane"><span className="sys-puck sys-puck-pluck"/></span>
          <span className="t-small t-quiet">Signature moments: strings, stamps, records</span>
        </div>
      </div>
      <div className="sys-actions">
        <button className="sys-btn sys-btn-light" onClick={() => setRun(r => r + 1)}>Play the notes</button>
        <button className="sys-btn sys-btn-light" onClick={() => setBurst(b => b + 1)}>Play the static</button>
      </div>
      <div className="sys-static-stage">
        <p className="t-title">Static</p>
        {burst > 0 && <span key={burst} className="sys-static"/>}
      </div>
    </section>

    {/* 6. Texture and parts */}
    <section className="surface-white sys-band">
      <div className="sys-head"><h2 className="t-mark">Parts</h2><p className="t-lead">The few pieces every page is built from.</p></div>
      <div className="sys-parts">
        <figure className="sys-fig">
          <div className="sys-img jitter-on-hover" tabIndex={0}><img src="making-waves/hero.webp" alt="Making Waves wearable prototype"/></div>
          <figcaption className="t-small t-quiet">Evidence stays clean. Hover for the copier jitter.</figcaption>
        </figure>
        <figure className="sys-fig">
          <div className="sys-img sys-halftone"><img src="making-waves/hero.webp" alt="" aria-hidden="true"/></div>
          <figcaption className="t-small t-quiet">Decoration gets the halftone: hero, covers, portrait.</figcaption>
        </figure>
      </div>
      <dl className="sys-facts">
        <div><dt className="t-small t-quiet">Role</dt><dd className="t-small"><span className="t-red">Physical computing</span>, research with team</dd></div>
        <div><dt className="t-small t-quiet">Team</dt><dd className="t-small">3 people</dd></div>
        <div><dt className="t-small t-quiet">Timeline</dt><dd className="t-small">Jan to Jun 2026</dd></div>
        <div><dt className="t-small t-quiet">Methods</dt><dd className="t-small">Interviews, synthesis, prototyping, usability testing</dd></div>
      </dl>
      <ul className="sys-setlist">
        <li><a href="#/system"><span className="t-mark">Making Waves</span><span className="t-small">Research, physical computing</span></a></li>
        <li><a href="#/system"><span className="t-mark">The Voyage</span><span className="t-small">Brand identity, UI</span></a></li>
        <li><a href="#/system"><span className="t-mark">ThinkWise</span><span className="t-small">UX research, UI</span></a></li>
      </ul>
      <p className="t-small t-quiet">Setlist rows turn red on hover, on the 1/16 beat.</p>
    </section>
  </main>
}
