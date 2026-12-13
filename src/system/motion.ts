/**
 * Motion values for script-driven animation (framer-motion, canvas, WebGL).
 * They mirror the CSS tokens in tokens.css so both speak the same tempo.
 * One tempo for the whole site: 120 BPM, so one beat lasts half a second.
 */
export const BPM = 120
export const BEAT = 60 / BPM // seconds

export const beats = {
  sixteenth: BEAT / 4, // 0.125s: hover feedback
  eighth: BEAT / 2,    // 0.25s: small UI changes
  quarter3: BEAT * 0.75, // 0.375s: exits of beat-long moves
  one: BEAT,           // 0.5s: page change, record leaving its sleeve
} as const

/** Ordinary UI: ease out, no overshoot. */
export const easeOut = [0.2, 0, 0, 1] as const

/**
 * Signature moments (strings, stamps, records): settle like a plucked string.
 * Framer-motion takes a spring; this one overshoots about 8% and settles within a beat.
 */
export const pluckSpring = { type: 'spring', stiffness: 260, damping: 15, mass: 0.6 } as const

/** Delay for the n-th item of a list that enters on sixteenth notes. */
export const onSixteenth = (n: number) => n * beats.sixteenth

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
