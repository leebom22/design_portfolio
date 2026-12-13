// Entry for the shareable preview: the new shell with placeholders, no old pages or project images.
import React from 'react'
import ReactDOM from 'react-dom/client'
import {HashRouter} from 'react-router-dom'
import '../system/tokens.css'
import '../system/base.css'
import Shell from './Shell'
document.body.style.margin = '0'
document.body.style.background = '#0d0c0c'
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><HashRouter><Shell/></HashRouter></React.StrictMode>)
