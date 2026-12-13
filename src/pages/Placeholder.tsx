import {Link} from 'react-router-dom'
import {surfaceFor} from '../shell/routes'
import {useLocation} from 'react-router-dom'

/** Temporary page for a route that a later step builds. Uses the system only. */
export default function Placeholder({title, step, links = []}: {title: string; step: string; links?: {to: string; label: string}[]}) {
  const {pathname} = useLocation()
  return <div className={`ph surface-${surfaceFor(pathname)} has-grain`}>
    <div className="ph-inner">
      <p className="t-small t-quiet">Built in {step}</p>
      <h1 className="t-title stamp">{title}</h1>
      {links.length > 0 && <ul className="ph-links">
        {links.map(l => <li key={l.to}><Link className="link t-lead" to={l.to}>{l.label}</Link></li>)}
      </ul>}
    </div>
  </div>
}
