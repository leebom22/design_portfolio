import React from 'react'
import ReactDOM from 'react-dom/client'
import {HashRouter} from 'react-router-dom'
import Shell from './shell/Shell'
import './system/tokens.css'
import './system/base.css'
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><HashRouter><Shell/></HashRouter></React.StrictMode>)
