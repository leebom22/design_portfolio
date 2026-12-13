import {Navigate, Route, Routes, useParams} from 'react-router-dom'
import Header from './Header'
import TapeCut from './TapeCut'
import {SoundProvider} from './sound'
import {sideA} from './routes'
import Placeholder from '../pages/Placeholder'
import Home from '../home/Home'
import SystemPage from '../system/SystemPage'
// Pages not rebuilt yet: the old components render inside the new shell until their step.
import MakingWaves from '../work/MakingWaves'
import TheVoyage from '../work/TheVoyage'
import ThinkWise from '../work/ThinkWise'
import BusStop from '../work/BusStop'
import Lab from '../work/Lab'
import About from '../pages/About'
import Contact from '../pages/Contact'
import Archive from '../archive/Archive'
import './shell.css'

const oldRedirects: Record<string, string> = {
  'movie-festival': '/work/the-voyage',
  misinformation: '/work/thinkwise',
  'bus-stop-research': '/bus-stop',
  'prototyping-lab': '/lab',
  'design-archive': '/archive',
}

function CaseStudy() {
  const {slug = ''} = useParams()
  if (oldRedirects[slug]) return <Navigate to={oldRedirects[slug]} replace/>
  const known = sideA.find(w => w.slug === slug)
  if (!known) return <Placeholder title="Not found" step="no step" links={[{to: '/', label: 'Back home'}]}/>
  if (slug === 'making-waves') return <MakingWaves/>
  if (slug === 'the-voyage') return <TheVoyage/>
  return <ThinkWise/>
}

export default function Shell() {
  return <SoundProvider>
    <a className="skip-link site" href="#content" onClick={e => { e.preventDefault(); document.getElementById('content')?.focus() }}>Skip to content</a>
    <Header/>
    <main id="content" tabIndex={-1} className="shell-main">
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/work" element={<Home toSetlist/>}/>
        <Route path="/work/:slug" element={<CaseStudy/>}/>
        <Route path="/bus-stop" element={<BusStop/>}/>
        <Route path="/lab" element={<Lab/>}/>
        <Route path="/archive" element={<Archive/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/system" element={<SystemPage/>}/>
        <Route path="*" element={<Placeholder title="Not found" step="no step" links={[{to: '/', label: 'Back home'}]}/>}/>
      </Routes>
    </main>
    <TapeCut/>
  </SoundProvider>
}
