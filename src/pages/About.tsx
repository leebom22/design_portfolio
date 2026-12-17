import {useState} from 'react'
import {Link} from 'react-router-dom'
import './about.css'

/**
 * About, made to show who she is rather than list it.
 * 1. A poster: her portrait as a halftone print, marked up in red like a designer's proof.
 * 2. A mixing desk: five sides of how she works. Push a fader up and that side gets louder;
 *    its notes, with the proof from her projects, show on the display.
 * 3. Liner notes: credits, places, instruments (tools), in the voice of a record sleeve.
 * Every fact comes from her resume (v19) or what she has said. No music biography.
 */
type Channel = {id: string; name: string; line: string; notes: string[]; link: {to: string; label: string}}

const channels: Channel[] = [
  {id: 'lead', name: 'Lead', line: 'I take the lead.', notes: [
    'Led a three-person team for 20 weeks on Making Waves: the timeline, the roles and every meeting, from first interview to working prototype.',
    'Sole designer and design lead for SARP, the UW rocketry team.',
    'Contents and design lead for KKanmanuel, the UW Korean music band, for a year.',
  ], link: {to: '/work/making-waves', label: 'Making Waves'}},
  {id: 'talk', name: 'Talk', line: 'I talk to people first.', notes: [
    'Presented 3 market research reports to C-suite executives at Tooneed Entertainment in Seoul.',
    'Six interviews for Making Waves, four for the bus stop study, and a survey that reached 424 people.',
    'Surveyed SARP members before designing anything for them.',
  ], link: {to: '/bus-stop', label: 'Bus Stop Satisfaction'}},
  {id: 'research', name: 'Research', line: 'I find the real problem.', notes: [
    'Ran the bus stop study alone: field observation at 3 stops, 4 interviews, 424 survey responses.',
    'Compared three existing campus services to find what new international students were missing.',
    'Turned a prototype review into two concrete fixes for ThinkWise: a visible progress count and a clear exit.',
  ], link: {to: '/work/thinkwise', label: 'ThinkWise'}},
  {id: 'design', name: 'Design', line: 'I give it a face.', notes: [
    'A film festival identity across seven touchpoints, from wordmark to mobile app, for The Voyage.',
    'ThinkWise, solo: personas, product strategy, visual identity and an interactive Figma prototype.',
    'Logos, posters and characters for bands and clubs, kept in the Graphic Archive.',
  ], link: {to: '/archive', label: 'Graphic Archive'}},
  {id: 'build', name: 'Build', line: 'I make it real.', notes: [
    'Engineered the Making Waves bracelet myself: microcontroller, motion sensor, OLED display and vibration motor, with the code on GitHub.',
    'Six ways of making: physical computing, model making, soft goods, laser cutting, 3D printing and video.',
    'Coursework in physical computing and interactive systems design.',
  ], link: {to: '/lab', label: 'Prototyping Lab'}},
]

const SEGMENTS = 14

