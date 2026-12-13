import {CasePage, CaseHeader, NextTrack} from '../case/parts'
import {Icon} from '../case/icons'

/**
 * Prototyping Lab: physical computing (HCDE 439, its own course site) and five objects
 * made in HCDE 351, each with a process log on Medium. Text comes from her original lab
 * page and her HCDE 439 course site.
 */
type Build = {id: string; icon: string; method: string; name: string; short: string; desc: string; skills: string; link: string; cta: string; note?: string}
const builds: Build[] = [
  {id: 'physical', icon: 'chip', method: 'Physical computing', name: 'Physical Computing', short: 'Six assignments and a final project, from a blinking light to a phone dock.',
    desc: 'My HCDE 439 course site: a proximity alert, an LED memory game, a nighttime heating controller, Pocket Smiley, a MOSFET revisit, My Little Garden and the final project, StayPut.',
    skills: 'Arduino, circuits, sensors, p5.js', link: 'https://leebom22.github.io/hcde439/', cta: 'Visit the course site',
    note: 'Assignment 4, Pocket Smiley: an 8×8 LED matrix.'},
  {id: 'model', icon: 'tool', method: 'Model making', name: 'Handheld Electric Screwdriver', short: 'A tool shaped around the hand, not just its functions.',
    desc: 'A T-shaped conceptual model that explores force, comfort and intuitive control.', skills: 'Model making, ideation, user feedback',
    link: 'https://bomyunglee.medium.com/model-prototype-process-log-a278d9dd782b', cta: 'Read the process log'},
  {id: 'soft', icon: 'bulb', method: 'Soft goods and light', name: 'Jellyfish Mood Light', short: 'A soft form that holds light and movement.',
    desc: 'A fabric jellyfish of six stuffed panels, sewn details, translucent layers and an LED inside.', skills: 'Sewing, pattern design, iteration',
    link: 'https://bomyunglee.medium.com/soft-goods-prototype-process-log-4944efc9c6ac', cta: 'Read the process log'},
  {id: 'laser', icon: 'layers', method: 'Laser cutting', name: 'Adjustable iPad Mini Stand', short: 'One small object, three ways to use it.',
    desc: 'A laser-cut stand for drawing, gaming and watching, with 30°, 45° and 60° positions.', skills: 'Laser cutting, Illustrator, structural modelling',
    link: 'https://bomyunglee.medium.com/laser-cut-prototype-process-log-entry-d485483175c9', cta: 'Read the process log'},
  {id: 'print', icon: 'cube', method: '3D printing and CAD', name: 'Clamshell Jewelry Box', short: 'An everyday frustration, solved through form.',
    desc: 'A compact organiser with a removable sculptural lid, a ring post and room for small accessories.', skills: 'Onshape, 3D printing, product design',
    link: 'https://bomyunglee.medium.com/3d-printed-prototype-process-log-d1fe484c341c', cta: 'Read the process log'},
  {id: 'video', icon: 'film', method: 'Video prototyping', name: 'HUGME Sleep Companion', short: 'Making an invisible experience tangible through film.',
    desc: 'A scenario video for a plush sleep companion and its app, built through storyboarding, filming and participant feedback.', skills: 'Storyboarding, filmmaking, UX storytelling',
    link: 'https://bomyunglee.medium.com/video-prototype-process-log-entry-5d2a396d243c', cta: 'Read the process log'},
]

export default function Lab() {
  return <CasePage>
    <CaseHeader
      kicker="HCDE 439 + 351 · six ways of making"
      title="Prototyping Lab"
      summary="From circuits to film. Each build began with a question and changed as it was made."
      facts={[
        {label: 'Methods', value: 'Physical computing, model making, soft goods, laser cutting, 3D printing, video'},
        {label: 'Courses', value: 'HCDE 439 and HCDE 351'},
        {label: 'Write-ups', value: 'A course site for physical computing, and a process log on Medium for each object'},
      ]}
    />
    <ol className="lab-list">
      {builds.map((b, i) => <li key={b.id} className="lab-row">
        <figure className="lab-fig">
          <a className="lab-img" href={b.link} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
            <img src={`prototype-gallery/${b.id}.webp`} alt="" loading={i < 2 ? 'eager' : 'lazy'} decoding="async"/>
          </a>
          {b.note && <figcaption>{b.note}</figcaption>}
        </figure>
        <div className="lab-body">
          <p className="lab-meta"><span className="lab-n">{String(i + 1).padStart(2, '0')}</span><span className="lab-method"><Icon name={b.icon} size={20}/>{b.method}</span></p>
          <h2 className="lab-name">{b.name}</h2>
          <p className="lab-short">{b.short}</p>
          <p className="lab-desc">{b.desc}</p>
          <p className="lab-skills"><span>Skills</span>{b.skills}</p>
          <a className="lab-link case-btn" href={b.link} target="_blank" rel="noreferrer">{b.cta} ↗<span className="visually-hidden"> for {b.name}</span></a>
        </div>
      </li>)}
    </ol>
    <NextTrack to="/archive" name="Graphic Archive" line="Posters, band identities and characters, kept like a record shop."/>
  </CasePage>
}
