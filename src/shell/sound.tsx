import {createContext, useContext, useState} from 'react'
import type {ReactNode} from 'react'

/** Sound is on by default but only ever plays when the visitor plucks a string. */
type SoundState = {on: boolean; toggle: () => void}
const SoundContext = createContext<SoundState>({on: true, toggle: () => {}})

export function SoundProvider({children}: {children: ReactNode}) {
  const [on, setOn] = useState(() => {
    try { return localStorage.getItem('sound') !== 'off' } catch { return true }
  })
  const toggle = () => setOn(v => {
    const next = !v
    try { localStorage.setItem('sound', next ? 'on' : 'off') } catch { /* storage may be unavailable */ }
    return next
  })
  return <SoundContext.Provider value={{on, toggle}}>{children}</SoundContext.Provider>
}

export const useSound = () => useContext(SoundContext)