export default function About() {
  const [levels, setLevels] = useState(() => channels.map(() => 50))
  const [active, setActive] = useState(0)
  const ch = channels[active]
  const set = (i: number, v: number) => { setLevels(l => l.map((x, k) => k === i ? v : x)); setActive(i) }

  return <div className="ab site surface-black">
    {/* 1. Poster */}
    <section className="ab-poster" aria-labelledby="ab-h">
      <div className="ab-paper" aria-hidden="true"/>
      <div className="ab-intro">
        <p className="ab-kicker">about me</p>
        <h1 id="ab-h" className="ab-title"><span className="ab-echo" aria-hidden="true">Hi, I’m<br/>Bomyung.</span><span>Hi, I’m<br/>Bomyung.</span></h1>
        <p className="ab-lead">Multidisciplinary, human-centered designer who combines <b>analytical thinking</b>, <b>visual storytelling</b> and <b>technical execution</b> to transform complex problems into meaningful solutions.</p>
        <p className="ab-small">Human Centered Design and Engineering, University of Washington, June 2027</p>
      </div>

      <figure className="ab-print">
        <span className="ab-tape ab-tape-1" aria-hidden="true"/><span className="ab-tape ab-tape-2" aria-hidden="true"/>
        <img src="about/halftone.webp" alt="Bomyung Lee, printed in halftone: sitting outdoors in a knit sweater, hair in two braids, looking to the side" width="1200" height="1500"/>
        <svg className="ab-marks" viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true">
          <path className="ab-circle" pathLength={1} d="M68 33 C62 26 46 27 40 37 C34 47 37 62 45 68 C53 74 67 72 72 62 C77 52 75 38 66 32 C61 29 54 28 49 30"/>
          <path className="ab-arrow" pathLength={1} d="M75 36 C79 26 83 15 87 6"/>
          <path className="ab-arrow-head" pathLength={1} d="M81.5 8.5 L87 5 L88.5 11.5"/>
          <path className="ab-underline" pathLength={1} d="M6 118 C30 114 62 121 94 116"/>
        </svg>
        <figcaption className="ab-note ab-note-1">talks to people first</figcaption>
        <p className="ab-note ab-note-2" aria-hidden="true">leads the team. builds the thing.</p>
      </figure>
      <svg className="ab-spark" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0 C53 34 66 47 100 50 C66 53 53 66 50 100 C47 66 34 53 0 50 C34 47 47 34 50 0 Z"/></svg>
    </section>

    {/* 2. Mixing desk */}
    <section className="ab-desk-wrap" aria-labelledby="desk-h">
      <div className="ab-desk-head">
        <h2 id="desk-h" className="ab-h2">Turn me up</h2>
        <p className="ab-desk-lead">Five sides of how I work. Push a fader up to hear that side, with the proof.</p>
      </div>
      <div className="ab-desk">
        <div className="ab-strips" role="group" aria-label="Mixing desk">
          {channels.map((c, i) => {
            const lit = Math.round(levels[i] / 100 * SEGMENTS)
            return <div key={c.id} className={`ab-strip ${i === active ? 'is-active' : ''}`}>
              <button type="button" className="ab-strip-name" aria-pressed={i === active} onClick={() => setActive(i)}>{c.name}</button>
              <div className="ab-strip-body">
                <span className="ab-meter" aria-hidden="true">
                  {Array.from({length: SEGMENTS}, (_, k) => <i key={k} className={`${k < lit ? 'on' : ''} ${k === lit - 1 ? 'peak' : ''} ${k >= SEGMENTS - 3 ? 'hot' : ''}`}/>)}
                </span>
                <input className="ab-fader" type="range" min={0} max={100} step={1} value={levels[i]}
                  aria-label={`${c.name}: ${c.line}`} aria-valuetext={`${levels[i]} percent`}
                  onChange={e => set(i, +e.target.value)} onFocus={() => setActive(i)}/>
              </div>
              <span className="ab-strip-val" aria-hidden="true">{String(levels[i]).padStart(3, '0')}</span>
            </div>
          })}
        </div>

        <div className="ab-display" aria-live="polite">
          <p className="ab-display-ch">CH {String(active + 1).padStart(2, '0')} &nbsp;/&nbsp; {ch.name.toUpperCase()}</p>
          <h3 key={ch.id} className="ab-display-line">{ch.line}</h3>
          <ul className="ab-display-notes">{ch.notes.map(n => <li key={n}>{n}</li>)}</ul>
          <Link className="ab-btn" to={ch.link.to}>Hear it in {ch.link.label}</Link>
        </div>
      </div>
    </section>

    {/* 3. Liner notes */}
    <section className="ab-liner" aria-labelledby="liner-h">
      <h2 id="liner-h" className="ab-h2">Liner notes</h2>
      <div className="ab-liner-cols">
        <div>
          <h3 className="ab-h3">Credits</h3>
          <dl className="ab-credits">
            <div><dt>Team lead and technical lead</dt><dd>Making Waves, Jan–Jun 2026</dd></div>
            <div><dt>Intern</dt><dd>Tooneed Entertainment, Seoul, Sep–Nov 2024</dd></div>
            <div><dt>Design lead, sole designer</dt><dd>SARP, Society for Advanced Rocket Propulsion</dd></div>
            <div><dt>Contents and design lead</dt><dd>KKanmanuel, UW Korean Music Band, 1 year</dd></div>
            <div><dt>Officer, contents team</dt><dd>KSEA, Sep 2024–Jun 2026</dd></div>
          </dl>
        </div>
        <div>
          <h3 className="ab-h3">Recorded at</h3>
          <dl className="ab-credits">
            <div><dt>University of Washington, Seattle</dt><dd>B.S. Human Centered Design and Engineering, expected June 2027. UW Certificate in UX and Visual Interface Design, April 2026.</dd></div>
            <div><dt>Yonsei University, Seoul</dt><dd>Study abroad, September 2024</dd></div>
          </dl>
          <h3 className="ab-h3">Played on</h3>
          <dl className="ab-credits">
            <div><dt>Research</dt><dd>User interviews, surveys, field observation, usability testing, personas, journey maps</dd></div>
            <div><dt>Design</dt><dd>Figma prototyping, wireframes, user flows, visual identity, typography, Illustrator, Photoshop, Canva</dd></div>
            <div><dt>Build</dt><dd>HTML, CSS, React, Arduino, Python, Java, R, Fusion 360, laser cutting, 3D printing</dd></div>
          </dl>
        </div>
      </div>
      <div className="ab-end">
        <a className="ab-btn ab-btn-red" href="Bomyung-Lee-Resume.pdf" target="_blank" rel="noreferrer">Resume (PDF)</a>
        <Link className="ab-btn" to="/contact">Say hi</Link>
      </div>
    </section>
  </div>
}
