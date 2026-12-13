// Stand-alone entry for previewing the design system without the old pages.
import React from 'react'
import ReactDOM from 'react-dom/client'
import './tokens.css'
import './base.css'
import SystemPage from './SystemPage'
document.body.style.margin = '0'
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><SystemPage/></React.StrictMode>)
