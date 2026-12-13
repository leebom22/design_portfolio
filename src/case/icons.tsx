import {Children, cloneElement, isValidElement} from 'react'
import type {ReactElement, ReactNode} from 'react'

/**
 * The case-study symbol set: 24px line drawings, one stroke weight, with a red accent stroke.
 * When their container is revealed (.is-in), the strokes draw themselves once.
 */
const A = 'acc'
const set: Record<string, ReactNode> = {
  alert: <><path d="M12 3 22 20H2Z"/><path className={A} d="M12 9v5M12 17v.01"/></>,
  bulb: <><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2v.1h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z"/><path className={A} d="M12 7v4"/></>,
  spark: <><path d="M12 2c.6 5 3 7.4 8 8-5 .6-7.4 3-8 8-.6-5-3-7.4-8-8 5-.6 7.4-3 8-8Z"/><path className={A} d="M19 17c.3 1.6 1 2.4 2.5 2.6-1.5.3-2.2 1-2.5 2.4-.3-1.4-1-2.1-2.5-2.4 1.5-.2 2.2-1 2.5-2.6Z"/></>,
  flag: <><path d="M5 21V3"/><path className={A} d="M5 4h12l-2.5 4 2.5 4H5"/></>,
  medal: <><circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/><path className={A} d="M12 6v6M9 9h6"/></>,
  talk: <><path d="M3 4h12v8H8l-3 3v-3H3Z"/><path className={A} d="M18 8h3v8h-2v3l-3-3h-5v-2"/></>,
  mic: <><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M8 21.5h8"/><path className={A} d="M12 18v3.5"/></>,
  eye: <><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"/><circle className={A} cx="12" cy="12" r="3"/></>,
  clipboard: <><rect x="5" y="4" width="14" height="17.5" rx="1"/><path d="M9 4V2.5h6V4M8.5 17h7"/><path className={A} d="m8.5 11 2 2 4-4"/></>,
  chart: <><path d="M3 21h18M6 17v-6M11 17V5"/><path className={A} d="M16 17v-4M20 17V9"/></>,
  sun: <><circle className={A} cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></>,
  sparkles: <><path d="M10 3c.5 4 2.5 6 6.5 6.5C12.5 10 10.5 12 10 16c-.5-4-2.5-6-6.5-6.5C7.5 9 9.5 7 10 3Z"/><path className={A} d="M18 13.5c.3 2 1.2 3 3 3.3-1.8.3-2.7 1.3-3 3.2-.3-1.9-1.2-2.9-3-3.2 1.8-.3 2.7-1.3 3-3.3Z"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path className={A} d="M12 7v5l3.5 2"/></>,
  shield: <><path d="m12 3 8 3v6c0 5-3.5 8-8 9.5C7.5 20 4 17 4 12V6Z"/><path className={A} d="m8.5 12 2.5 2.5 4.5-5"/></>,
  hand: <><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4a1.5 1.5 0 0 1 3 0v7M14 10.5V5.5a1.5 1.5 0 0 1 3 0V14c0 4-3 7-6.5 7S5 18.5 4 15l-1-3a1.5 1.5 0 0 1 2.7-1.2L8 13"/><path className={A} d="M19.5 3c1.3 1 2 2.4 2 4M2.5 5c.8-1.2 2-2 3.5-2.2"/></>,
  watch: <><rect x="6.5" y="7" width="11" height="10" rx="2"/><path d="M9 7V2.5h6V7M9 17v4.5h6V17"/><path className={A} d="M9.5 12h1.5l1-2 1.5 4 1-2h1"/></>,
  chip: <><rect x="6" y="6" width="12" height="12" rx="1.5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/><rect className={A} x="9.5" y="9.5" width="5" height="5"/></>,
  screen: <><rect x="3" y="4.5" width="18" height="12.5" rx="1"/><path d="M8 21h8M12 17v4"/><path className={A} d="m7 13 3-3 2 2 4-4"/></>,
  vibrate: <><rect x="8" y="4.5" width="8" height="15" rx="2"/><path className={A} d="M4.5 8v8M19.5 8v8M1.5 10v4M22.5 10v4"/></>,
  button: <><rect x="4" y="4" width="16" height="16" rx="2.5"/><circle className={A} cx="12" cy="12" r="4"/></>,
  phone: <><rect x="6.5" y="2" width="11" height="20" rx="2.5"/><path className={A} d="M10.5 18.5h3"/></>,
  pin: <><path d="M12 21.5s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z"/><circle className={A} cx="12" cy="9.5" r="2.5"/></>,
  ticket: <><path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4Z"/><path className={A} d="M15 8.5v7"/></>,
  film: <><rect x="3" y="4" width="18" height="16" rx="1"/><path d="M7 4v16M17 4v16M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4"/><path className={A} d="M10.5 9.5v5l4-2.5Z"/></>,
  train: <><rect x="5" y="3" width="14" height="14" rx="3.5"/><path d="M5 10.5h14M8 21.5l2-4.5M16 21.5l-2-4.5"/><path className={A} d="M9 14h.01M15 14h.01"/></>,
  poster: <><rect x="5" y="2" width="14" height="20" rx="1"/><path d="M8 14.5h8M8 17.5h5"/><path className={A} d="M8 6h8M8 9.5h6"/></>,
  sign: <><path d="M12 2v20"/><path d="M4 4.5h13l3 3-3 3H4Z"/><path className={A} d="M20 13H7l-3 3 3 3h13Z"/></>,
  palette: <><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.5-4-8-9-8Z"/><circle className={A} cx="7.5" cy="11.5" r="1.3"/><circle cx="10" cy="7" r="1.3"/><circle cx="15" cy="7.5" r="1.3"/></>,
  pause: <><circle cx="12" cy="12" r="9"/><path className={A} d="M10 9v6M14 9v6"/></>,
  question: <><circle cx="12" cy="12" r="9"/><path className={A} d="M9.5 9.2a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.5M12 16.8v.01"/></>,
  book: <><path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1Z"/><path className={A} d="M12 6v14"/></>,
  heart: <><path d="M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 8 2.2C20 15.4 12 20 12 20Z"/><path className={A} d="M8 10.5c.2-1 .9-1.6 1.8-1.8"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 12 9 5 9-5"/><path className={A} d="m3 16 9 5 9-5"/></>,
  battery: <><rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 10.5v3"/><path className={A} d="M5.5 10v4"/></>,
  scale: <><path d="M12 3v18M7.5 21h9M4.5 7h15"/><path d="M4.5 7 2 13a2.6 2.6 0 0 0 5 0Z"/><path className={A} d="m19.5 7-2.5 6a2.6 2.6 0 0 0 5 0Z"/></>,
  loop: <><path d="M20 11A8 8 0 0 0 5.5 6.5L4 8M4 3v5h5"/><path className={A} d="M4 13a8 8 0 0 0 14.5 4.5L20 16M20 21v-5h-5"/></>,
  users: <><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.5 3.2-6 6.5-6s6 2.5 6.5 6"/><path className={A} d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14c2 .6 3.3 2.9 3.5 6"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21c.7-4 4-7 8-7s7.3 3 8 7"/></>,
  link: <><path d="M10 14a4 4 0 0 0 5.7 0l3.5-3.5a4 4 0 0 0-5.7-5.7L12 6.3"/><path className={A} d="M14 10a4 4 0 0 0-5.7 0l-3.5 3.5a4 4 0 0 0 5.7 5.7l1.5-1.5"/></>,
  pet: <><path d="M12 3c4 0 7 5.5 7 10a7 7 0 0 1-14 0c0-4.5 3-10 7-10Z"/><path className={A} d="M9.5 12v1M14.5 12v1M10.5 16.5c.9.6 2.1.6 3 0"/></>,
  tool: <><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4Z"/><path className={A} d="M17 3.5l1.5-1.5"/></>,
  cube: <><path d="m12 2 9 5v10l-9 5-9-5V7Z"/><path d="M12 22V12M21 7l-9 5-9-5"/><path className={A} d="m7.5 4.5 9 5"/></>,
  target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle className={A} cx="12" cy="12" r="1.5"/></>,
  pen: <><path d="m4 20 4-1L19 8l-3-3L5 16Z"/><path className={A} d="m14 7 3 3"/></>,
  compass: <><circle cx="12" cy="12" r="9"/><path className={A} d="m15.5 8.5-2 5-5 2 2-5Z"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path className={A} d="M15.5 15.5 21 21"/></>,
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path className={A} d="M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z"/></>,
  door: <><path d="M5 21V3h11v18M3 21h18"/><path className={A} d="M13 12h.01M16 5l4 2v14"/></>,
  check: <><circle cx="12" cy="12" r="9"/><path className={A} d="m8 12.5 2.5 2.5L16 9.5"/></>,
  cross: <><circle cx="12" cy="12" r="9"/><path className={A} d="m9 9 6 6M15 9l-6 6"/></>,
}
export type IconName = keyof typeof set

/** Every stroke is normalised to length 1, so the draw-on motion takes the same time for any shape. */
const drawn = (node: ReactNode) => Children.toArray((node as ReactElement<{children: ReactNode}>).props.children)
  .map(c => isValidElement(c) ? cloneElement(c as ReactElement<{pathLength?: number}>, {pathLength: 1}) : c)
const cache = new Map<string, ReactNode[]>()

export function Icon({name, size = 28, className = ''}: {name: string; size?: number; className?: string}) {
  const key = name in set ? name : 'spark'
  if (!cache.has(key)) cache.set(key, drawn(set[key]))
  return <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{cache.get(key)}</svg>
}
