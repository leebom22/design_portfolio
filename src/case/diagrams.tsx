import type {CSSProperties} from 'react'
import {Icon} from './icons'
import './diagrams.css'

/**
 * Illustrated examples, one per project. Each explains an idea from the project in a
 * single picture. They are drawings I made for this site, not project artefacts or data,
 * and the Example frame around them says so. Numbers in them are the study's own.
 * Motion plays once when the frame is reached (.is-in on the Example figure).
 */

const ink = {fill: 'none', stroke: 'currentColor', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round'} as const

/* ------------------------------------------------------------------ Making Waves */

/** How a wave becomes a friendship, in four frames. */
export function WaveStory() {
  const frames = [
    {title: 'Wave', body: 'Two people wave within 2 metres. No touch, no forced introduction.', art: <>
      <g {...ink}>
        <circle cx="62" cy="50" r="13"/><path d="M62 63v52M62 115l-14 42M62 115l14 42M62 76l-18 26"/>
        <circle cx="178" cy="50" r="13"/><path d="M178 63v52M178 115l-14 42M178 115l14 42M178 76l18 26"/>
      </g>
      <g className="dg-arm dg-arm-l" {...ink}><path d="M62 76l22-20 6-20"/><rect className="dg-band" x="81" y="42" width="11" height="8" rx="2" transform="rotate(-70 86.5 46)"/></g>
      <g className="dg-arm dg-arm-r" {...ink}><path d="M178 76l-22-20-6-20"/><rect className="dg-band" x="148" y="42" width="11" height="8" rx="2" transform="rotate(70 153.5 46)"/></g>
      <g className="dg-ripples" {...ink}><path d="M104 28q7 10 0 20"/><path d="M112 20q12 18 0 36"/><path d="M136 28q-7 10 0 20"/><path d="M128 20q-12 18 0 36"/></g>
      <g className="dg-dim"><path d="M62 170h116M62 164v12M178 164v12" {...ink} strokeWidth={1.5} strokeDasharray="4 5"/>
        <rect x="78" y="161" width="84" height="18" fill="var(--white)"/><text x="120" y="174" textAnchor="middle">within 2 m</text></g>
    </>},
    {title: 'Buzz', body: 'The motion sensor spots the wave and the motor buzzes when the connection succeeds.', art: <>
      <g {...ink}><path d="M102 0v48M138 0v48M102 132v48M138 132v48"/></g>
      <g className="dg-shake">
        <rect x="74" y="46" width="92" height="88" rx="14" {...ink} fill="var(--white)"/>
        <rect x="86" y="58" width="68" height="46" rx="3" fill="currentColor"/>
        <path className="dg-tick" d="M106 81l9 9 18-19" fill="none" stroke="var(--red)" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" pathLength={1}/>
        <circle cx="120" cy="119" r="6" {...ink}/>
      </g>
      <g className="dg-buzz" {...ink}><path d="M58 70v40M46 78v24M182 70v40M194 78v24"/></g>
    </>},
    {title: 'Share', body: 'Profiles are shared, and each person decides how far the conversation goes.', art: <>
      <g className="dg-card dg-card-l" {...ink}><rect x="20" y="46" width="78" height="98" rx="5" fill="var(--white)"/><circle cx="59" cy="76" r="14" fill="var(--red)" stroke="var(--red)"/><path d="M38 106h42M38 118h30M38 130h36" strokeWidth={2}/></g>
      <g className="dg-card dg-card-r" {...ink}><rect x="142" y="46" width="78" height="98" rx="5" fill="var(--white)"/><circle cx="181" cy="76" r="14" fill="currentColor"/><path d="M160 106h42M160 118h30M160 130h36" strokeWidth={2}/></g>
      <g className="dg-swap" fill="none" stroke="var(--red)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M66 38C86 8 154 8 174 38" pathLength={1}/><path d="M164 34l10 4 3-11"/>
        <path d="M174 152c-20 30-88 30-108 0" pathLength={1}/><path d="M76 156l-10-4-3 11"/>
      </g>
    </>},
    {title: 'Grow', body: 'A virtual pet grows as the friendship grows: a reason to keep in touch.', art: <>
      <path d="M12 152h216" {...ink} strokeWidth={1.5}/>
      <g className="dg-pet dg-pet-1" {...ink}><ellipse cx="44" cy="134" rx="14" ry="18"/><path d="M36 128l5 4 5-6 5 5" strokeWidth={1.8}/></g>
      <path d="M72 128l7 6-7 6" {...ink} strokeWidth={2}/>
      <g className="dg-pet dg-pet-2" {...ink}><path d="M96 152c0-22 7-34 18-34s18 12 18 34z"/><path d="M108 136v2M120 136v2" strokeWidth={3.5}/></g>
      <path d="M144 128l7 6-7 6" {...ink} strokeWidth={2}/>
      <g className="dg-pet dg-pet-3">
        <path d="M164 152c0-40 12-62 28-62s28 22 28 62z" {...ink}/><path d="M184 122v3M200 122v3" {...ink} strokeWidth={4}/><path d="M184 134c5 5 11 5 16 0" {...ink} strokeWidth={2}/>
        <path className="dg-heart" d="M192 60s-12-7-12-15a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 8-12 15-12 15Z" fill="var(--red)"/>
        <path className="dg-spark" d="M226 84c.6 5 3 7.4 8 8-5 .6-7.4 3-8 8-.6-5-3-7.4-8-8 5-.6 7.4-3 8-8Z" fill="var(--red)"/>
      </g>
    </>},
  ]
  return <ol className="dg-story">
    {frames.map((f, i) => <li key={f.title} style={{'--i': i} as CSSProperties}>
      <svg viewBox="0 0 240 180" aria-hidden="true">{f.art}</svg>
      <h4><span>0{i + 1}</span>{f.title}</h4>
      <p>{f.body}</p>
    </li>)}
  </ol>
}

/* ------------------------------------------------------------------ The Voyage */

const eras = [
  {name: 'Classic', years: '1900 – 1969', icon: 'film', body: 'Elegance, theatricality and the romance of early cinema.'},
  {name: 'Retro', years: '1970 – 1999', icon: 'poster', body: 'Bold visual energy and the nostalgia of iconic film decades.'},
  {name: 'Present', years: '2000 – now', icon: 'phone', body: 'Today’s audience, and the festival as a living event.'},
]
/** A train that stops at three eras of cinema. */
export function EraTrain() {
  const stops = [166, 500, 834]
  const sleepers = Array.from({length: 34}, (_, k) => `M${14 + k * 29} 100v22`).join('')
  return <div className="dg-era">
    <svg viewBox="0 0 1000 140" aria-hidden="true">
      <path d={sleepers} stroke="currentColor" strokeWidth={4} opacity={.25}/>
      <path d="M0 106h1000M0 116h1000" stroke="currentColor" strokeWidth={3}/>
      {stops.map((x, i) => <g key={x} className="dg-stop" style={{'--i': i} as CSSProperties}>
        <path d={`M${x} 34v66`} stroke="currentColor" strokeWidth={3}/>
        <circle cx={x} cy={30} r={13} stroke="currentColor" strokeWidth={3}/>
        <text x={x} y={36} textAnchor="middle">{i + 1}</text>
      </g>)}
      <g className="dg-train">
        <g className="dg-smoke" fill="currentColor" opacity={.25}><circle cx="73" cy="38" r="7"/><circle cx="86" cy="26" r="9"/><circle cx="102" cy="14" r="11"/></g>
        <rect x="0" y="48" width="34" height="56" rx="3" fill="currentColor"/>
        <rect x="7" y="56" width="20" height="14" fill="var(--white)"/>
        <rect x="30" y="64" width="62" height="40" rx="6" fill="currentColor"/>
        <rect x="66" y="50" width="12" height="16" fill="currentColor"/>
        <rect x="30" y="80" width="62" height="6" fill="var(--red)"/>
        <path d="M92 76l14 28H92z" fill="currentColor"/>
        {[18, 50, 78].map(cx => <circle key={cx} cx={cx} cy={104} r={10} fill="var(--white)" stroke="currentColor" strokeWidth={4}/>)}
      </g>
    </svg>
    <ol>
      {eras.map((e, i) => <li key={e.name} style={{'--i': i} as CSSProperties}>
        <Icon name={e.icon} size={30}/>
        <h4>{e.name}</h4><p className="dg-era-years">{e.years}</p><p>{e.body}</p>
      </li>)}
    </ol>
  </div>
}

/* ------------------------------------------------------------------ ThinkWise */

const tw = {'--tw-bg': '#020B85', '--tw-volt': '#0550FE', '--tw-aqua': '#00EEE2', '--tw-pink': '#FE0282'} as CSSProperties
const factors = [
  {name: 'Source', v: 25, why: 'Unknown site. No author named.'},
  {name: 'Bias', v: 45, why: 'Only one side’s words are used.'},
  {name: 'Evidence', v: 20, why: 'No notice or document linked.'},
  {name: 'Tone', v: 30, why: '“Breaking” and “!!” push urgency.'},
  {name: 'Cross-referencing', v: 15, why: 'No other outlet reports it.'},
]
/** What a Trust Score that explains itself could look like, and the Reflect step beside it. */
export function TrustScore() {
  const score = Math.round(factors.reduce((s, f) => s + f.v, 0) / factors.length)
  return <div className="dg-tw" style={tw}>
    <div className="dg-tw-panel">
      <p className="dg-tw-label"><Icon name="search" size={18}/> Evaluate before sharing</p>
      <p className="dg-tw-claim">“BREAKING: city to ban every car downtown next month!!”</p>
      <div className="dg-tw-score">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="50" fill="none" stroke="#ffffff22" strokeWidth="12"/>
          <circle className="dg-tw-ring" cx="60" cy="60" r="50" fill="none" stroke="var(--tw-pink)" strokeWidth="12" strokeLinecap="round" pathLength={100} style={{'--v': score} as CSSProperties} transform="rotate(-90 60 60)"/>
        </svg>
        <div><b>{score}</b><span>/ 100 Trust Score</span><em>Look closer before you share.</em></div>
      </div>
      <ol className="dg-tw-factors">
        {factors.map((f, i) => <li key={f.name} style={{'--v': `${f.v}%`, '--i': i} as CSSProperties}>
          <span className="dg-tw-fname">{f.name}</span><span className="dg-tw-bar"><i/></span><span className="dg-tw-why">{f.why}</span>
        </li>)}
      </ol>
    </div>
    <div className="dg-tw-panel dg-tw-reflect">
      <p className="dg-tw-label"><Icon name="heart" size={18}/> Reflect on a reaction</p>
      <p className="dg-tw-q">How does this make you feel?</p>
      <ul className="dg-tw-chips"><li>Worried</li><li className="is-on">Angry</li><li>Curious</li></ul>
      <p className="dg-tw-note">Name the feeling first. Then look at the evidence.</p>
      <ol className="dg-tw-steps"><li>Pause.</li><li>Question.</li><li>Learn.</li></ol>
    </div>
  </div>
}

/** The review's two recommendations, drawn on the daily challenge screen. */
export function QuizFix() {
  const options = ['“Council approves new bus lanes”', '“You won’t BELIEVE what the council did”', '“Bus lanes: what changes on Monday”']
  const screen = (after: boolean) => <div className={`dg-quiz ${after ? 'is-after' : ''}`}>
    <p className="dg-quiz-tag">{after ? 'Recommended' : 'Reviewed version'}</p>
    <div className="dg-quiz-phone">
      {after
        ? <div className="dg-quiz-top"><span className="dg-quiz-exit">← Exit</span><span>Question 2 of 10</span></div>
        : <div className="dg-quiz-top"><span/><span/></div>}
      {after && <div className="dg-quiz-progress"><i/></div>}
      <p className="dg-quiz-q">Which headline is written to make you click?</p>
      <ul>{options.map((o, i) => <li key={o} className={i === 1 ? 'is-on' : ''}>{o}</li>)}</ul>
      {!after && <>
        <span className="dg-quiz-pin dg-quiz-pin-1">How much longer is this quiz?</span>
        <span className="dg-quiz-pin dg-quiz-pin-2">No way out</span>
      </>}
    </div>
  </div>
  return <div className="dg-quizzes" style={tw}>
    {screen(false)}
    <span className="dg-quiz-arrow" aria-hidden="true">→</span>
    {screen(true)}
  </div>
}

/* ------------------------------------------------------------------ Bus Stop */

const pins = [
  {n: 1, x: 686, y: 86, icon: 'sun', name: 'Lighting', share: '12%', body: <>When a stop felt dark, <b>140</b> stayed inside the shelter and <b>95</b> moved to a brighter area.</>},
  {n: 2, x: 300, y: 262, icon: 'sparkles', name: 'Cleanliness', share: '41%', body: <>When it looked dirty, <b>294</b> stood away from surfaces and <b>288</b> avoided the bench.</>},
  {n: 3, x: 538, y: 84, icon: 'clock', name: 'Information', share: '37%', body: <>Real-time arrival information was ranked the <b>top improvement</b> (mean 1.89, 1 = highest).</>},
]
/** Where the three concerns sit at a stop, with the study's numbers. */
export function StopAnatomy() {
  return <div className="dg-stop-anatomy">
    <svg viewBox="0 0 800 400" aria-hidden="true">
      <defs><pattern id="dg-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v10" stroke="currentColor" strokeWidth="1" opacity=".12"/></pattern></defs>
      <path className="dg-light" d="M664 100 L596 360 H776 L708 100Z"/>
      <path d="M0 360h800" {...ink}/>
      <path d="M60 360v-190M38 150h44v34H38z" {...ink}/>
      <text className="dg-sign" x="60" y="173" textAnchor="middle">BUS</text>
      <path d="M130 92h440l-20-14H150z" {...ink} fill="currentColor"/>
      <path d="M156 92v268M544 92v268" {...ink}/>
      <rect x="172" y="108" width="356" height="196" fill="url(#dg-hatch)" stroke="currentColor" strokeWidth="2"/>
      <g className="dg-dirt" fill="currentColor" opacity=".55"><circle cx="214" cy="150" r="7"/><circle cx="226" cy="160" r="3"/><circle cx="352" cy="132" r="5"/><circle cx="398" cy="198" r="8"/><circle cx="410" cy="188" r="3"/><path d="M262 286c10-4 22 4 34-2 8-4 18 0 22 4" {...ink} strokeWidth="3"/></g>
      <path d="M220 290h210M232 290v70M418 290v70" {...ink} strokeWidth="4"/>
      <rect x="444" y="96" width="88" height="40" rx="3" fill="currentColor"/>
      <text className="dg-display dg-display-a" x="488" y="123" textAnchor="middle">-- min</text>
      <text className="dg-display dg-display-b" x="488" y="123" textAnchor="middle">4 min</text>
      <path d="M686 360V92M686 92h-22l-4 10h52l-4-10z" {...ink}/>
      <g className="dg-person" {...ink}>
        <circle cx="610" cy="236" r="12"/><path d="M610 248v56M610 304l-11 54M610 304l11 54M610 262l-14 30M610 262l12 32"/>
      </g>
      <path className="dg-look" d="M594 232c-30-6-60-4-80 4" fill="none" stroke="var(--red)" strokeWidth="2" strokeDasharray="3 6" strokeLinecap="round"/>
      {pins.map((p, i) => <g key={p.n} className="dg-pin" style={{'--i': i} as CSSProperties} transform={`translate(${p.x} ${p.y})`}>
        <circle r="17" fill="var(--red)"/><text y="6" textAnchor="middle">{p.n}</text>
      </g>)}
    </svg>
    <ol className="dg-pins">
      {pins.map((p, i) => <li key={p.n} style={{'--i': i} as CSSProperties}>
        <span className="dg-pin-n">{p.n}</span>
        <div>
          <h4><Icon name={p.icon} size={22}/>{p.name}</h4>
          <p className="dg-pin-share"><b>{p.share}</b> named it the most uncomfortable part of waiting.</p>
          <p>{p.body}</p>
        </div>
      </li>)}
    </ol>
  </div>
}

/** A line of a real transcript, coded the way I coded every interview: highlight, number, code. */
export function CodedTranscript() {
  const codes = ['Lighting & Visibility', 'Lighting & Visibility: dark', 'Risk & Exclusion: felt danger', 'Emotional response: anxious']
  const mark = (n: number, text: string) => <mark style={{'--i': n} as CSSProperties}>{text}<sup>{n + 1}</sup></mark>
  return <div className="dg-code">
    <div className="dg-code-sheet">
      <p className="dg-code-meta">Participant 1 · transcript lines 94–96</p>
      <p className="dg-code-text">“And I think the most {mark(0, 'important factor is lighting')}. If the bus {mark(1, 'stop isn’t well-lit at night')}, it can {mark(2, 'feel unsafe')} and {mark(3, 'make me anxious')} while waiting.”</p>
    </div>
    <ol className="dg-code-tags">
      {codes.map((c, i) => <li key={c} style={{'--i': i} as CSSProperties}><span>{i + 1}</span>{c}</li>)}
    </ol>
    <div className="dg-code-themes">
      <p>Codes from all four transcripts, grouped into the three themes of the report</p>
      <ul>
        <li><Icon name="sun" size={22}/>Lighting and visibility</li>
        <li><Icon name="sparkles" size={22}/>Cleanliness and maintenance</li>
        <li><Icon name="clock" size={22}/>Reliable digital information</li>
      </ul>
    </div>
  </div>
}
